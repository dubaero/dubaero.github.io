/* 2026.12.30 제미나이 라이브러리: 실제 화면과 센터용 스타일 만들기. 근거: support.google.com/gemini/answer/19038835, blog.google 2026-12-08 */
(function(){
const im=(n,a)=>'<figure><img src="../img/aig/gemlib-'+n+'.jpg" alt="'+a+'" loading="lazy"></figure>';
const T=[
['채팅에서 한 번에 만들기','자원봉사센터 홈페이지 https://www.gj1365.or.kr/ 를 참고해서 「금정구자원봉사센터」 스타일을 만들어 줘. 로고, 색상, 글꼴, 디자인 지침을 정리하고, 홈페이지에서 확인하지 못한 것은 지어내지 말고 나에게 물어봐 줘.'],
['가이드라인에 넣을 글','- 센터 홍보물에 쓰는 스타일이야. 밝고 따뜻하고 단정하게 만들어 줘.\n- 큰 글씨로, 어르신도 멀리서 읽을 수 있게 해 줘.\n- 로고는 모양과 색을 바꾸지 말고 한 번만 넣어 줘.\n- 날짜, 장소, 전화번호는 내가 준 글자 그대로 넣어 줘.\n- 내가 주지 않은 기관 이름, 숫자, 문구는 넣지 마.'],
['봉사자 모집 포스터','봉사자 모집 포스터를 세로 A4로 만들어 줘.\n활동명: [활동명]\n일시: [일시]\n장소: [장소]\n모집 인원: [인원]\n신청: 1365 자원봉사포털\n위에 적은 글자만 넣고, 글자는 크고 또렷하게 해 줘.'],
['활동 후기 카드','첨부한 활동 사진으로 후기 카드 1장을 정사각형으로 만들어 줘. 사진 속 얼굴과 현장은 바꾸지 마.\n제목: [활동명]\n한 줄 후기: [후기]\n위에 적은 글자만 넣어 줘.']];
window.gemlibCopy=i=>copyTxt(T[i][1]);window.gemlibOpen=i=>openAI('gemini',T[i][1]);
const box=i=>'<div class="gml-p"><b>'+T[i][0]+'</b><pre>'+esc(T[i][1])+'</pre><div><button type="button" onclick="gemlibCopy('+i+')">복사</button>'+(i===1?'':'<button type="button" class="on" onclick="gemlibOpen('+i+')">제미나이 열기</button>')+'</div></div>';
const st=(n,t,h)=>'<li><span class="gh-l-num">'+n+'</span><div><b>'+t+'</b>'+h+'</div></li>';
const html=()=>'<section class="gml"><h3>보관함에서 다시 찾기</h3><ol>'
+st(1,'왼쪽 메뉴에서 라이브러리 누르기',im('1-menu','제미나이 왼쪽 메뉴의 라이브러리'))
+st(2,'문서·스타일·미디어 가운데 고르기','<p><b>문서</b>는 보고서와 발표 자료, <b>미디어</b>는 그림·영상·음악이에요.</p>'+im('2-docs','라이브러리의 문서 목록'))
+'</ol><h3>우리 센터 스타일 만들기 <em>12월 새 기능</em></h3><p>로고와 색을 한 번 저장해 두면 포스터, 카드뉴스, 후기 카드가 같은 분위기로 나와요.</p><ol>'
+st(1,'라이브러리의 스타일에서 첫 번째 칸 누르기',im('3-new','스타일 만들기 칸'))
+st(2,'이름을 「금정구자원봉사센터」로 바꾸기','<p><b>참조 추가</b>에는 지난 포스터나 카드뉴스를 넣어요. 직접 채우기 어려우면 <b>채팅에서 설정</b>을 누르고 아래 글을 붙여 넣어요.</p>'+im('4-make','스타일 이름, 채팅에서 설정, 참조 추가')+box(0))
+st(3,'로고와 색 넣기','<p><b>애셋</b>에는 센터 로고, <b>색상</b>에는 센터 색, <b>가이드라인</b>에는 아래 글을 넣어요.</p>'+im('5-parts','애셋, 가이드라인, 색상, 글꼴 칸')+box(1))
+st(4,'스타일 사용 누르고 홍보물 부탁하기','<p>채팅 입력창에서 <b>@</b>를 치고 센터 스타일을 골라도 돼요.</p>'+im('6-use','스타일 사용 단추')+box(2)+box(3))
+'</ol><div class="gml-n"><b>꼭 확인하세요</b><p>스타일은 만 18세 이상만 만들 수 있고, 제미나이 활동 기록이 켜져 있어야 해요. 직장 계정은 관리자 설정에 따라 안 보일 수 있어요.</p><p>요금제마다 만들 수 있는 그림 수가 달라요.</p><p>동료에게는 <b>공유</b> → 링크 복사로 보내요. 개인 계정에서만 공유돼요.</p><p>봉사자 얼굴이 나온 사진은 동의를 받은 것만 넣어요.</p></div></section>';
function put(){if(typeof VIEW==='undefined'||VIEW!=='apps')return;const A=APPS[S.app||0],C=A&&A.cards[S.fc||0];if(!A||A.n!=='제미나이'||!C||C.n!=='라이브러리')return;
 const L=document.querySelector('#R .gh-lesson');if(!L||L.querySelector('.gml'))return;
 L.querySelectorAll('.gh-l-how,.gh-l-example,.gh-l-result,.gh-l-pics,.gh-l-more').forEach(e=>e.remove());L.insertAdjacentHTML('beforeend',html())}
const r0=render;render=function(){const v=r0.apply(this,arguments);put();return v};
document.head.insertAdjacentHTML('beforeend','<style>.gml{display:grid;gap:10px;min-width:0}.gml h3 em{font-style:normal;font-size:13px;background:#D9602B;color:#fff;border-radius:6px;padding:2px 7px;margin-left:4px}.gml ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}.gml li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px}.gml li>div{display:grid;gap:7px;min-width:0;justify-items:start}.gml figure{margin:0;max-width:100%}.gml img{display:block;max-width:100%;height:auto;border:1px solid #d3e2db;border-radius:9px}.gml-p{width:100%;box-sizing:border-box;border:1px solid #F1C9A4;background:#FFF8F0;border-radius:10px;padding:9px 12px;display:grid;gap:6px}.gml-p pre{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:15px;line-height:1.55}.gml-p>div{display:flex;flex-wrap:wrap;gap:6px}.gml-p button{border:1.5px solid #237A4B;background:#fff;color:#1D5636;border-radius:8px;min-height:36px;padding:3px 14px;font-size:15px;font-weight:700;cursor:pointer}.gml-p button.on{background:#237A4B;color:#fff}.gml-n{border:1px solid #d9e7e0;background:#f5f7f6;border-radius:10px;padding:9px 12px;display:grid;gap:3px}</style>');
if(typeof VIEW!=='undefined'&&VIEW==='apps')render();
})();
