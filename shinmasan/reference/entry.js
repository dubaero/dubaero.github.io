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
    document.write(source.replace('<head>', '<head>' + bridge));
    document.close();
  }).catch(() => {
    document.querySelector('[role=status]').textContent = '원본 실습 화면을 열지 못했습니다. 새로 고침해 주세요.';
  });
})();
