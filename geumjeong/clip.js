/* 2026.12.30 첫 화면 목록 간추리기 + 후기 사진을 플로우·뮤즈·피클에 넣어 영상으로 만드는 프롬프트 */
(function(){
'use strict';
const AP=[['플로우','https://flow.google.com/','사진 1장씩 8초 영상'],['뮤즈','https://muse.ai/','사진 여러 장을 넣고 부탁'],['피클','https://pickle.com/','휴대폰에서 부탁']];
const SZ=[['세로','세로(9:16)','릴스·쇼츠'],['가로','가로(16:9)','행사 화면'],['정사각형','정사각형(1:1)','밴드·카톡']];
const MD=[['따뜻하게','따뜻하고 정겹게, 부드러운 햇살'],['신나게','밝고 경쾌하게, 환한 빛'],['잔잔하게','차분하고 잔잔하게, 은은한 빛'],['뭉클하게','마음이 뭉클하게, 노을처럼 포근한 빛']];
const SE=[['꾸밈 없음',''],['벚꽃잎','벚꽃잎 몇 장이 화면 앞으로 천천히 흩날리기'],['초록 잎','초록 나뭇잎 몇 장이 바람에 살랑살랑 지나가기'],['단풍잎','단풍잎 몇 장이 천천히 떨어지기'],['함박눈','함박눈이 화면 앞으로 소복소복 내리기'],['반짝임','작은 빛망울이 은은하게 반짝이기']];
/* 사진 한 장으로 만드는 장면: [이름, 어디에 쓰면 좋은지, 움직임] */
const ONE=[['천천히 다가가기','첫 장면에 좋아요','카메라가 사진 가운데로 아주 천천히 다가가기'],['옆으로 둘러보기','여럿이 나온 사진','카메라가 왼쪽에서 오른쪽으로 부드럽게 지나가며 함께한 사람들을 차례로 보여 주기'],['뒤로 물러나기','행사장 전체 사진','가까운 곳에서 시작해 카메라가 천천히 뒤로 물러나며 전체 모습 보여 주기'],['위에서 내려오기','만든 물건·음식 사진','카메라가 위쪽에서 아래쪽으로 천천히 내려오며 정성껏 만든 것을 보여 주기'],['추억 사진처럼','활동 돌아보기','사진이 나무 책상 위에 놓인 인화 사진처럼 보이고, 카메라가 천천히 다가가 사진이 화면을 가득 채우기'],['감사 마무리','마지막 장면에 좋아요','카메라가 아주 천천히 뒤로 물러나다가 화면이 밝고 부드럽게 흐려지며 끝나기']];
const x=()=>{const c=S.clp=S.clp||{};['a','z','m','e','k','b'].forEach(k=>c[k]=c[k]||0);c.n=c.n||4;if(!c.a&&c.z>1)c.z=0;return c};
const W=()=>{const n=P(),a=window.gjActOf(n),w=(window.GJW||{})[n]||{};return{n,m:a?a[3]:'',h:w.h||n,c:w.c||[],e:w.e||'함께해 주셔서 고맙습니다'}};
const KEEP='\n\n[꼭 지킬 것]\n- 사람의 얼굴·몸·옷·자세와 장소는 사진 그대로 두고, 화면만 움직여 줘.\n- 사진에 없는 사람이나 물건은 더하지 마.';
const tail=c=>'\n- 분위기: '+MD[c.m][1]+(c.e?'\n- 꾸밈: '+SE[c.e][1]:'')+'\n- 소리: 잔잔한 배경 음악만, 말소리는 넣지 마';
const one=(o,c,w)=>'첨부한 사진 1장을 시작 장면으로 "'+w.n+'" 후기 영상을 만들어 줘.\n\n[만드는 방법]\n- 크기: '+SZ[c.z][1]+', 길이 8초\n- 움직임: '+o[2]+tail(c)+KEEP;
/* 사진 여러 장을 한 편으로: 뮤즈·피클 */
const many=(c,w)=>{const L=w.c.slice(0,c.n-1),T=c.n*3+4;return[
 ['한 편으로 이어 만들기','사진 '+c.n+'장 · 약 '+T+'초','첨부한 활동 사진 '+c.n+'장으로 "'+w.n+'" 후기 영상 한 편을 만들어 줘.\n\n[만드는 방법]\n- 크기: '+SZ[c.z][1]+', 길이 약 '+T+'초\n- 사진 1장을 3초씩, 천천히 움직이며 부드럽게 넘어가기'+tail(c)+'\n\n[자막]\n- 처음: '+w.h+(L.length?'\n- 가운데: '+L.join(' → '):'')+'\n- 끝: '+w.e+' / '+ORG+KEEP+'\n- 자막은 한 글자도 바꾸지 마. 한글이 깨지면 자막 없이 만들어 줘.\n- 한 번에 만들 수 없으면 사진 1장씩 따로 만들어 줘.'],
 ['짧고 신나게 넘기기','사진 '+c.n+'장 · 약 '+(c.n*2+2)+'초','첨부한 활동 사진 '+c.n+'장으로 "'+w.n+'" 짧은 홍보 영상을 만들어 줘.\n\n[만드는 방법]\n- 크기: '+SZ[c.z][1]+', 길이 약 '+(c.n*2+2)+'초\n- 음악 박자에 맞춰 사진이 톡톡 경쾌하게 넘어가기\n- 분위기: 밝고 경쾌하게, 환한 빛'+(c.e?'\n- 꾸밈: '+SE[c.e][1]:'')+'\n- 소리: 신나는 배경 음악만, 말소리는 넣지 마\n\n[자막]\n- 처음: '+w.h+'\n- 끝: '+w.e+' / '+ORG+KEEP+'\n- 자막은 한 글자도 바꾸지 마. 한글이 깨지면 자막 없이 만들어 줘.']]};
const list=()=>{const c=x(),w=W();if(c.k)return(c.a?[funs(c,w)]:[]).concat(FUN.map(q=>[q[0],q[1]+' · 사진 1장 · 8초',fun(q,c,w)])).map(p=>[p[0],p[1],p[2]+(window.GJDM?GJDM():'')]);const o=ONE.map(q=>[q[0],q[1]+' · 사진 1장 · 8초',one(q,c,w)]);return(c.a?many(c,w).concat(o):o).map(p=>[p[0],p[1],p[2]+(window.GJDM?GJDM():'')])};
/* 재미있는 영상: 실제 후기 사진은 그대로 두고, 사진 둘레를 재미있게 꾸민다 [이름, 설명, 처음, 가운데, 마지막] */
const FUN=[['동물 봉사단 등장','아이도 어른도 좋아해요','후기 사진이 화면에 가득 보인다','앞치마를 두른 만화 고양이, 강아지, 부엉이가 사진 아래쪽에서 쏙쏙 올라와 박수를 치고, 고양이는 꾸벅 졸다가 깜짝 놀라 깬다','동물들이 봉사자들을 향해 엄지를 척 든다'],
['춤추는 물건들','짧은 쇼츠에 좋아요','후기 사진이 통통 튀며 나타난다','사진 둘레에서 만화로 그린 장갑, 앞치마, 상자가 박자에 맞춰 깡충깡충 춤춘다','물건들이 사진 둘레에 하트 모양으로 모인다'],
['펼치는 팝업책','사업 소개에 좋아요','커다란 책이 활짝 펼쳐진다','후기 사진이 팝업 카드처럼 책 가운데에서 벌떡 일어서고, 둘레에 종이 나무와 종이 집이 톡톡 튀어나온다','카메라가 사진으로 쑥 다가간다'],
['우리 동네 뉴스 속보','소식 알리기','귀여운 만화 뉴스 스튜디오가 나온다','뒤쪽 큰 화면에 후기 사진이 짠 하고 켜지고, 마이크를 든 만화 부엉이 기자가 날개를 퍼덕이며 신나게 소식을 전한다','부엉이가 엄지를 들고 카메라가 사진으로 다가간다'],
['종이 인형극 무대','행사 시작 화면','종이로 만든 빨간 막이 양옆으로 열린다','무대 가운데에 후기 사진이 줄에 매달려 내려오고, 종이 별과 종이 구름이 흔들흔들 춤춘다. 줄이 살짝 엉켜 사진이 기우뚱하다가 제자리를 잡는다','종이 꽃가루가 팡 터진다'],
['낙서가 살아나요','여럿이 나온 사진','후기 사진이 화면에 가득 보인다','사진 위 빈 곳에 흰 색연필로 그린 별, 하트, 왕관, 말풍선 모양이 통통 튀며 하나씩 그려진다','낙서들이 반짝이며 사진 둘레를 한 바퀴 돈다'],
['계절이 휙휙','한 해 돌아보기','나무 액자에 담긴 후기 사진이 보인다','액자 뒤 풍경이 봄꽃, 여름 바다, 가을 단풍, 겨울눈으로 2초마다 휙휙 바뀐다. 액자 속 사진은 그대로다','눈사람이 액자 옆에서 빼꼼 고개를 내민다'],
['작은 마을 모형','행사장 전체 사진','손바닥만 한 귀여운 마을 모형이 보인다','마을 광장의 큰 전광판에 후기 사진이 켜지고, 아주 작은 인형 주민들이 우르르 모여 폴짝폴짝 뛰며 좋아한다','카메라가 전광판 속 사진으로 쑥 다가간다']];
const BG=[['익살스럽게','통통 튀고 익살스러운 음악과 재미있는 효과음'],['밝고 신나게','밝고 신나는 음악'],['따뜻하게','따뜻하고 잔잔한 음악'],['소리 없이','']];
const FK='\n\n[꼭 지킬 것]\n- 첨부한 실제 후기 사진을 그대로 써 줘. 사진 속 사람의 얼굴과 모습, 장소는 바꾸지 마.\n- 재미있는 꾸밈은 사진 둘레와 빈 곳에만 넣고, 사람 얼굴을 가리지 마.';
const snd=c=>'\n- 느낌: 귀엽고 익살스럽게, 보면 웃음이 나게\n- 소리: '+(BG[c.b][1]?BG[c.b][1]+', 말소리는 넣지 마':'넣지 마');
const fun=(o,c,w)=>'첨부한 실제 후기 사진 1장으로 "'+w.n+'" 재미있는 영상을 만들어 줘.\n\n[만드는 방법]\n- 크기: '+SZ[c.z][1]+', 길이 8초'+snd(c)+'\n\n[장면]\n- 처음 2초: '+o[2]+'\n- 가운데 4초: '+o[3]+'\n- 마지막 2초: '+o[4]+FK;
/* 사진 여러 장을 재미있게 한 편으로: 뮤즈·피클 */
const funs=(c,w)=>{const L=w.c.slice(0,c.n-1),T=c.n*2+4;return['사진 여러 장을 재미있게','사진 '+c.n+'장 · 약 '+T+'초','첨부한 실제 후기 사진 '+c.n+'장으로 "'+w.n+'" 재미있는 영상 한 편을 만들어 줘.\n\n[만드는 방법]\n- 크기: '+SZ[c.z][1]+', 길이 약 '+T+'초\n- 사진 1장을 2초씩, 박자에 맞춰 통통 튀며 나타나기\n- 사진이 바뀔 때마다 만화 별, 하트, 꽃가루가 팡 터지기\n- 만화 고양이가 가끔 사진 옆에서 빼꼼 고개 내밀기'+snd(c)+'\n\n[자막]\n- 처음: '+w.h+(L.length?'\n- 가운데: '+L.join(' → '):'')+'\n- 끝: '+w.e+' / '+ORG+FK+'\n- 자막은 한 글자도 바꾸지 마.\n- 한 번에 만들 수 없으면 사진 1장씩 따로 만들어 줘.']};
const HOW=[['플로우를 열고 구글 계정으로 로그인한 뒤 새 프로젝트를 만드세요.','입력창에서 <b>동영상 → 프레임</b>을 고르고 화면 비율을 맞추세요.','<b>시작 프레임</b>에 후기 사진 1장을 넣으세요.','프롬프트를 <b>붙여넣기</b> 하고 <b>생성</b>을 누르세요.','다음 사진도 똑같이 만들어 이어 붙이세요.'],['뮤즈를 열고 로그인하세요.','후기 사진을 대화창에 넣으세요.','프롬프트를 <b>붙여넣기</b> 하고 보내세요.','마음에 안 드는 곳은 말로 고쳐 달라고 하세요.'],['피클은 휴대폰 앱이에요. 휴대폰에서 이 화면을 여세요.','아래 단추로 프롬프트를 복사하고 피클을 여세요.','후기 사진을 넣고 프롬프트를 <b>붙여넣기</b> 하세요.','마음에 안 드는 곳은 말로 고쳐 달라고 하세요.']];
const br=s=>esc(s).replace(/\n/g,'<br>'),q=i=>document.querySelectorAll('.clq')[i].innerText.replace(/\n{3,}/g,'\n\n').trim();
window.clFun=()=>{x().k=1;save();go('clip')};window.clRv=()=>{x().k=0;save();go('clip')};
window.clGo=a=>{x().a=a;save();go('clip')};
window.clS=(k,v)=>{x()[k]=v;save();gjKeep()};
window.clOpen=async(i,open)=>{const t=q(i),a=AP[x().a];if(/01[016789][- .]?\d{3,4}[- .]?\d{4}|\d{6}-[1-8]\d{6}/.test(t)){toast('휴대폰 번호나 주민번호는 지운 뒤 눌러 주세요');return}const p=copyTxt(t);if(open)window.open(a[1],'_blank','noopener');await p;toast(open?a[0]+(x().a===2?'을':'를')+' 열었어요 · '+'사진을 넣고 '+'붙여넣기 하세요':'복사했어요 · '+a[0]+'에 붙여넣기 하세요')};
window.clSub=()=>copyTxt(document.getElementById('clsub').innerText.trim());
function left(){const c=x(),tab=(k,L)=>'<div class="gjb">'+L.map(([v,t])=>'<button type="button" class="'+(c[k]===v?'on':'')+'" aria-pressed="'+(c[k]===v)+'" onclick="clS(\''+k+'\','+v+')">'+t+'</button>').join('')+'</div>',ix=L=>L.map((t,i)=>[i,t[0]]);
 const TOP='<div class="rvp"><div class="gjb" data-di="1">'+[[1,'재미있는 영상'],[0,'잔잔한 후기 영상']].map(([v,t])=>'<button type="button" class="'+(c.k===v?'on':'')+'" aria-pressed="'+(c.k===v)+'" onclick="clS(\'k\','+v+')">'+t+'</button>').join('')+'</div>';
 return TOP+'<div class="gl">1. 어느 앱에서 만들까요?</div><div class="gjg" data-di="1">'+AP.map((a,i)=>'<button type="button" class="gja'+(c.a===i?' on':'')+'" aria-pressed="'+(c.a===i)+'" onclick="clS(\'a\','+i+')"><b>'+a[0]+'</b><span>'+a[2]+'</span></button>').join('')+'</div><div class="gl">2. 어떤 활동인가요?</div>'+gjCards()
 +(c.k?'<div class="gl">3. 화면 모양</div>'+tab('z',SZ.map((t,i)=>[i,t[0]+' <small>'+t[2]+'</small>']).slice(0,c.a?3:2))+(c.a?'<div class="gl">넣을 사진 수</div>'+tab('n',[3,4,6,8,12].map(n=>[n,n+'장'])):'')+'<div class="gl">4. 소리</div>'+tab('b',ix(BG))+'<div class="note">사진에 나온 분의 동의를 받은 뒤 쓰세요. 아이가 나온 사진은 만들어지지 않을 수 있어요.</div></div>':'<div class="gl">3. 화면 모양</div>'+tab('z',SZ.map((t,i)=>[i,t[0]+' <small>'+t[2]+'</small>']).slice(0,c.a?3:2))+(c.a?'<div class="gl">넣을 사진 수</div>'+tab('n',[3,4,6,8,12].map(n=>[n,n+'장'])):'')+'<div class="gl">4. 분위기</div>'+tab('m',ix(MD))+'<div class="gl">화면 꾸밈</div>'+tab('e',ix(SE))
 +'<div class="note">사진에 나온 분의 동의를 받은 뒤 쓰세요. 아이가 나온 사진은 만들어지지 않을 수 있어요.</div></div>')}
function right(){const c=x(),w=W(),a=AP[c.a],L=list();
 return'<div class="bar"><span class="t">'+a[0]+(c.k?' 재미있는 영상 프롬프트 ':' 후기 영상 프롬프트 ')+L.length+'가지</span></div><div class="out rvout"><div class="aivid"><b>이 순서대로 하세요</b><ol>'+HOW[c.a].map(t=>'<li>'+t+'</li>').join('')+'</ol></div>'
 +L.map((p,i)=>'<div class="ntq"><div class="flh"><b>'+(i+1)+'. '+p[0]+' <small>'+p[1]+'</small></b><span class="clb"><button class="btn" onclick="clOpen('+i+',0)">복사</button><button class="btn p" onclick="clOpen('+i+',1)">복사하고 '+a[0]+' 열기</button></span></div><div class="clq" contenteditable="plaintext-only" role="textbox" aria-label="'+p[0]+' 프롬프트">'+br(p[2])+'</div></div>').join('')
 +'<div class="box"><div class="bh"><b>영상에 넣을 자막</b><button class="sm sp" onclick="clSub()">복사</button></div><div class="bb" id="clsub" contenteditable="plaintext-only" role="textbox" aria-label="자막">'+br([w.h,...w.c,w.e].join('\n'))+'</div></div></div>'}
VIEWS.clip=()=>view(x().k?'재미있는 영상':'후기 영상',left(),right);RSTV.clip=1;RSTKEYS.clip=['clp','b','p','pname','name'];
/* ---------- 첫 화면: 실습에 쓰는 것만 ---------- */
window.wzGo=()=>{S.kp=GJK.findIndex(k=>k.n==='웹진 만들기');S.kv='g';save();go('kit')};
window.csGo=()=>{S.kp=GJK.findIndex(k=>k.n==='우수사례 공모전');S.kv='g';save();go('kit')};
const pj=(n,k)=>[n,"pjGo('"+k+"')",'프로젝트'];
HL.splice(0,HL.length,pj('사업계획서','dw-plan'),pj('결과보고서','dw-result'),['우수사례','csGo()','프로젝트'],pj('홍보물(포스터·카드뉴스)','dw-all'),
 ['프로그램 계획서',"t16Go(12)",''],['자원봉사 활동계획서',"S.dk=0;save();go('diary')",''],['자원봉사 활동일지',"S.pl=1;save();go('ilji')",''],['업무일지',"S.dk=3;save();go('diary')",''],['공문',"go('gong')",''],
 ['블로그·인스타·홈페이지 글','hgGo()',''],['활동 후기·움짤·영상',"go('review')",''],['맞춤 프롬프트 생성기',"go('gen')",''],['사진·카드뉴스 생성기',"go('photo')",''],['웹진 만들기','mkGo()','사진 넣기']);
/* AI 활용법의 플로우·뮤즈·피클은 프롬프트 화면으로 먼저 간다 */
const oh=VIEWS.home;VIEWS.home=()=>{let i=0;return oh().replace(/<a class="hav" href="[^"]*" target="_blank" rel="noopener">/g,()=>'<a class="hav" href="#clip" onclick="clGo('+i+++');return false">').replace(/<em>열기 ↗<\/em>/g,'<em>프롬프트 ›</em>')};
const css=document.createElement('style');css.textContent='@media(min-width:901px){html body #app .hp .cols{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1.1fr)!important;align-items:stretch!important}html body #app .hp .col{display:flex!important;flex-direction:column}html body #app .hp #hl{grid-template-columns:minmax(0,1fr)!important;grid-auto-flow:row!important;grid-template-rows:none!important;grid-auto-rows:minmax(36px,1fr)!important;flex:1 1 auto!important;align-content:stretch!important}html body #app .hp #hl li{padding:2px 0!important}html body #app .hp .hai{flex:1 1 auto!important;grid-auto-rows:minmax(42px,1fr)!important}html body #app .hp #hq.qg{flex:1 1 auto!important;grid-auto-rows:minmax(52px,1fr)!important}}.flh{flex-wrap:wrap;gap:6px}.flh small{font-weight:500;font-size:14px;color:#5b5558}.clb{display:flex;gap:6px;margin-left:auto}.clq{white-space:normal;line-height:1.6}';document.head.appendChild(css);
if(VIEW==='home'||VIEW==='clip')render();
})();
