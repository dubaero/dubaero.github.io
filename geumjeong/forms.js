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
const gm=()=>{const s=S.gm=S.gm||{k:0,to:0,w:0,z:{},x:{}};return s},gz=()=>{const s=gm();return s.z[s.k]=s.z[s.k]||{o:[0],a:G[s.k].at.slice()}};
const keep=()=>{save();window.gjKeep()};
window.gmK=i=>{gm().k=i;keep()};window.gmTo=i=>{gm().to=i;gm().x['받는 곳']='';keep()};window.gmW=i=>{gm().w=i;keep()};
window.gmC=(k,i)=>{const z=gz(),a=z[k];z[k]=a.includes(i)?a.filter(x=>x!==i):a.concat(i).sort((x,y)=>x-y);keep()};
window.gmX=el=>{gm().x[el.dataset.gx]=el.value;save();RIGHT()};
window.gmFill=()=>{const s=gm(),g=G[s.k];g.f.concat(g.end||[],'담당자').forEach(f=>s.x[f]=EX[f]);keep();toast('가상 예시를 넣었어요 · 그대로 고쳐 쓰세요')};
function gongLeft(){const s=gm(),g=G[s.k],z=gz();
 const inp=(k,ph)=>'<input id="gm_'+k.replace(/\W/g,'')+k.length+'" data-gx="'+esc(k)+'" value="'+esc(s.x[k]||'')+'" placeholder="'+esc(ph||'예: '+(EX[k]||''))+'" oninput="gmX(this)">';
 const row=(l,h)=>'<div class="gjr"><label>'+esc(l)+'</label><div>'+h+'</div></div>',set=(L,f,cur)=>'<div class="gjc">'+L.map((o,i)=>on(Array.isArray(cur)?cur.includes(i):cur===i,f.replace('#',i),o)).join('')+'</div>';
 return '<div class="gjpick"><div class="gl">공문 종류</div><div class="gjg kind gmk">'+G.map((x,i)=>'<button type="button" class="gja'+(i===s.k?' on':'')+'" aria-pressed="'+(i===s.k)+'" onclick="gmK('+i+')"><b>'+x.n+'</b><span>'+x.d+'</span></button>').join('')+'</div></div>'
 +'<div class="gjf"><div class="gjfh"><b>고르면 옆 공문에 들어가요</b><button type="button" class="mfx-demo" onclick="gmFill()">가상 예시 넣기</button></div>'
 +row('받는 곳',set(TO,'gmTo(#)',s.x['받는 곳']?-1:s.to)+inp('받는 곳','받는 곳 직접 쓰기'))
 +g.f.map(f=>row(f,inp(f))).join('')
 +row(s.k===9?'함께 전할 말':'부탁할 내용',set(g.o,"gmC('o',#)",z.o)+inp('부탁 더하기','직접 쓰기'))
 +(g.end?row(g.end,inp(g.end))+row('회신 방법',set(HOW,'gmW(#)',s.w)):'')
 +row('붙임',set(AT,"gmC('a',#)",z.a)+inp('붙임 더하기','직접 쓰기'))+row('담당자',inp('담당자'))+'</div>'
 +window.gjCards()}
