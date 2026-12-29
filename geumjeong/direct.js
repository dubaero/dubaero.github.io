/* 2026.12.29 모든 항목 탭 끝의 「직접 입력」: 연한 색으로 눈에 띄게, 적은 말은 오른쪽 결과에 바로 들어간다 */
(function(){
'use strict';
const clean=e=>{if(!e)return '';const c=e.cloneNode(true);c.querySelectorAll('small,button').forEach(x=>x.remove());return c.textContent.replace(/^\s*\d+\.\s*/,'').replace(/\s+/g,' ').trim()};
const all=()=>S.di=S.di||{},box=v=>all()[v]=all()[v]||{};
window.GJDI=(l,v)=>{const x=(all()[v||VIEW]||{})[l];return x&&x.o?String(x.x||'').trim():''};
/* 고른 말 줄과 같은 칸이 '적을 내용'에 있으면 그 칸에 바로 쓴다 */
const AL={'부탁할 내용':'덧붙일 말','함께 전할 말':'덧붙일 말','붙임':'다른 붙임'};
const line=l=>{for(const ta of document.querySelectorAll('.pane textarea[data-gl]')){const T=[...ta.closest('table').querySelectorAll('th')].map(t=>t.title);let i=T.indexOf(l);if(i<0)i=T.indexOf(AL[l]);if(i<0)i=T.indexOf(l.replace(/ \(.*$/,''));if(i>-1)return [ta,i]}return null};
const getL=q=>q[0].value.split('\n')[q[1]]||'',setL=(q,v)=>{const L=q[0].value.split('\n');while(L.length<=q[1])L.push('');L[q[1]]=v;q[0].value=L.join('\n');q[0].dispatchEvent(new Event('input',{bubbles:true}))};
/* 서식 종류에서 직접 입력을 누르면 서류 이름과 항목을 적는 화면으로 */
const KIND=/서식 종류|공문 종류|업무 고르기|어떤 문서를 만들까요|어떤 서류를 만들까요|어느 공모에 낼까요|함께 쓰는 서식|바로 해 보기/;
const name=g=>{const r=g.closest('.gjr');if(r)return clean(r.querySelector('label'));let e=g;for(let k=0;k<4&&e;k++){let p=e.previousElementSibling;while(p){if(p.matches('.gl,.gjh,.gjfh,.qh,b,h3,h4'))return clean(p);const q=p.querySelector&&p.querySelector(':scope>.gl');if(q)return clean(q);p=p.previousElementSibling}e=e.parentElement;if(!e||e.matches('.bd,.view'))break}return ''};
function run(){const P=document.querySelector('#app .view .pane');if(!P)return;
 P.querySelectorAll('.gjc,.gjb,.gjg,.tb,.chips').forEach(g=>{if(g.dataset.di||g.closest('.t16w,.l10a,.gjs,.wkg,.kts,.hpr,.mkg'))return;g.dataset.di=1;const bs=[...g.children].filter(c=>c.tagName==='BUTTON');if(!bs.length||/직접 입력/.test(g.textContent)||bs.length===1&&!/^\+/.test(bs[0].textContent)&&/QR/.test(bs[0].textContent))return;
  if(g.closest('.tbg')||g.parentElement.querySelector(':scope>.mfx-cchip'))return;
  const l=name(g);if(/^우리 센터가 하는 활동/.test(l)||/^사업$/.test(l))return;const act=/이런 활동도/.test(l),kind=KIND.test(l)||VIEW==='duty',view=VIEW,b=document.createElement('button'),D=box(view),q=act||kind?null:line(l);let d=D[l]||{};
  if(act)d={o:S.gjo||0,x:S.gjo?S.pname:''};
  b.type='button';b.textContent='직접 입력';b.className=(g.classList.contains('gjg')?'gja ':g.classList.contains('chips')?'chip ':'')+'gjdb'+(d.o?' on':'');b.setAttribute('aria-pressed',!!d.o);g.appendChild(b);
  const show=()=>{const w=document.createElement('div');w.className='gjdi';const i=document.createElement('input');i.placeholder=(act?'활동 이름':l||'내용')+'을(를) 직접 적어 주세요'.replace('을(를) ','  ');i.placeholder='직접 적어 주세요';i.setAttribute('aria-label',(act?'활동 이름':l)+' 직접 입력');i.value=act?S.pname||'':q?getL(q):d.x||'';
   i.oninput=()=>{if(act){S.pname=S.name=i.value;save();if(window.RIGHT)RIGHT()}else if(q){const r=line(l);if(r)setL(r,i.value)}else{D[l]={o:1,x:i.value};save();if(window.RIGHT)RIGHT()}};
   const x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label','직접 입력 닫기');x.onclick=()=>{i.value='';i.oninput();if(act){S.gjo=0;gjAct(0);return}delete D[l];save();w.remove();b.classList.remove('on');b.setAttribute('aria-pressed','false');if(window.RIGHT)RIGHT()};
   w.append(i,x);g.after(w);return i};
  if(d.o)show();
  b.onclick=()=>{if(kind){wkGo(14);return}if(act){S.gjo=1;S.pname=S.name='';save();gjKeep();setTimeout(()=>{const i=document.querySelector('.gjdi input[aria-label^="활동 이름"]');if(i)i.focus()},40);return}
   const n=g.nextElementSibling;if(n&&n.classList.contains('gjdi')){n.querySelector('button').onclick();return}D[l]=d={o:1,x:''};save();b.classList.add('on');b.setAttribute('aria-pressed','true');show().focus()}})}
new MutationObserver(()=>{run();fill()}).observe(document.getElementById('app'),{childList:true,subtree:true});
/* 활동 카드를 다시 고르면 직접 입력은 끈다 */
['gjAct','gjBiz'].forEach(f=>{const o=window[f];window[f]=i=>{S.gjo=0;return o(i)}});
/* 요청문에는 직접 적은 조건을 덧붙인다 */
const more=()=>{const D=all()[VIEW]||{},L=Object.keys(D).filter(k=>D[k].o&&String(D[k].x||'').trim());return L.length?'\n\n[직접 적은 조건 · 위 내용과 다르면 이것을 따라 줘]\n'+L.map(k=>'- '+(k||'조건')+': '+D[k].x.trim()).join('\n'):''};window.GJDM=more;
const ob=outBox;outBox=window.outBox=function(t,q){return ob.call(this,t,q+more())};const ap=window.aiPane;window.aiPane=function(t,q,...r){return ap.call(this,t,q+more(),...r)};
const vr=v2reset;v2reset=window.v2reset=function(){delete all()[VIEW];S.gjo=0;return vr.apply(this,arguments)};
/* 문자·홍보·후원·이달의 추천: 글 끝인사 앞에 넣고, 받는 분은 이름을 바꾼다 */
function fill(){const R=document.querySelector('#R'),h=R&&R.firstElementChild;if(!h||h.dataset.dm||!/^(month|msg|promo|donor)$/.test(VIEW))return;h.dataset.dm=1;const D=all()[VIEW]||{},E=Object.keys(D).filter(k=>D[k].o&&String(D[k].x||'').trim()).map(k=>[k,D[k].x.trim()]);if(!E.length)return;
 const who=E.filter(e=>/누구에게|받는 분/.test(e[0])).map(e=>e[1])[0],add=E.filter(e=>!/누구에게|받는 분/.test(e[0])).map(e=>e[1]).join('\n');
 const put=t=>{t=String(t||'');if(who)t=t.split('[후원자님]').join(/님$/.test(who)?who:who+'님');if(!add)return t;const L=t.split('\n\n');if(L.length>1){L.splice(L.length-1,0,add);return L.join('\n\n')}const s=t.split('\n');s.splice(Math.max(1,s.length-1),0,add);return s.join('\n')};
 const B=[...R.querySelectorAll('.box .bb')];if(VIEW==='msg'||VIEW==='donor'){CA=put(CA);CB=put(CB);[CA,CB].forEach((t,i)=>{if(B[i])B[i].textContent=t})}
 else if(VIEW==='promo'&&typeof W4!=='undefined'&&B.length&&W4.length>=B.length){B.forEach((b,i)=>{W4[i]=put(W4[i]);b.textContent=W4[i]});const o=CUR;CUR=()=>o()+more()}
 else{const o=CUR;CUR=()=>o()+more();const n=document.createElement('p');n.className='dmn';n.textContent='직접 적은 조건: '+E.map(e=>e[1]).join(' · ')+' (ChatGPT, 제미나이로 보낼 때 함께 들어가요)';h.after(n)}}
const css=document.createElement('style');css.textContent=`.dmn{margin:8px 12px;padding:8px 12px;border-radius:9px;background:#FFF1DE;color:#7A3E0C;font-weight:700}
#app .view .pane button.gjdb,#app .view .pane .mfx-cchip,#app .view.pv .chip.mfx-cchip{background:#FFE9CF!important;border:1.5px solid #E8A45C!important;color:#7A3E0C!important;font-weight:700!important}
#app .view .pane button.gjdb.on,#app .view .pane .mfx-cchip.on{background:#F7C48D!important;border-color:#B9651B!important;color:#4F2705!important}
#app .view .pane .gjg button.gjdb{align-content:center;text-align:left;font-size:16px}
.gjdi{display:flex;gap:6px;margin:6px 0 10px}.gjdi input{flex:1;min-width:0;border:1.5px solid #E8A45C;background:#FFF9F1;border-radius:9px;padding:8px 11px;font:inherit;font-size:16px;color:#302A2C}.gjdi button{flex:none;width:40px;border:1px solid #E8A45C;background:#fff;border-radius:9px;font-size:19px;color:#7A3E0C}`;document.head.appendChild(css);
run();
})();
