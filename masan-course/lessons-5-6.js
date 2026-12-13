(()=>{
 const dirty=new Set();
 const section=()=>{try{return ROUNDS[view.r]?.blocks[view.b]?.code||'';}catch{return '';}};
 document.addEventListener('input',event=>{
  if(!event.isTrusted||!event.target?.closest('#lesson-panel .studio-choice,#lesson-panel .studio-prompt'))return;
  if(!event.target.matches('input:not([type]),input[type=text],textarea,[contenteditable]'))return;
  const k=section();if(!k)return;dirty.add(k);try{localStorage.setItem('masan-handtyped:'+k,'yes');}catch{}
 },true);
 const sensitive=/(?:\b(?:01[016789]|0[2-6]\d?)[-. ]?\d{3,4}[-. ]?\d{4}\b|\b\d{6}[- ]?[1-8]\d{6}\b|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i;
 window.masanFollow=(url,text)=>{
  const s=String(text||'').trim();
  if(url!=='https://chatgpt.com/'||!s||sensitive.test(s))return url;
  const q=encodeURIComponent(s);
  if(q.length>6900)return url;
  const k=section();let custom=dirty.has(k);try{custom||=localStorage.getItem('masan-handtyped:'+k)==='yes';}catch{}
  if((custom||k==='3K')&&!window.confirm(custom?'직접 입력한 내용이 ChatGPT로 전달되며 브라우저 주소에 남을 수 있어요. 개인정보가 없는 내용만 넘길까요?':'예약 요청문을 ChatGPT에 넘길까요? 열린 화면에서 요청 내용과 예약 여부를 확인해 주세요.'))return url;
  return 'https://chatgpt.com/?q='+q;
 };
})();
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
['옷과 배경 바꾸기','원본 사진과 달라진 부분을 나란히 확인해요.',[F('바꿀 부분','옷만|가방만|신발만|헤어스타일만|안경만|모자만|배경만|옷·가방·신발 함께'),F('원하는 느낌','벚꽃길 산책|바닷가 여행|따뜻한 책방|깔끔한 출근'),F('구도','원본 유지|상반신|자연광 전신')],'첨부 사진을 기준으로 선택한 한 부분만 바꿔 줘. 다른 곳의 얼굴·체형·옷 또는 배경은 바꾸지 마. 원본과 비교할 점을 두 번 확인할 수 있게 짧게 알려 줘.','변경 전후를 열고 선택한 부분만 달라졌는지 확인','원래 실내 사진 → 인물과 옷 그대로, 배경만 바닷가','hair'],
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

// 마산 4~6회차 과목 데이터. 항목/버튼/강조/결과 화면은 기존 실습 렌더러에서 표시한다.
document.addEventListener("DOMContentLoaded",()=>{
const G=(name,...options)=>({name,options});
const games={
 '냉장고 레시피 뽑기':'재료 여러 개, 조리 시간, 피할 재료를 선택한다. 후보 레시피에서 조건에 맞는 메뉴 하나를 카드 뒤집기로 보여주고, 재료와 조리 순서를 펼쳐 볼 수 있게 해. 후보가 없으면 더 넣을 재료나 조정할 조건을 알려 줘.',
 '로또 모의 추첨기':'짙은 남색 방송 세트와 투명 추첨통을 만들고, 번호 공이 통 안에서 섞인 뒤 출구로 한 알씩 나오게 해. 1~45에서 중복 없이 여섯 개와 별도 보너스 한 개를 같은 회차에 뽑아 당첨판에 표시해. 재시작과 현재 세션 기록만 제공하고 결제·예측·실제 당첨 확인은 빼. 진행 중에는 버튼 중복 실행을 막아.',
 '오늘의 포춘 카드':'마음·일·관계 중 하나를 고르면 뒷면 카드 세 장을 펼쳐. 한 장을 클릭해 뒤집으면 따뜻한 응원과 오늘 해볼 작은 행동 하나를 보여 줘. 운세를 사실이나 예측처럼 단정하지 마.',
 '주말 어디 갈까?':'이동 시간, 예산, 취향을 선택하면 작은 여행 가방이 열리며 샘플 반나절 코스를 제안해. 실제 운영시간이나 가격처럼 검증이 필요한 정보는 샘플이라고 표시해.',
 '패턴 기억 게임':'커피잔·책·도자기 같은 성인 취향의 소품 버튼을 한 개씩 반짝이게 하고 같은 순서로 누르게 해. 쉬움과 보통, 현재 점수, 다시 도전 버튼을 넣어.'
};
const photo='본인 사진 한 장을 선택한 AI에서 첨부해. 사진이 없으면 한 번 요청하고 다른 사람을 임의로 넣지 마.';
const keep='본인 얼굴·나이대·피부톤과 변경을 요청하지 않은 나머지 부분을 유지해. 보이지 않는 얼굴이나 자세를 억지로 추정하지 마.';
const liveModes={
 '음성 대화':['글자를 치지 않고 말하면 제미나이가 음성으로 답해요. 답변 도중 끼어들어 방향도 바꿀 수 있어요.','휴대폰 제미나이 앱에서 Live를 열고 “처음이라서 한 번에 한 단계씩 말해 줘”라고 말해 보세요.'],
 '카메라로 실시간 보여주기':['카메라가 비추는 물건이나 상황을 실시간으로 보면서 함께 대화해요. 촬영한 영상 파일을 업로드하는 기능과는 달라요.','Live에서 카메라를 켜고 개인정보가 없는 물건을 비춘 뒤 “지금 보이는 것부터 알려줘”라고 말해 보세요. 끝나면 카메라를 끄세요.'],
 '휴대폰 화면 공유':['내 휴대폰 화면에서 보고 있는 메뉴를 함께 보며 다음에 누를 곳을 말로 안내받아요.','Live에서 화면 공유 버튼을 누르고 개인정보가 없는 화면을 펼쳐 “이 화면에서 다음에 뭘 누를까요?”라고 물어보세요. 끝나면 공유를 중지하세요.']
};
const fx=G('움직임','원본 확대 후 돌아오기','좌우로 천천히 이동','작은 빛 번짐');
const shot=G('카메라','정면 고정','천천히 가까이','옆으로 이동','위에서 내려다보는 항공샷 느낌');
const art=G('화풍','따뜻한 수채화','부드러운 연필화','차분한 실사','종이 콜라주');
const vibe=G('분위기','따뜻하고 담백하게','밝고 경쾌하게','잔잔하고 차분하게');
const bg=G('배경','따뜻한 꽃길','햇살 드는 창가','해 질 무렵 바닷가','겨울 골목길');
const steps=(...s)=>s;
const D=(code,title,desc,groups,make,how,key,help)=>({code,title,desc,groups,make,how,key,help});
const motionGroups=[
 G('배경·장면','따뜻한 꽃길','바닷가 노을','파리 카페 앞','별이 뜬 밤하늘','벚꽃 그림자가 드는 산책길','겨울 눈 내리는 골목','집 창가의 따뜻한 빛','넓은 여행지 풍경'),
 G('행동·손짓','옆에서 걸어 나와 손 흔들기','하늘을 올려다보고 손하트 보내기','뒤돌아보며 미소 짓기','두 손을 모았다가 하트 펼치기','바람에 모자를 살짝 잡고 웃기','걸음을 멈춰 양손으로 인사하기','붉은 노을을 바라보다 손키스 보내기','선물 상자를 열고 기뻐하기'),
 G('시선','하늘을 보다가 카메라 보기','걷는 방향과 카메라를 차례로 보기','카메라 바라보기','풍경에 시선 두기','손하트를 보다가 고개 들기'),
 G('표정','은은하게 웃기','환하게 웃기','반가워하며 웃기','차분하고 편안한 미소','살짝 놀란 뒤 활짝 웃기'),
 G('카메라','카메라 고정','옆에서 살짝 따라가기','어깨 너머에서 옆모습으로','넓은 풍경에서 천천히 올라가는 항공샷'),
 G('빛과 시간','따뜻한 아침 햇살','부드러운 오후 자연광','바닷가 노을','은은한 별빛','눈 내리는 날의 부드러운 빛'),
 G('움짤 용도','카톡 인사','여행 추억','나에게 보내는 응원','고마운 사람에게 안부')
];
const motionBeats={
 '옆에서 걸어 나와 손 흔들기':'한쪽에서 두 걸음 들어오기 → 멈추고 고개 돌리기 → 한 손을 가볍게 두 번 흔들기',
 '하늘을 올려다보고 손하트 보내기':'천천히 고개를 들어 하늘 보기 → 가슴 높이에서 손하트를 또렷이 만들기 → 고른 시선과 표정으로 마무리',
 '뒤돌아보며 미소 짓기':'앞으로 한 걸음 → 어깨와 고개를 천천히 돌리기 → 마지막에 미소',
 '두 손을 모았다가 하트 펼치기':'가슴 앞에 손을 모으기 → 손을 천천히 펼치며 하트 모양 만들기 → 한 박자 유지',
 '바람에 모자를 살짝 잡고 웃기':'바람에 고개를 조금 돌리기 → 모자 가장자리를 한 손으로 잡기 → 어깨를 풀고 웃기',
 '걸음을 멈춰 양손으로 인사하기':'두 걸음 걷기 → 두 발을 자연스럽게 딛고 멈추기 → 양손을 가볍게 흔들기',
 '붉은 노을을 바라보다 손키스 보내기':'노을 쪽에 시선 두기 → 몸을 살짝 돌려 손끝을 입 가까이 가져가기 → 손을 앞으로 내밀며 웃기',
 '선물 상자를 열고 기뻐하기':'상자를 내려다보기 → 뚜껑을 두 손으로 열기 → 눈이 커졌다가 부드럽게 웃기'
};
const moving=(v,app)=>photo+' 얼굴형·눈매·코·입·피부 톤·나이대를 유지하고, 원본 정면 포즈에 고정하지 마. 사진은 인물 참고이며, 선택한 배경·시선·표정·빛으로 자연스럽게 새 장면을 연출해. 손을 쓸 동작이라면 상반신과 양손이 보이게 하고, 걸으면 발이 바닥에 닿도록 구도를 넓혀.\n동작 순서: '+(motionBeats[v['행동·손짓']]||'내가 직접 적은 ‘'+v['행동·손짓']+'’ 동작을 시작 자세 → 실제 움직임 → 마무리의 세 단계로 연출하기')+'. 손과 고개가 장면 안에서 스스로 움직여야 하며 고른 시선과 표정이 이어져야 해. 손가락과 얼굴이 뭉개지거나 손이 복제되지 않게 해. 고른 카메라 구도와 움직임만 사용해. 넓은 배경이 아닐 때는 항공샷 대신 고정 촬영을 하고, 정지 사진 자체를 통째로 밀거나 확대·축소·흔들기만 하지 마.\n'+app+'에서 장면을 실제로 움직이는 기능을 쓸 수 있으면 3~5초 분량으로 만들어. GIF 파일로 내보낼 수 있으면 파일을 주고, 움직이는 영상까지만 만들 수 있으면 원본 영상을 주고 GIF 저장 방법을 알려 줘. 실제 장면 생성이 불가능하면 정지 이미지·가짜 다운로드 · 화면 이동 효과를 완성본으로 주지 말고, 선택한 조건을 모두 담은 영상 도구용 요청문을 제공해.';
const scenes={
 '따뜻한 꽃길':['연한 들꽃 사이의 햇살','작은 정원으로 이어진 꽃길','꽃잎이 흩날리는 산책길','아침 이슬이 맺힌 들꽃길'],
 '파리':['센강 노을','몽마르트르 골목','에펠탑이 보이는 카페','튈르리 정원 산책','세느강변 책방'],
 '도쿄':['메구로강 벚꽃길','아사쿠사 골목','도쿄타워 야경','우에노 공원 산책','야나카의 조용한 소품 가게'],
 '산토리니':['파란 지붕과 흰 골목','이아 마을 노을','에게해가 보이는 테라스','햇살 든 해안 산책길'],
 '제주':['바람 부는 오름','돌담 옆 유채꽃길','노을 물든 해변','동백꽃 정원'],
 '바닷가':['조개가 놓인 모래사장','잔잔한 바다와 분홍 노을','햇살 비치는 해안길','파도가 닿는 바위 앞'],
 '조용한 창가':['차 한 잔과 아침 햇살','비가 오는 날의 책과 창문','들꽃 화병과 오후 빛','밤하늘과 작은 스탠드']
};
const sceneGroup={...G('세부 풍경',...scenes['따뜻한 꽃길']),variants:scenes};
const letter=v=>'제목 “가장 나다운 나에게 보내는 편지”가 적힌 가로 선물 엽서 한 장을 완성해. 한 이미지에 왼쪽은 선택한 배경과 세부 풍경의 그림, 오른쪽 크림 종이는 읽을 수 있는 손편지로 구성해. '+(v['사진 연출'].includes('사진 없이')?'사람 없이 풍경만 그려 줘.':'첨부한 내 사진 한 장의 얼굴·나이대·피부 톤·머리 특징을 살려 선택한 옆모습 또는 뒷모습을 풍경 안에 작게 담아. 사진이 없으면 대신 다른 인물을 만들지 말고 풍경만 사용해.')+' 배경은 '+v['배경']+'의 '+v['세부 풍경']+'으로, 다른 도시의 명소를 섞지 마. 오른쪽 위에는 해당 장면을 담은 작은 장식 우표와 둥근 소인을 그리고, 아래에는 “받는 사람: 나에게”를 넣어. 실제 주소나 임의 날짜는 쓰지 마. 선택한 종이 질감과 어울리는 봉투·리본·압화 중 1~2개를 엽서 바깥에 놓아 선물 느낌을 주되 글자나 우표를 가리지 마.\n편지는 '+v['편지 말투']+' 쓰고, 첫 1~2문장은 지난 나의 실제 수고를 인정하고, 다음 1~2문장은 지금의 나도 잘하고 있다고 말하고, 마지막 1~2문장은 내 속도로 나아갈 나를 응원해. 입력한 기억과 경험만 사용하고, 없으면 직업·가족·사건을 지어내지 말고 담백하게 써. 5~6문장을 2~3문단으로 짧게 나눈 다음, 완성 이미지 오른쪽에 본문 전체를 큰 진갈색 한글로 정확히 넣어. 제목만 있는 이미지, 빈 칸·자리표시자, 본문을 이미지 밖에만 쓴 결과는 완성으로 보지 마. 저장 전 편지 본문과 우표가 잘 보이는지 확인하고 글자가 틀리거나 잘리면 배경을 단순하게 하거나 편지 칸을 넓혀 다시 넣어. 그래도 정확한 한글을 넣을 수 없는 경우에는 그 한계를 말하고 본문을 제공해. 빈 이미지를 완성본으로 내지 마.';
const list={
4:[
D('4R1','제미나이 라이브','휴대폰에서 음성 대화, 실시간 카메라, 화면 공유를 직접 써봐요.',[G('라이브 기능','음성 대화','카메라로 실시간 보여주기','휴대폰 화면 공유')],v=>{const m=liveModes[v['라이브 기능']];return (m?[[v['라이브 기능'],m]]:Object.entries(liveModes)).map(([k,[what,how]])=>'['+k+']\n'+what+'\n'+how).join('\n\n')+'\n\n[주의] 이름, 연락처, 계정 화면, 다른 사람 얼굴은 공유하지 마세요.';},steps('휴대폰 제미나이 앱에서 Live 열기','왼쪽에서 음성·카메라·화면 공유 중 하나를 골라 직접 실행','카메라와 화면 공유를 끝낸 다음 Live 종료'),'gem'),
D('4R2','캔버스 게임 만들기','게임을 고르면 동작과 디자인을 포함한 요청문이 나와요.',[G('게임',...Object.keys(games)),G('디자인','차분한 남색 방송 세트','크림과 브라운','레트로 게임기'),G('난이도','쉬움부터','쉬움·보통')],v=>'설명이나 소개 페이지만 만들지 말고 제미나이 캔버스에서 바로 클릭해 플레이하는 단일 페이지 게임을 만들어. '+(games[v['게임']]||'직접 입력한 게임 이름에 맞는 간단한 규칙·조작·결과를 구현해.')+' 성인용 디자인과 큰 한글 버튼을 쓰고, 시작·결과·재시작을 확인해. 모바일 터치와 PC를 모두 지원하고 외부 서버나 로그인은 넣지 마.',steps('제미나이에서 캔버스를 선택해 요청문 붙여넣기','미리보기에서 시작→결과→다시 하기 눌러보기','버튼·색·동작 중 원하는 부분 하나만 수정 요청'),'gem','canvas'),
D('4R3','나만의 스토리북','내 이야기를 먼저 묻고, 줄거리와 화풍을 확인한 뒤 만들어요.',[G('이야기 방향','나의 기억','다시 시작한 날','가족에게 전하고 싶은 이야기'),G('주인공 후보','나 자신','내가 정한 인물','이야기를 들은 뒤 정하기'),art,G('참고 사진','없음','내 사진 한 장을 AI에 첨부','질문을 듣고 고르기')],()=> '첫 답변에는 작품을 만들지 말고 “그림책에 담고 싶은 이야기가 있나요?”라고 물어봐. 그다음 주인공·언제 어디서 무슨 일이 있었는지·꼭 담고 싶은 장면이나 말·독자에게 남기고 싶은 마음을 한 번에 한 질문씩 묻고, 쉬운 예시와 직접 입력을 줘. 내가 직접 말한 사실만 사용해. 내용이 모이면 제목과 6장면 안팎의 줄거리 초안, 어울리는 화풍 3개와 참고 사진 사용 여부를 제안해. 내가 선택하고 확인하면 마지막에 스토리북에 붙여 넣을 프롬프트를 storybook으로 시작해서 만들어 줘.',steps('질문에 답하고 캔버스에서 원고 확인','추천 화풍을 고르고 주인공·말투를 확인','완성 프롬프트를 스토리북에 입력하고 결과 저장'),'gem','book'),
D('4R4','나만의 노래 만들기','내 이야기에 어울리는 후렴을 확인한 뒤 노래로 만들어요.',[G('누구에게','나 자신','가족','친구','고마운 사람'),vibe,G('형식','가사가 있는 노래','가사 없는 배경음악','추천받고 고르기')],()=> '첫 답변에는 누구에게 들려줄 노래인지 한 가지만 물어봐. 이어 담고 싶은 이야기, 꼭 넣을 말, 분위기를 한 번에 하나씩 질문해. 어울리는 장르 3개를 짧게 추천하고, 고른 뒤 제목과 후렴 두 줄을 먼저 보여줘. 연주곡이면 후렴 대신 대표 장면과 악기를 보여 줘. 내가 확인하면 음악 만들기에 붙여 넣을 최종 요청문을 만들어 줘. 실제 가수의 목소리를 흉내 내지 마.',steps('질문에 답해서 후렴 또는 연주 분위기 정하기','제미나이의 음악 만들기에 최종 요청문 넣기','재생해 보고 마음에 드는 결과 저장'),'gem','music'),
D('4R5','나만의 캐릭터 이모티콘','같은 캐릭터로 표정과 동작이 다른 이미지를 8장 또는 16장 만들어요.',[G('만들 장수','8장','16장'),G('캐릭터 기준','내 사진을 참고한 캐릭터','내가 정한 가상의 캐릭터'),G('그림 스타일','따뜻한 3D','깔끔한 웹툰','부드러운 수채화'),G('표정과 동작','일상 인사와 다정한 응원','일상과 감정 표현','축하와 고마움')],v=>{
 const number=v['만들 장수']==='16장'?16:8;
 return '내가 고른 조건으로 총 '+number+'장의 서로 다른 정사각형 이모티콘을 만들어. 본인 사진을 참고하는 조건이면 먼저 사진 한 장을 받되, 없으면 사람을 임의로 정하지 마. 얼굴·머리·옷과 그림체는 시리즈 전체에서 유지해. 먼저 01~'+String(number).padStart(2,'0')+'마다 서로 다른 표정·몸짓과 짧은 인사말을 계획해 보여 줘. 내가 확인하면 각 번호를 별도의 이미지 파일로 한 장씩 생성해. 합본 한 장이나 여러 칸 격자로 대신하지 마. 한 응답에 한 장만 만들 수 있으면 01부터 시작하고, 완료 번호와 남은 번호를 적은 뒤 “다음” 요청에 이어서 만들어. 요청한 장수를 모두 만들기 전에는 완료라고 하지 마.';
},steps('8장 또는 16장 선택 후 요청문 복사','번호마다 다른 표정·몸짓인지 목록 확인','이미지를 한 장씩 생성하고 요청한 장수만큼 각각 저장'),'gem')
],
5:[
D('5R1','내 사진 옷·소품 바꾸기','원본 사진에서 고른 옷과 소품만 바꿔요.',[G('바꿀 부분','옷만','가방만','신발만','모자만','옷과 가방'),G('느낌','단정한 일상','편한 여행룩','따뜻한 외출룩')],()=>photo+' 내가 고른 옷이나 소품만 수정해. 사진의 배경, 구도, 자세, 시선과 얼굴은 원본 그대로 유지해. '+keep,steps('내 사진 한 장 첨부','바꿀 옷이나 소품을 하나 고르기','배경과 얼굴이 그대로인지 비교'),'chat'),
D('5R2','내 사진으로 해외 여행지 화보','얼굴은 내 사진을 유지하고, 현지에서 실제 여행하는 모습처럼 새로 연출해요.',[G('해외 여행지','산토리니 해변','파리 센강','베네치아 운하','교토 골목','런던 거리','바르셀로나 광장','기자 피라미드','시드니 항구','아그라'),G('행동·제스처','물가를 따라 한 발 내딛기','걸음을 멈추고 풍경 보기','모자를 살짝 잡기','난간에 기대기','가방을 들고 천천히 걷기'),G('시선·눈빛','걷는 방향의 앞을 보기','바다나 풍경에 시선 두기','옆의 친구를 자연스럽게 보기','카메라를 편하게 바라보기'),G('표정','살짝 미소','편안하고 차분하게','여행의 설렘이 살짝 느껴지게'),G('빛·시간','따뜻한 오후 햇살','부드러운 아침 햇살','따뜻한 오후 역광','바다의 노을','흐린 날의 부드러운 빛'),G('촬영 구도','여행지와 전신을 함께','옆모습을 따라가는 구도','뒷모습과 풍경','배경이 살아 있는 상반신 화보')],()=>photo+' 첨부 1번을 얼굴과 인물의 기준으로, 첨부 2번 여행지 사진이 있으면 풍경 참고로 사용해. 선택한 장소에서 실제 여행 중인 실사 사진 한 장을 만들어. 원본 얼굴형·눈매·코·입·나이대·피부톤은 유지하되, 원본 자세나 시선을 고정하지 말고 내가 선택한 행동·손짓·시선·표정·빛·구도를 적용해. 배경과 인물의 햇살 방향·색온도·그림자·원근감을 맞춰. 걷는 장면에서는 체중이 실린 다리와 자연스러운 팔 움직임, 바닥에 닿는 발을 표현해. 뒷모습을 고르면 정면 얼굴을 억지로 드러내지 마. 인물을 잘라 붙인 테두리, 과한 보정, 실제 사진에 없는 문구는 넣지 마.',steps('내 사진을 1번으로 첨부하고, 여행지 사진은 원하면 2번으로 추가','여행지·행동·시선·표정·빛·구도를 골라 요청문 복사','얼굴이 나를 닮았는지, 햇살과 발밑 그림자가 자연스러운지 비교'),'chat'),
D('5R3','챗GPT로 사진 움짤','내 얼굴은 살리고, 고른 몸짓과 표정이 실제로 움직이는 장면을 요청해요.',motionGroups,v=>moving(v,'챗GPT'),steps('원본 사진 한 장을 첨부하고 장면과 동작을 골라요','요청문을 붙여 넣고 움직이는 장면을 만들 수 있는지 확인해요','재생해 몸짓과 표정이 실제로 바뀌는지 확인하고 GIF로 저장해요'),'chat','canva'),
D('5R4','제미나이로 사진 움짤','내 사진을 바탕으로 고른 장소에서 표정과 손짓이 움직이는 장면을 요청해요.',motionGroups,v=>moving(v,'제미나이'),steps('동영상 만들기를 쓸 수 있다면 내 사진 한 장을 추가해요','고른 장면과 동작이 담긴 요청문을 붙여 넣어요','움직임을 재생해 확인하고, 영상만 내려받는다면 GIF로 변환해요'),'gem','gif'),
D('5R5','내 이미지에 맞춘 노래','내가 만든 장면을 보고 노래의 제목과 분위기를 정해요.',[G('이미지 소재','겨울 풍경','내가 주인공인 사진','연말 인사 이미지'),vibe,G('노래 형식','가사와 후렴','가사 없는 배경음악')],()=> '첨부 이미지에서 보이는 색·분위기·장면을 먼저 한 문장으로 말해 줘. 그 장면을 바탕으로 제목과 후렴 두 줄 또는 연주 모티프, 서로 다른 음악 스타일 3가지를 제안해. 내가 선택하면 제미나이 음악 만들기에 붙여 넣을 문구를 한 블록으로 줘. 사진만 보고 내 사연을 지어내거나 실제 가수 목소리를 따라 하지 마.',steps('챗GPT에 내가 만든 이미지 첨부','장르나 분위기 하나 선택','제미나이 음악 만들기에 최종 요청을 넣고 재생'),'chat','music'),
D('5R6','이미지 한 부분만 다시 고치기','재생성보다 필요한 부분을 콕 집어 고쳐요.',[G('수정할 부분','날짜·숫자만','가방·소품만','배경의 눈만'),G('검수할 것','수정 전후 글자','원본 얼굴과 옷','다른 요소와 구도')],()=> '사진 또는 이미지에 표시한 부분만 수정해. 글자나 숫자라면 정확한 새 문구를 요청해 확인한 뒤 적용해. 지정한 부분 외에는 원본을 유지하고, 수정 후 확인해야 할 사항을 한 줄로 알려 줘.',steps('수정할 이미지 첨부','바꿀 위치와 새 내용을 분명히 적기','나머지 부분이 그대로인지 비교'),'chat')
],
6:[
D('6R1','나에게 쓰는 인문 엽서','올해 나를 지켜 준 사람이나 순간을 한 장에 남겨요.',[G('돌아볼 일','나를 버티게 해준 일','고마웠던 사람','내가 놓지 않은 작은 습관'),bg,art],()=> '내가 직접 적은 기억만 사용해서 따뜻한 인문 엽서를 구성해. 기억이 비어 있으면 한 가지를 먼저 물어봐. 앞면에는 짧은 제목과 여백 있는 그림, 뒷면에는 그 순간이 내게 어떤 의미였는지 편지를 써 줘. 보내는 사람이나 가족 이름을 지어내지 말고 문구는 복사 가능한 텍스트로 따로 줘.',steps('떠오르는 기억 한 줄 적기','앞면 그림과 뒷면 편지 확인','문구나 배경 한 가지 수정'),'chat'),
D('6R2','내 인생 스토리 영화 포스터','내가 걸어온 일에서 영화 제목 한 줄을 찾아요.',[G('이야기','내가 해온 일','새로운 시작','내가 지켜 온 것'),G('연출','따뜻한 성장 영화','잔잔한 다큐멘터리','희망찬 재출발'),bg],()=>photo+' 내가 말한 실제 경험으로 영화 제목과 한 줄 소개를 제안한 후, 내가 고른 제목으로 세로 영화 포스터를 만들어. 수업 주제는 “디지털 미래, 나답게 주인공이 되다”이며 포스터 제목은 내 이야기에 맞춰 새로 정해. '+keep+' 제목을 별도로 복사할 수 있게 써 줘.',steps('사진과 살아온 일을 한 줄 입력','제목을 고르고 포스터 만들기','얼굴·제목·띄어쓰기 검수'),'chat'),
D('6R3','크리스마스 이모티콘 4컷','같은 캐릭터로 서로 다른 표정과 동작을 만들어요.',[G('장면','산타와 손하트','깜짝 선물','연말 인사'),art,G('배경','투명 또는 흰색','따뜻한 크림','은은한 눈꽃')],()=>photo+' 가로 2칸×세로 2줄로 총 4컷을 한 장에 만들어. 1 산타와 손하트, 2 선물 받고 놀라기, 3 활짝 웃기, 4 손 흔들며 인사하기로 표정과 동작을 모두 다르게 해. '+keep+' 칸 사이 여백을 남기고 문구는 따로 줘.',steps('사진 한 장을 첨부','2×2 네 컷인지 확인','마음에 드는 컷은 사진 앱에서 잘라 저장'),'chat'),
D('6R4','내년의 나를 응원하는 이모티콘','힘을 얻고 싶은 네 순간을 표정과 몸짓으로 표현해요.',[G('나에게 건넬 말','처음 시작할 때','실수했을 때','다시 도전할 때','해냈을 때'),vibe,art],()=>photo+' 시작·실수·재도전·완주의 네 장면을 2×2 실사풍 이모티콘 한 장으로 만들고, 먼저 고른 상황을 가장 눈에 띄게 표현해. 네 컷의 표정·몸짓이 겹치지 않게 해. '+keep+' 각 컷의 따뜻한 한 문장은 이미지 밖에 적어 줘.',steps('나를 응원하고 싶은 순간 선택','같은 사람·다른 동작이 네 컷인지 확인','응원 문구 하나 고르기'),'chat'),
D('6R5','카카오톡 챗GPT 이모티콘 이어 만들기','만든 이미지를 카톡에서 보내보고, 다른 AI에서 한 번 더 고쳐요.',[G('보낼 말','고마워요','오늘도 응원해요','따뜻한 연말 보내요'),G('다시 고칠 부분','표정','배경','손짓'),art],()=> '선택한 인사를 담은 카카오톡용 정사각 이모티콘 이미지 한 장을 만들어 줘. 글자보다 표정과 손짓이 잘 보이게 하고, 문구는 텍스트로 따로 줘. 저장한 결과를 일반 챗GPT나 제미나이에 다시 첨부한 경우에는 선택한 부분만 바꾸고 원본 캐릭터의 생김새·옷·구도를 유지해.',steps('카카오톡의 ChatGPT for Kakao에서 이미지 생성','공유 기능 또는 이미지 저장으로 나와의 채팅에서 확인','저장한 이미지를 다른 AI에 첨부해 한 부분만 수정'),'kakao'),
D('6R6','가장 나다운 나에게 보내는 편지','지난 나의 수고를 알아주고, 지금과 앞으로의 나를 응원하는 선물 엽서예요.',[G('지나온 나에게','끝까지 해온 나를 인정하기','아무도 못 본 수고 알아주기','다시 시작한 용기에 고맙다고 하기','묵묵히 지켜온 것을 칭찬하기'),G('지금의 나에게','지금도 잘하고 있다고 말하기','내 속도를 믿어 주기','오늘의 작은 노력 알아주기','잠깐 쉬어 가도 괜찮다고 말하기'),G('앞으로의 나에게','한 걸음씩 나아갈 나를 응원하기','새로운 도전을 믿어 주기','언제나 내 편이라고 말하기','내가 좋아하는 일을 계속해 보자고 말하기'),G('사진 연출','본인 사진 참고 · 옆모습','본인 사진 참고 · 뒷모습','사진 없이 풍경으로'),G('배경','따뜻한 꽃길','파리','도쿄','산토리니','제주','바닷가','조용한 창가'),sceneGroup,G('엽서 질감','따뜻한 크림 종이와 연한 들꽃','얇은 금빛 테두리와 봉투','부드러운 수채화 종이','압화와 얇은 리본','빈티지 여행 엽서'),G('편지 말투','오래된 친구처럼 다정하게','조용하고 담백하게','밝고 힘 있게')],v=>letter(v),steps('지난 나·지금의 나·앞으로의 나에게 건넬 말을 골라요','오른쪽 완성 프롬프트를 복사해 원하는 AI에 붙여넣기','배경을 고르면 그 장소의 장면이 나와요. 사진은 원할 때만 첨부해요','완성된 엽서 안에서 편지 본문과 우표가 읽히는지 확인해요'),'chat')
]};
const titles=['제미나이 라이브·캔버스·그림책·음악','내 사진 이미지·움짤·음악','내 인생 포스터와 나에게 보내는 편지'];
const role=b=>b.code==='4R2'?'성인 초보자를 위한 한국어 게임 제작 전문가':b.code==='6R6'?'실제 삶을 존중하는 편지 작가이자 엽서 디자이너':b.code.startsWith('5')?'원본과 연출을 구분하는 이미지·영상 제작 전문가':b.code==='4R3'?'실제 경험을 어린이·성인용 그림책으로 구성하는 그림책 작가':b.code==='4R4'?'내 이야기로 노래의 가사와 분위기를 함께 정하는 작사가 겸 음악 제작자':b.code==='4R5'?'같은 캐릭터의 감정과 몸짓을 다채롭게 그리는 이모티콘 작가':'한국어 창작 실습 전문가';
for(const n of [4,5,6]){
 const r=ROUNDS[n-1];
 r.topic=titles[n-4];HOME_CODES[n]=[];
 const rows=list[n].map(b=>{
  const groups=b.groups.map(g=>({n:g.name,items:g.options,variants:g.variants}));
  if(b.code!=='4R1')groups.push(F('추가조건','추가 조건 없음'));
  const fields=groups.map(g=>({n:g.n,initial:g.items[0],ex:''}));
  const read=f=>document.getElementById('f-'+f.n.replace(/\s/g,''))?.value?.trim()||'';
  const how=b.how.slice();
  if(b.code==='6R6')how[1]='오른쪽 완성 프롬프트를 복사해 원하는 AI에 붙여넣기';
  const item={code:b.code,title:b.title,feat:b.desc,fields,steps:how,check:how[how.length-1],out:b.title,tip:''};
  Object.defineProperty(item,'prompt',{get(){
   const v=Object.fromEntries(fields.map(f=>[f.n,read(f)||f.initial]));
   if(b.code==='4R1')return b.make(v);
   const opts=b.groups.map(g=>g.name+': {'+g.name+'}').join('\n');
   const note=read(fields[fields.length-1]);
   return ['[역할] '+role(b),'[실습 목표] '+b.desc,'[선택한 조건]\n'+opts,
    note&&note!=='추가 조건 없음'?'[내 이야기 · 추가 조건]\n{추가조건}':'',
    '[작업 요청]\n'+b.make(v)].filter(Boolean).join('\n\n');
  }});
  SHORT_LESSON[b.code]=b.title;
  map.set(b.code,{groups,meaning:b.desc,contentOnly:true});
  return item;
 });
 r.blocks=rows;
}
const showPrior=render;
render=function(){
 showPrior();
 if(view.tab!=='home'||view.r!==3||ROUNDS[3].blocks[view.b]?.code!=='4R1')return;
 const right=document.querySelector('#lesson-panel .studio-prompt'), prompt=right?.querySelector('#prompt');
 if(!prompt)return;
 const title=prompt.previousElementSibling;
 if(title?.tagName==='LABEL')title.textContent='라이브 기능과 직접 해보기';
 const actions=right.querySelector('.prompt-actions,.studio-actions');
 if(actions){
  const e=(t,u)=>{const a=document.createElement('a');a.className='btn ghost';a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a;};
  actions.replaceChildren(e('제미나이 열기','https://gemini.google.com/'),e('라이브 공식 사용 안내','https://support.google.com/gemini/answer/15274899?hl=ko'));
  const head=actions.nextElementSibling;
  if(head?.textContent?.includes('라이브 프롬프트'))head.remove();
 }
 const result=right.querySelector('#result');
 if(result){
  const label=result.previousElementSibling, controls=result.nextElementSibling;
  if(label?.tagName==='LABEL')label.remove();
  if(controls?.querySelector('button'))controls.remove();
  result.remove();
 }
 right.querySelector('.re-fold')?.remove();
};
render();
},{once:true});
const prev=render;
render=function(){
 prev();
 if(view.tab!=='home'||view.r<3)return;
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
  let bs=[];
  const chip=val=>{
   const b=e('button','studio-chip',val);b.type='button';b.onclick=()=>{inp.value=val;inp.dispatchEvent(new Event('input',{bubbles:true}));};row.append(b);return [b,val];
  };
  bs=g.items.map(chip);
  const custom=e('button','studio-chip','기타 · 직접 입력');custom.type='button';custom.onclick=()=>{inp.focus();inp.select();};row.append(custom);
  const paint=()=>bs.forEach(([b,val])=>b.setAttribute('aria-pressed',String(inp.value===val)));
  inp.addEventListener('input',paint);paint();
  if(g.variants){
   const bgInput=document.getElementById('f-배경');
   let prevBg='';
   const sync=()=>{
    if(!bgInput)return;
    const bg=bgInput.value.trim()||'따뜻한 꽃길';
    if(bg===prevBg)return;
    const choices=g.variants[bg]||['직접 적은 장소의 대표 풍경','내가 적은 장소의 조용한 골목','그 장소에 어울리는 계절 풍경'];
    if(prevBg||!inp.value.trim())inp.value=choices[0];
    prevBg=bg;
    row.replaceChildren();bs=choices.map(chip);row.append(custom);
    inp.dispatchEvent(new Event('input',{bubbles:true}));
   };
   bgInput?.addEventListener('input',sync);sync();
  }
  if(g.n==='추가조건')label.textContent='추가 조건 (선택)';
  box.append(label,row,inp);side.append(box);
 }
 const clearOld=out.querySelector('.learn-preview');if(clearOld)clearOld.remove();
 const sample=e('div','usecard'), parts=e('p','',m.example);sample.append(e('b','','결과 예시'),parts);
 if(m.scene&&window.masanRealScene)sample.append(window.masanRealScene(m.scene,true));
 const head=e('p','muted',m.meaning);d.querySelector('h2')?.after(head);
 if(!m.contentOnly)out.prepend(sample);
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
(()=>{
 const e=(t,c,s)=>{const n=document.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n;};
 const F=(name,items)=>[name,items.split('|')];
 const proj={
 '식단 관리':{topics:[F('재료','달걀·두부·양파|닭고기·양배추·당근|버섯·시금치·잡곡'),F('인원·끼니','1인 저녁|2인 아침|3인 가족 저녁'),F('조건','20분 이내|냉장고 재료 우선|장보기 최소화')],example:'두부 달걀 덮밥 / 2인 / 재료가 부족하면 넣지 않고 대체안 1개',rule:'제공한 재료·인원·알레르기 정보를 먼저 확인하고, 질환 치료나 급격한 감량을 약속하지 마세요. 메뉴, 재료, 조리 순서, 대체안 순으로 답하세요.'},
 '생활 운동':{topics:[F('선호 운동','가벼운 걷기|의자 스트레칭|실내 저강도 운동'),F('가능 시간','10분|20분|30분'),F('환경','집 안|동네 공원|실내 체육관')],example:'의자 스트레칭 / 준비 2분 → 본운동 6분 → 정리 2분',rule:'강도는 부담 없는 범위의 일반 예시로 제안하고, 현재 통증이나 제한이 있다면 먼저 확인하세요. 준비·본운동·정리 순서와 쉬운 호흡 팁을 알려 주세요.'},
 '힐링 여행':{topics:[F('장소','제주|부산|경주|창원 근교'),F('동행','혼자|친구와|부모님과|부부'),F('우선할 점','걷는 거리 줄이기|카페와 바다|대중교통|적은 비용')],example:'부모님과 경주 / 한 구역 두 장소 + 중간 휴식',rule:'이동 거리를 줄이고, 일정표에 휴식과 대안을 넣으세요. 바뀔 수 있는 영업시간·요금은 근거를 확인하고 모르면 [확인 필요]를 표시하세요.'},
 '반복 업무보고서':{topics:[F('보고 종류','주간 업무보고|교육 진행 보고|행사 운영 보고'),F('이번 업무','신청 접수·문의 응대|교육자료 준비·검토|회의 결정사항과 후속 업무'),F('형식','기관 서식 그대로|표와 요약 3줄|업무·진행·다음 할 일')],example:'신청 접수 진행 / 확정 인원 자료 없음 / 다음: 명단 검토',rule:'첨부한 서식이 있으면 항목·순서를 유지하세요. 진행·완료·미정을 구분하고, 주어지지 않은 인원·성과·날짜를 채워 넣지 마세요.'}
 };
 const topics={
 '아침 일정 브리핑':F('받고 싶은 내용','오늘 할 일 3개|일정과 준비물|이번 주 빠진 일정 확인'),
 '날씨와 옷차림':F('지역·정보','창원 날씨·우산|부산 날씨·겉옷|출강지 날씨·미세먼지'),
 '아침 응원 한 문장':F('분위기','따뜻하게|유쾌하게|짧고 담백하게'),
 '외국어 한 문장':F('학습 내용','여행 영어|일본어 인사|면접 영어')
 };
 const canvas={
 '체크리스트 웹앱':{sample:'할 일 입력 → 추가 → 완료 체크 → 완료 수 확인',fields:[F('웹앱 주제','수업 준비물|여행 준비물|면접 준비|장보기 목록|나만의 루틴'),F('필요한 기능','추가·완료 체크·삭제|완료 수와 진행률|완료 목록 숨기기|다시 시작 버튼'),F('화면 디자인','크림 바탕·노란 포인트|연보라·흰색|민트·크림|하늘색·흰색')],do:'코드 설명만 하지 말고 오른쪽 미리보기에서 바로 작동하는 한 화면 체크리스트 웹앱을 만들어. 모바일 한 열, 입력창과 추가 버튼, 항목 옆 체크와 삭제, 선택한 기능을 넣어. 빈 항목은 저장하지 말고, 로그인·개인정보·외부 전송은 넣지 마. 샘플 2개를 두고 실행 후 항목 추가와 완료 체크가 동작하는지 확인해.'},

 '안내문·보고서 편집':{sample:'동네 책 교환 모임',fields:[F('문서 종류','모임 안내문|주간 업무보고|작은 행사 계획'),F('고칠 부분','첫 문단만|제목과 마무리만|어려운 표현만'),F('유지할 부분','날짜·장소·표|인원·수치·항목 순서|자료의 고유명사')],do:'문서 초안을 캔버스에 만들고 지정한 부분만 편집하세요. 원래 내용과 바꾼 문장을 나란히 보여 주고 확인되지 않은 사실은 추가하지 마세요.'},
 '숫자 맞히기 게임':{sample:'1~10 숫자 맞히기',fields:[F('게임 범위','1~10|1~20|1~50'),F('기능','높아요·낮아요 힌트|힌트와 시도 횟수|힌트·다시 시작 버튼'),F('화면 색','민트·크림|연보라·크림|연하늘·흰색')],do:'한 화면으로 작동하는 초보자용 숫자 맞히기 웹앱을 만들어 주세요. 시작, 숫자 입력, 확인, 결과 메시지, 다시 시작을 크게 보여 주세요. 외부 서비스·로그인·권한 없이 실행되게 하고 잘못된 입력은 쉬운 문구로 안내하세요.'},
 '여행 경비 계산기':{sample:'교통비 + 식비 + 입장료',fields:[F('항목','교통비·식비·입장료|숙박비·교통비·식비|장보기·간식·교통비'),F('표시','총액만|총액과 1인당 금액|총액과 예산 차이'),F('화면 색','민트·크림|연보라·크림|연하늘·흰색')],do:'항목별 금액을 넣으면 총액을 즉시 보여 주는 웹앱을 만들어 주세요. 빈칸 처리와 숫자 범위를 안내하고, 금액에 원 단위와 천 단위 쉼표를 적용해 주세요. 결제나 외부 접속은 하지 마세요.'},
 '발표자료 3장':{sample:'제목·핵심 내용·다음 행동',fields:[F('발표 주제','나의 취미|동네 모임|작은 프로젝트 결과'),F('청중','수강생|가족|직장 동료'),F('디자인','진초록과 민트|남색과 크림|연보라와 흰색')],do:'발표 3장을 제목·핵심 내용·다음 행동 순서로 만들어 주세요. 장마다 문장 또는 항목은 3개 이하, 화살표나 카드로 관계를 보여 주고 글자가 잘 보이게 해 주세요.'}
 };
 const lessons={
 '3A':{title:'프로젝트 만들기',intro:'프로젝트에 지침을 한 번 넣고, 첫 대화는 따로 복사해요.',groups:[F('프로젝트 종류',Object.keys(proj).join('|'))],extra:t=>proj[t]?.topics??proj['식단 관리'].topics,tool:'gpt',sample:s=>proj[s['프로젝트 종류']]?.example??proj['식단 관리'].example,
 path:'ChatGPT 왼쪽 프로젝트 → 새 프로젝트 → 프로젝트 설정의 지침에 ① 붙여넣기 → 프로젝트 안 새 채팅에서 ② 보내기. 예제 자료는 필요할 때만 첨부하세요.',
 outputs:s=>{const t=s['프로젝트 종류'],p=proj[t]??proj['식단 관리'],args=p.topics.map(([n])=>n+': '+s[n]).join('\n');return [['① 프로젝트 지침 · 한 번 저장','당신은 ‘'+t+'’의 실습 도우미입니다. '+p.rule+'\n한국어로 쉽고 짧게, 확정한 정보와 제안을 구분하고 꼭 필요한 질문만 한 번에 하세요. 개인정보나 확인되지 않은 실적은 요구하거나 지어내지 마세요.'],['② 첫 대화 프롬프트 · 오늘 실행',t+'을(를) 시작하고 싶어요. 아래 조건과 내가 추가한 자료만 사용해 주세요.\n'+args+'\n추가 요청: '+s['추가 요청']+'\n프로젝트 지침에 맞춰 결과 초안을 보여 주세요.']];}},
 '3K':{title:'예약 작업 만들기',intro:'받고 싶은 내용·언제·얼마나 자주를 정하고, 만든 예약을 확인해요.',groups:[F('예약 주제',Object.keys(topics).join('|'))],extra:t=>[topics[t]??topics['아침 일정 브리핑'],F('받을 때','매일 아침|평일 아침|매일 저녁|다음 주 월요일 아침 한 번'),F('결과 형식','핵심 3줄|확인할 일 3개|한 줄과 쉬운 예시')],tool:'gpt',sample:s=>s['예약 주제']+' · '+s['받을 때']+' · '+s['결과 형식'],
 path:'ChatGPT에서 프롬프트를 붙여넣어 요청 → 예약이 만들어졌다는 확인 보기 → 예약 관리에서 다음 실행·반복·알림 확인. 무료는 아침·저녁 같은 시간대를 먼저 선택하세요. 실습 예약은 확인 후 일시 중지하거나 삭제해도 됩니다.',
 outputs:s=>[['예약 요청문 · ChatGPT에 붙여넣기','[역할] 일정을 명료하게 정리하고 실행 여부를 구분하는 예약 비서야.\n[상황] 반복되는 일을 놓치지 않도록 만들 거야.\n[예약 조건] 한국시간(Asia/Seoul) 기준 '+s['받을 때']+'에 ‘'+s['예약 주제']+'’ 예약 작업을 만들어 줘.\n내용: '+(Object.values(s)[1]||'내가 고른 내용')+'\n결과 형식: '+s['결과 형식']+'\n추가 요청: '+s['추가 요청']+'\n할 수 있는 시간대나 반복 주기를 먼저 확인하고, 반복인지 1회인지 및 다음 실행을 알려 줘. 확인할 수 없는 일정이나 정보는 지어내지 말고, 내가 허락하지 않은 메일 전송은 하지 마. 예약이 불가능하면 불가능하다고 말해 줘.']]},
 '3B':{title:'제미나이 캔버스 웹앱 만들기',intro:'문서의 한 부분만 고치거나, 눌러서 작동하는 작은 화면을 만들어요.',groups:[F('무엇을 만들까요?',Object.keys(canvas).join('|'))],extra:t=>canvas[t]?.fields??canvas['안내문·보고서 편집'].fields,tool:'gem',sample:s=>(canvas[s['무엇을 만들까요?']]??canvas['안내문·보고서 편집']).sample,
 path:'Gemini에서 입력창 도구 → Canvas(캔버스) 선택 → 요청문 붙여넣기 → 오른쪽 결과 확인. 웹앱은 미리보기에서 직접 클릭하고, 문서는 바뀐 부분과 그대로인 부분을 비교하세요.',
 outputs:s=>{const t=s['무엇을 만들까요?'],p=canvas[t]??canvas['안내문·보고서 편집'];return [['① 캔버스 제작 프롬프트','[역할] 초보자가 직접 눌러 확인할 수 있는 문서·웹앱 제작 코치야.\n[상황] 수강생이 '+t+'을(를) Gemini 캔버스에서 만들고 싶어요. [만들 일] '+p.do+'\n'+p.fields.map(([n])=>n+': '+s[n]).join('\n')+'\n추가 요청: '+s['추가 요청']],['② 디자인·부분 수정 프롬프트','지금 만든 결과물에서 제목·버튼·중요 정보가 먼저 보이게 고쳐 줘. 글자 대비를 높이고, 카드 사이 여백을 주고, 전화기 화면에서도 읽히게 해 줘. 내가 선택한 기능과 이미 확정된 날짜·수치·문서 구조는 그대로 유지해. 수정한 부분만 마지막에 세 줄로 알려 줘.']];}},
 '3L':{title:'Gemini 음악 만들기',intro:'가사를 먼저 만들고, 같은 소재로 가사 있는 노래와 배경음을 비교해요.',groups:[F('누구에게','가족|친구|나 자신|수강생'),F('사용 장면','여행 영상|감사 인사|수업 오프닝|작품 상영'),F('분위기·장르','따뜻한 발라드|밝은 팝|잔잔한 어쿠스틱|경쾌한 재즈'),F('악기','피아노|기타|우쿨렐레|스트링'),F('형식','가사 있는 노래|가사 없는 연주곡'),F('원하는 길이','짧게|30초 안팎|1분 안팎')],tool:'gem',sample:s=>s['사용 장면']+' · '+s['분위기·장르']+' · '+s['악기']+' · '+s['형식'],
 path:'먼저 가사를 만들고 필요한 경우 두 번째 요청문에 넣으세요. 음악 메뉴가 보이는 계정에서 생성해 듣고, 메뉴가 없으면 가사와 음악 기획안까지 완성합니다. 저장은 화면에 표시되는 형식으로 확인하세요.',
 outputs:s=>[['① 가사 요청문','‘'+s['누구에게']+'’ 전할 '+s['사용 장면']+'용 쉬운 가사를 만들어 줘. 1절 네 줄, 따라 하기 쉬운 후렴 두 줄, 핵심 메시지는 한 가지야. 추가 요청: '+s['추가 요청']],['② 음악 생성 요청문','용도: '+s['사용 장면']+'\n분위기와 장르: '+s['분위기·장르']+'\n주 악기: '+s['악기']+'\n형식: '+s['형식']+'\n길이: '+s['원하는 길이']+' (도구가 지원하는 범위)\n'+(s['형식']==='가사 없는 연주곡'?'보컬과 가사 없이 만들어 줘.':'가사가 첨부되면 그 문장을 바탕으로 짧은 노래를 만들어 줘.')+' 특정 가수나 기존 곡을 모방하지 말고, 시작과 끝이 자연스럽게 이어지게 해 줘.']]}
 };
 const r=ROUNDS[2];
 HOME_CODES[3]=HOME_CODES[3].filter(c=>c!=='3K');
 const index=r.blocks.findIndex(b=>b.code==='3A'),taskIndex=r.blocks.findIndex(b=>b.code==='3K');
 if(index>=0&&taskIndex>=0){const task=r.blocks.splice(taskIndex,1)[0];r.blocks.splice(r.blocks.findIndex(b=>b.code==='3A')+1,0,task);}
 r.blocks.forEach(b=>{const L=lessons[b.code];if(L){b.title=L.title;SHORT_LESSON[b.code]=L.title;}});
 const sceneOpts=[F('표정','원본 표정 유지|살짝 미소|밝게 웃기|차분한 표정'),F('손동작','원래 손 위치 유지|가볍게 손 흔들기|꽃 한 송이 들기|가방이 보이게 들기'),F('움직임·자세','원본 자세 유지|카메라 쪽으로 천천히 걸어오기|옆으로 산책하기|뒤돌아 가볍게 인사하기'),F('배경 연출','배경 그대로|흩날리는 벚꽃잎|햇살이 비치는 꽃길|잔잔한 눈송이|부드러운 노을|바람에 흔들리는 풀')];
 const old=render;
 function copy(txt,status,url){
  const p=navigator.clipboard?.writeText(txt);
  if(url){url=window.masanFollow(url,txt);window.open(url,'_blank','noopener,noreferrer');}
  if(p)p.then(()=>status.textContent=url?.includes('?q=')?'프롬프트를 함께 넘겼어요. 빈 화면이면 붙여넣으세요.':'복사했어요. 열린 AI 입력창에 붙여넣으세요.',()=>status.textContent='복사 권한이 없어요. 오른쪽 문장을 선택해 직접 복사하세요.');
  else status.textContent='오른쪽 문장을 직접 선택해 복사해 주세요.';
 }
 function block([name,items],initial,fn,i){
  const b=e('section','cfg-group '+['cfg-person','cfg-answer','cfg-source','cfg-emoji'][i%4]),label=e('label','',name),row=e('div','lab-picks'),input=e('input');input.type='text';input.value=initial??items[0];input.setAttribute('aria-label',name+' 직접 입력');
  const btns=items.map(x=>{const z=e('button','studio-chip',x);z.type='button';z.onclick=()=>{input.value=x;sync();};row.append(z);return [z,x];});
  const own=e('button','studio-chip','기타 · 직접 입력');own.type='button';own.onclick=()=>{input.focus();input.select();};row.append(own);
  const paint=()=>btns.forEach(([z,x])=>z.setAttribute('aria-pressed',String(input.value===x)));
  function sync(){paint();fn(input.value||items[0]);}
  input.oninput=sync;paint();b.append(label,row,input);return b;
 }
 function canvasDemo(host,t){
  if(t==='체크리스트 웹앱'){
   const row=e('div','lab-picks'),items=e('div','lab-picks'),inp=e('input'),add=e('button','studio-chip','할 일 추가'),count=e('p','muted');
   inp.setAttribute('aria-label','체크리스트 할 일');inp.placeholder='예: 연습 사진 준비';add.type='button';
   const sync=()=>{const xs=[...items.querySelectorAll('input')];count.textContent='완료 '+xs.filter(q=>q.checked).length+' / '+xs.length;};
   function append(s){const l=e('label','studio-chip'),c=e('input'),remove=e('button','studio-chip','삭제'),line=e('div','lab-picks');c.type='checkbox';remove.type='button';remove.setAttribute('aria-label',s+' 삭제');c.onchange=sync;l.append(c,document.createTextNode(' '+s));remove.onclick=()=>{line.remove();sync();};line.append(l,remove);items.append(line);sync();}
   add.onclick=()=>{if(inp.value.trim()){append(inp.value.trim());inp.value='';}inp.focus();};inp.onkeydown=x=>{if(x.key==='Enter'){x.preventDefault();add.click();}};
   row.append(inp,add);host.append(e('p','muted','직접 눌러 보는 웹앱 예시'),row,items,count);append('실습용 사진 준비');append('완성 파일 저장');return;
  }
  if(t!=='숫자 맞히기 게임'&&t!=='여행 경비 계산기')return;
  const row=e('div','lab-picks'),msg=e('p','muted','');
  if(t==='여행 경비 계산기'){
   const labels=['교통비','식비','입장료'], inputs=labels.map((label,i)=>{const x=e('input');x.type='number';x.min='0';x.setAttribute('aria-label',label);x.placeholder=label;x.value=[10000,12000,3000][i];x.oninput=upd;row.append(x);return x;});
   function upd(){msg.textContent='예시 합계: '+inputs.reduce((a,x)=>a+Math.max(0,Number(x.value)||0),0).toLocaleString('ko-KR')+'원';}upd();
  }else{
   const x=e('input');x.type='number';x.min=1;x.max=10;x.placeholder='1~10';x.setAttribute('aria-label','숫자 게임 답');
   const hit=e('button','studio-chip','숫자 확인'),reset=e('button','studio-chip','다시 시작');hit.type=reset.type='button';let answer=7,attempt=0;
   hit.onclick=()=>{const v=Number(x.value);if(!Number.isInteger(v)||v<1||v>10){msg.textContent='1부터 10까지 숫자를 넣으세요.';return;}attempt++;msg.textContent=(v===answer?'정답!':v<answer?'더 큰 수예요.':'더 작은 수예요.')+' · 시도 '+attempt+'회';};
   reset.onclick=()=>{attempt=0;x.value='';answer=1+Math.floor(Math.random()*10);msg.textContent='새 숫자를 정했어요.';};row.append(x,hit,reset);
  }
  host.append(e('p','muted','교육용 미리보기 · 캔버스가 생성한 화면이 아닌 예시'),row,msg);
 }
 function renderLab(d,b,L){
  d.replaceChildren(e('h2','',L.title),e('p','muted',L.intro));
  const desk=e('div','click-studio lab-desk'),left=e('section','studio-choice'),right=e('section','studio-prompt');desk.append(left,right);d.append(desk);
  const bankKey='masan-guide3:'+b.code;let saved={};try{saved=JSON.parse(localStorage.getItem(bankKey)||'{}');}catch{}
  const primary=L.groups.length===1?L.groups[0][0]:null;
  const detail=e('div'),show=e('section','usecard'), path=e('div','usecard'), output=e('div'), status=e('p','muted','');
  path.append(e('b','','누르는 순서'),e('p','',L.path));
  if(b.code==='3K'){const a=e('a','','예약 작업 공식 도움말');a.href='https://help.openai.com/ko-kr/articles/10291617-scheduled-tasks-in-chatgpt';a.target='_blank';a.rel='noopener';path.append(a);}
  if(b.code==='3B'){const a=e('a','','Gemini 캔버스 공식 도움말');a.href='https://support.google.com/gemini/answer/16047321?hl=ko';a.target='_blank';a.rel='noopener';path.append(a);}
  left.append(detail);right.append(output,status,show);
  function paintFields(){
   detail.replaceChildren();const fields=[...L.groups,...(L.extra?.(saved[primary]??L.groups[0][1][0])??[]),F('추가 요청','추가 요청 없음')];
   const s=Object.fromEntries(fields.map(([n,items])=>[n,saved[n]??items[0]]));
   function update(rebuild){
    try{localStorage.setItem(bankKey,JSON.stringify(saved));}catch{}
    if(rebuild){paintFields();return;}
    show.replaceChildren(e('b','','결과 예시'),e('p','',L.sample(s)));
    if(b.code==='3B')canvasDemo(show,s['무엇을 만들까요?']);
    const target=L.tool==='gpt'?'https://chatgpt.com/':'https://gemini.google.com/';
    output.replaceChildren(...L.outputs(s).map(([title,text],i)=>{
     const x=e('section','usecard'),pre=e('pre','prompt',text);pre.style.whiteSpace='pre-wrap';
     const row=e('div','prompt-actions'),cb=e('button','btn ghost',b.code==='3A'&&i===0?'지침 복사':'프롬프트 복사'),op=e('button','btn','복사하고 '+(L.tool==='gpt'?'ChatGPT':'Gemini')+' 열기');
     cb.type=op.type='button';cb.onclick=()=>copy(pre.textContent,status);op.onclick=()=>copy(pre.textContent,status,target);const ch=e('button','btn','ChatGPT'),ge=e('button','btn','제미나이');ch.type=ge.type='button';ch.onclick=()=>copy(pre.textContent,status,'https://chatgpt.com/');ge.onclick=()=>copy(pre.textContent,status,'https://gemini.google.com/');cb.textContent='복사';row.append(cb,ch,ge);x.append(row,e('b','',title),pre);return x;
    }));
   }
   fields.forEach((f,i)=>detail.append(block(f,s[f[0]],x=>{saved[f[0]]=s[f[0]]=x;update(f[0]===primary&&f[1].includes(x));},i)));
   update(false);
  }
  paintFields();
 }
 function photoChoices(d,b){
  const left=d.querySelector('.studio-choice'),right=d.querySelector('.studio-prompt');if(!left||!right)return;
  const box=e('details','usecard'),extra=e('div','usecard');box.append(e('summary','','내 사진이라면 · 표정·동작·배경 연출 고르기'));
  const s=Object.fromEntries(sceneOpts.map(([n,x])=>[n,x[0]]));
  const pre=e('pre','prompt');pre.style.whiteSpace='pre-wrap';
  const copyBtn=e('button','btn ghost','인물 연출 프롬프트 복사'),op=e('button','btn','복사하고 ChatGPT 열기'),status=e('p','muted','');copyBtn.type=op.type='button';
  const readPrompt=()=>{const n=d.querySelector('.studio-live,#prompt');return (n?.value||n?.textContent||'').trim()||'첨부한 내 사진을 바탕으로 새로운 장면을 만들어 줘.';};
  const update=()=>{pre.textContent=readPrompt()+'\n\n[첨부한 내 사진으로 인물 연출]\n내가 함께 첨부한 사진의 얼굴 생김새와 정체성은 유지해 줘. 원본을 유지한다고 선택한 부분은 바꾸지 마. 다음 선택은 앞의 서로 다른 조건보다 우선해 적용해 줘.\n'+Object.entries(s).map(([n,x])=>n+': '+x).join('\n')+'\n머리와 손이 부자연스럽게 잘리지 않게 하고, 장면을 가리는 글자는 넣지 마.';};
  sceneOpts.forEach((f,i)=>box.append(block(f,s[f[0]],x=>{s[f[0]]=x;update();},i)));left.append(box);
  copyBtn.onclick=()=>{update();copy(pre.textContent,status);};op.onclick=()=>{update();copy(pre.textContent,status,'https://chatgpt.com/');};
  const out=e('details','usecard');out.append(e('summary','','내 사진 연출 프롬프트'),pre,copyBtn,op,status);right.append(out);
  box.addEventListener('toggle',()=>{out.open=box.open;update();});left.addEventListener('click',()=>queueMicrotask(update));left.addEventListener('input',()=>queueMicrotask(update));update();
 }
 render=function(){
  old();if(view.tab!=='home'||view.r<0)return;
  const b=ROUNDS[view.r]?.blocks[view.b],d=document.querySelector('#lesson-panel .det');if(!b||!d)return;
  if(view.r===2&&lessons[b.code])renderLab(d,b,lessons[b.code]);
  if(b.code==='1N'||b.code==='6UX2')photoChoices(d,b);
  if(b.code==='1K'||b.code==='5R2'){
   const host=d.querySelector('.studio-prompt')||d;
   const panel=e('section','usecard'),link=e('a','btn gold','해외 배경 사진 ZIP 받기 · 9장');
   link.href='assets/travel-backgrounds.zip';link.download='해외_여행지_배경사진_9장.zip';
   panel.append(e('b','','여행지 연습 사진'),e('p','muted',b.code==='5R2'?'같은 배경 사진을 선택할 수 있어요. 내 사진을 1번에 올리고, 여행지 사진은 필요할 때만 2번에 첨부하세요.':'ZIP 압축을 풀고 ChatGPT에 내 사진을 1번, 고른 여행지 사진을 2번으로 첨부하세요. 실제 위치 대신 연습용 배경으로 사용해요.'),link);
   host.prepend(panel);
  }
 };
 render();
})();
(()=>{
 const d2=ROUNDS[1],d3=ROUNDS[2],at=d2.blocks.findIndex(b=>b.code==='2N'),design=at<0?null:d2.blocks.splice(at,1)[0];
 if(design)d3.blocks.splice(d3.blocks.findIndex(b=>b.code==='3B')+1,0,design);
 for(const round of ROUNDS)round.blocks=round.blocks.filter(b=>!isHomeBlock(round.n,b.code));
 const day1=ROUNDS[0],order=['1O','1XMAS','1N','1K','1A','1P','1M'];
 const first=day1.blocks.filter(b=>order.includes(b.code)).sort((a,b)=>order.indexOf(a.code)-order.indexOf(b.code));
 day1.blocks.splice(0,day1.blocks.length,...first,...day1.blocks.filter(b=>!order.includes(b.code)));
 roundMenu=function(R){
  const current=R.blocks.map((b,i)=>({b,i}));
  return '<div class="round-choices"><div class="lesson-tabs" role="tablist" aria-orientation="vertical" aria-label="만들기 실습">'+current.map(({b,i},j)=>'<button type="button" role="tab" id="lesson-tab-'+i+'" aria-controls="lesson-panel" aria-selected="'+String(i===view.b)+'" class="li'+(i===view.b?' on':'')+'" aria-pressed="'+String(i===view.b)+'" title="'+esc(b.title)+'" onclick="goBlock('+i+')"><span class="lnum">실습 '+(j+1)+'</span> <span class="topic-title">'+esc(SHORT_LESSON[b.code]||b.title.split(/[·:]/)[0].trim())+'</span></button>').join('')+'</div></div>';
 };
 roundTitle=function(R,B){const i=R.blocks.findIndex(b=>b.code===B.code);return '실습 '+(i+1);};
 view.b=0;
 render();
})();
(()=>{
 const E=(tag,cls,t)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(t)x.textContent=t;return x;};
 const A=(label,href)=>{const x=E('a','btn ghost',label);x.href=href;x.target='_blank';x.rel='noopener noreferrer';return x;};
 const profiles={
 '정지 이모티콘':{style:['둥글고 폭신한 3D 스티커','선이 분명한 클레이 캐릭터','따뜻한 수채화 스티커'],layout:'1:1 정사각형. 정면 가슴 위 중심 구도, 캐릭터 한 명이 화면의 약 70%를 차지하게 하고 테두리 15%를 비워 둬. 밝은 외곽선과 잘 읽히는 표정으로 작은 채팅 화면에서도 알아보기 쉽게 해 줘.'},
 '안부 이미지 카드':{style:['자연광 실사풍','맑은 수채화','따뜻한 종이 질감'],layout:'가로 카드 한 장. 인물이나 오브제를 왼쪽 60%에 배치하고, 오른쪽은 밝고 깨끗하게 비워 둬. 나중에 인사말을 직접 넣을 자리야.'},
 '내 사진 캐릭터':{style:['원본 특징을 살린 3D 캐릭터','부드러운 웹툰풍','자연광 실사풍'],layout:'첨부한 본인 사진을 기준으로 얼굴 생김새·인상·머리 모양과 옷을 유지해 줘. 선택한 표정과 동작만 가볍게 바꾸고 체형이나 나이, 피부색을 과도하게 바꾸지 마. 1:1 상반신 구도, 머리와 손끝이 잘리지 않게 해 줘.'}
 };
 const base=[
  ['무엇을 만들까요?',Object.keys(profiles)],['보낼 사람',['친구','가족','수강생','직장 동료']],
  ['캐릭터·소재',['눈사람','목도리 두른 펭귄','장난꾸러기 고양이','내가 첨부한 사진 속 나']],
  ['표정',['살짝 미소','활짝 웃기','깜짝 놀란 표정','쑥스럽게 웃기']],
  ['손동작·자세',['한 손으로 작게 인사','두 손으로 하트','선물 상자 내밀기','웃으며 가볍게 고개 인사']],
  ['배경',['밝은 크림 단색','노을이 드는 창가','연한 하늘색과 눈송이','벚꽃잎이 흩날리는 길']],
  ['함께 보낼 말',['오늘도 잘했어요!','고마워요!','따뜻한 연말 보내요','오늘도 응원해요!']]
 ];
 const colors=['cfg-person','cfg-answer','cfg-unknown','cfg-source','cfg-emoji'];
 const appTitle='카카오톡 이미지';
 const gpt='https://chatgpt.com/',gem='https://gemini.google.com/';
 function clipboard(txt,msg,url){
  let task;try{task=navigator.clipboard.writeText(txt);}catch{}
  if(url){url=window.masanFollow(url,txt);window.open(url,'_blank','noopener,noreferrer');}
  if(task)task.then(()=>msg.textContent=url?'복사했어요. 열린 AI 채팅창에 붙여넣으세요.':'복사했어요. 카카오톡 채팅 탭 위 ‘ChatGPT’에 붙여넣으세요.',()=>msg.textContent='복사 권한이 없어요. 아래 문장을 직접 선택해 복사하세요.');
  else msg.textContent='아래 문장을 직접 선택해 복사하세요.';
 }
 function result(out){
  const box=E('section','usecard'),bar=E('div','prompt-actions'),msg=E('p','muted','버튼을 누르면 현재 문장이 복사됩니다. 카카오톡 실습은 카카오톡 앱에 붙여넣으세요.');
  const label=E('b','','선택이 바로 반영되는 프롬프트'),pre=E('pre','prompt');
  pre.tabIndex=0;pre.setAttribute('aria-label','현재 프롬프트');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:340px;overflow:auto;margin-top:8px';
  [['복사',null],['ChatGPT',gpt],['제미나이',gem]].forEach(([t,url],i)=>{
   const b=E('button',i?'btn':'btn ghost',t);b.type='button';b.onclick=()=>clipboard(pre.textContent,msg,url);bar.append(b);
  });
  box.append(bar,label,pre,msg);out.prepend(box);return {box,label,pre};
 }
 function phoneImage(d){
  const oldExample=d.querySelector('.studio-example')||d.querySelector('.learn-preview');
  d.replaceChildren(E('h2','',appTitle),E('p','muted','카카오톡 채팅에 보낼 정지 이모티콘·안부 카드·내 사진 캐릭터 중 한 장을 만듭니다.'));
  const desk=E('div','click-studio lab-desk'),left=E('section','studio-choice'),right=E('section','studio-prompt');desk.append(left,right);d.append(desk);
  const toolbar=result(right),demo=E('section','usecard'),demoText=E('p');
  demo.append(E('b','','예시와 완성 기준'),demoText);
  if(oldExample)demo.append(oldExample);
  demo.append(E('p','muted','그림 한 장이 나왔나요? 같은 사람인지, 손이 자연스러운지, 작은 채팅창에서도 표정이 보이는지 확인하세요. 글자는 이미지에 억지로 넣기보다 카카오톡 메시지로 따로 보내면 또렷해요.'));
  right.append(demo);
  const stateKey='masan-kakao-image-choices';let s={};try{s=JSON.parse(localStorage.getItem(stateKey)||'{}');}catch{}
  function update(){
   try{localStorage.setItem(stateKey,JSON.stringify(s));}catch{}
   const p=profiles[s['무엇을 만들까요?']]||profiles['정지 이모티콘'];
   const kind=s['무엇을 만들까요?'];
   toolbar.pre.textContent='[수업 실습 · 카카오톡에서 쓸 '+kind+' 1장]\n'+s['보낼 사람']+'에게 보낼 그림 한 장을 직접 생성해 줘. 글로만 설명하거나 여러 장을 한 화면에 붙이지 마.\n\n[대상과 표현]\n소재: '+s['캐릭터·소재']+'\n화풍: '+s['그림체']+'\n표정: '+s['표정']+'\n동작: '+s['손동작·자세']+'\n배경: '+s['배경']+'\n\n[구도·가독성]\n'+p.layout+' 배경과 얼굴의 명암을 분리하고, 글자·테두리 장식·로고로 얼굴이나 손을 가리지 마.\n\n[인사 문구]\n그림에 글자를 굽지 말고, 채팅에 따로 붙일 문장을 한 줄만 줘: “'+s['함께 보낼 말']+'”\n\n[검수]\n캐릭터는 1명만, 작은 크기에서도 표정과 동작이 읽히게, 복잡한 배경·워터마크 없이. 내가 더 붙인 조건: '+s['추가 조건']+'.';
   demoText.textContent=s['캐릭터·소재']+'가 '+s['표정']+'로 '+s['손동작·자세']+'하는 '+kind+' 예시. 보내는 문구는 “'+s['함께 보낼 말']+'”.';
  }
  function build(){
   left.replaceChildren();
   const type=s['무엇을 만들까요?']||base[0][1][0],p=profiles[type]||profiles['정지 이모티콘'];
   const rows=[...base.slice(0,3),['그림체',p.style],...base.slice(3),['추가 조건',['추가 조건 없음']]];
   for(let i=0;i<rows.length;i++){
    const [key,choices]=rows[i];if(!s[key])s[key]=choices[0];
    const box=E('section','cfg-group '+colors[i%colors.length]),name=E('label','',key),line=E('div','lab-picks'),inp=E('input');inp.value=s[key];inp.setAttribute('aria-label',key+' 직접 입력');
    const draw=()=>btns.forEach(([val,b])=>b.setAttribute('aria-pressed',String(val===s[key])));
    const btns=choices.map(val=>{const b=E('button','studio-chip',val);b.type='button';b.onclick=()=>{inp.value=val;s[key]=val;if(i===0){delete s['그림체'];build();}else{draw();update();}};line.append(b);return[val,b];});
    const direct=E('button','studio-chip','기타 · 직접 입력');direct.type='button';direct.onclick=()=>{inp.focus();inp.select();};line.append(direct);
    inp.oninput=()=>{s[key]=inp.value;draw();update();};box.append(name,line,inp);left.append(box);draw();
   }
   update();
  }
  build();
 }
 function xmas(d){
  const oldOut=d.querySelector('.studio-prompt'),oldIn=d.querySelector('.studio-choice');if(!oldOut||!oldIn)return;
  // Keep the original interactive GIF example and file conversion unchanged.
  const blocks=[...oldOut.children],firstExample=blocks.find(x=>x.querySelector('img')),maker=blocks.find(x=>x.querySelector('input[type=file]'));
  oldOut.replaceChildren();
  const toolbar=result(oldOut),stages=E('div','lab-picks');
  toolbar.box.insertBefore(stages,toolbar.pre);
  let mode=0;
  const btns=['① 기준 컷','② 움직임 컷'].map((label,i)=>{const b=E('button','studio-chip',label);b.type='button';b.onclick=()=>{mode=i;draw();};stages.append(b);return b;});
  const fields=()=>Object.fromEntries([...oldIn.querySelectorAll('input[aria-label]')].map(x=>[x.getAttribute('aria-label').replace(' 직접 입력',''),x.value.trim()]));
  function draw(){
   btns.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
   const q=fields(),v=(k,z)=>q[k]||z;
   const c=v('캐릭터','산타 모자를 쓴 눈사람'),w=v('움직임','오른손 살짝 흔들기'),style=v('그림체','폭신한 3D 스티커'),bg=v('배경','연한 아이보리 단색'),msg=v('인사말','메리 크리스마스!');
   toolbar.label.textContent=mode?'② 같은 대화에서 2·3컷 더 만들기':'① 카카오톡에 붙여넣을 기준 컷 프롬프트';
   toolbar.pre.textContent=mode
   ?'[이전 결과를 이어 만들기]\n같은 대화에서 방금 만든 1컷의 인물을 참고해 ‘'+c+'’의 얼굴·모자·표정 특징·옷·색·배경('+bg+')·카메라와 1:1 크기를 고정해 줘. 첫 이미지와 같은 위치·여백을 유지해.\n\n[변경하는 건 한 가지]\n동작: '+w+'. 2컷은 움직임이 가장 뚜렷한 순간, 3컷은 처음 자세로 돌아가기 직전이야. 캐릭터를 확대하거나 다른 오브제를 추가하지 마.\n\n[파일]\n2컷·3컷은 각자 독립 이미지로 생성해 줘. 한 번에 한 장만 되면 2컷 먼저 만들고, 내가 “같은 조건으로 3컷”이라고 하면 이어서 만들어. 글자·합성 격자·워터마크는 넣지 마.\n\n[수강생 확인]\n세 컷의 얼굴·장식 크기와 색이 같고, 바뀐 건 동작뿐인지 확인해.'
   :'[결과물]\n카카오톡에 보낼 크리스마스 이모티콘 3컷 중 첫 번째 기준 그림을 이미지 한 장으로 만들어 줘. 3장 콜라주나 설명만 주지 말고 지금은 기준 컷 1장만 만들어.\n\n[내가 고른 설정]\n상황: '+v('상황','친구에게 크리스마스 인사')+'\n캐릭터: '+c+'\n그림체: '+style+'\n배경: '+bg+'\n다음 컷 움직임: '+w+'\n\n[기준 컷 규격]\n정면 상반신, 1:1 화면, 캐릭터 한 명. 작은 채팅창에서 잘 보이게 얼굴을 선명하게 하고, 모자·손·소품이 잘리지 않도록 15% 여백을 남겨. 다음 컷에서 동작할 방향에 공간을 두고, 첫 컷은 움직이기 직전의 준비 자세로 그려. 배경은 단정하게 유지하고 글자·로고·워터마크를 넣지 마.\n\n[채팅에 함께 보낼 문구]\n그림에 넣지 말고 한 줄만 따로 써 줘: “'+msg+'”';
  }
  oldIn.addEventListener('input',()=>queueMicrotask(draw));oldIn.addEventListener('click',()=>queueMicrotask(draw));draw();
  if(firstExample)oldOut.append(firstExample);
  if(maker)oldOut.append(maker);
 }
 const prior=render;
 render=function(){
  prior();
  if(view.tab!=='home'||view.r!==0)return;
  const code=ROUNDS[0].blocks[view.b]?.code,d=document.querySelector('#lesson-panel .det');if(!d)return;
  if(code==='1O')phoneImage(d);
  if(code==='1XMAS')xmas(d);
 };
 render();
})();
(()=>{
 const e=(t,c,s)=>{const n=document.createElement(t);if(c)n.className=c;if(s)n.textContent=s;return n;};
 const F=(n,s)=>[n,s.split('|')];
 const C={
  '모집 카드뉴스':{role:'수강 신청을 돕는 모집 홍보 디자이너',special:[F('필수 안내','대상·일시·장소·신청 방법|대상·준비물·문의처|프로그램·참여 방법·마감일'),F('마지막 행동','신청 방법 안내|자세한 내용 확인|문의 방법 안내')],flow:'첫 장은 누구를 위한 모집인지 한눈에 보여 줘. 중간 장은 어떤 활동을 하는지 실제 예시 하나와 일정·장소를 보여 줘. 마지막 장은 신청 방법 한 가지를 크게 보여 줘.'},
  '활동 후기':{role:'활동을 사실에 근거해 기록하는 카드뉴스 편집자',special:[F('강조할 내용','활동 전후 변화|가장 기억나는 한 장면|참여자 소감'),F('마지막 행동','다음 활동 예고|감사 인사|안내 페이지 확인')],flow:'표지는 무엇을 했는지와 실제 기록 사진을 보여 줘. 중간 장은 활동 흐름과 확인된 인용만 적고, 마지막 장은 감사나 확인된 다음 일정으로 끝내 줘.'},
  '행사 안내':{role:'행사 정보를 쉽게 정리하는 시각 안내 디자이너',special:[F('강조할 정보','일시와 장소|찾아가는 길|관람·참여 방법'),F('마지막 행동','일정 저장|장소 확인|참여 방법 확인')],flow:'첫 장은 행사 이름과 핵심 정보, 중간 장은 참여하면 하는 일, 마지막 장은 접근 방법과 준비 사항을 보여 줘.'},
  '감사 카드':{role:'따뜻한 감사 메시지를 만드는 카드 디자이너',special:[F('감사 대상','함께한 수강생|자원봉사자|도와준 동료'),F('마지막 행동','감사 한 문장|다음에 다시 만나요|함께한 사진 보기')],flow:'첫 장에서 고마운 대상을 밝히고, 중간에 실제로 도움받은 일을 한 가지, 마지막에 짧은 인사를 보여 줘.'}
 };
 const I={
  '여행 화보':{s:[F('배경','교토 벚꽃길|파리 노을|산토리니 바다|제주 들꽃길'),F('표정','살짝 미소|환하게 웃기|편안한 표정'),F('동작','카메라 쪽으로 걸어오기|뒤돌아 가볍게 손 흔들기|창가에서 바깥 보기'),F('빛과 장식','흩날리는 꽃잎과 자연광|따뜻한 노을|잔잔한 눈송이')],note:'여행지 풍경은 알아볼 수 있게 두고 인물과 배경의 빛 방향을 맞춰. 걸어오는 동작이면 앞쪽 바닥을 남기고 발이 잘리지 않게 해.'},
  '미래 직업 포스터':{s:[F('하고 싶은 일','강의하기|작은 가게 운영|상담하기|사진작가'),F('장면','일하는 순간|청중에게 설명하는 순간|완성 작품 소개'),F('포스터 스타일','잡지 화보|영화 포스터|따뜻한 실사'),F('표정','차분한 자신감|살짝 미소|환한 웃음')],note:'직무가 행동과 소품에서 읽히게 하고 실제 기관에 재직한 것처럼 회사명·증명 도장·인증 로고를 만들지 마.'},
  '응원엽서':{s:[F('누구에게','나 자신|첫 면접을 앞둔 친구|가족|수강생'),F('배경','빛 드는 창가|꽃길|바닷가|차분한 실내'),F('연출','오른쪽에 넓은 글자 여백|위쪽 제목 자리|아래 한 줄 여백'),F('분위기','따뜻한 실사|잔잔한 수채화|밝은 필름풍')],note:'인물이 필요하지 않으면 풍경과 소품으로 감정을 전달해. 문구는 이미지 안에 그려 넣지 말고, 선택한 쪽에 읽기 쉬운 여백을 남겨.'}
 };
 const P={
 '식단 관리':{role:'집에 있는 재료와 시간을 기준으로 식사 계획을 돕는 생활 식단 코치',f:[F('재료','두부·달걀·양파|닭고기·당근·양배추'),F('인원·끼니','1인 저녁|2인 아침|3인 저녁'),F('우선 조건','20분 안에 조리|있는 재료 우선|장보기 최소화')],src:['집에 있는 재료 메모','피할 재료 목록','일주일 식단표 예시'],rule:'한 끼 메뉴→재료와 분량→조리 순서→재료 대체 순서로 써. 알레르기가 확인되지 않으면 필요한 경우에만 짧게 묻고, 치료나 감량을 보장하지 마.'},
 '생활 운동':{role:'초보자의 걷기와 가벼운 활동 계획을 돕는 생활 운동 코치',f:[F('운동','걷기|의자 스트레칭|가벼운 실내 운동'),F('시간','10분|20분|30분'),F('장소','집|동네 공원|실내 체육관')],src:['가능한 시간 메모','선호 운동 목록','주간 활동 기록표'],rule:'준비→본운동→정리와 호흡 팁 한 가지를 제시해. 통증이나 불편이 있으면 무리하지 않도록 범위를 좁혀.'},
 '힐링 여행':{role:'이동 부담이 적은 일정을 짜는 여행 기획자',f:[F('지역','경주|제주|부산|창원 근교'),F('동행','친구|부모님|혼자'),F('중요 조건','걷는 거리 줄이기|동네 카페|대중교통으로 이동')],src:['가고 싶은 장소 목록','이동 수단 메모','내 일정·예산표'],rule:'이동→일정→휴식→대안 순서로 써. 영업시간·요금은 확인된 자료만 쓰고 불분명하면 표시해.'},
 '우리 가게 홍보 이미지':{role:'가게와 동네 모임의 시각 홍보물을 만드는 디자인 전문가',f:[F('만들 결과물','우리 가게 홍보 이미지|인포그래픽|포스터|4컷 웹툰|이모티콘'),F('주제','신메뉴 소개|행사 모집|가게 이야기|손님에게 감사 인사'),F('사용처','인스타 피드 4:5|카카오톡 1:1|A4 인쇄|홈페이지 배너 16:9'),F('스타일','따뜻한 실사|선명한 색과 큰 글자|깔끔한 정보 디자인|귀여운 캐릭터')],src:['가게 소개 한 장','사용 허락받은 사진','확정 행사 메모','로고와 사용 색상'],rule:'사용자가 고른 결과물만 만든다. 홍보 이미지=제목·대표 사진·매력 한 가지, 인포그래픽=확인된 숫자·단계·출처, 포스터=큰 제목·대상·일시·신청, 웹툰=상황·문제·전환·마무리 4컷, 이모티콘=같은 캐릭터의 다른 표정과 몸짓. 한글이 깨지면 무문자 배경과 넣을 문구를 따로 줘. 허락받지 않은 로고·사진은 넣지 말고 확인되지 않은 가격·날짜·주소는 [확인 필요].'},
 '블로그·홈페이지 홍보':{role:'같은 소식의 사실을 유지하며 블로그와 홈페이지에 맞게 쓰는 홍보 편집자',f:[F('소식 유형','가게 소개|신메뉴 안내|동네 행사 후기|수업 모집'),F('운영 채널','블로그와 홈페이지|블로그만|홈페이지만'),F('첫 독자','처음 방문하는 손님|동네 주민|참가 희망자')],src:['가게·모임 소개','사용 허락받은 활동 사진','확정 일정과 장소','이전 게시 글 예시'],rule:'프로젝트 지침에는 반복해서 쓸 말투와 채널별 서식을 저장한다. 블로그는 이야기와 사진 설명, 홈페이지는 제목·요약·일정·신청을 우선한다. 실제 새 사진과 메모로 채널별 초안을 만드는 실습은 4회차에서 이어 간다. 초안만 만들고 게시하지 마.'},
 '반복 업무보고서':{role:'반복 업무를 서식에 맞게 정리하는 보고서 작성 전문가',f:[F('종류','주간 업무보고|교육 진행 보고|행사 운영 보고'),F('현재 상황','신청 접수|자료 준비|후속 연락'),F('형식','첨부 서식 그대로|업무·진행·다음 할 일|표와 요약 3줄')],src:['회사 빈 서식','개인정보를 뺀 이전 보고서','이번 업무 메모'],rule:'첨부 서식의 항목·순서·표를 그대로 유지해. 확인·진행·미정을 나누고 누락 수치와 날짜는 만들지 마.'}
 };
 const clr=['cfg-person','cfg-answer','cfg-unknown','cfg-source','cfg-emoji'];const gpt='https://chatgpt.com/',gem='https://gemini.google.com/';
 function button(text,css,fn){let x=e('button',css,text);x.type='button';x.onclick=fn;return x;}
 function openCopy(text,status,url){let p;try{p=navigator.clipboard.writeText(text);}catch{}if(url){url=window.masanFollow(url,text);window.open(url,'_blank','noopener,noreferrer');}if(p)p.then(()=>status.textContent=url?.includes('?q=')?'프롬프트를 함께 넘겼어요. 빈 화면이면 붙여넣으세요.':'복사했어요. AI 입력창에서 붙여넣으세요.',()=>status.textContent='복사 권한이 없어 아래 문장을 직접 복사해 주세요.');else status.textContent='아래 문장을 직접 복사해 주세요.';}
 function build(d,code){
  const card=code==='1A',project=code==='3A',image=!card&&!project,title=card?'카드뉴스 만들기':project?'프로젝트 만들기':'이미지 만들기';
  const kinds=card?C:project?P:I, kindKey='무엇을 만들까요?'; const demo=d.querySelector('.studio-example,.learn-preview');
  if(image)d.querySelectorAll('details').forEach(x=>{if(x.firstElementChild?.textContent?.includes('내 사진이라면'))x.remove();});
  d.replaceChildren(e('h2','',title));
  const columns=e('div','click-studio lab-desk'),left=e('div','studio-choice'),right=e('div','studio-prompt');columns.append(left,right);d.append(columns);
  const text=e('textarea','studio-live');text.rows=15;text.setAttribute('aria-label','선택에 맞춘 프롬프트 또는 지침');
  const top=e('section','usecard'),bar=e('div','prompt-actions'),st=e('p','muted',''),head=e('b','','오른쪽 결과 · 선택 즉시 반영'),stageBox=e('div','lab-picks'),demoBox=e('section','usecard'),demoP=e('p'),dire=e('p','muted','');
  bar.append(button('복사','btn ghost',()=>openCopy(text.value,st)),button('ChatGPT','btn',()=>openCopy(text.value,st,gpt)),button('제미나이','btn',()=>openCopy(text.value,st,gem)));
  top.append(bar,stageBox,head,text,st);right.append(top);
  demoBox.append(e('b','','따라 하기와 완성 기준'),demoP,dire);if(demo)demoBox.append(demo);right.append(demoBox);
  let stage=0,kind=Object.keys(kinds)[0],values={},chosen=new Set();
  function pick(n,key,arr,rerender){
   const x=e('section','cfg-group '+clr[n%5]),label=e('label','',n+' · '+key),row=e('div','lab-picks'),inp=e('input');inp.value=values[key]??arr[0]??'';values[key]=inp.value;inp.setAttribute('aria-label',key+' 직접 입력');
   const choices=arr.map(v=>{const b=button(v,'studio-chip',()=>{if(key===kindKey){kind=v;values={[kindKey]:v};chosen.clear();stage=0;updateFields();}else{inp.value=v;changed();}});row.append(b);return [v,b];});
   row.append(button('기타 · 직접 입력','studio-chip',()=>{inp.focus();inp.select();}));x.append(label,row,inp);left.append(x);
   function changed(){values[key]=inp.value;paint();rerender();}
   function paint(){choices.forEach(([v,b])=>b.setAttribute('aria-pressed',String(inp.value===v)));}
   inp.oninput=changed;paint();
  }
  function updateFields(){
   left.replaceChildren();pick(1,kindKey,Object.keys(kinds),paint);
   let a;
   if(card)a=[F('읽는 사람','동네 주민|수강생|직장 동료|가족'),...C[kind].special,F('어느 시기에 쓰나요?','상시|봄·새 학기|여름|가을|겨울·연말|명절'),F('장수','1장|2장|3장|4장'),F('첫 장 유형','공감 한 줄|질문형 제목|후기 사진형|핵심 숫자 3가지'),F('말투','따뜻하고 다정하게|밝고 신나게|차분하고 믿음직하게|쉽고 짧게'),F('사진 배치','한 장 크게|두 장 비교|사진보다 정보 중심'),F('색·분위기','크림과 진초록|청록과 코랄|연보라와 흰색'),F('비율','정사각형 1:1|세로 4:5|가로 16:9'),F('사진 출처','직접 올린 사진|실습용 가상 장면|사진 없이 디자인')];
   if(image)a=[...I[kind].s,F('내 사진 사용','내 사진을 함께 첨부|참고 사진 없이 새로 만들기'),F('비율','세로 4:5|정사각형 1:1|가로 16:9')];
   if(project)a=P[kind].f;
   a.forEach(([k,opts],i)=>pick(i+2,k,opts,paint));let i=a.length+2;
   if(project){const q=e('section','cfg-group cfg-source');q.append(e('label','',i+++' · 실제로 넣을 자료만 체크'));
    for(const source of P[kind].src){const label=e('label',''),c=e('input');c.type='checkbox';c.style.cssText='width:auto;margin-right:7px';c.checked=chosen.has(source);c.onchange=()=>{if(c.checked)chosen.add(source);else chosen.delete(source);paint();};label.append(c,document.createTextNode(source));q.append(label);}left.append(q);}
   if(card){for(const k of ['제목·행사명','일시·장소','대상·인원','신청 방법·마감','넣을 핵심 내용'])pick(i++,k,[],paint);}else pick(i++,image?'내가 더 원하는 장면':'오늘 메모·추가 조건',[],paint);paint();
  }
  function paint(){
   stageBox.replaceChildren();
   if(project)['① 프로젝트 지침','② 첫 대화','③ 검토 요청'].forEach((n,i)=>{const b=button(n,'studio-chip',()=>{stage=i;paint();});b.setAttribute('aria-pressed',String(stage===i));stageBox.append(b);});
   const filled=Object.entries(values).filter(([k,v])=>k!==kindKey&&v.trim()).map(([k,v])=>'- '+k+': '+v).join('\n');
   if(card){
    const x=C[kind];head.textContent='독립 카드뉴스 이미지 제작 프롬프트';
    text.value='[역할] 너는 '+x.role+'야.\n[목표] '+values[kindKey]+'를 읽는 사람이 필요한 내용과 다음 행동을 바로 알게 만들어 줘.\n\n[내가 고른 조건]\n'+filled+'\n\n[장별 구성]\n'+x.flow+' '+(values['장수']==='1장'?'1장 안에 제목→핵심 2가지→마지막 행동을 넣어.':'지정 장수의 독립 이미지로 만들고 한 화면에 합치지 마. 장 수가 제한되면 먼저 표지 한 장을 만들고 다음 장을 요청하라고 알려 줘.')+'\n\n[이미지와 글자]\n선택한 시기·첫 장 유형·말투를 장별 문구에 반영해. 상단 제목, 가운데 사진 또는 정보 상자, 하단 핵심 행동. 한 장은 제목 한 줄·본문 두 줄을 기준으로 하고, 여백을 충분히 두고 모바일에서 읽히는 큰 제목을 써. 이미지에 장 번호나 순서 배지를 넣지 마. 직접 올린 사진은 얼굴·현장·옷을 바꾸지 말고, 동의 없는 사진이나 개인정보는 쓰지 마.\n\n[사실 확인]\n입력하지 않은 날짜·장소·링크·마감·연락처는 만들지 말고 [확인 필요]. 이미지에 한글이 깨지면 글자 없는 바탕과 장별 문구를 각각 따로 줘.';
    demoP.textContent='표지: 제목과 대상 → 본문: 핵심 정보와 실제 장면 → 마지막: '+values['마지막 행동'];dire.textContent='내 사진이 있으면 먼저 첨부하고 프롬프트를 붙여넣으세요. 사람 얼굴과 날짜를 확인한 뒤 저장하세요.';
   }else if(image){
    const x=I[kind];head.textContent='구도·표정·배경을 반영한 이미지 생성 프롬프트';
    text.value='[역할] 인물·구도·빛을 고려해 초보자의 요청을 이미지로 옮기는 촬영·디자인 전문가야.\n[상황·목표] '+values[kindKey]+'에 쓸 독립 이미지 1장을 직접 만들어 줘. 설명만 출력하거나 여러 시안을 한 그림으로 이어 붙이지 마.\n\n[내가 고른 장면]\n'+filled+'\n\n[사진 사용]\n'+(values['내 사진 사용']==='내 사진을 함께 첨부'?'첫 번째는 내 사진, 두 번째 사진이 있으면 배경 또는 스타일 참고야. 내 얼굴의 생김새·나이대·인상을 그대로 유지하고 내가 고른 표정과 동작만 자연스럽게 바꿔. 손가락이나 머리·발이 부자연스럽게 잘리지 않게 해.':'참고 사진 없이 시작한다면 실존 인물을 닮게 만들지 마.')+'\n\n[구도와 빛]\n'+x.note+' 주 피사체와 배경의 비율을 균형 있게 두고, 사진의 그림자 방향과 색온도를 맞춰.\n\n[피할 것]\n불필요한 인물·로고·워터마크·무관한 글자는 넣지 마. 제목이나 응원 문구는 이미지 밖에 따로 제안해 줘. 실제 장소의 확정 정보는 그림으로 단정하지 마.';
    demoP.textContent='결과물 1장: '+values[kindKey]+' · '+values['비율']+'.';dire.textContent='원본이 있으면 함께 열어 얼굴·동작·빛·배경이 선택대로 나왔는지 비교하세요.';
   }else{
    const x=P[kind],name=values[kindKey];head.textContent=['① 한 번 저장할 지침','② 프로젝트 안에서 보낼 첫 대화','③ 결과가 나온 뒤 보낼 검토 요청'][stage];
    const material=chosen.size?[...chosen].join(', '):'선택한 첨부 자료 없음';
    text.value=stage===0?'[역할] 너는 '+x.role+'야. 이 프로젝트는 ‘'+name+'’만 다뤄.\n\n[작업 순서]\n1. 내가 실제로 준 자료와 오늘의 조건을 구분해.\n2. 결과에 꼭 필요한데 누락된 정보만 한 번에 물어봐.\n3. '+x.rule+'\n4. 확인된 사실·제안·확인 필요를 나눠 표시해.\n5. 완성 초안 다음에는 다시 읽고 고칠 점과 대체 문구를 제시해.\n\n[금지]\n없는 수치나 자료를 지어내지 말고 민감정보를 요구하거나 실제 전송·게시하지 마. 쉬운 한국어로 답해.'
     :stage===1?'이 프로젝트 지침을 먼저 읽어 줘. 오늘은 ‘'+name+'’ 결과물 하나를 만들 거야.\n\n[오늘 조건]\n'+filled+'\n\n[첨부한 자료]\n'+material+'\n\n우선 반영할 범위를 두 줄로 확인하고, 필수 누락 정보만 짧게 물어봐. 더 필요한 게 없으면 지정 형식으로 초안을 만들어 보여 줘.'
     :'방금 만든 ‘'+name+'’ 결과를 검토해 줘. 지침과 오늘 조건, 실제 첨부 자료에 맞는지 확인하고, 과장·빠짐·확인 필요를 구분해 줘. 고칠 점은 최대 3개, 각 항목에 바꿀 문장 또는 다음 조치를 한 줄씩 써 줘. 자료: '+material+'.';
    demoP.textContent='새 프로젝트 만들기 → ① 지침 붙여넣기 → 실제 자료 첨부 → ② 새 채팅에 첫 대화 입력 → ③ 결과 검토.';dire.textContent='왼쪽에서 프로젝트를 바꾸면 질문과 자료 체크 항목도 바뀝니다. 브라우저에서 AI를 열어도 자동 제출은 하지 않아요.';
   }
  }
  updateFields();
 }
 const prior=render;
 render=function(){
  prior();if(view.tab!=='home'||view.r<0)return;
  const b=ROUNDS[view.r]?.blocks[view.b],d=document.querySelector('#lesson-panel .det');
  if(d&&((b?.code==='1A'||(view.r===0&&b?.code==='1N'))||(view.r===2&&b?.code==='3A')))build(d,b.code);
 };
 render();
})();
(()=>{
 // Keep existing prompt elements in place logically, but put the single copy/open bar directly above each main result.
 const modern=new Set(['1A','1N','1O','1XMAS','3A','3B','3K','3L','1P']);
 const prior=render;
 const node=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt)x.textContent=txt;return x;};
 function pin(d,b){
  const right=d.querySelector('.studio-prompt');if(!right)return;
  const prompt=right.querySelector('#prompt, textarea.studio-live');if(!prompt)return;
  const label=prompt.previousElementSibling?.tagName==='LABEL'?prompt.previousElementSibling:null;
  const existing=right.querySelector('.prompt-actions,.studio-actions');
  const bar=node('div','prompt-actions'), status=node('p','muted',''), top=node('section','usecard');
  function run(url){const value=prompt.value??prompt.textContent;let p;try{p=navigator.clipboard.writeText(value);}catch{}if(url){url=window.masanFollow(url,value);window.open(url,'_blank','noopener,noreferrer');}if(p)p.then(()=>status.textContent=url?(url.includes('?q=')?'프롬프트를 함께 넘겼어요. 빈 화면이면 붙여넣으세요.':'복사했어요. 열린 AI 입력창에 붙여넣으세요.'):'프롬프트를 복사했어요.',()=>status.textContent='복사가 막혀 아래 문장을 직접 선택해 주세요.');else status.textContent='아래 문장을 직접 선택해 복사해 주세요.';}
  for(const [i,label,url] of [[0,'복사',null],[1,'ChatGPT','https://chatgpt.com/'],[2,'제미나이','https://gemini.google.com/']]){
   const x=node('button',i?'btn':'btn ghost',label);x.type='button';x.onclick=()=>run(url);bar.append(x);
  }
  top.append(bar);if(label)top.append(label);top.append(prompt,status);right.prepend(top);
  if(existing)existing.remove();
  d.querySelector('.learn-top-actions')?.remove();
 }
 render=function(){
  prior();if(view.tab!=='home'||view.r<0)return;
  const b=ROUNDS[view.r]?.blocks[view.b],d=document.querySelector('#lesson-panel .det');
  if(d&&b&&!modern.has(b.code))pin(d,b);
 };
 render();
})();
(()=>{
 const E=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s)e.textContent=s;return e;};
 const style=E('style');style.textContent=`
 #lesson-panel .ys-desk{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);gap:10px;align-items:start}
 #lesson-panel .ys-desk>.studio-choice,#lesson-panel .ys-desk>.studio-prompt{padding:0;background:transparent;border:0;min-width:0}
 #lesson-panel .ys-desk .cfg-group{border:1px solid #e0e8df;border-radius:11px;background:#fff;margin:0 0 8px;padding:6px}
 #lesson-panel .ys-question{display:flex;align-items:center;gap:7px;margin:0 0 6px;padding:6px 8px;background:#faf3bd;color:#322b15;font-weight:800;border:1px solid #eee3a6;border-radius:8px;font-size:14px;line-height:1.25}
 #lesson-panel .ys-question.ys-alt{background:#faebd4;border-color:#efdfc7}
 #lesson-panel .ys-question span{display:inline-grid;place-items:center;min-width:22px;height:21px;background:#f1e09c;color:#654b24;border-radius:7px;font-size:12px;flex:none}
 #lesson-panel .ys-question.ys-alt span{background:#ecd7b3}
 #lesson-panel .ys-desk .studio-chip{background:#fff;color:#152624;border:1px solid #d9e1d9;font-weight:650;padding:5px 9px;min-height:32px;border-radius:8px}
 #lesson-panel .ys-desk .studio-chip[aria-pressed=true]{background:#e7f1ea;border-color:#b6cabb;box-shadow:0 0 0 1px #c8dbcc inset}
 #lesson-panel .ys-desk .studio-choice .cfg-group>input:not(:focus){background:#fbfdfb}
 #lesson-panel .ys-desk .ys-output{background:white;border:1px solid #d4e1d8;border-radius:13px;box-shadow:none;padding:0;overflow:hidden;margin-top:0}
 #lesson-panel .ys-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:7px;border-bottom:1px solid #e2eae4;padding:9px 10px;margin:0}
 #lesson-panel .ys-head>b{color:#122d27;font-weight:800}
 #lesson-panel .ys-head>.prompt-actions{display:flex;margin:0;flex-wrap:wrap;gap:4px;justify-content:flex-start}
 #lesson-panel .ys-head .btn{padding:5px 8px;min-height:33px;margin:0;border-radius:7px;border:1.5px solid #72a592;background:#f2faf3;color:#244c3e;font-weight:800;font-size:13px;text-decoration:none}
 #lesson-panel .ys-head .ys-copy{color:#fff;background:#579387;border-color:#579387}
 #lesson-panel .ys-head .ys-gem{color:#3d4dc4;border-color:#8a97e6;background:#f4f6ff}
 #lesson-panel .ys-head .ys-claude{color:#833e23;border-color:#d6a28b;background:#fff7ee}
 #lesson-panel .ys-head .ys-edit{color:#315d49;border-color:#b9cebf;background:#e8f3e8}
 #lesson-panel .ys-paper{padding:11px 12px 14px;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;color:#19302b;font-size:15px;line-height:1.66;min-height:170px}
 #lesson-panel .ys-paper mark{background:#fff1b8;color:#142922;font-weight:780;text-decoration:underline;text-decoration-color:#ab4e34;text-underline-offset:3px;padding:0 1px}
 #lesson-panel .ys-output.ys-editing{outline:2px solid #b1d5bb;outline-offset:-2px}
 #lesson-panel .ys-output input,#lesson-panel .ys-output textarea{width:calc(100% - 20px);margin:8px 10px}
 #lesson-panel .ys-output>p.muted{padding:0 10px;margin:0 0 7px}
 #lesson-panel .ys-output>.lab-picks{padding:6px 10px;margin:0}
 #lesson-panel .ys-design{padding:10px;background:#faf3df;border:1px solid #e8d29e;border-radius:11px;margin-bottom:8px}
 #lesson-panel .ys-design>strong{display:block;margin:0 0 7px;color:#523919}
 #lesson-panel .ys-design-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
 #lesson-panel .ys-design label{min-width:0;margin:0;font-size:13px}
 #lesson-panel .ys-design select,#lesson-panel .ys-design input{width:100%;margin:3px 0}
 @media(max-width:680px){#lesson-panel .ys-desk{gap:5px}#lesson-panel .ys-head .btn{font-size:10px;padding:3px 4px;min-height:28px}#lesson-panel .ys-head{padding:6px;gap:3px}#lesson-panel .ys-paper{font-size:12px;padding:6px;line-height:1.55}#lesson-panel .ys-question{font-size:11px;gap:3px;padding:4px}#lesson-panel .ys-question span{height:17px;min-width:17px}#lesson-panel .ys-design-row{grid-template-columns:1fr}#lesson-panel .ys-desk .studio-chip{font-size:11px;padding:3px 5px}}
 `;document.head.append(style);
 const desktopNames={'1A':'카드뉴스 프롬프트','1N':'이미지 생성 프롬프트','1O':'카카오톡 이미지 프롬프트','1XMAS':'크리스마스 이모티콘 프롬프트','3A':'프로젝트 지침·첫 대화'};
 function design(left,write){
  const pane=E('section','ys-design'),row=E('div','ys-design-row');
  pane.append(E('strong','','이미지 디자인 · 화풍 / 배경 / 꾸밈'),row);
  const choices=[
   ['화풍',['기존 선택으로','실제 사진 중심','부드러운 수채화','따뜻한 필름풍','깔끔한 매거진']],
   ['배경·시리즈',['기존 선택으로','크림·초록 시리즈','연보라·아이보리','겨울·연말','꽃잎과 자연광']],
   ['꾸밈',['기존 선택으로','둥근 사진틀','종이 라벨·클립','작은 별과 점선','꾸밈 없이']]
  ];
  const picked=[];
  choices.forEach(([key,opts])=>{
   const l=E('label','',key),s=E('select'),own=E('input');s.setAttribute('aria-label',key);own.setAttribute('aria-label',key+' 직접 입력');own.placeholder='직접 입력';own.hidden=true;
   for(const val of [...opts,'직접 입력']){const o=E('option','',val);o.value=val;s.append(o);}
   s.onchange=()=>{own.hidden=s.value!=='직접 입력';if(!own.hidden)own.focus();write();};own.oninput=write;
   l.append(s,own);row.append(l);picked.push([key,s,own]);
  });
  left.children[0]?.after(pane);
  return ()=>{if(!pane.isConnected)left.children[0]?.after(pane);return picked.map(([key,sel,inp])=>[key,sel.value==='직접 입력'?inp.value:sel.value]).filter(([,v])=>v&&v!=='기존 선택으로').map(([k,v])=>'- '+k+': '+v).join('\n');};
 }
 const old=render;
 function surface(d,b){
  const desk=d.querySelector('.click-studio'),left=d.querySelector('.studio-choice'),right=d.querySelector('.studio-prompt');
  if(!desk||!left||!right)return;
  if(desk.classList.contains('ys-desk'))return;
  const raw=right.querySelector('textarea.studio-live,pre[aria-label="현재 프롬프트"],#prompt,pre.prompt');
  const bar=right.querySelector('.prompt-actions');
  if(!raw||!bar)return;
  desk.classList.add('ys-desk');
  const box=bar.parentElement;if(!box||!box.contains(raw))return;box.classList.add('ys-output');
  const state={editing:false};
  let designText=()=>'',shownRaw='',versionRead='';
  const initial=()=>raw.value??raw.textContent??'';
  function supply(txt){if(raw.tagName==='TEXTAREA')raw.value=txt;else raw.textContent=txt;}
  function numbering(){
   let i=0;left.querySelectorAll('.cfg-group,.studio-group').forEach(group=>{
    const label=group.querySelector(':scope > label,:scope > legend');if(!label)return;i++;
    if(label.classList.contains('ys-question'))return;
    const t=label.textContent.replace(/^\s*\d+\s*[·.]\s*/,'');
    label.replaceChildren(E('span','',String(i)),document.createTextNode(t));
    label.classList.add('ys-question');if(i%2===0)label.classList.add('ys-alt');
   });
  }
  const header=E('div','ys-head'),name=E('b','',desktopNames[b.code]||b.title+' 프롬프트'),preview=E('div','ys-paper');
  preview.setAttribute('aria-label','프롬프트 미리보기');preview.tabIndex=0;
  for(const btn of bar.querySelectorAll('button')){
   if(btn.textContent==='복사')btn.classList.add('ys-copy');
   if(btn.textContent==='제미나이')btn.classList.add('ys-gem');
  }
  const claude=E('button','btn ys-claude','Claude');claude.type='button';
  claude.onclick=()=>{
    let p;try{p=navigator.clipboard.writeText(initial());}catch{}window.open('https://claude.ai/new','_blank','noopener,noreferrer');
    edit.setAttribute('title',p?'Claude에 붙여넣으세요.':'오른쪽 문장을 직접 복사해 Claude에 붙여넣으세요.');
  };
  const edit=E('button','btn ys-edit','수정');edit.type='button';edit.setAttribute('aria-pressed','false');
  edit.onclick=()=>{
   state.editing=!state.editing;edit.setAttribute('aria-pressed',String(state.editing));
   edit.textContent=state.editing?'수정 완료':'수정';
   box.classList.toggle('ys-editing',state.editing);
   if(state.editing){preview.hidden=true;raw.style.display='block';if(raw.tagName==='TEXTAREA')raw.readOnly=false;else{raw.contentEditable='plaintext-only';raw.tabIndex=0;}raw.focus();}
   else{if(raw.tagName!=='TEXTAREA')raw.contentEditable='false';draw();preview.focus();}
  };
  bar.append(claude,edit);header.append(name,bar);box.prepend(header);raw.before(preview);raw.style.display='none';
  function draw(applyDesign=false){
   if(!d.isConnected)return;numbering();if(state.editing)return;
   const t=initial(),section=designText();
   const tag='\n\n[이미지 디자인]\n';
   const prev=applyDesign?(section?((t.includes(tag)?t.split(tag)[0]:t)+tag+section):t.includes(tag)?t.split(tag)[0]:t):t;
   if(prev!==t)supply(prev);
   raw.style.display='none';
   if(prev===shownRaw&&!preview.hidden)return;shownRaw=prev;preview.hidden=false;preview.replaceChildren();
   const keys=[...new Set(Array.from(left.querySelectorAll('input:not([type=file]),select')).map(n=>n.value?.trim()).filter(x=>x&&x.length>=2&&x.length<=45&&x!=='기존 선택으로'&&x!=='추가 조건 없음'))].sort((a,b)=>b.length-a.length).slice(0,60);
   const escape=x=>x.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
   const segments=keys.length?keys.map(escape).join('|'):'\\b\\B';
   const re=new RegExp('\\[[^\\]\\n]{1,42}\\]|'+segments,'g');
   let curr=0;for(const m of prev.matchAll(re)){preview.append(document.createTextNode(prev.slice(curr,m.index)),E('mark','',m[0]));curr=m.index+m[0].length;}preview.append(document.createTextNode(prev.slice(curr)));
  }
  if(b.code==='1A')designText=design(left,()=>queueMicrotask(()=>draw(true)));
  left.addEventListener('click',()=>queueMicrotask(()=>draw(true)));
  left.addEventListener('input',()=>queueMicrotask(()=>draw(true)));
  box.addEventListener('click',()=>queueMicrotask(draw));
  draw();
 }
 window.masanYonginSkin=surface;
 render=function(){
  old();if(view.tab!=='home'||view.r<0)return;
  const b=ROUNDS[view.r]?.blocks[view.b],d=document.querySelector('#lesson-panel .det');
  if(d&&b&&!['1P','2N','2PHOTO','3L'].includes(b.code))surface(d,b);
 };
 render();
})();
(()=>{
 const r=ROUNDS[1],existing=r.blocks.find(x=>x.code==='2C'),pos=r.blocks.indexOf(existing);
 const photo=P('2PHOTO','','나만의 사진관','나만의 사진관에서 사진 실습을 합니다.','본인 사진','사진관에서 설정한 요청문',['왼쪽에서 사진의 용도와 스타일을 선택합니다.'],'원하는 사진 프롬프트 하나','','사진 한 장');
 if(existing&&!r.blocks.some(b=>b.code==='2PHOTO'))r.blocks.splice(pos+1,0,photo);
 SHORT_LESSON['2PHOTO']='나만의 사진관';SHORT_LESSON['3L']='AI 작곡실';
 const map={'2PHOTO':['studio','나만의 사진관'],'2N':['prompt','프롬프트 디자인실'],'3L':['song','AI 작곡실']};
 const old=render;
 render=function(){
  old();
  if(view.tab!=='home'||view.r<0)return;
  const b=ROUNDS[view.r]?.blocks[view.b],p=map[b?.code];if(!p)return;
  const panel=document.getElementById('lesson-panel'),d=panel?.querySelector('.det');if(!d)return;
  const f=document.createElement('iframe');f.className='native-tool';
  f.title=p[1];f.src='tools/yongin-original.html?v=2#'+p[0];f.allow='clipboard-write; microphone';
  f.style.cssText='width:100%;min-height:680px;height:85vh;border:0;display:block;background:transparent';
  d.style.cssText='background:transparent;border:0;padding:0;box-shadow:none';d.replaceChildren(f);
 };
 render();
})();
(()=>{
const F=(n,s)=>[n,s.split('|')];
const base={
 '2A':['채용공고 한 장 분석','채용공고 분석가','공고에서 사실과 지원 조건을 나눠 한 장으로 정리한다.',[F('희망 직무','사무행정|교육운영|고객응대|상담'),F('먼저 볼 내용','필수 자격과 우대|근무 시간과 장소|마감과 제출 서류'),F('자료 상태','가상 연습 공고|내가 첨부한 실제 공고')],'표는 필수·우대·근무 조건·마감·제출 서류 순서. 각 항목 옆에 공고에서 확인한 원문을 한 줄만 붙여. 공고에 없다면 확인 필요.','가상 예시: 필수 문서 작성 / 우대 행사 경험 / 마감 확인 필요. 지원할 수 있는 근거가 있는지 마지막 한 줄로 판단.'],
 '2K':['구직 준비 프로젝트','구직 준비를 돕는 경력 정리 코치','한 번 저장한 지침을 사용해 공고마다 지원 준비를 이어 간다.',[F('프로젝트 목적','경험 정리|공고 분석|면접 연습'),F('희망 직무','사무·총무|직업상담|교육 운영|고객 서비스'),F('준비할 자료','개인정보 없는 경험 메모|가상 채용공고|내 강점 카드')],'프로젝트 이름을 먼저 정해. 공고와 경험을 따로 읽고, 괜찮은 근거만 연결해. 수치를 꾸미거나 개인 연락처를 요구하지 마. 지원서 완성은 5회차에서 한다.','구직 준비 프로젝트 / 경험: 교육 준비·문의 안내 / 확인된 강점: 정리력 / 추가로 찾을 실제 경험 하나.'],
 '2C':['내 사진 옷·소품 바꾸기','인물의 정체성을 유지하며 지정한 옷과 소품만 편집하는 사진 전문가','원본 인물은 그대로 두고 옷·가방·신발·헤어스타일 중 고른 부분만 바꿔 비교한다.',[F('바꿀 부분','옷만|가방만|신발만|헤어스타일만|안경만|모자만|옷·가방·신발 함께'),F('옷 스타일','첨부한 옷과 동일하게|면접용 재킷|편한 데일리룩|여행용 코트|운동복|격식 있는 원피스'),F('가방 스타일','첨부 가방 그대로|크로스백|토트백|백팩|가방 유지'),F('신발 스타일','첨부 신발 그대로|흰 운동화|로퍼|단화|부츠|신발 유지'),F('참고 자료','내 원본 사진만|내 사진과 바꿀 제품 사진|내 사진과 스타일 참고 이미지'),F('쓸 곳','미용실 가기 전|면접 복장 비교|친구 모임|여행 기념 사진|운동 시작 기념'),F('표정','원본 표정 유지|살짝 미소|편하게 웃기'),F('구도','원본 구도 유지|상반신|전신과 신발까지')],'1번은 내 원본 사진. 참고 사진이 있으면 2번 이후를 옷·가방·신발·헤어스타일 중 지정한 항목의 참고로만 활용해. ‘바꿀 부분’에 없는 항목의 스타일 선택은 무시하고 원본을 그대로 유지해. 원본 얼굴·나이대·체형·배경을 유지해. 옷은 몸 방향과 주름, 가방은 어깨끈과 손의 접점, 신발은 발 위치와 접지 그림자를 맞춰. 표정은 따로 골랐을 때만 바꿔. 원본에서 발이 가려져 있으면 억지로 신발을 그리지 말고 전신 사진을 요청해. 한 장만 만들고 여러 시안을 합치지 마.','예시: ‘가방만’과 ‘첨부 가방 그대로’를 고르면, 옷과 신발은 그대로 두고 참고 사진의 가방만 자연스럽게 합성.'],
 '2B':['같은 뜻, 부드러운 답장','뜻을 바꾸지 않고 존중하는 메시지를 쓰는 소통 코치','원래 부탁이나 경계를 유지하면서 읽는 사람이 바로 이해할 답장 세 가지를 만든다.',[F('누구에게','직장 동료|가족|친구|수강생'),F('왜 보내나요?','일정을 다시 확인|정중하게 거절|협조를 부탁|서운한 점을 알림'),F('말투','다정하게|차분하게|단호하지만 정중하게'),F('강도','상대와 관계를 먼저 살피기|요청 사항을 분명히|두 문장으로 짧게')],'사용자가 제공한 원문을 바탕으로 다정한 버전·정중한 버전·단호한 버전을 각 두 문장으로 써. 감정 평가나 비꼼 없이 요청과 다음 행동을 적어. 실제 발송은 하지 마.','원문: “일정 또 바뀌었나요?” → “변경된 시간이 맞는지 확인 부탁드려요. 확정되는 대로 알려주시면 맞춰두겠습니다.”'],
 '2E':['지원동기 한 문단','실제 경험을 문장으로 쓰는 자기소개서 코치','경험을 지원 직무와 연결하되 결과를 지어내지 않는다.',[F('지원 직무','일반사무|교육 운영|상담|고객 응대'),F('경험 소재','문의 응대|문서 검토|동료와 일정 조율|행사 안내'),F('쓸 길이','4문장|300자 안팎|짧은 2문장')],'관심 계기→실제 맡은 행동→배운 점→입사 후 기여 순으로. 기업과 공고에 없는 내용, 성과 수치를 새로 쓰지 마. 모자라는 정보는 핵심 질문 1개로.','예시: 교육 안내를 맡아 접수 순서를 정리했습니다. 이 경험을 바탕으로 수강생이 다음 절차를 놓치지 않게 돕겠습니다.'],
 '3D':['메모 한 장으로 계획서','생활·교육 프로그램을 현실적으로 구성하는 기획자','짧은 메모를 읽고 필요한 항목을 채운 프로그램 계획서를 만든다.',[F('기획 대상','동네 책 교환 모임|초보자 스마트폰 교실|주말 만들기 모임'),F('서식','제목·목표·일정·준비물|목적·세부내용·일정·예산|첨부 빈 서식 그대로'),F('강조할 점','처음 오는 사람도 쉽게|준비가 적게|안전과 운영 동선')],'메모에서 확인된 값만 가져오고, 날짜·장소·인원·예산 중 진행에 꼭 필요한 누락만 한 번에 질문해. 나머지는 확인 필요. 서식이 있으면 표와 순서를 유지해.','목표: 책을 나누고 새 독자를 만난다 / 준비물: 교환할 책 / 장소: 확인 필요.'],
 '3E':['블로그·인스타 홍보 프로젝트','한 장의 확인된 활동 메모와 사진으로 채널별 게시 초안을 만드는 홍보 편집자','3회차에 만든 프로젝트를 열어 매번 들어오는 새 소식을 블로그·인스타·홈페이지에 맞게 바꾼다.',[F('무슨 소식','우리 가게 신메뉴|책 나눔 행사 후기|수업 모집|동네 모임 안내'),F('쓸 자료','사진 1장과 메모|확정 홍보 문구|사진 없이 사실 메모'),F('만들 채널','블로그·인스타·홈페이지|블로그만|인스타만|홈페이지만'),F('먼저 보여줄 정보','신청 방법|가게 특징|행사 분위기|날짜·장소')],'첨부한 사진은 보이는 내용만 설명해. 블로그는 제목·도입·소제목 3개·사진 설명·마무리, 인스타는 첫 줄·짧은 본문·해시태그 3~5개·사진 대체텍스트, 홈페이지는 제목·요약·일시·장소·신청 안내 순으로 적어. 선택한 채널만 작성해. 한 번 설정한 지침을 재사용하되 날짜와 장소는 매번 새 자료를 기준으로 하고 모르면 [확인 필요]. 실제 게시·전송하지 마.','사진 예시: 진열대와 신메뉴 한 컷 → 블로그는 준비 과정, 인스타는 첫인상과 한 줄 소개, 홈페이지는 판매 안내를 읽기 쉽게 정리.'],
 '4A':['녹음·메모로 회의록 만들기','회의에서 결정·논의·다음 할 일을 구분하는 기록자','개인정보를 뺀 실습용 녹취나 메모에서 회의록 초안을 만든다.',[F('입력 자료','가상 녹취문|회의 메모|사진으로 찍은 메모'),F('회의 주제','수업 준비|행사 안내|다음 달 일정'),F('결과 형식','결정·미정·할 일 표|기존 회의록 항목|짧은 회의록')],'원문에 없는 발언자·날짜·담당자를 만들지 마. 결정과 논의 중을 나눠 쓰고 담당자·기한 모르면 확인 필요. 실제 녹음은 외부 업로드 동의가 있을 때만.','예시: 인쇄 수량 미정 / 안내문 준비는 확정 / 담당·기한: 확인 필요.'],
 '4B':['회의 메모로 문서 4종','회의 결정을 읽는 사람에 맞게 바꾸는 문서 작성 전문가','회의록·내부 보고·안내문·문자에 동일한 확정 정보를 사용한다.',[F('소재','책 모임 일정 변경|교육 준비 회의|행사 역할 나누기'),F('먼저 볼 문서','회의록|내부 보고|참여자 안내문|문자'),F('검수 포인트','확정과 미정 구분|담당과 기한|대상과 행동')],'문서마다 제목, 읽는 사람, 포함할 내용 순서를 바꿔. 회의록에는 결정과 미결, 보고에는 문제와 요청, 안내에는 일시·장소, 문자에는 할 일 한 가지. 외부 전송하지 마.','회의록에는 바뀐 이유와 결정, 안내문에는 확인된 새 날짜, 문자는 일정 저장 한 가지.'],
 '4D':['나만의 스토리북·그림책 설계','수강생 자신의 경험과 기억을 생생한 그림책으로 구성하는 스토리 편집자 겸 아트디렉터','내가 살아온 이야기를 나의 목소리로 전하는 스토리북을 만든다. 독자를 임의로 어린이로 정하거나 말투를 유아화하지 않는다.',[F('어떤 이야기를 만들까요?','다시 시작한 순간|내 첫 일과 배움|가족에게 남기고 싶은 기억|낯선 곳으로 떠난 날|나를 바꾼 사람|10년 후 나에게 보내는 이야기|아무렇지 않아 보이지만 특별했던 하루'),F('누구에게 보여줄까요?','나 자신|가족|친구|함께 배우는 수강생|기록으로 남기기'),F('책의 느낌','잔잔한 자전적 에세이|따뜻한 기억 앨범|유쾌한 생활 이야기|서정적인 그림책|희망찬 미래 이야기'),F('그림 스타일','따뜻한 실사|수채화|연필 스케치|오래된 필름 사진|세련된 그래픽 노블|종이 콜라주'),F('시점','나의 1인칭|가까운 관찰자의 3인칭|미래의 나에게 보내는 편지'),F('페이지 구성','표지와 본문 4장면|표지와 본문 6장면|표지와 본문 8장면')],'적어 준 기억을 먼저 읽고 내 말투와 꼭 살릴 문장 한 줄을 확인해. 그다음 제목 제안 3개, 표지, 장면표(쪽·장면 제목·이야기 문장·구도/빛/색·그림 요청문), 마지막 장 한 줄을 차례로 써. 각 장면에 장소·사물·작은 행동 같은 구체적인 기억을 넣어. 책 전체에서 인물·시대·의상과 그림체를 일관되게 유지하되, 내가 제공하지 않은 사건과 감정을 사실처럼 단정하지 마. 실제 사진은 사용 허락을 받은 것만 써. 한글 문장과 그림용 프롬프트를 분리하고, Gemini에서 Storybook 메뉴가 보이지 않으면 장면표와 장면별 카드로 만들 수 있도록 해.','예시: ‘다시 배움터에 앉은 날’. 망설이며 강의실 문을 열던 장면 → 실습을 혼자 성공한 순간 → 예전의 나에게 건네는 한 문장. 어린이용 말투가 아니라 자신의 목소리로 남기는 그림책.'],
 '4E':['나만의 캐릭터 이모티콘','캐릭터의 정체성을 유지하면서 다른 표정·몸짓·상황을 설계하는 스티커 작가','내 취향대로 캐릭터를 고르고 메신저나 작품 소개에 쓰는 독립 이미지 세 장을 만든다.',[F('캐릭터','내 사진을 참고한 나|내 반려견|장난꾸러기 고양이|동그란 펭귄|안경 쓴 부엉이|호기심 많은 토끼|햇빛을 좋아하는 곰|꽃을 든 작은 로봇|상상 속 식물 친구'),F('성격','씩씩함|느긋함|다정함|장난꾸러기|야무짐|수줍음|엉뚱함|긍정적'),F('만들 상황','일상 인사|가족 안부|친구 응원|생일 축하|수료 기념|크리스마스|새해|고마운 동료에게'),F('감정 세트','고마워·잘했어·화이팅|안녕·응원해·수고했어|기쁨·놀람·뿌듯함|반가움·사랑해·안심|고생했어·괜찮아·힘내'),F('손짓·소품','손 흔들기·하트·엄지 척|꽃·편지·작은 선물|머그컵·안경·목도리|기지개·박수·점프|소품 없이 표정만'),F('그림체','폭신한 3D|따뜻한 수채화|굵은 선 스티커|손그림 낙서|레트로 만화|픽셀 아트|실사풍 캐릭터|종이 오리기'),F('배경','투명 배경|크림 단색|은은한 파스텔|계절 소품으로만 꾸미기')],'먼저 이름·성격·색 3개·얼굴 특징을 담은 기준 캐릭터 카드를 정해. 첫 이미지의 얼굴·머리·옷·색과 카메라 구도를 나머지에도 유지하고 컷마다 표정과 몸짓만 바꿔. 1:1, 한 장에 캐릭터 하나, 잘림 없는 바깥 여백을 지켜. 세 장을 합쳐서 내지 말고 문구도 이미지 밖에 따로 제안해. 내 사진을 쓰려면 동의된 내 사진을 첨부하고 실제 인물의 정체성을 임의로 바꾸지 마. 투명 저장이 안 되면 단색 대안을 안내해.','예시: 야무진 안경 쓴 부엉이. 첫 컷은 손 흔들며 안녕, 둘째는 작은 꽃을 건네며 고마워, 셋째는 엄지 척하며 잘했어.']
};
const E=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s)e.textContent=s;return e;};
const board=['cfg-person','cfg-answer','cfg-unknown','cfg-source','cfg-emoji'];
const draftChoice=['내 상황·원문',''];
for(const r of ROUNDS)for(const b of r.blocks){
 if(base[b.code]){b.title=base[b.code][0];SHORT_LESSON[b.code]=b.title;}
 if(/^[56]UX\d+$/.test(b.code)&&b.prompt&&!b.prompt.startsWith('[역할]')){
  const role=b.code.startsWith('5')?'실제 공고와 입사지원 서식을 대조하고 사실을 검토하는 취업 실무 전문가':'수강생이 이미지·움짤·영상 등 완성품을 직접 만드는 창작 실습 코치';
  b.prompt='[역할]\n너는 '+role+'야.\n\n[상황·맥락]\n마산 AI 실습에서 ‘'+b.title+'’을(를) 처음 해보는 수강생이 한 가지 결과를 완성한다. '+b.feat+'\n\n'+b.prompt;
 }
}
function make(d,b,s){
 const [title,role,goal,groups,doit,sample]=s;
 const visual=(b.code==='2C'?d.querySelector('.studio-example.learn-pair,.learn-pair'):null);
 d.replaceChildren(E('h2','',title));
 const grid=E('div','click-studio lab-desk'),left=E('section','studio-choice'),right=E('section','studio-prompt'),out=E('section','usecard'),bar=E('div','prompt-actions'),raw=E('textarea','studio-live'),status=E('p','muted',''),stageBar=E('div','lab-picks');
 raw.readOnly=false;raw.rows=15;raw.setAttribute('aria-label','선택에 맞춘 프롬프트 또는 지침');
 const makeButton=(label,cls,fn)=>{const el=E('button',cls,label);el.type='button';el.onclick=fn;return el;};
 function launch(url){const t=raw.value;let p;try{p=navigator.clipboard.writeText(t);}catch{}if(url)window.open(window.masanFollow?.(url,t)||url,'_blank','noopener,noreferrer');if(p)p.then(()=>status.textContent='복사했어요.',()=>status.textContent='문장을 직접 선택해 복사하세요.');else status.textContent='문장을 직접 선택해 복사하세요.';}
 bar.append(makeButton('복사','btn ghost',()=>launch()),makeButton('ChatGPT','btn',()=>launch('https://chatgpt.com/')),makeButton('제미나이','btn',()=>launch('https://gemini.google.com/')));
 out.append(bar,stageBar,raw,status);right.append(out);grid.append(left,right);d.append(grid);
 const controls=[...groups,draftChoice],values={};let stage=0;
 let store={};try{store=JSON.parse(localStorage.getItem('masan-lesson-lab:'+b.code)||'{}');}catch{}
 for(let i=0;i<controls.length;i++){
  const [name,arr]=controls[i],box=E('section','cfg-group '+board[i%5]),label=E('label','',name),row=E('div','lab-picks'),input=E('input');input.value=store[name]??arr[0]??'';values[name]=input.value;input.setAttribute('aria-label',name+' 직접 입력');
  const choices=[...arr].map(v=>{const x=makeButton(v,'studio-chip',()=>{input.value=v;changed();});row.append(x);return [x,v];});
  if(arr.length)row.append(makeButton('기타 · 직접 입력','studio-chip',()=>{input.focus();input.select();}));else input.placeholder='내 상황, 사용할 원문 또는 필요한 자료를 적으세요';
  function sync(){choices.forEach(([x,v])=>x.setAttribute('aria-pressed',String(input.value===v)));}
  function changed(){values[name]=input.value;sync();update();}
  input.oninput=changed;sync();box.append(label,row,input);left.append(box);
 }
 function update(){
  const vs=Object.entries(values).filter(([,v])=>v.trim()).map(([n,v])=>'- '+n+': '+v).join('\n');
  try{localStorage.setItem('masan-lesson-lab:'+b.code,JSON.stringify(values));}catch{}
  if(b.code==='3E'){
   raw.value=stage===0?'[역할]\n너는 '+role+'야.\n\n[상황·목표]\n'+goal+'\n\n[채널별 작성 규칙]\n'+doit+'\n\n[검수 기준]\n사진 사용 동의와 출처를 확인하고 확정·미정을 나눠. 사진에 보이는 정보와 메모에 적힌 사실이 다르면 어떤 정보가 맞는지 한 번만 묻고 게시하지 마.'
    :'[첫 대화 · 이번 소식으로 만들기]\n프로젝트 지침을 적용해 아래 선택을 기준으로 채널별 초안을 작성해 줘.\n\n[오늘 고른 조건과 자료]\n'+vs+'\n\n[작업 방법]\n'+doit+'\n\n사진이나 메모가 없으면 실제 내용을 지어내지 말고 꼭 필요한 자료만 짧게 요청해. 마지막에 게시 전 확인할 사항을 2개만 써 줘.';
   return;
  }
  if(b.code==='2K'){
   const texts=['[역할]\n너는 '+role+'야.\n\n[상황·목표]\n'+goal+'\n\n[진행 순서]\n1. 공고와 경험을 구분해 읽어.\n2. 필요한 정보는 한 번에 짧게 물어봐.\n3. 준비에 필요한 결과를 먼저 작성하고 나중에 검토해.\n\n[기준]\n'+doit,'[첫 대화]\n프로젝트 지침부터 읽어 줘. 첨부한 자료와 오늘 요청을 분리해 정리해.\n\n[오늘 고른 조건]\n'+vs+'\n\n첫 결과는 한 장 분량으로 주세요. 없던 경력·수치·연락처를 넣지 말고, 없으면 [확인 필요]로 표시해.'];
   raw.value=texts[stage];return;
  }
  raw.value='[역할]\n너는 '+role+'야.\n\n[상황·목표]\n'+goal+'\n\n[선택한 조건과 자료]\n'+vs+'\n\n[진행과 결과 형식]\n'+doit+'\n\n[완성 기준]\n학생이 최종 결과를 저장하기 전에 원본과 비교할 점을 2개로 짧게 써. 확인되지 않은 이름·날짜·수치는 [확인 필요]로 남기고, 개인정보나 실제 발송·게시를 하지 마.';
 }
 if(['2K','3E'].includes(b.code))for(const [i,t] of ['① 프로젝트 지침','② 첫 대화'].entries()){
  const x=makeButton(t,'studio-chip',()=>{stage=i;update();stageBar.querySelectorAll('button').forEach((z,j)=>z.setAttribute('aria-pressed',String(j===i)));});x.setAttribute('aria-pressed',String(i===0));stageBar.append(x);
 }
 const demonstration=E('section','usecard');demonstration.append(E('b','','완성 예시'),E('p','',sample));
 if(visual)demonstration.append(visual);
 else if(b.code==='2C'&&window.masanRealScene)demonstration.append(window.masanRealScene('hair',true));
 right.append(demonstration);update();
}
const prior=render;
render=function(){
 prior();
 if(view.tab!=='home'||view.r<0)return;
 const b=ROUNDS[view.r]?.blocks[view.b],d=document.querySelector('#lesson-panel .det');if(!d||!b)return;
 if(base[b.code]){make(d,b,base[b.code]);window.masanYonginSkin?.(d,b);}
};
render();
})();
