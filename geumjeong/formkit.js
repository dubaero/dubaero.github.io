/* 2026.12.29 모든 서식 공통: 항목 넣고 빼기, 활동 사진 넣기(2장이면 두 칸으로 나뉨). 워드·한글·PDF에도 그대로 들어간다 */
(function(){
'use strict';
const PH={};let BASE=null,KEY='',OUT='';/* 사진은 이 창에만 둔다 */
const nm=t=>{const s=String(t||'').replace(/\s+/g,' ').trim();return /^\S( \S)+$/.test(s)?s.replace(/ /g,''):s};
const fx=()=>{S.fx=S.fx||{};return S.fx[KEY]=S.fx[KEY]||{h:[],a:[]}};
const wide=rows=>Math.max(...tblAt(rows).flat().map(c=>c._at+(c.span||1)));
/* 표에서 항목 찾기. 결과: {n:이름, bi, k:'pair'|'rows'|'col', r, c, to} */
function scan(B){const L=[],seen={};const add=(n,o)=>{n=nm(n);if(!n)return;seen[n]=(seen[n]||0)+1;L.push(Object.assign(o,{n:seen[n]>1?n+' ('+seen[n]+')':n}))};
 B.forEach((b,bi)=>{if(b.t==='p'){const m=/^\s+[가-하]\. ([^:]{1,14}): /.exec(b.text);if(m)add(m[1],{bi,k:'line'});else if(b.bold&&B[bi+1]&&(B[bi+1].t==='table'||B[bi+1].t==='p'&&!B[bi+1].bold))add(b.text,{bi,k:'sec'});return}
  if(b.t!=='table')return;const R=b.rows,flat=R.every(r=>r.length===R[0].length&&r.every(c=>!c.span&&!(c.rs>1)));
  if(flat&&R.length>1&&R[0].length>1&&R[0].every(c=>c.label)&&!R.slice(1).some(r=>r.slice(1).some(c=>c.label))){R[0].forEach((c,i)=>add(c.text,{bi,k:'col',c:i}));return}
  for(let r=0;r<R.length;r++){const row=R[r];
   if(row.length===1&&row[0].label&&R[r+1]&&R[r+1].length===1&&!R[r+1][0].label){add(row[0].text,{bi,k:'rows',r,to:r+1});r++;continue}
   const own=row.filter(c=>!c.label);if(own.length===1&&!row.some(c=>c.label&&!(c.rs>1))){const m=/^(잘된 점|개선할 점|다음 활동을 위한 준비사항)(\n|$)/.exec(own[0].text||'');if(m)add(m[1],{bi,k:'rows',r,to:r})}
   if(row.every(c=>c.label)&&!row.some(c=>c.rs>1))continue;
   for(let c=0;c<row.length;c++){const q=row[c];if(!q.label)continue;
    if(q.rs>1){add(q.text,{bi,k:'rows',r,to:r+q.rs-1});continue}
    if(row[c+1]&&!row[c+1].label&&(!row[c+2]||row[c+2].label))add(q.text,{bi,k:'pair',r,c})}}});
 return L}
function cut(B,hid){const L=scan(B),kill=L.filter(i=>hid.includes(i.n));if(!kill.length)return B;
 const out=B.map(b=>b.t==='table'?Object.assign({},b,{rows:b.rows.map(r=>r.map(c=>Object.assign(Object.create(null),{_c:c,label:c.label,span:c.span,rs:c.rs})))}):b);
 const drop={};kill.forEach(i=>{const b=out[i.bi];if(!b)return;if(i.k==='line'){out[i.bi]=null;return}if(i.k==='sec'){out[i.bi]=out[i.bi+1]=null;return}
  if(i.k==='col'){(b._x=b._x||[]).push(i.c);return}
  const D=drop[i.bi]=drop[i.bi]||new Set();
  if(i.k==='rows'){for(let r=i.r;r<=i.to;r++)D.add(r);return}
  const row=b.rows[i.r];row[i.c]._d=row[i.c+1]._d=1});
 return out.map((b,bi)=>{if(!b||b.t!=='table')return b;let R=b.rows,W=b.w,D=drop[bi]||new Set();const full=wide(B[bi].rows);
  if(b._x){R=R.map(r=>r.filter((c,i)=>!b._x.includes(i)));W=W&&W.filter((x,i)=>!b._x.includes(i));if(!R[0].length)return null}
  R=R.map((r,ri)=>{if(!r.some(c=>c._d))return r;const gone=r.filter(c=>c._d).reduce((a,c)=>a+(c.span||1),0),keep=r.filter(c=>!c._d);
   if(!keep.length||keep.every(c=>c.rs>1)){D.add(ri);return r}
   const last=[...keep].reverse().find(c=>!c.label)||keep[keep.length-1];last.span=(last.span||1)+gone;return keep});
  /* 빠진 줄에 걸친 세로 칸 고치기 */
  R.forEach((r,ri)=>r.forEach(c=>{if(!(c.rs>1))return;const rows=[];for(let k=ri;k<ri+c.rs;k++)if(!D.has(k))rows.push(k);if(!rows.length)return;c.rs=rows.length;if(D.has(ri)){c._mv=1;R[rows[0]].unshift(c)}}));
  R=R.filter((r,ri)=>!D.has(ri)).map(r=>r.map(c=>{const o=c._c;if((o.span||0)===(c.span||0)&&(o.rs||0)===(c.rs||0))return o;const n=Object.create(o);Object.defineProperty(n,'text',{get:()=>o.text,set:v=>{o.text=v},enumerable:true});n.span=c.span>1?c.span:0;n.rs=c.rs>1?c.rs:0;['label','q','opt','tall','img'].forEach(k=>n[k]=o[k]);return n}));
  return R.length?{t:'table',w:W&&W.length===full||b._x?W:undefined,rows:R}:null}).filter(Boolean)}
/* 표가 어긋나지 않는지: 모든 자리가 한 번씩만 채워져야 한다 */
const fine=B=>B.every(b=>{if(b.t!=='table')return true;const A=tblAt(b.rows),W=wide(b.rows),g=A.map(()=>Array(W).fill(0));let k=true;A.forEach((r,i)=>r.forEach(c=>{for(let a=0;a<(c.rs||1);a++)for(let z=0;z<(c.span||1);z++){if(!g[i+a])k=false;else g[i+a][c._at+z]++}}));return k&&g.every(r=>r.every(x=>x===1))});
const items=()=>{const g=fine(BASE);return scan(BASE).filter(i=>/[가-힣]{2}/.test(i.n)&&(!g||fine(cut(BASE,[i.n]))))};
/* 공문처럼 가. 나. 다. 로 된 줄은 다시 번호를 매긴다 */
function reno(B){let n=0;return B.map(b=>{if(b.t==='p'&&/^\d+\. /.test(b.text))n=0;return b.t==='p'&&/^\s+[가-하]\. /.test(b.text)?Object.assign({},b,{text:b.text.replace(/^(\s+)[가-하]\./,(m,a)=>a+'가나다라마바사아자차카타파하'[n++]+'.')}):b})}
function plus(B,A){if(!A.length)return B;const L=scan(B),line=L.filter(i=>i.k==='line').pop();
 if(line){const o=B.slice();o.splice(line.bi+1,0,...A.map(a=>({t:'p',text:'    가. '+a.n+': '+(a.text||'[입력]')})));return o}
 const cnt={};L.forEach(i=>{if(i.k==='pair')cnt[i.bi]=(cnt[i.bi]||0)+1});const bi=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
 if(bi===undefined){const o=B.slice();let at=o.findIndex(b=>b.t==='sign');if(at<0)at=o.length;o.splice(at,0,{t:'table',w:[1.2,4.8],rows:A.map(a=>[{text:a.n,label:1},a])});return o}
 const b=B[bi],cols=wide(b.rows),p=L.filter(i=>i.k==='pair'&&i.bi==bi),main=p.filter(i=>i.c===0),z=(main.length?main:p).slice().pop(),q=b.rows[z.r][z.c],ls=Math.min(main.length?q.span||1:1,cols-1)||1;
 let at=z.r+1;/* 세로로 합친 칸 안에는 넣지 않는다 */b.rows.forEach((r,ri)=>r.forEach(c=>{if(c.rs>1&&ri<at&&ri+c.rs>at)at=ri+c.rs}));
 const rows=b.rows.slice();rows.splice(at,0,...A.map(a=>[{text:a.n,label:1,span:ls>1?ls:0},Object.defineProperty({span:cols-ls>1?cols-ls:0},'text',{get:()=>a.text,set:v=>{a.text=v;save()},enumerable:true})]));
 return B.map((x,i)=>i==bi?Object.assign({},b,{rows}):x)}
const PHOTO=/^활동 ?사진/;
const hasPh=B=>B.some(b=>b.t==='table'&&b.rows.some(r=>r.length===1&&r[0].label&&PHOTO.test(nm(r[0].text)))),canPh=B=>hasPh(B)||/결과보고서|일지/.test(KEY)&&!/업무일지/.test(KEY.replace(/s/g,''));/* 사진은 활동 일지와 결과보고서에만 */
/* 사진 줄: 1장은 넓게, 2장부터 두 칸씩 */
function pics(B,L){if(!L.length)return B;const rows=[];for(let i=0;i<L.length;i+=2)rows.push(L[i+1]?[cell(L[i]),cell(L[i+1])]:[Object.assign(cell(L[i]),{span:2})]);
 function cell(p){const o={img:p};Object.defineProperty(o,'text',{get:()=>p.t||'',set:v=>{p.t=v},enumerable:true});return o}
 let done=0;const o=B.map(b=>{if(done||b.t!=='table'||wide(b.rows)!==1)return b;const i=b.rows.findIndex(r=>r[0].label&&PHOTO.test(nm(r[0].text)));if(i<0||!b.rows[i+1])return b;done=1;
  const two=r=>r.map(c=>{const n={label:c.label,span:2};Object.defineProperty(n,'text',{get:()=>c.text,set:v=>{c.text=v},enumerable:true});return n});
  return {t:'table',w:[1,1],rows:[...b.rows.slice(0,i+1).map(two),...rows,...b.rows.slice(i+2).map(two)]}});
 const hd=o.findIndex(b=>b.t==='p'&&b.bold&&PHOTO.test(nm(b.text)));if(!done&&hd>=0)o.splice(hd+1,0,{t:'table',w:[1,1],rows});else if(!done){let at=o.findIndex(b=>b.t==='sign');if(at<0)at=o.length;o.splice(at,0,{t:'table',w:[1,1],rows:[[{text:'활동 사진',label:1,span:2}],...rows]})}
 return brk(o)}
/* 사진이 앞쪽에 다 들어가지 않으면 사진 표를 새 쪽에서 시작한다 (A4 한 쪽을 810으로 어림) */
function brk(o){const i=o.findIndex(b=>b.t==='table'&&b.rows.some(r=>r.some(c=>c.img)));if(i<1)return o;let y=0;
 o.slice(0,i).forEach(b=>{if(b.t!=='table'){y+=b.t==='title'?32:b.t==='approval'?70:22*String(b.text||'').split('\n').length;return}const W=wide(b.rows),s=(b.w&&b.w.length===W)?b.w:Array(W).fill(1),T=s.reduce((a,x)=>a+x,0);tblAt(b.rows).forEach(r=>{y+=13+20*Math.max(...r.map(c=>{if(c.rs>1)return 1;const n=Math.max(3,Math.floor(44*s.slice(c._at,c._at+(c.span||1)).reduce((a,x)=>a+x,0)/T));return String(c.text||'').split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil(l.length*.85/n)),0)}))})});
 const p=o[i].rows.find(r=>r.some(c=>c.img)),need=60+(p.length>1?225:325)+o.slice(i+1).reduce((a,b)=>a+(b.t==='sign'?85:b.t==='table'?0:22),0);if(y+need<=790)return o;
 if(o[i-1].t==='p')return o.map((b,j)=>j===i-1?Object.assign({},b,{brk:1}):b);const q=o.slice();q.splice(i,0,{t:'p',text:'',brk:1});return q}
