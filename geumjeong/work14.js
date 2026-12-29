/* 2026.12.29 직접 입력: 서류 이름과 항목을 적으면 그대로 표가 된다. 정해진 서식은 운영지침 60종 화면에서 쓴다 */
(function(){
'use strict';
/* 메모: 올해 실적은 센터 공개 내용, 내년 계획과 담당은 연습용 가정 */
const MEMO=`[김치 나눔 회의 메모 · 연습용]
2026. 12. 28.(월) 15시, 센터 강의실
참석: 사무국장, 운영 담당, 홍보 담당, 회계 담당, 캠프지기 2명

(올해 한 일)
- 11/10 벡스코, 10~15시. 부산 전체 봉사자 약 1,000명, 지원 대상 4,000세대
- 우리 구는 김치 189박스 받아서 6곳에 전달
  범어사 불교대학 무료급식소 50, 행복나눔아라 무료급식소 50, 부산동부보호관찰소 50
  봉디미 캠프 13, 한나래지역아동센터 16, 배우미 더불더불 봉사단 10
- 몇 집이 받았는지는 모름! 내년엔 수령 확인서에 가구 수 칸 만들기
- 캠프지기: 기다리는 시간이 길었다. 조별로 시간 나눠 오면 좋겠다

(내년에는 우리 구에서 작게 따로 해보기)
- 2027. 11. 12.(금) 10~15시, 센터 강의실
- 봉사자 30명 = 버무리기 16, 포장 8, 전달 6
- 김치 100박스, 5곳에 20박스씩
- 돈: 재료 18,000원 x 100 / 상자 1,000원 x 100 / 위생용품 3,000원 x 30명
- 9월 전달처 물어보기(운영), 10월 봉사자 모집(홍보)·재료 주문(회계)
  11/11 사전교육 60분, 11/12 행사, 11월 말 결과 정리
- 꼭: 머리망, 장갑, 앞치마 / 젓갈 알레르기 표시 / 옮길 때 아이스박스

(정한 것)
- 전달처 5곳 의견 듣기 - 운영 담당, 1/15까지
- 모집 글 초안 - 홍보 담당, 1/20까지
- 재료 견적 2곳 받기 - 회계 담당, 1/22까지
(아직 못 정함) 토요일에 할지? 다음 회의에서`;
const L=t=>({text:t,label:1}),C=t=>({text:t||''}),F=[['서류 이름','김치 나눔 준비 점검표'],['넣을 항목','준비할 일, 담당, 기한, 확인할 점'],['쓸 내용','']];
const st=()=>{const x=S.ow=S.ow||{t:F.map(f=>f[1])};if(!x.v)x.v='d';return x},memo=()=>st().m==null?MEMO:st().m,name=()=>(st().t[0]||'').trim();
const items=()=>(st().t[1]||'').split(/[,\n]/).map(x=>x.trim()).filter(Boolean);
const sg=()=>{S.sgx=S.sgx||{};if(!S.sgx.own)S.sgx.own={n:0,labels:[],sign:false};return gjSg('own')};
function blocks(){const c=sg(),B=[];if(c.n)B.push({t:'approval',labels:c.labels});const I=items();
 B.push({t:'title',text:name()||'서류 이름'},{t:'center',text:'부산광역시 금정구자원봉사센터'},{t:'table',w:[1.3,4.7],rows:(I.length?I:['항목']).map((x,i)=>[L(x),C(i?'':st().t[2])])});
 if(c.sign)B.push(gjSgB());return B}
const ask=()=>'너는 금정구자원봉사센터에서 보고서를 오래 써 온 담당자야. 아래 회의 메모로 「'+(name()||'서류')+'」을 완성해 줘.\n\n[항목 · 이름과 순서를 그대로]\n'+items().map((x,i)=>(i+1)+'. '+x).join('\n')+(st().t[2]?'\n\n[꼭 넣을 내용]\n'+st().t[2]:'')+'\n\n[쓰는 방법]\n- 문장은 "~함", "~임"으로 끝내\n- 금액, 인원, 수량의 합계를 다시 계산해\n- 올해 한 일과 내년에 할 일을 섞지 마. 부산 전체 숫자를 금정구 실적으로 쓰지 마\n- 메모에 없는 숫자, 이름, 날짜는 만들지 말고 [확인 필요]로 둬\n\n[보여 줄 것]\n1. 표까지 채운 완성본\n2. 확인할 것 모음\n3. 같은 모양의 워드 파일\n\n[회의 메모]\n'+memo();
const keep=()=>{save();gjKeep()};
window.wkGo=()=>{st().v='d';save();if(VIEW==='work')gjKeep();else go('work')};window.wkV=v=>{st().v=v;save();RIGHT()};
window.wkM=v=>{st().m=v;save();if(st().v!=='d')RIGHT()};window.wkA=a=>a==='copy'?copyTxt(ask()):openAI(a,ask());
window.wkF=()=>{S.ow=null;st();keep();toast('연습 내용으로 다시 채웠어요')};window.wkE=()=>{st().t=['','',''];keep()};
function left(){return '<div class="gjpick" hidden></div><div class="gjf"><div class="gjfh"><b>적으면 옆 서류가 바뀌어요</b><button type="button" class="mfx-demo" onclick="wkF()">연습 내용 넣기</button><button type="button" class="mfx-demo" onclick="wkE()">모두 비우기</button></div>'
 +gjLines('own','적을 내용',F.map((f,i)=>[f[0],st().t[i],f[1]||'첫 칸에 들어갈 내용']),(i,v)=>{st().t[i]=v;save();RIGHT()})+'</div>'
 +'<div class="kts wkm"><div class="ktsh"><b>AI에 함께 보낼 메모</b></div><textarea aria-label="회의 메모" rows="8" oninput="wkM(this.value)">'+esc(memo())+'</textarea><div class="ktb"><button type="button" class="ktp" onclick="wkA(\'gpt\')">챗GPT로 쓰기</button><button type="button" onclick="wkA(\'gemini\')">제미나이로 쓰기</button><button type="button" onclick="wkA(\'copy\')">요청문 복사</button></div></div>'
 +'<div class="note">사업계획서, 결과보고서처럼 운영지침에 서식이 있는 서류는 그 서식을 쓰세요. <button type="button" class="wkl" onclick="t16Go(12)">운영지침 서식 60종 열기</button></div>'}
function right(){const v=st().v,tab=(k,t)=>'<button type="button" role="tab" class="'+(v===k?'on':'')+'" aria-selected="'+(v===k)+'" onclick="wkV(\''+k+'\')">'+t+'</button>',top='<div class="ktt" role="tablist">'+tab('d','완성 서류')+tab('p','AI 요청문')+'</div>',n=name()||'서류';
 if(v==='p'){DOCB=[];return top+outBox(n+' 요청문',ask())}
 DOCB=blocks();DOCN=n;return top+'<div class="bar gjbar"><span class="t">'+esc(n)+'</span>'+dlBtns()+'</div>'+gjSgH('own')+'<div class="out docv" style="white-space:normal"><div class="dpaper">'+blocksHTML(DOCB,true)+'</div></div>'}
VIEWS.work=()=>view('직접 입력',left(),right);RSTV.work=1;RSTKEYS.work=['ow'];
const css=document.createElement('style');css.textContent='.wkm textarea{width:100%;box-sizing:border-box;border:1px solid #c9d6cd;border-radius:9px;padding:10px;font:inherit;font-size:15.5px;line-height:1.55;resize:vertical;background:#fff;color:#302A2C}.wkl{border:1px solid #7FC29B;background:#fff;color:#1D663E;border-radius:8px;min-height:34px;padding:3px 12px;font:inherit;font-weight:700}';document.head.appendChild(css);
if(location.hash==='#work'){VIEW='work';render()}
})();
