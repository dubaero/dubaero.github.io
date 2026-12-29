/* 2026.11.30 기흥 v2 전 화면 공통 — AI 버튼 로고 · 브랜드 색 통일
   홈 화면 'AI 앱 활용법'에 쓰인 로고와 같은 모양을 AI로 연결되는 모든 버튼 앞에 붙이고,
   버튼 바탕·테두리·글자를 그 AI 브랜드 색으로 맞춘다.
     ChatGPT   민트  #ECFDF5 / 테두리 #10A37F / 글자 #065F46
     제미나이  스카이 #EFF6FF / 테두리 #4285F4 / 글자 #1D4ED8
     Claude    피치  #FFF7ED / 테두리 #D97757 / 글자 #9A3412
     Canva     보라  #F6F0FF / 테두리 #7D2AE8 / 글자 #5B21B6
   글자에 브랜드 이름이 없는 버튼은 data-ai="gpt|gem|cl|cv" 로 표시한다. */
(function(){
if(window.__aiBrand)return; window.__aiBrand=1;

var SVG={
 gpt:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#111"/><g fill="none" stroke="#fff" stroke-width="1.5"><rect x="9.2" y="4" width="5.6" height="9.5" rx="2.8"/><rect x="9.2" y="4" width="5.6" height="9.5" rx="2.8" transform="rotate(60 12 12)"/><rect x="9.2" y="4" width="5.6" height="9.5" rx="2.8" transform="rotate(120 12 12)"/><rect x="9.2" y="4" width="5.6" height="9.5" rx="2.8" transform="rotate(180 12 12)"/><rect x="9.2" y="4" width="5.6" height="9.5" rx="2.8" transform="rotate(240 12 12)"/><rect x="9.2" y="4" width="5.6" height="9.5" rx="2.8" transform="rotate(300 12 12)"/></g></svg>',
 gem:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="GID" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1C7DFF"/><stop offset=".55" stop-color="#7B61FF"/><stop offset="1" stop-color="#E4517F"/></linearGradient></defs><path d="M12 1.5C12.6 7.4 16.6 11.4 22.5 12C16.6 12.6 12.6 16.6 12 22.5C11.4 16.6 7.4 12.6 1.5 12C7.4 11.4 11.4 7.4 12 1.5Z" fill="url(#GID)"/></svg>',
 cl:'<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="#D97757" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="12" x2="12" y2="1.8"/><line x1="12" y1="12" x2="12" y2="3.2" transform="rotate(33 12 12)"/><line x1="12" y1="12" x2="12" y2="1.8" transform="rotate(66 12 12)"/><line x1="12" y1="12" x2="12" y2="3.2" transform="rotate(98 12 12)"/><line x1="12" y1="12" x2="12" y2="1.8" transform="rotate(131 12 12)"/><line x1="12" y1="12" x2="12" y2="3.2" transform="rotate(164 12 12)"/><line x1="12" y1="12" x2="12" y2="1.8" transform="rotate(196 12 12)"/><line x1="12" y1="12" x2="12" y2="3.2" transform="rotate(229 12 12)"/><line x1="12" y1="12" x2="12" y2="1.8" transform="rotate(262 12 12)"/><line x1="12" y1="12" x2="12" y2="3.2" transform="rotate(295 12 12)"/><line x1="12" y1="12" x2="12" y2="1.8" transform="rotate(327 12 12)"/></g></svg>',
 cv:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="GID" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00C4CC"/><stop offset=".5" stop-color="#5A32FA"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="12" cy="12" r="11.5" fill="url(#GID)"/><text x="12" y="16.6" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="13" fill="#fff">C</text></svg>'
};
SVG.mu='<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#6C3BD1"/><text x="12" y="17" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">뮤</text></svg>';
SVG.fl='<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#1A73E8"/><text x="12" y="17" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">플</text></svg>';
SVG.pk='<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#2E8B3D"/><text x="12" y="17" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">피</text></svg>';
/* 프롬프트를 가져가는 자리마다 쓰는 AI 다섯 개 단추. on(앱)=누를 때 할 일, w=만들기·다듬기·쓰기 */
window.AI5=[['gpt','챗GPT'],['gemini','제미나이'],['claude','클로드'],['muse','뮤즈'],['pickle','피클']];
/* 영상은 영상 만드는 앱만 */
window.AIV=[['flow','플로우'],['muse','뮤즈'],['pickle','피클']];
window.ai5=function(on,w,c,L){return '<span class="ai5"><small>AI로 '+w+'</small>'+(L||window.AI5).map(function(a){return '<button type="button" class="'+(c||'btn')+'" data-ai="'+a[0]+'" title="'+a[1]+'로 '+w+'" aria-label="'+a[1]+'로 '+w+'" onclick="'+on(a[0]).replace(/"/g,'&quot;')+'">'+a[1]+'</button>'}).join('')+'</span>'};
var RX=[['gpt',/chat\s*gpt|챗\s*gpt/i],['gem',/제미나이|gemini/i],['cl',/claude|클로드/i],['cv',/canva|캔바/i]];
var ALIAS={chatgpt:'gpt',gemini:'gem',gem:'gem',gpt:'gpt',claude:'cl','cl':'cl',canva:'cv',cv:'cv',muse:'mu',pickle:'pk',flow:'fl',cla:'cl'};
var CAND='button,a[href],[role="tab"],[role="button"]';

var UID=0;
function icon(b){
  var s=SVG[b];
  if(s.indexOf('GID')>-1){ var id='abx'+b+(++UID); s=s.split('GID').join(id); }
  return s;
}
function brandOf(el){
  var d=ALIAS[(el.getAttribute('data-ai')||'').toLowerCase().trim()];
  if(d)return d;
  var t=(el.textContent||'').replace(/\s+/g,' ').trim();
  if(!t||t.length>60)return null;
  var hit=null,n=0;
  for(var i=0;i<RX.length;i++){ if(RX[i][1].test(t)){hit=RX[i][0];n++;} }
  return n===1?hit:null;
}
function blocked(el){
  if(el.hasAttribute('data-aib'))return true;
  if(el.closest('#rg-gate,[data-go],.q,.tile,.dw-pick,.dw-tabs,#tiles'))return true;
  if(el.parentElement&&el.parentElement.closest('button,a[href],[role="tab"]'))return true;
  return false;
}
function paint(el,b){
  el.setAttribute('data-aib',b);
  el.classList.add('aib');
  if(!el.querySelector('.aibic,.lgo,.ai-ic')){
    var s=document.createElement('span');
    s.className='aibic'; s.setAttribute('aria-hidden','true'); s.innerHTML=icon(b);
    el.insertBefore(s,el.firstChild);
  }
}
var seen=new WeakMap();
function scan(){
  var list=document.querySelectorAll(CAND);
  for(var i=0;i<list.length;i++){
    var el=list[i];
    if(blocked(el))continue;
    var t=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(seen.get(el)===t)continue;
    seen.set(el,t);
    var b=brandOf(el); if(b)paint(el,b);
  }
}
var q=false;
function later(){ if(q)return; q=true; requestAnimationFrame(function(){ q=false; try{scan()}catch(e){} }); }

/* 페이지 안의 !important 규칙보다 세게 잡으려고 쓰지 않는 id 두 개로 특이도를 올린다. */
var P=':not(#ai-brand-x):not(#ai-brand-y)';
var css=''
+'.aib{--ab:#10A37F;--abg:#ECFDF5;--abg2:#D6F5EA;--abg3:#C3EFE0;--atx:#065F46}'
+'.aib[data-aib="gem"]{--ab:#4285F4;--abg:#EFF6FF;--abg2:#DBEAFE;--abg3:#C9DDFD;--atx:#1D4ED8}'
+'.aib[data-aib="cl"]{--ab:#D97757;--abg:#FFF7ED;--abg2:#FFEBD9;--abg3:#FFDCC2;--atx:#9A3412}'
+'.aib[data-aib="cv"]{--ab:#7D2AE8;--abg:#F6F0FF;--abg2:#EADDFF;--abg3:#DCCBFF;--atx:#5B21B6}'
+'.aib[data-aib="mu"]{--ab:#6C3BD1;--abg:#F5F0FF;--abg2:#E9DEFF;--abg3:#DCCBFF;--atx:#4C2499}'
+'.aib[data-aib="pk"]{--ab:#2E8B3D;--abg:#EFF9F0;--abg2:#DCF2DF;--abg3:#C8E9CD;--atx:#1E5F2A}'
+'.aib[data-aib="fl"]{--ab:#1A73E8;--abg:#EEF5FF;--abg2:#DCEAFE;--abg3:#C7DDFC;--atx:#174EA6}'
+'.ai5{display:inline-flex;flex-wrap:wrap;align-items:center;gap:5px}.ai5 small{font-size:14px;font-weight:700;color:#4a5560;margin-right:2px;white-space:nowrap}.ai5 button{white-space:nowrap}'
+P+'.aib{background:var(--abg)!important;border-color:var(--ab)!important;color:var(--atx)!important;'
 +'box-shadow:inset 0 0 0 1px var(--ab)!important;transition:background .15s ease,border-color .15s ease,color .15s ease}'
+P+'.aib:hover{background:var(--abg2)!important;border-color:var(--ab)!important;color:var(--atx)!important}'
+P+'.aib.btn.fill,'+P+'.aib.btn.p,'+P+'.aib.jx-b.fill,'+P+'.aib.p,'+P+'.aib.s{background:var(--abg2)!important}'
+P+'.aib.btn.fill:hover,'+P+'.aib.btn.p:hover,'+P+'.aib.jx-b.fill:hover,'+P+'.aib.p:hover,'+P+'.aib.s:hover{background:var(--abg3)!important}'
+P+'.aib.on,'+P+'.aib[aria-selected="true"],'+P+'.aib[aria-pressed="true"]{background:var(--abg3)!important;border-color:var(--ab)!important;color:var(--atx)!important}'
+P+'.aib .aibic{display:inline-flex;align-items:center;justify-content:center;width:1.12em;height:1.12em;margin-right:.4em;flex:none;vertical-align:-.18em;line-height:0}'
+P+'.aib .aibic svg{width:100%;height:100%;display:block;border-radius:3px}'
+'.atabs .at'+P+'.aib{border:1px solid var(--ab)!important;background:var(--abg)!important;color:var(--atx)!important}'
+'.atabs .at'+P+'.aib.on{background:var(--abg3)!important;border-color:var(--ab)!important;font-weight:800}'
+'.atabs .at'+P+'.aib .aibic{width:1.25em;height:1.25em;margin-right:0}'
+'.apptop .atabs .at'+P+'.aib{padding:9px 16px!important}'
+'.aig-app button'+P+'.aib{background:var(--abg)!important;color:var(--atx)!important;border:1.5px solid var(--ab)!important}'
+'.aig-app button'+P+'.aib.on{background:var(--abg3)!important;color:var(--atx)!important;box-shadow:0 2px 6px rgba(0,0,0,.10)!important}'
+'.aig-app button'+P+'.aib .aibic{width:1.15em;height:1.15em;margin-right:.35em}'
+'.hai button'+P+'.aib{border-color:var(--ab)!important;border-left:5px solid var(--ab)!important;background:var(--abg)!important}'
+'.hai button'+P+'.aib:hover{background:var(--abg2)!important}'
+'.hai button'+P+'.aib>b{color:var(--atx)!important}'
+'@media(max-width:640px){'+P+'.aib .aibic{width:1.05em;height:1.05em}}';

var st=document.createElement('style'); st.id='ai-brand-css'; st.textContent=css;
(document.body||document.head||document.documentElement).appendChild(st);

scan();
document.addEventListener('DOMContentLoaded',scan);
window.addEventListener('hashchange',later);
window.addEventListener('popstate',later);
function watch(){ new MutationObserver(later).observe(document.body,{childList:true,subtree:true}); }
if(document.body)watch(); else document.addEventListener('DOMContentLoaded',watch);
window.aiBrandScan=later;
})();
