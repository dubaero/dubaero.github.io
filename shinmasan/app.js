'use strict';
const $=(s)=>document.querySelector(s);
const node=(tag,c,t)=>{const e=document.createElement(tag);if(c)e.className=c;if(t!=null)e.textContent=t;return e;};
const add=(p,tag,c,t)=>{const a=node(tag,c,t);p.append(a);return a;};
const btn=(p,t,fn,c='btn')=>{const b=add(p,'button',c,t);b.type='button';b.onclick=fn;return b;};
const url=(p,label,href,cl='ref')=>{const a=add(p,'a',cl,label);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;};
const sourceBase='/shinmasan/reference/';
const sourcePages={vent:'mind/#vent',mind:'mind/#heart',apps:'app-help.html#guide'};
const quickModes={recruitSms:['recruit',1],examSite:['exam',3],followup:['alumni',4],jobs:['alumni',2],image:['visual',1],cardnews:['visual',2],poster:['visual',3],newsletter:['visual',6],handout:['visual',7],reference:['visual',8]};
const commModes={msg:'alumni',promo:'recruit',exam:'exam',alumni:'alumni',generator:'visual',studio:'visual',artwork:'visual',photo:'visual',...Object.fromEntries(Object.entries(quickModes).map(([k,x])=>[k,x[0]]))};
const sourceApps=['guide','gpt','gem','cla','canva','desktop'];
const go=(v)=>{if(sourcePages[v]){location.assign(sourceBase+sourcePages[v]);return;}if(location.hash==='#'+v)render();else location.hash=v;};
const active=()=>location.hash.slice(1)||'home';
let st={},book=[],openLog=-1;
try{book=JSON.parse(localStorage.getItem('edu-fictitious-counsel-v1')||'[]');if(!Array.isArray(book))book=[];}catch{book=[];}
const known=['home','log','counsel','ledger','fieldwork','plan','report','business','results','evaluation','audit','apps','forms','original',...Object.keys(commModes),...Object.keys(EXTRA)];
const main=[['home','홈'],['promo','홍보·안내'],['log','교육·상담 서식'],['audit','평가 대비'],['apps','AI 앱 활용법']];
const modes1=[['log','교육 운영일지'],['counsel','상담일지'],['ledger','상담대장'],['fieldwork','현장실습일지'],['learner','훈련생 관리'],['fieldprogram','실습 프로그램 기록'],['teacher','강사 관리카드'],['plan','기수별 교육계획서'],['report','교육 결과보고서']];
const modes2=[['business','사업계획서'],['results','교육 결과보고서'],['evaluation','평가보고서·평가 자료']];
const short=[['promo','수강생 모집 안내','반별 모집 안내지·홍보 문자','▤'],['exam','자격시험 안내','접수 방법·시험일·시험장 문자','▦'],['alumni','문자 소통·취업 안내','구인 정보·수료 후 안부·환급 요건','✉'],['generator','맞춤형 프롬프트 생성기','홍보 이미지·카드뉴스·레퍼런스','✦'],['original','공식 원본 서식','공개된 서식과 출처','▤'],['vent','빡침 번역기','상담 답변을 정중하게','fire'],['mind','마음챙김','나를 위한 쉬어 가기','heart']];
const appNames=['AI 맞춤 설정 가이드','ChatGPT','제미나이','Claude','Canva','데스크톱 앱'];
const appNotes=['맞춤 지침·메모리·임시 채팅·데이터 설정','문서·이미지·프로젝트','캔버스·이미지·스토리북','긴 문서 정리·검토','포스터·카드뉴스 편집','앱 설치와 웹 사용의 차이'];
const appUrls={ChatGPT:'https://chatgpt.com/',제미나이:'https://gemini.google.com/app',Claude:'https://claude.com/new',Canva:'https://www.canva.com/'};
function logo(p,name){const v=add(p,'span','lg');v.innerHTML=ORIGINAL_ICONS[name]||'';return v;}
function links(p,label=false){for(const name of ['ChatGPT','제미나이','Claude','Canva']){const a=node('a','ai-link');a.href=appUrls[name];a.target='_blank';a.rel='noopener noreferrer';logo(a,name);add(a,'span','',name+(label?' 열기':''));p.append(a);}}
function group(v){return commModes[v]?'promo':modes1.some(a=>a[0]===v)?'log':modes2.some(a=>a[0]===v)?'business':v;}
function tabs(p,items,v){const w=add(p,'div','tabs modes');for(const [id,name] of items){const x=btn(w,name,()=>go(id),'tab'+(id===v?' on':''));x.setAttribute('aria-pressed',String(id===v));}}
function intro(p,title,desc){const top=add(p,'div','topline');add(top,'h1','',title);add(top,'p','',desc);return top;}
function panes(p,ltitle,rtitle){const w=add(p,'div','view'),l=add(w,'section','pane'),r=add(w,'section','pane sticky');const lh=add(l,'div','hd'),rh=add(r,'div','bar');add(lh,'h2','',ltitle);add(rh,'span','t',rtitle);const lb=add(l,'div','bd'),rb=add(r,'div','result');const status=add(r,'p','status','');status.setAttribute('role','status');return {lh,rh,lb,rb,status};}
function notice(p,t){return add(p,'p','opnote',t);}
function read(v,key,init){const s=st[v]??(st[v]={});return s[key]??(s[key]=init);}
function patch(v,key,value){const s=st[v]??(st[v]={});s[key]=value;}
function dict(b,input){const Sr=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Sr){input.focus();b.title='이 브라우저에서는 휴대폰 키보드의 마이크를 사용하세요.';b.textContent='키보드 음성';return;}
 try{const sr=new Sr();sr.lang='ko-KR';b.textContent='듣는 중';sr.onresult=e=>{input.value=(input.value?input.value+' ':'')+e.results[0][0].transcript;input.dispatchEvent(new Event('input',{bubbles:true}));};sr.onerror=()=>{b.textContent='음성 권한 확인';};sr.onend=()=>{if(b.textContent==='듣는 중')b.textContent='음성';};sr.start();}catch{b.textContent='음성 사용 불가';}}
