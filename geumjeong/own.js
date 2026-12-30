/* 2026.12.29 우리 서식 넣기: 한글(.hwpx·.hwp)·워드(.docx) 서식의 빈칸 이름을 읽고, 값을 원래 파일의 그 칸에 넣는다. 파일은 이 기기 안에서만 읽는다. */
window.GJOWN=(()=>{
'use strict';
const XM='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const up=(e,...n)=>{for(e=e.parentElement;e;e=e.parentElement)if(n.includes(e.localName))return e;return null};
const all=(e,n)=>[...e.getElementsByTagNameNS('*',n)],kids=(e,n)=>[...e.children].filter(x=>x.localName===n),kid=(e,n)=>kids(e,n)[0];
const attr=(e,n)=>{if(!e)return null;for(const a of e.attributes)if(a.localName===n)return a.value;return null};
const pText=p=>all(p,'t').filter(t=>up(t,'p')===p).map(t=>t.textContent).join('');
const cText=c=>all(c,'p').filter(p=>up(p,'tc')===c).map(pText).join('\n').trim();
function readX(docs,kind){const items=[];docs.forEach(d=>{const root=d.documentElement,seen=[...all(root,'p').map(e=>[e,'p']),...all(root,'tbl').map(e=>[e,'t'])].sort((a,b)=>a[0].compareDocumentPosition(b[0])&4?-1:1);
 seen.forEach(([e,k])=>{if(k==='p'){if(!up(e,'tc')){const t=pText(e).trim();items.push({t:'p',text:t,el:e})}return}
  const cells=[],trs=all(e,'tr').filter(x=>up(x,'tbl')===e);const open={};
  trs.forEach((tr,ri)=>{let ci=0;all(tr,'tc').filter(x=>up(x,'tr')===tr).forEach(tc=>{let c;
   if(kind==='hwpx'){const a=kid(tc,'cellAddr'),s=kid(tc,'cellSpan');c={r:+attr(a,'rowAddr'),c:+attr(a,'colAddr'),rs:+attr(s,'rowSpan')||1,cs:+attr(s,'colSpan')||1}}
   else{const pr=kid(tc,'tcPr'),vm=pr&&kid(pr,'vMerge'),cs=+attr(pr&&kid(pr,'gridSpan'),'val')||1;if(vm&&attr(vm,'val')!=='restart'){if(open[ci])open[ci].rs++;ci+=cs;return}c={r:ri,c:ci,rs:1,cs};open[ci]=vm?c:null;ci+=cs}
   c.el=tc;c.tr=tr;c.text=cText(tc);c.nest=all(tc,'tbl').length>0;cells.push(c)})});
  items.push({t:'tbl',cells,el:e})})});return items}
/* ---- 옛 한글(.hwp) 읽기 ---- */
function cfb(buf){const d=new DataView(buf),u=o=>d.getUint32(o,true),SS=1<<d.getUint16(30,true),MS=1<<d.getUint16(32,true),off=s=>(s+1)*SS,E=0xFFFFFFFA;
 if(u(0)!==0xE011CFD0)throw Error('type');const fs=[];for(let i=0;i<109;i++){const s=u(76+i*4);if(s<E)fs.push(s)}let x=u(68),g=0;while(x<E&&g++<999){for(let i=0;i<SS/4-1;i++){const s=u(off(x)+i*4);if(s<E)fs.push(s)}x=u(off(x)+SS-4)}
 const fat=[];fs.forEach(s=>{for(let i=0;i<SS/4;i++)fat.push(u(off(s)+i*4))});const chain=s=>{const r=[];while(s<E&&r.length<1e6){r.push(s);s=fat[s]}return r},cat=L=>{const o=new Uint8Array(L.length*SS);L.forEach((s,i)=>o.set(new Uint8Array(buf,off(s),Math.min(SS,buf.byteLength-off(s))),i*SS));return o};
 const dir=cat(chain(u(48))),dv=new DataView(dir.buffer),en={};let root;for(let o=0;o+128<=dir.length;o+=128){const l=dv.getUint16(o+64,true);if(!l)continue;let n='';for(let i=0;i<l-2;i+=2)n+=String.fromCharCode(dv.getUint16(o+i,true));const v={s:dv.getUint32(o+116,true),z:dv.getUint32(o+120,true)};if(dir[o+66]===5)root=v;else if(dir[o+66]===2&&!en[n])en[n]=v}
 const mini=cat(chain(root.s)),mf=cat(chain(u(60))),mv=new DataView(mf.buffer);
 return {names:Object.keys(en),get:n=>{const e=en[n];if(!e)return null;if(e.z>=u(56))return cat(chain(e.s)).slice(0,e.z);const o=new Uint8Array(Math.ceil(e.z/MS)*MS);let s=e.s,i=0;while(s<E&&i*MS<e.z){o.set(mini.subarray(s*MS,s*MS+MS),i++*MS);s=mv.getUint32(s*4,true)}return o.slice(0,e.z)}}}
async function inflate(b){const s=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),L=[];try{for(;;){const {done,value}=await s.read();if(done)break;L.push(value)}}catch(e){if(!L.length)throw e}return new Uint8Array(await new Blob(L).arrayBuffer())}
async function readHwp(buf){const f=cfb(buf),h=f.get('FileHeader');if(!h)throw Error('type');const fl=h[36];if(fl&6)throw Error('lock');const items=[];
 for(let n=0;f.names.includes('Section'+n);n++){let b=f.get('Section'+n);if(fl&1)b=await inflate(b);const v=new DataView(b.buffer,b.byteOffset,b.length),st=[];let o=0;
  while(o+4<=b.length){const q=v.getUint32(o,true),tag=q&1023,lv=q>>>10&1023;let z=q>>>20;o+=4;if(z===4095){z=v.getUint32(o,true);o+=4}if(o+z>b.length)break;while(st.length&&lv<=st[st.length-1].lv)st.pop();const top=st[st.length-1];
   if(tag===71){const t=v.getUint32(o,true)===0x74626C20,T={lv,tb:null,cell:null};if(t){T.tb={t:'tbl',cells:[]};items.push(T.tb);for(let i=st.length-1;i>=0;i--)if(st[i].cell){st[i].cell.nest=true;break}}st.push(T)}
   else if(tag===77&&top)top.on=true;
   else if(tag===72&&top&&top.tb&&top.on&&z>=16){top.cell={c:v.getUint16(o+8,true),r:v.getUint16(o+10,true),cs:v.getUint16(o+12,true)||1,rs:v.getUint16(o+14,true)||1,text:''};top.tb.cells.push(top.cell)}
   else if(tag===67){let t='';for(let i=0;i+1<z;){const c=v.getUint16(o+i,true);if(c>31){t+=String.fromCharCode(c);i+=2}else if(c===0||c===10||c===13||c>23){if(c===10)t+='\n';i+=2}else{if(c===9)t+=' ';i+=16}}
    const C=top&&top.cell;if(C)C.text=(C.text?C.text+'\n':'')+t.trim();else if(!(top&&top.tb))items.push({t:'p',text:t.trim()})}
   o+=z}}
 items.forEach(i=>i.cells&&i.cells.forEach(c=>c.text=c.text.trim()));return items}
/* ---- 빈칸 이름 찾기 ---- */
const tidy=s=>{let t=String(s).replace(/[\[\]|*:：※]/g,' ').replace(/\s+/g,' ').trim();if(/^(\S ){1,}\S$/.test(t))t=t.replace(/ /g,'');return t.replace(/^(\d+[.)]|[가-하][.)]|[□○◦■●▪·-])\s*/,'').trim()};
const blank=c=>!c.nest&&(!/[0-9A-Za-z가-힣]/.test(c.text)||(/^[\s년월일시분명원개회()~:.]+$/.test(c.text)&&/\s/.test(c.text)&&!/^일\s*시$/.test(c.text)));
const SK=/^(결재|결|재|담당|팀장|과장|부장|국장|사무국장|센터장|관장|이사장|대표|전결|협조|서명|인|\(인\)|서명 또는 인)$/;
function find(items){const F=[],names={},add=(n,o)=>{n=tidy(n).slice(0,40);if(!n)n='내용';const k=n.replace(/\s/g,'');names[k]=(names[k]||0)+1;if(names[k]>1)n+=' '+names[k];F.push(Object.assign({n},o))};let id=0,last='';
 items.forEach(it=>{if(it.t==='p'){if(it.text)last=it.text;if(/[:：]\s*$/.test(it.text)&&tidy(it.text).length<=20){it.id=id++;add(it.text,{p:it})}return}
  const C=it.cells;C.forEach(c=>c.id=id++);const flat=C.map(c=>c.text.replace(/\s/g,'')).join('');if(C.length<=14&&/결재/.test(flat)&&C.filter(c=>c.text).every(c=>SK.test(tidy(c.text))||/^결\s*재$/.test(c.text)))return;
  const R={};C.forEach(c=>(R[c.r]=R[c.r]||[]).push(c));const ks=Object.keys(R).map(Number).sort((a,b)=>a-b);ks.forEach(r=>R[r].sort((a,b)=>a.c-b.c));const used=new Set(),sig=r=>R[r].map(c=>c.c+'/'+c.cs).join();
  for(let i=0;i<ks.length;i++){const row=R[ks[i]].filter(c=>!used.has(c));if(!row.length)continue;
   /* 머리글 줄 + 아래 빈 줄 = 표 */
   for(const cut of [0,1]){const H=row.slice(cut);if(H.length<2||H.some(c=>blank(c)||c.rs>1||c.text.length>30))continue;const cs=H.map(c=>c.c+'/'+c.cs).join(),rows=[];let j=i+1;for(;j<ks.length;j++){const x=R[ks[j]].filter(c=>c.c>=H[0].c);if(x.map(c=>c.c+'/'+c.cs).join()!==cs||x.some(c=>c.rs>1)||!x.some(blank)||(x.length===2&&!blank(x[0])))break;rows.push(x)}
    if(!rows.length||(cut&&row[0].rs<rows.length+1))continue;const lead=cut?row[0].text:(last&&last.length<=30?last:H.map(c=>tidy(c.text)).slice(0,3).join('·'));add(lead,{cols:H.map(c=>tidy(c.text).replace(/\s/g,' ')||'내용'),rows,tbl:it,lock:!!cut});rows.flat().concat(H,cut?row[0]:[]).forEach(c=>used.add(c));last='';break}
   const rest=row.filter(c=>!used.has(c));rest.forEach((c,q)=>{if(!blank(c)||used.has(c))return;const p=rest[q-1];let l=p&&!blank(p)&&p.c+p.cs===c.c?p:null;
    if(!l){const a=C.find(y=>!blank(y)&&y.c===c.c&&y.cs===c.cs&&y.r+y.rs===c.r&&!used.has(y));l=a}
    if(!l||l.text.length>60||/•/.test(l.text)||SK.test(tidy(l.text)))return;used.add(c);const g=C.find(y=>y!==l&&y.rs>1&&y.c+y.cs===l.c&&y.r<=l.r&&y.r+y.rs>l.r&&!blank(y)&&y.text.length<=12);add((g?tidy(g.text)+' ':'')+tidy(l.text),{cell:c})})}
  last=''});return F}
