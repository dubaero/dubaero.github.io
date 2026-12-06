/* Extra choices belong to the Masan practice copies, not the Yongin originals. */
(function(){
 const D=document, W=window, path=location.pathname;
 function btn(target,text,cls,attrs,fn){
  const b=D.createElement('button');b.type='button';b.textContent=text;if(cls)b.className=cls;
  for(const [k,v] of Object.entries(attrs||{}))b.setAttribute(k,v);
  if(fn)b.onclick=fn;target.append(b);return b;
 }
 function inputNext(group,label,apply){
  if(group.nextElementSibling?.dataset.masanField)return;
  const b=btn(group,'기타 · 직접 입력','sw-opt',{});
  const input=D.createElement('input');input.type='text';input.maxLength=100;input.dataset.masanField='1';input.setAttribute('aria-label',label+' 직접 입력');input.placeholder=label+' 직접 입력';input.hidden=true;
  input.style.cssText='margin:5px 0 8px;max-width:100%;padding:7px 9px;border:1px solid #96b7a1;border-radius:8px;font:inherit';
  b.onclick=()=>{input.hidden=!input.hidden;if(!input.hidden)input.focus();};
  input.addEventListener('input',()=>{const val=input.value.trim();if(val)apply(val);});group.after(input);
 }
 if(path.endsWith('/generate.html')&&typeof VIEWS!=='undefined'&&W.v2chips){
  // Masan classroom content, presented with the original Yongin qbar, chips, table and output components.
  const lessons=[
   {id:'card',title:'카드뉴스',role:'SNS 카드뉴스 기획·디자인 전문가',intro:'같은 행사 정보를 한 장 또는 여러 장의 카드로 바꿔요.',q:[
    ['어떤 목적으로 쓰시나요?',['모임 모집','행사 안내','활동 후기','가게 홍보','작품 소개','생활 정보']],
    ['누가 보게 될까요?',['동네 이웃','수강생','가족·친구','가게 손님','SNS 팔로워']],
    ['몇 장을 만들까요?',['표지 1장','3장 카드뉴스','4장 카드뉴스','5장 카드뉴스']],
    ['어떤 그림 느낌으로?',['따뜻한 실사','밝고 선명한 실사','수채화','귀여운 3D','깔끔한 인포그래픽']],
    ['마지막 장에 무엇을 넣을까요?',['참여 방법','문의처','기억할 한 문장','다음 소식']]],fields:['행사 제목','날짜·장소','꼭 넣을 내용','참여 방법'],task:'표지 제목, 장별 짧은 본문, 그림 지시를 만들어 줘. 날짜와 신청 방법은 입력한 값만 써.'},
   {id:'image',title:'이미지 만들기',role:'이미지 디자인 전문가',intro:'원하는 소재, 장소, 분위기를 골라 이미지 한 장을 만들어요.',q:[
    ['무엇을 그릴까요?',['나의 취미','반려동물','가게 홍보 사진','여행 사진','미래 직업 포스터','계절 인사']],
    ['어디를 배경으로 할까요?',['바닷가','우리 동네 카페','해외 여행지','꽃이 핀 정원','사진관','숲길']],
    ['어떤 분위기로 만들까요?',['따뜻한 실사','밝은 자연광','영화 포스터풍','잡지 화보풍','동화책 그림','아날로그 필름']],
    ['어떤 크기로 만들까요?',['정사각형 1:1','가로 16:9','세로 9:16','세로 4:5']]],fields:['주인공·사물','반드시 유지할 부분','넣을 문구'],task:'고른 조건에 맞는 이미지 한 장을 만들어 줘. 첨부 이미지에 수정할 부분이 지정됐다면 그 부분만 바꿔 줘.'},
   {id:'cheer',title:'응원엽서',role:'공감 글과 응원 엽서 디자이너',intro:'누구에게 어떤 마음을 전할지 고르고, 엽서 한 장을 완성해요.',q:[
    ['누구에게 보낼까요?',['나 자신','자녀','부모님','오랜 친구','함께 배우는 동기','직장 동료']],
    ['어떤 마음을 전할까요?',['새 출발 응원','지친 하루 위로','작은 성취 축하','도전하는 용기','고마움 전하기','잘해온 나 인정하기']],
    ['문구는 어떤 말투로 할까요?',['따뜻하고 담백하게','다정하게','유쾌하게','짧고 힘 있게','정중하게']],
    ['엽서 배경은 어떤 느낌인가요?',['햇살 비치는 꽃밭','잔잔한 바다','푸른 숲','따뜻한 실사','수채화 하늘','크림색 편지지']],
    ['어디에 쓸까요?',['카카오톡 이미지','인쇄용 가로 엽서','휴대폰 배경','정사각형 카드']]],fields:['꼭 전할 한 문장','받는 사람을 위한 기억이나 말'],task:'응원 문구 1개와 배경을 담은 엽서 한 장을 만들어 줘. 과하게 위로하거나 뻔한 교훈을 말하기보다 입력한 상황에 맞춰 써 줘.'},
   {id:'budget',title:'가계부',role:'생활 지출 정리 도우미',intro:'지출 항목과 정리 기간을 고르고, 합계를 검산할 수 있는 표를 만들어 봐요.',q:[
    ['언제 쓴 지출을 정리할까요?',['오늘','이번 주','이번 달','지난달','여행 기간']],
    ['어떤 지출을 나눌까요?',['식비·교통비·생활비','고정비·변동비','카드·현금','필수·선택 지출','가족·개인 지출']],
    ['무엇을 계산할까요?',['전체 합계','항목별 소계와 전체 합계','예산 대비 남은 금액','지난달과 비교','하루 평균']],
    ['어떤 파일에 옮길까요?',['엑셀에 붙여넣을 표','Google Sheets용 표','CSV 형식','한눈에 보는 요약 표']]],fields:['지출 기록: 날짜·항목·금액','예산이 있다면 금액','정리하고 싶은 기준'],task:'날짜, 지출 내용, 분류, 금액 열을 만들어 정리해 줘. 입력한 숫자만 합산하고 항목별 소계와 전체 합계가 일치하는지 검산해 줘. 데이터가 없으면 예시임을 표시한 빈 연습표를 제안해 줘.'},
   {id:'notice',title:'동네 행사 안내',role:'처음 보는 사람도 이해하는 행사 안내 작성자',intro:'일정·장소와 참여 방법을 빠뜨리지 않도록 정리해요.',q:[
    ['어떤 행사인가요?',['책 나눔','산책 모임','수업 모집','장터','동아리 모임']],
    ['누구에게 알릴까요?',['동네 이웃','처음 오는 사람','가족·친구','수강생','행사 관계자']],
    ['어디에 올릴까요?',['카카오톡 단체방','A4 안내문','블로그','문자','홈페이지']],
    ['어떤 톤이 좋을까요?',['친근하게','단정하게','유쾌하게','쉽고 짧게']]],fields:['행사명','일시·장소','준비물','참여 방법'],task:'제목, 핵심 안내, 신청 방법 순서로 처음 보는 사람이 바로 이해할 수 있게 작성해 줘.'},
   {id:'travel',title:'여행 계획',role:'동선을 짜는 여행 일정 전문가',intro:'여행 기간과 동행자에 맞춰 이동이 덜 꼬이는 계획을 만들어요.',q:[
    ['누구와 떠날까요?',['혼자','부부·연인','친구','아이와 가족','부모님']],
    ['며칠 일정인가요?',['당일','1박 2일','2박 3일','3박 이상']],
    ['무엇을 즐길까요?',['자연 산책','카페와 맛집','아이 체험','박물관·공연','쉬는 여행']],
    ['이동은 어떻게 하나요?',['자가용','대중교통','도보 중심','아직 미정']]],fields:['여행지','출발지·예산','꼭 가고 싶은 곳'],task:'시간과 이동 수단, 쉬는 시간을 포함한 일정표를 만들어 줘. 운영 시간이나 요금은 확인되지 않았으면 표시해 줘.'},
   {id:'social',title:'SNS 글',role:'온라인 홍보 콘텐츠 편집자',intro:'같은 소재도 올리는 채널과 독자에 맞춰 다른 글로 만들어요.',q:[
    ['어디에 올릴까요?',['네이버 블로그','인스타그램','홈페이지','카카오톡 채널','동네 커뮤니티']],
    ['어떤 소재인가요?',['행사 후기','가게 소개','나의 취미','교육 모집','생활 팁']],
    ['독자에게 무엇을 남길까요?',['일정과 참여 방법','유용한 팁','추억과 공감','짧은 질문 하나','작품 소개']],
    ['어떤 말투로 할까요?',['친근하게','전문적이되 쉽게','감성적으로','짧고 힘 있게']]],fields:['첫 문장 소재','사실과 경험','사진 또는 링크 설명'],task:'채널에 알맞은 제목과 본문, 필요한 경우 해시태그를 써 줘. 경험이나 반응은 지어내지 마.'},
   {id:'intro',title:'자기소개',role:'취업 준비 글쓰기 코치',intro:'실제로 해 본 경험에서 강점을 골라 나다운 소개를 써요.',q:[
    ['어디에 쓸까요?',['30초 면접','입사지원서','첫 출근 인사','교육 과정 소개','프로필']],
    ['어떤 강점을 보여줄까요?',['정리와 기록','고객 응대','협업','꾸준함','배우는 속도','문제 해결']],
    ['길이는 얼마나 할까요?',['한 문장','30초 분량','한 문단','세 문단 초안']],
    ['어떤 말투인가요?',['자연스럽고 담백하게','정중하고 자신 있게','따뜻하게','간결하게']]],fields:['지원 분야','실제로 해 본 일','눈에 보이는 결과'],task:'입력한 경험을 근거로 자기소개를 만들어 줘. 없는 경력, 수치, 자격증은 지어내지 마.'},
   {id:'slides',title:'발표 자료',role:'초보자도 따라오는 발표 장표 기획자',intro:'사진과 핵심 문장으로 발표의 순서를 만들어 봐요.',q:[
    ['어떤 발표인가요?',['수업 과제','활동 후기','가게 소개','배운 기능 설명','나의 경험 이야기']],
    ['청중은 누구인가요?',['수강생','동료','지역 주민','초보자','기관 담당자']],
    ['몇 장으로 만들까요?',['3장','5장','7장','10장']],
    ['어떤 흐름인가요?',['질문 → 사례 → 요약','문제 → 해결 → 결과','원본 → 과정 → 완성','시작 → 활동 → 느낀 점']]],fields:['발표 제목','꼭 전달할 세 가지','사용할 사진 설명'],task:'장별 제목, 화면에 놓을 자료, 짧은 설명 멘트를 만든 뒤 표로 정리해 줘.'},
   {id:'promo',title:'홍보 이미지',role:'동네 가게와 소규모 행사의 홍보 콘텐츠 디자이너',intro:'우리 가게 소식이나 행사 메모로 홍보 이미지 한 가지를 만들어요.',q:[
    ['무엇을 만들까요?',['우리 가게 홍보 이미지','인포그래픽','포스터','4컷 웹툰','이모티콘']],
    ['누가 보게 될까요?',['동네 손님','첫 방문 손님','행사 참가자','온라인 구독자']],
    ['어디에 쓸까요?',['인스타 피드 4:5','카카오톡 1:1','A4 인쇄','홈페이지 배너 16:9']],
    ['어떤 느낌인가요?',['따뜻한 실사','선명한 정보 중심','깔끔한 일러스트','귀여운 캐릭터']]],fields:['가게·행사 이름','확인된 소식과 핵심 문구','일시·장소·신청 또는 문의','첨부한 사진 설명'],task:'홍보 이미지는 제목과 대표 장면, 포스터는 큰 제목과 참여 정보, 인포그래픽은 확인된 숫자나 단계, 웹툰은 장면과 대사 4컷, 이모티콘은 같은 캐릭터의 표정·동작을 중심으로 선택한 결과물만 만들어 줘. 장소·가격·날짜·연락처를 지어내지 말고, 한글이 깨지면 무문자 이미지와 삽입 문구를 따로 줘.'}
  ];
  const own={id:'own',title:'내가 정한 결과물',role:'사용자 맞춤 결과물 기획자',intro:'위 목록에 없는 결과물도 직접 정할 수 있어요.',q:[
   ['어떤 일에 쓸까요?',['일상생활','배움과 연습','취업 준비','가족·친구','업무','창작']],
   ['누가 보게 될까요?',['나 자신','가족·친구','수강생','동료','누구나']],
   ['어떤 형식으로 받을까요?',['표','짧은 글','체크리스트','이미지','장면별 구성','파일용 서식']]],fields:['넣을 재료','중요한 조건'],task:'내가 지정한 결과물 하나를 만들고, 요구된 형식에 맞춰 제시해 줘.'};
  const css=D.createElement('style');
  css.textContent='html.masan-v18 #app>.view{display:grid!important;grid-template-columns:minmax(0,40%) minmax(0,1fr)!important;gap:8px!important;height:auto!important;align-items:start!important} html.masan-v18 .view>.pane{min-width:0!important} html.masan-v18 .view #R .out{overflow-wrap:anywhere} html.masan-v18 .qrow{margin-bottom:6px} .m18-kinds .chips button:not(.mfx-cchip):nth-child(4n+1){background:#fff4d8}.m18-kinds .chips button:not(.mfx-cchip):nth-child(4n+2){background:#e9f4ef}.m18-kinds .chips button:not(.mfx-cchip):nth-child(4n+3){background:#f8e9ed}.m18-kinds .chips button:not(.mfx-cchip):nth-child(4n+4){background:#eaeefa}.m18-kinds .chips .chip.on{border-color:#3e7963!important;box-shadow:inset 0 0 0 1px #3e7963!important;font-weight:800}.m18-topic-help{margin:3px 0 9px;padding:7px 8px;background:#f5f7f2;border-radius:8px;font-size:13px}.m18-copy-tip{margin:0 0 4px;padding:4px 10px;color:#455f52;font-size:12px} @media(max-width:620px){html.masan-v18 #app>.view{grid-template-columns:minmax(0,47%) minmax(0,1fr)!important;gap:4px!important} html.masan-v18 .view .pane .bd,html.masan-v18 .view .pane .out,html.masan-v18 .view .bar{padding:5px!important} html.masan-v18 .view .chips button,html.masan-v18 .view .bar .btn{font-size:11px!important;min-height:31px!important;padding:3px 5px!important} html.masan-v18 .view .qb b,html.masan-v18 .view .out,html.masan-v18 .view .bar .t{font-size:12px!important} html.masan-v18 .view .qb{padding:4px!important} html.masan-v18 .view .pane textarea,html.masan-v18 .view .pane input{min-width:0;font-size:12px!important} .m18-topic-help{font-size:11px;padding:4px}}';
  D.head.append(css);D.documentElement.classList.add('masan-v18');
  const stateId='m18kind';
  const samples={card:['토요일 책 나눔','12월 12일 · 동네 책방','책 한 권을 가져오세요','모임 채팅방에서 신청'],image:['동네 산책 중인 사람과 반려견','반려견의 털색',''],cheer:['네 속도로 가도 괜찮아.','새 일을 앞두고 연습해 온 친구'],budget:['12/7 장보기 24000원; 12/7 버스 1500원; 12/8 카페 4500원','50000원','식비와 교통비 구분'],notice:['책 교환 모임','12월 12일 · 동네 책방','책 한 권','현장 접수'],travel:['부산','창원 출발 · 1인 10만원','바다가 보이는 산책길'],social:['책 나눔 모임 후기','서로 책을 한 권씩 소개함','책과 커피 사진'],intro:['교육 과정 운영 지원','동네 독서 모임 접수와 일정 변경 안내','명단을 정리해 참석자에게 일정을 알림'],slides:['사진으로 만드는 엽서','사진 선택 · 한 줄 문구 · 저장','원본 사진과 완성 엽서'],promo:['동네 책방','책 교환 안내','12월 12일 오후 2시','책 진열대 사진'],own:['동네 모임 안내 메모','처음 보는 사람도 이해하게']};
  const nativeDemo=W.v2demo;
  W.v2demo=function(id){
   if(!String(id).startsWith('m18'))return nativeDemo.apply(this,arguments);
   const ta=D.getElementById('v2ta');if(!ta)return;
   ta.value=(samples[id.slice(3)]||[]).join('\n');ta.dispatchEvent(new Event('input',{bubbles:true}));
  };
  const nativeReset=v2reset;
  v2reset=function(){if(VIEW==='gen'){Object.keys(S).filter(k=>k.startsWith('m18')).forEach(k=>delete S[k]);reportDraft();}return nativeReset.apply(this,arguments);};
  D.addEventListener('click',e=>{
   if(!e.target.closest('.view>.pane .hd button.back')||W.parent===W)return;
   if(typeof W.parent.goRound==='function'){e.stopImmediatePropagation();W.parent.goRound(0);}
  },true);
  const originalOpen=openAI;
  openAI=function(app,txt){if(VIEW==='gen'&&(app==='gpt'||app==='claude'))copyTxt(txt);return originalOpen(app,txt);};
  const reportDraft=()=>{if(typeof appInlineDrafts==='undefined')return;for(const k of appInlineDrafts.keys())if(k.startsWith('gen:'))appInlineDrafts.delete(k);};
  W.masanPickKind=(k,i)=>{reportDraft();S[k+'O']=0;S[k+'X']='';setS(k,i);};
  W.masanPickAnswer=(k,i)=>{reportDraft();S[k+'O']=0;S[k+'X']='';setS(k,i);};
  D.addEventListener('input',e=>{if(e.target.closest('.m18-l input,.m18-l textarea'))reportDraft();},true);
  function format(qid,opts){
   const ownVal=S[qid+'O']&&String(S[qid+'X']||'').trim();
   return ownVal||opts[S[qid]??0]||opts[0];
  }
  function qKey(p,i){return 'm18'+p.id+'q'+i;}
  function fKey(p,i){return 'm18'+p.id+'f'+i;}
  VIEWS.gen=()=>{
   const p=S[stateId+'O']?own:(lessons[S[stateId]??0]||lessons[0]);let n=0;
   const q=(label,html,cls='')=>'<div class="qrow '+cls+'">'+qbar(++n,label,false)+html+'</div>';
   const choice=q('무엇을 만들까요?',v2chips(stateId,lessons.map(z=>z.title),{set:'masanPickKind',label:'만들 결과물'}),'m18-kinds');
   const left=choice+'<div class="m18-topic-help">'+esc(p.intro)+'</div>'+p.q.map(([label,opts],i)=>q(label,v2chips(qKey(p,i),opts,{set:'masanPickAnswer',label}))).join('')+v2table('m18'+p.id,p.fields.map((label,i)=>[label,fKey(p,i)]),{title:'내가 아는 정보',sub:'모르는 정보는 비워 두세요.'});
   return view('맞춤형 프롬프트 생성','<div class="m18-l">'+left+'</div>',()=>{
    const subject=p===own?String(S[stateId+'X']||'').trim()||own.title:p.title;
    const params=p.q.map(([label,opts],i)=>'- '+label.replace(/\?$/,'')+': '+M(format(qKey(p,i),opts)));
    const info=p.fields.map((label,i)=>'- '+label+': '+F(fKey(p,i),label));
    const txt=['너는 '+M(p.role)+'야.','[목표] '+M(subject)+'을(를) 만들어 줘.','[내가 고른 조건]',...params,'[내가 아는 정보]',...info,'[진행] '+p.task,'[확인] 제공하지 않은 사실·날짜·금액은 지어내지 말고 [확인 필요]로 표시해 줘. 개인정보는 노출하지 마.'].join('\n');
    return outBox(p.title+' 프롬프트',txt)+'<p class="m18-copy-tip">AI 버튼을 누르면 현재 요청문을 복사해 열어요. 입력창에 아직 안 들어갔으면 붙여넣으세요.</p>';
   });
  };
  render();
 }
 function enhanceDesign(){
  D.querySelectorAll('.jx-chips').forEach(g=>{
   const x=g.querySelector('input[data-px]');if(!x||g.dataset.masanExtras)return;g.dataset.masanExtras='yes';
   x.setAttribute('aria-label','기타 · 직접 입력');
   const heading=g.previousElementSibling?.textContent||'';
   const pool=/말투|느낌|분위기|화풍/.test(heading)?['담백하고 친근하게','간결하고 밝게','차분하고 정중하게']: /누구|대상|읽는|인원/.test(heading)?['처음 참여하는 사람','온라인 독자','나 자신']: /장소|어디|배경/.test(heading)?['동네 공원','우리 집','마을 도서관']:[];
   const ex=btn(g,'기타 · 직접 입력','',{},()=>x.focus());g.insertBefore(ex,x);
   for(const item of pool){if([...g.querySelectorAll('button')].some(b=>b.textContent===item))continue;
    const b=btn(g,item,'',{},()=>{x.value=item;x.dispatchEvent(new Event('input',{bubbles:true}));});g.insertBefore(b,ex);
   }
  });
 }
 if(path.endsWith('/design.html')&&location.hash==='#prompt'){
  enhanceDesign();new MutationObserver(enhanceDesign).observe(D.getElementById('v-prompt'),{childList:true,subtree:true});
 }
 if(path.endsWith('/life.html')&&location.hash==='#song'&&W.SONG_STYLE&&W.SONG_VOICE){
  const data={who:['오래 가르쳐 준 선생님','새 출발을 앞둔 동료','멀리 지내는 부모님'],
   style:['잔잔한 로파이','피아노 소품','보사노바','서정적인 영화음악'],
   voice:['중저음 허밍','따뜻한 2인 화음','나지막한 낭독과 노래']};
  for(const [id,arr] of Object.entries(data)){
   const g=D.getElementById('sw-grid-'+id);if(!g)continue;
   const map=id==='style'?W.SONG_STYLE:id==='voice'?W.SONG_VOICE:null;
   for(const val of arr){if(map)map[val]=val;btn(g,val,'sw-opt',{'data-val':val});}
   if(map)inputNext(g,id==='style'?'노래 스타일':'보컬',v=>{
    map[v]=v;
    const proxy=btn(g,'','sw-opt',{'data-val':v});
    proxy.hidden=true;proxy.click();proxy.remove();
   });
  }
 }
})();
