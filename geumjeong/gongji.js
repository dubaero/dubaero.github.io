/* 2026.12.29 공지 한 번에 만들기: 한 번 적으면 전단지·안내 이미지·카드뉴스와 홈페이지 글이 같은 내용으로 나온다.
   예시는 센터 공지사항에 올라왔던 지난 내용이다. 그림은 이 화면에서 그리고 사진은 밖으로 보내지 않는다. */
(function(){
'use strict';
if(!window.GJMK)return;
const G=GJMK,{K,lay,put,TI,TX2,PL,photos,card,foot,stick}=G.tk,TEL='금정구자원봉사센터 051-512-2461',$=i=>document.getElementById(i);
/* 칸: 열쇠, 이름, 보기글, 여러 줄 */
const FD=[['t','제목','예: 자원봉사 캠프지기 모집'],['s','한마디','예: 우리 동네 캠프를 함께 지켜 주세요'],['d','일시','예: 2027. 1. 20.(수) 14:00'],['p','장소','예: 센터 내 강의실'],['w','대상','예: 금정구 자원봉사자'],['c','인원','예: 20명 (선착순)'],['b','내용','한 줄에 하나씩 적으세요',1],['g','일정표','회차가 여러 번일 때: 1회 | 2027. 1. 16.(토) 17:30',1],['e','신청 기간','예: 2027. 1. 4.(월) ~ 1. 15.(금)'],['h','신청 방법','예: 온라인 신청 또는 전화'],['u','신청 주소','예: https://...'],['n','유의사항','한 줄에 하나씩 적으세요',1],['q','문의',TEL]];
/* 종류: 이름, 그림 이름표, 개요 제목, 이름 칸, 마무리 말, 예시 */
const TY=[
['모집 공고','모집합니다','모집개요','모집내용','많은 신청 바랍니다',{t:'금정구 자원봉사 캠프지기 모집',s:'섯골미로 캠프를 부탁해',d:'매주 수·목·금 중 택 1, 15:00~18:00',p:'섯골미로캠프 (서동로 149번길 8 서동예술창작공간)',w:'1년 이상 꾸준히 참여할 수 있는 봉사자',b:'자원봉사 상담 안내\n캠프 프로그램 기획·운영\n활동 혜택: 봉사시간 인정',e:'2026. 3. ~ 충원 시까지',h:'전화 또는 방문 신청'}],
['행사 안내','행사 안내','행사개요','행사명','많은 관심과 참여 바랍니다',{t:'2026 금정구 자원봉사자 만남의 날',s:'한 해의 나눔을 함께 축하하는 자리',d:'2026. 12. 1.(화) 13:30',p:'금정구청 대강당',w:'금정구 자원봉사자',c:'300명',b:'여는 무대: 축하공연\n본행사: 센터 활동 보고, 우수 자원봉사자·단체 시상, 기념촬영\n부대행사: 포토존, 이벤트, 답례품 제공'}],
['초청·관람 신청','초대합니다','공연개요','공연명','많은 신청 바랍니다',{t:'연극 「보잉보잉」 초청권 신청 안내',s:'자원봉사자 여러분을 유쾌한 무대로 초대합니다',d:'2027. 1. 16.(토) ~ 1. 27.(수) 중 10회',p:'BNK부산은행조은극장 1관 (부산시 중구 구덕로34번길 4, 뉴남포빌딩 3층)',w:'자원봉사캠프장·캠프지기 등 자원봉사자, 자원봉사관리자',c:'총 200명 (회차별 10명, 1인 2매)',b:'관람등급: 14세 이상',g:'1회 | 2027. 1. 16.(토) 17:30\n2회 | 2027. 1. 17.(일) 15:00\n3회 | 2027. 1. 19.(화) 19:30\n4회 | 2027. 1. 20.(수) 19:30\n5회 | 2027. 1. 21.(목) 19:30\n6회 | 2027. 1. 22.(금) 19:30\n7회 | 2027. 1. 23.(토) 17:30\n8회 | 2027. 1. 24.(일) 15:00\n9회 | 2027. 1. 26.(화) 19:30\n10회 | 2027. 1. 27.(수) 19:30',e:'2026. 12. 21.(월) ~ 12. 28.(월)',h:'온라인 신청 (선착순, 중복신청 불가)',n:'본인 포함 최대 2인 관람 가능 (신청한 본인이 함께 관람)\n공연 당일 신분증 지참 후 현장에서 티켓 수령\n공연 시작 전까지 입장 완료'}],
['공모·추천','참여하세요','공모개요','공모명','많은 참여 바랍니다',{t:'모두의 봉사 레시피 어워즈',s:'내가 해 본 봉사, 모두가 따라 하는 레시피로',w:'대한민국 국민 누구나 (개인·가족·단체·기관)',c:'총 26건 시상, 온누리상품권',b:'주제: 직접 경험한 봉사활동을 레시피로 소개\n쓸 내용: 활동 대상, 소요 시간, 준비물, 방법과 순서, 실천 팁\n활동사진 1매 이상',e:'2026. 9. 18.(금) ~ 10. 25.(일)'}],
['교육 안내','교육생 모집','교육개요','교육명','많은 신청 바랍니다',{t:'2026 재난·재해 대응 자원봉사자 역량강화 교육',s:'누구나 할 수 있는 보고·듣고·연결하기',d:'2026. 6. 30.(화) 13:40 (2시간)',p:'금정구청 7층 대회의실',b:'마음건강, 안정화 기법\n연결하기, 나를 돌보기',e:'2026. 6. 25. 오전 8시까지',h:'온라인 신청'}],
['봉사 미션','함께해요','미션개요','미션명','많은 참여 바랍니다',{t:'고마움 전하GO! 쓰담걷GO!',s:'12월 봉사미션',d:'2026. 12. 1. ~ 12. 31.',b:'1.5km 이상 걸으며 쓰레기 줍기\n시작 전, 진행 중, 종료 후, 미션사진 총 4장\n미션사진: 봉사자에게 전하는 고마움 메모 1장',h:'부산자원봉사은행 앱에서 참여'}],
['이벤트','이벤트','이벤트 개요','이벤트명','많은 참여 바랍니다',{t:"'행복합니다' 뮤직비디오 댓글 이벤트",s:'나를 웃게 하는 소소한 행복은?',d:'2026. 9. 30.(수) ~ 10. 14.(수)',c:'추첨으로 네이버페이 포인트 상품권',b:'댓글로 나를 웃게 하는 행복 나누기\n당첨자 발표: 2026. 10. 16.(금)'}]];
const TH0=[11,10,9,3,5,6,10];
const s=()=>{const x=S.gn=S.gn||{};x.k=x.k||0;x.v=x.v||{};x.th=x.th??-1;x.c=x.c??-1;x.f=x.f??-1;x.d=x.d??-1;return x},ty=()=>TY[s().k],val=k=>(s().v[k]||'').trim(),lines=k=>val(k).split('\n').map(l=>l.trim()).filter(Boolean);
let PH=[],PG=[],tm;
const cName=()=>s().k===3?'시상':s().k===6?'선물':'인원';
/* ---------- 그림 ---------- */
const rows=(L,ex)=>L.map(([k,l,must])=>{const v=k==='d'||k==='e'?G.wd(val(k)):val(k);return v?[l,v]:must&&!ex?[l,'왼쪽 칸에 적어 주세요']:null}).filter(Boolean);
function pages(ex){const x=s(),t=ty(),th=x.th<0?TH0[x.k]:x.th,ti=val('t')||(ex?t[0]:'제목을 적어 주세요'),tel=val('q')||TEL,B=lines('b'),N=lines('n'),mk=(i,o)=>Object.assign({key:'gn'+i,W:1080,H:1080,ph:[],title:ti,sub:val('s'),tag:t[1],lk:G.look({th,c:x.c,f:x.f,d:x.d,au:-1,fit:0},i)},o),
 A=rows([['d','일시',!val('e')],['p','장소',x.k<3||x.k===4],['w','대상'],['c',cName()]],ex),E=rows([['e','신청기간'],['h','신청방법'],['u','신청주소']],ex),b=B.length?[['내용',B.join('\n')]]:[];
 const L=[mk(0,{kind:'gnp',H:1528,nm:'전단지',ph:PH.slice(0,3),meta:A.concat(b,E,[['문의',tel]])}),mk(1,{kind:'gnp',nm:'안내 이미지',ph:PH.slice(0,1),meta:A.concat(E.slice(0,2),[['문의',tel]])}),mk(2,{kind:'cover',nm:'카드뉴스 표지',ph:PH.slice(0,1)})];let i=3;
 const c=(title,meta,body,k)=>L.push(mk(i,{kind:'gnc',nm:'카드뉴스 '+(i-1)+'장',title,meta,body,ph:PH.length>1?[PH[(i-2)%PH.length]]:[]})),n=()=>i++;
 if(A.length||b.length){c('한눈에 보기',A,B.map(q=>'• '+q).join('\n'));n()}
 const R=lines('g').map(l=>l.split('|').map(q=>q.trim())).map(r=>r.length>1?[r[0],r[1],r[2]||'']:['',r[0],'']);if(R.length){L.push(mk(i,{kind:'list',nm:'카드뉴스 '+(i-1)+'장',title:'일정표',rows:R.slice(0,14)}));n()}
 if(E.length){c('신청은 이렇게',E.concat([['문의',tel]]),'');n()}
 if(N.length){c('꼭 확인하세요',E.length?[]:[['문의',tel]],N.map(q=>'• '+q).join('\n'));n()}
 return L}
/* 전단지와 안내 이미지 */
K.gnp=(c,p,R)=>{const{W,H,lk}=p,k=lk.c,M=lk.th?92:74,T=lay(c,[PL(p,p.tag,34),TI(p,H>1200?104:84,{max:3,g:20}),TX2(p,p.sub,H>1200?38:32,{w:700})],W-M*2,H*.3),y=66;put(c,T,M,y,W-M*2,'c',k);
 const top=y+T.h+40,end=H-(lk.bt||0)*.7-62,pic=p.ph.length?Math.max(H*.2,230):0,I=lay(c,[{m:p.meta,z:H>1200?36:32,col:k.ink,lab:k.main}],W-M*2-88,end-top-pic-90),ch=I.h+80,free=end-top-ch;
 let cy=top+Math.max(0,(free-pic)/2);if(p.ph.length){const h=free-30;photos(c,p,M,top,W-M*2,h,R);cy=top+h+30}else if(free>230){const z=Math.min(190,free-70);[-1,0,1].forEach(i=>stick(c,p,W/2+i*z*1.35,top+(free-20)/2,i?z*.72:z,i*.14));cy=end-ch}
 card(c,M,cy,W-M*2,ch,34);put(c,I,M+44,cy+40,W-M*2-88,'l',k);stick(c,p,W-M-24,cy+4,104,.15);foot(c,p)};
/* 카드뉴스 안쪽 장 */
K.gnc=(c,p,R)=>{const{W,H,lk}=p,k=lk.c,M=lk.th?92:74,T=lay(c,[TI(p,86,{max:2})],W-M*2,H*.2);put(c,T,M,74,W-M*2,'c',k);const top=74+T.h+34,end=H-(lk.bt||0)*.7-62,IT=[];if(p.meta.length)IT.push({m:p.meta,z:42,col:k.ink,lab:k.main,g:30});if(p.body)IT.push({t:p.body,z:40,w:600,fam:G.tk.PT,lh:1.55,col:k.ink,f:'body',g:0});
 const pic=p.ph.length?230:0,L=lay(c,IT,W-M*2-96,end-top-pic-96),ch=L.h+88;let y=top+Math.max(0,(end-top-ch)/2);if(pic){photos(c,p,M,top,W-M*2,end-top-ch-26,R,{flat:1});y=end-ch}card(c,M,y,W-M*2,ch,34);put(c,L,M+48,y+44,W-M*2-96,'l',k);stick(c,p,W-M-20,y+2,108,.15);foot(c,p)};
/* ---------- 홈페이지 글 ---------- */
const AB='가나다라마'.split('');
function post(){const t=ty(),P=[],sec=(h,L)=>L.length&&P.push([h,L]),f=(k,l)=>{const v=k==='d'||k==='e'?G.wd(val(k)):val(k);return v?[l+' : '+v]:[]},B=lines('b');
 sec(t[2],[...(val('t')?[t[3]+' : '+(s().k?val('t').replace(/\s*(초청권\s*)?(신청|참여)?\s*안내$/,'')||val('t'):val('t'))]:[]),...f('d','일시'),...f('p','장소'),...f('w','대상'),...f('c',cName()),...B.map((b,i)=>B.length>1||/:/.test(b)?b:'내용 : '+b)]);sec('신청안내',[...f('e','신청기간'),...f('h','신청방법'),...f('u','신청주소')]);sec('유의사항',lines('n'));
 const R=lines('g').map(l=>l.split('|').map(q=>q.trim())),nt=R.some(r=>r[2]),td='border:1px solid #999;padding:6px 14px;text-align:center',p=(x,st)=>'<p style="margin:0 0 6px;line-height:1.7;'+(st||'')+'">'+x+'</p>',lk=x=>esc(x).replace(/https?:\/\/[^\s<)]+/g,u=>'<a href="'+u+'">'+u+'</a>');
 let h=p('안녕하십니까? 금정구자원봉사센터입니다.')+(val('s')?p(lk(val('s'))):'')+p('아래와 같이 안내드리오니 '+t[4]+'.','margin-bottom:18px');
 P.forEach(([a,L],i)=>{h+=p('<b>'+AB[i]+'. '+a+'</b>','margin-top:14px')+L.map((l,j)=>p(j+1+') '+lk(l),'padding-left:14px')).join('');if(!i&&R.length)h+=p(L.length+1+') 일정','padding-left:14px')+'<table style="border-collapse:collapse;margin:4px 0 8px 14px"><tbody><tr>'+['구분','일시'].concat(nt?['비고']:[]).map(q=>'<th style="'+td+';background:#f1f1f1">'+q+'</th>').join('')+'</tr>'+R.map(r=>'<tr>'+(r.length>1?r:['',r[0]]).concat(nt&&r.length<3?['']:[]).slice(0,nt?3:2).map(q=>'<td style="'+td+'">'+lk(q)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'});
 return h+p('※ 문의 : '+lk(val('q')||TEL),'margin-top:18px')}
const head=()=>val('t')?val('t')+(/(안내|모집|공고|이벤트|추천)$/.test(val('t'))?'':[' 모집',' 안내',' 신청 안내',' 참여 안내',' 안내',' 참여 안내',''][s().k]):'';
window.gnCT=()=>copyTxt($('gnt').innerText.trim());
window.gnCP=async()=>{const e=$('gnb');try{await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([e.innerHTML],{type:'text/html'}),'text/plain':new Blob([e.innerText],{type:'text/plain'})})]);toast('글을 복사했어요 · 홈페이지 글쓰기 칸에 붙여 넣으세요')}catch(x){copyTxt(e.innerText)}};
/* ---------- 받기 ---------- */
const file=p=>(val('t')||ty()[0]).replace(/[\\/:*?"<>|\n]/g,' ').slice(0,40)+' '+p.nm,out=async i=>{const P=pages(1);await G.fonts(P);return i==null?P:P[i]},blob=(p,t)=>new Promise(r=>G.cvOf(p,p.H>1200?1.5:1.25).toBlob(r,t||'image/jpeg',.93));
window.gnOne=async i=>{const p=await out(i);if(p){saveFile(file(p)+'.jpg',await blob(p),null);toast(p.nm+' 이미지를 받았어요')}};
window.gnCopy=async i=>{try{const p=await out(i);await navigator.clipboard.write([new ClipboardItem({'image/png':blob(p,'image/png')})]);toast('이미지를 복사했어요')}catch(e){toast('이 화면에서는 이미지 복사가 안 돼요 · 받기를 눌러 주세요')}};
window.gnZip=async()=>{toast('이미지를 만들고 있어요');const P=await out(),z=new JSZip();for(let i=0;i<P.length;i++)z.file(String(i+1).padStart(2,'0')+' '+P[i].nm+'.jpg',await blob(P[i]));z.file('홈페이지 글.txt',head()+'\r\n\r\n'+$('gnb').innerText.replace(/\n/g,'\r\n'));saveFile((val('t')||'공지').replace(/[\\/:*?"<>|\n]/g,' ').slice(0,40)+' 이미지와 글.zip',await z.generateAsync({type:'blob'}),null);toast('이미지 '+P.length+'장과 글을 받았어요')};
/* 사진 같은 그림이 필요할 때: 같은 내용으로 요청문을 만든다 */
window.gnAI=()=>openAI('gpt','공공기관 전단지 이미지 1장을 만들어 줘. A4 세로(210:297).\n\n[디자인]\n- '+(val('wish')||'깔끔하고 따뜻한 느낌')+'\n- 위쪽에 제목을 가장 크게, 가운데에 장면, 아래쪽에 정보를 줄 맞춰 정리\n- 장면은 이 내용에 어울리는 모습으로, 사람은 평범한 한국 이웃들을 실제 사진처럼\n- 글씨와 바탕의 밝기 차이를 크게\n\n[꼭 지킬 것]\n- 아래 문구는 한 글자도 바꾸지 말고 또렷한 한글로 써. 없는 날짜와 숫자는 더하지 마\n- 기관 로고는 넣지 말고 자리만 비워 둬\n\n[넣을 문구]\n'+[head(),val('s')].concat(pages(1)[0].meta.map(m=>m[0]+': '+m[1])).filter(Boolean).join('\n'));
/* ---------- 동작 ---------- */
const later=()=>{clearTimeout(tm);tm=setTimeout(()=>RIGHT(),350)};
window.gnK=i=>{s().k=i;save();gjKeep()};window.gnV=(k,v)=>{s().v[k]=v;save();later()};
window.gnEx=()=>{s().v=Object.assign({},ty()[5]);save();gjKeep();toast('센터 공지에 올라왔던 지난 내용이에요 · 우리 행사에 맞게 고치세요')};window.gnCl=()=>{s().v={};PH=[];save();gjKeep()};
window.gnS=(k,v)=>{const x=s();x[k]=v;if(k==='th'){x.c=-1;x.f=-1;x.d=-1}save();gjKeep()};
window.gnAdd=async el=>{const L=await G.load(el.files);el.value='';PH=PH.concat(L).slice(0,8);gjKeep()};window.gnDel=i=>{PH.splice(i,1);gjKeep()};
window.gnFoc=(ev,i)=>{const p=PG[i],r=ev.currentTarget.getBoundingClientRect(),X=(ev.clientX-r.left)/r.width*p.W,Y=(ev.clientY-r.top)/r.height*p.H,h=(p.hit||[]).filter(h=>X>=h.x&&X<=h.x+h.w&&Y>=h.y&&Y<=h.y+h.h).pop(),e=$('gn_'+({title:'t',sub:'s',d:'d',body:'b'}[h&&h.f]||'t'));if(h&&h.f==='ph'){$('gnfi').click();return}e.scrollIntoView({block:'center'});e.focus({preventScroll:true})};
window.gnGo=()=>go('gongji');
/* ---------- 화면 ---------- */
const chip=(k,L,cur)=>'<div class="mkc">'+L.map(([v,t])=>'<button type="button" class="'+(cur===v?'on':'')+'" aria-pressed="'+(cur===v)+'" onclick="'+k+v+')">'+t+'</button>').join('')+'</div>';
function left(){const x=s();return'<div class="mkl"><div class="gl">1. 어떤 공지인가요?</div>'+chip('gnK(',TY.map((t,i)=>[i,t[0]]),x.k)
 +'<div class="gl">2. 내용 적기 <small>적으면 이미지와 글에 함께 들어가요</small></div><div class="gnx"><button type="button" onclick="gnEx()">센터 공지 예시 넣기</button><button type="button" onclick="gnCl()">모두 지우기</button></div><div class="gnf">'+FD.map(f=>'<label class="'+(f[3]||'tsup'.includes(f[0])?'w':'')+'"><span>'+(f[0]==='c'?cName():f[1])+'</span>'+(f[3]?'<textarea id="gn_'+f[0]+'" rows="3" placeholder="'+f[2]+'" oninput="gnV(\''+f[0]+'\',this.value)">'+esc(x.v[f[0]]||'')+'</textarea>':'<input id="gn_'+f[0]+'" value="'+esc(x.v[f[0]]||'')+'" placeholder="'+f[2]+'" oninput="gnV(\''+f[0]+'\',this.value)">')+'</label>').join('')+'</div>'
 +'<div class="gl">3. 사진 넣기 <small>없어도 돼요</small></div><label class="mkup"><input id="gnfi" type="file" accept="image/*" multiple onchange="gnAdd(this)"><b>사진 고르기</b><span>전단지와 카드뉴스에 들어가요</span></label>'+(PH.length?'<div class="mkth">'+PH.map((p,i)=>'<div><img src="'+p.u+'" alt="넣은 사진 '+(i+1)+'"><span><button type="button" onclick="gnDel('+i+')">빼기</button></span></div>').join('')+'</div>':'')
 +G.wish('gn','4. 원하는 디자인 적기')+'<div class="gl">분위기 고르기</div>'+chip("gnS('th',",[[-1,'자동']].concat(G.tk.TH.map((t,i)=>[i,t.n])),x.th)+'<div class="gl">제목 글씨</div>'+chip("gnS('f',",[[-1,'자동']].concat(G.tk.FT.map((t,i)=>[i,t[0]])),x.f)+'</div>'}
function right(){PG=pages();setTimeout(paint,0);const miss=[['t','제목'],['d','일시'],['e','신청 기간']].filter(m=>!val(m[0])&&!(m[0]==='d'&&val('e')||m[0]==='e'&&[1,5,6].includes(s().k))).map(m=>m[1]);
 return'<div class="bar"><span class="t">'+ty()[0]+' 이미지와 글</span><button class="btn p" onclick="gnZip()">이미지와 글 모두 받기</button></div><div class="out mkr"><ol class="gnh"><li>이미지를 받아 홈페이지 글쓰기에 올리기</li><li>글을 복사해 그 아래에 붙여넣기</li></ol>'
 +'<section class="gnp"><div class="gnpt"><b>홈페이지 글</b><button class="btn" onclick="gnCT()">제목 복사</button><button class="btn p" onclick="gnCP()">글 복사</button></div>'+(miss.length?'<p class="gnm">아직 비어 있는 칸: '+miss.join(', ')+'</p>':'')+'<div id="gnt" contenteditable="plaintext-only" role="textbox" aria-label="홈페이지 글 제목">'+esc(head()||'제목을 적어 주세요')+'</div><div id="gnb" contenteditable="true" role="textbox" aria-multiline="true" aria-label="홈페이지 글">'+post()+'</div></section>'
 +'<p class="mktip">그림의 글자를 누르면 고칠 칸으로 가요.</p><div class="mkgr">'+PG.map((p,i)=>'<div class="mkcard"><div class="mkcv"><canvas data-gn="'+i+'" onclick="gnFoc(event,'+i+')" role="img" aria-label="'+p.nm+'" style="aspect-ratio:'+p.W+'/'+p.H+'"></canvas></div><div class="mkb"><b>'+p.nm+'</b>'+(i?'':'<button onclick="gnAI()">챗GPT로 만들기</button>')+'<button onclick="gnCopy('+i+')">복사</button><button class="g" onclick="gnOne('+i+')">받기</button></div></div>').join('')+'</div></div>'}
let job=0;async function paint(){const me=++job,P=PG;await G.fonts(P);if(me!==job)return;document.querySelectorAll('canvas[data-gn]').forEach(cv=>{const p=P[+cv.dataset.gn];if(p)G.draw(cv,p,.62)});G.wishDraw('gn')}
G.wishOn.gn={get:()=>s(),set:w=>{const x=s();x.th=w.th;x.c=w.c;x.f=w.f;x.d=w.d;x.v.wish=x.dw;save();gjKeep()},pg:()=>PG.slice(1,3)};
VIEWS.gongji=()=>view('공지 이미지와 글 만들기',left(),right);RSTV.gongji=1;RSTKEYS.gongji=['gn'];
{const r=v2reset;v2reset=window.v2reset=function(){if(VIEW==='gongji')PH=[];return r.apply(this,arguments)}}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.tagName==='INPUT'&&/^gn_/.test(e.target.id)){const i=FD.findIndex(f=>'gn_'+f[0]===e.target.id),n=FD[i+1]&&$('gn_'+FD[i+1][0]);if(n){e.preventDefault();n.focus()}}});
{const o=VIEWS.poster;if(o)VIEWS.poster=function(){return o.apply(this,arguments).replace('<div class="bd">','<div class="bd"><button type="button" class="mkgo" onclick="gnGo()"><b>공지 이미지와 글 한 번에 만들기</b><span>적으면 바로 완성</span></button>')}}
{const i=HL.findIndex(h=>h[0]==='프로그램 계획서');HL.splice(i<0?4:i,0,['공지 이미지·글 만들기','gnGo()','자동 완성'])}
const css=document.createElement('style');css.textContent='.gnx{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.gnx button{border:1px solid #E8A45C;background:#FFF1DE;color:#8A4308;border-radius:9px;min-height:38px;padding:4px 14px;font-size:15px;font-weight:700}.gnf{display:grid;grid-template-columns:1fr 1fr;gap:7px 9px}.gnf .w{grid-column:1/-1}.gnf label{display:grid;gap:2px;min-width:0}.gnf span{font-size:14.5px;font-weight:700;color:#174A2E;background:#DDEFE4;border-left:4px solid #2F8F5B;padding:2px 8px;border-radius:4px}.gnf input,.gnf textarea{font:inherit;font-size:15.5px;color:#302A2C;border:1px solid #c9d6cd;border-radius:7px;padding:7px 9px;width:100%;box-sizing:border-box;background:#fff}.gnf textarea{resize:vertical;line-height:1.5}.gnh{margin:0 0 10px;padding-left:22px;font-size:15.5px;line-height:1.6}.gnp{border:1.5px solid #7FC29B;border-radius:12px;overflow:hidden;background:#fff}.gnpt{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;background:#F3FAF5;border-bottom:1px solid #d9ebdf}.gnpt b{margin-right:auto;font-size:16.5px;color:#1D5636}.gnm{margin:8px 14px 0;font-size:14.5px;color:#A14A0C}#gnt{padding:12px 16px 8px;font-size:18px;font-weight:700;border-bottom:1px solid #eee}#gnb{padding:12px 16px 16px;font-size:16px;max-height:420px;overflow:auto;overflow-wrap:anywhere}@media(max-width:600px){.gnf{grid-template-columns:1fr}}';document.head.appendChild(css);
if(/^#gongji$/.test(location.hash))VIEW='gongji';if(['home','gongji','poster'].includes(VIEW))render();
})();