/* 실제 공모 서식처럼 자리를 아는 파일: [이름, 항목 칸 찾기, 자리(r 오른쪽·b 아래·s 그 칸·g 아래 표), 몇 번째·표 머리글] */
function pick(items,M){const sq=t=>t.replace(/\s/g,'');let id=0;items.forEach(it=>{if(it.t==='p')return;it.cells.forEach(c=>c.id=id++)});
 return M.map(([n,re,d,x])=>{for(const it of items){if(it.t!=='tbl')continue;const H=it.cells.filter(c=>re.test(sq(c.text)));if(!H.length)continue;const l=H[d==='s'?x||0:0];if(!l)continue;if(d==='s')return {n,cell:l};
  if(d==='g'){const cs=it.cells,at=r=>cs.filter(c=>c.r===r).sort((a,b)=>a.c-b.c),rows=[],w=at(l.r).length;for(let r=l.r+1;at(r).length===w;r++)rows.push(at(r));return {n,cols:x,rows,tbl:it,lock:true,force:true}}
  const c=cs(it,l,d);if(c)return {n,cell:c}}return null}).filter(Boolean)}
const cs=(it,l,d)=>it.cells.find(c=>d==='r'?c.r===l.r&&c.c===l.c+l.cs:c.c===l.c&&c.r===l.r+l.rs);
const look=(items,M)=>M?pick(items,M):find(items);
async function open(file,map){const ext=file.name.split('.').pop().toLowerCase(),buf=await file.arrayBuffer(),o={name:file.name,ext,map};
 if(ext==='hwp')o.items=await readHwp(buf);
 else if(ext==='hwpx'||ext==='docx'){let z;try{z=await JSZip.loadAsync(buf)}catch(e){throw Error('type')}const P=ext==='docx'?['word/document.xml']:Object.keys(z.files).filter(n=>/^Contents\/section\d+\.xml$/i.test(n)).sort((a,b)=>parseInt(a.match(/\d+/))-parseInt(b.match(/\d+/)));if(!P.length||!z.file(P[0]))throw Error(z.file('META-INF/manifest.xml')?'lock':'type');
  o.buf=buf;o.paths=P;const D=await load(z,P);o.items=readX(D,ext)}else throw Error('type');
 o.fields=look(o.items,map);const t=o.items.find(i=>i.t==='p'&&i.text&&i.text.length<=40&&!/[:：]\s*$/.test(i.text));const one=o.items.find(i=>i.cells&&i.cells.filter(c=>c.text).length===1);o.title=tidy((t&&t.text)||(one&&one.cells.find(c=>c.text).text)||'')||file.name.replace(/\.\w+$/,'');o.ed={};return o}