const E=esc,btn=(f,t,c)=>'<button type="button" class="'+(c||'')+'" onclick="'+f+'">'+t+'</button>';
function bar(){const f=fx(),L=items(),P=PH[KEY]||[],own=VIEW==='ilji',open=S.fxo;
 return '<div class="fxk">'+(VIEW==='today'?gjSgH('off'):'')+(canPh(BASE)?'<div class="fxr"><b>활동 사진</b><label class="fxu"><input type="file" accept="image/*" multiple onchange="fxPic(this)">사진 넣기</label>'+P.map((p,i)=>'<span class="fxp"><img src="'+p.u+'" alt="넣은 사진 '+(i+1)+'"><button type="button" aria-label="'+(i+1)+'번 사진 빼기" onclick="fxPx('+i+')">×</button></span>').join('')+(P.length?'':'<small>2장은 한 줄, 4장은 두 줄로 들어가요</small>')+btn('fxImg()','서식을 이미지로 받기')+'</div>':'')
 +(own?'':'<div class="fxr"><b>항목</b>'+btn('fxO()',(open?'접기':'항목 빼기·추가'),'fxt')+(f.h.length||f.a.length?'<small>'+[f.h.length&&'뺀 항목 '+f.h.length+'개',f.a.length&&'추가한 항목 '+f.a.length+'개'].filter(Boolean).join(' · ')+'</small>'+btn('fxZ()','처음 항목으로'):'')+'</div>'
 +(open?'<div class="fxl">'+L.map((i,j)=>'<button type="button" aria-pressed="'+!f.h.includes(i.n)+'" class="'+(f.h.includes(i.n)?'':'on')+'" onclick="fxH('+j+')">'+(f.h.includes(i.n)?'＋ ':'✓ ')+E(i.n)+'</button>').join('')+f.a.map((a,j)=>'<button type="button" class="on ad" onclick="fxX('+j+')">'+E(a.n)+' ×</button>').join('')+'</div><div class="fxa"><input id="fxn" placeholder="추가할 항목 (쉼표로 여러 개)" aria-label="넣을 항목 이름"><input id="fxv" placeholder="적을 내용" aria-label="적을 내용" onkeydown="if(event.key===\'Enter\')fxA()">'+btn('fxA()','추가','fxg')+'</div>':''))+'</div>'}
