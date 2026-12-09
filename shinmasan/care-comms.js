(() => {
'use strict';
const org='신마산제일요양보호사교육원';
const examUrl='https://www.kuksiwon.or.kr/ss/index.do';
const workUrl='https://www.work24.go.kr/hr/a/a/3200/selectTrainInstitution.do?crseTracseSe=C0061&tracseId=AIG20250000535468&tracseTme=3&trainstCstmrId=500041458940';
const ruleUrl='https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000279150';
const categories=['일반반','국민내일배움카드반','사회복지사 자격증 소지자반','간호조무사 자격증 소지자반','간호사 면허 소지자반','기타 자격·경력반'];
const categoryNotes=['요양보호사 자격 취득을 처음 준비하는 분 대상입니다.','국민내일배움카드 과정의 지원 자격과 본인부담금은 고용24 과정 상세와 교육원 안내를 확인해 주세요.','사회복지사 자격 보유자는 해당 교육과정의 대상 여부와 교육시간을 교육원에 확인해 주세요.','간호조무사 자격 보유자는 해당 교육과정의 대상 여부와 교육시간을 교육원에 확인해 주세요.','간호사 면허 보유자는 해당 교육과정의 대상 여부와 교육시간을 교육원에 확인해 주세요.','자격·경력에 따른 적용 과정과 증빙은 교육원에 먼저 확인해 주세요.'];
const groups = {
 recruit:{title:'요양보호사 자격증반 모집 안내', modes:['모집 안내지','모집 홍보 문자'],intro:'과정과 안내 형식을 선택하면 모집 문구가 바로 채워집니다.'},
 exam:{title:'요양보호사 시험 안내',modes:['시험 일정','원서 접수 방법','시험 전날 안내'],intro:'국시원에서 확인한 일정과 장소를 입력하면 복사할 문자가 바로 완성됩니다.'},
 alumni:{title:'문자 소통 · 수료생 취업지원',modes:['재원생 공지','수료 직후 취업 안내','구인 정보 안내','수료 2개월 안부·취업 확인','수료 후 6개월 이내 취업 여부 확인','취업 후 자부담금 환급 신청 안내'],intro:'대상과 상황을 골라 바로 보낼 수 있는 문자 초안을 만듭니다.'},
 visual:{title:'맞춤형 프롬프트 생성기',modes:['모집 안내','홍보 이미지','카드뉴스','포스터','인포그래픽','인포티콘','소식지','안내지','레퍼런스 따라 만들기'],intro:'교육원 업무에 맞는 홍보물의 제작 프롬프트를 만듭니다.'}
};
const visualTargets=['신규 수강 희망자','내일배움카드 대상자','관련 자격·면허 보유자','수강생·훈련생','수료생','실습기관·채용기관','기타 직접 입력'];
const voices=['친절하고 명확하게','짧고 간결하게','차분하고 정중하게','따뜻하고 응원하는 말투'];
const topics=['요양보호사 자격증반 모집','국가시험·원서접수 안내','현장실습 공지','수료생 취업지원·구인 정보','본인부담금 환급 신청 안내','기타 안내 내용'];
const layouts={
 '모집 안내':'상단 제목과 과정명, 중간에 대상·접수·개강·장소, 하단에 신청 방법과 문의처를 배치하세요. 인쇄용 안내지 문구와 복사용 문자 문구를 따로 제시하세요.',
 '홍보 이미지':'모바일 화면에서 한눈에 읽히는 홍보 이미지 1장을 만드세요. 제목과 핵심 안내의 대비를 높이고 문의 정보를 하단에 배치하세요.',
 '카드뉴스':'카드뉴스 4장을 구성하세요. 첫 장은 핵심 메시지, 다음 장은 대상과 내용, 세 번째 장은 신청 또는 준비 절차, 마지막 장은 문의 및 행동 안내입니다.',
 '포스터':'세로 A4 포스터 1장. 2미터 거리에서도 읽히는 제목, 3개 이내의 핵심 정보 묶음, 문의처를 구분하세요.',
 '인포그래픽':'일정·단계의 순서가 바로 읽히도록 제목 아래에 3~5단계 흐름을 표시하세요. 공식 수치가 없으면 빈칸으로 남기세요.',
 '인포티콘':'한눈에 알아볼 수 있는 정보 아이콘과 2~5단어의 짧은 한글 표기를 짝지으세요. 실제 절차에 해당하는 정보만 담으세요.',
 '소식지':'제목, 핵심 소식, 일정, 확인 사항, 문의 순으로 소식지 1쪽을 구성하세요. 사진이 없으면 실제 교육원 사진인 것처럼 생성하지 마세요.',
 '안내지':'제목, 확인 사항, 대상별 행동 안내, 연락처가 구분되는 인쇄용 안내지 1장을 구성하세요.',
 '레퍼런스 따라 만들기':'첨부한 참고 이미지가 있다면 정보 배치·여백·강조의 원리만 참고하세요. 기존 상표·문구·인물은 복제하지 말고 교육원 원고로 교체하세요. 참고 이미지가 없으면 본인에게 첨부를 안내하세요.'
};
const fields={
 contact:['교육원 문의처','예: 실제 대표 전화'], period:['모집 기간','시작일 ~ 마감일'], start:['교육 기간·개강일','예: 개강일과 수업기간'], place:['교육 장소','확인된 장소'], apply:['신청 방법','예: 전화 상담 후 방문'], deadline:['회신·신청 기한','확인된 날짜와 시간'],
 date:['시험 일시·입실 시각','응시표 기준 날짜·시간'], center:['시험장 장소(시험장명·주소)','응시표에 적힌 시험장명과 주소'], way:['교통·집결 안내','예: 정류장·주차·집결 위치'], gear:['준비 사항','확인된 신분증 등'], job:['채용기관·모집직무','확인된 기관명·직무'], region:['근무지·근무조건','예: 지역·시간·형태'], link:['지원 방법·공고 링크','기관 연락처 또는 공고 주소'], notice:['공지할 내용','예: 교육 일정이 변경됐습니다'], optional:['기타 직접 입력','확인된 내용만 덧붙이세요']
};
const fieldsets={
 recruit:()=>['period','start','place','apply','contact','optional'],
 exam:(i)=>[['date','center','way','contact','optional'],['deadline','contact','optional'],['date','center','gear','way','contact','optional']][i],
 alumni:(i)=>[['notice','deadline','contact','optional'],['deadline','contact','optional'],['job','region','deadline','link','contact','optional'],['deadline','contact','optional'],['deadline','contact','optional'],['deadline','contact','optional']][i],
 visual:(i,s)=> i===0||s.topic===topics[0]?['period','start','place','apply','contact','optional']:s.topic===topics[1]?['date','center','way','contact','optional']:s.topic===topics[3]?['job','region','link','contact','optional']:['notice','contact','optional']
};
const essentials={recruit:['period','start','apply','contact'],exam:[['date','center'],['deadline'],['date','center']],alumni:[['notice'],[],['job','link'],[],[],[]],visual:[]};
const create=(tag, cls, txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el;};
const add=(p,tag,cls,txt)=>p.appendChild(create(tag,cls,txt));
const get=(s,k)=>String(s.fields[k]||'').trim();
const line=(s,k)=>get(s,k)?fields[k][0]+': '+get(s,k):'';
const needed=(s,k)=>fields[k][0]+': '+(get(s,k)||'['+fields[k][0]+' 입력]');
const header=(s,title)=>'['+org+'] '+title;
const greet=(s)=>s.voice===voices[1]?'':s.voice===voices[3]?'안녕하세요. 요양보호사를 준비하는 여러분을 응원합니다!':'안녕하세요. '+org+'입니다.';
function actualCat(s){if(s.sourceCourse)return s.sourceCourse;return s.category===categories.at(-1)&&s.categoryCustom.trim()?s.categoryCustom.trim():s.category;}
function output(section,s){
  const mode=groups[section].modes[s.mode];
  const contact=line(s,'contact'), extra=get(s,'optional');
  const reply=line(s,'deadline');
  let lines=[];
  if(section==='recruit'){
    const notes=categoryNotes[categories.indexOf(s.category)];
    const basics=[needed(s,'period'),needed(s,'start'),line(s,'place'),needed(s,'apply'),needed(s,'contact')];
    lines=mode==='모집 안내지'
      ? [header(s,'요양보호사 자격증반 모집'),'과정: '+actualCat(s),greet(s),'요양보호사 자격 취득을 준비하시는 분을 모집합니다.',notes,...basics,extra]
      : [header(s,'요양보호사 자격증반 모집'),greet(s),actualCat(s)+' 수강생을 모집합니다.',notes,...basics,extra];
  } else if(section==='exam'){
    const msg=[
      [needed(s,'date'),needed(s,'center'),line(s,'way'),'본인의 시험일과 입실 시각은 국시원 응시표에서 확인해 주세요.'],
      [needed(s,'deadline'),'국시원 상시시험 홈페이지 → 응시원서 접수 → 시험일자·장소 선택 → 응시수수료 결제 → 응시표 확인 순서입니다.','접수: '+examUrl],
      [needed(s,'date'),needed(s,'center'),line(s,'gear'),line(s,'way'),'출발 전에 응시표와 국시원 공지에서 입실 시각과 지참물을 다시 확인해 주세요.']
    ][s.mode];
    lines=[header(s,'요양보호사 국가시험 '+mode),greet(s),...msg,contact,extra];
  } else if(section==='alumni'){
    const msg=[
      [needed(s,'notice'),reply],
      ['수료를 축하드립니다. 방문요양·주야간보호·시설요양 등 희망 분야와 근무 가능 지역을 알려 주시면, 확인된 채용 정보 또는 취업상담을 안내하겠습니다.',reply],
      [needed(s,'job'),line(s,'region'),reply,needed(s,'link'),'공고의 근무조건과 마감일을 확인한 뒤 지원해 주세요.'],
      ['수료하신 지 두 달쯤 되어 안부를 여쭙습니다. 현재 상황을 ① 취업 ② 구직 중 ③ 취업지원 희망 중 편한 번호로 알려 주세요. 성함 외 추가 개인정보는 문자로 보내지 않으셔도 됩니다.',reply],
      ['훈련 종료 후 6개월 이내 취업 여부를 확인하고 있습니다. 현재 상황을 ① 동일 직종 취업 ② 다른 직종 취업 ③ 구직 중 ④ 상담 희망 중 편한 번호로 회신해 주세요. 상세 근무정보는 필요 시 별도 안내하겠습니다.',reply],
      ['이 문자는 국민내일배움카드 돌봄서비스 특화훈련 해당 수료생을 위한 안내입니다. 원칙적으로 훈련 중 또는 훈련 종료 후 6개월 이내에 해당 직종에 취업하고, 취업일로부터 1년 이내 돌봄 분야 취업 인정일이 180일 이상인 경우 등 해당 요건을 충족하면 실제 납부한 본인부담금의 환급을 신청할 수 있습니다.','과정별 적용 여부와 신청 시기·증빙은 고용24 과정 상세 또는 관할 고용센터에 확인해 주세요.','고용24: https://www.work24.go.kr/',reply]
    ][s.mode];
    lines=[header(s,mode),greet(s),...msg,contact,extra];
  } else {
    const brief=fieldsets.visual(s.mode,s).map(k=>line(s,k)).filter(Boolean);
    const purpose=s.mode===0?topics[0]:s.topic===topics.at(-1)?(s.topicCustom.trim()||'[안내 내용 입력]'):s.topic;
    const audience=s.audience==='기타 직접 입력'?(s.audienceCustom.trim()||'[대상 입력]'):s.audience;
    lines=['[역할] 성인 학습자 대상 교육기관 홍보물 편집자','[목표] '+org+'의 '+purpose+'용 '+mode+'를 만드세요.',
      '[대상] '+audience, ...(purpose===topics[0]?['[과정] '+actualCat(s),categoryNotes[categories.indexOf(s.category)]]:[]),
      '[말투] '+s.voice, '[사용할 확인 정보]',...(brief.length?brief:['현재 확인된 일정·장소·문의처가 없으므로 해당 부분은 [확인 필요]로 표시하세요.']),
      '[구성] '+layouts[mode], '[검수] 허가받지 않은 실습기관·수강생 실명과 사진은 쓰지 마세요. 미확정 일정, 수강료, 국비 지원, 합격·취업·환급을 지어내거나 보장하지 마세요. 글자 크기와 대비는 휴대폰에서 읽기 쉽게 하고, 결과물에 들어갈 정확한 문구도 별도로 제공하세요.'];
  }
  return lines.filter(Boolean).join('\n');
}
function recruitRequest(s,draft){
  return ['[역할] 요양보호사교육원 수강생 모집 안내를 편집합니다.','[결과물] '+groups.recruit.modes[s.mode],'[과정] '+actualCat(s),'[대상] '+(s.audienceCustom||'요양보호사 자격 취득 희망자'),'[말투] '+s.voice,'[확인된 정보와 안내문 초안]',draft,'[검수] 날짜·비용·장소·문의처의 미확인 값은 채워 넣지 말고 [확인 필요]로 남기세요. 지원이나 환급, 자격 취득을 보장하지 마세요. 결과 문구는 복사해서 쓸 수 있게 본문만 적으세요.'].join('\n');
}
function needs(section,s){
  if(section==='visual')return [];
  return (section==='recruit'?essentials.recruit:essentials[section][s.mode]).filter(k=>!get(s,k)).map(k=>fields[k][0]);
}
function copyText(t, scope){
  const fallback=()=>{const a=add(scope,'textarea','cc-copy-helper',t);a.setAttribute('aria-hidden','true');a.select();try{return document.execCommand('copy');}finally{a.remove();}};
  return navigator.clipboard?.writeText ? navigator.clipboard.writeText(t).then(()=>true).catch(fallback) : Promise.resolve(fallback());
}
function promptLink(p,v){return p+'?q='+encodeURIComponent(v);}
function render(host,section,config={}){
  const def=groups[section];if(!host||!def)return;
  const anime={mode:0,category:categories[0],categoryCustom:'',sourceCourse:'',topic:topics[0],topicCustom:'',audience:visualTargets[0],audienceCustom:'',voice:voices[0],fields:Object.create(null)};
  let lastNews=null;
  const jobState={url:'',text:'',message:'',busy:false,run:0,applied:Object.create(null)};
  const validMode=(mode)=>Number.isInteger(mode)&&mode>=0&&mode<def.modes.length?mode:0;
  function fillNews(s,resetMode=true){
    if(!s)return;
    // Drop untouched values from the preceding source, but keep manual changes.
    if(lastNews)for(const [k,v] of Object.entries(lastNews.found))if(anime.fields[k]===v)delete anime.fields[k];
    lastNews=s;
    for(const [k,v] of Object.entries(s.found))if(fields[k])anime.fields[k]=v;
    if(s.kind==='exam'&&!anime.fields.center&&s.found.place)anime.fields.center=s.found.place;
    anime.sourceCourse=s.found.course||'';
    if(s.found.course){const v=s.found.course;const index=/내일배움|국민내일/u.test(v)?1:/사회복지사/u.test(v)?2:/간호조무사/u.test(v)?3:/간호사/u.test(v)?4:/일반|신규/u.test(v)?0:5;anime.category=categories[index];anime.categoryCustom=index===5?v:'';}
    if(s.found.aud){anime.audience=visualTargets.at(-1);anime.audienceCustom=s.found.aud;}
    if(section==='visual'){anime.topic=s.kind==='exam'?topics[1]:s.kind==='alumni'?(s.mode===5?topics[4]:topics[3]):s.kind==='recruit'?topics[0]:topics.at(-1);if(anime.topic===topics.at(-1)&&s.found.notice)anime.topicCustom=s.found.notice;if(s.kind!=='recruit'&&anime.mode===0&&config.mode===undefined)anime.mode=1;}
    else if(resetMode&&s.kind===section&&config.mode===undefined)anime.mode=validMode(s.mode);
  }
  if(config.mode!==undefined)anime.mode=validMode(config.mode);
  fillNews(window.CareNews?.get());
  const wrapper=create('div','cc-wrap');
  host.replaceChildren(wrapper);
  add(wrapper,'h2','cc-title',def.title);
  add(wrapper,'p','cc-intro',def.intro);
  const layout=add(wrapper,'div','cc-layout');
  const left=add(layout,'section','cc-card cc-left');
  const right=add(layout,'section','cc-card cc-right');
  let top=add(right,'div','cc-out-head');
  add(top,'h3','',''+(section==='visual'?'완성 프롬프트':'자동 완성 문구'));
  const actions=add(top,'div','cc-actions');
  const copy=add(actions,'button','cc-primary','복사');copy.type='button';
  let openAI, openGem;
  if(section==='visual'){
    openAI=add(actions,'a','cc-action-link','ChatGPT 열기');openAI.addEventListener('click',()=>{copyText(area.value,wrapper).catch(()=>{});});openAI.target='_blank';openAI.rel='noopener noreferrer';
    openGem=add(actions,'a','cc-action-link','Gemini 열기');openGem.target='_blank';openGem.rel='noopener noreferrer';openGem.href='https://gemini.google.com/app';
    openGem.addEventListener('click',()=>{copyText(area.value,wrapper).catch(()=>{});});
    if(typeof ORIGINAL_ICONS!=='undefined')for(const [el,label] of [[openAI,'ChatGPT'],[openGem,'제미나이']]){if(!ORIGINAL_ICONS[label])continue;const logo=add(el,'span','cc-ai-logo');logo.innerHTML=ORIGINAL_ICONS[label];logo.setAttribute('aria-hidden','true');el.prepend(logo);}
  }
  const warning=add(right,'div','cc-warning');warning.setAttribute('role','status');
  const area=add(right,'textarea','cc-result');area.setAttribute('aria-label',section==='visual'?'완성 프롬프트':'자동 완성 문구');area.rows=16;area.readOnly=true;
  const help=add(right,'p','cc-help',section==='visual'?'링크로 열어도 자동 전송하지 않습니다. Gemini에서 입력칸이 비어 있으면 붙여넣으세요.':'고객에게 보내기 전에 날짜·장소·연락처를 확인하세요. 실제로 문자를 보내지는 않습니다.');
  const source=add(right,'div','cc-source');
  let sRule;
  if(section==='exam'||section==='alumni'||section==='recruit'){
    const a=add(source,'a','',section==='exam'?'국시원 요양보호사 시험 안내':'고용24 훈련과정·환급 확인');
    a.href=section==='exam'?examUrl:workUrl;a.target='_blank';a.rel='noopener noreferrer';
    if(section==='alumni'){sRule=add(source,'a','','환급 요건: 운영규정 제46조의3');sRule.href=ruleUrl;sRule.target='_blank';sRule.rel='noopener noreferrer';}
  }
  const stat=add(right,'small','cc-status');stat.setAttribute('role','status');
  let recruitPrompt=null;
  if(section==='recruit'){
    const details=add(right,'details','cc-recruit-prompt');const summary=add(details,'summary','','완성 프롬프트');details.open=true;
    const bar=add(details,'div','cc-actions');const cp=add(bar,'button','cc-chip','프롬프트 복사');cp.type='button';
    recruitPrompt=add(details,'textarea','cc-result cc-recruit-brief');recruitPrompt.setAttribute('aria-label','모집 안내 완성 프롬프트');recruitPrompt.readOnly=true;recruitPrompt.rows=5;
    cp.onclick=async()=>{stat.textContent=await copyText(recruitPrompt.value,wrapper)?'모집 프롬프트를 복사했어요.':'프롬프트를 직접 선택해 복사해 주세요.';};
    area.addEventListener('input',()=>{recruitPrompt.value=recruitRequest(anime,area.value);});
  }
  let editable=false;
  if(section!=='visual'){
    const edit=add(actions,'button','cc-chip','문구 수정');edit.type='button';
    edit.addEventListener('click',()=>{editable=!editable;area.readOnly=!editable;edit.textContent=editable?'수정 완료':'문구 수정';if(editable)area.focus();});
  }
  copy.addEventListener('click',async()=>{ try{stat.textContent=await copyText(area.value,wrapper)?'복사했어요.':'복사되지 않았어요. 문구를 길게 눌러 직접 복사하세요.';}catch{stat.textContent='복사되지 않았어요. 문구를 길게 눌러 직접 복사하세요.';}});
  function refresh(){
    area.value=output(section,anime);stat.textContent='';
    if(section==='recruit')recruitPrompt.value=recruitRequest(anime,area.value);
    const missing=needs(section,anime);
    warning.textContent=missing.length?'복사 전에 확인할 항목: '+missing.join(' · '):'';
    warning.hidden=!missing.length;
    if(section==='alumni'&&sRule)sRule.hidden=anime.mode!==5;
    if(openAI)openAI.href=promptLink('https://chatgpt.com/',area.value);
  }
  function options(p,labs,vals,chosen,cb,extra){
    const field=add(p,'fieldset','cc-options');
    add(field,'legend','',labs);
    const row=add(field,'div','cc-chip-row');
    for(const item of vals){
      const bt=add(row,'button','cc-chip'+(item.includes('기타')?' cc-other':''),item);
      bt.type='button';bt.setAttribute('aria-pressed',String(item===chosen));
      bt.addEventListener('click',()=>{cb(item);renderControls();refresh();[...left.querySelectorAll('button')].find(btn=>btn.textContent===item)?.focus();});
    }
    if(extra)extra(field);
  }
  function voiceFor(p,e){if(typeof dict!=='function')return;const v=add(p,'button','mic','음성');v.type='button';v.setAttribute('aria-label','음성으로 입력');v.onclick=()=>dict(v,e);}
  function lineSheet(p,keys){
    const box=add(p,'fieldset','cc-options cc-line-sheet');
    const title=add(box,'legend','','안내 정보');
    const id='cc-line-enter-'+section;
    const tip=add(box,'p','cc-line-tip','한 줄씩 입력한 뒤 Enter를 누르면 다음 줄로 이동합니다.');
    tip.id=id;
    box.setAttribute('aria-describedby',id);
    const grid=add(box,'div','cc-line-grid');
    const edits=[];
    for(const [i,k] of keys.entries()){
      const row=add(grid,'div','cc-line-row');
      const label=add(row,'label','cc-line-label',fields[k][0]);
      const e=add(row,'input','cc-line-input');
      e.id='cc-line-'+section+'-'+k;
      label.htmlFor=e.id;
      e.type='text';
      e.autocomplete='off';
      e.setAttribute('enterkeyhint',i<keys.length-1?'next':'done');
      e.placeholder=fields[k][1];
      e.value=get(anime,k);
      e.addEventListener('input',()=>{anime.fields[k]=e.value;refresh();});
      e.addEventListener('keydown',ev=>{
        if(ev.key!=='Enter'||ev.isComposing||ev.keyCode===229)return;
        ev.preventDefault();
        if(edits[i+1])edits[i+1].focus();
        else e.blur();
      });
      edits.push(e);
      if(k==='optional'||k==='notice')voiceFor(row,e);
    }
  }
  function jobSource(p){
    const box=add(p,'fieldset','cc-options cc-job-source');
    add(box,'legend','','채용공고 첨부');
    add(box,'p','cc-line-tip','사진은 이 기기에서 글자를 읽어요. 링크에서 읽지 못하면, 캡처 사진이나 공고 글을 붙여넣어 주세요.');
    const linkLabel=add(box,'label','cc-job-label','공개 공고 링크');
    const url=add(box,'input','cc-input');url.id='cc-job-url';linkLabel.htmlFor=url.id;
    url.type='url';url.inputMode='url';url.placeholder='https://…';url.value=jobState.url;url.autocomplete='off';
    url.oninput=()=>{jobState.url=url.value;};
    const actions=add(box,'div','cc-chip-row');
    const read=add(actions,'button','cc-chip','링크 읽기');read.type='button';
    const photoLabel=add(box,'label','cc-job-label','공고 사진 선택');
    const photo=add(box,'input','cc-job-file');photo.id='cc-job-photo';photoLabel.htmlFor=photo.id;
    photo.type='file';photo.accept='image/png,image/jpeg,image/webp';
    const raw=add(box,'details','cc-job-raw');add(raw,'summary','','읽은 글 확인 / 공고 글 붙여넣기');
    raw.open=Boolean(jobState.text);
    const rawText=add(raw,'textarea','cc-input');rawText.setAttribute('aria-label','공고 글');rawText.rows=4;rawText.maxLength=20000;rawText.value=jobState.text;rawText.placeholder='직접 붙여넣으려면 기관명, 직무, 장소, 마감일이 보이는 내용을 넣으세요.';
    rawText.oninput=()=>{jobState.text=rawText.value;};
    const use=add(raw,'button','cc-chip','공고 글 반영');use.type='button';
    const info=add(box,'p','cc-job-status',jobState.message);info.setAttribute('role','status');info.setAttribute('aria-live','polite');
    const enabled=()=>{read.disabled=photo.disabled=use.disabled=jobState.busy;};
    const say=(message)=>{jobState.message=message;if(box.isConnected)info.textContent=message;};
    const active=()=>anime.mode===2&&wrapper.isConnected;
    const validUrl=(value)=>{try{const u=new URL(value.trim());return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}};
    function apply(text,sourceUrl){
      const found=window.CareJobReader.parse(text,sourceUrl);
      for(const [key,value] of Object.entries(jobState.applied)){
        if(!found[key]&&get(anime,key)===value){delete anime.fields[key];delete jobState.applied[key];}
      }
      let count=0;
      for(const key of ['job','region','deadline','link']){
        const value=found[key];if(!value)continue;
        if(!get(anime,key)||get(anime,key)===jobState.applied[key]){
          anime.fields[key]=value;jobState.applied[key]=value;count++;
        }
      }
      return count;
    }
    function redraw(){
      if(!active())return;
      const interacted=box.contains(document.activeElement);
      renderControls();refresh();
      if(interacted){const status=left.querySelector('.cc-job-status');if(status){status.tabIndex=-1;status.focus({preventScroll:true});}}
    }
    async function run(kind,file){
      if(jobState.busy)return;
      const reader=window.CareJobReader;
      if(!reader){say('읽기 기능을 불러오지 못했어요. 아래 안내 정보 칸에 직접 입력해 주세요.');return;}
      const urlValue=kind==='link'?validUrl(jobState.url):'';
      if(kind==='link'&&!urlValue){say('https://로 시작하는 공개 공고 링크를 입력해 주세요.');return;}
      const id=++jobState.run;
      jobState.busy=true;enabled();
      say(kind==='photo'?'사진의 글자를 읽고 있어요.':'공개 링크에서 공고를 확인하고 있어요.');
      try{
        const data=kind==='link'?await reader.fromLink(urlValue):{text:await reader.fromImage(file,(progress)=>{if(id===jobState.run&&Number.isFinite(progress))say('사진의 글자를 읽고 있어요. '+Math.max(0,Math.min(100,Math.round(progress*100)))+'%');}),url:validUrl(jobState.url)};
        if(id!==jobState.run||!wrapper.isConnected)return;
        jobState.text=String(data.text||'').slice(0,20000);
        const count=apply(jobState.text,data.url||urlValue);
        say(count?count+'개 항목을 반영했어요. 원본과 대조해 날짜·연락처를 확인하고, 비어 있는 칸은 직접 입력하세요.':'자동으로 채울 항목이 없어요. 읽은 글을 확인하고, 안내 정보 칸에 직접 입력하세요.');
      }catch(err){
        if(id!==jobState.run||!wrapper.isConnected)return;
        if(urlValue){apply('',urlValue);jobState.text='';}
        const fallback=kind==='link'?'링크 본문을 읽지 못했어요. 지원 방법 칸을 확인하고, 공고 사진이나 글을 붙여넣어 주세요.':'사진에서 글자를 읽지 못했어요. 글자가 선명한 PNG·JPG·WebP 사진을 올리거나 공고 글을 붙여넣어 주세요.';
        say(fallback);
      }finally{if(id===jobState.run){jobState.busy=false;enabled();redraw();}}
    }
    read.onclick=()=>run('link');
    photo.onchange=()=>{if(photo.files?.[0])run('photo',photo.files[0]);};
    use.onclick=()=>{
      if(!jobState.text.trim()){say('공고 글을 먼저 붙여넣어 주세요.');return;}
      if(!window.CareJobReader){say('읽기 기능을 불러오지 못했어요. 안내 정보 칸에 직접 입력해 주세요.');return;}
      const count=apply(jobState.text,validUrl(jobState.url));
      say(count?count+'개 항목을 반영했어요. 원본과 대조하고 빠진 칸은 직접 입력하세요.':'자동으로 채울 항목이 없어요. 안내 정보 칸에 직접 입력하세요.');
      redraw();
    };
    enabled();
  }
  function renderControls(){
    left.replaceChildren();
    options(left,section==='visual'?'무엇을 만들까요?':'필요한 안내',def.modes,def.modes[anime.mode],(v)=>{anime.mode=def.modes.indexOf(v);});
    if(section==='visual'&&anime.mode!==0){
      options(left,'안내 내용',topics,anime.topic,(v)=>{anime.topic=v;},(f)=>{if(anime.topic!==topics.at(-1))return;const e=add(f,'input','cc-input');e.placeholder='안내 내용 직접 입력';e.setAttribute('aria-label','안내 내용 직접 입력');e.value=anime.topicCustom;e.addEventListener('input',()=>{anime.topicCustom=e.value;refresh();});voiceFor(f,e);});
    }
    if(section==='recruit'||(section==='visual'&&(anime.mode===0||anime.topic===topics[0]))){
      options(left,'과정 선택',categories,anime.category,(v)=>{anime.category=v;anime.sourceCourse='';},(f)=>{
        if(anime.category!==categories.at(-1))return;
        const e=add(f,'input','cc-input');e.placeholder='해당 자격 또는 경력 직접 입력';e.setAttribute('aria-label','기타 자격·경력 직접 입력');e.value=anime.categoryCustom;e.addEventListener('input',()=>{anime.categoryCustom=e.value;refresh();});voiceFor(f,e);
      });
    }
    if(section==='visual'){
      options(left,'누가 보게 될까요?',visualTargets,anime.audience,(v)=>{anime.audience=v;},(f)=>{
        if(anime.audience!=='기타 직접 입력')return;
        const e=add(f,'input','cc-input');e.placeholder='대상 직접 입력';e.setAttribute('aria-label','대상 직접 입력');e.value=anime.audienceCustom;e.addEventListener('input',()=>{anime.audienceCustom=e.value;refresh();});voiceFor(f,e);
      });
    }
    if(section==='alumni'&&anime.mode===2)jobSource(left);
    options(left,'말투',voices,anime.voice,(v)=>{anime.voice=v;});
    lineSheet(left,fieldsets[section](anime.mode,anime));
  }
  const srcDetails=add(wrapper,'details','cc-news-inline');add(srcDetails,'summary','','소식 붙여넣기·첨부');layout.before(srcDetails);
  window.CareNews?.mount(srcDetails,s=>{fillNews(s);renderControls();refresh();});
  renderControls();refresh();
}
window.CareComms={render};
})();

