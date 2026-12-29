/* 2026.12.30 일반 프롬프트: 항목을 고르거나 적으면 옆 서식이 바로 채워진다 (사업계획서·결과보고서·우수사례·공모 신청서)
 파일을 첨부하지 않아도 되도록 고른 내용이 프롬프트에 그대로 들어간다 */
(()=>{
const K=window.GJK,CF='[확인 필요]',lab=f=>Array.isArray(f)?f[0]:f;
const CASE={n:'우수사례 공모전',ln:['단체명','제목'],ch:[
['주요 내용(요약)','m',['이웃의 불편을 덜기 위해 봉사자가 힘을 모은 활동임','재능 있는 주민이 이웃을 돕는 주인공이 됨','도움을 받던 이웃이 함께 참여하는 활동으로 넓어짐']],
['시작하게 된 계기','m',['동네에서 어려움을 겪는 이웃을 보고 시작함','봉사자의 재능을 이웃과 나누고 싶어 시작함','주민의 부탁을 듣고 뜻을 모아 시작함']],
['활동 사례','m',['봉사자를 모으고 역할을 나눔','필요한 교육을 받고 활동을 준비함','이웃을 만나 활동하고 안부를 살핌','활동을 마친 뒤 의견을 모아 다음 활동에 반영함']],
['나타난 변화','m',['이웃: 안부를 묻고 지내는 사이가 됨','봉사자: 이웃을 돕는 보람을 느꼈다고 말함','지역: 함께하고 싶다는 주민이 생김']],
['차별성·창의성','m',['독창성: 주민의 재능을 살린 활동임','확산 가능성: 다른 동네에서도 따라 하기 쉬움','지속가능성: 비용이 적게 들어 꾸준히 이어 갈 수 있음']],
['사진 1번','p',[]],['사진 2번','p',[]],['사진 3번','p',[]]]};
const BUSAN={n:'공모 신청서 쓰기',ln:['단체명','프로그램명','신청지원금','운영기간','활동장소','수혜대상','참여인원','활동예정횟수','총사업비'],ch:[
['프로그램내용(요약)','m',['봉사자의 재능으로 이웃의 생활 불편을 덜어 주는 활동','이웃을 찾아가 안부를 살피는 활동','버려지는 물건을 다시 쓰는 자원순환 활동']],
['활동방법','1',['대면활동','비대면활동']],['신청유형','1',['단체','센터','캠프']],['지원이력','1',['신규','경력']],
['사업대상','c',['아동','청소년','장애인','다문화','여성','50+','노인','일반시민']],
['사업분야','1',['기후환경·재난·의료','문화예술체육','다문화·장애인','지역사회 돌봄·온기나눔','자원봉사은행','자원봉사교육']],
['프로그램 운영연혁','m',['단체 자체 활동으로 운영함','공모 선정 이력 없음']],
['설립목적','m',['이웃을 돕고 나눔 문화를 넓히고자 함','회원의 재능을 지역과 나누고자 함']],
['단체·기관 연혁','m',[]],['수상기록(최근 3년이내)','m',['없음']],['인력현황','m',[]],['주요 추진실적(3년간)','m',[]],
['주요내용','m',['봉사자를 모집하고 활동 교육을 진행함','이웃을 만나 활동하고 안부를 살핌','활동을 마친 뒤 평가회를 진행함']],
['목적 및 필요성','m',['도움이 필요한 이웃에게 꾸준한 관심이 필요함','주민이 직접 참여하는 나눔 문화를 넓히고자 함']],
['추진일정','t',['봉사자 모집·교육 | ● |  |  |  |  |  | ','활동 진행 |  | ● | ● | ● | ● | ● | ','평가회 |  |  |  |  |  |  | ●']],
['추진계획','t',['4월 | 봉사자 모집·교육 |  |  | - | 활동 방법과 안전 교육','5~9월 | 활동 진행 |  |  |  | 이웃을 만나 활동함','10월 | 평가회 |  |  | - | 의견을 나누고 다음 계획을 세움']],
['예산집행계획','t',['홍보비 |  | 안내지 인쇄 | ','진행비 |  | 활동 재료 | ','운영비 |  | 다과 | ','강사비 |  | 교육 강사 | ']],
['기대효과','m',['이웃이 서로 안부를 살피는 문화가 넓어질 것으로 기대함','주민의 봉사 참여가 늘 것으로 기대함']],
['프로그램 활용 계획','m',['활동 방법을 정리해 다른 단체와 나눔','참여한 주민이 다음 활동의 봉사자로 이어지게 함']]]};
gjLong(CASE.ch);gjLong(BUSAN.ch);
const conf=i=>{const n=K[i].n;return n===CASE.n?CASE:n===BUSAN.n?BUSAN:i===0?{ln:GJPC.LN[2],ch:GJPC.CH[2]}:{ln:GJPC.LN[0],ch:GJPC.CH[0]}};
const EX={},exs=i=>{if(!EX[i]){const r=GJPARSE(K[i],K[i].ex),o={};Object.keys(r).forEach(a=>o[a]=r[a].map(l=>l.replace(/^\|\s*/,'').replace(/\s*\|$/,'')).join('\n'));EX[i]=o}return EX[i]};
let I=0;
const st=(i=I)=>{S.gpk=S.gpk||{};const n=K[i].form.t;return S.gpk[n]=S.gpk[n]||{b:0,o:{},op:''}};
const val=(a,i=I)=>{const z=st(i);return z.o[a]!=null?z.o[a]:z.b?'':exs(i)[a]||''};
const flds=i=>K[i].form.f;
const put=(a,v)=>{st().o[a]=v;save()};
const strip=l=>l.replace(/^\s*[-–•○]\s*/,'').trim(),head=l=>l.split('|')[0].trim();
const has=(a,t,m)=>{const V=val(a);return m==='1'?V.trim()===t:m==='c'?V.split(',').map(x=>x.trim()).includes(t):m==='t'?V.split('\n').some(l=>head(l)===head(t)):V.split('\n').some(l=>strip(l)===t)};
const draw=()=>{ktEd0();RIGHT()};
/* 넓은 화면에서는 방금 바뀐 칸이 보이도록 옆 서식만 움직인다 */
const show=a=>{if(innerWidth<=900||S.kv==='n')return;const q=s=>s.replace(/\s+/g,''),L=val(a).split('\n').filter(x=>x.trim()).pop();if(!L)return;const k=q(strip(head(L))),c=[...document.querySelectorAll('#R .dpaper td,#R .dpaper .d-p')].filter(e=>q(e.textContent).includes(k)).pop();if(!c||!k)return;let p=c.parentElement;while(p&&!(p.scrollHeight>p.clientHeight+4&&/auto|scroll/.test(getComputedStyle(p).overflowY)))p=p.parentElement;if(!p||p===document.body||p===document.documentElement)return;const r=c.getBoundingClientRect(),b=p.getBoundingClientRect();if(r.top<b.top||r.bottom>b.bottom)p.scrollTop+=r.bottom-b.top-b.height*.75};
const linesH=()=>gjLines('gpk','짧은 항목',conf(I).ln.map(a=>[a,val(a),'']),(j,v)=>{put(conf(I).ln[j],v);draw()});
const holder=(a,m)=>m==='t'?(flds(I).find(f=>lab(f)===a)||[0,[]])[1].join(' | '):m==='p'?'사진명 : \n촬영일자 : \n활동장소 : \n사진설명 : ':'적으면 서식에 바로 들어가요';
const pickH=()=>{const op=st().op;return conf(I).ch.map(([a,m,L],i)=>{const V=val(a),e=V.includes(CF)?'확인 필요':V.trim()?'':'빈 칸';
 return '<div class="lmg"><div class="lmh"><b>'+esc(a)+'</b>'+(e?'<em>'+e+'</em>':'')+'</div><div class="lmc">'+L.map((t,j)=>{const on=has(a,t,m);return '<button type="button" class="'+(on?'on':'')+'" aria-pressed="'+on+'" onclick="gpK('+i+','+j+')">'+esc(m==='t'?t.split('|').map(x=>x.trim()).filter(x=>x&&x!=='●'&&x!=='-').join(' · '):GJSH[t]||t)+'</button>'}).join('')+'<button type="button" class="lmdi'+(op===a?' on':'')+'" aria-expanded="'+(op===a)+'" onclick="gpO('+i+')">직접 입력</button></div>'
 +(op===a?'<textarea id="gpo" class="lmt" rows="'+Math.max(m==='p'?4:2,Math.min(9,V.split('\n').length+1))+'" aria-label="'+esc(a)+' 직접 입력" placeholder="'+esc(holder(a,m))+'" oninput="gpI('+i+',this.value)">'+esc(V===CF?'':V)+'</textarea>':'')+'</div>'}).join('')};
const re=()=>{const a=document.getElementById('gppk'),b=document.getElementById('gpln');if(a&&!(document.activeElement&&document.activeElement.id==='gpo'))a.innerHTML=pickH();if(b)b.innerHTML=linesH()};
const blur=()=>document.activeElement&&document.activeElement.blur();
window.gpK=(i,j)=>{const [a,m,L]=conf(I).ch[i],t=L[j],on=has(a,t,m),V=val(a);
 if(m==='1')put(a,on?'':t);
 else if(m==='c'){const G=V.split(',').map(x=>x.trim()).filter(x=>x&&x!==CF);put(a,(on?G.filter(x=>x!==t):G.concat(t)).join(', '))}
 else{const G=V.split('\n').filter(l=>l.trim()&&strip(l)!==CF);put(a,(m==='t'?on?G.filter(l=>head(l)!==head(t)):G.concat(t):on?G.filter(l=>strip(l)!==t):G.concat('- '+t)).join('\n'))}
 blur();draw();show(a);re()};
window.gpO=i=>{const z=st(),a=conf(I).ch[i][0];z.op=z.op===a?'':a;save();blur();re();const e=document.getElementById('gpo');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}};
window.gpI=(i,v)=>{const a=conf(I).ch[i][0];put(a,v);draw();show(a)};
window.gpB=b=>{const z=st();z.b=b;z.o={};z.op='';ktEd0();save();render()};
/* 서식에서 바로 고친 글도 그 항목에 남긴다 */
let ED=null;const live=()=>(VIEW==='kit'||VIEW==='docf')&&!!document.getElementById('gppk');
document.addEventListener('focusin',e=>{ED=null;if(!live())return;const c=e.target.closest&&e.target.closest('#R [data-app-row]');if(!c)return;const [i,r,q]=c.dataset.appRow.split(':'),t=((((DOCB[i]||{}).rows||[])[r]||[])[q]||{}).text;if(!t||!String(t).trim())return;const a=flds(I).filter(f=>!Array.isArray(f)).find(f=>val(f)&&(t===val(f)||t===f+'\n'+val(f)));if(a)ED={a,p:t===val(a)?'':a}});
document.addEventListener('input',e=>{if(!live()||!e.target.dataset)return;const d=e.target.dataset;let v=e.target.innerText;if(v==null)return;v=v.replace(/\n$/,'');if(d.ow!==undefined){const a=ktOwF(d.ow);if(a){put(a,v);re()}return}if(!ED||!d.appRow)return;if(ED.p&&v.startsWith(ED.p))v=v.slice(ED.p.length).replace(/^\n/,'');window.GJABS=1;put(ED.a,v);re()});
const ask=i=>{const k=K[i],T=flds(i).filter(Array.isArray);
 return '너는 금정구자원봉사센터 '+k.n.replace(' 쓰기','')+' 담당자야. 아래 [내용]을 "'+k.form.t+'"의 항목에 맞게 자연스럽게 다듬어 줘. 첨부한 파일은 없어. 아래 내용만 보고 써 줘.\n\n[꼭 지킬 것]\n- 서식의 항목 이름과 순서를 그대로 쓰고, 항목을 빼거나 더하지 마\n- 숫자와 날짜는 바꾸지 마\n- 없는 내용은 만들지 말고 '+CF+'로 둬\n- 문장은 "~함", "~임"으로 짧게 끝내\n- 이름, 전화번호, 주소는 쓰지 마'
 +(k.pj?'\n\n['+(k.noscore?'살펴볼 점':'심사 기준')+']\n- '+k.crit.map(c=>c[0]+(k.noscore?'':' '+c[1]+'점')+': '+c[2]).join('\n- '):'')
 +(T.length?'\n\n[표로 쓸 항목]\n'+T.map(f=>'- ['+f[0]+']: '+f[1].join(' | ')).join('\n'):'')
 +'\n\n[내용]\n'+flds(i).map(f=>'['+lab(f)+']\n'+(val(lab(f),i).trim()||CF)).join('\n')+'\n\n다 쓴 뒤에 확인할 것만 따로 모아 줘.'};
const b=(on,f,l,c)=>'<button type="button" class="'+(c||'')+(on?' on':'')+'" aria-pressed="'+!!on+'" onclick="'+f+'">'+l+'</button>';
window.GJPK={ask,
 rec:i=>{const r={};flds(i).forEach(f=>{const a=lab(f),v=val(a,i);if(v.trim())r[a]=v.split('\n')});return r},
 left:i=>{I=i;const z=st();return '<div class="lsp"><div class="gl">1. 내용 고르기 <small>고르면 옆 서식이 바로 바뀌어요</small></div><div class="gjb" data-di="1">'+b(!z.b,'gpB(0)','예시. '+esc((exs(i)['프로그램명']||(K[i].n===CASE.n?'다시 펴는 우산':K[i].n)).replace(/\(.*?\)/g,'').trim()))+b(z.b,'gpB(1)','직접 입력','lmdi')+'</div>'
  +'<div class="gl">2. 항목 고르기·입력하기</div><div id="gpln">'+linesH()+'</div><div id="gppk">'+pickH()+'</div>'
  +'<div class="gl">3. AI로 더 다듬기 <small>고른 내용이 프롬프트에 들어 있어요</small></div><div class="kts"><div class="ktb">'+ai5(a=>"ktAI('"+a+"')",'다듬기','')+'<button type="button" onclick="ktAI(\'copy\')">프롬프트 복사</button></div></div><div class="note">실제로 한 일만 고르세요. 사람 이름과 전화번호는 적지 마세요.</div></div>'}};
if((VIEW==='kit'||VIEW==='docf'))render();
})();