function build(){let ex=0;const f=fx();let B=cut(BASE,VIEW==='ilji'?[]:f.h);if(VIEW!=='ilji')B=plus(B,f.a);if(BASE.some(b=>b.t==='p'&&/^\s+[가-하]\. /.test(b.text)))B=reno(B);const P=PH[KEY]||[];B=canPh(BASE)?pics(B,P):B;if(VIEW==='today'){const c=gjSg('off');if(c.n)B=[{t:'approval',labels:c.labels}].concat(B);if(c.sign&&!B.some(b=>b.t==='sign'))B=B.concat(gjSgB());ex=c.n||c.sign?1:0}DOCB=B;DOCN=P.length?OUT.replace(/^빈 서식_/,''):OUT;return f.h.length+f.a.length+P.length+ex}
function paint(first){const R=document.getElementById('R'),p=R&&R.querySelector('.dpaper');if(!p)return;const n=build();if(n||!first)p.innerHTML=VIEW==='gong'&&window.GJPAPER?GJPAPER(DOCB):blocksHTML(DOCB,true);
 let k=R.querySelector('.fxk');if(!k){k=document.createElement('div');const a=R.querySelector('.gjs')||R.querySelector('.bar');a.insertAdjacentElement('afterend',k)}k.outerHTML=bar()}