const load=async(z,P)=>{const D=[];for(const p of P){const d=new DOMParser().parseFromString(await z.file(p).async('string'),'text/xml');if(d.getElementsByTagName('parsererror').length)throw Error('type');D.push(d)}return D};
/* 항목 값 → 칸 번호별 글. 줄이 모자라면 more에 남긴다 */
function place(o,r,cut){const V={},more=[];o.fields.forEach((f,i)=>{const v=r[f.n];if(!v)return;if(!f.cols){V[(f.cell||f.p).id]=v.join('\n');return}
  let L=v.filter(l=>!/^[\s|:\-–]+$/.test(l)).map(l=>cut(l,f.cols.length)).filter(x=>x.join('').replace(/\s/g,'')!==f.cols.join('').replace(/\s/g,''));
  const pre=!f.force&&f.rows.some(x=>x.some(c=>!blank(c))),done=new Set();f.rows.forEach((row,ri)=>{let x=L[ri];if(pre){const c0=row.find(c=>!blank(c)),nm=c0&&c0.text.replace(/\s/g,''),k=c0?row.indexOf(c0):0;x=nm?(L.find(y=>y[k].replace(/\s/g,'')===nm)||(L.some(y=>f.rows.some(w=>w[k]&&!blank(w[k])&&w[k].text.replace(/\s/g,'')===y[k].replace(/\s/g,'')))?null:L[ri])):L[ri]}if(x)done.add(x);if(x||f.force)row.forEach((c,ci)=>{if(f.force||blank(c))V[c.id]=x?x[ci]:''})});
  const rest=L.filter(x=>!done.has(x));if(rest.length)more.push([i,rest])});
 return {V:Object.assign(V,o.ed),more}}
