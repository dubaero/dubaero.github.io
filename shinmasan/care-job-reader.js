/* Recruiting notice reader for Shinmasan. OCR stays in this browser:
   only the fixed engine/model dependencies below are fetched from the CDN. */
(() => {
  'use strict';
  const jsBase = 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/';
  const options = Object.freeze({
    workerPath: jsBase + 'worker.min.js',
    corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0',
    langPath: 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/kor@1.0.0/4.0.0_best_int'
  });
  const maxPage = 1024 * 1024, maxImage = 8 * 1024 * 1024;
  let engine;
  const error = message => new Error(message);
  const clean = (s, limit) => String(s || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/gu, '').replace(/[\t ]+/gu, ' ').trim().slice(0, limit);
  const asPublic = input => {
    let url;
    try { url = new URL(String(input || '').trim()); } catch (_) { return null; }
    const host = url.hostname.toLowerCase();
    // Public HTTPS hostnames only; reject literal addresses and local suffixes.
    if (url.href.length > 2048 || url.protocol !== 'https:' || url.username || url.password ||
        (url.port && url.port !== '443') || !/^[a-z0-9.-]+\.[a-z][a-z0-9-]*$/u.test(host) ||
        /(?:^|\.)(?:localhost|local|internal|home|lan|intranet|test|invalid)$/u.test(host)) return null;
    url.hash = '';
    return url.href;
  };
  const labeled = {
    employer: '채용\\s*기관|기관\\s*명|회사\\s*명|업체\\s*명|사업장\\s*명|사업장|근무\\s*기관|채용\\s*업체|기업\\s*명',
    position: '모집\\s*직무|채용\\s*직종|모집\\s*직종|모집\\s*분야|채용\\s*분야|채용\\s*직무|직무\\s*내용|직무|직종|모집\\s*직책',
    place: '근무\\s*지역|근무\\s*장소|근무\\s*지|소재지|근무\\s*예정지|사업장\\s*주소|근무\\s*지역\\s*및\\s*장소',
    condition: '근무\\s*시간|근무\\s*조건|고용\\s*형태|근무\\s*형태',
    deadline: '접수\\s*마감\\s*일|접수\\s*마감|지원\\s*마감\\s*일|지원\\s*마감|모집\\s*마감|마감\\s*일\\s*시|마감\\s*일|마감|접수\\s*기간|지원\\s*기간|모집\\s*기간',
    link: '지원\\s*방법|접수\\s*방법|공고\\s*링크|공고\\s*주소|지원\\s*링크|접수\\s*링크'
  };
  const keys = Object.keys(labeled);
  const startsLabel = new RegExp('^(?:' + Object.values(labeled).join('|') + ')(?=[\\s:：;；|]|$)', 'u');
  const fragments = Object.fromEntries(keys.map(key => [
    key, new RegExp('^(?:[•·▪▶*\\-]\\s*)?(?:' + labeled[key] + ')(?:\\s*[:：;；|]\\s*|\\s+|$)(.*)$', 'u')
  ]));
  function parse(text, sourceUrl) {
    const lines = clean(text, maxPage).split(/\r?\n/u).map(s => s.trim()).filter(Boolean).slice(0, 2000);
    const found = {};
    for (let i = 0; i < lines.length; i++) {
      for (const key of keys) {
        if (found[key]) continue;
        const m = fragments[key].exec(lines[i]);
        if (!m) continue;
        const value = clean(m[1] || (!startsLabel.test(lines[i + 1] || '') ? lines[i + 1] : ''), 160);
        if (value && !startsLabel.test(value) && !/^[—–_#|=\s-]+$/u.test(value)) found[key] = value;
      }
    }
    const out = {};
    if (found.employer || found.position) out.job = [found.employer, found.position].filter(Boolean).join(' · ');
    if (found.place || found.condition) out.region = [found.place, found.condition].filter(Boolean).join(' · ');
    if (found.deadline) out.deadline = found.deadline;
    const link = asPublic(sourceUrl);
    if (found.link && !/^\s*(?:javascript|data|file|vbscript)\s*:/iu.test(found.link)) out.link = found.link;
    if (link && !out.link?.includes(link)) out.link = out.link ? out.link + ' · ' + link : link;
    return out;
  }
  function structured(htmlTemplate) {
    const result = [];
    const scripts = [...htmlTemplate.content.querySelectorAll('script[type="application/ld+json"]')].slice(0, 24);
    const walk = (x, depth) => {
      if (!x || typeof x !== 'object' || depth > 8 || result.length) return;
      if (Array.isArray(x)) { x.slice(0, 24).forEach(v => walk(v, depth + 1)); return; }
      const types = [x['@type']].flat().filter(v => typeof v === 'string');
      if (types.some(v => /(?:^|[/#:])JobPosting$/u.test(v))) {
        const oneLocation = [x.jobLocation].flat()[0];
        const addr = oneLocation?.address ?? oneLocation;
        const address = (typeof addr === 'string' ? addr :
          [addr?.addressRegion, addr?.addressLocality, addr?.streetAddress].filter(v => typeof v === 'string').join(' '));
        const fields = [['채용기관', x.hiringOrganization?.name], ['모집직무', x.title || x.name],
          ['근무지', address], ['고용형태', [x.employmentType].flat().filter(v => typeof v === 'string').join(', ')], ['마감일', x.validThrough]];
        for (const [label, v] of fields) {
          const value = typeof v === 'string' ? clean(v.replace(/<[^>]*>/gu, ' ').replace(/\r?\n/gu, ' '), 160) : '';
          if (value) result.push(label + ': ' + value);
        }
      } else if (x['@graph'] || x.mainEntity || x.itemListElement) {
        walk(x['@graph'] || x.mainEntity || x.itemListElement, depth + 1);
      } else if (x.item) {
        walk(x.item, depth + 1);
      }
    };
    for (const s of scripts) {
      try { walk(JSON.parse(s.textContent), 0); } catch (_) { /* Malformed metadata is not trusted. */ }
      if (result.length) break;
    }
    return result.join('\n');
  }
  async function readBody(response) {
    const length = Number(response.headers.get('content-length'));
    if (length > maxPage || !response.body?.getReader) throw error('공고가 너무 크거나 읽을 수 없는 형식입니다. 화면을 캡처해 첨부해 주세요.');
    const reader = response.body.getReader();
    const type = response.headers.get('content-type') || '';
    const charset = type.match(/charset\s*=\s*["']?([a-z0-9_-]+)/iu)?.[1] || 'utf-8';
    let decoder;
    try { decoder = new TextDecoder(charset); } catch (_) { decoder = new TextDecoder(); }
    let bytes = 0, output = '';
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) return output + decoder.decode();
      bytes += chunk.value.byteLength;
      if (bytes > maxPage) {
        reader.cancel().catch(() => {});
        throw error('공고가 너무 큽니다. 화면을 캡처해 첨부해 주세요.');
      }
      output += decoder.decode(chunk.value, {stream:true});
    }
  }
  async function fromLink(input) {
    const url = asPublic(input);
    if (!url) throw error('로그인 없이 열리는 공개 https:// 공고 주소를 넣어 주세요.');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8500);
    try {
      const response = await fetch(url, {
        mode:'cors', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer',
        cache:'no-store', signal:controller.signal
      });
      if (!response.ok || response.type === 'opaque') throw error('이 링크의 본문은 읽을 수 없습니다.');
      const mime = response.headers.get('content-type') || '';
      if (!/^(?:text\/(?:plain|html)|application\/xhtml\+xml)(?:;|$)/iu.test(mime)) throw error('이 링크는 읽을 수 없는 형식입니다.');
      const raw = await readBody(response);
      let text = raw;
      if (/html/iu.test(mime)) {
        // Template contents stay inert: don't mount remote markup or load the page's images.
        const tpl = document.createElement('template');
        tpl.innerHTML = raw;
        const metadata = structured(tpl);
        for (const node of tpl.content.querySelectorAll('script,style,noscript,header,nav,footer,form,aside,iframe,[hidden],[aria-hidden=true]')) node.remove();
        const area = tpl.content.querySelector('main,article,[role=main]') || tpl.content;
        for (const node of area.querySelectorAll('br,p,li,dd,dt,tr,div,section,h1,h2,h3,h4,td,th')) node.append('\n');
        text = [metadata, area.textContent].filter(Boolean).join('\n');
      }
      text = clean(text, 90000);
      if (!Object.keys(parse(text)).length) throw error('링크에서 채용 항목을 찾지 못했습니다.');
      return {text,url};
    } catch (_) {
      throw error('이 링크에서는 공고 항목을 읽지 못했습니다. 공고 화면을 캡처해 첨부하거나 본문을 붙여넣어 주세요.');
    } finally { clearTimeout(timer); }
  }
  function loadEngine() {
    if (engine) return engine;
    engine = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = jsBase + 'tesseract.min.js';
      script.integrity = 'sha384-r1ru3tcf6FhnCFR4B7pIFG+BhFF9LlFtz/P1y4pblWn3AGs9y3lBx5SKLNf4+rED';
      script.crossOrigin = 'anonymous';
      script.referrerPolicy = 'no-referrer';
      const finish = e => {
        clearTimeout(timer);
        if (e) { script.remove(); reject(e); }
        else resolve(window.Tesseract);
      };
      const timer = setTimeout(() => finish(error('글자 인식 기능을 불러오지 못했습니다. 연결 상태를 확인해 주세요.')), 12000);
      script.onerror = () => finish(error('글자 인식 기능을 불러오지 못했습니다. 다시 시도하거나 내용을 직접 입력해 주세요.'));
      script.onload = () => finish(typeof window.Tesseract?.createWorker === 'function' ? null : error('글자 인식 기능을 시작할 수 없습니다.'));
      document.head.append(script);
    }).catch(e => { engine = null; throw e; });
    return engine;
  }
  async function fromImage(file, onProgress = () => {}) {
    if (!(file instanceof Blob) || !file.size || file.size > maxImage) throw error('8MB 이하의 PNG, JPG 또는 WebP 사진을 첨부해 주세요.');
    const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const ascii = String.fromCharCode(...bytes);
    const kind = ascii.startsWith('\u0089PNG\r\n\u001a\n') ? 'png' : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 ? 'jpeg' : ascii.startsWith('RIFF') && ascii.slice(8, 12) === 'WEBP' ? 'webp' : '';
    if (!kind) throw error('PNG, JPG 또는 WebP 사진만 읽을 수 있습니다.');
    let worker, timer, expired = false, bitmap, canvas;
    try {
      const lib = await loadEngine();
      bitmap = await createImageBitmap(file);
      if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > 40e6) throw error('사진이 너무 큽니다. 공고 부분만 잘라 다시 첨부해 주세요.');
      const ratio = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
      canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
      canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const job = async () => {
        worker = await lib.createWorker('kor', 1, {
          ...options,
          logger: ({status,progress}) => {
            if (!expired && Number.isFinite(progress)) {
              const looking = status === 'recognizing text';
              onProgress(Math.max(0, Math.min(1, looking ? 0.55 + 0.45 * progress : 0.55 * progress)));
            }
          }
        });
        if (expired) { await worker.terminate(); worker = null; return ''; }
        const result = await worker.recognize(canvas);
        return clean(result.data?.text, 90000);
      };
      const data = await Promise.race([job(), new Promise((_, reject) => {
        timer = setTimeout(() => { expired = true; reject(error('글자 인식에 시간이 오래 걸립니다. 공고 부분을 잘라 다시 올리거나 본문을 붙여넣어 주세요.')); }, 50000);
      })]);
      if (!data || data.length < 8) throw error('사진에서 글자를 읽지 못했습니다. 글자가 선명한 캡처를 다시 첨부해 주세요.');
      return data;
    } catch (e) {
      if (e instanceof Error && /[가-힣]/u.test(e.message)) throw e;
      throw error('사진을 읽지 못했습니다. 글자가 선명한 PNG/JPG 캡처나 본문 붙여넣기를 이용해 주세요.');
    } finally {
      clearTimeout(timer);
      bitmap?.close();
      if (worker) Promise.resolve(worker.terminate()).catch(() => {});
      if (canvas) { canvas.width = 1; canvas.height = 1; }
    }
  }
  window.CareJobReader = Object.freeze({fromImage,fromLink,parse});
})();