function gongBlocks(){const s=gm(),g=G[s.k],z=gz(),x=s.x,a=P(),c=gjSg('gong'),v=k=>(x[k]||'').trim(),B=[],L='가나다라마바사아자차'.split('');
 const to=v('받는 곳')||TO[s.to],who=z.o.map(i=>g.o[i]).filter(Boolean).concat(v('부탁 더하기')||[]),at=z.a.map(i=>AT[i]).filter(Boolean).concat(v('붙임 더하기')||[]);
 const it=g.f.map(f=>[f,v(f)||'[입력]']);if(who.length)it.push([s.k===9?'함께 전할 말':'부탁드릴 내용',who.join(', ')]);if(g.end)it.push([g.end,(v(g.end)||'[입력]')+' ('+HOW[s.w]+')']);it.push(['문의',ORG+' '+(v('담당자')||'[담당자]')+' ('+TEL+')']);
 if(c.n)B.push({t:'approval',labels:c.labels});
 B.push({t:'center',text:ORG,bold:1,size:32},{t:'p',text:'수신   '+to},{t:'p',text:'(경유)'},{t:'p',text:'제목   '+g.ti(a),bold:1},{t:'line'});
 B.push({t:'p',text:'1. '+(s.k===9?'귀 기관의 따뜻한 나눔에 감사드립니다.':'지역사회 자원봉사 활성화를 위한 귀 기관의 관심과 협조에 감사드립니다.')},{t:'p',text:'2. '+g.b(a)});
 it.forEach((i,n)=>B.push({t:'p',text:'    '+L[n]+'. '+i[0]+': '+i[1]}));
 B.push({t:'gap'},{t:'p',text:at.length?'붙임   '+at.map((n,i)=>(at.length>1?(i?'         ':'')+(i+1)+'. ':'')+n+' 1부.').join('\n')+'  끝.':'끝.'},{t:'gap'},{t:'center',text:ORG+'장   (직인)',bold:1,size:30},{t:'line'},
 {t:'p',text:'시행   [문서번호] ([시행일])          접수   [접수번호] ([접수일])'},{t:'p',text:'누리집 gj1365.or.kr   /   전화 '+TEL+'   /   공개'});
 if(c.sign)B.push(sg(v('담당자')));return B}
const sg=n=>window.gjSgB(n);
/* 글 줄도 화면에서 바로 고치기 */
const paper=B=>B.map((b,i)=>b.t==='p'?'<p class="d-p gmp'+(b.bold?' b':'')+'" contenteditable="plaintext-only" data-gjp="'+i+'"'+(i?'':' data-app-row')+'>'+esc(b.text)+'</p>':blocksHTML([b])).join('');
document.addEventListener('input',e=>{const i=e.target.dataset&&e.target.dataset.gjp;if(i!==undefined&&DOCB[+i]){DOCB[+i].text=e.target.innerText;appShowRestore('document')}});
window.gmAI=()=>openAI('gpt','너는 '+ORG+' 공문 담당자야. 아래 공문 초안을 받는 기관이 한 번에 이해하도록 다듬어 줘. 형식과 순서, 날짜·숫자·연락처는 그대로 두고, 없는 내용은 만들지 마. [입력]으로 된 칸은 그대로 남겨 줘.\n\n'+DOCB.filter(b=>b.text).map(b=>b.text).join('\n'));
VIEWS.gong=()=>{gm();return view('공문',gongLeft(),()=>{DOCB=gongBlocks();DOCN='공문_'+G[gm().k].n+'_'+P();
 return '<div class="bar gjbar"><span class="t">'+G[gm().k].n+' 공문</span>'+dlBtns().replace('onclick="document.querySelector(\'#R [data-app-row]\')?.focus()"','onclick="document.querySelector(\'#R .gmp.b\').focus()"')+'</div>'+gjSgH('gong','<button type="button" onclick="gmAI()">챗GPT로 다듬기</button>')
 +'<div class="out docv" style="white-space:normal"><div class="dpaper">'+paper(DOCB)+'</div><p class="gjnote">널리 쓰는 공문 형식이에요. 센터 공문 서식이 있으면 그 서식을 먼저 쓰세요.</p></div>'})};
RSTV.gong=1;RSTKEYS.gong=['gm','b','p','pname','name'];

