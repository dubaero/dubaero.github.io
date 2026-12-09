(() => {
'use strict';
let current=null;
const defs=[
 ['period','모집 기간','모집\\s*기간|신청\\s*기간|모집\\s*일정'],
 ['start','교육·개강','교육\\s*기간|교육\\s*일정|교육\\s*일시|개강\\s*일시|개강일|개강'],
 ['place','교육 장소','교육\\s*장소|강의\\s*장소|장소'],
 ['apply','신청 방법','신청\\s*방법|지원\\s*방법|접수\\s*방법|등록\\s*방법'],
 ['contact','문의처','교육원\\s*문의처|문의처|문의|연락처|대표\\s*전화|전화'],
 ['deadline','신청·회신 기한','채용\\s*마감|접수\\s*마감|접수\\s*기간|마감일|신청\\s*기한|회신\\s*기한|지원\\s*마감'],
 ['date','시험일','시험\\s*일시|시험\\s*일정|시험\\s*날짜|시험\\s*일자|시험일|입실\\s*시각'],
 ['center','시험장','시험\\s*센터|시험장\\s*주소|시험장|시험\\s*장소|시험센터\\s*주소'],
 ['way','교통 안내','교통\\s*안내|가는\\s*길|집결\\s*장소'],
 ['gear','준비물','준비물|지참물'],
 ['job','채용기관·직무','채용\\s*기관|채용기관\\s*·\\s*모집직무|구인처|모집\\s*직무|직무'],
 ['region','근무조건','근무지|근무\\s*지역|근무\\s*조건|근무\\s*시간'],
 ['link','공고 링크','채용\\s*공고|지원\\s*링크|공고\\s*링크|신청\\s*링크'],
 ['notice','안내 내용','공지\\s*사항|안내\\s*내용|변경\\s*사항|공지'],
 ['aud','대상','모집\\s*대상|교육\\s*대상|수강\\s*대상|대상자|대상'],
 ['course','과정','과정명|과정\\s*구분|교육\\s*과정|모집\\s*과정|과정|반'],
 ['optional','추가 안내','추가\\s*안내|비고|참고\\s*사항']
];
const lead='(?:^|[\\n;；,，]|\\s+[·|]\\s+|[ \\t]{2,})\\s*(?:[-*•▪]\\s*|\\d{1,2}[.)]\\s*)?';
const keys=defs.map(([, , pattern])=>'('+pattern+')').join('|');
const rx=()=>new RegExp(lead+'(?:'+keys+')\\s*[:：]\\s*','gimu');
const safety=/주민등록번호|계좌번호|비밀번호|대상자\s*성명/u;
const names=Object.fromEntries(defs.map(([k,n])=>[k,n]));
const dates='(?:20\\d{2}\\s*[.년/-]\\s*)?\\d{1,2}\\s*(?:월|[./-])\\s*\\d{1,2}\\s*일?';
function parse(raw){
 const txt=String(raw||'').normalize('NFC').replace(/\r\n?/g,'\n').trim().slice(0,12000);
 const clean=txt.split('\n').filter(l=>!safety.test(l)).join('\n');
 const found=Object.create(null),seen=Object.create(null),dup=new Set(),match=[...clean.matchAll(rx())];
 match.forEach((m,i)=>{
  const pos=m.slice(1).findIndex(x=>x!=null),k=defs[pos]?.[0];
  let val=clean.slice(m.index+m[0].length,match[i+1]?.index??clean.length).split(/[\n;；]/,1)[0].trim().slice(0,220);
  if(!k||!val||safety.test(val))return;
  const count=(seen[k]||0)+1;seen[k]=count;
  if(found[k]&&found[k]!==val){
    if(['job','region','date'].includes(k)&&count===2)found[k]+=' / '+val;
    else {dup.add(k);delete found[k];}
  }else if(!dup.has(k))found[k]=val;
 });
 const extra=(k,pattern)=>{if(!found[k]&&!dup.has(k)){const z=clean.match(pattern);if(z)found[k]=z[1].trim().slice(0,220);}};
 extra('period',new RegExp('(?:모집|신청|접수)\\s*(?:기간은|기간|은|는)?\\s*('+dates+'\\s*(?:부터|~|～|–|－|에서)\\s*'+dates+'(?:\\s*까지)?)','u'));
 extra('start',new RegExp('(?:개강일|개강|교육 시작일)\\s*(?:은|는)?\\s*('+dates+')','u'));
 extra('date',new RegExp('(?:시험은|시험일은|시험일|시험 일자는)\\s*('+dates+')','u'));
 const kind=found.date||found.center||/국가시험|시험장|시험 접수/u.test(clean)?'exam':found.job||found.region||/취업 여부|수료생|구인|환급/u.test(clean)?'alumni':found.period||found.start||/수강생 모집|훈련생 모집|모집\s*기간|개강일|자격증반/u.test(clean)?'recruit':'visual';
 const mode=kind==='exam'?(!found.date&&found.deadline?1:0):kind==='alumni'?(found.job?2:/환급/u.test(clean)?5:/2개월|두 달/u.test(clean)?3:/취업 여부/u.test(clean)?4:found.notice?0:1):0;
 if(kind==='visual'&&!found.notice&&!dup.has('notice')){
   const headline=clean.split('\n').map(x=>x.trim().replace(/^[-*•▪]+\s*/,'' )).find(x=>x.length>=5&&!safety.test(x));
   if(headline&&match.length===0)found.notice=headline.slice(0,180);
 }
 const must=kind==='recruit'?['period','start','apply','contact']:kind==='exam'?(mode===1?['deadline']:['date','center']):kind==='alumni'&&mode===2?['job','link']:[];
 return {found,kind,mode,dup:[...dup],missing:must.filter(k=>!found[k]),blocked:safety.test(txt)};
}
const el=(p,t,c,caption)=>{const a=document.createElement(t);if(c)a.className=c;if(caption)a.textContent=caption;p.append(a);return a;};
const taskName={recruit:'모집 안내',exam:'자격시험 안내',alumni:'취업·구인 안내',visual:'홍보물 제작'};
function mount(p,cb){
 const box=el(p,'section','cc-news-box');
 el(box,'h3','','교육원 소식으로 시작하기');
 const label=el(box,'label','cc-news-label','공지·안내 원문');const ta=el(label,'textarea','cc-input');ta.rows=3;ta.maxLength=12000;ta.placeholder='예: 모집 기간: 1월 4일~15일\n개강일: 1월 18일\n신청 방법: 전화 상담 후 방문';
 ta.value=current?.raw||'';
 const buttons=el(box,'div','cc-news-actions');const b=el(buttons,'button','cc-primary','소식에서 항목 채우기');b.type='button';
 const attach=el(buttons,'label','cc-news-file','텍스트 파일 첨부');const f=el(attach,'input');f.type='file';f.accept='.txt,.md,.csv,text/plain,text/markdown,text/csv';f.setAttribute('aria-label','텍스트 소식 파일 첨부');
 const feedback=el(box,'p','cc-help');feedback.setAttribute('role','status');
 const namesLine=(s)=>[...Object.keys(s.found).map(k=>names[k])].join(' · ');
 const show=s=>{feedback.textContent='추천: '+taskName[s.kind]+(namesLine(s)?' · 채운 항목: '+namesLine(s):' · 확실히 읽은 항목이 없어 빈칸으로 두었습니다.')+((s.missing.length||s.dup.length)?' · 확인: '+[...new Set([...s.missing,...s.dup])].map(k=>names[k]).join(' · '):'')+(s.blocked?' · 민감해 보이는 줄은 반영하지 않았습니다.':'');};
 const apply=()=>{if(!ta.value.trim()){feedback.textContent='소식을 붙여넣거나 텍스트 파일을 첨부해 주세요.';return;}
  current={...parse(ta.value),raw:ta.value};show(current);cb?.(current);};
 b.onclick=apply;
 f.onchange=async()=>{const file=f.files[0];if(!file)return;if(file.size>48000){feedback.textContent='48KB 이하의 텍스트 파일을 넣어 주세요.';return;}
  try{let data=await file.text();
   if(/\.csv$/iu.test(file.name))data=data.split(/\r?\n/u).map(line=>line.replace(/^"?([^",]+)"?\s*,\s*"?(.+?)"?$/u,'$1: $2')).join('\n');
   ta.value=data.slice(0,12000);apply();}catch{feedback.textContent='파일을 읽지 못했습니다. 원문을 복사해 붙여넣어 주세요.';}
 };
 el(box,'p','cc-help','TXT·MD·CSV 또는 복사한 텍스트를 사용할 수 있어요. 실제 수강생 개인정보는 넣지 마세요.');
 if(current)show(current);
 return box;
}
window.CareNews={parse,mount,get:()=>current};
})();