function formFields(p,v,defs,tick){
 const vals=read(v,'vals',{}),own=read(v,'own',{});const ownOn=read(v,'ownOn',{});
 defs.forEach((f,i)=>{
  const g=add(p,'section','qrow'),l=add(g,'label','gl',f.label);l.htmlFor='f-'+i;
  if(f.choices){
   const row=add(g,'div','chips'),arr=[];
   const custom=add(g,'div','forminput');const input=add(custom,'input');input.id=l.htmlFor;input.placeholder=f.label+' 직접 입력';input.value=own[i]||'';input.maxLength=150;input.oninput=()=>{own[i]=input.value;tick();};
   const voice=btn(custom,'음성',()=>dict(voice,input),'mic');
   const make=()=>{arr.forEach(([t,b])=>{const ok=(vals[i]||[]).includes(t);b.classList.toggle('on',ok);b.setAttribute('aria-pressed',String(ok));});other.classList.toggle('on',!!ownOn[i]);other.setAttribute('aria-expanded',String(!!ownOn[i]));custom.classList.toggle('hide',!ownOn[i]);};
   for(const t of f.choices){const b=btn(row,t,()=>{const a=vals[i]||[];vals[i]=f.multi?(a.includes(t)?a.filter(x=>x!==t):[...a,t]):a.includes(t)?[]:[t];if(!f.multi)ownOn[i]=false;make();tick();},'chip');arr.push([t,b]);}
   const other=btn(row,'기타 입력',()=>{ownOn[i]=!ownOn[i];if(!f.multi&&ownOn[i])vals[i]=[];make();if(ownOn[i])input.focus();tick();},'chip other');make();
  }else{
   const w=add(g,'div','forminput'+(f.type==='date'?' full':''));const input=add(w,f.type==='area'?'textarea':'input');input.id=l.htmlFor;
   if(f.type!=='area')input.type=f.type==='date'?'date':'text';input.maxLength=f.type==='area'?1400:160;input.placeholder=f.hint||'';input.value=vals[i]||'';input.oninput=()=>{vals[i]=input.value;tick();};
   if(f.type!=='date'){const voice=btn(w,'음성',()=>dict(voice,input),'mic');}
  }
 });
}
function val(v,i){
 const a=read(v,'vals',{})[i], own=read(v,'ownOn',{})[i]?read(v,'own',{})[i]?.trim():'';
 return Array.isArray(a)?[...a,...(own?[own]:[])].join(' · '):[String(a||'').trim(),own].filter(Boolean).join(' · ');
}
const need='[확인 필요]';
const valueOr=(v)=>v||need;
const quoteDetail=(label,s)=>s?label+'에 관해 직접 입력한 내용: '+s:'';
const choiceText=(v,i,dict,label)=>{
 const a=read(v,'vals',{})[i], own=read(v,'ownOn',{})[i]?read(v,'own',{})[i]?.trim():'';
 return [...(Array.isArray(a)?a.map(x=>dict[x]).filter(Boolean):[]),quoteDetail(label,own)].filter(Boolean).join('\n');
};
const pairValue=(a,b)=>[a,b].filter(Boolean).join(' / ');
function docRows(v){
 const z=(i)=>val(v,i), get=(i)=>valueOr(z(i));
 if(v==='log'){
  const topic=choiceText(v,3,EDU_TEXT.logTopics,'수업 주제'), method=choiceText(v,4,EDU_TEXT.logMethods,'진행 방법');
  const body=z(5)||[EDU_TEXT.logType[z(2)],topic,method].filter(Boolean).join('\n');
  return [['교육일 / 과정',pairValue(z(0),z(1))],['수업 유형 / 주제',pairValue(z(2),z(3))],['진행 방법',method],['실제 진행 초안',body],['질문·보완',choiceText(v,6,EDU_TEXT.logReview,'질문·보완')],['다음 조치',choiceText(v,7,EDU_TEXT.logNext,'다음 조치')],['작성 담당',z(8)],['출결 원본·서명','']];
 }
 if(v==='counsel'){
  const issue=z(11)||choiceText(v,4,EDU_TEXT.counselQuestions,'문의');
  const action=z(12)||choiceText(v,5,EDU_TEXT.counselActions,'안내·조치');
  const next=z(8)||EDU_TEXT.counselFollow[z(6)]||'';
  return [['상담일 / 기수·대상',pairValue(z(0),z(1))],['대상 구분 / 상담 방법',pairValue(z(2),z(3))],['문의 내용',issue],['안내·조치',action],['실제 상담 메모',z(7)],['진행 상태',z(6)],['후속 조치',next],['다음 확인일',z(9)],['담당',z(10)]];
 }
 if(v==='fieldwork'){
  const activity=z(7)||choiceText(v,5,EDU_TEXT.fieldTopics,'실습 활동');
  const feedback=choiceText(v,6,EDU_TEXT.fieldFeedback,'지도·피드백');
  return [['실습일 / 기수·교육생',pairValue(z(0),z(1))],['실습기관·장소',z(2)],['실제 실습시간',z(3)],['실습 형태',z(4)],['실제 활동·관찰 초안',activity],['지도·피드백 초안',feedback],['지도자·담당',z(8)],['후속 조치',z(9)],['증빙 위치',z(10)],['출결·평가점수·서명','']];
 }
 return DATA[v].fields.map((x,i)=>[x.label,(DATA[v].phrases?.[i]?choiceText(v,i,DATA[v].phrases[i],x.label):z(i))]);
}
function table(p,headers,rows,pair=false,edit=null){
 const w=add(p,'div','scrolltable'),t=add(w,'table',pair?'pair':'wide'),head=add(t,'thead'),hr=add(head,'tr');headers.forEach(h=>add(hr,'th','',h).scope='col');
 const body=add(t,'tbody');for(let i=0;i<rows.length;i++){
  const r=add(body,'tr');rows[i].forEach((v,j)=>{
   const c=add(r,pair&&j===0?'th':'td');if(pair&&j===0)c.scope='row';else c.style.whiteSpace='pre-wrap';
   if(edit&&j===1&&rows[i][0]!=='결재란'){const ta=add(c,'textarea');ta.rows=2;ta.value=v;ta.setAttribute('aria-label',rows[i][0]+' 수정');ta.oninput=()=>edit(i,ta.value);}
   else if(pair&&j===1&&i>=2&&v!==need){c.classList.add('changed');add(c,'mark','',v);}else c.textContent=v;
  });
 }
 return t;
}
function dl(blob,name){const a=node('a');const object=URL.createObjectURL(blob);a.href=object;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(object),20000);}
function downloads(p,doc,status){
 for(const [k,n,short,color] of [['hwpx','한글(HWPX)','한','#168477'],['pdf','PDF','PDF','#B4303D'],['docx','워드(DOCX)','W','#20539C']]){const b=btn(p,'',async()=>{
  try{const {title,h,r}=doc();if(!r.length){status.textContent='내려받을 기록이 없습니다.';return;}const blob=k==='hwpx'?nativeHwp(title,h,r):k==='docx'?nativeWord(title,h,r):await nativePdf(title,h,r);dl(blob,title+'.'+k);status.textContent=n+' 파일을 준비했습니다.';}
  catch(e){status.textContent='파일을 만들지 못했습니다. 다시 시도해 주세요.';console.warn(e);}
 },'btn download');const icon=add(b,'span','download-format',short);icon.setAttribute('aria-hidden','true');icon.style.cssText='display:inline-grid;place-items:center;box-sizing:border-box;min-width:23px;min-height:20px;padding:1px 3px;margin-right:4px;border-radius:3px;color:white;font-size:10px;font-weight:800;background:'+color;add(b,'span','',n+' 내려받기');}
}
const saveBook=()=>{try{localStorage.setItem('edu-fictitious-counsel-v1',JSON.stringify(book));return true;}catch{return false;}};
function form(v,p){
 const d=DATA[v];intro(p,d.title,'프로젝트를 만들지 않아도 작성할 수 있습니다. 왼쪽 선택과 입력을 오른쪽에서 확인하세요.');
 tabs(p,modes1,v);if(v==='counsel'||v==='log'||v==='fieldwork')notice(p,'선택한 항목을 문장으로 정리합니다. 실제 진행·안내와 다른 표현은 수정하고, 미확인 날짜·인원·서명은 추가하지 마세요. 현장실습 평가점수와 서명은 실제 실습지도자가 원본에 직접 기입합니다.');
 const {lh,rh,lb,rb,status}=panes(p,'항목 선택·직접 입력','미리보기');
 const redraw=()=>{rb.replaceChildren();const c=add(rb,'div','paper');add(c,'h3','',d.title);add(c,'p','tag','교육원 실무용 초안 · 기관 원본 서식 및 사실과 대조하세요');table(c,['항목','내용'],rows(),true,editMode?(i,value)=>{const k=rows()[i][0];if(k!=='결재란')patch(v,'override',{...read(v,'override',{}),[k]:value});}:null);};
 const rows=()=>{
  const hidden=read(v,'hidden',[]),over=read(v,'override',{}),extras=read(v,'extras',[]),ap=read(v,'approval',0);
  const base=docRows(v).filter(([k])=>!hidden.includes(k)).concat(extras.map(k=>[k,'']));
  if(ap)base.push(['결재란',({2:['작성자','원장'],3:['작성자','검토자','원장'],4:['작성자','검토자','책임자','원장']})[ap].map(x=>x+': __________').join('  /  ')]);
  return base.map(([k,x])=>[k,k==='결재란'?x:over[k]??x]);
 };
 let editMode=false;const tick=()=>{if(!editMode)redraw();};
 btn(lh,'가상 예시',()=>{patch(v,'vals',Object.fromEntries(d.sample.map((x,i)=>[i,x])));patch(v,'own',{});patch(v,'ownOn',{});patch(v,'override',{});render();},'btn');
 btn(lh,'초기화',()=>{st[v]={};if(v==='counsel')openLog=-1;render();},'btn');
 formFields(lb,v,d.fields,tick);
 window.CareTemplate?.mount(lb,{get:rows,download:dl});
 const setting=add(lb,'details','qrow');add(setting,'summary','gl','서식 항목·결재란 설정');
 add(setting,'p','opnote','초안에 표시할 항목을 선택하세요. 공식 원본 모양은 이 설정으로 바뀌지 않습니다.');
 const adjust=()=>{editMode=false;redraw();};
 const opts=add(setting,'div','chips');
 for(const [k] of docRows(v)){const b=btn(opts,k,()=>{const h=read(v,'hidden',[]);patch(v,'hidden',h.includes(k)?h.filter(x=>x!==k):[...h,k]);b.classList.toggle('on',!read(v,'hidden',[]).includes(k));b.setAttribute('aria-pressed',String(!read(v,'hidden',[]).includes(k)));adjust();},'chip'+(read(v,'hidden',[]).includes(k)?'':' on'));b.setAttribute('aria-pressed',String(!read(v,'hidden',[]).includes(k)));}
 const custom=add(setting,'div','forminput');const extra=add(custom,'input');extra.placeholder='추가할 항목 이름';extra.setAttribute('aria-label','추가할 항목 이름');extra.maxLength=45;
 const recalc=()=>{added.replaceChildren();for(const k of read(v,'extras',[])){btn(added,k+' ×',()=>{patch(v,'extras',read(v,'extras',[]).filter(x=>x!==k));recalc();adjust();},'chip on');}};
 btn(custom,'항목 추가',()=>{const k=extra.value.trim();if(!k||k==='결재란'||docRows(v).some(([x])=>x===k)||read(v,'extras',[]).includes(k))return;patch(v,'extras',[...read(v,'extras',[]),k]);extra.value='';recalc();adjust();},'btn');
 const added=add(setting,'div','chips');recalc();
 const a=add(setting,'div','chips');const aw=[];for(const [i,k] of [[0,'결재란 없음'],[2,'결재 2칸'],[3,'결재 3칸'],[4,'결재 4칸']]){const b=btn(a,k,()=>{patch(v,'approval',i);for(const [j,x] of aw){x.classList.toggle('on',i===j);x.setAttribute('aria-pressed',String(i===j));}adjust();},'chip'+(read(v,'approval',0)===i?' on':''));b.setAttribute('aria-pressed',String(read(v,'approval',0)===i));aw.push([i,b]);}

 btn(rh,'수정',()=>{editMode=!editMode;redraw();status.textContent=editMode?'오른쪽 표에서 직접 고칠 수 있어요. 왼쪽 입력으로 돌아가려면 수정 단추를 한 번 더 누르세요.':'';});
 btn(rh,'되돌리기',()=>{patch(v,'override',{});editMode=false;redraw();status.textContent='왼쪽 입력 내용으로 되돌렸습니다.';});
 downloads(rh,()=>({title:d.title,h:['항목','내용'],r:rows()}),status);
 if(v==='counsel')btn(rh,'검토 후 대장에 저장',()=>{
  const key=val(v,1);if(!key){status.textContent='기수·상담 대상을 가상 이름으로 먼저 입력하세요.';return;}
  const rowMap=Object.fromEntries(rows());const record={id:openLog>=0?book[openLog]?.id:Date.now(),r:rows(),vals:{...read(v,'vals',{})},own:{...read(v,'own',{})},ownOn:{...read(v,'ownOn',{})},override:{...read(v,'override',{})},hidden:[...read(v,'hidden',[])],extras:[...read(v,'extras',[])],approval:read(v,'approval',0),row:[val(v,0),key,val(v,4),rowMap['안내·조치']||'',rowMap['진행 상태']||'',rowMap['다음 확인일']||'',rowMap['담당']||'',rowMap['문의 내용']||'',rowMap['후속 조치']||'']};if(openLog>=0)book[openLog]=record;else{book.unshift(record);openLog=0;}status.textContent=saveBook()?'이 기기 상담대장에 저장했습니다.':'현재 탭에만 저장했습니다. 브라우저 저장소를 사용할 수 없습니다.';
 },'btn p');
 redraw();
}
function ledger(p){
 intro(p,'상담대장','검토 후 저장한 상담일지만 반영합니다. 이 기기에만 저장하므로 실제 개인정보는 사용하지 마세요.');tabs(p,modes1,'ledger');
 const {rh,lb,rb,status}=panes(p,'찾기·필터','상담대장');
 const fo=[T('대상·기수·문의 검색','예: A기, 현장실습'),T('시작일','','date'),T('종료일','','date'),F('진행 상태','안내 완료','회신 대기','재확인 예정','담당자 전달')];
 const header=['상담일','기수·대상','문의 유형','안내 요약','진행 상태','다음 확인일','담당','문의 상세','후속 조치'];
 const matches=()=>book.map((d,i)=>[d,i]).filter(([d])=>d.row.join(' ').toLowerCase().includes(val('ledger',0).toLowerCase())&&(!val('ledger',1)||d.row[0]>=val('ledger',1))&&(!val('ledger',2)||d.row[0]<=val('ledger',2))&&(!val('ledger',3)||d.row[4]===val('ledger',3)));
 function redraw(){rb.replaceChildren();const c=add(rb,'div','paper'),m=matches();
  if(!m.length){notice(c,'표시할 기록이 없어요. 상담일지에서 가상 예시를 불러온 뒤 검토하고 저장하세요.');return;}
  table(c,header,m.map(([d])=>header.map((_,j)=>d.row[j]||'')));
  const w=add(c,'div','tabs');for(const [d,i] of m)btn(w,d.row[1]+' 일지 열기',()=>{openLog=i;st.counsel={vals:{...d.vals},own:{...d.own},ownOn:{...d.ownOn},override:{...d.override},hidden:d.hidden||[],extras:d.extras||[],approval:d.approval||0};go('counsel');});
 }
 formFields(lb,'ledger',fo,redraw);downloads(rh,()=>({title:'상담대장',h:header,r:matches().map(([d])=>header.map((_,j)=>d.row[j]||''))}),status);
 btn(rh,'새 상담일지',()=>{openLog=-1;st.counsel={};go('counsel');},'btn p');redraw();
}
function refList(p){const u=add(p,'ul','sources');for(const [t,h,desc] of SOURCES){const li=add(u,'li','ref');url(li,t,h);add(li,'span','',' · '+desc);}}
function copy(t,status){if(!navigator.clipboard){status.textContent='자동 복사 권한이 없어 오른쪽 문장을 직접 복사해 주세요.';return;}navigator.clipboard.writeText(t).then(()=>status.textContent='복사했습니다. 열린 새 탭에서 직접 붙여넣으세요.',()=>status.textContent='자동 복사 권한이 없어 오른쪽 문장을 직접 복사해 주세요.');}
function promptActions(p,get,status){for(const name of ['ChatGPT','제미나이','Claude']){const a=node('a','ai-link');a.href=appUrls[name];a.target='_blank';a.rel='noopener noreferrer';logo(a,name);add(a,'span','',name+' 열기');a.onclick=()=>copy(get(),status);p.append(a);}btn(p,'복사',()=>copy(get(),status),'btn p');}
function project(v,p){
 const z=DATA[v];intro(p,z.title+' 프로젝트','올해 지침·공식 양식·실제 기록을 대조한 뒤 작성하는 작업입니다.');tabs(p,modes2,v);
 if(v==='results')btn(p,'간단 결과보고서 바로 작성',()=>go('report'),'tab');
 if(v==='evaluation')btn(p,'증빙 체크리스트 열기',()=>go('audit'),'tab');
 const {rh,lb,rb,status}=panes(p,'지침·서식·근거자료 넣기','프로젝트 지침 / 첫 대화');
 const defs=[F('검토 범위','기관 자체점검','교육기관 지도·점검','직업훈련기관 평가','기수별 교육 운영'),T('작성 연도·기수','예: 2026년 / 가상 A기'),T('올해 지침·기관 공문','파일명·쪽수·핵심 문장을 직접 입력','area'),T('올해 빈 서식 항목·순서','표 제목과 칸 이름을 순서대로 입력','area'),T('전년도 자료 또는 실제 기록','숫자, 일시, 증빙 위치를 가상 자료로 입력','area')];
 let kind=read(v,'kind',0);
 const titleMeta=()=>[['작성 연도·기수',valueOr(val(v,1))],['검토 범위',valueOr(val(v,0))],['올해 지침·근거',valueOr(val(v,2))],['올해 서식',valueOr(val(v,3))],['전년도·실제 기록',valueOr(val(v,4))]];
 function message(type){
  const common='[구분] 적용하는 문서명·버전·페이지를 각 판단에 표시한다. 서로 다른 기관·평가 유형의 양식이나 비공식 예시는 의무 항목으로 섞지 않는다. 제공하지 않은 실적·점수·서명은 만들지 않는다.';
  if(type===0)return ['[역할] '+z.role,'[목표와 범위] '+z.criteria,common,'[첫 답변] 항목 | 잘된 점 | 보완점 | 올해 추가·삭제 | 이유·근거(자료명·쪽) | 작성 방법 표를 만든다. 자료가 부족한 항목은 [확인 필요]. 별도 표로 필요한 자료·이유·대안을 제시한다.','[첫 답변을 마치며] “추가할 자료가 있나요?”와 “초안을 작성할까요?”만 묻고 기다린다.','[초안·검수] 승인 후 꼭 필요한 숫자만 한 번에 확인하고 원본 항목과 표 차례를 유지한다. 사실·제안·미확인을 나누고 첨부·서명·승인 상태를 담당자가 검토한다.'].join('\n\n');
  return ['[첫 대화] '+z.title+'에 필요한 자료를 먼저 비교해 줘. 지금은 초안을 쓰지 말고 분석표와 추가로 필요한 자료를 먼저 보여 줘.',...titleMeta().map(([k,v])=>k+': '+v),'[첨부 방법] PDF·HWPX·Word는 현재 입력란에서 내용을 자동으로 가져오지 않으니, 불명확한 부분은 프로젝트 채팅에 원본 또는 비식별 발췌를 직접 첨부하겠습니다.',common].join('\n\n');
 }
 function redraw(){rb.replaceChildren();const w=add(rb,'div','tabs');for(const [i,l] of [[0,'프로젝트 지침'],[1,'첫 대화 프롬프트']])btn(w,l,()=>{kind=i;patch(v,'kind',i);redraw();},'tab'+(kind===i?' on':''));add(rb,'pre','',message(kind));add(rb,'footer','',kind===0?'ChatGPT 프로젝트 설정 → 지침에 붙여넣기':'프로젝트 안 새 채팅에 붙여넣기');
 const area=add(rb,'section','qrow'),label=add(area,'label','gl','검토한 결과 붙여넣기');
 label.htmlFor='report-finished';const field=add(add(area,'div','forminput full'),'textarea');field.id=label.htmlFor;field.rows=5;field.maxLength=24000;field.placeholder='프로젝트에서 작성하고 사람이 검토한 초안을 붙여넣으세요.';field.value=read(v,'final','');field.oninput=()=>patch(v,'final',field.value);
 notice(area,'검토한 결과를 넣으면 그 내용을 한글·PDF·워드로 내려받고, 비어 있으면 현재 지침 또는 첫 요청문을 내려받습니다.');
 }
 formFields(lb,v,defs,redraw);
 const f=add(lb,'input');f.type='file';f.accept='.txt,.md';f.setAttribute('aria-label','지침 텍스트 파일 불러오기');
 f.onchange=async()=>{const file=f.files?.[0];if(!file)return;if(file.size>30000){status.textContent='3만 바이트 이하의 비식별 텍스트 파일만 넣으세요.';return;}read(v,'vals',{})[2]=(await file.text()).slice(0,1400);render();};
 notice(lb,'텍스트 자료는 로컬에서만 읽습니다. 기관 원본 PDF·한글은 아래 넣을 항목을 적고, 필요할 때 비공개 프로젝트에 직접 올리세요.');refList(lb);
 promptActions(rh,()=>message(kind),status);downloads(rh,()=>{const result=read(v,'final','').trim();return {title:result?z.title+' 검토본':z.title+' 작업용 '+(kind===0?'지침':'첫 요청문'),h:['항목','내용'],r:(result||message(kind)).split(/\n{2,}/).flatMap((x)=>x.match(/[\s\S]{1,700}/g)||[]).map((x,i)=>[String(i+1),x])};},status);
 redraw();
}
const checks={
 '지정·운영':['지정서 또는 변경지정 자료','연간 사업계획서','시설 개요와 변경 이력'],
 '강사·시설':['강사 자격 증빙·강의 배정표','교육시설·장비·교구 점검 기록'],
 '교육·출결':['기수별 교육계획·시간표','교육 운영일지·강사일지','출결 및 실제 보강 증빙'],
 '현장실습':['실습기관 협약·연계 자료','실습 배치표·일정','현장실습 출결·평가 원본','실습확인서 원본'],
 '수료·자격':['수료자 명부','개정된 교육수료증명서','수료 기준 확인 기록'],
 '상담·개선':['상담·민원 관리 내역','개선 조치와 담당·확인일','다음 기수 적용 기록']
};
const evidenceStep={
 '지정·운영':'지정서·변경 자료의 발급기관, 적용 시점, 기수 대상이 점검 요청 범위와 일치하는지 확인합니다.',
 '강사·시설':'강사 자격 증빙과 배정표를 짝지어 대조하고, 변경된 배정과 시설 점검 자료를 구분합니다.',
 '교육·출결':'해당 차시의 운영일지, 시간표, 원출결을 대조하고 보강이 있었으면 실제 시행기록을 확인합니다.',
 '현장실습':'실습기관별 배치와 실제 출결을 대조하고, 지도자 확인·실습확인서 원본의 존재 여부를 확인합니다.',
 '수료·자격':'교육기록과 실습이 확인된 근거를 대조하고, 수료 서류가 적용 양식과 일치하는지 검토합니다.',
 '상담·개선':'교육생 식별정보를 가린 상담 기록과 후속 조치 근거를 비교하고, 완료를 확인할 자료를 지정합니다.'
};
function audit(p){
 intro(p,'평가·지도점검 대비','기관 자체점검과 관할 지자체 지도·점검, 직업훈련기관 평가는 적용 근거가 다릅니다.');

 const {rh,lb,rb,status}=panes(p,'점검 범위 선택','증빙 체크리스트');
 const defs=[F('구분','교육기관 지도·점검','직업훈련기관 평가','기관 자체점검'),T('기수·기간','예: 가상 A기'),F('점검 항목',...Object.keys(checks))];const header=['증빙 후보','증빙 위치','상태','다음 조치'];
 const box=read('audit','checks',{});
 const type=()=>checks[val('audit',2)]?val('audit',2):'현장실습';
 const evidenceAction=(name,state)=>!state?'':state==='누락'?'누락된 '+name+'의 원본 또는 대체 근거를 담당자에게 확인합니다. '+evidenceStep[type()]:state==='원본 대조 완료'?'재점검이 필요할 때 대조한 원본의 위치와 확인 근거를 사용합니다.':evidenceStep[type()];
 const entries=()=>(checks[type()]||[]).map(n=>{const [loc,state,manual]=box[n]||['','',''];return [n,loc,state,manual||evidenceAction(n,state)];});
 function redraw(){rb.replaceChildren();const c=add(rb,'div','paper');add(c,'h3','',(val('audit',0)||'검토 대상 선택 전')+' · '+type());add(c,'p','tag','참고 후보 · 실제 제출물은 해당 공문과 대조');
 const w=add(c,'div','scrolltable'),t=add(w,'table','wide'),head=add(t,'thead'),h=add(head,'tr');header.forEach(x=>add(h,'th','',x));const b=add(t,'tbody');for(const [n,loc,state,action] of entries()){
  const row=add(b,'tr');add(row,'td','',n);const i=add(add(row,'td','forminput full'),'input');i.value=loc;i.setAttribute('aria-label',n+' 증빙 위치');const se=add(add(row,'td','forminput full'),'select');se.setAttribute('aria-label',n+' 상태');for(const s of ['','미확인','보유·원본 확인 필요','누락','원본 대조 완료']){const o=add(se,'option','',s||'상태 선택');o.value=s;}se.value=state;const j=add(add(row,'td','forminput full'),'input');j.value=action;j.setAttribute('aria-label',n+' 다음 조치');let manual=box[n]?.[2]||'';const save=()=>{box[n]=[i.value,se.value,manual];};i.oninput=save;j.oninput=()=>{manual=j.value;save();};se.onchange=()=>{save();j.value=manual||evidenceAction(n,se.value);};
 }notice(c,'파일명이 있다고 확인 완료로 처리하지 않습니다. 공문이 없으면 공식 제출 목록으로 보지 마세요.');}
 formFields(lb,'audit',defs,redraw);refList(lb);downloads(rh,()=>({title:(val('audit',1)||'교육원')+' '+type()+' 증빙 점검표',h:header,r:entries()}),status);redraw();
}
function generator(v,p){
 const x=EXTRA[v];intro(p,x.title,'선택하거나 빨간 기타 입력을 누르면 오른쪽 요청문이 바뀝니다.');
 if(['promo','artwork','photo','generator','studio'].includes(v))tabs(p,[['promo','홍보 안내'],['artwork','홍보물'],['photo','사진·카드뉴스'],['generator','맞춤형 프롬프트'],['studio','디자인실']],v);
 const {rh,lb,rb,status}=panes(p,'항목 선택·직접 입력','완성 요청문');
 const defs=[...x.groups,T('직접 입력할 조건·원자료',x.seed,'area')];
 const msg=()=>['[역할] '+x.role,'[상황과 목적] '+x.title,'[선택한 기준과 자료]\n'+defs.map((d,i)=>d.label+': '+valueOr(val(v,i))).join('\n'),'[작업과 검수] '+x.rule].join('\n\n');
 const pre=add(rb,'pre','',msg());const update=()=>pre.textContent=msg();
 formFields(lb,v,defs,update);promptActions(rh,msg,status);
}
function apps(p){
 intro(p,'AI 앱 활용법','용인 업무도우미의 앱별 로고와 맞춤 설정 가이드 구성을 유지했습니다.');
 const {rh,lb,rb}=panes(p,'따라 할 기능','선택한 기능의 사용법');
 const steps=[
 ['맞춤 설정은 역할·답변 형식·근거 확인을 정해 두는 곳입니다. 예: “모르면 모른다고 말하고, 비교는 표로 정리해 줘.”','개인정보를 제거하고 메모리·데이터 설정·임시 채팅의 차이를 확인하세요. 계정별 메뉴와 정책은 다를 수 있습니다.','설정 지침은 아래 교육원 가상 예로 연습하세요.'],
 ['프로젝트에서 새 프로젝트 만들기 → 프로젝트 설정 → 지침 붙여넣기 → 새 채팅에 첫 대화 붙여넣기. 원본을 공유할 권한부터 확인하세요.'],
 ['캔버스에서 작성·수정할 결과를 드래그하거나 선택하고 바꿀 부분만 지시하세요. 이미지·본문의 날짜를 직접 확인하세요.'],
 ['지침과 자료가 길면 문서명과 쪽을 표시해 요약·비교를 먼저 요청하세요. 한글 출력이 맞는지는 실제 파일을 열어 확인합니다.'],
 ['포스터 디자인에서 이미지와 텍스트를 분리해 편집하고 일시·장소·신청 방법을 마지막으로 확인하세요.'],
 ['데스크톱과 웹은 화면과 계정이 다르게 열릴 수 있으므로 실제 사용 기기에서 메뉴를 먼저 확인하세요.']
 ];
 const buttons=[];
 function show(i){rb.replaceChildren();for(let j=0;j<buttons.length;j++)buttons[j].setAttribute('aria-pressed',String(i===j));const h=add(rb,'h3','',appNames[i]);const o=add(rb,'ol','list');steps[i].forEach(v=>add(o,'li','',v));if(!i)add(rb,'p','note','수강생과 제3자의 개인 정보를 지침·파일에 넣지 마세요.');}
 for(const [i,n] of appNames.entries()){const w=add(lb,'div','hai'),b=btn(w,'',()=>show(i),'');b.dataset.k=n;logo(b,n);add(b,'b','',n);buttons.push(b);}
 links(rh);show(0);
}
function forms(p){
 intro(p,'서식·다운로드','아래 파일은 실습용 예시입니다. 실제 기관 원본은 별도로 등록·대조가 필요합니다.');
 const {rh,lb,rb,status}=panes(p,'서식과 출처','예시 내려받기');
 let curr='log';
 const choices=[...modes1];
 function view(){rb.replaceChildren();add(rb,'h3','',(DATA[curr]?.title||'상담대장')+' · 교육용 표');table(rb,['항목','내용'],model().r,true);}
 function model(){const x=DATA[curr];if(curr==='ledger')return {title:'상담대장 교육용 빈 서식',h:['항목','내용'],r:['상담일','기수·대상','문의 요약','안내·조치','진행 상태','후속 조치','다음 확인일','담당'].map(label=>[label,''])};return {title:x.title+' 교육용 빈 서식',h:['항목','내용'],r:x.fields?x.fields.map(f=>[f.label,'']):[['적용 지침·버전',''],['기관 원본 서식',''],['실제 근거자료',''],['누락·확인 항목',''],['담당·확인일','']]};}
 for(const [k,l] of choices)btn(lb,l,()=>{curr=k;view();},'tab');notice(lb,'공식 서식은 공지 원문에서 받으세요. 아직 확인되지 않은 기관 양식은 대체하지 않습니다.');refList(lb);downloads(rh,model,status);view();
}
// Home styling and controls derived from the existing Giheung cover.
const COVER_SV={mail:'<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',mega:'<path d="M3 11v2l13 5V6L3 11z"/><path d="M16 9a3 3 0 0 1 0 6"/><path d="M6 13v4h3"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',fire:'<path d="M12 21c4 0 6-3 6-6 0-4-3-6-4-9-1 3-3 4-3 4s-1-2-1-4c-3 2-4 6-4 9 0 3 2 6 6 6z"/>',leaf:'<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19 13 11"/>',link:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',sprout:'<path d="M12 21v-9"/><path d="M12 12c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 14c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'};
const coverSvg=(n,w)=>`<svg viewBox="0 0 24 24" ${w?`width="${w}" height="${w}"`:''} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${COVER_SV[n]}</svg>`;
const COVER_APP_ICONS={"AI 맞춤 설정 가이드":"<svg class=\"gh-home-app-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"#164454\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M10.4 3h3.2l.65 2.45 2.08 1.2 2.43-.65 1.6 2.77-1.78 1.78v2.4l1.78 1.78-1.6 2.77-2.43-.65-2.08 1.2-.65 2.45h-3.2l-.65-2.45-2.08-1.2-2.43.65-1.6-2.77 1.78-1.78v-2.4L3.64 8.77 5.24 6l2.43.65 2.08-1.2z\"/></svg>","AI 설정 따라 하기":"<svg class=\"gh-home-app-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"#164454\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M10.4 3h3.2l.65 2.45 2.08 1.2 2.43-.65 1.6 2.77-1.78 1.78v2.4l1.78 1.78-1.6 2.77-2.43-.65-2.08 1.2-.65 2.45h-3.2l-.65-2.45-2.08-1.2-2.43.65-1.6-2.77 1.78-1.78v-2.4L3.64 8.77 5.24 6l2.43.65 2.08-1.2z\"/></svg>","ChatGPT":"<img src=\"data:image/png;base64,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\" alt=\"\" width=\"22\" height=\"22\">","제미나이":"<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAC5UlEQVRYhe3WS08TURTA8as7cSNucCsLPgOURKHM3KlgiBqsEomkUB5CQAzV6KqL3jMFOlPc+gl8LH278ZEobowxRo3yaCnlUVNQLG3nTkk4ZiAQgmlAoPQu+CdnNcnkl5ncByH7CZTH++XYLfhcRETtKhtRPL5hSkStG0Zv9PhGPETUOiD0oAtG7xERa/VOFbRBeKGDjSV7A58OE9Fy+SbqWyCC7RDGDgg5iWhdZpNPmiCKFrKNhR8RkapXY2UNbGqpESZxDQnj5USIEA+ch9i7epjBBpjGdcj31rN888gZFm+tgzg64SduRLphvDmvuGrfnK2WzfGzMItZkGarb+JEXnBV/vliB5uP1cBvrIVfmA3pYtGYyx8p3lNcBSTKK1kyJkMCHfAHN0M2sYnZZl+4IucwrxcP2v2pTruaNO1qEu2QxC0jIWq2sIkO6x05wcl+wy71pT9W+VO4PGoKt4FEN4t8bVPD1buCojoelQaMFqnfeCP1Gyj1p1HqS+NOkS0rm/nrTjbmvuKPFG4ZdErjJUrQdFLNVKnGX8iaYcoBjvKAsTy7jWxfORbNLhh93uMbVnvhu/Om+q0k+xcLmnElaKKim0it0fjy5BrZCSHshlG8xkbQw37EswKVQQuYwXwie9hIfPNfrJugBM1nVOM810gXi3I3RJ62Q4hZt6BOdSz7L95YjR8LHbrZLOvmq91GXmTTLy+xyaZGb/gI2Y2UwUyZrPGhHSPZ7IdzEK8kucjaZJWA0b6d1a2weV4N820526jXR7W0jQZ47D+QcQkSJ8leVhU0ireEhNSM7DOOk3xEtbRNDhg8OzJpVKnpMpLPJM1wZ184houIENX423+QfcaQEFd+K0nPlNKAsbSG7E8v0b60jYiUrJuPVzdzacB4SESLauaF1WNRDvA6Ilqn72CBovEFWeeJUh0PERGjOr9PNX6XiJqiZ65TnfcSUXMEF6kSXJSIqNlvY5E1+XbsR9b1FxJnSHZ4H2XcAAAAAElFTkSuQmCC\" alt=\"\" width=\"22\" height=\"22\">","Claude":"<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAADWElEQVRYhdVZvWsUQRRfFMXCTxArjaLY2CjcvrckJEZUrESx2HnxLEz8+g/EMqQxGhtJpdiFgJrCHBJu5kxxCFFQYxobLSQhRdTmGvU8G5W3d0l252Zze3t7snkwsOzOvN9v3te9mbOshEQS3lSEf3nws5U2UQI/LRPk5/8KLoV9WhK+VALGiueP7jQThIVVgrBgmsNrWQfrYp2JkJu9kdmkBJR87huPS1ASjvvmlFh3ywQn3CObFUHZR/CPIrurWYKK7K7q2tocgjLrbplgDXxkVbGn/P3goLUhKkGeKwnfaDruWklJ7lzXNiVwKQAgnIGoBJWLV/xrpYBv025mh5WkSAHXNJCv+Uu4vRFB0+byhFdjkeCgLV7u3WL6xm5ShG+DJHG4EUEp8E7Q8jinh8eyMHZo4nDaV7MVylLAPb91wgMdf7+46BwOIzidtQ8qwoqfYEHAcV0vYzGml4wCSsYSpAQUdReyW/XdSoFPAvMIJsMIKgE5be5j3SuMwVhBK0PRRHAsmGWrGSsJe3y73SsF/ghYhfCMTrDQhyc1PeWpbOf+lY0S9rBuI6aAsTqCU9nuXVxINReu1D623LSb6ahaEYa07x+UgHkfwLz3LuiRIc/tbqaDdYXiEI4zF2McehYSNkiBr0KsWeagL1zo3CMFLgaUuzhjeq4l0+Lzs5ndiuCWJPhu0i0JZvOu0x1KrC42CPrrap8PsNAH933vKlNZOCYJR3nwsz85eK6+IV9WLzFWWGavKVzDamWiYibqPFQEDyQ5J/S1/M775s0xeQMrrJsxrFYlT5lDnK0GkEeN1vIcgzsnWWfLxOqJwilf8FdMljNbsuoBXss64nTCH6XAz5EHwQzHmRVRavE50wyGx4k785D4aDg4GazoRhiNi5N+gjKWizGGiyGei1OfJOu6zOTSWqgH0/xTlxc2KMLXLTUL1HyzwK3Xms1C6tstFbFhVWTvU4Q/4zSskpwDsRvWqC2/InyqxdCzsJZfz3y2XOyWv12HJingVyKHpijHTinwnea22xGOncOaxecmXHdj08fORqJcuB7n4F50e7fq5YrdaiUp3u0A4Rft16A/8tWHcAbaevVRjY+EL48EjCRCLvXXb7Npv8BM/RXwurhEtyJIu/6G+AfWAXcWMJn7zAAAAABJRU5ErkJggg==\" alt=\"\" width=\"22\" height=\"22\">","Canva":"<img src=\"data:image/svg+xml,%3Csvg%20width%3D%2264%22%20height%3D%2264%22%20viewBox%3D%220%200%2064%2064%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M32%2064C49.6731%2064%2064%2049.6731%2064%2032C64%2014.3269%2049.6731%200%2032%200C14.3269%200%200%2014.3269%200%2032C0%2049.6731%2014.3269%2064%2032%2064Z%22%20fill%3D%22%237D2AE7%22%2F%3E%0A%3Cpath%20d%3D%22M32%2064C49.6731%2064%2064%2049.6731%2064%2032C64%2014.3269%2049.6731%200%2032%200C14.3269%200%200%2014.3269%200%2032C0%2049.6731%2014.3269%2064%2032%2064Z%22%20fill%3D%22url(%23paint0_radial_1_40)%22%2F%3E%0A%3Cpath%20d%3D%22M32%2064C49.6731%2064%2064%2049.6731%2064%2032C64%2014.3269%2049.6731%200%2032%200C14.3269%200%200%2014.3269%200%2032C0%2049.6731%2014.3269%2064%2032%2064Z%22%20fill%3D%22url(%23paint1_radial_1_40)%22%2F%3E%0A%3Cpath%20d%3D%22M32%2064C49.6731%2064%2064%2049.6731%2064%2032C64%2014.3269%2049.6731%200%2032%200C14.3269%200%200%2014.3269%200%2032C0%2049.6731%2014.3269%2064%2032%2064Z%22%20fill%3D%22url(%23paint2_radial_1_40)%22%2F%3E%0A%3Cpath%20d%3D%22M32%2064C49.6731%2064%2064%2049.6731%2064%2032C64%2014.3269%2049.6731%200%2032%200C14.3269%200%200%2014.3269%200%2032C0%2049.6731%2014.3269%2064%2032%2064Z%22%20fill%3D%22url(%23paint3_radial_1_40)%22%2F%3E%0A%3Cpath%20d%3D%22M45.8152%2038.5644C45.5511%2038.5644%2045.3187%2038.7874%2045.0769%2039.2745C42.3458%2044.8125%2037.6286%2048.731%2032.17%2048.731C25.8582%2048.731%2021.9495%2043.0333%2021.9495%2035.1619C21.9495%2021.8286%2029.3785%2014.1195%2035.9037%2014.1195C38.9527%2014.1195%2040.8148%2016.0357%2040.8148%2019.0849C40.8148%2022.7039%2038.7587%2024.62%2038.7587%2025.8964C38.7587%2026.4693%2039.1151%2026.8162%2039.8218%2026.8162C42.661%2026.8162%2045.9934%2023.5538%2045.9934%2018.9449C45.9934%2014.476%2042.1039%2011.1912%2035.5789%2011.1912C24.7951%2011.1912%2015.2113%2021.1888%2015.2113%2035.0218C15.2113%2045.7294%2021.3257%2052.8051%2030.7599%2052.8051C40.7734%2052.8051%2046.5634%2042.8423%2046.5634%2039.6086C46.5634%2038.8925%2046.1972%2038.5644%2045.8152%2038.5644Z%22%20fill%3D%22white%22%2F%3E%0A%3Cdefs%3E%0A%3CradialGradient%20id%3D%22paint0_radial_1_40%22%20cx%3D%220%22%20cy%3D%220%22%20r%3D%221%22%20gradientUnits%3D%22userSpaceOnUse%22%20gradientTransform%3D%22translate(12.3621%2056.7242)%20rotate(-49.4156)%20scale(49.4986)%22%3E%0A%3Cstop%20stop-color%3D%22%236420FF%22%2F%3E%0A%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236420FF%22%20stop-opacity%3D%220%22%2F%3E%0A%3C%2FradialGradient%3E%0A%3CradialGradient%20id%3D%22paint1_radial_1_40%22%20cx%3D%220%22%20cy%3D%220%22%20r%3D%221%22%20gradientUnits%3D%22userSpaceOnUse%22%20gradientTransform%3D%22translate(16.9432%207.27579)%20rotate(54.7035)%20scale(55.8188)%22%3E%0A%3Cstop%20stop-color%3D%22%2300C4CC%22%2F%3E%0A%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2300C4CC%22%20stop-opacity%3D%220%22%2F%3E%0A%3C%2FradialGradient%3E%0A%3CradialGradient%20id%3D%22paint2_radial_1_40%22%20cx%3D%220%22%20cy%3D%220%22%20r%3D%221%22%20gradientUnits%3D%22userSpaceOnUse%22%20gradientTransform%3D%22translate(12.3621%2056.7242)%20rotate(-45.1954)%20scale(48.8994%2022.4895)%22%3E%0A%3Cstop%20stop-color%3D%22%236420FF%22%2F%3E%0A%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236420FF%22%20stop-opacity%3D%220%22%2F%3E%0A%3C%2FradialGradient%3E%0A%3CradialGradient%20id%3D%22paint3_radial_1_40%22%20cx%3D%220%22%20cy%3D%220%22%20r%3D%221%22%20gradientUnits%3D%22userSpaceOnUse%22%20gradientTransform%3D%22translate(26.1726%208.62316)%20rotate(66.5198)%20scale(50.3869%2084.4093)%22%3E%0A%3Cstop%20stop-color%3D%22%2300C4CC%22%20stop-opacity%3D%220.725916%22%2F%3E%0A%3Cstop%20offset%3D%220.0001%22%20stop-color%3D%22%2300C4CC%22%2F%3E%0A%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2300C4CC%22%20stop-opacity%3D%220%22%2F%3E%0A%3C%2FradialGradient%3E%0A%3C%2Fdefs%3E%0A%3C%2Fsvg%3E%0A\" alt=\"\" width=\"22\" height=\"22\">","데스크톱 앱":"<svg class=\"gh-home-app-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"#164454\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.6\" y=\"4\" width=\"18.8\" height=\"12.4\" rx=\"2\"/><path d=\"M12 16.5v3.3m-4 0h8M6 13h12\"/></svg>"};
function home(p){
 const w=add(p,'div','hp'),hero=add(w,'section','hhero'),tx=add(hero,'div','tx');
 const badge=add(tx,'span','bdg');badge.innerHTML=coverSvg('sprout',18);badge.append('신마산제일요양보호사교육원');
 add(tx,'span','kick','요양보호사교육원 AI 실무 교육');
 const h=add(tx,'h1','','함께여서 빛나는 업무, ');add(h,'em','','AI 실습실');
 add(tx,'p','sub','모집부터 시험·취업 안내까지, 교육원에서 바로 쓰는 실습');
 const sr=add(tx,'div','srch');sr.insertAdjacentHTML('beforeend',coverSvg('search',18));
 const search=add(sr,'input');search.type='search';search.setAttribute('aria-label','업무 찾기');search.placeholder='업무 찾기';
 add(sr,'span','','예: 모집, 시험, 카드뉴스');
 add(hero,'div','ph').setAttribute('aria-hidden','true');
 const cols=add(w,'div','cols');
 const col=(name,sub)=>{const c=add(cols,'section','col'),head=add(c,'h3','',name);if(sub)add(head,'small','',sub);return c;};
 const list=add(col('안내 문구','모집 · 시험 · 취업'),'ul','ol');list.id='hl';
 const instructions=[['promo','요양보호사 자격증반 모집'],['recruitSms','모집 홍보 문자'],['exam','자격시험 일정·접수 방법'],['examSite','시험장 가는 길'],['alumni','수료 후 취업 안내'],['jobs','구인 정보 안내'],['followup','수료생 취업 여부 확인']];
 instructions.forEach(([id,label],i)=>{const li=add(list,'li');li.dataset.k=label;add(li,'span','no',i+1);btn(li,label,()=>go(id),'nm');const b=btn(li,'열기',()=>go(id),'ob');b.setAttribute('aria-label',label+' 열기');b.insertAdjacentHTML('afterbegin',coverSvg('pen',13));});
 const q=add(col('업무 바로가기'),'div','qg');q.id='hq';
 const shortcuts=[['promo','mega','모집 안내지'],['image','spark','홍보·모집 이미지'],['cardnews','doc','카드뉴스'],['poster','mega','포스터'],['newsletter','mail','소식지'],['handout','doc','안내지'],['reference','link','레퍼런스 따라 만들기'],['generator','spark','맞춤형 프롬프트 생성기'],['exam','cal','자격시험 안내'],['followup','cal','취업 여부 확인'],['vent','fire','빡침 번역기'],['mind','leaf','마음챙김']];
 for(const [id,ic,label] of shortcuts){const b=btn(q,'',()=>go(id),'q');b.dataset.k=label;b.innerHTML=coverSvg(ic);add(b,'b','',label);}
 const appCol=col('AI 앱 활용법','기능 · 사용법 · 프롬프트');
 const ai=add(appCol,'div','hai');
 appNames.forEach((name,i)=>{const b=btn(ai,'',()=>{location.assign(sourceBase+'app-help.html#'+sourceApps[i]);});b.dataset.k=name;const l=add(b,'span','lg lgo');l.innerHTML=COVER_APP_ICONS[name]||ORIGINAL_ICONS[name]||'';l.setAttribute('aria-hidden','true');add(b,'b','',name);add(b,'span','d',appNotes[i]);add(b,'span','go','›').setAttribute('aria-hidden','true');});
 const help=add(appCol,'div','ghelp');add(help,'b','','꼭 지켜요');help.append(' 실제 수강생 개인정보는 넣지 않기 · AI 초안은 직접 확인');
 const lower=add(w,'div','care-home-links');
 for(const [id,txt] of [['log','교육·상담 서식'],['original','공식 원본 서식'],['audit','평가 대비']])btn(lower,txt,()=>go(id),'ob');
 search.oninput=()=>{const value=search.value.trim().toLowerCase();for(const e of w.querySelectorAll('[data-k]')){const fits=!value||e.dataset.k.toLowerCase().includes(value);e.style.opacity=fits?'1':'.3';e.classList.toggle('on',!!value&&fits);}};
}
function render(){
 if(sourcePages[active()]){location.replace(sourceBase+sourcePages[active()]);return;}
 const v=['donor','month','business','results','evaluation'].includes(active())?'home':known.includes(active())?active():'home',root=$('#app'),nav=$('#nav');root.replaceChildren();nav.replaceChildren();for(const [id,label] of main){const b=btn(nav,label,()=>go(id),'tab'+(group(v)===id?' on':''));if(group(v)===id)b.setAttribute('aria-current','page');}
 document.body.classList.toggle('care-cover',v==='home');
 if(v==='home')home(root);else if(v==='ledger')ledger(root);else if(modes1.some(a=>a[0]===v))form(v,root);else if(modes2.some(a=>a[0]===v))project(v,root);else if(v==='audit')audit(root);else if(v==='apps')apps(root);else if(v==='forms')forms(root);else if(v==='original'){intro(root,'공식 원본 서식','보건복지부 지침에 첨부된 원본입니다. 교육원에서 따로 쓰는 양식과 구분합니다.');const n=add(root,'div');window.CareOriginalForms?.mount(n);if(!window.CareOriginalForms)refList(n);}else if(commModes[v]){tabs(root,[['promo','모집 안내'],['exam','시험 안내'],['alumni','문자·취업 안내'],['generator','맞춤형 프롬프트 생성기']],({recruit:'promo',exam:'exam',alumni:'alumni',visual:'generator'})[commModes[v]]);window.CareComms?.render(add(root,'div'),commModes[v],{mode:quickModes[v]?.[1]});}else generator(v,root);
}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);render();});render();
