/* 2026.11 홈: 강의장 사진 배너 + 강의 후기(블로그) 자동 표시
   - /data/blog.json 은 GitHub 자동 작업(.github/workflows/blog.yml)이 네이버 블로그에서 가져와 채웁니다.
   - 아직 비어 있으면 index.html 안에 들어 있는 기본 사진이 그대로 보입니다. */
(function(){
  var stage=document.getElementById('bn-stage'),dotsBox=document.getElementById('bn-dots'),grid=document.getElementById('rv-grid');
  if(!stage)return;
  var BLOG='https://blog.naver.com/ricewitch',timer=null,idx=0;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  function link(href){var a=document.createElement('a');a.href=href||BLOG;a.target='_blank';a.rel='noopener';return a;}

  function slides(){return Array.prototype.slice.call(stage.querySelectorAll('.bn-slide'));}
  function dots(){return Array.prototype.slice.call(dotsBox.querySelectorAll('button'));}
  var info=document.getElementById('bn-info');
  /* 사진 아래 글자 영역: 날짜 · 기관/교육명 · 교육 핵심 키워드(data-kw) */
  function syncInfo(){if(!info)return;var s=slides()[idx];if(!s)return;var sm=s.querySelector('.bn-cap small'),b=s.querySelector('.bn-cap b');
    info.innerHTML='';var t=el('span','bn-t');t.appendChild(el('small',null,sm?sm.textContent:''));t.appendChild(el('b',null,b?b.textContent:''));
    var kw=s.getAttribute('data-kw');if(kw)t.appendChild(el('span','bn-kw',kw));info.appendChild(t);}
  function show(i){var s=slides(),d=dots();if(!s.length)return;idx=(i+s.length)%s.length;
    s.forEach(function(x,k){x.classList.toggle('on',k===idx);});d.forEach(function(x,k){x.classList.toggle('on',k===idx);});syncInfo();}
  /* 한 장씩 천천히(3.9초) — 부드러운 페이드, 확대·흔들림 없음 */
  function start(){stop();if(reduce||slides().length<2)return;timer=setInterval(function(){show(idx+1);},3900);}
  function stop(){if(timer)clearInterval(timer);timer=null;}
  function bindDots(){dots().forEach(function(b,k){b.addEventListener('click',function(){show(k);start();});});}
  stage.addEventListener('mouseenter',stop);stage.addEventListener('mouseleave',start);
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else start();});

  function buildBanner(items){
    stage.innerHTML='';dotsBox.innerHTML='';
    items.forEach(function(it,k){
      var a=link(it.link);a.className='bn-slide'+(k===0?' on':'');
      var im=document.createElement('img');im.src=it.photo||it.img;im.alt=(it.title||'강의 후기')+' 현장 사진';if(k)im.loading='lazy';a.appendChild(im);
      var cap=el('span','bn-cap'),t=el('span');t.appendChild(el('small',null,it.date||''));t.appendChild(el('b',null,it.title||'강의 후기'));
      cap.appendChild(t);cap.appendChild(el('i',null,'후기 보기 →'));a.appendChild(cap);stage.appendChild(a);
      var d=document.createElement('button');d.type='button';d.setAttribute('aria-label',(k+1)+'번째 사진');if(k===0)d.className='on';dotsBox.appendChild(d);
    });
    idx=0;bindDots();syncInfo();
  }
  function buildReviews(items){
    if(!grid)return;grid.innerHTML='';
    items.forEach(function(it){
      var a=link(it.link);a.className='rv';
      var th=el('span','rv-th'),im=document.createElement('img');
      im.src=it.img;im.alt=(it.title||'강의 후기')+' 후기 썸네일';im.loading='lazy';th.appendChild(im);a.appendChild(th);
      a.appendChild(el('b',null,it.title||'강의 후기'));
      a.appendChild(el('small',null,it.date||''));
      grid.appendChild(a);
    });
  }
  /* 배너 사진: 2026.11.18 — 배너 크기는 CSS(비율 고정)로, 왼쪽 글이 배너 높이에 맞춰 배치됨 */
  function fitBanner(){var bn=document.getElementById('bn');if(!bn)return;bn.style.marginTop='';stage.style.height='';}
  window.addEventListener('resize',fitBanner);window.addEventListener('load',fitBanner);fitBanner();setTimeout(fitBanner,300);

  bindDots();syncInfo();start();
  if(!window.fetch)return;
  fetch('/data/blog.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(data){
    var items=(data&&data.items||[]).filter(function(x){return x&&x.img&&x.link;});
    if(!items.length)return;
    /* 2026.11.14 배너는 강사님이 고른 현장 사진(index.html)으로 고정, 블로그는 아래 후기 칸만 자동 갱신 */
    buildReviews(items.slice(0,12));
  }).catch(function(){});
})();
