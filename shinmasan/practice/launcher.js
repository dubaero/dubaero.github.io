(() => {
  'use strict';
  if (!/^\/shinmasan\/(practice\/|reference\/mind\/)/.test(location.pathname)) return;
  const icons = {"gpt": "<img src=\"data:image/png;base64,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\" alt=\"\" width=\"22\" height=\"22\">", "gem": "<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAC5UlEQVRYhe3WS08TURTA8as7cSNucCsLPgOURKHM3KlgiBqsEomkUB5CQAzV6KqL3jMFOlPc+gl8LH278ZEobowxRo3yaCnlUVNQLG3nTkk4ZiAQgmlAoPQu+CdnNcnkl5ncByH7CZTH++XYLfhcRETtKhtRPL5hSkStG0Zv9PhGPETUOiD0oAtG7xERa/VOFbRBeKGDjSV7A58OE9Fy+SbqWyCC7RDGDgg5iWhdZpNPmiCKFrKNhR8RkapXY2UNbGqpESZxDQnj5USIEA+ch9i7epjBBpjGdcj31rN888gZFm+tgzg64SduRLphvDmvuGrfnK2WzfGzMItZkGarb+JEXnBV/vliB5uP1cBvrIVfmA3pYtGYyx8p3lNcBSTKK1kyJkMCHfAHN0M2sYnZZl+4IucwrxcP2v2pTruaNO1qEu2QxC0jIWq2sIkO6x05wcl+wy71pT9W+VO4PGoKt4FEN4t8bVPD1buCojoelQaMFqnfeCP1Gyj1p1HqS+NOkS0rm/nrTjbmvuKPFG4ZdErjJUrQdFLNVKnGX8iaYcoBjvKAsTy7jWxfORbNLhh93uMbVnvhu/Om+q0k+xcLmnElaKKim0it0fjy5BrZCSHshlG8xkbQw37EswKVQQuYwXwie9hIfPNfrJugBM1nVOM810gXi3I3RJ62Q4hZt6BOdSz7L95YjR8LHbrZLOvmq91GXmTTLy+xyaZGb/gI2Y2UwUyZrPGhHSPZ7IdzEK8kucjaZJWA0b6d1a2weV4N820526jXR7W0jQZ47D+QcQkSJ8leVhU0ireEhNSM7DOOk3xEtbRNDhg8OzJpVKnpMpLPJM1wZ184houIENX423+QfcaQEFd+K0nPlNKAsbSG7E8v0b60jYiUrJuPVzdzacB4SESLauaF1WNRDvA6Ilqn72CBovEFWeeJUh0PERGjOr9PNX6XiJqiZ65TnfcSUXMEF6kSXJSIqNlvY5E1+XbsR9b1FxJnSHZ4H2XcAAAAAElFTkSuQmCC\" alt=\"\" width=\"22\" height=\"22\">", "claude": "<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAADWElEQVRYhdVZvWsUQRRfFMXCTxArjaLY2CjcvrckJEZUrESx2HnxLEz8+g/EMqQxGhtJpdiFgJrCHBJu5kxxCFFQYxobLSQhRdTmGvU8G5W3d0l252Zze3t7snkwsOzOvN9v3te9mbOshEQS3lSEf3nws5U2UQI/LRPk5/8KLoV9WhK+VALGiueP7jQThIVVgrBgmsNrWQfrYp2JkJu9kdmkBJR87huPS1ASjvvmlFh3ywQn3CObFUHZR/CPIrurWYKK7K7q2tocgjLrbplgDXxkVbGn/P3goLUhKkGeKwnfaDruWklJ7lzXNiVwKQAgnIGoBJWLV/xrpYBv025mh5WkSAHXNJCv+Uu4vRFB0+byhFdjkeCgLV7u3WL6xm5ShG+DJHG4EUEp8E7Q8jinh8eyMHZo4nDaV7MVylLAPb91wgMdf7+46BwOIzidtQ8qwoqfYEHAcV0vYzGml4wCSsYSpAQUdReyW/XdSoFPAvMIJsMIKgE5be5j3SuMwVhBK0PRRHAsmGWrGSsJe3y73SsF/ghYhfCMTrDQhyc1PeWpbOf+lY0S9rBuI6aAsTqCU9nuXVxINReu1D623LSb6ahaEYa07x+UgHkfwLz3LuiRIc/tbqaDdYXiEI4zF2McehYSNkiBr0KsWeagL1zo3CMFLgaUuzhjeq4l0+Lzs5ndiuCWJPhu0i0JZvOu0x1KrC42CPrrap8PsNAH933vKlNZOCYJR3nwsz85eK6+IV9WLzFWWGavKVzDamWiYibqPFQEDyQ5J/S1/M775s0xeQMrrJsxrFYlT5lDnK0GkEeN1vIcgzsnWWfLxOqJwilf8FdMljNbsuoBXss64nTCH6XAz5EHwQzHmRVRavE50wyGx4k785D4aDg4GazoRhiNi5N+gjKWizGGiyGei1OfJOu6zOTSWqgH0/xTlxc2KMLXLTUL1HyzwK3Xms1C6tstFbFhVWTvU4Q/4zSskpwDsRvWqC2/InyqxdCzsJZfz3y2XOyWv12HJingVyKHpijHTinwnea22xGOncOaxecmXHdj08fORqJcuB7n4F50e7fq5YrdaiUp3u0A4Rft16A/8tWHcAbaevVRjY+EL48EjCRCLvXXb7Npv8BM/RXwurhEtyJIu/6G+AfWAXcWMJn7zAAAAABJRU5ErkJggg==\" alt=\"\" width=\"22\" height=\"22\">"};
  const names = {gpt:'ChatGPT',gem:'제미나이',claude:'클로드'};
  const urls = {gpt:'https://chatgpt.com/',gem:'https://gemini.google.com/app',claude:'https://claude.ai/new'};
  const hosts = {'chatgpt.com':'gpt','gemini.google.com':'gem','claude.ai':'claude'};
  const brand = s => /chat\s*gpt|챗\s*gpt/i.test(s) ? 'gpt' : /제미나이|gemini/i.test(s) ? 'gem' : /클로드|claude/i.test(s) ? 'claude' : '';
  const src = url => {try{return hosts[new URL(url).hostname] || '';}catch{return '';}};
  const buttons='button,a[href]';
  const rows='.prompt-actions,.studio-actions,.learn-top-actions,.st-acts.sttop,.jx-acts,.sp-h,#sw-p5,.bar,.lift-acts';
  const generated=/\/tools\/(generate|photo)\.html$/.test(location.pathname);
  const rootPractice=/\/practice\/(?:index\.html)?$/.test(location.pathname);
  const format = function(raw) {return typeof raw==='string' ? raw.trim() : '';};
  const reply = (el, text) => {
    let group=el?.closest('.shin-extra-ai,#h2-tool .post .acts,'+rows) || el?.parentElement;
    if(!group) return;
    let n=group.nextElementSibling;
    if(!n?.matches('.shin-ai-feedback')){
      n=document.createElement('p');n.className='shin-ai-feedback';n.setAttribute('role','status');
      group.after(n);
    }
    n.textContent=text;
  };
  function textOf(node){return format(node?.value ?? node?.innerText ?? node?.textContent);}
  function draft(el){
    if(!el) return '';
    const ref=el.closest('.st-acts.sttop');
    if(ref) return textOf(document.getElementById('st-pv'));
    if(generated&&el.closest('.bar')&&typeof CUR==='function'){
      const t=CUR();
      return format(typeof plain==='function'?plain(t):t);
    }
    const region=el.closest('.studio-prompt,.det');
    if(region){
      // The project opener always takes the current instruction, not the separate first conversation.
      const raw=region.querySelector('textarea.studio-live,textarea.ys-paper,#prompt,pre[aria-label="현재 프롬프트"],.emoji-output pre,.prompt-body,pre.prompt');
      // The project editor mirrors each edit into the instruction preview while editing.
      return textOf(raw);
    }
    return '';
  }
  function legacyCopy(t){
    const before=document.activeElement, field=document.createElement('textarea');
    field.value=t;field.readOnly=true;field.style.cssText='position:fixed;opacity:0;left:0;top:0;width:1px;height:1px;font-size:16px';
    document.body.append(field);field.focus({preventScroll:true});field.select();field.setSelectionRange(0,t.length);
    try{return document.execCommand('copy');}catch{return false;}finally{field.remove();before?.focus?.({preventScroll:true});}
  }
  let lastControl=null;
  function launch(ai,t,el) {
    if(!urls[ai]) return false;
    t=withCustom(format(t));
    if(!t){reply(el,'아직 가져갈 문장이 없어요. 실습에서 항목을 먼저 골라 주세요.');return true;}
    let copied=false, pending;try{copied=legacyCopy(t);}catch{}
    if(!copied)try{pending=navigator.clipboard?.writeText(t);}catch{}
    // Do not use ChatGPT's ?q=. It can submit as soon as the page loads.
    // Opening the clean destination never includes the person's draft in the URL.
    const a=document.createElement('a');a.href=urls[ai];a.target='_blank';a.rel='noopener noreferrer';a.hidden=true;document.body.append(a);a.click();a.remove();
    const project=location.hash==='#project'&&!el?.closest('.shin-extra-ai');
    const message=ok=>reply(el,ok
      ? (project?'프로젝트 지침을 복사했어요. 프로젝트 설정 → 지침에서 붙여넣으세요.':names[ai]+'를 열고 문장을 복사했어요. 열린 입력창에 붙여넣고 확인한 뒤 보내세요.')
      :'자동 복사가 막혔어요. 이 실습에서 ‘복사’를 누르거나 문장을 직접 복사한 다음 붙여넣으세요.');
    if(pending) pending.then(()=>message(true),()=>message(false));else message(copied);
    return true;
  }
  window.shinNativeAI=(target,prompt)=>{
    const a=urls[target]?target:src(target);
    if(!a) return false;
    return launch(a,prompt,lastControl||document.activeElement);
  };
  function provider(el){
    if(el.dataset.shinLaunch) return el.dataset.shinLaunch;
    if(el.closest('.st-acts.sttop')&&['gpt','gem'].includes(el.dataset.sto))return el.dataset.sto;
    const text=el.textContent.trim();
    if(['song-gem','sw-act-gem','h2-gem','s-gem2'].includes(el.id))return 'gem';
    if(['gpt','gem'].includes(el.dataset.p)||['gpt','gem'].includes(el.dataset.h)||['gpt','gem'].includes(el.dataset.v)||['gpt','gem'].includes(el.dataset.s))return el.dataset.p||el.dataset.h||el.dataset.v||el.dataset.s;
    if(el.id==='h2-gem')return 'gem';
    if(el.id==='t-gpt'||el.id==='h-gpt'||el.id==='h2-gpt'||el.id==='s-gpt'||el.id==='s-gpt2'||el.id==='m-gpt')return 'gpt';
    if(!el.closest(rows)||!text||text.length>38||/도움말|공식|사용법|다운로드|카카오톡/.test(text))return '';
    if(el.tagName==='A') return src(el.href);
    if((rootPractice||generated||/열기|받기|가져가기|다듬기/.test(text))&&!el.closest('.studio-choice'))return brand(text);
    return '';
  }
  const paint=(el,ai)=>{
    if(el.dataset.shinAi) return;
    el.dataset.shinAi=ai;
    // Replace any generic AI icon with the same artwork already used in the app guide.
    el.querySelectorAll(':scope > .aibic,:scope > .lgo,:scope > .ai-ic').forEach(n=>n.remove());
    const s=document.createElement('span');s.className='shin-ai-mark';s.setAttribute('aria-hidden','true');s.innerHTML=icons[ai];el.prepend(s);
    if(/^(ChatGPT|제미나이|Claude|클로드)$/.test(el.textContent.trim()))el.append(document.createTextNode(' 열기'));
  };
  const set = new Set();
  function scan() {
    for(const el of document.querySelectorAll(buttons)){
      const a=provider(el);
      if(a){paint(el,a);if(el.closest(rows))set.add(el.closest(rows));}
    }
    for(const row of set){
      if(!row.isConnected){set.delete(row);continue;}
      // Add missing destinations only to rows that have an actual, locally readable live draft.
      if(row.matches('.shin-extra-ai')||!row.matches('.prompt-actions,.st-acts.sttop')||!localDraft(row))continue;
      for(const a of Object.keys(urls)){
        if([...row.querySelectorAll(buttons)].some(el=>provider(el)===a))continue;
        const b=document.createElement('button');b.type='button';b.className=row.classList.contains('st-acts')?'s':'btn';b.textContent=names[a]+' 열기';b.dataset.shinLaunch=a;paint(b,a);
        const firstOther=row.querySelector('.ys-edit,[role=status],[aria-live]');row.insertBefore(b,firstOther||null);
      }
    }
  }
  // Shim only on the Shinmasan copy. Read and reuse original visible drafts and buttons.
  const customState=new Map();
  const here=()=>location.pathname+location.search+location.hash+'|'+(document.querySelector('.st-steps button.on,.jx-grid button.on,#h2-tool .htabs button.on,.shin-options button[aria-pressed="true"]')?.textContent||'');
  const currentCustom=()=>customState.get(here())||new Map();
  const customLines=()=>[...currentCustom()].filter(([,v])=>v.trim()).map(([k,v])=>'- '+k+': '+v.trim());
  const withCustom=t=>{const more=customLines();return more.length&&t?t+'\n\n[기타 직접 입력 · 같은 항목의 기본 선택보다 우선]\n'+more.join('\n'):t;};
  const nativeDraft=draft;
  function localDraft(el) {
    const row=el?.closest('.shin-extra-ai');
    if(row?._shinRead)return row._shinRead();
    if(el?.closest('.jx-acts')&&document.querySelector('#jx-p-pv')?.checkVisibility())return textOf(document.querySelector('#jx-p-pv'));
    if(el?.closest('.sp-h')&&document.querySelector('#song-p')?.checkVisibility())return textOf(document.querySelector('#song-p'));
    if(el?.closest('#h2-tool .acts')&&typeof window.shinPostcardDraft==='function')return window.shinPostcardDraft()||'';
    let t=nativeDraft(el);
    if(t)return t;
    return textOf(el?.closest('.studio-prompt,.det')?.querySelector('.ys-paper,.studio-live,#result-game,#result'));
  }
  const visible=e=>e?.checkVisibility()&&e.getBoundingClientRect().height>0;
  const single=(selector,root=document)=>[...root.querySelectorAll(selector)].find(visible);
  function barFor(p,read) {
    if(!visible(p))return;
    let bar=p.previousElementSibling;
    if(!bar?.matches('.shin-extra-ai')||bar._shinFor!==p){
      bar=document.createElement('div');bar.className='shin-extra-ai prompt-actions';bar.setAttribute('aria-label','현재 프롬프트를 AI로 열기');
      bar._shinFor=p;p.before(bar);
      for(const a of Object.keys(urls)){
        const b=document.createElement('button');b.type='button';b.className='btn';b.dataset.shinLaunch=a;b.textContent=names[a]+' 열기';paint(b,a);bar.append(b);
      }
    }
    bar._shinRead=read;
  }
  function patchRows() {
    const move=(p, selector, read)=>{
      if(!visible(p))return;
      const row=single(selector);
      if(row){
        if(row.parentElement===p.parentElement&&row.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_PRECEDING)p.before(row);
        for(const a of Object.keys(urls)){
          if([...row.querySelectorAll(buttons)].some(b=>provider(b)===a))continue;
          const b=document.createElement('button');b.type='button';b.className='btn';b.dataset.shinLaunch=a;b.textContent=names[a]+' 열기';paint(b,a);row.append(b);
        }
        return;
      }
      barFor(p,read||(()=>textOf(p)));
    };
    const pv=single('#jx-p-pv');if(pv)move(pv,'.jx-acts',()=>textOf(pv));
    const song=single('#song-p');if(song)move(song,'.sp-h',()=>textOf(song));
    const cards=single('#pc-pv');if(cards&&window.shinPostcardDraft)move(cards,'#h2-tool .post .acts',()=>window.shinPostcardDraft());
    for(const r of document.querySelectorAll('.fr-b')){
      const list=r.querySelector('ol');if(list)barFor(list,()=>[r.closest('.fr-it')?.querySelector('.fr-t b')?.textContent,...[...r.querySelectorAll('p')].map(textOf),[...list.children].map((n,i)=>(i+1)+'. '+textOf(n)).join('\n')].filter(Boolean).join('\n'));
    }
    const pc=single('#h2-tool.tab-b .post');
    if(pc&&window.shinPostcardDraft&&!visible(document.querySelector('#pc-pv'))){
      let wrap=pc.querySelector('.shin-postcard-draft');
      if(!wrap){wrap=document.createElement('pre');wrap.className='shin-postcard-draft prompt-body';wrap.setAttribute('aria-label','엽서 프롬프트');pc.append(wrap);}
      const now=window.shinPostcardDraft();if(wrap.textContent!==now)wrap.textContent=now;
      move(wrap,"#h2-tool .post .acts",()=>window.shinPostcardDraft());
    }
    const msg=single('#v2-msg');if(msg)barFor(msg,()=>textOf(msg));
    const soothe=single('#h2-out');if(soothe)barFor(soothe,()=>[...soothe.querySelectorAll('p')].map(textOf).join('\n'));
    for(const raw of document.querySelectorAll('.shin-sketch-draft'))barFor(raw,()=>textOf(raw));
    const first=single('#d3-first-3A');
    if(first)barFor(first,()=>textOf(first));
    if(location.hash==='#project'){
      const p=document.querySelector('pre[aria-label="첫 대화 프롬프트"]'),target=visible(p)?p:single('textarea[aria-label="새 채팅에 넣는 첫 대화 수정"]');
      for(const row of document.querySelectorAll('.shin-extra-ai'))if(row._shinFor===p&&!visible(p))row.remove();
      if(target)barFor(target,()=>textOf(target));
    }
  }
  const fieldSelector='input:not([type=hidden],[type=checkbox],[type=radio],[type=file],[type=number]),textarea';
  const isOwn=t=>/기타|직접\s*(입력|쓰기)|직접 써/.test(t||'');
  const ownStyle=el=>{if(!el.dataset.ownMark){el.dataset.ownMark='yes';el.classList.add('shin-custom-choice');}};
  function choiceName(g) {
    if(g.id){
      const known={'h2-mood':'지금 내 마음','pc-style':'그림 느낌','pc-hard':'10년 후 나의 꿈·모습','pc-pr':'지금까지 잘해 온 나','sw-grid-who':'노래를 전할 사람','sw-grid-title':'노래 제목','sw-grid-theme':'노래 이야기','sw-grid-style':'노래 스타일','sw-grid-voice':'보컬','v2-lv':'지금 감정의 강도'};
      if(known[g.id])return known[g.id];
    }
    const n=g.previousElementSibling;
    const skip=/^(음성 입력|초기화|지우기)/;
    return (g.closest('.vsg')?.querySelector('.vsg-h')?.textContent || (n?.matches('label,span,.st-q,.ql,.qbar,.jx-l,.sw-sv-h,b,h3,h4,.q')&&!skip.test(n.textContent)?n.textContent:'') ||
      g.parentElement.querySelector('label,.qbar,.ql,.qa,.l,.qx,h3,h4')?.textContent ||
      g.getAttribute('aria-label')||'조건').trim().replace(/^\s*\d+[.\s]+/,'').replace(/\s+/g,' ').slice(0,75);
  }
  function ownField(g) {
    const before=g.querySelector('[data-px],.studio-own,[data-shin-native-own]');
    if(before)return before;
    const n=g.nextElementSibling;
    if(n?.matches(fieldSelector)&&!n.matches('[data-shin-fallback]'))return n;
    if(n?.matches('.masan-dictation')&&n.querySelector(fieldSelector))return n.querySelector(fieldSelector);
    const f=g.parentElement.querySelector(fieldSelector);
    if(g.parentElement.matches('.cfg-group,.studio-group,.qrow,.mfx-grp')&&f&&!f.matches('[data-shin-fallback]'))return f;
    if(g.matches('#h2-mood,#pc-pr,#pc-hard,#sw-grid-who,#sw-grid-title'))
      return document.getElementById(({ 'h2-mood':'h2-in','pc-pr':'pc-pr-in','pc-hard':'pc-hard-in','sw-grid-who':'sw-who-custom','sw-grid-title':'sw-title-custom'})[g.id]);
    if(g.matches('.opts.vsit'))return document.getElementById('v2-in');
    return null;
  }
  function addOwn(g) {
    if(!visible(g)||g.closest('.shin-options,.st-steps,.htabs,.jx-grid,.xmas-modes')||!g.querySelector('button'))return;
    const existing=[...g.children].find(e=>e.matches('button')&&isOwn(e.textContent));
    if(existing){
      ownStyle(existing);
      return;
    }
    if(g.dataset.shinOwnReady&&g.querySelector(':scope > .shin-custom-choice'))return;
    // Native custom field if available; otherwise add an optional per-choice value.
    const label=choiceName(g);
    const native=ownField(g);
    const b=document.createElement('button');b.type='button';b.className=g.matches('.lab-picks,.studio-chips')?'studio-chip':'btn';b.textContent='기타 · 직접 입력';ownStyle(b);
    const field=native||document.createElement('input');
    if(!native){
      const values=currentCustom(), key=here(), info=label==='조건'?(g.querySelector('button')?.textContent.trim().slice(0,28)||'')+'을(를) 고르는 항목':label;
      field.type='text';field.maxLength=400;field.placeholder=info+' 직접 입력';field.setAttribute('aria-label',field.placeholder);field.dataset.shinFallback='yes';field.className='shin-custom-field';
      field.value=values.get(info)||'';field.hidden=!field.value;
      field.addEventListener('input',()=>{
        if(!customState.has(key))customState.set(key,new Map());
        customState.get(key).set(info,field.value);
        showCustom();
      });
      // Using a preset again returns this one group to the original behavior.
      g.addEventListener('click',e=>{
        if(e.target.closest('button')&&e.target.closest('button')!==b&&field.value){
          field.value='';field.hidden=true;customState.get(key)?.delete(info);showCustom();
        }
      });
    }
    b.onclick=()=>{field.hidden=false;field.focus();field.select?.();};
    const inBox=native&&native.closest('.masan-dictation')?.parentElement===g?native.closest('.masan-dictation'):native?.parentElement===g?native:null;
    g.insertBefore(b,inBox||null);
    if(!native)g.after(field);
    g.dataset.shinOwnReady='true';
  }
  function showCustom(){
    const lines=customLines().join('\n');
    const region=single('.studio-prompt,.st-box:has(#st-pv),.right:has(.bar),.sright:has(#song-p),.jx-r,.vmsg,#h2-tool .post');
    if(!region)return;
    let out=region.querySelector(':scope > .shin-custom-summary');
    if(!out&&lines){out=document.createElement('p');out.className='shin-custom-summary';out.setAttribute('role','status');region.prepend(out);}
    if(out){const t=lines?'기타 직접 입력 · 프롬프트에 함께 반영\n'+lines:''; if(out.textContent!==t)out.textContent=t;if(out.hidden!==!lines)out.hidden=!lines;}
  }
  function patchOther() {
    const sel='.studio-chips,.lab-picks,.st-chips,.mfx-grp>.chips,.qrow>.chips,.jx-chips,.sw-grid,#h2-mood,#pc-hard .pc-o,#pc-pr,#pc-style,.opts.vsit,#v2-lv,.lv:has(button)';
    for(const g of document.querySelectorAll(sel)){
      if(g.closest('.studio-prompt,.det .usecard:not(.xmas-modes):not(:has(.cfg-group))')&& !g.closest('.studio-choice'))continue;
      addOwn(g);
    }
    for(const node of document.querySelectorAll('#v2-who,#v2-how')){
      if(node.dataset.ownDone||!visible(node))continue;
      node.dataset.ownDone='yes';
      const other=new Option('기타 · 직접 입력','__shin_custom');node.add(other);
      const f=document.createElement('input');f.className='shin-custom-field';f.maxLength=120;f.hidden=true;f.setAttribute('aria-label',(node.labels?.[0]?.textContent||'조건')+' 직접 입력');node.after(f);
      node.addEventListener('change',()=>{f.hidden=node.selectedOptions[0]!==other;if(!f.hidden)f.focus();});
      f.oninput=()=>{if(!f.hidden){other.value=f.value.trim()||'__shin_custom';node.dispatchEvent(new Event('change',{bubbles:true}));}};
    }
    showCustom();
  }

  window.addEventListener('click', e=>{
    const el=e.target instanceof Element&&e.target.closest(buttons);
    if(!el) return;
    const a=provider(el);
    if(!a){
      const t=localDraft(el);
      if(customLines().length&&t&&/^(복사(만|하기)?|프롬프트 복사|문자 복사)$/.test(el.textContent.trim())){
        e.preventDefault();e.stopImmediatePropagation();
        if(legacyCopy(withCustom(t)))reply(el,'기타 입력까지 복사했어요.');
        else navigator.clipboard?.writeText(withCustom(t)).then(()=>reply(el,'기타 입력까지 복사했어요.'),()=>reply(el,'복사 권한을 확인해 주세요.'));
      }
      return;
    }
    lastControl=el;setTimeout(()=>{if(lastControl===el)lastControl=null;},0);
    if(el.dataset.shinLaunch||localDraft(el)||rootPractice||generated||el.closest('.st-acts.sttop')){
      e.preventDefault();e.stopImmediatePropagation();
      launch(a,localDraft(el),el);
    }
  },true);
  const styles=document.createElement('style');
  styles.textContent=`
  [data-shin-ai]{white-space:normal}
  [data-shin-ai] .shin-ai-mark,[data-shin-ai] .shin-ai-mark *{pointer-events:none}
  [data-shin-ai] .shin-ai-mark{display:inline-flex;vertical-align:-.2em;margin-right:.38em;width:1.13em;height:1.13em;flex:none}
  [data-shin-ai] .shin-ai-mark :is(img,svg){width:100%;height:100%;display:block;object-fit:contain}
  [data-shin-ai]>.aibic{display:none!important}
  .shin-ai-feedback{pointer-events:none;white-space:normal;overflow-wrap:anywhere;line-height:1.48;margin:.45em 0 .55em;padding:.44em .68em;color:#17503e;border-left:3px solid #71a98c;background:#eef8f2}
  .prompt-actions,.st-acts.sttop,.bar,.jx-acts{flex-wrap:wrap}
  .shin-extra-ai{display:flex;gap:6px;margin:.35em 0 .55em}.shin-extra-ai .btn{font-size:inherit;padding:.42em .64em;min-width:0}
  .shin-custom-choice{background:#fff0ed!important;border:1px solid #e1a298!important;color:#882c25!important}
  .shin-custom-field{box-sizing:border-box;width:100%;border:1px solid #e1a298;border-radius:7px;background:#fffaf8;padding:.43em .56em;font:inherit;color:#582924;margin:.25em 0 .55em}
  .shin-custom-field[hidden],.shin-custom-summary[hidden]{display:none!important}
  .shin-custom-summary{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff0ed;color:#642820;padding:.45em .62em;margin:0 0 .55em;border-radius:6px}
  .sketch-original label{font-weight:750;display:block;margin-top:.4em}.shin-sketch-draft{box-sizing:border-box;width:100%;font:inherit;padding:.55em;border:1px solid #b5d0bc;border-radius:8px;margin-bottom:.5em;resize:vertical}
  `;
  document.head.append(styles);
  function refresh(){scan();patchRows();patchOther();}
  refresh();let scheduled=false;
  new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh();});}}).observe(document.body,{childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-pressed'],subtree:true});
  window.addEventListener('hashchange',()=>requestAnimationFrame(refresh));
  if(new URLSearchParams(location.search).get('view')==='postcard')requestAnimationFrame(()=>document.querySelector('#h2-tool .htabs [data-ht="b"]')?.click());
})();