function start(){BASE=null;const R=document.getElementById('R'),p=R&&R.querySelector('.dpaper');if(!p||!DOCB||!DOCB.length||!R.querySelector('.bar')||p.querySelector('.ow,.owt')||p.closest('.mform'))return;if((VIEW==='docf'||VIEW==='kit')&&typeof S.kv==='number'||VIEW==='today'&&!document.getElementById('lmt'))return;
 const t=DOCB.find(b=>b.t==='title')||DOCB.find(b=>b.bold&&b.t==='center');KEY=VIEW==='gong'?'공문':nm(t?t.text:DOCN);OUT=DOCN;BASE=DOCB;paint(1)}
const again=()=>{save();paint()};
window.fxO=()=>{S.fxo=!S.fxo;again()};window.fxH=j=>{const f=fx(),n=items()[j].n,h=f.h.includes(n)?f.h.filter(x=>x!==n):f.h.concat(n);if(fine(BASE)&&!fine(cut(BASE,h)))return toast('다른 항목을 먼저 넣은 뒤 빼 주세요');f.h=h;again()};window.fxX=j=>{fx().a.splice(j,1);again()};window.fxZ=()=>{S.fx[KEY]={h:[],a:[]};again()};
window.fxA=()=>{const n=document.getElementById('fxn').value.trim(),v=document.getElementById('fxv').value.trim();if(!n)return document.getElementById('fxn').focus();const N=n.split(',').map(x=>x.trim()).filter(Boolean);N.forEach(x=>fx().a.push({n:x,text:N.length>1?'':v}));again();document.getElementById('fxn').focus()};
const load=f=>new Promise(ok=>{const u=URL.createObjectURL(f),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);ok(null)};im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const d=c.toDataURL('image/jpeg',.86),s=atob(d.split(',')[1]),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);ok({u:d,b,w:c.width,h:c.height,t:''})};im.src=u});
window.fxPic=async el=>{const k=KEY,A=[...el.files],L=(await Promise.all(A.map(load))).filter(Boolean);el.value='';if(L.length)PH[k]=(PH[k]||[]).concat(L).slice(0,20);toast(L.length<A.length?'열 수 없는 사진은 빼고 '+L.length+'장을 넣었어요':'사진 '+L.length+'장을 서식에 넣었어요');if(k===KEY)paint()};
/* 화면의 서식을 그대로 그림 한 장으로 */
const CP=['display','padding','margin','border-top','border-right','border-bottom','border-left','border-collapse','border-spacing','table-layout','background-color','color','font-size','font-weight','line-height','letter-spacing','text-align','vertical-align','white-space','word-break','overflow-wrap','width','max-width','box-sizing','object-fit','gap','grid-template-columns','flex','flex-direction','justify-content','align-items','min-height','float'];
const shot=async p=>{const n=p.cloneNode(true),A=[p,...p.querySelectorAll('*')],Bn=[n,...n.querySelectorAll('*')];A.forEach((a,i)=>{const c=getComputedStyle(a),b=Bn[i];b.removeAttribute('class');b.removeAttribute('contenteditable');b.setAttribute('style',CP.map(k=>k+':'+c.getPropertyValue(k)).join(';')+(/IMG|T[DH]/.test(a.tagName)?';height:'+c.height:''))});n.style.margin='0';n.style.border='0';n.style.background='#fff';n.style.fontFamily="'Malgun Gothic','Apple SD Gothic Neo',sans-serif";n.style.width=p.offsetWidth+'px';n.style.maxWidth='none';n.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
 const W=p.offsetWidth,H=Math.ceil(p.scrollHeight*1.12)+20,z=Math.min(2,15000/H),s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'"><foreignObject width="100%" height="100%">'+new XMLSerializer().serializeToString(n)+'</foreignObject></svg>',im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode();await new Promise(r=>setTimeout(r,150));
 const c=document.createElement('canvas');c.width=W*z;c.height=H*z;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);let y=c.height-1;for(;y>200;y-=8){const d=g.getImageData(0,y,c.width,1).data;let q=0;for(let i=0;i<d.length;i+=16)if(d[i]<235){q=1;break}if(q)break}
 const o=document.createElement('canvas');o.width=c.width;o.height=Math.min(c.height,Math.round(y+50*z));o.getContext('2d').drawImage(c,0,0);return o};