function put(p0,lines,ext,cell){const d=p0.ownerDocument,ns=p0.namespaceURI,px=p0.prefix?p0.prefix+':':'',mk=(n)=>d.createElementNS(ns,px+n);
 const run=all(p0,'r').concat(all(p0,'run')).find(x=>up(x,'p')===p0),wn=ext==='docx';
 const made=lines.map(t=>{const p=p0.cloneNode(false);if(p.hasAttribute('w14:paraId')){p.removeAttribute('w14:paraId')}if(wn){const pr=kid(p0,'pPr');if(pr)p.append(pr.cloneNode(true))}const r=wn?mk('r'):(run?run.cloneNode(false):mk('run'));if(wn){const rp=(run&&kid(run,'rPr'))||(kid(p0,'pPr')&&kid(kid(p0,'pPr'),'rPr'));if(rp){const c=rp.cloneNode(true);[...c.children].filter(x=>['ins','del','rPrChange'].includes(x.localName)).forEach(x=>x.remove());r.append(c)}}else if(!run)r.setAttribute('charPrIDRef','0');
  const e=mk('t');if(wn)e.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');e.textContent=t;r.append(e);p.append(r);return p});
 const box=p0.parentNode;if(cell)kids(box,'p').filter(p=>p!==p0).forEach(p=>p.remove());made.forEach(p=>box.insertBefore(p,p0));p0.remove()}
/* 원래 파일에 값 넣기 */
async function fill(o,r,cut){const z=await JSZip.loadAsync(o.buf),D=await load(z,o.paths),items=readX(D,o.ext),F=look(items,o.map),{V,more}=place(o,r,cut),by={};items.forEach((i,n)=>{if(i.t==='p'){by['p'+n]={t:'pt',el:i.el};if(i.id!==undefined)by[i.id]=i}else i.cells.forEach(c=>by[c.id]=c)});
 const setC=(c,t)=>{const ps=all(c.el,'p').filter(p=>up(p,'tc')===c.el);if(ps.length)put(ps[0],String(t).split('\n'),o.ext,true)};
 more.forEach(([i,L])=>{const f=F[i],lastR=f.rows[f.rows.length-1],tr=lastR[0].tr,cs=f.tbl.cells,ri=lastR[0].r,safe=!f.lock&&!cs.some(c=>c.rs>1&&c.r<=ri&&c.r+c.rs>ri)&&cs.filter(c=>c.r===ri).length===lastR.length;
  if(!safe){lastR.forEach((c,ci)=>{V[c.id]=[V[c.id]].concat(L.map(x=>x[ci])).filter(Boolean).join('\n')});return}
  const n=L.length;if(o.ext==='hwpx'){all(f.tbl.el,'cellAddr').filter(a=>up(a,'tbl')===f.tbl.el).forEach(a=>{const q=+a.getAttribute('rowAddr');if(q>ri)a.setAttribute('rowAddr',q+n)});f.tbl.el.setAttribute('rowCnt',+f.tbl.el.getAttribute('rowCnt')+n);const s=kid(f.tbl.el,'sz'),h=+attr(kid(lastR[0].el,'cellSz'),'height')||0;if(s)s.setAttribute('height',+s.getAttribute('height')+h*n)}
  let at=tr;L.forEach((x,k)=>{const t=tr.cloneNode(true);at.after(t);at=t;all(t,'tc').filter(c=>up(c,'tr')===t).forEach((c,ci)=>{if(o.ext==='hwpx')kid(c,'cellAddr').setAttribute('rowAddr',ri+1+k);setC({el:c},x[ci]||'')})})});
 Object.entries(V).forEach(([k,t])=>{const e=by[k];if(!e||t===undefined)return;if(e.t==='pt'){all(e.el,'t').filter(x=>up(x,'p')===e.el).forEach((x,j)=>{x.textContent=j?'':String(t).split('\n').join(' ')})}else if(e.t==='p'){put(e.el,[e.text+' '+String(t).split('\n').join(' ')],o.ext,false)}else setC(e,t)});
 if(o.ext==='hwpx')D.forEach(d=>all(d,'linesegarray').forEach(x=>x.remove()));
 const S=new XMLSerializer();o.paths.forEach((p,i)=>{const s=S.serializeToString(D[i]);z.file(p,s.startsWith('<?xml')?s:XM+s,{createFolders:false})});if(o.ext==='hwpx'&&z.file('mimetype'))z.file('mimetype',await z.file('mimetype').async('string'),{compression:'STORE',createFolders:false});
 return z.generateAsync({type:'blob',compression:'DEFLATE',mimeType:MIME[o.ext]})}
/* 화면에 원래 표 모양대로 보여 주기 */
function html(o,r,cut){const {V,more}=place(o,r,cut),want=new Set(o.fields.flatMap(f=>f.cols?f.rows.flat().filter(c=>f.force||blank(c)).map(c=>c.id):[(f.cell||f.p).id]));const box=(id,t)=>'<span class="ow" contenteditable="plaintext-only" role="textbox" data-ow="'+id+'">'+esc(t||'').replace(/\n/g,'<br>')+'</span>';
 return o.items.map((it,pi)=>{if(it.t==='p')return it.text?'<p class="d-p">'+(it.id!==undefined&&want.has(it.id)?esc(it.text)+' '+box(it.id,V[it.id]):box('p'+pi,o.ed['p'+pi]===undefined?it.text:o.ed['p'+pi]).replace('class="ow"','class="gje"'))+'</p>':'';
  const R={};it.cells.forEach(c=>(R[c.r]=R[c.r]||[]).push(c));const ex=more.filter(([i])=>o.fields[i].tbl===it);
  return '<table class="d-table owt">'+Object.keys(R).map(Number).sort((a,b)=>a-b).map(k=>'<tr>'+R[k].sort((a,b)=>a.c-b.c).map(c=>'<td'+(c.cs>1?' colspan="'+c.cs+'"':'')+(c.rs>1?' rowspan="'+c.rs+'"':'')+(want.has(c.id)?' class="owv"':'')+'>'+(want.has(c.id)?box(c.id,V[c.id]===undefined&&o.map?c.text:V[c.id]):c.id===undefined?esc(c.text).replace(/\n/g,'<br>'):box(c.id,o.ed[c.id]===undefined?c.text:o.ed[c.id]).replace('class="ow"','class="gje" style="display:block"'))+'</td>').join('')+'</tr>'+ex.filter(([i])=>o.fields[i].rows[o.fields[i].rows.length-1][0].r===k).map(([,L])=>L.map(x=>'<tr>'+x.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')).join('')).join('')+'</table>'}).join('')}
return {open,fill,html}})();
