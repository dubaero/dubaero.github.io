/* 2026.12.29 홍보물 자동 만들기: 프로그램을 고르면 문구가 채워지고, 글자가 들어간 그림 요청문을 챗GPT로 바로 연다. 넣은 그림은 이 기기 밖으로 나가지 않는다. */
(function(){
'use strict';
const TEL='051-512-2461';
/* [이름, 제목 자리, 한 줄 소개, 칸[키,이름,예시], 순서 상자 이름, 기본 순서, 버튼 글, 예시 순서] */
const F={d:['d','일시'],per:['d','신청 기간'],p:['p','장소'],w:['w','대상'],n:['n','인원'],h:['h','신청 방법'],g:['g','혜택']};
const c=(k,ex,l)=>[F[k][0],l||F[k][1],ex];
const KD=[
['공연·초대권','[공연 이름] 초대권 신청 안내','자원봉사자를 초대합니다',[c('d','1월 16일(토) 오후 3시','공연 일시'),c('p','○○소극장'),c('w','금정구 자원봉사자'),c('n','선착순 20명 (1인 2매)','신청 인원'),['r','신청 기간','1월 4일(월) ~ 1월 8일(금)'],c('h','온라인 신청서 작성')],'꼭 확인하세요','신청 결과는 문자로 따로 안내합니다\n공연 10분 전까지 도착해 주세요','초대권 신청하기','','새해맞이 연극 초대권 신청 안내'],
['이달의 봉사미션','[몇 월] 봉사미션','함께 걷고, 함께 나눠요',[c('d','1월 1일 ~ 1월 31일','참여 기간'),c('w','누구나'),['m','미션 내용','동네를 걸으며 쓰레기 줍기'],c('g','봉사시간 1시간','인정 시간'),['o','제출할 것','활동 사진 3장과 후기']],'참여 순서','참여 신청하기\n미션 활동하기\n사진과 후기 올리기\n확인 후 봉사시간 인정','봉사미션 참여하기','','1월 봉사미션, 쓰담걷기'],
['혜택 안내','[혜택 이름] 안내','봉사자 여러분께 드리는 고마움',[c('d','1월 11일(월) ~ 1월 15일(금)','이용 기간'),c('w','누적 봉사시간 100시간 이상'),c('g','참여 가게 10% 할인'),c('p','할인가맹점 (목록은 센터 누리집)','이용 장소'),c('h','모바일 자원봉사자증 보여 주기','이용 방법')],'이용 순서','자원봉사자증 준비하기\n이용할 곳 확인하기\n계산할 때 보여 주기','혜택 자세히 보기','','우수봉사자 할인 혜택 안내'],
['행사 안내','[행사 이름]','한 해의 봉사를 함께 나누는 자리',[c('d','1월 20일(수) 오후 2시'),c('p','금정구자원봉사센터 강의실'),c('w','금정구 자원봉사자'),c('n','100명','참석 인원'),c('h','온라인 사전 신청'),c('g','참석자 기념품','준비한 것')],'행사 순서','여는 무대\n센터 활동 소개\n우수봉사자 시상\n기념 촬영','사전 신청하기','','새해 자원봉사자 만남의 날'],
['공모전·이벤트','[공모전 이름] 참여 안내','여러분의 봉사 이야기를 들려주세요',[c('per','1월 4일(월) ~ 1월 22일(금)','접수 기간'),c('w','봉사활동에 참여한 누구나'),['m','참여 주제','기억에 남는 봉사 순간'],c('h','사진 1장과 글 300자 온라인 제출','참여 방법'),c('g','우수작 10명 기념품'),['r','결과 발표','2월 1일(월) 센터 누리집']],'참여 순서','봉사 사진 고르기\n짧은 이야기 쓰기\n온라인으로 제출하기','지금 참여하기','','봉사 이야기 공모전 참여 안내'],
['설문조사','[설문 이름] 참여 안내','여러분의 의견을 들려주세요',[c('per','1월 4일(월) ~ 1월 15일(금)','설문 기간'),c('w','금정구 자원봉사자'),c('n','선착순 100명','참여 인원'),c('h','온라인 설문 (약 5분)','참여 방법'),c('g','참여자 기념품','답례품')],'알려 드려요','응답 내용은 통계로만 사용합니다\n답례품은 센터에서 받으실 수 있습니다','설문 참여하기','','자원봉사 만족도 설문조사'],
['표창·추천','[표창 이름] 후보자 추천','숨은 봉사자를 추천해 주세요',[c('per','1월 4일(월) ~ 1월 15일(금)','추천 기간'),c('w','꾸준히 활동한 봉사자와 봉사단체','추천 대상'),c('n','10명','선정 인원'),c('h','추천서를 센터에 제출','추천 방법'),['r','결과 안내','2월 1일(월) 개별 연락']],'낼 서류','추천서\n공적 내용\n개인정보 동의서','추천서 받기','','우수봉사자 표창 후보자 추천'],
['봉사자 모집','[활동 이름] 봉사자 모집','함께할 봉사자를 기다립니다',[c('d','1월 20일(수) 오후 2시 ~ 4시','활동 일시'),c('p','금정구자원봉사센터'),c('w','중학생 이상 누구나'),c('n','20명','모집 인원'),['m','활동 내용','나눔 물품 만들기와 포장'],c('h','1365 자원봉사포털에서 신청'),c('g','봉사시간 2시간 인정','인정 시간')],'신청 순서','1365 자원봉사포털 로그인\n활동 이름 검색\n신청하기 누르기','봉사 신청하기','','온기나눔 꾸러미 봉사자 모집'],
['교육·참여자 모집','[교육 이름] 참여자 모집','배우고 나누는 즐거움',[c('d','1월 27일(수) 오전 10시 ~ 12시','일시'),c('p','금정구자원봉사센터 강의실'),c('w','금정구 자원봉사자'),c('n','선착순 20명','모집 인원'),['r','신청 기간','1월 11일(월) ~ 1월 20일(수)'],c('h','전화 또는 온라인 신청'),c('g','없음 (무료)','수강료')],'배우는 내용','자원봉사 기본 이해\n활동할 때 지킬 점\n1365 포털 쓰는 법','교육 신청하기','','자원봉사자 기본교육 수강생 모집'],
['변경 안내','[행사·모집 이름] 변경 안내','바뀐 내용을 꼭 확인해 주세요',[['a','바뀌기 전','1월 20일(수) 오후 2시'],['b','바뀐 후','1월 27일(수) 오후 2시'],['y','바뀐 까닭','장소 사정'],c('p','금정구자원봉사센터 강의실'),c('w','이미 신청한 분 모두')],'신청하신 분께','이미 신청한 분은 다시 신청하지 않아도 됩니다\n참석이 어려우면 센터로 연락해 주세요','바뀐 내용 보기','','봉사자 교육 일정 변경 안내'],
['업무·휴관 안내','센터 업무 안내','이용에 참고해 주세요',[c('d','1월 27일(수) 오전 10시 ~ 12시'),['y','까닭','직원 교육'],['m','안내 내용','사무실 방문과 전화 상담이 어렵습니다'],['r','다시 여는 때','1월 27일(수) 오후 1시']],'부탁드려요','급한 일은 문자로 남겨 주세요\n너른 양해 부탁드립니다','센터에 문의하기','','센터 업무 잠시 멈춤 안내'],
['채용 안내','[채용 분야] 채용 안내','함께 일할 분을 찾습니다',[['m','모집 분야','자원봉사 사업 담당'],c('n','1명','모집 인원'),c('per','1월 4일(월) ~ 1월 15일(금)','접수 기간'),c('h','이메일 또는 방문 접수','접수 방법'),['r','면접','1월 22일(금) 예정']],'전형 순서','서류 심사\n면접 심사\n최종 합격자 발표','공고문 자세히 보기','','센터 직원 채용 안내']];
const LK=[['구름 주황','#FF9A6B','#FFFFFF','#D9541E','#3B2418','cloud'],['물감 보라','#FFFDF9','#FFFFFF','#7A4E9C','#3A2A46','paint'],['진분홍','#C8004F','#FFFFFF','#B30048','#3A1022','dots'],['겨울 남색','#243F6B','#FFFFFF','#294766','#1B2F45','snow'],['새싹 초록','#DDF1E3','#FFFFFF','#237A4B','#163E29','leaf'],['깔끔한 하양','#FFFFFF','#F6F7F9','#294766','#1E2A36','line']];
/* 만들 홍보물: [이름, 설명, 크기 문장, 구성 문장] */
const FM=[
['신청 안내 포스터','A4 세로 1장','A4 세로(비율 210:297) 포스터 1장','맨 위에 큰 제목, 가운데에 활동 그림, 아래에 신청 정보를 표처럼 정리하고 맨 아래에 신청 버튼 모양과 문의처를 넣어 줘.'],
['카드뉴스','정사각형 4장','정사각형(1:1) 카드뉴스',''],
['전단지','나눠 주는 A4 1장','A4 세로 전단지 1장, 인쇄할 때 잘리지 않게 가장자리 여백을 둬','위쪽 절반은 제목과 그림, 아래쪽 절반은 신청 정보와 순서를 칸으로 나누어 읽기 쉽게 정리해 줘.'],
['인스타·밴드 그림','세로 1장','세로(4:5) SNS 이미지 1장','휴대폰에서 바로 읽히게 제목을 아주 크게, 신청 정보는 짧은 줄로 넣어 줘.'],
['홈페이지 팝업','세로 1장','세로(3:4) 홈페이지 팝업 이미지 1장','제목과 날짜가 먼저 보이게 하고 아래에 신청 버튼 모양을 크게 넣어 줘.'],
['현수막·배너','가로 1장','가로로 긴(16:9) 배너 1장','왼쪽에 큰 제목과 날짜·장소, 오른쪽에 활동 그림을 넣고 글자 수가 많지 않게 배치해 줘.'],
['홍보 영상','세로 8초 (릴스·쇼츠)','세로(9:16)',''],['홍보 움짤','정사각형, 계속 반복','정사각형(1:1)','']];
const AR=['따뜻한 수채화','귀여운 3D 캐릭터','깔끔한 그림','동화책 그림','종이 오리기','색연필 손그림','사진처럼','한국 전통 느낌','점토 인형','옛날 인쇄물 느낌'];
const MO=['가족처럼 다정하게','밝고 신나게','차분하고 믿음직하게','감동 있게','계절 느낌으로'];
const TINT=['연한 주황과 흰색, 구름 모양 테두리','연보라·연두·살구색이 번지는 물감 배경','진한 분홍과 흰색','남색 바탕에 흰 눈송이','연한 초록과 새싹 잎','흰 바탕에 남색 글자, 주황 포인트'];
const HIDE=[9,10,11];
const LY=[['제목 크게','제목을 화면의 3분의 1 정도로 아주 크게 넣어 줘.'],['그림 가득','활동 그림을 화면 전체에 채우고, 글자는 반투명 흰 판 위에 올려 줘.'],['칸으로 깔끔하게','신청 정보를 아이콘이 붙은 둥근 칸으로 나누어 정리해 줘.'],['액자 모양','활동 그림을 둥근 액자 안에 넣고 둘레를 꽃과 리본으로 꾸며 줘.'],['스크랩북','찢은 종이와 테이프, 스티커로 꾸민 다이어리처럼 배치해 줘.'],['잡지 표지','여백을 넉넉히 두고 잡지 표지처럼 세련되게 배치해 줘.'],['만화 말풍선','봉사자 캐릭터가 말풍선으로 소개하는 만화처럼 배치해 줘.']];
/* 누르면 바로 들어가는 값 */
const PK={p:['금정구자원봉사센터','금정구자원봉사센터 강의실','자원봉사캠프','금정구청','지역 경로당','학교'],w:['누구나','중학생 이상 누구나','금정구 자원봉사자','대학생','가족','봉사단체','어르신'],n:['10명','20명','30명','50명','100명','제한 없음'],h:['1365 자원봉사포털에서 신청','전화 신청','온라인 신청서 작성','센터 방문 신청','QR로 신청']};
const PG={7:['봉사시간 1시간 인정','봉사시간 2시간 인정','봉사시간 3시간 인정','봉사시간 4시간 인정'],8:['무료','재료비 별도']};
const DR=/\d{1,2}월 \d{1,2}일\([일월화수목금토]\)/g,TR=/(오전|오후) \d{1,2}시( \d{1,2}분)?( ~ (오전 |오후 )?\d{1,2}시( \d{1,2}분)?)?/;
const dtx=s=>{const d=new Date(s+'T00:00');return (d.getMonth()+1)+'월 '+d.getDate()+'일('+'일월화수목금토'[d.getDay()]+')'};
const tx=(s,no)=>{const [h,m]=s.split(':').map(Number);return (no?'':h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'')};
/* 고른 프로그램에 맞춰 제목·소개·내용을 채운다. 날짜·장소·인원은 예시로 넣는다. */
const SUB={give:'정성을 담아 이웃에게 전해요',talent:'가진 재능을 이웃과 나눠요',eco:'함께 걷고, 함께 깨끗하게',camp:'이웃과 함께 알리고 실천해요',edu:'함께 배우고 함께 나눠요'};
const STEP={give:'활동 안내 듣기\n함께 만들고 포장하기\n이웃에게 전하기',talent:'활동 안내 듣기\n재능 나누기\n소감 나누기',eco:'안전 수칙 확인하기\n함께 걸으며 정리하기\n분리배출하기',camp:'역할 나누기\n이웃에게 알리기\n소감 나누기',edu:'인사와 순서 안내\n배우고 직접 해 보기\n질문과 소감 나누기'};
const base=p=>p.replace(/\s*(모집|안내)$/,'');
function auto(k){const D=KD[k],p=P()||'[프로그램 이름]',a=gjActOf(p),ty=a?a[2]:'give',b=base(p),o={c:TEL};D[3].forEach(x=>o[x[0]]=x[2]);
 o.t=[b+' 초대권 신청 안내',b+' 봉사미션',b+' 혜택 안내',p,b+' 이야기 공모전',b+' 만족도 조사',b+' 우수 참여자 추천',b+' 봉사자 모집',b+' 참여자 모집'][k]||D[8];
 if(k===4&&/공모전/.test(p))o.t=p+' 참여 안내';o.s=[0,4,5,6].includes(k)?D[2]:SUB[ty];const m=a?a[1]:'';
 if(k===2&&!/가맹점/.test(p)){o.s='봉사자 여러분을 응원합니다';o.g=m||o.g;o.w='금정구 자원봉사자';o.p='금정구자원봉사센터';o.h='센터로 문의';o.L='대상 확인하기\n센터에 문의하기\n안내 받기'}if(k===1){o.m=m||o.m}if(k===4)o.m=b+'에서 기억에 남는 순간';
 if(k===7){o.m=m||o.m;o.w=ty==='talent'?'재능을 나누고 싶은 누구나':o.w}
 if(k===8){o.L=STEP[ty];o.s=m||o.s}if(k===3){o.s=m||o.s}
 if(a&&/(\d+)(명|팀|곳)/.test(a[4])&&[3,7,8].includes(k)){const q=/(\d+)(명|팀|곳)/.exec(a[4]);o.n=q[1]+q[2]}
 return o}
const guess=()=>{const p=P(),a=gjActOf(p);return /공모전/.test(p)?4:/봉사자 소개/.test(p)?6:/인정|배지|보험/.test(p)?2:/의 날|음악회|책다방|행사/.test(p)?3:a&&a[2]==='edu'?8:/쓰담|걷기/.test(p)?1:/혜택|가맹점/.test(p)?2:7};
const N=()=>{S.nt=S.nt||{};const n=S.nt;n.l=n.l??0;n.f=n.f??0;n.r=n.r??0;n.o=n.o??0;n.y=n.y??0;n.dt=n.dt||{};n.v=n.v||{};n.e=n.e||{};if(n.p!==P()){if(!n.fix)n.k=guess();n.p=P();n.v={}}if(n.k==null||HIDE.includes(n.k))n.k=7;
 if(!n.v[n.k]){const o=auto(n.k),has=new Set(KD[n.k][3].map(x=>x[0]).concat('c','u'));Object.keys(n.e).forEach(q=>{if(has.has(q))o[q]=n.e[q]});n.v[n.k]=o}return n};
const val=()=>{const n=N(),D=KD[n.k],v=n.v[n.k],g=k=>(v[k]||'').trim();return {D,t:g('t')||D[1],s:g('s')||D[2],rows:D[3].map(f=>[f[1],g(f[0])||'['+f[1]+']',f[0]]).filter(r=>g(r[2])!=='-'),list:(v.L==null?D[5]:v.L).split('\n').map(x=>x.trim()).filter(Boolean),u:g('u'),c:g('c')||TEL}};
const isNum=D=>/순서/.test(D[4]);
/* ---- 함께 올릴 글 ---- */
function posts(){const v=val(),R=v.rows.map(r=>'○ '+r[0]+': '+r[1]).join('\n'),L=v.list.map((l,i)=>(isNum(v.D)?(i+1)+'. ':'- ')+l).join('\n'),key=v.rows.slice(0,3).map(r=>r[0]+': '+r[1]).join('\n');
 const a=gjActOf(P()),what=a?a[1]:v.s,nt=P().replace(/[^가-힣A-Za-z0-9]/g,''),E={'일시':'🗓','장소':'📍','대상':'🙋','인원':'👥'},ic=l=>(Object.keys(E).find(q=>l.includes(q))?E[Object.keys(E).find(q=>l.includes(q))]:/기간/.test(l)?'🗓':'✔')+' ',RE=v.rows.map(q=>ic(q[0])+q[0]+' '+q[1]).join('\n'),link=v.u?'\n\n👉 '+v.D[6]+'\n'+v.u:'',how=(v.rows.find(q=>q[2]==='h')||['',''])[1],tags='#금정구자원봉사센터 #'+nt+' #자원봉사 #금정구';
 return [['네이버 블로그',`[제목] ${v.t} | 금정구자원봉사센터\n\n안녕하세요, ${ORG}입니다.\n오늘은 ${P()} 소식을 전해 드려요.\n\n[만든 포스터나 카드뉴스 넣기]\n\n■ ${P()}, 어떤 활동인가요?\n${v.s}.\n하는 일은 ‘${what}’입니다.\n혼자서는 작은 일이지만 여럿이 함께하면 이웃에게 큰 힘이 됩니다.\n\n■ 한눈에 보기\n${v.rows.map(q=>'· '+q[0]+': '+q[1]).join('\n')}${L?`\n\n■ ${v.D[4]}\n${L}`:''}\n\n■ 처음이어도 괜찮아요\n처음 오시는 분도 담당자가 차근차근 안내해 드립니다. 궁금한 점은 편하게 물어보세요.${link}\n\n문의: ${ORG} ${v.c}\n\n${tags}`],
 ['밴드',`📢 ${v.t}\n\n${v.s}!\n${P()}, 함께해 주세요.\n\n${RE}${link}\n\n주변에도 널리 알려 주세요 😊\n문의 ${v.c}\n\n#금정구자원봉사센터 #${nt}`],
 ['인스타그램',`${v.t} 🧡\n\n${v.s}\n\n${v.rows.slice(0,4).map(q=>ic(q[0])+q[1]).join('\n')}${how?'\n✍️ '+how:''}\n\n함께하고 싶은 친구를 댓글로 불러 주세요!\n\n${tags} #부산봉사 #나눔`],
 ['카카오톡 채널',`[${ORG}]\n${v.t}\n\n${v.s} 🧡\n\n${RE}${link}\n\n문의 ${v.c}`],
 ['홈페이지 글',`[제목] ${v.t}\n\n안녕하십니까? ${ORG}입니다.\n${P()} 관련 내용을 아래와 같이 안내드립니다.\n\n${R}${L?`\n\n■ ${v.D[4]}\n${L}`:''}${v.u?'\n\n■ 바로가기\n'+v.u:''}\n\n○ 문의: ${ORG} ${v.c}`],
 ['문자',`[${ORG}]\n${v.t}\n${key}${v.u?'\n'+v.u:''}\n문의 ${v.c}`]]}
/* 글자까지 모두 넣은 그림 요청문 */
function ask(){const n=N(),v=val(),F=FM[n.f],a=gjActOf(P()),scene=a?a[1]:v.s,L=v.list.map((l,i)=>(isNum(v.D)?(i+1)+'. ':'- ')+l).join('\n'),R=v.rows.map(q=>q[0]+': '+q[1]).join('\n'),call=v.D[6]+' / 문의 '+ORG+' '+v.c;
 const style='- 그림 느낌: '+AR[n.r]+' / 분위기: '+MO[n.o]+'\n- 디자인: '+LY[n.y][1]+'\n- 색: '+TINT[n.l]+'\n- 그림 내용: "'+P()+'" 활동 장면('+scene+'). 봉사자와 이웃이 함께 있는 모습으로 그려 줘. 실제 인물이나 기존 캐릭터, 기관 로고는 그리지 마.';
 const rule='[꼭 지킬 것]\n- 아래 문구를 한 글자도 바꾸지 말고 그림 안에 한글로 크고 또렷하게 넣어 줘. 없는 날짜·숫자·문구는 더하지 마.\n- 글자는 배경과 뚜렷하게 구분되는 색으로, 그림에 가려지지 않게 해 줘.\n- 질문하지 말고 바로 이미지로 만들어 줘.';
 if(n.f>5){const gif=n.f===7,wh=v.rows.filter(q=>['d','per','p'].includes(q[2])).map(q=>q[1]).join(' / ');return '"'+v.t+'" '+(gif?'홍보 움짤(GIF) 파일 1개를':'홍보 영상을')+' 만들어 줘.\n\n[만드는 방법]\n- 크기: '+F[2]+', 길이 '+(gif?'4초, 계속 반복되게':'8초')+'\n- 그림 느낌: '+AR[n.r]+' / 분위기: '+MO[n.o]+'\n- 색: '+TINT[n.l]+'\n'+(gif?'- 영상 파일로만 만들 수 있으면 짧은 영상으로 만들어 줘.':'- 소리: 밝고 따뜻한 배경 음악, 말소리는 넣지 마')+'\n\n[장면]\n- 처음: "'+P()+'" 활동을 준비하는 봉사자들\n- 가운데: '+scene+'\n- 끝: 봉사자와 이웃이 함께 웃는 모습, 신청 안내\n\n[자막]\n- 처음: '+v.t+'\n- 가운데: '+v.s+'\n- 끝: '+wh+' / '+v.D[6]+' / 문의 '+v.c+'\n\n[꼭 지킬 것]\n- 실제 인물이나 기존 캐릭터, 기관 로고는 넣지 마.\n- 자막은 한 글자도 바꾸지 마. 한글이 깨지면 자막 없이 만들어 줘.'}
 if(n.f===1){const cut=v.rows.filter(q=>['d','p','w','n','a','b'].includes(q[2])),etc=v.rows.filter(q=>!cut.includes(q)),j=q=>q.map(z=>z[0]+': '+z[1]).join('\n');
  const C=[[v.t,v.s,v.rows[0][0]+': '+v.rows[0][1]].join('\n'),'이렇게 진행해요\n'+j(cut),v.D[4]+'\n'+L,[...(etc.length?[j(etc)]:[]),v.D[6],'문의 '+ORG+' '+v.c].join('\n')];
  return '지금 바로 "'+v.t+'" 카드뉴스 이미지 4장을 만들어 줘.\n\n[만드는 방법]\n- '+F[2]+' 4장. 한 그림에 4장을 모아 넣지 말고 1장씩 따로 만들어 줘.\n- 4장의 색·글씨체·캐릭터를 똑같이 맞춰 줘.\n- 한 번에 1장만 나오면 1장부터 만들고, 내가 "다음"이라고 하면 이어서 만들어 줘.\n'+style+'\n\n'+rule+'\n\n'+C.map((c,i)=>'[카드 '+(i+1)+' 문구]\n'+c).join('\n\n')}
 const short=n.f===5?v.rows.filter(q=>['d','p','w','h'].includes(q[2])).map(q=>q[0]+': '+q[1]).join('\n'):R;
 return '지금 바로 "'+v.t+'" '+F[0]+' 이미지를 만들어 줘.\n\n[만드는 방법]\n- 크기: '+F[2]+'.\n- 구성: '+F[3]+'\n'+style+(n.q?'\n- 오른쪽 아래에 QR을 붙일 흰 네모 칸을 비워 줘.':'')+'\n\n'+rule+'\n\n[그림에 넣을 문구]\n'+v.t+'\n'+v.s+'\n\n'+short+([0,2].includes(n.f)&&L?'\n\n'+v.D[4]+'\n'+L:'')+'\n\n'+call}
const put=(k,v)=>{const n=N();n.v[n.k][k]=v;if('dpwnhcu'.includes(k))n.e[k]=v;save();gjKeep()};
window.ntP=(k,i)=>put(k,(k==='g'?PG[N().k]:PK[k])[i]);
/* 달력에서 고른 날짜·시간을 문구로 바꾼다 */
window.ntDt=(k,j,val)=>{const n=N(),ex=KD[n.k][3].find(q=>q[0]===k)[2],D=n.dt[k]=n.dt[k]||[];D[j]=val;let s=n.v[n.k][k]||'';const two=(ex.match(DR)||[]).length>1||(ex.match(/\d{1,2}월 \d{1,2}일/g)||[]).length>1;
 if(two){const L=s.split(' ~ '),a=D[0]?dtx(D[0]):L[0],b=D[1]?dtx(D[1]):(L[1]||'[마감일]');if(D[0]&&D[1]&&D[1]<D[0]){toast('끝나는 날이 시작하는 날보다 빨라요');return}s=a+' ~ '+b}
 else{if(!(s.match(DR)||[]).length)s=ex;if(D[0])s=s.replace(DR,dtx(D[0]));if(D[2]||D[3]){const a=D[2]?tx(D[2]):(TR.exec(s)||[''])[0].split(' ~ ')[0];if(D[2]&&D[3]&&D[3]<=D[2]){toast('끝나는 시간이 시작 시간보다 빨라요');return}const same=D[2]&&D[3]&&(+D[2].slice(0,2)<12)===(+D[3].slice(0,2)<12);const w=a+(D[3]?' ~ '+tx(D[3],same):'');s=TR.test(s)?s.replace(TR,w):s+' '+w}}
 put(k,s)};

window.ntS=(k,v)=>{N()[k]=v;save();gjKeep()};
/* ---- 동작 ---- */
window.ntK=i=>{const n=N();n.k=i;n.fix=1;save();gjKeep()};window.ntL=i=>{N().l=i;save();gjKeep()};
let tm;window.ntT=(k,v)=>{const n=N();n.v[n.k][k]=v;if('dpwnhcu'.includes(k))n.e[k]=v;save();clearTimeout(tm);tm=setTimeout(()=>RIGHT(),300)};
window.ntDemo=()=>{const n=N();n.e={};n.v={};save();gjKeep();toast('문구를 처음 상태로 채웠어요')};
/* 받은 공문·메모를 붙이면 '이름: 내용' 줄을 칸에 나눠 넣는다 */
const AL={d:/일시|기간|날짜|일정|시간/,p:/장소|곳/,w:/대상/,n:/인원|명수/,h:/방법|접수처/,g:/혜택|답례|기념품|인정|수강료|상금/,r:/신청\s*기간|접수\s*기간|발표|결과|면접|다시/,m:/내용|주제|분야/,y:/까닭|사유|이유/,c:/문의|연락|전화/,u:/링크|주소창|바로가기|누리집\s*주소/};
window.ntPaste=()=>{const s=document.getElementById('ntp').value.trim();if(!s){toast('내용을 먼저 붙여 넣어 주세요');return}const n=N(),D=KD[n.k],o=n.v[n.k],used=new Set(),rest=[];let tt=0;
 s.split('\n').map(a=>a.replace(/^[\s○●■□▶※·\-*\d.)가-힣]{0,1}[\s.)]*/,m=>/[가-힣]/.test(m)&&!/[.)]/.test(m)?m:'').trim()).filter(Boolean).forEach(l=>{const url=/(https?:\/\/\S+)/.exec(l);if(url){o.u=url[1];used.add('u');if(l.replace(url[1],'').replace(/[^가-힣]/g,'').length<8)return}const m=/^([^:：]{1,12})\s*[:：]\s*(.+)$/.exec(l);if(m){const nm=m[1].replace(/\s/g,'');if(/^제목$/.test(nm)){o.t=m[2];tt=1;return}const ex=D[3].find(f=>f[1].replace(/\s/g,'')===nm)||D[3].find(f=>!used.has(f[0])&&AL[f[0]]&&AL[f[0]].test(nm));const k=ex?ex[0]:AL.c.test(nm)?'c':'';if(k&&!used.has(k)){o[k]=m[2];used.add(k);return}}rest.push(l)});
 used.forEach(k=>{if('dpwnhcu'.includes(k))n.e[k]=o[k]});if(rest.length&&!tt)o.t=rest.shift().replace(/^\[|\]$/g,'').slice(0,40);save();gjKeep();toast(used.size?used.size+'칸을 채웠어요'+(rest.length?' · 못 나눈 줄이 '+rest.length+'개 있어요':''):"'일시: 1월 20일'처럼 적으면 나눠져요")};
