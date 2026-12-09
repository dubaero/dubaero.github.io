(() => {
'use strict';
const decode=new TextDecoder('utf-8',{fatal:true});
const cap=30*1024*1024;
const cellKey=t=>t.normalize('NFC').trim().replace(/\s+/g,' ');
const mark=/\{\{\s*([^{}\r\n]+?)\s*\}\}/g;
const note='빈 HWPX 복사본에서 값을 넣을 칸에 {{항목 이름}}을 한 번 넣고 불러오세요. 예: {{실제 진행 초안}}. 셀·테두리·결재란은 원본대로 유지됩니다.';
async function entries(file) {
 if(file.size>12*1024*1024)throw Error('12MB 이하의 빈 한글 양식만 불러올 수 있어요.');
 const u=new Uint8Array(await file.arrayBuffer()),v=new DataView(u.buffer),end=u.length-22;
 let at=-1;for(let i=end;i>=Math.max(0,end-65535);i--)if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===u.length){at=i;break;}
 if(at<0)throw Error('올바른 HWPX 파일을 선택해 주세요.');
 const count=v.getUint16(at+10,true);let i=v.getUint32(at+16,true),total=0;const out=[];
 if(count>600||v.getUint16(at+4,true)||v.getUint16(at+6,true))throw Error('지원하지 않는 HWPX 파일입니다.');
 for(let k=0;k<count;k++){
  if(v.getUint32(i,true)!==0x02014b50)throw Error('한글 문서의 항목을 읽을 수 없어요.');
  const flags=v.getUint16(i+8,true),method=v.getUint16(i+10,true),size=v.getUint32(i+20,true),raw=v.getUint32(i+24,true),n=v.getUint16(i+28,true),x=v.getUint16(i+30,true),c=v.getUint16(i+32,true),l=v.getUint32(i+42,true),name=decode.decode(u.slice(i+46,i+46+n));
  i+=46+n+x+c;total+=raw;
  if(total>cap||(flags&1)||![0,8].includes(method)||v.getUint32(l,true)!==0x04034b50)throw Error('잠금 또는 지원하지 않는 압축이 있습니다.');
  const body=l+30+v.getUint16(l+26,true)+v.getUint16(l+28,true);
  if(body+size>u.length)throw Error('한글 문서가 손상됐어요.');
  let data=u.slice(body,body+size);
  if(method===8){const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let sum=0;const parts=[];while(true){const r=await reader.read();if(r.done)break;sum+=r.value.length;if(sum>raw||sum>cap){await reader.cancel();throw Error('파일 크기가 허용 범위를 넘습니다.');}parts.push(r.value);}data=new Uint8Array(await new Blob(parts).arrayBuffer());}
  if(data.length!==raw)throw Error('한글 문서 압축 크기가 일치하지 않아요.');
  out.push([name,data]);
 }
 if(!out.some(([n,x])=>n==='mimetype'&&decode.decode(x).trim()==='application/hwp+zip')) throw Error('한글 문서에서 HWPX로 저장한 파일만 지원해요.');
 return out.sort(([a],[b])=>a==='mimetype'?-1:b==='mimetype'?1:0);
}
const sections=/^Contents\/section\d+\.xml$/;
function process(zip,map) {
 const keys=new Set();
 const out=zip.map(([name,data])=>{
  if(!sections.test(name))return [name,data];
  const xml=decode.decode(data),doc=new DOMParser().parseFromString(xml,'application/xml');
  if(doc.querySelector('parsererror'))throw Error('본문 XML을 읽지 못했어요.');
  let change=false;
  for(const t of doc.getElementsByTagNameNS('http://www.hancom.co.kr/hwpml/2011/paragraph','t')){
   if(t.children.length)continue;
   const from=t.textContent;
   const next=from.replace(mark,(original,label)=>{const k=cellKey(label);keys.add(k);return map?.has(k)?String(map.get(k)).trim().replace(/\s*\r?\n\s*/g,' / '):original;});
   if(map&&from!==next){t.textContent=next;change=true;}
  }
  return [name,change?new XMLSerializer().serializeToString(doc):data];
 });
 return {out,keys:[...keys]};
}
const el=(p,t,v)=>{const n=document.createElement(t);if(v)n.textContent=v;p.append(n);return n;};
function mount(box,{get,download,onState}){
 const det=el(box,'details');det.className='qrow';el(det,'summary','내 기관 원본 한글에 채우기');const text=el(det,'p',note);text.className='opnote';
 const f=el(det,'input');f.type='file';f.accept='.hwpx';f.setAttribute('aria-label','빈 기관 원본 HWPX 불러오기');
 const b=el(det,'button','원본 양식으로 HWPX 내려받기');b.className='btn';b.type='button';b.disabled=true;
 const status=el(det,'p');status.setAttribute('role','status');const hint=el(det,'p');hint.className='opnote';
 const keys=()=>get().filter(([k])=>k!=='결재란'&&!/(?:서명|점수|출결 원본)/u.test(k)).map(([k])=>k);
 hint.textContent='표시에 사용할 이름: '+keys().map(k=>'{{'+k+'}}').join(' · ');
 let loaded=null,name='',seq=0;
 f.onchange=async()=>{const run=++seq;loaded=null;b.disabled=true;const file=f.files[0];if(!file)return;try{
  const zip=await entries(file),p=process(zip),included=p.keys.filter(k=>keys().map(cellKey).includes(k));
  if(run!==seq)return;
  if(!included.length)throw Error('본문에 일치하는 표시가 없어요. 표시 하나 전체에 같은 글자 서식을 적용하고 다시 저장해 주세요.');
  loaded=zip;name=file.name.replace(/\.hwpx$/i,'');b.disabled=false;
  status.textContent='원본 연결: '+included.join(', ')+(p.keys.length>included.length?' · 그 밖의 표시는 그대로 둡니다.':'');
  onState?.(included);
 }catch(e){if(run===seq)status.textContent=e.message||'원본을 읽지 못했어요.';}};
 b.onclick=()=>{if(!loaded)return;try{const map=new Map(get().filter(([k])=>keys().includes(k)).map(([k,v])=>[cellKey(k),v]));const p=process(loaded,map);download(zipStore(p.out),name+'_작성본.hwpx');status.textContent='복사본을 만들었습니다. 한글에서 긴 문장의 줄바꿈과 쪽 배치를 확인하세요.';}catch(e){status.textContent='원본에 채우지 못했어요. '+e.message;}};
}
window.CareTemplate={mount};
})();
