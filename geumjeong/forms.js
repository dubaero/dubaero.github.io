/* 2026.12.29 공문(고르면 서식이 나옴) · 프로젝트(빈 서식+가상 자료→AI→서식에 채우기) · 첫 화면 묶음 */
(function(){
'use strict';
const TEL='051-512-2461',KT=window.GJK,on=(b,f,t)=>'<button type="button" class="'+(b?'on':'')+'" aria-pressed="'+!!b+'" onclick="'+f+'">'+esc(t)+'</button>';

/* ================= 공문 ================= */
const J=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return c>=44032&&c<=55203?((c-44032)%28?a:b):b};
const q=a=>"'"+a+"'";
const BASE=['일시','장소','대상·인원'];
const G=[
{n:'협조 요청',d:'기관에 도움 부탁',ti:a=>q(a)+' 활동 협조 요청',b:a=>'우리 센터는 '+q(a)+' 활동을 추진하고 있습니다. 활동이 원활히 진행될 수 있도록 아래와 같이 요청하오니 협조하여 주시기 바랍니다.',f:BASE,end:'회신 기한',o:['대상자 추천','장소 사용','차량 지원','물품 지원','홍보물 게시','참여자 모집 안내'],at:[0]},
{n:'결과 알림',d:'마친 활동 알리기',ti:a=>q(a)+' 활동 결과 알림',b:a=>q(a)+' 활동을 마치고 그 결과를 아래와 같이 알려 드립니다.',f:[...BASE,'주요 결과'],o:['결과를 업무에 참고','소속 봉사자에게 공유','다음 활동에 계속 협력'],at:[1]},
{n:'참여 안내',d:'봉사활동 참여 모집',ti:a=>q(a)+' 참여 안내',b:a=>q(a)+' 활동에 함께할 자원봉사자를 모집하오니 많은 참여를 부탁드립니다.',f:[...BASE,'활동 내용'],end:'신청 기한',o:['소속 회원에게 안내','누리집·게시판 게시','참여 명단 제출'],at:[2,3]},
{n:'교육 안내',d:'봉사자·관리자 교육',ti:a=>q(a)+' 교육 안내',b:a=>q(a)+' 교육을 아래와 같이 운영하오니 관심 있는 분들이 참여할 수 있도록 안내하여 주시기 바랍니다.',f:[...BASE,'교육 내용'],end:'신청 기한',o:['교육 대상자 안내','참석자 명단 제출','공무상 참석 협조'],at:[0,3]},
{n:'회의·간담회',d:'모임 날짜와 안건',ti:a=>q(a)+' 관련 회의 개최 알림',b:a=>q(a)+' 관련 회의를 아래와 같이 개최하오니 참석하여 주시기 바랍니다.',f:['일시','장소','참석 대상','안건'],end:'참석 회신',o:['참석 여부 회신','안건 관련 의견 준비','대리 참석 시 사전 연락'],at:[4]},
{n:'추천 요청',d:'우수봉사자·대상자',ti:a=>q(a)+' 대상자 추천 요청',b:a=>q(a)+' 대상자를 아래와 같이 추천받고자 하오니 기한 안에 추천하여 주시기 바랍니다.',f:['추천 대상','추천 인원','추천 기준'],end:'제출 기한',o:['추천서 제출','개인정보 동의서 제출','공적 내용 확인'],at:[5,6]},
{n:'자료 제출 요청',d:'실적·명단 받기',ti:a=>q(a)+' 관련 자료 제출 요청',b:a=>q(a)+' 관련 자료를 아래와 같이 요청하오니 기한 안에 제출하여 주시기 바랍니다.',f:['제출 자료','작성 기준'],end:'제출 기한',o:['붙임 서식으로 작성','해당 없으면 없음으로 회신','개인정보는 빼고 작성'],at:[7]},
{n:'일정 변경',d:'날짜·장소 바뀜',ti:a=>q(a)+' 일정 변경 알림',b:a=>q(a)+' 일정이 아래와 같이 변경되어 알려 드리오니 착오 없으시기 바랍니다.',f:['변경 전','변경 후','변경 사유'],o:['신청자에게 안내','참석 여부 다시 회신','게시한 안내문 교체'],at:[]},
{n:'협약 안내',d:'할인가맹점·기관',ti:a=>q(a)+' 협약 관련 안내',b:a=>q(a)+' 협약과 관련하여 아래 사항을 안내하오니 확인하여 주시기 바랍니다.',f:['협약 기간','협약 내용','대상'],end:'회신 기한',o:['협약 내용 확인','담당자 지정','안내 스티커 부착'],at:[8]},
{n:'감사 인사',d:'도와준 기관에 고마움',ti:a=>q(a)+' 활동 협조에 대한 감사 인사',b:a=>q(a)+' 활동에 따뜻한 관심과 협조를 보내 주셔서 깊이 감사드립니다. 보내 주신 마음은 이웃에게 큰 힘이 되었습니다.',f:['활동 일시','도와주신 내용','활동 결과'],o:['앞으로도 지속적인 협력','소속 직원에게 감사 전달'],at:[]}];
const TO=['동 행정복지센터','자원봉사캠프','자원봉사단체','복지관','학교','협력 기관','할인가맹점','기업','수신자 참조'];
const AT=['활동 계획서','결과보고서','활동 안내문','참여 신청서','회의 자료','추천서 서식','개인정보 동의서','제출 서식','협약서 사본'];
const HOW=['공문 회신','이메일','전화','온라인 신청서','방문 제출'];
const EX={'일시':'2027. 1. 20.(수) 14:00 ~ 16:00','장소':'금정구자원봉사센터 강의실','대상·인원':'자원봉사자 20명','주요 결과':'자원봉사자 18명 참여, 이웃 40가구에 전달','활동 내용':'나눔 물품 만들기와 포장','교육 내용':'자원봉사 기본 이해, 1365 신청 실습','참석 대상':'단체별 담당자 1명','안건':'상반기 활동 계획 협의','추천 대상':'꾸준히 활동한 자원봉사자','추천 인원':'기관별 2명 이내','추천 기준':'최근 1년 활동 내용','제출 자료':'2026년 활동 실적','작성 기준':'2026. 12. 31.','변경 전':'2027. 1. 20.(수) 14:00','변경 후':'2027. 1. 27.(수) 14:00','변경 사유':'장소 사정','협약 기간':'2027. 1. 1. ~ 2027. 12. 31.','협약 내용':'자원봉사자증 제시 시 10% 할인','대상':'우수 자원봉사자','활동 일시':'2026. 12. 18.(금) 10:00 ~ 12:00','도와주신 내용':'활동 장소와 물품 지원','활동 결과':'이웃 40가구에 전달','회신 기한':'2027. 1. 13.(수)','신청 기한':'2027. 1. 13.(수)','참석 회신':'2027. 1. 13.(수)','제출 기한':'2027. 1. 13.(수)','받는 곳':'○○동 행정복지센터','담당자':'담당자A'};
const gm=()=>{const s=S.gq=S.gq||{k:0,to:0,w:0,z:{},x:{}};return s},gz=()=>{const s=gm();return s.z[s.k]=s.z[s.k]||{o:[0],a:G[s.k].at.slice()}};
const keep=()=>{save();window.gjKeep()};
window.gmK=i=>{gm().k=i;keep()};window.gmTo=i=>{gm().to=i;gm().x['받는 곳']='';keep()};window.gmW=i=>{gm().w=i;keep()};
window.gmC=(k,i)=>{const z=gz(),a=z[k];z[k]=a.includes(i)?a.filter(x=>x!==i):a.concat(i).sort((x,y)=>x-y);keep()};
window.gmX=el=>{gm().x[el.dataset.gx]=el.value;save();RIGHT()};
window.gmFill=()=>{const s=gm(),g=G[s.k];g.f.concat(g.end||[],'담당자').forEach(f=>s.x[f]=EX[f]);keep();toast('가상 예시를 넣었어요 · 그대로 고쳐 쓰세요')};
function gongLeft(){const s=gm(),g=G[s.k],z=gz();
 const row=(l,h)=>'<div class="gjr"><label>'+esc(l)+'</label><div>'+h+'</div></div>',set=(L,f,cur)=>'<div class="gjc">'+L.map((o,i)=>on(Array.isArray(cur)?cur.includes(i):cur===i,f.replace('#',i),o)).join('')+'</div>';
 return '<div class="gjpick"><div class="gl">공문 종류</div><div class="gjg kind gmk">'+G.map((x,i)=>'<button type="button" class="gja'+(i===s.k?' on':'')+'" aria-pressed="'+(i===s.k)+'" onclick="gmK('+i+')"><b>'+x.n+'</b><span>'+x.d+'</span></button>').join('')+'</div></div>'
 +'<div class="gjf"><div class="gjfh"><b>고르면 옆 공문에 들어가요</b><button type="button" class="mfx-demo" onclick="gmFill()">가상 예시 넣기</button></div>'
 +(()=>{const A=['받는 곳'].concat(g.f,g.end||[],['부탁 더하기','붙임 더하기','담당자']),N={'받는 곳':'받는 곳','부탁 더하기':'덧붙일 말','붙임 더하기':'다른 붙임'};return gjLines('gong','적을 내용',A.map(k=>[N[k]||k,s.x[k],k==='받는 곳'?TO[s.to]:EX[k]||'']),(i,v)=>{gm().x[A[i]]=v;save();RIGHT()})})()
 +row('받는 곳',set(TO,'gmTo(#)',s.x['받는 곳']?-1:s.to))
 +row(s.k===9?'함께 전할 말':'부탁할 내용',set(g.o,"gmC('o',#)",z.o))
 +(g.end?row('회신 방법',set(HOW,'gmW(#)',s.w)):'')
 +row('붙임',set(AT,"gmC('a',#)",z.a))+'</div>'
 +window.gjCards()}
function gongBlocks(){const s=gm(),g=G[s.k],z=gz(),x=s.x,a=P(),c=gjSg('gong'),v=k=>(x[k]||'').trim(),B=[],L='가나다라마바사아자차'.split('');
 const to=v('받는 곳')||TO[s.to],who=z.o.map(i=>g.o[i]).filter(Boolean).concat(v('부탁 더하기')||[]),at=z.a.map(i=>AT[i]).filter(Boolean).concat(v('붙임 더하기')||[]);
 const KB=GJGB[s.k],it=g.f.map(f=>[f,v(f)||'[입력]']);if(g.end)it.push([g.end,(v(g.end)||'[입력]')+' ('+(GJDI('회신 방법')||HOW[s.w])+')']);it.push(['문의',ORG+' '+(v('담당자')||'[담당자]')+' ('+TEL+')']);
 if(c.n)B.push({t:'approval',labels:c.labels});
 B.push({t:'center',text:ORG,bold:1,size:32},{t:'p',text:'수신   '+to},{t:'p',text:'(경유)'},{t:'p',text:'제목   '+g.ti(a),bold:1},{t:'line'});
 B.push({t:'p',text:'1. '+KB.r+(s.k===9||s.k===1||s.k===7?'':' 평소 자원봉사에 보내 주시는 관심과 협조에 감사드립니다.')},{t:'p',text:'2. '+g.b(a)});
 it.forEach((i,n)=>B.push({t:'p',text:'    '+L[n]+'. '+i[0]+': '+i[1]}));
 let no=3;if(who.length){B.push({t:'p',text:no+++'. '+(s.k===9?'아울러 다음과 같이 말씀드립니다.':'아울러 다음 사항에 대하여 협조하여 주시기 바랍니다.')});who.forEach((w,n)=>B.push({t:'p',text:'    '+L[n]+'. '+(GJGL[w]?(s.k===9?'':w+': ')+GJGL[w]:w)}))}
 B.push({t:'p',text:no+'. '+KB.n});
 B.push({t:'gap'},{t:'p',text:at.length?'붙임   '+at.map((n,i)=>(at.length>1?(i?'         ':'')+(i+1)+'. ':'')+n+' 1부.').join('\n')+'  끝.':'끝.'},{t:'gap'},{t:'center',text:ORG+'장   (직인)',bold:1,size:30},{t:'line'},
 {t:'p',text:'시행   [문서번호] ([시행일])          접수   [접수번호] ([접수일])'},{t:'p',text:'누리집 gj1365.or.kr   /   전화 '+TEL+'   /   공개'});
 if(c.sign)B.push(sg(v('담당자')));return B}
const sg=n=>window.gjSgB(n);
/* 글 줄도 화면에서 바로 고치기 */
const paper=B=>{B.forEach(b=>{if(b.t==='p')b.gm=1});return blocksHTML(B,true)};
window.GJPAPER=paper;
window.gmAI=a=>openAI(a||'gpt','너는 '+ORG+' 공문 담당자야. 아래 공문 초안을 받는 기관이 한 번에 이해하도록 다듬어 줘. 형식과 순서, 날짜·숫자·연락처는 그대로 두고, 없는 내용은 만들지 마. [입력]으로 된 칸은 그대로 남겨 줘.\n\n'+DOCB.filter(b=>b.text).map(b=>b.text).join('\n'));
VIEWS.gong=()=>{gm();return view('공문',gongLeft(),()=>{DOCB=gongBlocks();DOCN='공문_'+G[gm().k].n+'_'+P();
 return '<div class="bar gjbar"><span class="t">'+G[gm().k].n+' 공문</span>'+dlBtns()+'</div>'+gjSgH('gong',''+ai5(a=>"gmAI('"+a+"')",'다듬기','')+'')
 +'<div class="out docv" style="white-space:normal"><div class="dpaper">'+paper(DOCB)+'</div><p class="gjnote">널리 쓰는 공문 형식이에요. 센터 공문 서식이 있으면 그 서식을 먼저 쓰세요.</p></div>'})};
RSTV.gong=1;RSTKEYS.gong=['gq','b','p','pname','name'];

/* ================= 프로젝트 ================= */
const lab=f=>Array.isArray(f)?f[0]:f,th=t=>({text:t,label:1}),td=t=>({text:t||''});
/* 붙여 넣은 글 → {항목: 줄들} */
function parse(k,t){if(t&&typeof t==='object')return t;const F=k.form.f,key=s=>s.replace(/\\([\[\]*#.|_-])/g,'$1').replace(/^[\s>•·●○■□▶◆-]+/,'').replace(/^[\s*#]*\(?(\d{1,2}|[가-하])[.)]\s*/,'').replace(/[\s*#\[\]:：【】「」<>`_|]/g,''),m={};F.forEach(f=>{m[key(lab(f))]=lab(f)});let cur=null;const r={};
 const find=s=>{const q=key(s);return m[q]||m[q.replace(/\((정|부)\)$/,'$1').replace(/^실행관리자(정|부)$/,'실행관리자($1)')]||m[q.replace(/\([^)]*\)$/,'')]};
 const put=(h,v)=>{cur=h;r[h]=v?[v]:[]},clean=s=>s.replace(/\*\*/g,'').replace(/^#+\s*/,'').trim(),bars=c=>c.length>1?'| '+c.join(' | ')+' |':c[0]||'';
 String(t||'').split(/\r?\n/).forEach(l=>{const raw=l.replace(/\u00a0/g,' ').trim();if(!raw||/^```|^[-*_=]{3,}$/.test(raw))return;const tab=raw.includes('\t'),bar=raw.includes('|');
  if(!bar&&!tab){const h=find(raw);if(h){if(!r[h])put(h);else if(r[h]===r[cur]||/상세/.test(raw))return;else r[cur].push(clean(raw));return}
   if(/^[\s*#\[【\d.)]*확인(할|이 필요한) ?(것|사항|내용)/.test(raw)){cur=null;return}}
  else{/* 표로 나온 답: 첫 칸이 항목 이름이면 그 옆이 내용 */
   if(/^[\s|:\-–]+$/.test(raw))return;
   const c=(bar?raw.replace(/^\|/,'').replace(/\|\s*$/,'').split('|'):raw.split('\t')).map(clean);let n=1,h=find(c[0]);if(!h&&c[1]&&/^(정|부)$/.test(c[1])&&/^(실행 ?관리자)?$/.test(c[0]))h=find('실행관리자('+c[1]+')');if(h&&/\((정|부)\)$/.test(h)&&c[1]&&/^(정|부)$/.test(c[1]))n=2;if(!h&&/^실행 ?관리자$/.test(c[0])&&c[1])h=find('실행관리자('+c[1]+')'),n=2;if(!h&&c[0]==='부'&&c.length===2)h=find('실행관리자(부)');
   const col=n=>(F.find(f=>Array.isArray(f)&&f[0]===n)||[])[1],cc=cur&&col(cur),hc=h&&col(h);if(cc&&c.length===cc.length&&!(hc&&c.slice(1).filter(Boolean).join('')===hc.join('')))h=0;/* 표 안의 한 줄은 새 항목으로 보지 않는다 */
   if(h&&!r[h]){put(h,bars(c.slice(n).filter((x,i,a)=>x||a.length>2)).replace(/<br\s*\/?>/gi,'\n'));return}
   if(cur)r[cur].push(bars(c).replace(/<br\s*\/?>/gi,'\n'));return}
  const x=[/^((?:\d+[.)]\s*|[#*\s-])*\[[^\]]{2,30}\]\**)\s*[:：]?\s*(.+)$/,/^((?:\d+[.)]\s*|[-•\s])*\*\*[^*]{2,30}\*\*)\s*[-–:：]?\s*(.+)$/,/^(.{2,40}?)\s*[:：]\s*(.+)$/].map(q=>raw.match(q)).find(q=>q&&find(q[1])&&!r[find(q[1])]),h2=x&&find(x[1]);if(h2){put(h2,clean(x[2].replace(/^\*+/,'')));return}
  if(cur)r[cur].push(clean(raw))});return r}
const cut=(l,n)=>{let c=(l.includes('|')?l.replace(/^\|/,'').replace(/\|\s*$/,'').split('|'):l.split('\t')).map(x=>x.trim());while(c.length>n&&!c[0])c.shift();while(c.length<n)c.push('');if(c.length>n)c=c.slice(0,n-1).concat(c.slice(n-1).join(' '));return c};
window.GJPARSE=parse;window.GJCUT=cut;
function formB(k,txt,c){const r=txt?parse(k,txt):{},B=[];let rows=[];const flush=()=>{if(rows.length)B.push({t:'table',w:[1.2,4.8],rows});rows=[]};
 if(c.n)B.push({t:'approval',labels:c.labels});
 if(k.form.lay&&!k.own){const R=(n,w,m)=>{const f=k.form.f.find(x=>x[0]===n&&Array.isArray(x)),T=(r[n]||[]).filter(l=>!/^[\s|:\-–]+$/.test(l)).map(l=>cut(l,w)).filter(x=>!f||x.join('')!==f[1].join(''));while(T.length<m)T.push(Array(w).fill(''));return T};B.push(...k.form.lay(n=>(r[n]||[]).join('\n'),R));if(c.sign)B.push(sg());return B}
 B.push({t:'title',text:k.form.t});
 k.form.f.forEach((f,i)=>{const n=lab(f),v=r[n]||[],hd=!k.own&&k.form.hd&&k.form.hd[n];if(hd){flush();if(i)B.push({t:'gap'});B.push({t:'center',text:hd,bold:1,size:28})}if(!Array.isArray(f)){rows.push([th(n),td(v.join('\n')||(i<3||k.own?'':'\n'))]);return}
  flush();let T=v.filter(l=>!/^[\s|:\-–]+$/.test(l)).map(l=>cut(l,f[1].length)).filter(x=>x.join('')!==f[1].join(''));if(!T.length)T=Array.from({length:f[2]},()=>f[1].map(()=>''));
  B.push({t:'p',text:n,bold:1},{t:'table',w:f[1].map((x,j)=>/내용|근거|확인할|할 일|산출/.test(x)?2.4:j?1.3:1.6),rows:[f[1].map(th)].concat(T.map(x=>x.map(td)))})});
 flush();if(c.sign)B.push(sg());return B}
function srcB(s){if(s[4]&&s[4].b)return s[4].b().concat({t:'p',text:'※ 교육용으로 만든 가상 자료입니다. 실제 사업과 실적이 아닙니다.'});const B=[{t:'title',text:s[0]},{t:'center',text:s[3]===1?'출처: 행정안전부 2026년 자원봉사센터 운영지침':s[3]?'출처: '+s[3]:'※ 교육용으로 만든 가상 자료입니다. 실제 사업과 실적이 아닙니다.'}];
 s[1].forEach(b=>{if(b[0]==='h')B.push({t:'p',text:b[1],bold:1});if(b[0]==='p')B.push({t:'p',text:b[1]});if(b[0]==='k')B.push({t:'table',w:[1.2,4.8],rows:b[1].map(r=>[th(r[0]),td(r[1])])});if(b[0]==='t')B.push({t:'table',rows:[b[1].map(th)].concat(b[2].map(r=>r.map(td)))})});return B}
const docx=B=>new Blob([zipStore(Object.entries(docxFiles(blocksDocx(B))))],{type:MIME.docx});
const hwpx=B=>new Blob([zipStore(hwpxEntries(B))],{type:MIME.hwpx});
/* 프로젝트(우수사례·공모전)와 보고서 서식이 같은 화면을 나눠 쓴다 */
const PJ=()=>VIEW==='kit',ki=()=>{const k=PJ()?'kp':'kt',i=S[k]??-1;const ok=x=>!!x.pj===PJ()&&(x.pj||x.no);return KT[i]&&ok(KT[i])?i:KT.findIndex(ok)};
const OW={},OR={};
const orig=k=>{if(!k.map)return null;const i=KT.indexOf(k);if(!OR[i]){OR[i]='w';fetch(k.file.u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>GJOWN.open(new File([b],k.file.n),k.map)).then(o=>{o.off={};OR[i]=o}).catch(()=>{OR[i]='x'}).then(()=>{if((VIEW==='kit')&&ki()===i)RIGHT()})}return typeof OR[i]==='object'?OR[i]:null};
/* 일반 프롬프트: 항목을 고르면 서식이 바로 채워진다 (pick.js) */
const GP=()=>!!window.GJPK&&(PJ()?!!S.gm&&!KT[ki()].wz:VIEW==='docf'&&ki()<2),vv=()=>GP()?(S.kv==='n'?'n':'r'):S.kv??'f';
const kt=window.kt=()=>{const i=ki(),k=KT[i],o=OW[i];if(!o||GP())return k;const F=o.fields.filter(f=>!o.off[f.n]);return Object.assign({},k,{own:o,form:{t:o.title,f:F.map(f=>f.cols?[f.n,f.cols,f.rows.length]:f.n)}})},sk=k=>(k.no||k.pj)&&!k.own?'off':'',blank=k=>formB(k,'',gjSg(sk(k))),fn=s=>s.replace(/[\\/:*?"<>|]/g,'');
const asT=s=>srcB(s).filter(b=>b.t!=='title'&&!/^※ 교육용|^\[별첨서식/.test(b.text||'')).map(b=>b.rows?b.rows.map(r=>r.map(c=>String(c.text||'').replace(/\s*\n\s*/g,' / ').replace(/ {2,}/g,' ').trim()).filter(Boolean).join(' | ')).filter(Boolean).join('\n'):String(b.text||'').trim()).filter(Boolean).join('\n');
function ask(k){if(k.ak&&!k.own)return k.ak(k);const T=k.form.f.filter(Array.isArray);if(!k.pj)return '너는 '+ORG+' '+k.n+' 담당자야. 아래 자료 '+k.src.length+'개를 모두 읽고 "'+k.form.t+'"의 칸을 채워 줘. 파일을 만들지 말고 이 대화창에 글로 써 줘.\n\n[꼭 지킬 것]\n- 서식의 항목 이름과 순서는 바꾸거나 빼거나 더하지 마\n- 문장은 "~함", "~임"으로 짧게 끝내\n- '+k.rule.join('\n- ')+(k.own?'\n- 위 규칙에 나온 항목이 우리 서식에 없으면 그 규칙은 건너뛰어\n- 자료로 알 수 없는 칸은 [확인 필요]로 써':'')+'\n\n[보여 주는 방법]\n- 항목마다 [항목 이름]을 한 줄로 쓰고, 그 아래 줄에 내용을 써\n'+T.map(f=>'- ['+f[0]+']은 한 줄에 한 행씩 '+f[1].join(' | ')+' 순서로 | 로 나눠 써').join('\n')+(T.length?'\n':'')+'- 항목은 이 순서대로: '+k.form.f.map(f=>'['+lab(f)+']').join(' ')+'\n\n'+k.src.map((s,i)=>'[자료 '+(i+1)+'. '+s[0]+' · 교육용 가상 자료]\n'+asT(s)).join('\n\n');return (k.pj?'이 프로젝트의 지침을 지켜서 "'+k.host+'"에 낼 "'+k.form.t+'"를 써 줘. ':'너는 '+ORG+' '+k.n+' 담당자야. ')+'첨부한 파일 '+(k.src.length+(k.own?0:1))+'개를 모두 읽고 "'+k.form.t+'"를 써 줘.\n\n[첨부한 파일]\n'+(k.own?'':'1. 빈 서식 · 항목 이름과 순서를 그대로 따라야 해\n')
 +k.src.map((s,i)=>(i+(k.own?1:2))+'. '+s[0]+' · '+s[2]).join('\n')+'\n\n[꼭 지킬 것]\n- '+(k.own?'우리 센터 서식의 항목은 아래 "보여 주는 방법"에 적은 그대로야. ':'빈 서식에 있는 ')+'항목을 빼거나 새로 만들지 마\n- 문장은 "~함", "~임"으로 짧게 끝내\n- '+k.rule.join('\n- ')+(k.own?'\n- 위 규칙에 나온 항목이 우리 서식에 없으면 그 규칙은 건너뛰어\n- 자료로 알 수 없는 칸은 [확인 필요]로 써':'')
 +'\n\n[보여 주는 방법]\n- 항목마다 [항목 이름]을 한 줄로 쓰고, 그 아래에 내용을 써\n'+T.map(f=>'- ['+f[0]+']은 한 줄에 한 행씩 '+f[1].join(' | ')+' 순서로 | 로 나눠 써').join('\n')
 +'\n- 항목은 이 순서대로: '+k.form.f.map(f=>'['+lab(f)+']').join(' ')+'\n- 파일을 읽지 못했으면 지어내지 말고 못 읽은 파일 이름을 알려 줘\n- 서식을 다 채운 뒤에 "확인할 것"만 따로 모아 줘'}
const guide=k=>'너는 '+ORG+' '+k.n+' 담당자다.\n\n[자료]\n프로젝트에 넣은 빈 서식의 항목 이름과 순서를 그대로 쓴다. 지침이 바뀌면 새로 올린 지침을 따른다. 지난 문서의 숫자를 올해 숫자로 쓰지 않는다.\n\n[규칙]\n- '+k.rule.join('\n- ')+'\n- 문장은 "~함", "~임"으로 짧게 끝낸다\n- 이름·전화번호·주소는 쓰지 않는다\n\n[순서]\n1. 자료끼리 맞지 않는 숫자와 날짜를 먼저 알려 준다\n2. 서식을 모두 채운 글을 보여 준다\n3. 확인할 것을 모아 묻는다\n4. 답을 받으면 워드 파일로 만든다. 결재란과 서명란은 비워 둔다';
const guideP=k=>k.gd?k.gd(k):'너는 '+ORG+'의 '+k.n+' 담당자이고, 공모와 심사 서류를 오래 써 온 전문가다.\n\n[자료를 쓰는 순서]\n1. 실제 서식: 항목 이름과 순서, 분량을 그대로 따른다\n2. 공모 조건과 심사 기준: 항목마다 어느 기준에 답하는지 먼저 정하고 쓴다\n3. 활동 기록: 숫자, 날짜, 들은 말은 여기서만 가져온다\n\n[쓰는 방법]\n- '+k.rule.join('\n- ')+'\n- 첫 문장에는 무엇이 달라졌는지 결과를 먼저 쓴다\n- 까닭 → 한 일 → 결과 → 달라진 점 → 앞으로의 계획이 이어지게 쓴다\n- 활동마다 숫자나 현장의 말을 하나 이상 붙인다\n- 문장은 "~함", "~임"으로 짧게 끝낸다\n- 자료에 없는 숫자, 날짜, 소감은 만들지 않고 [확인 필요]로 둔다\n\n[심사 기준]\n- '+k.crit.map(c=>c[0]+(k.noscore?'':' '+c[1]+'점')+': '+c[2]).join('\n- ')+'\n\n[일하는 순서]\n1. 자료끼리 맞지 않는 숫자와 날짜, 모자란 자료를 먼저 알려 준다\n2. 서식의 모든 칸을 채운 글을 보여 준다\n3. 심사위원이 되어 약한 곳을 짚고 고친 문장을 보여 준다\n4. 확인할 것을 모아 묻는다';
const judge=k=>k.jd?k.jd(k):'너는 "'+k.host+'" 심사위원이야. 방금 쓴 '+k.form.t+'를 아래 기준으로 '+(k.noscore?'살펴봐':'채점해')+' 줘.\n\n[심사 기준]\n'+k.crit.map(c=>'- '+c[0]+(k.noscore?'':' ('+c[1]+'점)')+': '+c[2]).join('\n')+'\n\n[보여 줄 것]\n1. 기준마다 '+(k.noscore?'잘된 점과 모자란 점':'점수와 그렇게 준 까닭')+'을 표로 정리\n2. 가장 약한 곳 3가지와 바로 바꿔 넣을 문장\n3. 자료에 근거가 없는 문장과 숫자 찾기\n4. 고친 내용을 넣은 완성본을 [항목 이름]별로 다시 보여 주기\n\n자료에 없는 숫자나 이야기는 만들지 마.'+(k.noscore?'\n이 기준은 연습용으로 정리한 점검표야. 공고에 심사 기준이 있으면 그 기준을 먼저 따라 줘.':'');
const GM=()=>GP();
window.ktGm=n=>{const i=ki();if(!PJ()&&!n){S.gm=0;return pjGo(i?'dw-result':'dw-plan')}S.gm=n;S.kv='r';if(OR[i]&&OR[i].ed)OR[i].ed={};keep()};
window.ktEd0=()=>{const o=OR[ki()];if(o&&o.ed)o.ed={}};window.ktOwF=id=>{const o=OR[ki()],f=o&&o.fields&&o.fields.find(f=>!f.cols&&(f.cell||f.p).id==id);return f&&f.n};
const pname=k=>ORG+' '+k.n;
const files=k=>[[(k.own?'읽은 항목_':k.pj?'빈 서식(AI에 넣는 파일)_':'빈 서식_')+k.form.t,()=>blank(k)]].concat(k.src.map((s,i)=>[(s[3]===1?'운영지침':s[3]?'공고내용':'가상자료')+(i+1)+'_'+s[0],()=>srcB(s)]));
window.ktK=i=>{S[PJ()?'kp':'kt']=i;S.kv=PJ()?'r':'f';keep()};window.ktV=v=>{S.kv=v;save();RIGHT()};
window.ktGet=(i,h)=>{if(h&&!i&&kt().file&&!kt().own)return ktFile(kt().file);const q=i&&kt().src[i-1];if(h&&q&&q[4]&&q[4].u)return ktFile(q[4]);const f=files(kt())[i],n=DOCN;DOCN=f[0];saveFile(fn(f[0])+(h?'.hwpx':'.docx'),(h?hwpx:docx)(f[1]()),null);DOCN=n};
window.ktOrig=(k,i)=>ktFile(i<0?k.file:k.docs[i]);window.ktFile=async f=>{try{const r=await fetch(f.u);if(!r.ok)throw 0;saveFile(f.n,await r.blob(),null)}catch(e){toast('파일을 받지 못했어요. 잠시 뒤 다시 눌러 주세요')}};window.ktOr=i=>ktOrig(KT[ki()],i);
async function zip(L,n){const z=new JSZip(),o=DOCN;for(const k of L)for(const f of k.file?[k.file].concat(k.docs):[]){try{const r=await fetch(f.u);if(r.ok)z.file((L.length>1?fn(k.n)+'/':'')+'실제 서식과 공고/'+f.n,await r.blob())}catch(e){}}for(const k of L){const d=L.length>1?fn(k.n)+'/':'';files(k).forEach((f,i)=>{DOCN=f[0];if(k.own&&!i)return;z.file(d+'워드/'+fn(f[0])+'.docx',docx(f[1]()));if(!(i?k.src[i-1][4]&&k.src[i-1][4].u:k.file))z.file(d+'한글/'+fn(f[0])+'.hwpx',hwpx(f[1]()))});for(const s of k.src)if(s[4]&&s[4].u){const r=await fetch(s[4].u);if(!r.ok)throw 0;z.file(d+(s[3]===1?'':'한글/')+s[4].n,await r.blob())}z.file(d+'프롬프트.txt','\ufeff'+(k.pj?'[프로젝트 이름]\n'+pname(k)+'\n\n[프로젝트 지침]\n'+guideP(k)+'\n\n\n[첫 대화]\n'+ask(k)+'\n\n\n['+(k.jn||'심사위원 점검')+']\n'+judge(k):ask(k)).replace(/\n/g,'\r\n'))}DOCN=o;dlSave(await z.generateAsync({type:'blob'}),n+'.zip');toast('받았어요 · 압축을 풀고 파일을 AI에 넣으세요')}
window.ktZip=()=>zip([kt()],(PJ()?'프로젝트_':'실습파일_')+fn(kt().n)).catch(()=>toast('파일을 받지 못했어요. 잠시 뒤 다시 눌러 주세요'));
window.ktCp=w=>{const k=kt();copyTxt(w==='n'?pname(k):w==='g'?guideP(k):w==='j'?judge(k):ask(k))};window.ktPjOpen=()=>window.open('https://chatgpt.com/','_blank','noopener');
window.ktAI=a=>{const t=GP()?GJPK.ask(ki()):ask(kt());if(a==='copy')copyTxt(t);else openAI(a,t)};
window.ktIn=v=>{[OW,OR].forEach(M=>{const o=M[ki()];if(o&&o.ed)o.ed={}});(S.kx=S.kx||{})[ki()]=v;S.kv='r';save();RIGHT();ktMsg()};
window.ktMsg=()=>{const e=document.getElementById('ktm'),k=kt(),t=(S.kx||{})[ki()]||'';if(!e)return;const n=Object.keys(parse(k,t)).length,a=k.form.f.length;e.textContent=!t.trim()?'':n?a+'칸 가운데 '+n+'칸을 채웠어요'+(n<a?' · 빠진 칸: '+k.form.f.map(lab).filter(x=>!parse(k,t)[x]).join(', '):''):'항목 이름을 찾지 못했어요. [항목 이름]이 있는 글을 붙여 넣어 주세요'};
const exT=k=>{let x=k.ex;if(k.own){const b=KT[ki()],r=parse(b,x),q=s=>s.replace(/\s/g,'');x=k.form.f.map(f=>{const n=lab(f),m=Object.keys(r).find(l=>q(l)===q(n))||Object.keys(r).find(l=>q(n).includes(q(l))||q(l).includes(q(n)));return '['+n+']\n'+(m?r[m].join('\n'):'[확인 필요]')}).join('\n')}return x};window.ktEx=()=>{const x=exT(kt());document.getElementById('ktx').value=x;ktIn(x)};
/* 서식에 들어갈 글: 일반 프롬프트는 고른 내용, 프로젝트는 완성 예시, 나머지는 적은 글 */
const txt=k=>GP()?GJPK.rec(ki()):k.pj?exT(k):(S.kx||{})[ki()]||'';
window.ktCl=()=>{const e=document.getElementById('ktx');e.value='';ktIn('')};
window.ktGd=()=>copyTxt(guide(kt()));
const ER={lock:'잠긴 파일이라 읽을 수 없어요. 한글에서 배포용·암호를 풀고 다시 저장해 주세요.',type:'한글(.hwpx, .hwp)이나 워드(.docx) 서식을 넣어 주세요.',none:'빈칸을 찾지 못했어요. 항목 이름 옆이나 아래에 빈칸이 있는 서식을 넣어 주세요.'};
const ownBox=k=>{const o=k.own;return '<div class="kto"><b>우리 서식으로 바꾸기</b>'+(o?'<p>「'+esc(o.name)+'」에서 항목 '+o.fields.length+'개를 읽었어요. 필요 없는 항목은 눌러서 빼세요.</p><div class="ktb">'+o.fields.map((f,i)=>'<button type="button" class="'+(o.off[f.n]?'off':'on')+'" aria-pressed="'+!o.off[f.n]+'" onclick="ktOff('+i+')">'+esc(f.n)+(f.cols?' (표)':'')+'</button>').join('')+'</div>'+(o.ext==='hwp'?'<p>옛 한글 파일(.hwp)은 항목만 읽어요. 우리 서식 모양 그대로 받으려면 한글에서 「다른 이름으로 저장 → .hwpx」로 바꿔 넣으세요.</p>':''):'<p>한글이나 워드 서식을 넣으면 항목이 우리 서식대로 바뀌어요. 파일은 이 기기 안에서만 읽어요.</p>')
 +'<div class="ktb"><label class="ktu" tabindex="0">'+(o?'다른 서식 넣기':'우리 서식 넣기')+'<input type="file" accept=".hwpx,.hwp,.docx" onchange="ktOwn(this)"></label>'+(o?'<button type="button" onclick="ktOwnX()">원래 서식으로</button>':'')+'</div></div>'};
window.ktOwn=async el=>{const f=el.files[0],i=ki();el.value='';if(!f)return;try{const o=await GJOWN.open(f);if(!o.fields.length)throw Error('none');o.off={};OW[i]=o;(S.kx=S.kx||{})[i]='';S.kv='f';keep();toast('우리 서식의 항목 '+o.fields.length+'개로 바꿨어요')}catch(e){toast(ER[e.message]||ER.type)}};
window.ktOwnX=()=>{delete OW[ki()];(S.kx=S.kx||{})[ki()]='';S.kv='f';keep()};
window.ktOff=i=>{const o=OW[ki()],n=o.fields[i].n;o.off[n]=!o.off[n];keep()};
const got=k=>vv()==='r'?parse(k,txt(k)):{};
window.ktOwnDl=async()=>{const k=kt(),o=k.own||orig(k);if(!o){toast('서식을 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요');return}try{const b=await GJOWN.fill(o,got(k),cut);saveFile(fn(o.name.replace(/\.\w+$/,''))+(vv()==='r'?'_작성':'')+'.'+o.ext,b,null)}catch(e){toast('파일을 만들지 못했어요. 아래 글을 복사해 서식에 붙여 넣어 주세요')}};
document.addEventListener('input',e=>{const i=e.target.dataset&&e.target.dataset.ow,o=OW[ki()]||OR[ki()];if(i!==undefined&&o&&o.ed)o.ed[i]=e.target.innerText});
const modeH=()=>'<div class="ktgm" role="tablist">'+['프로젝트 지침','일반 프롬프트'].map((t,n)=>'<button type="button" role="tab" aria-selected="'+(!!n===GP())+'" class="'+(!!n===GP()?'on':'')+'" onclick="ktGm('+n+')">'+t+'</button>').join('')+'</div>';
function kitLeft(){if(GP()&&!PJ())return '<div class="gjpick">'+modeH()+GJPK.left(ki())+'</div>';const i=ki(),k=kt(),st=(n,t,h)=>'<div class="kts"><div class="ktsh"><i>'+n+'</i><b>'+t+'</b></div>'+h+'</div>';
 const FI=st(k.pj?1:4,k.wz?'원고 칸과 활동 자료 받기':k.pj?'실제 서식과 자료 받기':'파일로 넣어 보고 싶을 때','<div class="ktf">'+(k.file&&!k.own?k.docs.map((f,j)=>'<div><span><b>공고문 원본</b><small>'+esc(f.n)+'</small></span><button type="button" onclick="ktOr('+j+')">받기</button></div>').join(''):'')+files(k).map((f,j)=>k.own&&!j?'':'<div><span><b>'+(j?esc(k.src[j-1][0]):'빈 서식')+'</b><small>'+(j?esc(k.src[j-1][2])+(k.src[j-1][3]===1?' · 원본 PDF':k.src[j-1][3]?' · 실제 공고 내용':k.src[j-1][4]?' · 진짜 서식에 채운 가상 자료':' · 가상 자료'):k.wz?'센터 웹진의 장 구성대로 만든 원고 칸':k.file?(k.no?'중앙 업무서식 원본 (업무 제'+k.no+'호)':'실제 서식 원본')+' · 워드는 AI에 넣는 파일':esc(k.form.t))+'</small></span><button type="button" onclick="ktV('+(j?j-1:"'f'")+')">보기</button><button type="button" onclick="ktGet('+j+')">워드</button>'+'<button type="button" onclick="ktGet('+j+',1)">'+(j&&k.src[j-1][3]===1?'PDF':'한글')+'</button></div>').join('')+'</div><button type="button" class="ktp" onclick="ktZip()">'+(k.src.length+(k.own?0:1))+'개 한 번에 받기 (한글·워드'+(k.pj?'·원본':'')+')</button>'+ownBox(k));
 return '<div class="gjpick"><div class="gl">'+(PJ()&&!k.wz?'어느 공모에 낼까요?':'어떤 서류를 만들까요?')+'</div><div class="gjg ktg">'+KT.map((x,j)=>[x,j]).sort((a,b)=>(b[0].n==='우수사례 공모전')-(a[0].n==='우수사례 공모전')).map(([x,j])=>!!x.pj!==PJ()||!x.pj&&!x.no||x.pj&&!!x.wz!==!!k.wz?'':'<button type="button" class="gja'+(j===i?' on':'')+'" aria-pressed="'+(j===i)+'" onclick="ktK('+j+')"><b>'+(x.pj&&!x.wz?x.form.t:x.n)+'</b><span>'+(x.pj&&!x.wz?x.by:x.d)+'</span></button>').join('')+'</div></div>'
 +(k.pj&&!k.wz?modeH():'')+(GP()?GJPK.left(i):'')+(GP()?'':(k.by&&!k.own&&(!k.pj||k.wz)?'<p class="ktby">'+esc(k.by)+'</p>':'')+(k.pj?FI:'')
 +(k.pj?st(2,'ChatGPT 프로젝트 만들기','<ol><li>ChatGPT 왼쪽 메뉴에서 <b>프로젝트 → 새 프로젝트</b> <button type="button" onclick="ktPjOpen()">ChatGPT 열기</button></li><li>이름 붙여 넣고 만들기 <button type="button" onclick="ktCp(\'n\')">이름 복사</button></li><li>프로젝트 설정 → 지침에 붙여 넣기 <button type="button" onclick="ktCp(\'g\')">지침 복사</button></li><li>1번에서 받은 <b>워드 파일을 모두</b> 프로젝트에 넣기</li></ol>')
 +st(3,'첫 대화 보내기','<div class="ktb"><button type="button" onclick="ktCp(\'a\')">첫 대화 복사</button><button type="button" onclick="ktCp(\'j\')">'+(k.jn||'심사위원 점검')+' 복사</button></div><p>프로젝트 안 새 대화에 <b>첫 대화</b>를 붙여 넣으세요. 글이 나오면 '+(k.jn?'<b>'+k.jn+'</b>를 붙여 넣으면 표지부터 한 장씩 나와요.':'<b>심사위원 점검</b>을 붙여 넣어 약한 곳을 고칩니다.')+'</p>'):st(1,'AI에 물어보기 (가상 자료가 들어 있어요)','<div class="ktb">'+ai5(a=>"ktAI('"+a+"')",'열기','')+'<button type="button" onclick="ktAI(\'copy\')">프롬프트 복사</button><button type="button" onclick="ktV(\'p\')">프롬프트 보기</button></div><p><b>AI 단추</b>를 누르면 프롬프트가 넘어가거나 복사돼요. 새 대화에 <b>붙여넣기(Ctrl+V)</b> 해서 보내세요. 자료가 이미 들어 있어 파일을 넣지 않아도 돼요.'+(k.own?' 우리 서식의 항목은 프롬프트에 이미 들어 있어요.':'')+'</p>'))
 +(k.pj?'':st(2,'AI가 써 준 글을 붙여 넣으면 서식이 채워져요','<textarea id="ktx" aria-label="AI가 써 준 글" placeholder="AI가 써 준 글을 모두 복사해 여기에 붙여 넣으세요" oninput="ktIn(this.value)">'+esc((S.kx||{})[i]||'')+'</textarea><div class="ktb"><button type="button" onclick="ktEx()">완성 예시 넣어 보기</button>'+(k.exf&&!k.own?'<button type="button" onclick="ktFile(kt().exf)">완성 예시 받기 (진짜 한글 서식)</button>':'')+'<button type="button" onclick="ktCl()">지우기</button></div><p id="ktm" role="status"></p>'))
 +st(k.pj?4:3,'이것만은 확인하기','<ul>'+k.ok.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>')+(k.pj?'':FI)
 +(k.pj?'':'<details class="kts"><summary>자주 쓰는 서류라면 ChatGPT 프로젝트로 만들어 두기</summary><ol><li>ChatGPT 왼쪽 메뉴에서 프로젝트 → 새 프로젝트</li><li>이름은 「'+k.n+'」</li><li>프로젝트 설정 → 지침에 붙여 넣기 <button type="button" onclick="ktGd()">지침 복사</button></li><li>빈 서식과 자료를 파일로 추가하고 새 대화 시작</li></ol></details><details class="kts"><summary>지침과 서식은 어디서 찾나요?</summary><ol>'+[['행정안전부 「2026 자원봉사센터 운영지침」','https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000059&nttId=122864'],['한국중앙자원봉사센터 「운영지침 업무서식」 60종','https://www.v1365.or.kr/board/policy-data/read/6430'],['한국중앙자원봉사센터 「1365 관리자 실무 가이드와 업무 서식」','https://www.v1365.or.kr/board/policy-data/read/6443'],['부산광역시자원봉사센터 자료실','https://www.busan1365.kr/bbs/board.php?bo_table=archive&wr_id=116'],['금정구자원봉사센터 자료실','https://www.gj1365.or.kr/bbs/board.php?bo_table=library']].map(x=>'<li><a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+x[0]+'</a></li>').join('')+'</ol></details>'))}
function kitRight(){const k=kt(),v=vv(),c=gjSg(sk(k));const tab=(x,t)=>'<button type="button" role="tab" aria-selected="'+(v===x)+'" class="'+(v===x?'on':'')+'" onclick="ktV('+(typeof x==='number'?x:"'"+x+"'")+')">'+esc(t)+'</button>';
  const top=GP()?'<div class="ktt" role="tablist">'+tab('r','채워진 서식')+tab('n','프롬프트')+'</div>':'<div class="ktt" role="tablist">'+(k.pj?tab('r',k.wz?'완성 예시':'채워진 예시'):'')+tab('f',k.own?'우리 서식':k.wz?'원고 칸':k.pj?'실제 서식':'빈 서식')+k.src.map((s,i)=>tab(i,s[0])).join('')+(k.pj?tab('g','프로젝트 지침')+tab('p','첫 대화')+tab('j',k.jn||'심사위원 점검'):tab('p','프롬프트')+tab('r','채운 서식'))+'</div>';
 if(k.pj&&(v==='g'||v==='j')){DOCB=[];return top+outBox(v==='g'?'프로젝트 지침 칸에 붙여 넣기':'글이 나온 뒤 같은 대화에 붙여 넣기',v==='g'?guideP(k):judge(k))}
 if(v==='n'){DOCB=[];return top+outBox(k.form.t+' 프롬프트',GJPK.ask(ki()))}
 if(v==='p'){DOCB=[];return top+outBox(k.pj?'프로젝트 안 새 대화에 붙여 넣기':k.n+' 프롬프트',ask(k))}
 const s=GP()?0:k.src[v],x=txt(k);
 const ow=k.own||orig(k);
 if(ow&&!s){DOCN=k.form.t;const o=ow;DOCB=formB(k,v==='r'?x:'',{n:0,sign:false});
  return top+'<div class="bar gjbar"><span class="t">'+esc(o.name)+'</span>'+(o.ext==='hwp'?dlBtns():'<button type="button" class="btn app-result-edit" onclick="gjEdit()">수정</button><button type="button" class="btn p" onclick="ktOwnDl()">'+(k.own?'우리':'실제')+' 서식 그대로 받기 ('+(o.ext==='docx'?'워드':'한글')+')</button>')+'</div><p class="gjnote">'+(v==='r'&&x?'초록 칸이 채운 곳이에요. 눌러서 고칠 수 있어요.':'초록 칸이 AI가 채울 빈칸이에요.')+'</p><div class="out docv" style="white-space:normal"><div class="dpaper">'+(o.ext==='hwp'?blocksHTML(DOCB,true):GJOWN.html(o,got(k),cut))+'</div></div>'}
 DOCB=s?srcB(s):formB(k,v==='r'?x:'',c);DOCN=s?(s[3]===1?'':s[3]?'공고내용_':'가상자료_')+s[0]:(v==='r'&&x?'':'빈 서식_')+k.form.t;
 return top+'<div class="bar gjbar"><span class="t">'+esc(s?s[0]:k.form.t)+'</span>'+(s&&s[4]?'<button type="button" class="btn p" onclick="ktGet('+(v+1)+',1)">'+(s[3]===1?'원본 PDF 받기':'진짜 서식 받기 (한글)')+'</button><button type="button" class="btn" onclick="ktGet('+(v+1)+')">워드</button>':dlBtns())+'</div>'+(s?'':gjSgH(sk(k)))+(k.pj&&!s?'<p class="gjnote">'+(OR[ki()]==='w'?'실제 서식을 불러오는 중이에요.':k.wz?'센터 웹진의 장 구성 그대로예요. 표지 1장, 활동 11장, 일정 1장, 연락처 1장으로 모두 14장입니다.':'실제 서식 모양 그대로예요. '+(v==='r'?'채워진 내용은 연습용 예시예요.':''))+'</p>':'')+(v==='r'&&!x?'<p class="gjnote">왼쪽 '+(k.pj?4:2)+'번에 AI가 써 준 글을 붙여 넣으면 이 서식에 채워져요.</p>':'')+'<div class="out docv" style="white-space:normal"><div class="dpaper">'+blocksHTML(DOCB,true)+'</div></div>'}
const kv=t=>()=>{S[PJ()?'kp':'kt']=ki();if(typeof S.kv==='number'&&!kt().src[S.kv]||!PJ()&&'gjn'.includes(S.kv||'f'))S.kv='f';if(GP())S.kv=vv();else if(S.kv==='n')S.kv=PJ()?'r':'f';setTimeout(()=>window.ktMsg(),0);return view(t,kitLeft(),kitRight)};
VIEWS.kit=()=>kv((KT[S.kp]||{}).n==='웹진 만들기'?'웹진 실습':GM(kt())?'우수사례·공모':'우수사례 프로젝트')();VIEWS.docf=()=>kv(GP()?KT[ki()].n:'보고서 서식')();
{const vr=v2reset;v2reset=function(){if(VIEW==='kit'||VIEW==='docf')Object.keys(OW).forEach(k=>delete OW[k]);return vr.apply(this,arguments)}}
RSTV.kit=1;RSTKEYS.kit=['kp','kv','kx','gpk'];RSTV.docf=1;RSTKEYS.docf=['kt','kv','kx','gpk'];

/* 예전 프로젝트·도구 주소로 와도 새 화면으로 */
/* 프로젝트는 지침·첨부자료·첫 대화·원본 서식이 있는 화면으로 연다 */
window.pjGo=k=>{save();location.href='proj/?v=42#'+k};
const goO=go,OLD=[["S.kt=0",'docf'],["S.kt=1",'docf'],["S.kt=2",'docf'],['','notice'],['','gong'],["",'wk']];
go=function(v){if(v==='project'){const d=S.doc||0;if(d<2||d===3)return pjGo(['dw-plan','dw-result','','pr'][d]);const o=OLD[d]||OLD[0];if(o[1]==='docf')S.kt=d;if(o[1]==='wk'){S.dk=1;save();return goO('diary')}save();v=o[1]}return goO(v)};

/* ================= 첫 화면: 모양은 그대로, 줄 순서만 정리 ================= */
const df=(t,i)=>[t,'S.kt='+i+";S.kv='f';save();go('docf')",''],pj=(n,k)=>[n,"pjGo('"+k+"')",'프로젝트'];
HL.splice(0,HL.length,pj('사업계획서','dw-plan'),pj('결과보고서','dw-result'),pj('카드뉴스','dw-card'),pj('활동 후기·홍보 글','dw-blog'),pj('포스터·전단지','dw-flyer'),pj('이미지·홍보물','dw-all'),df('사업계획서 서식',0),df('결과보고서 서식',1),df('연간 계획서 서식',14),df('교육계획서 서식',6),df('상담 보고서 서식',12),['활동 계획서 서식',"S.dk=0;save();go('diary')",''],['자원봉사실적 리스트',"S.dk=1;save();go('diary')",''],['지출결의서 서식',"t16Go('지출결의서')",''],['운영지침 서식 60종',"t16Go(12)",''],['담당 업무별 서식',"go('duty')",''],
 ['공문',"go('gong')",''],['업무별 서식 16가지',"go('tools')",''],
 ['홍보물·카드뉴스·영상',"go('notice')",''],['활동 후기·움짤·영상',"go('review')",''],['블로그·인스타·홈페이지 글',"S.pr=1;save();go('promo')",''],['사진·카드뉴스 생성기',"go('photo')",''],['맞춤형 프롬프트 생성',"go('gen')",'']);

const css=document.createElement('style');css.textContent=`

.ktby{margin:0 0 6px;font-size:14.5px;color:#5b5558}.kts li button{margin-left:6px;min-height:30px!important;padding:2px 10px!important}.kto{margin-top:12px;padding:12px;border:1.5px dashed #7FC29B;border-radius:10px;background:#F8FCF9}.kto b{font-size:16px;color:#1D5636}.kto .ktb button.on{background:#EAF6EF}.kto .ktb button.off{color:#7a7478;border-color:#d5d5d5;text-decoration:line-through}.ktu{display:inline-flex;align-items:center;cursor:pointer;background:#237A4B;color:#fff;border-radius:8px;min-height:40px;padding:4px 16px;font-size:15.5px;font-weight:800;position:relative}.ktu input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}.ktu:focus-within{outline:3px solid #f0a868}
.owt td{word-break:keep-all;overflow-wrap:anywhere}.owv{background:#EAF6EF}.ow{display:block;min-height:1.5em;min-width:2em;outline-offset:2px}p .ow{display:inline-block;background:#EAF6EF;min-width:8em}
.gjs .lb{width:74px;border:1px solid #d5dbe0;border-radius:7px;padding:5px 7px;font:inherit;font-size:14px;text-align:center;background:#fff;color:#302A2C}.gjs .sp{width:1px;height:20px;background:#cfe3d6;margin:0 4px}
.gjnote{font-size:14.5px;color:#5b5558;margin:10px 14px}.gmp{white-space:pre-wrap;margin:.35em 0;line-height:1.75}
#app .dpaper .d-center{text-align:center;margin:.6em 0;white-space:pre-wrap}#app .dpaper .d-center.b,#app .dpaper .d-p.b{font-weight:800}#app .dpaper .d-p.b{margin-top:.9em}.dpaper .d-gap{height:1em}
.kts{border:1px solid #cfe3d6;border-radius:12px;background:#fff;padding:12px 14px;margin-top:10px;font-size:15.5px;color:#302A2C}.ktsh{display:flex;align-items:center;gap:9px;margin-bottom:8px}.ktsh i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;background:#237A4B;color:#fff;display:grid;place-items:center;font-size:15px;font-weight:800}.ktsh b{font-size:17px}
.kts p{margin:8px 0 0;font-size:15px;line-height:1.5}.kts p:empty{display:none}.kts ul,.kts ol{margin:0;padding-left:20px;line-height:1.7}.kts summary{font-weight:800;cursor:pointer}.kts details ol,.kts ol{margin-top:8px}
.kts button{border:1px solid #7FC29B;background:#fff;color:#1D663E;border-radius:8px;min-height:36px;padding:4px 12px;font-size:15px;font-weight:700}.kts .ktp{background:#237A4B;color:#fff;border-color:#237A4B;margin-top:10px;min-height:44px;padding:4px 20px;font-size:16px}
.ktf>div{display:flex;align-items:center;gap:6px;padding:7px 0;border-top:1px solid #e8efe9}.ktf>div:first-child{border-top:0}.ktf span{flex:1;min-width:0;display:grid}.ktf small{font-size:14px;color:#5b5558}.ktb{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
#ktx{width:100%;box-sizing:border-box;min-height:110px;border:1px solid #c9d6cd;border-radius:9px;padding:10px;font:inherit;font-size:15.5px;resize:vertical;background:#fff;color:#302A2C}
.ktgm{display:flex;gap:6px;margin:4px 0 8px}#app .ktgm button{white-space:nowrap;border:1px solid #cfe3d6;background:#fff;color:#302A2C;border-radius:8px;min-height:38px;padding:5px 14px;font:inherit;font-size:15.5px;font-weight:700}#app .ktgm button.on{background:#237A4B;border-color:#237A4B;color:#fff}.ktt{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px;border-bottom:1px solid #e0ece4}.ktt button{border:1px solid #cfe3d6;background:#fff;border-radius:8px;padding:6px 11px;font-size:14.5px;font-weight:700;color:#302A2C}.ktt button.on{background:#237A4B;border-color:#237A4B;color:#fff}
@media(max-width:900px){.ktf>div{flex-wrap:wrap}.ktf span{flex-basis:100%}.gjs .lb{width:64px}}`;
document.head.appendChild(css);
if(/^#(gong|kit|docf|tools)$/.test(location.hash))VIEW=location.hash.slice(1);render();
})();
