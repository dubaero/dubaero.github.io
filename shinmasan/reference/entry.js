(() => {
  'use strict';
  const root = '/shinmasan/reference/';
  const path = location.pathname.slice(root.length);
  const rules = {
    'index.html': ['msg','promo','donor','month','room','gen','photo'],
    'app-help.html': ['guide','gpt','gem','cla','canva','desktop'],
    'mind/index.html': ['heart','vent','studio','gbiz','song'],
    'proj/index.html': ['pr','doc']
  };
  const route = path === '' || path.endsWith('/') ? path + 'index.html' : path;
  const fallback = {'app-help.html':'guide','mind/index.html':'heart','proj/index.html':'pr'};
  const key = location.hash.slice(1) || fallback[route] || '';
  const redirects={'msg':'alumni','promo':'promo','room':'generator','gen':'generator','photo':'generator','pr':'generator','doc':'log','studio':'generator','gbiz':'generator','song':'home','month':'home','donor':'home'};
  if(!['app-help.html','mind/index.html'].includes(route)||!['vent','heart'].includes(key)&&route==='mind/index.html'){
    location.replace('/shinmasan/#'+(redirects[key]||'home'));return;
  }
  if (!rules[route]?.includes(key)) { location.replace('/shinmasan/'); return; }
  let allowed = false;
  try {
    allowed = localStorage.getItem('dubaero_owner') === '1' ||
      Number(localStorage.getItem('room_ok:/shinmasan/')) > Date.now();
  } catch {}
  if (!allowed) { location.replace('/lectures/?room=shinmasan'); return; }
  if (!location.hash) history.replaceState(null, '', '#' + key);
  // Source files are byte-identical Git copies of Giheung; only the return link is bridged.
  const bridge = `<script>
    (function(){
      // Keep selections and local settings in this classroom, never the original classroom.
      const keyFor=k=>{const s=String(k);return s==='dubaero_owner'||s.startsWith('room_ok:')?s:'shinmasan-source:'+s;};
      for(const method of ['getItem','setItem','removeItem']){
        const original=Storage.prototype[method];
        Storage.prototype[method]=function(key,...values){
          return original.call(this,this===window.localStorage?keyFor(key):key,...values);
        };
      }
    })();
    window.addEventListener('hashchange',function(){
      if (!location.hash || location.hash === '#home') location.replace('/shinmasan/');
    },true);
    document.addEventListener('click',function(e){
      const home=e.target.closest('header.top #tophome,header.top a.back');
      if(location.pathname.startsWith('/shinmasan/reference/mind/')&&home){
        e.preventDefault();e.stopImmediatePropagation();location.assign('/shinmasan/');return;
      }
      const a=e.target.closest('a[href]');
      if(a && /^\\/giheung\\/v2\\/?$/.test(a.getAttribute('href')||'')){
        e.preventDefault();location.assign('/shinmasan/');
      }
    },true);
  <\/script>`;
  fetch(root + route.replace(/\.html$/, '.source.html')).then(r => {
    if (!r.ok) throw new Error('Source unavailable');
    return r.text();
  }).then(source => {
    if (!source.includes('<head>') || !source.includes('용인시기흥장애인복지관')) throw new Error('Source mismatch');
    document.open();
    const adapted=source.replaceAll('용인시기흥장애인복지관','신마산제일요양보호사교육원').replace(/const BIZ=\[[^\n]+\];/, () => "const BIZ=[{\"n\":\"수강생 모집\",\"p\":[\"일반 자격증반 모집 안내\",\"국민내일배움카드반 모집 안내\",\"자격 보유자 과정 안내\"]},{\"n\":\"교육 운영\",\"p\":[\"개강 안내\",\"이론·교내 실기 안내\",\"일정 변경 안내\"]},{\"n\":\"현장실습\",\"p\":[\"실습기관 오리엔테이션\",\"현장실습 준비물 안내\",\"실습 기록 정리\"]},{\"n\":\"국가시험\",\"p\":[\"시험 일정 안내\",\"원서 접수 순서 안내\",\"시험장 위치 안내\"]},{\"n\":\"수료·취업지원\",\"p\":[\"수료 후 취업 안내\",\"구인 정보 안내\",\"환급 요건 확인 안내\"]},{\"n\":\"기타\",\"p\":[\"직접 입력\"]}];");
    const typeScale = route === 'mind/index.html'
      ? '<script defer src="/shinmasan/practice/readable.js?v=20261212-type-review"><' + '/script><script defer src="/shinmasan/practice/launcher.js?v=20261211-full"><' + '/script>' : '';
    const localScreen=route==='mind/index.html'
      ? adapted.replaceAll('← 업무도우미 홈으로 이동','← 생활 속 AI 실험실')
        .replaceAll('← 업무도우미 홈으로</a>','← 생활 속 AI 실험실</a>')
        .replaceAll('⌂ 업무도우미 홈으로</button>','← 생활 속 AI 실험실</button>')
      : adapted;
    document.write(localScreen.replace('<head>', '<head>' + bridge + typeScale));
    document.close();
  }).catch(() => {
    document.querySelector('[role=status]').textContent = '원본 실습 화면을 열지 못했습니다. 새로 고침해 주세요.';
  });
})();
