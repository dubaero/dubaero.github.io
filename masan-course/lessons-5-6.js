(()=>{
const F=(n,items)=>({n,items:items.split('|')});
const topic={
5:[
['입사지원서 완성','기존 마산새일 앱에서 지원서를 완성하고 내 기기에 내려받아요.',[F('희망 직무','사무행정|돌봄|고객 응대|교육 운영|매장 운영'),F('서식','기관 지정 서식|기본 입사지원서|블라인드 서식'),F('내 경험','행사 접수와 일정 정리|고객 문의 안내|수업 자료 제작')],'공고의 핵심 요건 2개와 내가 쓴 경험에서 근거가 되는 부분을 연결해 줘. 지정 서식의 순서를 지키고 지원동기와 강점을 각각 한 문단으로 써 줘. 사실·예시·확인 필요를 구분하고 학력·경력·수치는 꾸며내지 마.','지원서 파일 1개를 내려받아 다시 열고 누락된 항목을 확인','경험 → 역할과 행동 → 지원 직무에서 어떻게 쓸지 연결','work','/masan/'],
['채용공고 핵심 찾기','긴 공고에서 지원에 필요한 기준만 뽑아요.',[F('직무','일반사무|교육 운영|상담|돌봄'),F('먼저 볼 항목','필수 자격|근무 시간|지원 마감|제출 서류'),F('공고 내용','교육용 공고 예시|직접 입력')],'공고에서 필수와 우대를 나눠 표로 정리해 줘. 마감과 제출 서류는 원문 표현을 함께 보여 줘. 공고에 없는 내용은 확인 필요로 남겨 줘.','원문과 비교해 필수 요건·마감·서류 확인','필수: 문서 작성 / 우대: 행사 운영 경험 / 마감: 공고 확인'],
['내 경험 한 문단','평범한 경험을 실제 행동이 보이는 강점 문장으로 바꿔요.',[F('경험','가족 일정 조율|교육 자료 정리|자원봉사|고객 응대'),F('드러낼 강점','정리력|책임감|의사소통|문제 해결'),F('문장 길이','2문장|3문장|5문장')],'상황, 맡은 역할, 실제로 한 행동, 배운 점 순으로 써 줘. 성과 숫자는 입력한 경우에만 쓰고 모르는 부분은 한 가지 질문으로 확인해 줘.','내가 실제로 한 행동이 들어 있는 문단 1개','신청 명단을 정리하고 빠진 연락처를 확인해 안내 누락을 줄였습니다.'],
['지원동기 쓰기','공고와 내 경험을 연결한 자기소개서 초안을 써요.',[F('직무','일반사무|고객 응대|상담|교육 운영'),F('연결할 경험','수강생 안내|회의 자료 준비|문서 검토'),F('말투','차분한 공문체|따뜻하고 명료하게|군더더기 없이')],'왜 이 일에 관심이 있는지 한 문장, 관련 경험 두 문장, 입사 후 기여 한 문장으로 써 줘. 공고에 없는 회사 특징과 확인하지 않은 성과는 쓰지 마.','내 경험이 근거인 지원동기 1문단','공고의 ‘수강생 관리’와 내가 맡았던 교육 신청 안내를 연결'],
['증명사진 준비','지원 공고에서 요구하는 사진 규격과 촬영 준비를 점검해요.',[F('공고 사진 기준','사진 필수|사진 선택|블라인드 또는 미첨부'),F('촬영 상황','밝은 창가|흰색 벽 앞|사진관'),F('확인 우선순위','배경·조명|파일 크기·비율|표정·옷차림')],'공고에서 제공한 조건만 기준으로 원본 촬영 체크리스트를 써 줘. 지정 규격이 없으면 확인 필요로 표시해 줘. 블라인드나 사진 미첨부 공고에는 사진을 넣지 마. 얼굴이나 체형을 보정하도록 권하지 마.','사진이 필요한 공고인지 확인하고 필요한 경우 원본 규격 점검','밝은 배경·정면·얼굴 무보정 / 사진 첨부는 공고에 따름','work'],
['면접 30초 연습','답변 한 번, 꼬리질문 한 번으로 면접을 연습해요.',[F('면접 주제','자기소개|경력 공백|갈등 해결|직무 전환'),F('연습 난이도','첫 면접|기본 꼬리질문|구체적인 경험 확인'),F('기억할 경험','동료와 일정 조율|이용 문의 응대|문서 작성')],'면접 질문 한 개를 하고 내 답을 기다려 줘. 답을 받으면 구체적인 경험을 묻는 꼬리질문 한 개를 해 줘. 끝에 30초 답변 예시와 보완할 점 1개만 제안해 줘.','30초 답변과 꼬리질문 답을 한 번 말해 보기','“협업 경험을 말씀해 주세요.” → “본인이 맡은 역할은 무엇이었나요?”'],
['구직활동 기록표','지원한 곳과 다음 할 일을 표로 남겨요.',[F('기록할 일','공고 탐색|지원 완료|상담 참여|면접 준비'),F('날짜 범위','이번 주|이번 달|직접 입력'),F('저장 형식','엑셀용 표|출력용 표|개인 체크리스트')],'날짜, 기관/직무, 활동 내용, 진행 상태, 다음 행동으로 표를 만들어 줘. 하지 않은 활동이나 증빙은 만들어 내지 마. 공식 제출용이면 기관 지정 서식을 우선해 줘.','실제 활동만 들어 있는 기록표 1개','공고 확인 / 아직 지원 전 / 다음 행동: 마감일 확인'],
['지원 서류 점검','지원서와 공고를 대조해 빠진 항목을 찾아요.',[F('확인 서류','입사지원서|자기소개서|경력증명서|자격증 사본'),F('특히 확인할 것','파일명|서명과 날짜|블라인드 기준|형식과 용량'),F('진행 방식','교육용 가상 자료|개인 기기에서만 확인')],'서류를 공고와 비교해 충족, 누락, 확인 필요로 나눠 줘. 서명과 개인정보를 대신 만들거나 보내지 마. 실제 제출 전 본인이 해야 하는 확인을 마지막에 한 줄로 써 줘.','서류 목록과 공고가 맞는지 표시하고 파일 다시 열기','지원서 있음 / 서명 확인 필요 / 파일명 규칙 다시 보기'],
['내 강점 카드','지원서에 쓸 수 있는 나의 강점을 작은 카드로 정리해요.',[F('내 강점','꼼꼼함|따뜻한 소통|빠른 배움|꾸준함'),F('근거 경험','행사 준비|수강생 안내|자원봉사|문서 정리'),F('형식','강점 카드 3장|한 장 표|면접 메모')],'내가 말한 경험만 사용해 강점 하나, 근거가 되는 행동 하나, 지원 직무에서의 쓰임 하나를 카드 문장으로 써 줘. 비슷한 표현은 줄여 줘.','강점과 근거가 짝을 이루는 카드 한 장 이상','꼼꼼함 / 참석자 명단을 다시 대조 / 접수 누락 예방','card'],
['지원 전 최종 저장','내가 만든 문서를 이름 붙여 저장하고 다시 열어요.',[F('파일 종류','입사지원서|자기소개서|두 문서 모두'),F('확인 순서','다운로드·다시 열기|파일명·저장 위치|누락·오타 최종 점검'),F('공유 범위','내 기기에만 저장|인쇄 전 확인')],'개인 제출 준비 체크리스트를 다섯 줄로 써 줘. 파일명, 기관 지정 형식, 누락과 서명, 다시 열어서 확인, 제출 전 확인 순서로 작성해 줘. 발송·제출은 하지 마.','개인 기기에서 지원서 파일을 열어 내용과 저장 위치 확인','다운로드 → 이름 변경 → 열기 → 내용 확인 → 제출 여부 본인 결정']
],
6:[
['움직이는 이모티콘','같은 캐릭터의 3컷을 이어 짧은 움짤을 만들어요.',[F('인사나 감정','수고했어요|최고예요|사랑해요|다시 시작!|크리스마스 인사'),F('화풍','통통한 3D|따뜻한 수채화|깔끔한 스티커|실사풍 캐릭터'),F('움직임','손 흔들기|하트가 커지기|눈 깜빡이기|폴짝 뛰기')],'같은 얼굴·옷·배경·카메라 구도를 유지한 정사각형 3컷을 설계해 줘. 준비→움직임→원위치로 나누고 한 컷에 한 동작만 써 줘. 글자 없는 컷 지시를 각각 주고 자막 한 줄은 따로 줘. 컷을 확보한 뒤 GIF 편집에서 반복 재생으로 연결해.','3컷을 잇고 실제 GIF 또는 반복 영상으로 저장해 다시 재생','손을 들기 → 손 흔들기 → 원래 자세','santa'],
['사진 세 장 영상','사진 3장으로 15초 영상 한 편을 만들어요.',[F('영상 주제','우리의 수업|나의 취미|가족에게 전할 인사|나의 반려동물'),F('분위기','밝고 경쾌하게|따뜻하고 잔잔하게|유쾌한 예고편'),F('마지막 문구','오늘도 한 걸음|함께해서 즐거웠어요|나를 응원합니다')],'사진 3장을 5초씩 배치한 세로 9:16 영상 대본을 표로 만들고 컷마다 자막 한 줄과 움직임 한 가지를 써 줘. 사진 중심이 잘리지 않도록 하고 마지막 문구는 마지막 컷에만 넣어 줘. 생성 기능이 없으면 사진·자막만 이어 편집해.','15초 MP4를 내려받아 소리·자막·화면 잘림을 확인','첫 컷 시작 → 둘째 컷 만들던 순간 → 마지막 컷 완성 작품','album','https://www.canva.com/'],
['미래의 나 영화 포스터','10년 후 해보고 싶은 일을 한 장의 영화 포스터로 만들어요.',[F('미래의 장면','나만의 가게|강의하는 나|여행 작가|반려동물과 여행|새로운 직장'),F('화면 스타일','영화 포스터|직업 잡지 표지|자연광 화보'),F('제목 분위기','유쾌하게|다정하게|자신감 있게')],'내 사진이 첨부됐다면 사람의 특징을 그대로 두고 선택한 미래 장면을 세로 포스터로 구성해 줘. 이미지에는 글자를 그리지 말고, 제목 후보 3개와 이번 달에 할 실제 행동 한 줄을 이미지 밖에 따로 써 줘.','미래 모습 한 장과 실행 문장 한 줄 저장','“처음이라 더 재미있다” / 이번 달 하고 싶은 일 한 가지 예약','work'],
['나에게 응원엽서','나에게 해주고 싶은 말을 배경 이미지에 얹어요.',[F('지금의 마음','새 출발|수고한 나|작은 용기가 필요한 날|한 가지를 해낸 날'),F('배경','창가의 빛|바닷가|꽃길|노을|숲길'),F('문구 말투','다정하게|친구처럼|담백하게')],'위로 한 문장과 앞으로의 행동을 응원하는 한 문장을 써 줘. 가로 실사풍 배경 지시도 따로 써 줘. 오른쪽은 문구를 얹기 쉽게 비우고 배경에 글자는 넣지 마.','읽기 쉬운 문구와 배경을 한 장으로 저장','“처음부터 다 잘할 필요는 없어. 오늘 한 걸음이면 충분해.”','card'],
['우리 반 수료 카드','수강생 누구나 쓸 수 있는 가상 수료 기념 카드를 만들어요.',[F('카드 콘셉트','수료 축하|한 걸음의 기록|함께 만든 내일'),F('색감','연한 민트|연보라|햇살 옐로|살구색'),F('문구','나도 할 수 있어|오늘의 내가 자랑스럽다|우리의 다음 페이지')],'글자 없는 기념 카드 배경을 설명하고 위쪽 한 줄 제목과 아래쪽 응원 문구를 따로 줘. 실제 인증서처럼 보이게 하지 말고, 실명·기관 도장·수료번호를 넣지 마.','수업 기념용 카드 1장 저장','따뜻한 단체 분위기 + “오늘의 내가 자랑스럽다”','card'],
['내 취미 4컷','새로 해보고 싶은 일을 만화나 실사풍 4컷으로 풀어요.',[F('내 취미','등산|그림|요리|테니스|여행'),F('구성','도전과 성공|실수와 반전|평범한 하루의 행복'),F('화풍','실사풍|동화풍|깔끔한 웹툰풍')],'도입, 작은 장애물, 해결, 마무리 네 컷을 정리해 줘. 인물은 컷마다 같은 사람이고 장면만 바뀌게 해. 컷별 이미지 요청문과 읽기 쉬운 한 줄 대사를 따로 줘.','4컷에 인물과 이야기가 이어지는지 확인','등산화 끈 풀림 → 초보의 당황 → 끈 묶고 다시 출발 → 정상 웃음','hike'],
['옷과 배경 바꾸기','원본 사진과 달라진 부분을 나란히 확인해요.',[F('바꿀 부분','옷만|가방만|배경만|헤어스타일만'),F('원하는 느낌','벚꽃길 산책|바닷가 여행|따뜻한 책방|깔끔한 출근'),F('구도','원본 유지|상반신|자연광 전신')],'첨부 사진을 기준으로 선택한 한 부분만 바꿔 줘. 다른 곳의 얼굴·체형·옷 또는 배경은 바꾸지 마. 원본과 비교할 점을 두 번 확인할 수 있게 짧게 알려 줘.','변경 전후를 열고 선택한 부분만 달라졌는지 확인','원래 실내 사진 → 인물과 옷 그대로, 배경만 바닷가','hair'],
['수업 엔딩 음악','마지막 작품 상영에 붙일 짧은 음악을 만들어요.',[F('대상','함께 배운 수강생|가족|미래의 나'),F('분위기','따뜻한 피아노|발랄한 어쿠스틱|느린 기타'),F('형식','가사 없는 배경음|두 줄 후렴|15초 인트로')],'끝인사를 담는 짧은 음악 요청문을 써 줘. 가사가 필요하면 두 줄만 만들고, 악기·속도·길이·분위기를 따로 정리해 줘. 특정 가수나 곡을 따라 하지 마. 음악 생성 메뉴가 없으면 수업용 허용 음원 또는 무음으로 마무리해.','배경음 또는 가사 1개를 고르고 영상 자막을 가리지 않는지 확인','잔잔한 기타 15초 / 마지막 두 박자 자연스럽게 작아지기','album'],
['움직이는 안부카드','가족이나 친구에게 보여줄 짧은 이미지 인사를 만들어요.',[F('보낼 상황','생일 축하|멀리 있는 가족 안부|크리스마스|새해 인사'),F('장면','꽃잎이 날림|작은 하트가 뜸|조명 반짝임|눈송이'),F('문구','건강하게 잘 지내요|생일 축하해요|오늘도 좋은 하루')],'가로 카드 한 장과 3초 반복 움직임 지시를 따로 써 줘. 인물과 글자는 움직이지 않게 하고 배경 한 부분만 움직이게 해. 이미지 생성이 안 되면 같은 카드의 배경 효과만 달리한 두 컷으로 반복해.','카드나 짧은 반복 파일을 열어 문구가 읽히는지 확인','흰 눈송이만 천천히 움직이고 인사말은 고정','card'],
['작품 한 줄 소개','완성한 작품을 보고 한 줄로 소개하며 마무리해요.',[F('소개할 작품','움직이는 이모티콘|15초 영상|미래 포스터|응원엽서'),F('나눌 내용','처음 만든 결과|다시 쓰고 싶은 기능|가장 재미있던 순간'),F('공유 방식','별칭으로 수업에서만 소개|개인 저장만 하기')],'내가 만든 작품을 소개하는 한 문장과, 다음에 응용해 볼 방법 한 문장을 써 줘. 공개 허락 없는 사진과 실명·지원서·증명사진은 공유하지 마.','작품을 다시 열고 소개 한 줄 또는 개인 기록을 남기기','“첫 움짤이에요. 다음엔 반려동물 인사 카드에 써 볼래요.”']
]};
const map=new Map();
for(const n of [5,6]){
 const r=ROUNDS[n-1]; HOME_CODES[n]=[];
 r.blocks=topic[n].map((item,i)=>{
  const [title,meaning,groups,task,check,example,scene,url]=item;
  const code=n+'UX'+i;
  const fields=groups.map(g=>({n:g.n,initial:g.items[0],ex:''}));
  const prompt='[할 일]\n'+task+'\n\n[내가 고른 조건]\n'+groups.map(g=>g.n+': {'+g.n+'}').join('\n')+'\n\n[직접 더할 내용]\n{추가조건}\n\n[완성 기준]\n'+check+'\n\n확정되지 않은 사실·수치는 임의로 채우지 말고 [확인 필요]로 표시해 줘.';
  groups.push(F('추가조건','추가 조건 없음'));fields.push({n:'추가조건',initial:'추가 조건 없음',ex:''});
  const steps=n===5&&i===0?['왼쪽에서 직무·서식을 고르고 오른쪽 문장을 참고합니다.','기존 마산새일 앱의 입사지원서 메뉴에서 내 경험을 확인하며 채웁니다.','기존 앱에서 필요한 파일로 저장하고 다시 열어봅니다. 제출은 하지 않습니다.']:['왼쪽에서 선택하거나 직접 입력합니다.','오른쪽 예시를 보고 프롬프트를 복사해 AI에 붙여넣습니다.','완성 기준과 대조해 파일 또는 기록을 남깁니다.'];
  map.set(code,{groups,meaning,example,scene,url});
  return {code,title,feat:meaning,fields,prompt,steps,check,out:check,tip:''};
 });
}
const prev=render;
render=function(){
 prev();
 if(view.tab!=='home'||view.r<4)return;
 const B=ROUNDS[view.r]?.blocks[view.b],d=document.querySelector('#lesson-panel .det'),m=map.get(B?.code);
 if(!m||!d)return;
 const side=d.querySelector('.studio-choice'),out=d.querySelector('.studio-prompt'), prompt=d.querySelector('#prompt');
 if(!side||!out||!prompt)return;
 d.querySelector('.learn-top-actions')?.remove();
 const e=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 const colors=['intro','style','verify','emoji'];
 for(let i=0;i<m.groups.length;i++){
  const g=m.groups[i],id='f-'+g.n.replace(/\s/g,''),inp=document.getElementById(id),label=d.querySelector('label[for="'+id+'"]'),old=inp?.previousElementSibling;
  if(!inp||!label)continue;
  if(old?.classList.contains('lab-picks'))old.remove();
  const box=e('section','cfg-group cfg-'+colors[i%colors.length]), row=e('div','lab-picks');
  const bs=g.items.map(val=>{
   const b=e('button','studio-chip',val);b.type='button';b.onclick=()=>{inp.value=val;inp.dispatchEvent(new Event('input',{bubbles:true}));};row.append(b);return [b,val];
  });
  const custom=e('button','studio-chip','기타 · 직접 입력');custom.type='button';custom.onclick=()=>{inp.focus();inp.select();};row.append(custom);
  const paint=()=>bs.forEach(([b,val])=>b.setAttribute('aria-pressed',String(inp.value===val)));
  inp.addEventListener('input',paint);paint();
  if(g.n==='추가조건')label.textContent='추가 조건 (선택)';
  box.append(label,row,inp);side.append(box);
 }
 const clearOld=out.querySelector('.learn-preview');if(clearOld)clearOld.remove();
 const sample=e('div','usecard'), parts=e('p','',m.example);sample.append(e('b','','결과 예시'),parts);
 if(m.scene&&window.masanRealScene)sample.append(window.masanRealScene(m.scene,true));
 const head=e('p','muted',m.meaning);d.querySelector('h2')?.after(head);
 out.prepend(sample);
 const action=d.querySelector('.prompt-actions');
 if(m.url){const a=e('a','btn gold',view.r===4?'기존 마산새일 입사지원서 앱 열기':'Canva에서 편집하기');a.href=m.url;a.target='_blank';a.rel='noopener';sample.append(a);}
 if(view.r===4&&B.code==='5UX0'){
  let box=e('section','usecard'),t=e('pre','prompt'),h=e('b','','계속 사용할 프로젝트 지침 (선택)'),b=e('button','btn ghost','프로젝트 지침 복사'),status=e('small','');
  const sync=()=>{const job=document.getElementById('f-희망직무')?.value,fmt=document.getElementById('f-서식')?.value;t.textContent='나는 '+(job||'[직무]')+' 지원을 준비합니다. '+(fmt||'[서식]')+'의 항목과 순서를 보존하고, 내가 준 공고와 실제 경험만 활용하세요. 모르는 정보는 확인 필요로 두고 필수 질문만 한 번에 해 주세요. 연락처·주민번호 등 개인정보는 받지 말고, 블라인드 공고의 금지사항을 지켜 주세요. 제출하지 말고 마지막에 누락·서명·파일명 점검표를 주세요.';};
  for(const id of ['희망직무','서식'])document.getElementById('f-'+id)?.addEventListener('input',sync);
  sync();b.type='button';b.onclick=()=>navigator.clipboard.writeText(t.textContent).then(()=>status.textContent=' 지침을 복사했어요.',()=>status.textContent=' 문장을 직접 선택해서 복사해 주세요.');
  box.append(h,t,b,status);sample.after(box);
 }
 if(action){let ai=action.querySelector('a[href*="chatgpt.com"]');if(ai)ai.textContent='복사하고 ChatGPT 열기';}
 if(view.r===4&&(B.code==='5UX0'||B.code==='5UX9')){
  const result=d.querySelector('#result');if(result){const label=result.previousElementSibling,buttons=result.nextElementSibling;if(label?.tagName==='LABEL')label.remove();if(buttons?.querySelector('button'))buttons.remove();result.remove();}
 }
};
render();
})();
(()=>{
 const r=ROUNDS[0], code='1XMAS', line=SHORT_LESSON;
 const groups=[
 ['캐릭터','산타 모자 쓴 눈사람|목도리 두른 펭귄|선물 배달하는 루돌프|트리 장식하는 고양이'],
 ['상황','친구에게 크리스마스 인사|가족에게 따뜻한 안부|수강생에게 감사 인사|연말 단톡방에 보내기'],
 ['그림체','폭신한 3D 스티커|말랑한 클레이|깔끔한 웹툰풍|따뜻한 수채화'],
 ['움직임','오른손 살짝 흔들기|한 번 눈 깜빡이기|작은 하트가 커지기|선물상자 리본 흔들기'],
 ['인사말','메리 크리스마스!|올해도 수고했어요!|따뜻한 연말 보내요|올해도 함께해서 좋았어요'],
 ['배경','연한 아이보리 단색|하늘색 단색|연한 분홍 단색|눈송이가 있는 밝은 배경']
 ].map(([n,s])=>({n,opts:s.split('|')}));
 const B={code,title:'크리스마스 이모티콘·움짤',feat:'카카오톡 ChatGPT에서 그림 3장을 만들고 실습실에서 GIF로 이어요.',fields:groups.map(g=>({n:g.n,initial:g.opts[0]})),prompt:'',steps:['채팅 탭 → 상단 ChatGPT → 그림 만들기 요청','같은 대화에서 다음 컷 만들기 → 파일 3장 저장','저장한 컷으로 GIF 만들기 → 나와의 채팅에서 재생 확인'],check:'같은 캐릭터의 움직이는 GIF 한 개',out:'반복 재생 GIF 한 개'};
 const idx=r.blocks.findIndex(b=>b.code==='1O');if(idx<0)return;
 r.blocks.splice(idx+1,0,B);line[code]=B.title;
 const e=(tag,cls,value)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(value!=null)x.textContent=value;return x;};
 function gif(frames,w,h,delay){
  const a=[],str=s=>{for(const c of s)a.push(c.charCodeAt(0));},word=n=>a.push(n&255,n>>8&255);
  str('GIF89a');word(w);word(h);a.push(247,0,0);
  for(let i=0;i<256;i++)a.push(Math.round((i>>5)*255/7),Math.round((i>>2&7)*255/7),Math.round((i&3)*255/3));
  a.push(33,255,11);str('NETSCAPE2.0');a.push(3,1,0,0,0);
  for(const f of frames){
   a.push(33,249,4,0);word(delay);a.push(0,0,44);word(0);word(0);word(w);word(h);a.push(0,8);
   const bytes=[];let holding=0,bits=0;
   const emit=n=>{holding|=n<<bits;bits+=9;while(bits>=8){bytes.push(holding&255);holding>>>=8;bits-=8;}};
   for(let i=0;i<f.length;i+=4){if(i%720===0)emit(256);emit(((f[i]>>5)<<5)|((f[i+1]>>5)<<2)|(f[i+2]>>6));}
   emit(257);if(bits)bytes.push(holding&255);
   for(let j=0;j<bytes.length;j+=255){const piece=bytes.slice(j,j+255);a.push(piece.length,...piece);}
   a.push(0);
  }
  a.push(59);return new Blob([new Uint8Array(a)],{type:'image/gif'});
 }
 function exampleFrames(){
  const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d',{willReadFrequently:true});
  return [-.46,.16,.54].map(tilt=>{
   const circle=(a,b,r,color)=>{x.fillStyle=color;x.beginPath();x.arc(a,b,r,0,7);x.fill();};
   x.fillStyle='#f9efe6';x.fillRect(0,0,240,240);
   for (const [a,b] of [[30,28],[54,61],[193,31],[210,82],[25,140],[192,157],[47,207],[199,211]])circle(a,b,3,'#fff');
   circle(115,165,45,'#fff');circle(115,105,35,'#fff');circle(102,104,3,'#232a39');circle(124,104,3,'#232a39');circle(117,115,5,'#ca6a26');
   x.fillStyle='#b32e48';x.beginPath();x.moveTo(76,83);x.lineTo(147,83);x.lineTo(129,36);x.closePath();x.fill();circle(129,38,9,'#fff');
   x.fillStyle='#176753';x.fillRect(83,131,64,11);x.fillRect(132,138,13,27);circle(115,158,3,'#1d3338');circle(115,177,3,'#1d3338');
   x.save();x.translate(146,149);x.rotate(tilt);x.strokeStyle='#654133';x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(47,-26);x.stroke();x.restore();
   return x.getImageData(0,0,240,240).data;
  });
 }
 let active=[],url=null;
 function clearUrls(){ for(const u of active)URL.revokeObjectURL(u);active=[];url=null; }
 function pushUrl(blob){const u=URL.createObjectURL(blob);active.push(u);return u;}
 async function pixels(file){
  if(file.size>15*1024*1024)throw Error('이미지 한 장은 15MB 이하로 골라 주세요.');
  const pic=await createImageBitmap(file);
  try{const c=document.createElement('canvas');c.width=c.height=320;const x=c.getContext('2d',{willReadFrequently:true});
   x.fillStyle='#fff8ed';x.fillRect(0,0,320,320);const scale=Math.min(320/pic.width,320/pic.height),w=pic.width*scale,h=pic.height*scale;
   x.drawImage(pic,(320-w)/2,(320-h)/2,w,h);return x.getImageData(0,0,320,320).data;}
  finally{pic.close();}
 }
 const old=render;
 render=function(){
  old();clearUrls();if(view.tab!=='home'||view.r!==0||r.blocks[view.b]?.code!==code)return;
  const d=document.querySelector('#lesson-panel .det');if(!d)return;
  const inp=groups.map(g=>document.getElementById('f-'+g.n)?.value||g.opts[0]);
  d.replaceChildren(e('h2','','크리스마스 이모티콘·움짤'),e('p','muted',B.feat));
  const desk=e('div','click-studio lab-desk'),left=e('section','studio-choice'),right=e('section','studio-prompt');desk.append(left,right);d.append(desk);
  const checks=e('div','usecard');checks.append(e('b','','카카오톡에서 어디를 누르나요?'),e('p','','카카오톡 채팅 탭 → 상단 ChatGPT → AI와 대화 → 프롬프트 붙여넣기. 개인 AI 대화에서 먼저 만들고, 실제 채팅방에는 완성본만 직접 공유해요.'));
  const ref=e('a','','카카오 PC 공식 안내');ref.href='https://www.kakaocorp.com/page/detail/12082';ref.target='_blank';ref.rel='noopener';checks.append(ref);
  const guide=e('p','muted','카카오용 ChatGPT로는 그림을 만듭니다. GIF 직접 생성은 공식 안내로 확인되지 않아, 아래 만들기 도구로 3장을 이어 저장합니다. 카카오 이모티콘 상품 등록이 아니라 채팅방에 보낼 그림 파일을 만드는 실습이에요.');checks.append(guide);right.append(checks);
  const demo=e('div','usecard');demo.append(e('b','','완성 예시 · 손 흔드는 눈사람'));
  try{const im=e('img');im.src=pushUrl(gif(exampleFrames(),240,240,45));im.width=150;im.height=150;im.style.cssText='display:block;margin-top:8px;border-radius:12px';im.alt='교육용 예시: 산타 모자를 쓴 눈사람이 손을 흔드는 반복 움짤';demo.append(im);}catch{}
  right.append(demo);
  const pre=e('pre','prompt');pre.style.whiteSpace='pre-wrap';const follow=e('pre','prompt');follow.style.whiteSpace='pre-wrap';
  function pbox(title,out){
   const box=e('div','usecard'),b=e('button','btn','프롬프트 복사'),msg=e('small','','');
   b.type='button';b.onclick=()=>navigator.clipboard.writeText(out.textContent).then(()=>msg.textContent=' 복사했어요. 카카오톡 ChatGPT에 붙여넣으세요.',()=>msg.textContent=' 문장을 직접 선택해 복사해 주세요.');
   box.append(e('b','',title),out,b,msg);right.append(box);
  }
  pbox('1단계 · 기준 이모티콘 한 장 만들기',pre);pbox('2단계 · 같은 대화에서 움직임 컷 2장 추가',follow);
  function redraw(){
   const [c,s,t,m,word,bg]=inp;
   pre.textContent='카카오톡 채팅에 보낼 크리스마스 캐릭터 이미지 1장을 직접 만들어 줘.\n\n[어디에 쓸까] '+s+'\n[주인공] '+c+'\n[화풍] '+t+'\n[배경] '+bg+'\n[기준 컷] 캐릭터가 정면을 보고 다음 동작을 준비하는 첫 자세. 나중에 '+m+' 동작을 이어 쓰기 쉽게 배치해 줘.\n[크기·구도] 1:1 정사각형, 캐릭터 한 명, 얼굴과 몸이 중앙에 있고 가장자리 15%는 비워 줘. 작은 채팅창에서도 표정이 잘 읽히게 만들어 줘.\n[글자] 이미지에 글자·로고·워터마크를 넣지 마. 채팅에 붙일 인사말은 이미지 밖에 딱 한 줄: “'+word+'”\n결과는 콜라주가 아니라 독립 이미지 1장으로 줘.';
   follow.textContent='바로 앞에서 만든 첫 컷을 기준으로, 캐릭터 얼굴·옷·색·화풍·배경·프레임 크기와 카메라를 그대로 유지해 줘. 움직임은 “'+m+'” 하나만 바꿔 줘.\n\n[2컷] 움직임이 가장 뚜렷한 순간을 독립 이미지 한 장으로 생성해 줘.\n[3컷] 처음 자세로 자연스럽게 돌아오기 직전 모습을 독립 이미지 한 장으로 생성해 줘.\n세 칸을 한 이미지에 합치지 말고, 이 요청에 한 장만 만들 수 있으면 2컷부터 생성한 뒤 내가 “3컷 만들어 줘”라고 할 때 이어서 만들어 줘. 글자는 넣지 마.\n\n보낼 때 함께 붙일 인사말: “'+word+'”';
  }
  const colors=['cfg-target','cfg-style','cfg-format','cfg-verify','cfg-emoji','cfg-style'];
  groups.forEach((g,i)=>{
   const box=e('section','cfg-group '+colors[i]),label=e('label','',g.n),row=e('div','lab-picks'),inEl=e('input');inEl.type='text';inEl.value=inp[i];inEl.setAttribute('aria-label',g.n+' 직접 입력');
   const pick=g.opts.map(val=>{const b=e('button','studio-chip',val);b.type='button';b.onclick=()=>{inEl.value=val;sync();};row.append(b);return [b,val];});
   const custom=e('button','studio-chip','기타 · 직접 입력');custom.type='button';custom.onclick=()=>{inEl.focus();inEl.select();};row.append(custom);
   function sync(){inp[i]=inEl.value||g.opts[0];pick.forEach(([b,val])=>b.setAttribute('aria-pressed',String(inp[i]===val)));try{let k=key(1,code),raw=JSON.parse(localStorage.getItem(k)||'{}');raw[g.n]=inp[i];localStorage.setItem(k,JSON.stringify(raw));}catch{}redraw();}
   inEl.addEventListener('input',sync);box.append(label,row,inEl);left.append(box);pick.forEach(([b,val])=>b.setAttribute('aria-pressed',String(inp[i]===val)));
  });
  redraw();
  const maker=e('section','usecard');maker.append(e('b','','3단계 · 내 그림 3장으로 GIF 만들기'),e('p','muted','그림을 순서대로 넣으세요. 사진은 이 브라우저 안에서만 처리하며 서버로 올리지 않아요. 파일 크기는 한 컷당 15MB까지예요.'));
  const msg=e('p','', ''),save=e('a','btn gold','GIF 내려받기'),preview=e('img');save.hidden=true;save.style.display='none';preview.hidden=true;preview.width=156;preview.height=156;preview.alt='만든 GIF 미리 보기';preview.style.cssText='display:none;margin:8px 0;border-radius:8px';
  const files=[null,null,null];
  ['1컷 · 준비','2컷 · 움직임','3컷 · 돌아오기'].forEach((txt,i)=>{
   const lab=e('label','',txt),x=e('input');x.type='file';x.accept='image/png,image/jpeg,image/webp';x.style.maxWidth='100%';lab.append(x);x.onchange=()=>{files[i]=x.files[0]||null;save.hidden=true;save.style.display='none';save.removeAttribute('href');preview.hidden=true;preview.style.display='none';msg.textContent=files[i]?' '+txt+'를 선택했어요.':'';};maker.append(lab);
  });
  const make=e('button','btn','움짤 만들기');make.type='button';
  make.onclick=async()=>{
   if(files.some(f=>!f)){msg.textContent='세 칸에 그림을 한 장씩 넣어 주세요.';return;}
   const selected=files.slice();make.disabled=true;msg.textContent='그림을 잇고 있어요…';
   try{
    const frames=await Promise.all(selected.map(pixels));if(!maker.isConnected)return;
    if(url)URL.revokeObjectURL(url);url=pushUrl(gif([frames[0],frames[1],frames[2],frames[1]],320,320,40));
    preview.src=url;preview.hidden=false;preview.style.display='block';save.href=url;save.download='크리스마스_이모티콘.gif';save.hidden=false;save.style.display='inline-block';
    msg.textContent='완성! 내려받고 카카오톡 ‘나와의 채팅’에 파일로 첨부해 움직이는지 확인해 보세요.';
   }catch(err){msg.textContent=err?.message==='이미지 한 장은 15MB 이하로 골라 주세요.'?err.message:'파일을 읽지 못했어요. PNG·JPG·WebP 그림을 다시 골라 주세요.';}
   finally{make.disabled=false;}
  };
  maker.append(make,preview,save,msg,e('p','muted','움짤이 움직이지 않으면 GIF 파일로 다시 첨부해 확인하세요. 꼭 영상 파일이 필요하면 그림 3장을 영상 편집기에 약 0.5초씩 넣고 MP4로 내보낼 수 있어요.'));
  right.append(maker);
 };
 render();
})();
