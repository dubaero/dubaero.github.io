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
  const groups=[
   ['mt','무엇을 만들까요?',['프로그램 아이디어','프로그램 제안서','홍보 이미지','카드뉴스','포스터','모집 안내','인포그래픽','이모티콘','소식지','안내지','짧은 영상','블로그·SNS 글','응원 엽서','동화책','작품 소개','비교표']],
   ['mp','어떤 상황인가요?',['동네 행사 안내','소모임','수업 과제','나를 소개하기','가족·친구에게','가게·활동 홍보','취업 준비','여행 준비','기념일','작품 발표']],
   ['mr','누가 보나요?',['동네 이웃','가족·친구','수강생','처음 오는 사람','동료','누구나','나 자신','면접 담당자','가게 손님','온라인 구독자']],
   ['ml','어떤 느낌으로?',['따뜻한 수채화','귀여운 3D 캐릭터','깔끔하고 읽기 쉽게','동화책 그림','밝은 실사풍','감성 콜라주','영화 포스터풍','따뜻한 필름 사진','차분한 일러스트','명료하고 전문적으로']],
   ['ms','어떤 크기로?',['정사각형 1:1','세로 A4','가로 16:9','세로 9:16','세로 4:5','가로 4:3','A5 엽서','텍스트로만']]
  ];
  VIEWS.gen=()=>{
   const selected=groups.map(([key,,opts])=>(S[key+'O']&&String(S[key+'X']||'').trim())||opts[S[key]??0]||opts[0]);
   const [what,why,who,feel,size]=selected;let n=0;
   const controls=groups.map(([key,label,opts])=>'<div class="qrow">'+qbar(++n,label,false)+v2chips(key,opts,{label})+'</div>').join('')+v2table('mt',[['제목','name'],['날짜·시간','date'],['장소','place'],['넣을 내용','act']],{title:'내가 아는 정보',sub:'모르는 정보는 비워 두세요.'});
   return view('맞춤형 프롬프트 생성기',controls,()=>{
    const a=groups.map(([key,,opts])=>(S[key+'O']&&String(S[key+'X']||'').trim())||opts[S[key]??0]||opts[0]);
    return outBox(a[0]+' 프롬프트',a[1]+'에 사용할 '+a[0]+'을(를) 만들어 줘.\n읽는 사람: '+a[2]+' / 느낌: '+a[3]+' / 크기: '+a[4]+'\n제목: '+F('name')+' / 날짜·시간: '+F('date')+' / 장소: '+F('place')+'\n꼭 넣을 내용: '+F('act')+'\n내가 제공하지 않은 사실은 [확인 필요]로 표시해 줘. 글자는 읽기 쉽게 배치해 줘.');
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