/* ================= 프로젝트 ================= */
const lab=f=>Array.isArray(f)?f[0]:f,th=t=>({text:t,label:1}),td=t=>({text:t||''});
/* 붙여 넣은 글 → {항목: 줄들} */
function parse(k,t){const F=k.form.f,key=s=>s.replace(/[\s*#\[\]:【】]/g,''),m={};F.forEach(f=>m[key(lab(f))]=lab(f));let cur=null;const r={};
 String(t||'').split(/\r?\n/).forEach(l=>{const raw=l.trim();if(!raw||/^```/.test(raw))return;const h=m[key(raw).replace(/^\d+[.)]/,'')];if(h&&!raw.includes('|')&&!raw.includes('\t')&&!r[h]){cur=h;r[h]=[];return}
  const io=raw.replace(/\*\*/g,'').match(/^\[?([^\]:]{2,12})\]?\s*[:：]\s+(.+)$/),h2=io&&m[key(io[1])];if(h2&&!r[h2]){r[h2]=[io[2]];cur=h2;return}
  if(cur)r[cur].push(raw.replace(/\*\*/g,''))});return r}
const cut=(l,n)=>{let c=(l.includes('|')?l.replace(/^\|/,'').replace(/\|\s*$/,'').split('|'):l.split('\t')).map(x=>x.trim());while(c.length<n)c.push('');if(c.length>n)c=c.slice(0,n-1).concat(c.slice(n-1).join(' '));return c};
function formB(k,txt,c){const r=txt?parse(k,txt):{},B=[];let rows=[];const flush=()=>{if(rows.length)B.push({t:'table',w:[1.2,4.8],rows});rows=[]};
 if(c.n)B.push({t:'approval',labels:c.labels});B.push({t:'title',text:k.form.t});
 k.form.f.forEach((f,i)=>{const n=lab(f),v=r[n]||[];if(!Array.isArray(f)){rows.push([th(n),td(v.join('\n')||(i<3||k.own?'':'\n'))]);return}
  flush();let T=v.filter(l=>!/^[\s|:\-–]+$/.test(l)).map(l=>cut(l,f[1].length)).filter(x=>x.join('')!==f[1].join(''));if(!T.length)T=Array.from({length:f[2]},()=>f[1].map(()=>''));
  B.push({t:'p',text:n,bold:1},{t:'table',w:f[1].map((x,j)=>/내용|근거|확인할|할 일|산출/.test(x)?2.4:j?1.3:1.6),rows:[f[1].map(th)].concat(T.map(x=>x.map(td)))})});
 flush();if(c.sign)B.push(sg());return B}
function srcB(s){const B=[{t:'title',text:s[0]},{t:'center',text:'※ 교육용으로 만든 가상 자료입니다. 실제 사업과 실적이 아닙니다.'}];
 s[1].forEach(b=>{if(b[0]==='h')B.push({t:'p',text:b[1],bold:1});if(b[0]==='p')B.push({t:'p',text:b[1]});if(b[0]==='k')B.push({t:'table',w:[1.2,4.8],rows:b[1].map(r=>[th(r[0]),td(r[1])])});if(b[0]==='t')B.push({t:'table',rows:[b[1].map(th)].concat(b[2].map(r=>r.map(td)))})});return B}
const docx=B=>new Blob([zipStore(Object.entries(docxFiles(blocksDocx(B))))],{type:MIME.docx});
const hwpx=B=>new Blob([zipStore(hwpxEntries(B))],{type:MIME.hwpx});
const OW={};
const kt=()=>{const i=S.kt??0,k=KT[i]||KT[0],o=OW[i];if(!o)return k;const F=o.fields.filter(f=>!o.off[f.n]);return Object.assign({},k,{own:o,form:{t:o.title,f:F.map(f=>f.cols?[f.n,f.cols,f.rows.length]:f.n)}})},blank=k=>formB(k,'',gjSg('')),fn=s=>s.replace(/[\\/:*?"<>|]/g,'');
function ask(k){const T=k.form.f.filter(Array.isArray);return '너는 '+ORG+' '+k.n+' 담당자야. 첨부한 파일 '+(k.src.length+(k.own?0:1))+'개를 모두 읽고 "'+k.form.t+'"를 써 줘.\n\n[첨부한 파일]\n'+(k.own?'':'1. 빈 서식 · 항목 이름과 순서를 그대로 따라야 해\n')
 +k.src.map((s,i)=>(i+(k.own?1:2))+'. '+s[0]+' · '+s[2]).join('\n')+'\n\n[꼭 지킬 것]\n- '+(k.own?'우리 센터 서식의 항목은 아래 "보여 주는 방법"에 적은 그대로야. ':'빈 서식에 있는 ')+'항목을 빼거나 새로 만들지 마\n- 문장은 "~함", "~임"으로 짧게 끝내\n- '+k.rule.join('\n- ')+(k.own?'\n- 위 규칙에 나온 항목이 우리 서식에 없으면 그 규칙은 건너뛰어\n- 자료로 알 수 없는 칸은 [확인 필요]로 써':'')
 +'\n\n[보여 주는 방법]\n- 항목마다 [항목 이름]을 한 줄로 쓰고, 그 아래에 내용을 써\n'+T.map(f=>'- ['+f[0]+']은 한 줄에 한 행씩 '+f[1].join(' | ')+' 순서로 | 로 나눠 써').join('\n')
 +'\n- 항목은 이 순서대로: '+k.form.f.map(f=>'['+lab(f)+']').join(' ')+'\n- 파일을 읽지 못했으면 지어내지 말고 못 읽은 파일 이름을 알려 줘\n- 서식을 다 채운 뒤에 "확인할 것"만 따로 모아 줘'}
const guide=k=>'너는 '+ORG+' '+k.n+' 담당자다.\n\n[자료]\n프로젝트에 넣은 빈 서식의 항목 이름과 순서를 그대로 쓴다. 지침이 바뀌면 새로 올린 지침을 따른다. 지난 문서의 숫자를 올해 숫자로 쓰지 않는다.\n\n[규칙]\n- '+k.rule.join('\n- ')+'\n- 문장은 "~함", "~임"으로 짧게 끝낸다\n- 이름·전화번호·주소는 쓰지 않는다\n\n[순서]\n1. 자료끼리 맞지 않는 숫자와 날짜를 먼저 알려 준다\n2. 서식을 모두 채운 글을 보여 준다\n3. 확인할 것을 모아 묻는다\n4. 답을 받으면 워드 파일로 만든다. 결재란과 서명란은 비워 둔다';
const files=k=>[[(k.own?'읽은 항목_':'빈 서식_')+k.form.t,()=>blank(k)]].concat(k.src.map((s,i)=>['가상자료'+(i+1)+'_'+s[0],()=>srcB(s)]));
window.ktK=i=>{S.kt=i;S.kv='f';keep()};window.ktV=v=>{S.kv=v;save();RIGHT()};
window.ktGet=(i,h)=>{const f=files(kt())[i],n=DOCN;DOCN=f[0];saveFile(fn(f[0])+(h?'.hwpx':'.docx'),(h?hwpx:docx)(f[1]()),null);DOCN=n};
async function zip(L,n){const z=new JSZip(),o=DOCN;L.forEach(k=>{const d=L.length>1?fn(k.n)+'/':'';files(k).forEach((f,i)=>{DOCN=f[0];if(k.own&&!i)return;z.file(d+'워드/'+fn(f[0])+'.docx',docx(f[1]()));z.file(d+'한글/'+fn(f[0])+'.hwpx',hwpx(f[1]()))});z.file(d+'프롬프트.txt','\ufeff'+ask(k).replace(/\n/g,'\r\n'))});DOCN=o;dlSave(await z.generateAsync({type:'blob'}),n+'.zip');toast('받았어요 · 압축을 풀고 파일을 AI에 넣으세요')}
window.ktZip=all=>zip(all?KT:[kt()],all?'프로젝트_실습파일_'+KT.length+'가지':'실습파일_'+fn(kt().n));
window.ktAI=a=>{const t=ask(kt());if(a==='copy')copyTxt(t);else openAI(a,t)};
window.ktIn=v=>{const o=OW[S.kt??0];if(o)o.ed={};(S.kx=S.kx||{})[S.kt??0]=v;S.kv='r';save();RIGHT();ktMsg()};
window.ktMsg=()=>{const e=document.getElementById('ktm'),k=kt(),t=(S.kx||{})[S.kt??0]||'';if(!e)return;const n=Object.keys(parse(k,t)).length,a=k.form.f.length;e.textContent=!t.trim()?'':n?a+'칸 가운데 '+n+'칸을 채웠어요'+(n<a?' · 빠진 칸: '+k.form.f.map(lab).filter(x=>!parse(k,t)[x]).join(', '):''):'항목 이름을 찾지 못했어요. [항목 이름]이 있는 글을 붙여 넣어 주세요'};
window.ktEx=()=>{const e=document.getElementById('ktx');const k=kt();let x=k.ex;if(k.own){const b=KT[S.kt??0],r=parse(b,x),q=s=>s.replace(/\s/g,'');x=k.form.f.map(f=>{const n=lab(f),m=Object.keys(r).find(l=>q(l)===q(n))||Object.keys(r).find(l=>q(n).includes(q(l))||q(l).includes(q(n)));return '['+n+']\n'+(m?r[m].join('\n'):'[확인 필요]')}).join('\n')}e.value=x;ktIn(x)};
window.ktCl=()=>{const e=document.getElementById('ktx');e.value='';ktIn('')};
window.ktGd=()=>copyTxt(guide(kt()));
const ER={lock:'잠긴 파일이라 읽을 수 없어요. 한글에서 배포용·암호를 풀고 다시 저장해 주세요.',type:'한글(.hwpx, .hwp)이나 워드(.docx) 서식을 넣어 주세요.',none:'빈칸을 찾지 못했어요. 항목 이름 옆이나 아래에 빈칸이 있는 서식을 넣어 주세요.'};
const ownBox=k=>{const o=k.own;return '<div class="kto"><b>우리 서식으로 바꾸기</b>'+(o?'<p>「'+esc(o.name)+'」에서 항목 '+o.fields.length+'개를 읽었어요. 필요 없는 항목은 눌러서 빼세요.</p><div class="ktb">'+o.fields.map((f,i)=>'<button type="button" class="'+(o.off[f.n]?'off':'on')+'" aria-pressed="'+!o.off[f.n]+'" onclick="ktOff('+i+')">'+esc(f.n)+(f.cols?' (표)':'')+'</button>').join('')+'</div>'+(o.ext==='hwp'?'<p>옛 한글 파일(.hwp)은 항목만 읽어요. 우리 서식 모양 그대로 받으려면 한글에서 「다른 이름으로 저장 → .hwpx」로 바꿔 넣으세요.</p>':''):'<p>한글이나 워드 서식을 넣으면 항목이 우리 서식대로 바뀌어요. 파일은 이 기기 안에서만 읽어요.</p>')
 +'<div class="ktb"><label class="ktu" tabindex="0">'+(o?'다른 서식 넣기':'우리 서식 넣기')+'<input type="file" accept=".hwpx,.hwp,.docx" onchange="ktOwn(this)"></label>'+(o?'<button type="button" onclick="ktOwnX()">원래 서식으로</button>':'')+'</div></div>'};
window.ktOwn=async el=>{const f=el.files[0],i=S.kt??0;el.value='';if(!f)return;try{const o=await GJOWN.open(f);if(!o.fields.length)throw Error('none');o.off={};OW[i]=o;(S.kx=S.kx||{})[i]='';S.kv='f';keep();toast('우리 서식의 항목 '+o.fields.length+'개로 바꿨어요')}catch(e){toast(ER[e.message]||ER.type)}};
window.ktOwnX=()=>{delete OW[S.kt??0];(S.kx=S.kx||{})[S.kt??0]='';S.kv='f';keep()};
window.ktOff=i=>{const o=OW[S.kt??0],n=o.fields[i].n;o.off[n]=!o.off[n];keep()};
const got=k=>S.kv==='r'?parse(k,(S.kx||{})[S.kt??0]||''):{};
window.ktOwnDl=async()=>{const k=kt(),o=k.own;try{const b=await GJOWN.fill(o,got(k),cut);saveFile(fn(o.name.replace(/\.\w+$/,''))+(S.kv==='r'?'_작성':'')+'.'+o.ext,b,null)}catch(e){toast('파일을 만들지 못했어요. 아래 글을 복사해 서식에 붙여 넣어 주세요')}};
document.addEventListener('input',e=>{const i=e.target.dataset&&e.target.dataset.ow,o=OW[S.kt??0];if(i!==undefined&&o)o.ed[i]=e.target.innerText});
function kitLeft(){const i=S.kt??0,k=kt(),st=(n,t,h)=>'<div class="kts"><div class="ktsh"><i>'+n+'</i><b>'+t+'</b></div>'+h+'</div>';
 return '<div class="gjpick"><div class="gl">어떤 서류를 만들까요?</div><div class="gjg ktg">'+KT.map((x,j)=>'<button type="button" class="gja'+(j===i?' on':'')+'" aria-pressed="'+(j===i)+'" onclick="ktK('+j+')"><b>'+x.n+'</b><span>'+x.d+'</span></button>').join('')+'</div></div>'
 +st(1,'실습 파일 받기','<div class="ktf">'+files(k).map((f,j)=>k.own&&!j?'':'<div><span><b>'+(j?esc(k.src[j-1][0]):'빈 서식')+'</b><small>'+(j?esc(k.src[j-1][2])+' · 가상 자료':esc(k.form.t))+'</small></span><button type="button" onclick="ktV('+(j?j-1:"'f'")+')">보기</button><button type="button" onclick="ktGet('+j+')">워드</button>'+'<button type="button" onclick="ktGet('+j+',1)">한글</button></div>').join('')+'</div><button type="button" class="ktp" onclick="ktZip()">'+(k.src.length+(k.own?0:1))+'개 한 번에 받기 (한글·워드)</button>'+ownBox(k))
 +st(2,'AI에 파일과 프롬프트 넣기','<div class="ktb"><button type="button" onclick="ktAI(\'gpt\')">ChatGPT 열기</button><button type="button" onclick="ktAI(\'gemini\')">제미나이 열기</button><button type="button" onclick="ktAI(\'claude\')">Claude 열기</button><button type="button" onclick="ktAI(\'copy\')">프롬프트 복사</button><button type="button" onclick="ktV(\'p\')">프롬프트 보기</button></div><p>열린 창에 1번에서 받은 <b>파일을 모두 첨부</b>한 뒤 보내세요. 한글 파일을 읽지 못하면 워드 파일을 넣으세요.'+(k.own?' 우리 서식의 항목은 프롬프트에 이미 들어 있어요.':'')+'</p>')
 +st(3,'나온 글을 서식에 채우기','<textarea id="ktx" aria-label="AI가 써 준 글" placeholder="AI가 써 준 글을 모두 복사해 여기에 붙여 넣으세요" oninput="ktIn(this.value)">'+esc((S.kx||{})[i]||'')+'</textarea><div class="ktb"><button type="button" onclick="ktEx()">완성 예시 넣어 보기</button><button type="button" onclick="ktCl()">지우기</button></div><p id="ktm" role="status"></p>')
 +st(4,'이것만은 확인하기','<ul>'+k.ok.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>')
 +'<details class="kts"><summary>자주 쓰는 서류라면 ChatGPT 프로젝트로 만들어 두기</summary><ol><li>ChatGPT 왼쪽 메뉴에서 프로젝트 → 새 프로젝트</li><li>이름은 「'+k.n+'」</li><li>프로젝트 설정 → 지침에 붙여 넣기 <button type="button" onclick="ktGd()">지침 복사</button></li><li>빈 서식과 자료를 파일로 추가하고 새 대화 시작</li></ol></details>'}
function kitRight(){const k=kt(),v=S.kv??'f',c=gjSg('');const tab=(x,t)=>'<button type="button" role="tab" aria-selected="'+(v===x)+'" class="'+(v===x?'on':'')+'" onclick="ktV('+(typeof x==='number'?x:"'"+x+"'")+')">'+esc(t)+'</button>';
 const top='<div class="ktt" role="tablist">'+tab('f',k.own?'우리 서식':'빈 서식')+k.src.map((s,i)=>tab(i,s[0])).join('')+tab('p','프롬프트')+tab('r','채운 서식')+'</div>';
 if(v==='p'){DOCB=[];return top+outBox(k.n+' 프롬프트',ask(k))}
 const s=k.src[v],x=(S.kx||{})[S.kt??0]||'';
 if(k.own&&!s){DOCN=k.form.t;const o=k.own;DOCB=formB(k,v==='r'?x:'',{n:0,sign:false});
  return top+'<div class="bar gjbar"><span class="t">'+esc(o.name)+'</span>'+(o.ext==='hwp'?dlBtns():'<button type="button" class="btn p" onclick="ktOwnDl()">우리 서식 그대로 받기 ('+(o.ext==='docx'?'워드':'한글')+')</button>')+'</div><p class="gjnote">'+(v==='r'&&x?'초록 칸이 채운 곳이에요. 눌러서 고칠 수 있어요.':'초록 칸이 읽은 빈칸이에요. AI가 써 준 글을 왼쪽 3번에 붙여 넣으면 여기에 들어가요.')+'</p><div class="out docv" style="white-space:normal"><div class="dpaper">'+(o.ext==='hwp'?blocksHTML(DOCB,true):GJOWN.html(o,got(k),cut))+'</div></div>'}
 DOCB=s?srcB(s):formB(k,v==='r'?x:'',c);DOCN=s?'가상자료_'+s[0]:(v==='r'&&x?'':'빈 서식_')+k.form.t;
 return top+'<div class="bar gjbar"><span class="t">'+esc(s?s[0]:k.form.t)+'</span>'+dlBtns()+'</div>'+(s?'':gjSgH(''))+(v==='r'&&!x?'<p class="gjnote">왼쪽 3번에 AI가 써 준 글을 붙여 넣으면 이 서식에 채워져요.</p>':'')+'<div class="out docv" style="white-space:normal"><div class="dpaper">'+blocksHTML(DOCB,true)+'</div></div>'}
VIEWS.kit=()=>{S.kt=S.kt??0;if(!KT[S.kt])S.kt=0;setTimeout(()=>window.ktMsg(),0);return view('프로젝트',kitLeft(),kitRight)};
{const vr=v2reset;v2reset=function(){if(VIEW==='kit')Object.keys(OW).forEach(k=>delete OW[k]);return vr.apply(this,arguments)}}
RSTV.kit=1;RSTKEYS.kit=['kt','kv','kx'];

/* 예전 프로젝트·도구 주소로 와도 새 화면으로 */
const goO=go,OLD=[["S.kt=0",'kit'],["S.kt=1",'kit'],["S.kt=2",'kit'],['','notice'],['','gong'],["S.dk=2",'diary']];
go=function(v){if(v==='project'){const d=S.doc||0,o=OLD[d]||OLD[0];if(o[1]==='kit')S.kt=d;if(o[1]==='diary')S.dk=2;save();v=o[1]}return goO(v)};

/* ================= 첫 화면: 모양은 그대로, 줄 순서만 정리 ================= */
const pj=(t,i)=>[t,'S.kt='+i+";S.kv='f';save();go('kit')",'프로젝트'];
HL.splice(0,HL.length,pj('사업계획서',0),pj('결과보고서',1),pj('성과보고서',2),pj('업무보고',3),pj('업무계획서',4),pj('캠프 운영보고서',5),pj('회의록·후속 업무 정리',7),
 ['공문',"go('gong')",''],['운영일지(업무일지)',"S.dk=2;save();go('diary')",''],['자원봉사 활동계획서',"S.dk=0;save();go('diary')",''],['자원봉사 활동일지',"S.dk=1;save();go('diary')",''],['담당 업무별 서식',"go('duty')",''],['업무별 서식 16가지',"S.tc=0;save();go('tools')",''],
 ['홍보물·카드뉴스·영상',"go('notice')",''],['활동 후기·움짤·영상',"go('review')",''],['블로그·인스타·홈페이지 글',"S.pr=1;save();go('promo')",''],['사진·카드뉴스 생성기',"go('photo')",''],['맞춤형 프롬프트 생성',"go('gen')",'']);

const css=document.createElement('style');css.textContent=`
.kto{margin-top:12px;padding:12px;border:1.5px dashed #7FC29B;border-radius:10px;background:#F8FCF9}.kto b{font-size:16px;color:#1D5636}.kto .ktb button.on{background:#EAF6EF}.kto .ktb button.off{color:#7a7478;border-color:#d5d5d5;text-decoration:line-through}.ktu{display:inline-flex;align-items:center;cursor:pointer;background:#237A4B;color:#fff;border-radius:8px;min-height:40px;padding:4px 16px;font-size:15.5px;font-weight:800;position:relative}.ktu input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}.ktu:focus-within{outline:3px solid #f0a868}
.owt td{word-break:keep-all;overflow-wrap:anywhere}.owv{background:#EAF6EF}.ow{display:block;min-height:1.5em;min-width:2em;outline-offset:2px}p .ow{display:inline-block;background:#EAF6EF;min-width:8em}
.gjs .lb{width:74px;border:1px solid #d5dbe0;border-radius:7px;padding:5px 7px;font:inherit;font-size:14px;text-align:center;background:#fff;color:#302A2C}.gjs .sp{width:1px;height:20px;background:#cfe3d6;margin:0 4px}
.gjnote{font-size:14.5px;color:#5b5558;margin:10px 14px}.gmp{white-space:pre-wrap;margin:.35em 0;line-height:1.75}
#app .dpaper .d-center{text-align:center;margin:.6em 0;white-space:pre-wrap}#app .dpaper .d-center.b,#app .dpaper .d-p.b{font-weight:800}#app .dpaper .d-p.b{margin-top:.9em}.dpaper .d-gap{height:1em}
.kts{border:1px solid #cfe3d6;border-radius:12px;background:#fff;padding:12px 14px;margin-top:10px;font-size:15.5px;color:#302A2C}.ktsh{display:flex;align-items:center;gap:9px;margin-bottom:8px}.ktsh i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;background:#237A4B;color:#fff;display:grid;place-items:center;font-size:15px;font-weight:800}.ktsh b{font-size:17px}
.kts p{margin:8px 0 0;font-size:15px;line-height:1.5}.kts p:empty{display:none}.kts ul,.kts ol{margin:0;padding-left:20px;line-height:1.7}.kts summary{font-weight:800;cursor:pointer}.kts details ol,.kts ol{margin-top:8px}
.kts button{border:1px solid #7FC29B;background:#fff;color:#1D663E;border-radius:8px;min-height:36px;padding:4px 12px;font-size:15px;font-weight:700}.kts .ktp{background:#237A4B;color:#fff;border-color:#237A4B;margin-top:10px;min-height:44px;padding:4px 20px;font-size:16px}
.ktf>div{display:flex;align-items:center;gap:6px;padding:7px 0;border-top:1px solid #e8efe9}.ktf>div:first-child{border-top:0}.ktf span{flex:1;min-width:0;display:grid}.ktf small{font-size:14px;color:#5b5558}.ktb{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
#ktx{width:100%;box-sizing:border-box;min-height:110px;border:1px solid #c9d6cd;border-radius:9px;padding:10px;font:inherit;font-size:15.5px;resize:vertical;background:#fff;color:#302A2C}
.ktt{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px;border-bottom:1px solid #e0ece4}.ktt button{border:1px solid #cfe3d6;background:#fff;border-radius:8px;padding:6px 11px;font-size:14.5px;font-weight:700;color:#302A2C}.ktt button.on{background:#237A4B;border-color:#237A4B;color:#fff}
@media(max-width:900px){.ktf>div{flex-wrap:wrap}.ktf span{flex-basis:100%}.gjs .lb{width:64px}}`;
document.head.appendChild(css);
if(/^#(gong|kit|tools)$/.test(location.hash))VIEW=location.hash.slice(1);render();
})();
