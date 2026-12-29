/* 2026.12.29 첫 화면 맨 위 '오늘의 실습', AI 활용법 아래 영상 앱 바로가기, 위쪽 공간과 스크롤 줄이기 */
(function(){
'use strict';
const TD=[['메모로 서식 채우기','보고서·회의록·계획서',"lmGo()"],['웹진 만들기','사진만 넣으면 바로',"mkGo()"],['홍보물 만들기','포스터·카드뉴스·웹툰','gnGo()'],['활동 후기 쓰기','블로그·인스타·홈페이지','hgGo()'],['재미있는 영상 만들기','플로우·뮤즈·피클',"clFun()"],['업무 워드클라우드','맡기고 싶은 업무 고르기',"go('wcloud')"]];
/* 활동 후기: 활동을 고르면 블로그·인스타·카카오톡·홈페이지 글이 한 번에 나오는 원래 화면 */
window.hgGo=()=>{S.pr=1;save();go('promo')};
window.tdP=(m,k,v)=>{S.ps=Object.assign(S.ps||{},{m,[k]:v});save();go('poster')};
const AV=[['플로우','후기 사진으로 영상 만들기','https://flow.google.com/','#1a73e8','플'],['뮤즈','메타 AI 비서 · 영상 부탁하기','https://muse.ai/','#6C3BD1','뮤'],['피클','피클 AI 비서에게 부탁하기','https://pickle.com/','#2E8B3D','피']];
const out=HL.filter(h=>/^오늘의 실습|^센터 공지 홍보|^월별 웹진|^갤러리 사진|^만든 그림/.test(h[0]));out.forEach(h=>HL.splice(HL.indexOf(h),1));
const oh=VIEWS.home;VIEWS.home=()=>oh().replace('<div class="cols">',()=>'<section class="tdy"><span class="tdm"><b>오늘의 실습 6가지</b></span><div>'+TD.map(t=>'<button type="button" onclick="'+t[2].replace(/"/g,'&quot;')+'"><b>'+t[0]+'</b><span>'+t[1]+'</span></button>').join('')+'</div></section><div class="cols">')
 .replace(/(<div class="hai">[\s\S]*?)<\/div>\s*<\/section>/,(m,a)=>a+AV.map(v=>'<a class="hav" href="'+v[2]+'" target="_blank" rel="noopener"><i style="background:'+v[3]+'">'+v[4]+'</i><b>'+v[0]+'</b><span>'+v[1]+'</span><em>열기 ↗</em></a>').join('')+'</div></section>');
const css=document.createElement('style');css.textContent=`
.tdy{display:grid;grid-template-columns:170px minmax(0,1fr);gap:8px;margin:8px 0;padding:8px;background:#fff;border:1.5px solid #FFC79B;box-sizing:border-box}.tdy>div{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.tdy button{border:1px solid #F1C9A4;background:#FFF8F0;border-radius:9px;padding:6px 10px;text-align:left;display:grid;align-content:center;min-height:50px;font:inherit;cursor:pointer;color:#302A2C}.tdy button b{font-size:16.5px;font-weight:800;line-height:1.25}.tdy button span{font-size:13.5px;color:#5b5558;line-height:1.3}.tdy button:hover{border-color:#D9722B;background:#FFEFDF}.tdy .tdm{background:#D9602B;color:#fff;border-radius:9px;padding:6px 10px;display:grid;align-content:center;min-height:38px;box-sizing:border-box}.tdy .tdm b{font-size:18px}.tdy .tdm span{color:#fff}
.hav{display:flex;align-items:center;gap:8px;border:1px solid #DDE2E8;border-radius:10px;background:#fff;padding:6px 10px;text-decoration:none;color:#302A2C;min-height:42px;box-sizing:border-box}.hav i{flex:none;width:26px;height:26px;border-radius:8px;color:#fff;font-style:normal;font-weight:800;font-size:14px;display:grid;place-items:center}.hav b{font-size:16.5px;white-space:nowrap}.hav span{font-size:14px;flex:1;min-width:0;word-break:keep-all;line-height:1.3}.hav em{font-style:normal;font-weight:700;font-size:14px;color:#1D663E;white-space:nowrap}.hav:hover{border-color:#237A4B;background:#F3FAF5}
@media(min-width:901px){
html body #app .hp .jban{min-height:0!important;height:auto!important;padding:12px 40px!important}html body #app .hp .jban h1{font-size:23px!important;line-height:1.32!important;margin:2px 0 8px!important}
html body #app .hp .cols{display:grid!important;grid-template-columns:minmax(0,2.15fr) minmax(0,1fr) minmax(0,1.05fr)!important;gap:10px!important;align-items:start}
html body #app .hp .col{height:auto!important;padding-bottom:8px}html body #app .hp #hl{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:column;grid-template-rows:repeat(var(--hr,13),auto);column-gap:14px;height:auto!important}
html body #app .hp #hl li{min-height:0!important;padding:3px 0!important;gap:5px!important}html body #app .hp #hl li button svg{display:none!important}html body #app .hp #hl li button{min-width:0!important;padding-left:9px!important;padding-right:9px!important}
html body #app .hp #hq.qg{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:none!important;grid-auto-rows:auto!important;gap:6px!important;height:auto!important;flex:none!important}html body #app .hp #hq .q{min-height:52px!important;height:auto!important;padding:6px 10px!important}
html body #app .hp .hai{display:grid!important;grid-auto-rows:auto!important;gap:5px!important;height:auto!important;flex:none!important}html body #app .hp .hai button[data-k]{min-height:42px!important;height:auto!important;padding:4px 10px!important}
/* 안쪽 화면: 왼쪽과 오른쪽을 따로 넘겨 페이지는 움직이지 않는다 */
body:has(#app>.view .gjpick,#app>.view .ntw,#app>.view .rvp,#app>.view .mkl) header{height:auto!important;min-height:0!important;padding-top:3px!important;padding-bottom:3px!important}
#app>.view:has(.gjpick,.ntw,.rvp,.mkl){height:calc(100dvh - var(--gjt,56px) - 6px)!important;min-height:420px;overflow:hidden;align-items:stretch}
body:has(#app>.view .gjpick,#app>.view .ntw,#app>.view .rvp,#app>.view .mkl) .gfoot{display:none}
#app>.view:has(.gjpick,.ntw,.rvp,.mkl)>*{min-height:0!important;height:100%!important;max-height:100%!important;overflow:auto!important;box-sizing:border-box}
#app>.view:has(.gjpick,.ntw,.rvp,.mkl) .pane>.hd{position:sticky;top:0;z-index:5;padding:5px 12px!important;margin-bottom:2px!important;min-height:0!important}
#app>.view:has(.gjpick,.ntw,.rvp,.mkl) .pane .bd{overflow:visible!important;height:auto!important;max-height:none!important}
#app>.view:has(.gjpick,.ntw,.rvp,.mkl) #R .out,#app>.view:has(.gjpick,.ntw,.rvp,.mkl) #R .lst{overflow:visible!important;max-height:none!important;height:auto!important}
}
/* 고르는 칸은 이름만 짧게 */
.view .gjg:not(.l10):not(.ktg) .gja{min-height:36px;align-content:center;padding:4px 9px}.view .gjg:not(.l10):not(.ktg) .gja span{display:none}.view .gjg{gap:4px}
#app>.view>*{scroll-behavior:auto!important}
.view .gjr{padding-top:3px;padding-bottom:3px}.ktt{padding:6px 10px}.view #R .bar{padding-top:5px;padding-bottom:5px}
@media(max-width:900px){#app>.view:has(.gjpick){grid-template-columns:minmax(0,1fr)!important}.tdy{grid-template-columns:1fr;margin:6px 0}.tdy>div{grid-template-columns:repeat(2,minmax(0,1fr))}.tdy button{padding:5px 7px;min-height:44px}.tdy button b{font-size:15px}.tdy>div button span{display:none}.view .hd button{white-space:nowrap;padding-left:10px!important;padding-right:10px!important}.view .hd h1,.view .hd h2,.view .hd b{font-size:17px!important;line-height:1.25!important}body:has(#app>.view) header .mark,body:has(#app>.view) header>*:first-child{min-width:0}html body #app .hp .jban{padding:12px 14px!important;min-height:0!important}html body #app .hp .jban h1{font-size:18px!important;line-height:1.35!important;margin:2px 0 8px!important;word-break:keep-all;letter-spacing:-.04em}}`;document.head.appendChild(css);
/* 위에서부터 화면이 시작하는 자리 재기 */
const fit=()=>{const v=document.querySelector('#app>.view');if(v)document.documentElement.style.setProperty('--gjt',Math.round(v.getBoundingClientRect().top+scrollY)+'px');const h=document.getElementById('hl');if(h)h.style.setProperty('--hr',Math.ceil(h.children.length/2))};
/* 누를 때마다 화면을 다시 그려도 보던 자리를 지킨다 */
const PS={};let lv='';const _rd=render;render=function(){const v=document.querySelector('#app>.view'),k=lv;if(v)[...v.children].forEach((c,i)=>PS[k+i]=c.scrollTop);const r=_rd.apply(this,arguments);fit();back();return r};window.render=render;const back=()=>{const v=document.querySelector('#app>.view');if(!v)return;const same=lv===VIEW;lv=VIEW;[...v.children].forEach((c,i)=>{const k=VIEW+i;if(!same)PS[k]=0;else if(PS[k]&&c.scrollTop!==PS[k])c.scrollTop=PS[k]})};
new MutationObserver(()=>requestAnimationFrame(fit)).observe(document.getElementById('app'),{childList:true});addEventListener('resize',fit);
lv=VIEW;render();
})();

(function(){const h=HL.find(x=>x[0].startsWith('업무별 서식 16'));if(h){h[0]='모집·소식·문자 글 쓰기';h[1]="t16Go('봉사자 모집 안내')"}if(VIEW==='home')render()})();
