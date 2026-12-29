/* 2026.12.29 활동 후기: 고르면 후기 카드뉴스 요청문과 SNS 글이 채워지고, 챗GPT·제미나이로 넘어간다. 사진은 넘어간 창에서 첨부한다. */
(function(){
'use strict';
const USE=[['활동 후기','우리 이렇게 했어요'],['행사·축제','함께 즐긴 하루'],['워크숍·교육','함께 배운 시간'],['문화체험','특별한 하루'],['후원·나눔 감사','고맙습니다'],['사업 소식','새 소식 전해요'],['캠프 소식','우리 동네 캠프 이야기'],['봉사자 이야기','함께하는 사람을 만나요'],['표창·수상','진심으로 축하합니다'],['환경 활동','깨끗한 마을을 함께'],['재능나눔','솜씨를 나누는 기쁨'],['한 해 돌아보기','함께 걸어온 시간']];
/* [이름, 설명, 장수] */
const FM=[['후기 카드뉴스','정사각형 3장',3],['후기 카드뉴스','정사각형 4장',4],['한 장 후기','사진 모음 1장',1],['인스타 후기','세로 1장',1],['감사 카드','봉사자께 드리는 1장',1],['움짤','사진이 넘어가는 그림',0],['활동 영상','세로 8초 (릴스·쇼츠)',0],['활동 영상','가로 8초 (행사 화면)',0],['플로우 후기 영상','사진으로 만드는 릴스·쇼츠',0]];
const DS=[['스크랩북','찢은 종이·마스킹테이프·폴라로이드 사진으로 꾸민 다이어리 느낌'],['사진 가득','사진을 화면 가득 채우고 아래쪽에 큰 글자를 얹은 잡지 표지 느낌'],['창 액자','둥근 창 모양 액자에 사진을 넣고 해시태그 알약과 작은 스티커로 꾸민 느낌'],['꽃과 리본','사진 둘레를 꽃과 리본으로 꾸민 따뜻한 액자 느낌'],['말풍선','사진 옆에 말풍선과 손글씨 느낌의 한마디를 넣은 느낌'],['사진 모음','여러 장을 크고 작은 칸으로 나누어 모은 느낌'],['필름','옛날 필름과 즉석 사진을 늘어놓은 느낌'],['깔끔하게','여백이 넉넉하고 글자가 또렷한 깔끔한 느낌']];
const CO=[['따뜻한 주황','#FFB183'],['산뜻한 초록','#8CCBA2'],['밝은 분홍','#F2A0BC'],['차분한 남색','#294766'],['노란 햇살','#FFD76A'],['연보라','#C9B2E3'],['맑은 하늘','#9CD0EA'],['포근한 갈색','#C49A72']];
/* 소식 종류에 맞춘 첫마디, 글씨 모양, 문구 느낌별 인사 */
const OP=['오늘의 봉사 현장에서 이렇게 함께했어요','오늘은 모두가 주인공이 된 날','오늘은 함께 배우고 나눈 날','오늘은 마음에 쉼표를 찍은 날','보내 주신 마음이 이웃에게 닿은 날','반가운 새 소식을 전해요','우리 동네 캠프의 오늘 이야기','함께하는 사람들의 따뜻한 이야기','축하와 고마움을 전한 날','우리 동네가 한결 맑아진 날','가진 솜씨를 이웃과 나눈 날','함께 걸어온 시간을 돌아봅니다'];
const FT=[['손글씨','정감 있는 손글씨 모양'],['붓글씨','힘 있고 멋스러운 붓글씨 모양'],['동글동글','둥글고 귀여운 글씨 모양'],['또박또박','굵고 또렷한 제목 글씨 모양'],['얇고 단정','얇고 세련된 글씨 모양'],['색연필','색연필로 쓴 듯한 글씨 모양']];
const TN=[['따뜻하게','함께해 주셔서 고맙습니다'],['밝고 신나게','함께해서 더 신나는 하루였어요!'],['잔잔하게','오늘의 마음, 오래 간직하겠습니다'],['담백하게','참여해 주신 모든 분께 감사드립니다']];
const PH=['1장','2장','3장','4장','5장 이상'];
const DE=['하트·별 스티커','말풍선','꽃·잎사귀','해시태그','날짜 도장','손그림 밑줄'];
const R=()=>{S.rv=S.rv||{};const r=S.rv;r.u=r.u??0;r.k=r.k??0;r.g=r.g??0;r.l=r.l??0;r.n=r.n??2;r.f=r.f??0;r.o=r.o??0;if(r.pp!==P()){r.pp=P();delete r.h;delete r.z;delete r.e}r.x=r.x||[0,3];return r};
const say=()=>{const a=window.gjActOf(P());return a?a[3]:'함께 뜻깊은 시간을 보냈어요'};
/* 고른 활동에 맞는 예쁜 문구 */
const wd=()=>{const r=R(),a=window.gjActOf(P()),w=GJW[P()]||{h:'함께여서 더 빛난 하루',c:['설레는 마음으로 모인 우리','손과 손을 더해 만든 시간','서로에게 건넨 따뜻한 미소'],e:'다음에도 함께해요'},x=GJWT[a?a[2]:'give'];
 return {h:r.h==null?w.h:r.h.trim(),z:(r.z==null?w.c.concat(x).slice(0,r.n+1):r.z.split('\n').map(s=>s.trim()).filter(Boolean)),e:r.e==null?w.e:r.e.trim(),op:OP[r.u],th:TN[r.o][1]}};
const info=()=>{const r=R(),g=k=>(r[k]||'').trim();return {t:g('t')||P(),d:g('d'),p:g('p'),w:g('w'),m:g('m')||say(),q:g('q')}};
const day=I=>[I.d,I.p].filter(Boolean).join(' | ');
/* 문구까지 모두 넣은 요청문 */
function ask(){const r=R(),I=info(),W=wd(),U=USE[r.u],F=FM[r.k],who=I.w?'함께한 분: '+I.w:'',tag='#금정구자원봉사센터 #'+I.t.replace(/[^가-힣A-Za-z0-9]/g,'');
 const J=L=>L.filter(Boolean).join('\n'),zl=(L,s)=>L.map((x,i)=>'사진 '+(i+s)+' 옆: '+x),q=I.q&&'기억에 남는 말: '+I.q,h2=Math.ceil(W.z.length/2);
 const A=J(['작은 글씨: '+U[0]+' | '+I.t,'큰 제목: '+W.h,'첫마디: '+W.op,day(I)&&'아래: '+day(I)]),B='이야기: '+I.m,D=J(['큰 글씨: '+W.e,'인사: '+W.th,who,ORG]);
 const cards=F[2]===4?[A,J([B,...zl(W.z.slice(0,h2),1)]),J([...zl(W.z.slice(h2),h2+1),q]),D]:F[2]===3?[A,J([B,...zl(W.z,1),q]),D]:null,one=r.k===4?J(['큰 제목: '+W.th,'이야기: '+I.m,'마무리: '+W.e,who,ORG]):r.k===3?J(['큰 제목: '+W.h,'첫마디: '+W.op,...zl(W.z.slice(0,2),1),'마무리: '+W.e,tag]):J([A,B,...zl(W.z,1),q,'마무리: '+W.e,who,ORG]);
 if(r.k>5)return '첨부한 활동 사진으로 "'+I.t+'" 후기 영상을 만들어 줘.\n\n[만드는 방법]\n- 크기: '+(r.k===6?'세로(9:16)':'가로(16:9)')+', 길이 8초\n- 디자인: '+DS[r.g][1]+'\n- 색: '+CO[r.l][0]+'\n- 소리: 잔잔하고 밝은 배경 음악, 말소리는 넣지 마\n\n[장면]\n- 0~2초: 첫 사진이 천천히 가까워지고 제목이 나타나기\n- 2~6초: 나머지 사진이 부드럽게 차례로 넘어가기\n- 6~8초: 마지막 사진 위에 감사 인사\n\n[자막]\n- 글씨: '+FT[r.f][1]+'\n- 처음: '+W.h+' ('+I.t+')\n- 가운데: '+(W.z.slice(0,2).join(' → ')||I.m)+'\n- 끝: '+W.e+' / '+ORG+'\n\n[꼭 지킬 것]\n- 사진 속 사람의 얼굴·몸·옷·행동은 바꾸거나 새로 움직이지 말고, 화면만 천천히 움직여 줘. 없는 사람이나 장면은 더하지 마.\n- 자막은 한 글자도 바꾸지 마. 한글이 깨지면 자막 없이 만들어 줘.';
 const make=r.k===5?'첨부한 활동 사진 '+PH[r.n]+'으로 "'+I.t+'" 후기 움짤(GIF) 파일 1개를 만들어 줘.':'첨부한 활동 사진 '+PH[r.n]+'으로 "'+I.t+'" '+F[0]+(cards?' '+F[2]+'장을':' 1장을')+' 만들어 줘.';
 const how=r.k===5?'- 정사각형(1:1) 540픽셀, 사진이 1.5초씩 차례로 넘어가고 계속 반복되게 해 줘.\n- 첫 장면에 제목, 마지막 장면에 감사 인사를 넣어 줘.\n- 움짤 파일을 만들 수 없으면 장면별 이미지로 만들어 줘.':(r.k===3?'- 크기: 세로(4:5)':r.k===4?'- 크기: 세로(3:4)':'- 크기: 정사각형(1:1)')+(cards?'\n- 한 그림에 모아 넣지 말고 1장씩 따로 만들어 줘. 1장만 나오면 내가 "다음"이라고 할 때 이어서 만들어 줘.\n- 모든 장의 색·글씨체·꾸미기를 똑같이 맞춰 줘.':'');
 return '너는 '+ORG+'의 카드뉴스 디자이너야.\n'+make+'\n\n[만드는 방법]\n'+how+'\n- 디자인: '+DS[r.g][1]+'\n- 글씨: 제목과 한마디는 '+FT[r.f][1]+'으로 크고 예쁘게, 날짜와 기관 이름은 또박또박하게\n- 문구 느낌: '+TN[r.o][0]+'\n- 색: '+CO[r.l][0]+(r.x.length?'\n- 꾸미기: '+r.x.map(i=>DE[i]).join(', '):'')+'\n\n[꼭 지킬 것]\n- 사진 속 사람의 얼굴·몸·옷·행동과 장소는 바꾸지 말고 사진 그대로 넣어 줘. 꾸미기는 사진 둘레에만 해 줘.\n- 사진만 나란히 붙이지 말고, 사진과 문구가 하나의 이야기처럼 어우러지게 배치해 줘.\n- 사진 옆 한마디는 장면에 가장 어울리는 사진에 넣고, 사진과 맞지 않는 한마디는 빼 줘.\n- 문구는 한 글자도 바꾸지 말고 한글로 또렷하게 넣어 줘. "큰 제목:", "사진 1 옆:" 같은 자리 이름은 그림에 쓰지 마. 없는 내용은 더하지 마.\n- 사진이 첨부되지 않았으면 사진만 한 번 요청하고, 첨부하면 바로 만들어 줘.\n\n'+(cards?cards.map((c,i)=>'[카드 '+(i+1)+' 문구]\n'+c).join('\n\n'):r.k===5?'[첫 장면]\n'+A+'\n\n[사진 장면]\n'+J([B,...zl(W.z,1)])+'\n\n[마지막 장면]\n'+D:'[넣을 문구]\n'+one)}
/* 플로우: 사진 1장을 시작 장면으로 넣어 8초씩 만든다 */
const CAM=['카메라가 천천히 가까이 다가가기','카메라가 왼쪽에서 오른쪽으로 부드럽게 지나가기','카메라가 천천히 뒤로 물러나며 전체 모습 보여 주기'];
const MD=['따뜻하고 정겹게, 부드러운 햇살','밝고 경쾌하게, 환한 빛','차분하고 잔잔하게, 은은한 빛','깔끔하고 자연스럽게, 맑은 빛'];
const flows=()=>{const r=R(),W=wd(),n=Math.min(r.n+1,3);return Array.from({length:n},(_,i)=>({q:'이 사진을 시작 장면으로 "'+info().t+'" 후기 영상을 만들어 줘.\n- 세로 화면(9:16), 8초\n- 움직임: '+CAM[i]+'\n- 분위기: '+MD[r.o]+'\n- 소리: 잔잔한 배경 음악만, 말소리는 넣지 마\n- 사람의 얼굴·옷·자세와 장소는 사진 그대로 두고, 새로운 사람이나 물건은 더하지 마\n- 화면에 글자는 넣지 마',s:i===0?W.h:W.z[i-1]||W.e}))};
window.rvFlow=async(i,open)=>{const p=copyTxt(document.querySelectorAll('.flq')[i].innerText.trim());if(open)window.open(VA[1][1],'_blank','noopener');await p;toast(open?'플로우를 열었어요 · 사진을 넣고 붙여넣기 하세요':'복사했어요 · 플로우에 붙여넣기 하세요')};
window.rvSub=()=>copyTxt(document.getElementById('flsub').innerText.trim());
const flowPane=()=>{const L=flows(),W=wd(),P5=posts(),ig=P5.findIndex(x=>x[0]==='인스타그램'),st=['<b>플로우 열기</b>를 누르고 구글 계정으로 로그인한 뒤 새 프로젝트를 만드세요.','입력창의 모델 이름을 눌러 <b>동영상 → 프레임</b>을 고르고, 가로세로 비율은 <b>세로(9:16)</b>로 바꾸세요.','<b>시작 프레임 추가</b>에 후기 사진 1장을 넣으세요.','요청문을 <b>붙여넣기</b> 하고 <b>생성</b>을 누르세요.','사진이 더 있으면 다음 장면도 똑같이 만드세요. 영상의 <b>더보기 → 장면에 추가</b>로 한 편으로 이으세요.','내려받아 인스타 릴스에 올리고, 아래 자막과 글을 붙여넣으세요.'];
 return '<div class="bar"><span class="t">플로우 후기 영상</span><button class="btn p" onclick="rvFlow(0,1)">플로우 열기</button></div><div class="out rvout"><div class="aivid"><b>이 순서대로 하세요</b><ol>'+st.map(x=>'<li>'+x+'</li>').join('')+'</ol><span>플로우 열기를 누르면 장면 1 요청문이 함께 복사돼요. PC의 크롬이나 엣지에서 하세요.</span></div>'
 +L.map((x,i)=>'<div class="ntq"><div class="flh"><b>장면 '+(i+1)+' · 사진 '+(i+1)+'</b><button class="btn" onclick="rvFlow('+i+',0)">요청문 복사</button></div><div class="flq" contenteditable="plaintext-only" role="textbox" aria-label="장면 '+(i+1)+' 요청문">'+br(x.q)+'</div></div>').join('')
 +'<div class="box"><div class="bh"><b>인스타에서 넣을 자막</b><button class="sm sp" onclick="rvSub()">복사</button></div><div class="bb" id="flsub" contenteditable="plaintext-only" role="textbox" aria-label="자막">'+br(L.map(x=>x.s).concat(L.some(x=>x.s===W.e)?[]:[W.e]).join('\n'))+'</div></div>'
 +'<div class="nth"><b>함께 올릴 SNS 글</b></div><div class="rvtx">'+[P5[ig],...P5.filter((x,i)=>i!==ig)].map((x,i)=>'<div class="box" data-n="'+x[0]+'"><div class="bh"><b>'+x[0]+'</b><button class="sm sp" onclick="aiPost('+i+')">챗GPT로 다듬기</button><button class="sm" onclick="rvCopy('+i+')">복사</button></div><div class="bb" contenteditable="plaintext-only" role="textbox" aria-label="'+x[0]+' 글">'+br(x[1])+'</div></div>').join('')+'</div></div>'};
function posts(){const r=R(),I=info(),W=wd(),z=W.z.map(x=>'· '+x).join('\n'),U=USE[r.u],who=I.w.replace(/\s*\d+\s*(명|팀|곳).*$/,'')||'자원봉사자',tag=I.t.replace(/[^가-힣A-Za-z0-9]/g,''),q=I.q?'\n\n'+I.q:'',when=[I.d&&'일시: '+I.d,I.p&&'장소: '+I.p,I.w&&'함께한 분: '+I.w].filter(Boolean).join('\n')||'일시: [일시]\n장소: [장소]';
 return [['네이버 블로그',`[제목] ${W.h} | ${I.t}\n\n안녕하세요, ${ORG}입니다.\n${W.op}.\n${I.t} 소식을 전해 드려요.\n\n${when}\n\n[카드뉴스 넣기]\n\n■ 이렇게 했어요\n${I.m}.\n\n${W.z.map(x=>'[사진 넣기]\n'+x).join('\n\n')}\n\n■ 기억에 남는 순간\n${I.q||'[참여한 분의 한마디나 기억에 남는 장면]'}\n\n■ 고마운 분들\n함께해 주신 ${who} 여러분께 감사드립니다.\n${W.e}.\n\n자원봉사에 함께하고 싶다면 1365 자원봉사포털이나 센터로 문의해 주세요.\n\n#금정구자원봉사센터 #${tag} #자원봉사`],
 ['밴드',`[${U[0]}] ${I.t}\n${W.h}\n\n안녕하세요, ${ORG}입니다.\n${I.m}.${q}\n\n${when}\n\n함께해 주신 ${who} 여러분, 고맙습니다.\n${W.e}.\n\n#금정구자원봉사센터 #${tag}`],
 ['인스타그램',`${W.h} 🧡\n\n${W.op}.\n${I.m}.${q}\n\n${W.e}.\n\n#금정구자원봉사센터 #${tag} #자원봉사 #금정구`],
 ['카카오톡 채널',`[${ORG}]\n${W.h} 🧡\n\n${I.t}\n${I.m}.\n\n${W.e}.`]].map(x=>[x[0],x[1].replace(/([.!?])\.(?=\s|$)/g,'$1')])}
/* ---- 홍보물 화면과 함께 쓰는 부분 ---- */
const read=()=>document.getElementById('aiask').innerText.replace(/\n{3,}/g,'\n\n').trim();
window.aiGo=async(app,pic)=>{const q=read();if(app==='copy'){copyTxt(q);return}
 if(/01[016789][- .]?\d{3,4}[- .]?\d{4}|\d{6}-[1-8]\d{6}/.test(q)){toast('휴대폰 번호나 주민번호는 지운 뒤 눌러 주세요');return}
 openAI(app,q);const p=copyTxt(q);await p;toast((app==='gpt'?'챗GPT를 열었어요':'제미나이에 붙여넣기 하세요')+(pic?' · 활동 사진을 첨부해 주세요':''))};
/* 영상 앱: 요청문을 복사하고 연다 */
const VA=[['뮤즈','https://muse.ai/'],['구글 플로우','https://flow.google.com/'],['피클','https://pickle.com/'],['버드','https://bird.naver.com/']];
window.aiVid=async(i,pic)=>{const p=copyTxt(read());window.open(VA[i][1],'_blank','noopener');await p;toast(VA[i][0]+'에 붙여넣기 하세요'+(pic?' · 활동 사진도 넣어 주세요':''))};
window.rvCopy=i=>copyTxt(document.querySelectorAll('.rvtx [contenteditable]')[i].innerText);
window.aiPost=i=>{const b=document.querySelectorAll('.rvtx .box')[i];openAI('gpt','너는 '+ORG+' 홍보 담당자야. 아래 '+b.dataset.n+' 글을 더 따뜻하고 읽고 싶게 다듬어 줘. 날짜·장소·숫자·연락처는 바꾸지 말고, 없는 내용은 지어내지 마. 설명 없이 완성된 글만 보여 줘.\n\n'+b.querySelector('[contenteditable]').innerText)};
const br=s=>esc(s).replace(/\n/g,'<br>');
window.aiPane=(title,q,L,pic,vid)=>'<div class="bar"><span class="t">'+title+'</span>'+(vid===2?'':'<button class="btn" onclick="aiGo(\'gpt\','+(pic?1:0)+')">챗GPT로 만들기</button><button class="btn" onclick="aiGo(\'gemini\','+(pic?1:0)+')">제미나이로 만들기</button>')+'<button class="btn" onclick="aiGo(\'copy\')">복사</button></div><div class="out rvout">'
 +(vid?'<div class="aivid"><b>영상 앱에서 만들기</b><div>'+VA.map((x,i)=>'<button class="btn" onclick="aiVid('+i+','+(pic?1:0)+')">'+x[0]+'</button>').join('')+(vid===2?'<button class="btn" onclick="aiGo(\'gemini\','+(pic?1:0)+')">제미나이</button>':'')+'</div><span>누르면 요청문이 복사되고 앱이 열려요. '+(pic?'활동 사진을 넣고 ':'')+'붙여넣기 하세요.<br>피클·버드는 휴대폰 앱이에요. 휴대폰에서 이 화면을 열고 눌러 주세요.</span></div>':pic?'<div class="aipic">단추를 누르면 요청문이 넘어가요. 열린 창에 <b>활동 사진을 첨부</b>하고 보내세요.</div>':'')
 +'<div class="ntq"><b>자동으로 채운 요청문</b><div id="aiask" contenteditable="plaintext-only" role="textbox" aria-label="요청문">'+br(q)+'</div></div><div class="nth"><b>함께 올릴 SNS 글</b></div><div class="rvtx">'
 +L.map((x,i)=>'<div class="box" data-n="'+x[0]+'"><div class="bh"><b>'+x[0]+'</b><button class="sm sp" onclick="aiPost('+i+')">챗GPT로 다듬기</button><button class="sm" onclick="rvCopy('+i+')">복사</button></div><div class="bb" contenteditable="plaintext-only" role="textbox" aria-label="'+x[0]+' 글">'+br(x[1])+'</div></div>').join('')+'</div></div>';
/* ---- 동작 ---- */
let tm;window.rvT=(k,v)=>{R()[k]=v;save();clearTimeout(tm);tm=setTimeout(()=>window.RIGHT&&RIGHT(),250)};
window.rvS=(k,i)=>{R()[k]=i;save();gjKeep()};window.rvX=i=>{const r=R();r.x=r.x.includes(i)?r.x.filter(a=>a!==i):r.x.concat(i).sort();save();gjKeep()};
window.rvW=()=>{const r=R();delete r.h;delete r.z;delete r.e;save();gjKeep()};window.rvDay=v=>{if(!v)return;const d=new Date(v+'T00:00');rvS('d',(d.getMonth()+1)+'월 '+d.getDate()+'일('+'일월화수목금토'[d.getDay()]+')')};
window.rvDemo=()=>{Object.assign(R(),{t:'',d:'1월 20일(수)',p:'금정구자원봉사센터',w:'봉사자 8명',m:'',q:'“다음에도 꼭 불러 주세요”'});save();gjKeep();toast('가상 예시를 넣었어요 · 실제 내용으로 고쳐 쓰세요')};
function left(){const r=R(),tab=(k,L)=>'<div class="gjb">'+L.map((x,i)=>'<button type="button" class="'+(r[k]===i?'on':'')+'" aria-pressed="'+(r[k]===i)+'" onclick="rvS(\''+k+'\','+i+')">'+x+'</button>').join('')+'</div>',
 f=(k,l,ph,ex)=>'<div class="gjr"><label for="rv_'+k+'">'+l+'</label><div>'+(ex||'')+'<input id="rv_'+k+'" value="'+esc(r[k]||'')+'" placeholder="'+esc(ph)+'" oninput="rvT(\''+k+'\',this.value)"></div></div>',
 chip=(k,L)=>'<div class="gjc">'+L.map(x=>'<button type="button" class="'+(r[k]===x?'on':'')+'" aria-pressed="'+(r[k]===x)+'" onclick="rvS(\''+k+'\',this.textContent)">'+x+'</button>').join('')+'</div>';
 return '<div class="rvp"><div class="gl">1. 무엇을 만들까요?</div><div class="gjg">'+[8,0,1,2,3,4,5,6,7].map(i=>[FM[i],i]).map(([x,i])=>'<button type="button" class="gja'+(i===r.k?' on':'')+'" aria-pressed="'+(i===r.k)+'" onclick="rvS(\'k\','+i+')"><b>'+x[0]+'</b><span>'+x[1]+'</span></button>').join('')+'</div>'
 +'<div class="gl">2. 어떤 프로그램인가요?</div>'+gjCards()+'<div class="gl">3. 어떤 소식인가요?</div>'+tab('u',USE.map(x=>x[0]))
 +'<div class="gl">4. 디자인</div>'+tab('g',DS.map(x=>x[0]))+'<div class="gl">색</div>'+tab('l',CO.map(x=>'<i style="background:'+x[1]+'"></i>'+x[0]))
 +'<div class="gl">꾸미기 <small>여러 개 골라도 돼요</small></div><div class="gjb">'+DE.map((x,i)=>'<button type="button" class="'+(r.x.includes(i)?'on':'')+'" aria-pressed="'+r.x.includes(i)+'" onclick="rvX('+i+')">'+x+'</button>').join('')+'</div>'
 +'<div class="gl">글씨 모양</div>'+tab('f',FT.map(x=>x[0]))+'<div class="gl">문구 느낌</div>'+tab('o',TN.map(x=>x[0]))+'<div class="gl">첨부할 사진 수</div>'+tab('n',PH)
 +'<div class="gjf"><div class="gjfh"><b>자동으로 채운 예쁜 문구</b><button type="button" class="mfx-demo" onclick="rvW()">처음 문구로</button></div>'+(()=>{const W=wd(),g=(k,l,h)=>'<div class="gjr"><label for="rv_'+k+'">'+l+'</label><div>'+h+'</div></div>',n=(k,v)=>'<input id="rv_'+k+'" value="'+esc(v)+'" oninput="rvT(\''+k+'\',this.value)">';return g('h','큰 제목',n('h',W.h))+g('z','사진마다 한마디','<textarea id="rv_z" rows="5" oninput="rvT(\'z\',this.value)">'+esc(W.z.join('\n'))+'</textarea>')+g('e','마무리',n('e',W.e))})()+'</div>'
 +'<div class="gjf"><div class="gjfh"><b>날짜와 내용</b><button type="button" class="mfx-demo" onclick="rvDemo()">가상 예시 넣기</button></div>'+f('t','제목',P())+f('d','날짜','달력에서 고르세요','<div class="ntd"><input type="date" aria-label="활동 날짜" onchange="rvDay(this.value)"></div>')+f('p','장소','예: 금정구자원봉사센터',chip('p',['금정구자원봉사센터','자원봉사캠프','지역 경로당','학교']))+f('w','함께한 분','예: 봉사자 8명',chip('w',['봉사자 10명','봉사자 20명','가족 봉사단','학생 봉사단','캠프지기']))+f('m','한 일',say())+f('q','기억에 남는 말','예: 다음에도 꼭 오겠다고 하셨어요')+'</div>'
 +'<div class="note">실제 활동과 다른 문구는 고치거나 지우세요. 사진에 나온 분의 동의를 받은 뒤 쓰세요. 이름표·전화번호가 보이는 사진은 피해 주세요. 아이가 나온 사진은 플로우에서 만들어지지 않을 수 있어요.</div></div>'}
VIEWS.review=()=>view('활동 후기',left(),()=>R().k===8?flowPane():aiPane(FM[R().k][0],ask(),posts(),1,R().k>5?2:R().k===5?1:0));RSTV.review=1;RSTKEYS.review=['rv','b','p','pname','name'];
const css=document.createElement('style');css.textContent=`
.view:has(.rvp),.view:has(.ntw){grid-template-columns:minmax(0,42%) minmax(0,1fr)}.rvp .gjf,.ntw .gjf{margin-bottom:12px}.rvp .gjb i,.ntw .gjb i{display:inline-block;width:15px;height:15px;border-radius:50%;margin-right:6px;vertical-align:-3px;box-sizing:border-box;border:1px solid #0002}
.rvp textarea{width:100%;box-sizing:border-box;border:1px solid #d5dbe0;border-radius:8px;padding:8px 10px;font:inherit;font-size:15.5px;line-height:1.6;resize:vertical;color:#302A2C;background:#fff}
.rvact{margin:12px 0;border:1px solid #cfe3d6;border-radius:12px;padding:10px 12px;background:#fff}.rvact summary{font-size:15.5px;font-weight:800;color:#1D5636;cursor:pointer}
.aivid{background:#F1F5FB;border:1px solid #B9CBE3;border-radius:12px;padding:12px 14px;margin-bottom:14px;font-size:15.5px;color:#294766}.aivid>b{font-size:17px}.aivid>div{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 8px}
.aivid ol{margin:8px 0;padding-left:24px;line-height:1.75;color:#302A2C}.aivid ol b{color:#294766}.flh{display:flex;align-items:center;justify-content:space-between;gap:8px}.flh b{font-size:17px;color:#1D5636}.flq{margin-top:8px;background:#fff;border-radius:8px;padding:12px;font-size:15.5px;line-height:1.6;overflow-wrap:anywhere}
.rvout{white-space:normal!important}.aipic{background:#FFF3E9;border:1px solid #F2C7A6;border-radius:10px;padding:10px 14px;margin-bottom:12px;font-size:16px;color:#5A2C0C}
.ntq{border:2px solid #237A4B;border-radius:12px;background:#F6FBF8;padding:12px 14px;margin-bottom:16px}.ntq>b,.nth b{font-size:17px;color:#1D5636}#aiask{margin-top:8px;background:#fff;border-radius:8px;padding:12px;font-size:15.5px;line-height:1.6;overflow-wrap:anywhere}.nth{margin:18px 0 8px}
.ntd{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:6px;font-size:15px}.gjr .ntd input{width:auto;min-width:0;flex:0 1 auto}
.rvtx{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.rvtx .bb{white-space:normal;line-height:1.6}
@media(max-width:900px){.view:has(.rvp),.view:has(.ntw){grid-template-columns:minmax(0,1fr)}}`;document.head.appendChild(css);
if(VIEW==='review'||VIEW==='home')render();
})();