window.fxImg=async()=>{const p=document.querySelector('#R .dpaper');if(!p)return;try{const c=await shot(p),b=await new Promise(r=>c.toBlob(r,'image/png'));saveFile(DOCN+'.png',b,null)}catch(_){toast('이미지로 바꾸지 못했어요. PDF로 받아 주세요')}};
window.fxPx=i=>{PH[KEY].splice(i,1);paint()};
/* 오른쪽 화면이 새로 그려질 때마다 붙는다 */
const _r=render;render=window.render=function(){const o=_r.apply(this,arguments);hook();return o};
function hook(){const R0=window.RIGHT;if(!R0){start();return}if(!R0._fx){const W=function(){const o=R0.apply(this,arguments);start();return o};W._fx=1;W._w=R0._w;window.RIGHT=W}start()}
const css=document.createElement('style');css.textContent='.fxk{display:grid;gap:6px;margin:4px 12px 6px;padding:7px 10px;border:1px solid #F1C9A4;background:#FFF9F2;border-radius:10px}.fxr{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.fxr>b{font-size:15.5px;min-width:64px}.fxr small{font-size:14px;color:#5b5558}.fxk button{border:1px solid #d5dbe0;background:#fff;border-radius:8px;min-height:34px;padding:3px 11px;font:inherit;font-size:15px;color:#302A2C}.fxk .fxt,.fxk .fxg{background:#237A4B;border-color:#237A4B;color:#fff}.fxu{position:relative;display:inline-flex;align-items:center;min-height:36px;padding:3px 18px;border-radius:8px;background:#D9602B;color:#fff;font-size:15.5px;font-weight:700;cursor:pointer;overflow:hidden}.fxu input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:0}.fxu:focus-within{outline:3px solid #f0a35c}.fxp{position:relative;display:inline-block}.fxp img{display:block;width:56px;height:42px;object-fit:cover;border-radius:6px;border:1px solid #e0d8cf}.fxk .fxp button{position:absolute;top:-7px;right:-7px;min-height:22px;width:22px;padding:0;border-radius:50%;line-height:1;background:#302A2C;color:#fff;border:0}.fxl{display:flex;flex-wrap:wrap;gap:5px}.fxl button{color:#7a7478;text-decoration:line-through}.fxl button.on{background:#EAF6EF;border-color:#7FC29B;color:#1D5636;text-decoration:none}.fxl button.ad{background:#FFEFDF;border-color:#E8A45C;color:#8A4308}.fxk .gjs{margin:0;padding:0}.fxa{display:flex;flex-wrap:wrap;gap:6px}.fxa input{flex:1 1 120px;min-width:0;min-height:36px;border:1px solid #c9d6cd;border-radius:8px;padding:4px 10px;font:inherit;font-size:15.5px;box-sizing:border-box}#fxv{flex-grow:2}';document.head.appendChild(css);
hook();window.GJFX={scan,cut,plus,PH};
})();