function left(){const n=N(),D=KD[n.k],v=n.v[n.k],row=(k,l,ph)=>'<div class="gjr"><label for="nt_'+k+'">'+l+'</label><div><input id="nt_'+k+'" value="'+esc(v[k]||'')+'" placeholder="예: '+esc(ph)+'" oninput="ntT(\''+k+'\',this.value)"></div></div>', tab=(L,cur,fn)=>'<div class="gjb">'+L.map(([l,i])=>'<button type="button" class="'+(i===cur?'on':'')+'" aria-pressed="'+(i===cur)+'" onclick="'+fn(i)+'">'+l+'</button>').join('')+'</div>',ix=L=>L.map((l,i)=>[l,i]),
 di=(k,j,ty,lb)=>'<input type="'+ty+'" aria-label="'+lb+'" value="'+esc((n.dt[k]||[])[j]||'')+'" onchange="ntDt(\''+k+'\','+j+',this.value)">',
 dts=q=>{const c=(q[2].match(/\d{1,2}월 \d{1,2}일/g)||[]).length;return !c?'':'<div class="ntd">'+(c>1?di(q[0],0,'date',q[1]+' 시작일')+'<span>부터</span>'+di(q[0],1,'date',q[1]+' 마감일')+'<span>까지</span>':di(q[0],0,'date',q[1]+' 날짜')+(/오전|오후/.test(q[2])?di(q[0],2,'time',q[1]+' 시작 시간')+'<span>~</span>'+di(q[0],3,'time',q[1]+' 끝 시간'):''))+'</div>'},
 chp=q=>{const L=q[0]==='g'?PG[n.k]:PK[q[0]];return !L?'':'<div class="gjc">'+L.map((l,i)=>'<button type="button" class="'+(v[q[0]]===l?'on':'')+'" aria-pressed="'+(v[q[0]]===l)+'" onclick="ntP(\''+q[0]+'\','+i+')">'+l+'</button>').join('')+'</div>'};
 return '<div class="ntw"><div class="gl">1. 무엇을 만들까요?</div><div class="gjg">'+FM.map((x,i)=>'<button type="button" class="gja'+(i===n.f?' on':'')+'" aria-pressed="'+(i===n.f)+'" onclick="ntS(\'f\','+i+')"><b>'+x[0]+'</b><span>'+x[1]+'</span></button>').join('')+'</div>'
 +'<div class="gl">2. 어떤 프로그램인가요?</div>'+gjCards()
 +'<div class="gl">3. 어떤 안내인가요?</div>'+tab(KD.map((d,i)=>[d[0],i]).filter(x=>!HIDE.includes(x[1])),n.k,i=>'ntK('+i+')')
 +'<div class="gl">4. 날짜와 장소 고르기</div>'
 +'<div class="gjf"><div class="gjfh"><b>자동으로 채운 문구 · 날짜는 예시</b><button type="button" class="mfx-demo" onclick="ntDemo()">처음 문구로</button></div>'+row('t','제목',D[8])+row('s','한 줄 소개',D[2])+D[3].map(f=>row(f[0],f[1],f[2]).replace('<div><input','<div>'+dts(f)+chp(f)+'<input')).join('')
 +'<div class="gjr"><label for="nt_L">'+D[4]+'</label><div><textarea id="nt_L" rows="4" oninput="ntT(\'L\',this.value)">'+esc(v.L==null?D[5]:v.L)+'</textarea></div></div>'+row('u','신청 링크','네이버 폼 주소')+row('c','문의 전화',TEL)
 +'<div class="gjr"><label>QR 자리</label><div class="gjc"><button type="button" class="'+(n.q?'on':'')+'" aria-pressed="'+!!n.q+'" onclick="ntS(\'q\','+(n.q?0:1)+')">QR 붙일 자리 비워 두기</button></div></div></div>'
 +'<div class="gl">5. 디자인</div>'+tab(LY.map((l,i)=>[l[0],i]),n.y,i=>"ntS('y',"+i+')')+'<div class="gl">그림 느낌</div>'+tab(ix(AR),n.r,i=>"ntS('r',"+i+')')+'<div class="gl">분위기</div>'+tab(ix(MO),n.o,i=>"ntS('o',"+i+')')
 +'<div class="gl">색</div>'+tab(LK.map((l,i)=>['<i style="background:'+l[1]+';border-color:'+l[3]+'"></i>'+l[0],i]),n.l,i=>'ntL('+i+')')
 +'<details class="rvact"><summary>받은 공문·메모 붙여서 문구 바꾸기</summary><textarea id="ntp" rows="6" placeholder="제목: 새해 만남의 날&#10;일시: 1월 20일(수) 오후 2시&#10;장소: 센터 강의실&#10;대상: 금정구 자원봉사자"></textarea><button type="button" class="btn p" onclick="ntPaste()">칸에 나눠 넣기</button></details>'
 +'<div class="note">넣지 않을 칸은 - 하나만 적으면 빠져요. 그림이 나오면 날짜와 글자가 맞는지 꼭 읽어 보세요.</div></div>'}
VIEWS.notice=()=>view('홍보물',left(),()=>aiPane(FM[N().f][0],ask(),posts(),0,N().f===6?2:N().f===7?1:0));RSTV.notice=1;RSTKEYS.notice=['nt','b','p','pname','name'];
const css=document.createElement('style');css.textContent='.ntw textarea{width:100%;box-sizing:border-box;border:1px solid #d5dbe0;border-radius:8px;padding:8px 10px;font:inherit;font-size:15.5px;line-height:1.5;resize:vertical;color:#302A2C;background:#fff}.rvact .btn{margin-top:8px}.rvact textarea{margin-top:10px}';document.head.appendChild(css);
if(VIEW==='notice'||VIEW==='home'||location.hash==='#notice'){if(location.hash==='#notice')VIEW='notice';render()}
})();
