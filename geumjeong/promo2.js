/* 2026.12.30 홍보물 만들기: 종류와 내용을 고르고 한 칸에 입력하면 오른쪽에 프롬프트가 나온다. 챗GPT·제미나이·뮤즈로 가져가서 만든다.
   바로 만든 이미지는 아래에 간단한 것 2장만 둔다. 예시 날짜·장소·인원은 연습용으로 지은 것이다 */
(()=>{
'use strict';
const X=window.GNX;if(!X||!X.quick||!window.GJY)return;const Y=GJY,TEL='금정구자원봉사센터 051-512-2461',$=i=>document.getElementById(i);
/* 종류: [이름, 만들 것, 글과 자리] */
const K=[
['포스터','A4 세로(210:297) 포스터 1장',['제목은 멀리서도 보이게 화면의 3분의 1쯤 크게','가운데에 큰 장면 하나, 아래에 날짜·장소·신청 방법만 또렷하게','글은 적게, 가장자리에 여백을 넉넉히']],
['카드뉴스','정사각형(1:1) 카드뉴스 4장. 한 그림에 모아 넣지 말고 한 장씩 따로',['4장의 색·글씨·인물을 똑같이 맞추기','한 번에 1장만 나오면 1장부터 만들고, 내가 "다음"이라고 하면 이어서 만들기','글은 한 장에 세 줄까지만, 크고 또렷하게']],
['전단지','A4 세로(210:297) 전단지 1장',['위쪽 절반은 제목과 장면, 아래쪽 절반은 안내 내용','안내 내용은 칸을 나누어 한눈에 읽히게','신청 방법과 문의 전화는 맨 아래에 눈에 띄게']],
['인포그래픽','세로(2:3) 인포그래픽 1장',['맨 위에 큰 제목, 아래는 내용을 4~6칸으로 나누기','칸마다 알아보기 쉬운 그림 하나와 짧은 글','순서가 있으면 번호와 화살표로 잇기']],
['인스타','세로(4:5) 인스타그램 이미지 1장',['첫눈에 멈추게 하는 장면 하나와 큰 제목','날짜와 장소는 아래에 작게 한 줄씩']],
['홈페이지 이미지','가로(16:9) 홈페이지 이미지 1장',['왼쪽에 제목과 안내 글, 오른쪽에 장면','휴대폰에서도 읽히게 글은 짧고 크게']],
['현수막','가로로 긴(5:1) 현수막 1장',['제목 한 줄을 아주 크게, 날짜와 장소는 그 아래 한 줄','멀리서도 읽히게 배경은 단순하게']],
['후기 사진','정사각형(1:1) 활동 후기 이미지 1장',['함께 올린 활동사진을 크게 쓰고, 여러 장이면 크기를 달리해 보기 좋게 놓기','제목과 고마움의 한마디는 사진을 가리지 않는 자리에']],
['4컷 웹툰','세로로 이어지는 4컷 웹툰 1장',['1컷 소식을 알게 됨 → 2컷 함께하기로 함 → 3컷 즐겁게 활동 → 4컷 같이 하자고 말함','네 컷에 나오는 사람의 얼굴과 옷은 똑같이','말풍선은 컷마다 하나, 10자 안팎의 또렷한 한글로','넣을 글은 마지막 컷 아래에 정리']],
['이모티콘','정사각형(1:1) 이모티콘 모음 1장',['같은 캐릭터 하나로 표정과 몸짓이 다른 9가지를 가로 3칸, 세로 3칸으로','칸마다 짧은 말 하나씩: 고마워요 / 반가워요 / 함께해요 / 수고했어요 / 최고예요 / 힘내요 / 좋아요 / 곧 만나요 / 사랑해요','굵은 흰 테두리, 아무 무늬 없는 흰 배경, 칸 사이는 넉넉히','이미 있는 유명 캐릭터를 닮지 않게']]];
/* 느낌: [이름, 그림 느낌, 나오는 사람] */
const L=[
['실제 활동 사진','실제 카메라로 찍은 사진처럼. 자연스러운 피부와 옷 주름, 꾸미지 않은 표정, 창이나 하늘에서 드는 자연스러운 빛. 매끈한 인공 느낌은 빼기','20대부터 70대까지 평범한 한국 이웃과 봉사자 5~6명이 카메라를 보지 않고 활동에 집중하는 모습'],
['손만 나온 사진','실제 카메라로 가까이에서 찍은 사진처럼. 물건의 질감과 손의 주름이 살아 있게','사람 얼굴 없이 활동하는 두 손만 가까이'],
['설날 만화','선이 또렷하고 색이 맑은 한국 만화. 한복 색과 복주머니, 연 같은 설날 꾸밈을 작게','웃는 얼굴이 정겨운 여러 세대의 이웃과 봉사자'],
['따뜻한 손그림','색연필로 그린 따뜻한 손그림. 종이 질감이 살짝 보이게','다정하게 웃는 이웃과 봉사자'],
['수채화','맑게 번지는 수채화. 여백이 넉넉하게','뒷모습이나 옆모습의 이웃과 봉사자'],
['입체 인형','점토로 빚은 듯한 귀여운 입체 인형. 부드러운 그림자','통통하고 귀여운 이웃과 봉사자 인형들'],
['전통 민화','고운 색의 한국 전통 민화 느낌. 매화, 구름무늬를 가장자리에','한복을 입은 이웃들'],
['깔끔한 디자인','도형이 단순하고 색이 두세 가지뿐인 깔끔한 디자인','단순하게 그린 사람 둘셋']];
const CO=[['주황·초록','따뜻한 주황과 싱그러운 초록'],['설날 빨강·금색','다홍과 은은한 금색'],['연한 파스텔','연하고 부드러운 파스텔'],['맑은 파랑','맑은 하늘 파랑과 흰색'],['남색·크림색','차분한 남색과 크림색']],FO=[['크고 굵게','아주 크고 굵은 글씨'],['통통하게','통통하고 귀여운 글씨'],['가늘게','가늘고 깔끔한 글씨'],['손글씨','손으로 쓴 듯한 글씨'],['붓글씨','힘 있는 붓글씨']];
/* 연습용 예시: 일시, 장소, 대상, 인원, 신청 기간, 신청 방법, 내용 */
const E={'새해 인사와 업무 시작':['','','','','','','지난 한 해 함께해 주신 봉사자 여러분, 고맙습니다\n새해에도 가까운 이웃과 마음을 나누겠습니다'],
'주차 감면·할인가맹점 안내':['2027. 1. 11.(월) ~ 1. 29.(금)','금정구자원봉사센터 4층','올해 기준에 맞는 우수 자원봉사자','','','신분증을 가지고 센터 방문','공영주차장 주차요금 감면\n할인가맹점 이용 방법 안내'],
'연극 「보잉보잉」 관람 안내':['2027. 1. 16.(토) ~ 1. 27.(수) 중 10회','BNK부산은행조은극장 1관','관람을 신청한 자원봉사자','','','','신분증을 보여 주고 현장에서 표 받기\n공연 시작 전까지 들어오기'],
'자원봉사 기본교육':['2027. 1. 13.(수) 10:00 ~ 12:00','센터 강의실','봉사를 처음 시작하는 주민','20명','2027. 1. 4.(월) ~ 1. 11.(월)','센터로 전화','봉사가 처음인 분을 위한 첫걸음\n1365 가입과 봉사시간 확인 방법\n나에게 맞는 봉사 찾기'],
'자원봉사 토크콘서트':['2027. 2. 25.(목) 14:00 ~ 16:00','센터 강의실','금정구 자원봉사자 누구나','40명','2027. 2. 8.(월) ~ 2. 19.(금)','온라인 신청','봉사자 두 분의 진솔한 이야기\n묻고 답하며 서로 응원하기\n다 함께 사진 찍기'],
'설맞이 온기 나눔':['2027. 1. 27.(수) 10:00 ~ 12:00','센터 강당','금정구 주민과 봉사단 누구나','20명','2027. 1. 11.(월) ~ 1. 20.(수)','센터로 전화','떡과 과일을 상자에 정성껏 담기\n손편지 한 장씩 써서 넣기\n이웃집에 전하며 설 인사 나누기'],
'설맞이 플로깅':['2027. 2. 3.(수) 14:00 ~ 16:00','온천천 산책로','금정구 주민 누구나','30명','2027. 1. 18.(월) ~ 1. 29.(금)','1365 자원봉사포털','온천천을 걸으며 쓰레기 줍기\n고향 오는 분들을 맞이하는 거리 정리\n따뜻한 차 한잔 나누기'],
'봉사단 간담회와 한 해 계획':['2027. 2. 18.(목) 14:00','센터 강의실','봉사단 대표와 총무','25명','','센터로 참석 여부 알리기','지난해 활동 돌아보기\n올해 함께할 일 정하기\n필요한 도움 이야기하기'],
'새 캠프지기 모집과 교육':['활동 요일은 상담하며 정함','우리 동네 자원봉사캠프','꾸준히 참여할 수 있는 주민','10명','2027. 2. 1.(월) ~ 2. 19.(금)','센터로 전화 또는 방문','이웃에게 봉사 활동 안내하기\n캠프 프로그램 함께 꾸리기\n처음이어도 교육으로 준비'],
'우수프로그램 공모 준비':['','','우리 구 자원봉사단체','','2027. 2. 15.(월) ~ 3. 5.(금)','센터로 신청서 내기','우리 동네에 필요한 봉사 생각 모으기\n계획서 쓰는 방법 함께 배우기'],
'삼일절 태극기 행사':['2027. 3. 1.(월) 09:30','금정구청 광장','금정구 주민 누구나','50명','2027. 2. 8.(월) ~ 2. 19.(금)','1365 자원봉사포털','이웃에게 작은 태극기 나누기\n기념행사 진행 돕기'],
'대학 자원봉사 홍보부스':['2027. 3. 16.(화) 11:00 ~ 15:00','대학 광장','대학생 누구나','','','현장에서 바로 참여','문제 풀며 알아보는 자원봉사\n천 지갑 꾸미기 체험\n나에게 맞는 봉사 상담'],
'자원봉사 박람회 참여자 모집':['2027. 5. 15.(토) 10:00 ~ 16:00','금정구 공원','자원봉사단체와 가족','20개 단체','2027. 3. 15.(월) ~ 4. 2.(금)','센터로 신청서 내기','체험 부스 운영하기\n노래와 춤 재능 나누기']};
const MAIN=['설맞이 온기 나눔','설맞이 플로깅','자원봉사 기본교육','자원봉사 토크콘서트','새 캠프지기 모집과 교육','새해 인사와 업무 시작'],TI={'주차 감면·할인가맹점 안내':'주차·할인 혜택','연극 「보잉보잉」 관람 안내':'연극 관람','새해 인사와 업무 시작':'새해 인사','새 캠프지기 모집과 교육':'캠프지기 모집','봉사단 간담회와 한 해 계획':'봉사단 간담회','우수프로그램 공모 준비':'프로그램 공모','대학 자원봉사 홍보부스':'대학 홍보부스','자원봉사 박람회 참여자 모집':'자원봉사 박람회'};
const F=[['t','제목'],['s','한마디'],['d','일시'],['p','장소'],['w','대상'],['c','인원'],['e','신청 기간'],['h','신청 방법'],['q','문의'],['b','내용']];
const EXV=i=>{const y=Y[i],e=E[y.n]||[],c=X.cp(y.n);return {t:c?c[0][0]:y.t,s:c?c[1][0]:y.s,d:e[0]||'',p:e[1]||'',w:e[2]||'',c:e[3]||'',e:e[4]||'',h:e[5]||'',q:TEL,b:e[6]||''}};
const s=()=>{const x=S.pm=S.pm||{};x.k=x.k??0;x.l=x.l??0;x.co=x.co??-1;x.fo=x.fo??-1;x.x=x.x||{};x.n=x.n||0;const g=X.s();if(!x.on){x.on=1;if(!Object.values(g.v).some(v=>String(v||'').trim())){const i=Y.findIndex(y=>y.n===MAIN[0]);g.y=i;g.k=Y[i].k;g.th=Y[i].th??-1;g.v=EXV(i)}}return x},own=k=>String(s().x[k]||'').trim();
const pick=(k,A,ai)=>{const x=s(),i=x[k];return i===-2?own(k)||ai:i<0?ai:A[i][1]};
/* ---------- 프롬프트 ---------- */
const kind=()=>s().k===-2?[own('k')||'홍보물',(own('k')||'홍보물')+' 1장. 크기는 쓰임새에 맞게',['제목은 크게, 안내 글은 짧고 또렷하게']]:K[s().k];
const cards=()=>{const v=k=>X.val(k),B=X.lines('b'),r=(k,l)=>v(k)?[l+': '+v(k)]:[],hi=X.HI();return [['1장 표지',[v('t'),v('s')]],['2장 '+(hi?'인사':'이런 활동이에요'),B],hi?['3장 고마움',['늘 함께해 주셔서 고맙습니다']]:['3장 한눈에 보기',[...r('d','일시'),...r('p','장소'),...r('w','대상'),...r('c','인원')]],['4장 '+(hi?'새해 약속':'함께해요'),[...r('e','신청 기간'),...r('h','신청 방법'),...r('q','문의')]]]};
const FEW={포스터:'dpeh',인스타:'dp',현수막:'dp','홈페이지 이미지':'dpeh','4컷 웹툰':'dph','후기 사진':'dp'};
function req(){const x=s(),k=kind(),n=k[0],em=n==='이모티콘',ph=!!x.my||n==='후기 사진',l=x.l>=0?L[x.l]:null,few=FEW[n],v=X.val,G=(em&&x.l<2&&x.l>=0||n==='4컷 웹툰'&&x.l<2&&x.l>=0)?['선이 또렷하고 색이 맑은 귀여운 그림','다정하게 웃는 이웃과 봉사자']:null,look=G?G[0]:l?l[1]:x.l===-2&&own('l')||'이 내용에 가장 잘 어울리는 느낌으로 네가 골라 줘',who=G?G[1]:l?l[2]:'평범한 한국 이웃과 봉사자',y=X.yy(),sc=X.scene();
 const T=[v('t'),v('s'),...F.slice(2,9).filter(f=>v(f[0])&&(!few||few.includes(f[0])||f[0]==='q'&&n!=='현수막'&&n!=='후기 사진')).map(f=>f[1]+': '+v(f[0])),...(few&&n!=='후기 사진'?[]:X.lines('b').map(b=>'· '+b))].filter(Boolean);
 return ['아래 내용으로 '+n+' 이미지를 바로 만들어 줘. 설명이나 질문 없이 이미지로 답해 줘.','','[만들 것]','- '+k[1],'- 부산 금정구자원봉사센터가 봉사자와 이웃에게 보여 줄 홍보물','',
 '[그림]','- 느낌: '+look,...(em?['- 캐릭터: '+(y?y.n:v('t')||'자원봉사')+'에 어울리는 옷이나 물건을 가진 귀여운 캐릭터 하나']:ph?['- 함께 올린 사진을 크게 써 줘. 사진 속 사람의 얼굴·몸·옷·행동은 바꾸지 마']:['- 장면: '+(sc||X.lines('b')[0]||v('t')||'위 내용에 어울리는 봉사활동 장면'),'- 나오는 사람: '+who]),'- 색: '+pick('co',CO,'내용과 계절에 어울리는 색 두세 가지'),'- 제목 글씨: '+pick('fo',FO,'느낌에 어울리는, 읽기 쉬운 한글 글씨'),'',
 '[자리와 구성]',...k[2].map(t=>'- '+t),'',
 ...(em?[]:n==='카드뉴스'?['[카드마다 넣을 글]',...cards().flatMap(c=>c[1].filter(Boolean).length?['('+c[0]+')',...c[1].filter(Boolean)]:[]),'']:['[넣을 글]',...(T.length?T:['[제목을 입력하세요]']),'']),
 '[꼭 지킬 것]',...(em?['- 정해 준 짧은 말만 또렷한 한글로 쓰기']:['- 위의 글만 한 글자도 바꾸지 말고 또렷한 한글로 쓰기. 없는 날짜·숫자·전화번호는 더하지 마','- 글자와 배경의 밝기 차이를 크게 해서 어르신도 읽기 쉽게']),'- 기관 로고나 도장은 지어내지 말고 아래쪽에 작은 빈자리만 남기기',...(em||ph?[]:['- 손가락과 얼굴이 자연스럽게, 유명인을 닮지 않게'])].join('\n')}
/* ---------- 화면 ---------- */
const b=(on,f,t,c)=>'<button type="button" class="'+(c||'')+(on?' on':'')+'" aria-pressed="'+!!on+'" onclick="'+f+'">'+esc(t)+'</button>',at=v=>esc(String(v||'')).replace(/"/g,'&quot;');
const row=(k,A,ph,ai)=>{const x=s();return '<div class="pmt">'+(ai?b(x[k]===-1,"pmS('"+k+"',-1)",'AI 추천','ai'):'')+A.map((a,i)=>b(x[k]===i,"pmS('"+k+"',"+i+")",a[0])).join('')+b(x[k]===-2,"pmS('"+k+"',-2)",'기타 입력','et')+'</div>'+(x[k]===-2?'<input class="pmi" id="pm_'+k+'" aria-label="기타 입력" placeholder="'+ph+'" value="'+at(x.x[k])+'" oninput="pmO(\''+k+'\',this.value)">':'')};
function left(){const x=s(),g=X.s(),tb=n=>{const i=Y.findIndex(y=>y.n===n);return b(g.y===i&&!x.own,'pmT('+i+')',TI[n]||n)},rest=Y.filter(y=>y.k>=0&&!MAIN.includes(y.n)).map(y=>y.n),open=x.more||rest.includes((X.yy()||{}).n),c=X.say(),n=x.n;
 const rec=[0,1].map(j=>[c[0][(j+n)%c[0].length],c[1][(j+n)%c[1].length]]),ti=F.map(f=>[f[1],f[0]==='b'?g.v.b||'':g.v[f[0]]||'',{t:'예: 설, 마음을 포장합니다',s:'예: 이웃에게 전하는 설 선물',d:'예: 2027. 1. 27.(수) 10:00',p:'예: 센터 강당',w:'예: 금정구 주민 누구나',c:'예: 20명',e:'예: 2027. 1. 11. ~ 1. 20.',h:'예: 센터로 전화',q:TEL,b:'예: 떡과 과일을 상자에 담기'}[f[0]],f[0]==='b'?1:0]);
 return '<div class="pml"><div class="gl">1. 무엇을 만들까요?</div>'+row('k',K,'예: 초대장, 스티커, 접이식 안내지')
 +'<div class="gl">2. 어떤 내용인가요?</div><div class="pmt">'+MAIN.map(tb).join('')+(open?rest.map(tb).join(''):b(0,'pmM()','다른 사업 보기'))+b(!!x.own,'pmN()','기타 입력','et')+'</div>'
 +'<div class="gl">3. 내용 입력 <small>연습용 예시예요. 우리 행사에 맞게 고치세요</small></div><div class="pmt">'+(X.yy()?b(0,'pmX()','예시로 채우기'):'')+b(0,'pmC()','모두 지우기')+b(x.mm,'pmMm()','회의 메모로 채우기','et')+'</div>'
 +(x.mm?'<div class="pmm"><textarea id="pmmt" rows="6" aria-label="회의 메모" placeholder="회의 메모를 그대로 붙여 넣으세요" oninput="pmMt(this.value)">'+esc(x.mt||'')+'</textarea><div class="pmt">'+b(0,'pmMx()','연습용 메모 넣기')+b(0,'pmMg()','메모 내용으로 채우기','go')+'</div></div>':'')
 +gjLines('pm','입력하세요',ti,(i,v)=>{X.s().v[F[i][0]]=v;save();later()})
 +'<div class="pmr"><b>추천 문구</b><div class="pmt">'+rec.map((r,j)=>'<button type="button" class="'+(g.v.t===r[0]&&g.v.s===r[1]?'on':'')+'" onclick="pmW('+j+')">'+esc(r[0])+'<small>'+esc(r[1])+'</small></button>').join('')+b(0,'pmWn()','다른 문구 보기')+'</div></div>'
 +'<div class="gl">4. 어떤 느낌으로 할까요?</div>'+row('l',L,'예: 레고 블록 느낌, 옛날 영화 포스터 느낌',1)
 +'<details class="pmd"'+(x.op?' open':'')+' ontoggle="pmD(this.open)"><summary>색과 글씨도 고르기</summary><b>색</b>'+row('co',CO,'예: 보라색과 흰색',1)+'<b>제목 글씨</b>'+row('fo',FO,'예: 풍선처럼 부푼 글씨',1)+'</details>'
 +'<label class="pmc"><input type="checkbox" '+(x.my||x.k===7?'checked ':'')+(x.k===7?'disabled ':'')+'onchange="pmY(this.checked)">내 활동사진도 함께 넣어서 만들기</label></div>'}
function right(){const k=kind();return '<div class="bar pmb"><span class="t">'+esc(k[0])+' 프롬프트</span><button class="btn p" onclick="pmA(\'gpt\')">챗GPT로 만들기</button><button class="btn" onclick="pmA(\'gemini\')">제미나이로 만들기</button><button class="btn" onclick="pmA(\'muse\')">뮤즈로 만들기</button><button class="btn" onclick="pmA(\'copy\')">복사</button></div><div class="out mkr"><div id="pmq" contenteditable="plaintext-only" role="textbox" aria-multiline="true" aria-label="프롬프트">'+esc(req())+'</div>'
 +(s().my||s().k===7?'<p class="pmn">AI가 열리면 활동사진을 먼저 올린 뒤 보내세요. 얼굴이 나온 분의 허락을 받은 사진만 쓰세요.</p>':'')+'<p class="pmn">완성된 이미지는 글자와 날짜를 꼭 확인하세요. AI가 만든 사람 사진을 실제 활동사진으로 소개하지 마세요.</p>'
 +'<section class="pmk"><div class="pmkh"><b>바로 만든 이미지 2장</b><small>급할 때 쓰는 간단한 이미지예요</small><label class="btn">사진 넣기<input type="file" accept="image/*" multiple onchange="gnAdd(this)"></label></div>'+X.quick(['po','im'])+'</section></div>'}
/* ---------- 동작 ---------- */
let tm;const later=()=>{clearTimeout(tm);tm=setTimeout(()=>{const o=document.querySelector('.mkr'),y=o&&o.scrollTop;RIGHT();const n=document.querySelector('.mkr');if(n&&y)n.scrollTop=y},300)},keep=()=>{save();gjKeep()};
window.pmS=(k,i)=>{s()[k]=i;keep();if(i===-2){const e=$('pm_'+k);e&&e.focus({preventScroll:true})}};window.pmO=(k,v)=>{s().x[k]=v;save();later()};window.pmM=()=>{s().more=1;keep()};
window.pmT=i=>{const x=s();x.own=0;x.n=0;gnY(i);X.s().v=EXV(i);keep()};window.pmX=()=>{const i=X.s().y;if(i>=0)pmT(i)};
window.pmN=()=>{const x=s(),g=X.s();x.own=1;g.y=-1;g.k=1;g.th=-1;g.sh={};g.v={q:TEL};keep();const t=$('gl_pm');t&&t.focus({preventScroll:true})};window.pmC=()=>{X.s().v={};keep()};
const rc=j=>{const c=X.say(),n=s().n;return [c[0][(j+n)%c[0].length],c[1][(j+n)%c[1].length]]};window.pmW=j=>{const r=rc(j),v=X.s().v;v.t=r[0];v.s=r[1];keep()};window.pmWn=()=>{s().n+=2;keep()};
window.pmMm=()=>{s().mm=!s().mm;keep()};window.pmMt=v=>{s().mt=v;save()};window.pmMx=()=>{s().mt=GAMEMO.MX[0][1];keep()};
window.pmMg=()=>{const x=s(),T=String(x.mt||'').trim();if(!T){toast('회의 메모를 먼저 넣어 주세요');return}const v=GAMEMO.pars(T),g=X.s(),i=Y.findIndex(y=>y.k>=0&&T.includes(y.n));g.y=i;g.k=i>=0?Y[i].k:0;g.th=i>=0?Y[i].th??-1:-1;g.sh={};delete v.n;g.v=Object.assign({q:TEL},v);x.own=i<0?1:0;x.mm=false;keep();const no=[['t','제목'],['d','일시'],['p','장소']].filter(a=>!v[a[0]]).map(a=>a[1]);toast(no.length?no.join('·')+'은(는) 메모에 없어요. 직접 적어 주세요':'메모 내용으로 채웠어요')};
window.pmD=o=>{s().op=o?1:0;save()};window.pmY=v=>{s().my=v;save();later()};
window.pmA=a=>{const t=$('pmq').innerText.trim();if(a==='copy')copyTxt(t);else if(a==='muse'){copyTxt(t);window.open('https://muse.ai/','_blank','noopener');toast('프롬프트를 복사했어요. 뮤즈에 붙여 넣으세요')}else openAI(a,t)};
/* 이미지의 글자를 누르면 입력 칸으로 간다 */
const _f=window.gnFoc;window.gnFoc=function(){if(VIEW!=='gongji')return _f.apply(this,arguments);const e=$('gl_pm');if(e){e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}};
VIEWS.gongji=()=>{s();return view('홍보물 만들기',left(),right)};RSTKEYS.gongji=['gn','pm'];window.GJPM={K,L,req,s,EXV};
{const T=window.GJL10,i=T?T.findIndex(q=>q[0]==='홍보물 만들기'):-1;if(i>=0)T[i][1]='포스터·카드뉴스·웹툰'}
const css=document.createElement('style');css.textContent='.pml{display:grid;gap:8px}.pmt{display:flex;flex-wrap:wrap;gap:6px}#app .pmt button{border:1px solid #d5dbe0;background:#fff;color:#302A2C;border-radius:8px;min-height:36px;padding:4px 11px;font-size:15px;text-align:left;word-break:keep-all}#app .pmt button.ai{border-color:#8C6BD1;color:#5B3BA3;background:#F7F3FF}#app .pmt button.et{border-color:#E8A45C;background:#FFF1E4;color:#8A4308}#app .pmt button.on,#app .pmt button.go{background:#237A4B;border-color:#237A4B;color:#fff}#app .pmt button.ai.on{background:#6B49B8;border-color:#6B49B8}#app .pmt button.et.on{background:#D9602B;border-color:#D9602B}.pmt button small{display:block;font-size:14px;opacity:.85}.pmi,.pmm textarea{width:100%;box-sizing:border-box;border:1px solid #E8A45C;border-radius:9px;padding:8px 11px;font:inherit;font-size:15.5px;line-height:1.55;background:#fff}.pmm{display:grid;gap:6px}.pmr{display:grid;gap:5px}.pmr>b,.pmd b{font-size:15px;font-weight:600;color:#1D5636}.pmd{border:1px solid #d9ebdf;border-radius:10px;padding:8px 11px;background:#fff}.pmd summary{cursor:pointer;font-size:15px;color:#1D5636}.pmd b{display:block;margin:8px 0 4px}.pmc{display:flex;gap:8px;align-items:center;font-size:15px}.pmc input{width:18px;height:18px;accent-color:#237A4B}#pmq{white-space:pre-wrap;overflow-wrap:anywhere;border:1.5px solid #7FC29B;border-radius:12px;background:#fff;padding:14px 16px;font-size:15.5px;line-height:1.65;color:#302A2C}.pmn{margin:8px 2px 0;font-size:14.5px;color:#5b5558}.pmk{margin-top:18px;border-top:1px dashed #F0CFA8;padding-top:12px}.pmkh{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin-bottom:8px}.pmkh b{font-size:16px;color:#8A4308;font-weight:600}.pmkh small{font-size:14.5px;color:#5b5558;margin-right:auto}.pmkh label{position:relative;overflow:hidden;cursor:pointer}.pmkh input{position:absolute;inset:0;opacity:0;font-size:0;cursor:pointer}';document.head.appendChild(css);
if(['home','gongji','y27'].includes(VIEW))render();
})();
