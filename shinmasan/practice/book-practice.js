window.MASAN_BOOK_ASSETS={"f0":["f0-1.webp","f0-2.webp"],"f1":["f1-1.webp"],"f2":["f2-1.webp"],"f3":["f3-1.webp"],"f4":["f4-1.webp","f4-2.webp"],"f5":["f5-2.webp","f5-1.webp"],"w0":["w0-1.webp","w0-2.webp"],"w1":["w1-1.webp","w1-2.webp","w1-3.webp","w1-4.webp"],"w2":["w2-1.webp","w2-2.webp"],"w3":["w3-1.webp","w3-2.webp","w3-3.webp","w3-4.webp"],"w4":["w4-1.webp","w4-2.webp","w4-3.webp"]};
(()=>{
'use strict';
const opt=(label,s)=>[label,s.split('|')];
const portrait='본인 사진에 보이는 얼굴의 구조와 특징을 유지해. 표정·조명·포즈만 요청대로 바꾸고 과도한 보정, 다른 인물 합성, 무관한 글자나 로고는 넣지 마.';
const blank='사진 없이 연습하려면 가상 인물로 진행해. 실제 사람의 사진은 본인이거나 사용 동의를 받은 것만 첨부해.';
const prep='지금은 이미지를 만들지 말고 아래 조건을 반영한 최종 이미지 프롬프트만 한국어로 보여줘. 내가 확인 후 생성하라고 할 때만 이미지를 만들어.';
const mk=(n,steps,opts,task)=>({n,steps:steps.split('|'),opts,task});
const fall=[
mk('현재의 나 · 가을 화보','밝은 정면 사진 1장을 같은 대화에 첨부해요.|장소·빛·표정을 고르고 화보 한 장을 만들어요.|원본 얼굴과 비교하고 저장해요.',[opt('장소','파리 센강|교토 단풍길|경주 은행나무길|창원 공원'),opt('빛','따뜻한 오후|부드러운 아침|금빛 노을'),opt('표정·포즈','살짝 웃으며 걷기|고개를 살짝 돌리기|낙엽을 손에 들어 보기'),opt('옷차림','가벼운 가을 재킷|따뜻한 니트|단정한 트렌치코트')],'현재의 나를 주인공으로 한 세로형 잡지 화보 1장을 만들어. 풍경 속에 인물이 자연스럽게 어울리도록 빛과 그림자를 맞추고 화면 가장자리를 넉넉히 남겨. '+portrait),
mk('과거의 나 · 추억 한 장','앞 실습과 같은 대화에서 이어 가요.|그리운 시절과 기억나는 장면을 고른 뒤 내 추억 한 줄을 적어요.|그때의 옷차림과 빛이 살아났는지 확인해요.',[opt('시절','1980년대|1990년대|2000년대 초반|나의 첫 출근 때'),opt('추억 장면','음악다방|동네 롤러장|대천 바닷가|첫 출근길|학교 앞 문방구'),opt('그때 내 나이대','10대|20대|30대|40대|50대 이상'),opt('지금 내 나이대 · 선택','쓰지 않음|30대|40대|50대|60대|70대 이상'),opt('사진 느낌','따뜻한 필름|빛바랜 앨범|선명한 스냅')],'입력한 추억을 현재 원본과 구분해서 그 시절을 상상한 장면 한 장으로 만들어. 의상·머리·배경 소품은 선택 시대에 자연스럽게 맞추되, 말하지 않은 가족사나 사건을 사실처럼 꾸미지 마. '+portrait),
mk('미래의 나 · 10년 뒤 한 장','10년 뒤 하고 싶은 일과 나에게 건넬 한마디를 적어요.|어떤 장면에서 무엇을 하고 있는지 정해요.|표정과 미래의 모습이 과장되지 않았는지 확인해요.',[opt('미래 모습','나만의 가게를 운영하는 나|누군가에게 가르쳐 주는 나|새로운 곳을 여행하는 나|작품을 전시하는 나'),opt('장면','일하는 순간|꿈을 완성한 날|함께 웃는 순간'),opt('한마디','내 속도로 잘 걸어왔어|새로 시작하기에 늦지 않았어|해보길 정말 잘했어')],'10년 뒤 바라는 나의 모습을 상상한 화보 1장을 만들어. 나이 변화는 아주 살짝만 표현하고, 꿈이 보이는 행동과 소품을 담아. 고른 문장은 이미지 하단의 문구와 별도 복사용 텍스트로 제공해. 글자가 깨지면 무문자 이미지와 문구를 분리해. '+portrait),
mk('내 인생 영화 포스터','같은 대화에서 현재·과거·미래 시안을 확인해요.|만든 이미지 또는 원본 사진을 필요한 만큼 다시 첨부해요.|제목, 자막, 얼굴을 확인하고 포스터를 저장해요.',[opt('영화 분위기','따뜻한 성장 영화|잔잔한 다큐멘터리|유쾌한 인생 코미디|빛나는 모험'),opt('포인트 색','가을 코랄|금빛 노을|진청록과 크림|필름 브라운'),opt('제목 방향','다시 시작하는 나|내 속도로 걷는 길|나의 다음 장')],'현재의 나를 가운데 가장 크게, 과거와 미래를 작은 장면으로 위쪽에 두어 세로 영화 포스터를 설계하고 한 장을 만들어. 내가 준 이야기만으로 제목 한 줄과 예고편 자막 네 줄을 별도로 써. 글자 없는 바탕도 선택할 수 있게 안내하고 역할·연도 등을 지어내지 마. '+portrait),
mk('나에게 보내는 마음챙김 엽서','사진 없이 앞 실습의 이야기나 새로 적은 기억을 사용해요.|엽서 앞면 한 줄과 뒷면 편지를 확인해요.|마음에 드는 말만 골라 저장해요.',[opt('전하고 싶은 마음','나의 수고 인정|새 출발 응원|조용한 위로|작은 성취 축하'),opt('엽서 배경','단풍과 따뜻한 빛|창가에 비친 햇살|노을 바다|잔잔한 들꽃'),opt('말투','따뜻하고 담백하게|편지처럼 다정하게|짧지만 힘 있게')],'이 대화에서 내가 직접 이야기한 경험만 바탕으로 내게 보내는 엽서를 만들어. 앞면은 짧은 응원 문구와 여백 있는 그림, 뒷면은 구체적인 수고 한 가지와 앞으로의 응원 한 가지를 담은 다섯 문장 안팎의 편지. 문구는 복사할 수 있도록 이미지 아래에도 써. 이름이 없으면 부르지 말고, 과장된 조언이나 단정은 피해야 해.'),
mk('보너스 · 나의 시간 이모티콘 12칸','ChatGPT 대화창에 지금의 내 사진 한 장만 첨부해요. 이미 첨부했다면 그대로 써요.|과거에 돌아가 보고 싶은 나이와 미래에 보고 싶은 나이를 고르거나 직접 적어요. 현재는 사진 속 지금의 모습으로 만들어요.|프롬프트를 보내 과거·현재·미래를 각각 4칸씩, 총 12칸 이미지 한 장으로 만들어요.',[opt('과거에 다시 만나고 싶은 나이','20대|10대|30대|40대|50대|60대'),opt('현재 모습','첨부한 사진 속 지금의 나'),opt('미래에 만나고 싶은 나이','10년 후|5년 후|20년 후|50대|60대|70대|80대'),opt('이모티콘 용도','나에게 건네는 응원|가족에게 보내는 안부|나의 변화 기록'),opt('문구','추억과 장소를 넣기|내가 해낸 일과 물건을 넣기|미래의 꿈과 약속을 넣기'),opt('배경','투명 또는 흰색|연한 크림색|여백 있는 단색')],'실사풍 이모티콘 이미지 한 장을 바로 만들어. 가로 4칸씩 3줄로 총 12칸이야. 첫 줄은 내가 고른 과거 나이, 가운데 줄은 사진 속 지금의 나, 마지막 줄은 고른 미래 나이 또는 몇 년 뒤의 나야. 얼굴형·눈매·코·입과 피부 톤을 살려 모두 같은 사람으로 알아볼 수 있게 해. 과거와 미래는 상상한 모습으로 표현하고, 모르는 실제 사연이나 미래를 사실처럼 말하지 마. 표정과 동작은 12칸 모두 다르게 해. 입력한 추억이나 바람이 있으면 반영하고, 없으면 인사·미소·응원으로 구성해. 짧은 한글 문구 12개는 이미지 밖에도 적어 줘.')

];
const book=[],labels=[];
const sections={};
const pack=(code,title,group,items,index)=>{const b=P(code,'',title,'교재 흐름을 따라 예시, 선택 조건과 복사용 프롬프트를 확인해요.','','교재 연계 실습',[],'완성 결과를 확인하세요.','','실습 결과');sections[code]={group,items,index,title};return b;};
fall.forEach((f,i)=>ROUNDS[1].blocks.push(pack('2FALL'+i,'가을 특강 · '+f.n,'fall',[f],i)));
book.forEach((list,i)=>ROUNDS[4].blocks.push(pack('5BOOK'+i,'왕초탈 '+(i+1)+'강 · '+labels[i],'book',list,i)));
const magazine=mk('잡지 화보 스타일',
 '본인 사진 한 장을 사용할 AI 대화에 첨부하세요.|표지의 주제·분위기·구도와 문구를 고르세요.|얼굴과 제목의 철자를 확인하고 표지 한 장을 저장하세요.',
 [opt('화보 주제','지금의 나|일하는 나|좋아하는 것을 즐기는 나|새로운 출발'),
  opt('표지 분위기','차분한 크림·세이지|따뜻한 필름 톤|밝은 자연광|흑백 인물 화보'),
  opt('사진 구도','상반신과 제목 여백|전신과 넓은 배경|얼굴 중심 인물 화보|원본 구도 그대로'),
  opt('시선과 표정','사진 속 원래 표정|카메라를 자연스럽게 보기|옆을 보며 살짝 웃기|걷다 고개를 돌리기'),
  opt('표지 형태','세로 4:5|세로 A4|정사각형 1:1'),
  opt('표지 제목·한 줄 문구','문구 없이 인물만|오늘의 나|나답게 빛나는 순간|새로운 장을 열다')],
 '첨부한 내 사진을 바탕으로 내가 주인공인 실사 잡지 표지 한 장을 만들어 줘. 얼굴 생김새와 피부 톤, 실제 나이는 유지해. 고른 구도와 빛으로 자연스럽게 연출하고, 제목의 한글 철자를 정확히 써 줘. 제목이나 문구는 내가 고르거나 직접 적은 것만 넣고, 넣지 않기로 했다면 여백만 남겨 줘. 다른 인물, 실제 잡지 로고, 기관명, 장 번호나 임의 문구는 넣지 마. 사진이 아직 없다면 ‘본인 사진을 한 장 첨부해 주세요.’라고만 알려 줘. 첨부한 사진이 있으면 다시 요구하지 말고 바로 만들어 줘.');
ROUNDS[1].blocks.push(pack('2MAGSHIN','잡지 화보 스타일','fall',[magazine],0));

const E=(tag,c,s)=>{const x=document.createElement(tag);if(c)x.className=c;if(s)x.textContent=s;return x;};
const B=(caption,cls,fn)=>{const x=E('button',cls,caption);x.type='button';x.onclick=fn;return x;};
const state=new Map();
const css=E('style');css.textContent='.course-media img{display:block;width:100%;max-height:540px;object-fit:contain;background:#faf7ee;border-radius:9px}.course-media .lab-picks{margin:9px 0}.course-source{font-size:12px;color:#476257}.course-badge{background:#fff3c5;border-radius:5px;padding:3px 8px}.course-steps{padding-left:1.35em;margin:8px 0}.course-steps li{margin:.35em 0}.course-input{box-sizing:border-box;width:100%;min-width:0}.course-lab .studio-prompt{min-width:0}.course-lab .ys-paper{width:100%;box-sizing:border-box;resize:vertical;min-height:190px;border:1px solid #cbdad0;border-radius:9px;padding:10px;line-height:1.55}.course-source-list{display:flex;flex-wrap:wrap;gap:6px}';document.head.append(css);
const counts=[0,0,0,0,0];
function lab(root,info,code){
 const selected=state.get(code)||0;
 const practical=info.items[selected];
 const example=E('div','usecard course-media'), deck=E('div','click-studio lab-desk ys-desk course-lab'),left=E('section','studio-choice'),right=E('section','studio-prompt'),toolbar=E('div','ys-head prompt-actions'),prompt=E('textarea','ys-paper'),status=E('div','muted'),chosen={};
 prompt.rows=11;prompt.setAttribute('aria-label','선택에 맞춘 복사용 프롬프트');status.setAttribute('aria-live','polite');
 function update(){
  prompt.value='[역할]\n'+(info.group==='fall'?'내 이야기를 존중하는 인물 이미지 연출가와 편집자':'초보자가 이미지 제작을 한 단계씩 익히도록 돕는 실습 코치')+'\n\n[상황·목표]\n'+practical.n+'\n\n[내가 고른 조건]\n'+Object.entries(chosen).filter(([,v])=>v.trim()).map(([k,v])=>'- '+k+': '+v).join('\n')+'\n\n[작업 요청]\n'+practical.task+'\n\n[확인 기준]\n요청과 무관한 사실·개인정보를 덧붙이지 말고, 첨부 자료가 필요한데 없다면 필요한 자료만 짧게 물어봐.';
 }
 async function launch(url){
  const text=prompt.value;
  let copy;try{copy=navigator.clipboard.writeText(text);}catch{}
  if(url)window.open(url,'_blank','noopener,noreferrer');
  try{if(!copy)throw Error('clipboard unavailable');await copy;status.textContent=url?'복사했어요. AI 입력창에 붙여넣으세요.':'프롬프트를 복사했어요.';}catch{prompt.focus();prompt.select();status.textContent='복사가 차단됐어요. 선택된 문장을 Ctrl+C로 복사하세요.';}
 }
 toolbar.append(E('b','','선택 즉시 바뀌는 프롬프트'),B('복사','btn ghost',()=>launch()),B('ChatGPT','btn',()=>launch('https://chatgpt.com/')),B('제미나이','btn',()=>launch('https://gemini.google.com/')));
 const out=E('section','usecard');out.append(toolbar,prompt,status);right.append(out);
 if(info.items.length>1){
  const box=E('section','cfg-group cfg-person'),chips=E('div','lab-picks');
  info.items.forEach((x,i)=>{const b=B(x.n,'studio-chip',()=>{state.set(code,i);lab(root,info,code);});b.setAttribute('aria-pressed',String(i===selected));chips.append(b);});
  box.append(E('label','','1 · 교과서 순서로 선택'),chips);left.append(box);
 }
 const options=[...practical.opts,['내 이야기·추가 조건 또는 사용할 원문',[]]];
 options.forEach(([label,items],i)=>{
  const box=E('section','cfg-group '+['cfg-answer','cfg-unknown','cfg-source','cfg-emoji'][i%4]),chips=E('div','lab-picks'),inp=E(items.length?'input':'textarea','course-input');
  inp.setAttribute('aria-label',label+' 직접 입력');inp.value=items[0]??'';chosen[label]=inp.value;
  if(!items.length)inp.placeholder=code==='2FALL5'?'예: 20대 첫 출근이 떠올라요. 10년 뒤에는 내 가게에서 웃고 싶어요.':'예: 첨부 사진 1번은 내 사진, 2번은 배경. 내 얼굴은 그대로.';
  const bs=items.map(t=>{const btn=B(t,'studio-chip',()=>{inp.value=t;sync();});chips.append(btn);return [t,btn];});
  if(items.length)chips.append(B('기타 · 직접 입력','studio-chip',()=>inp.focus()));
  function sync(){chosen[label]=inp.value;bs.forEach(([t,b])=>b.setAttribute('aria-pressed',String(inp.value===t)));update();}
  inp.oninput=sync;box.append(E('label','',code==='2MAGSHIN'?label:(i+(info.items.length>1?2:1))+' · '+label),chips,inp);left.append(box);sync();
 });
 const steps=E('ol','course-steps');practical.steps.forEach(x=>steps.append(E('li','',x)));
 const how=E('section','usecard');how.append(E('b','','따라 하는 순서'),steps);right.append(how);
 if(code==='2MAGSHIN'){
  toolbar.classList.add('shin-magazine-actions');
  const style=E('style');
  style.textContent='.shin-magazine-actions{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.shin-magazine-actions>b{grid-column:1/-1;margin-bottom:2px}.shin-magazine-actions .btn{display:inline-flex;justify-content:center;align-items:center;min-height:40px;padding:4px 3px;white-space:nowrap!important;font-size:12.5px!important}@media(max-width:760px){.shin-magazine-actions{grid-template-columns:repeat(2,minmax(0,1fr))}.shin-magazine-actions .btn{min-height:44px}}';
  right.prepend(style);
 }
 if(info.group==='fall'&&info.index<4&&code!=='2MAGSHIN'){const tip=E('p','muted','얼굴이 달라졌다면 가장 먼저 넣은 원본을 다시 첨부하세요. ①부터 포스터·엽서까지 같은 AI 대화에 붙여넣으면 앞 이야기를 이어 쓸 수 있어요.');how.append(tip);}
 const assets=window.MASAN_BOOK_ASSETS?.[info.group==='book'?'w'+info.index:'f'+info.index]??[];
 example.append(E('b','',code==='2MAGSHIN'?'인물 화보 참고 예시 · 첨부할 사진이 아니에요':code==='2FALL5'?'완성 예시 · 첨부할 사진이 아니에요':'예시 이미지'));
 if(assets.length){
  const im=E('img');im.alt='교재 연계 예시 이미지';im.loading='lazy';const controls=E('div','lab-picks');let ix=0;
  const counter=E('span','muted');
  const paint=()=>{im.src='assets/book-practice/'+assets[ix];counter.textContent=(ix+1)+' / '+assets.length;};
  if(assets.length>1)controls.append(B('이전 이미지','studio-chip',()=>{ix=(ix+assets.length-1)%assets.length;paint();}),counter,B('다음 이미지','studio-chip',()=>{ix=(ix+1)%assets.length;paint();}));
  paint();example.append(im,controls);
 }else example.append(E('p','muted','작품을 만들 때는 실습 순서대로 사진이나 캐릭터 시트를 첨부하세요.'));
 const source=E('div','course-source-list');
 if(info.group==='book'&&info.index===1){const zip=E('a','btn ghost','여행지 배경 이미지 9장');zip.href='assets/travel-backgrounds.zip';zip.download='해외_여행지_배경사진_9장.zip';source.append(zip);}
 example.append(source);right.append(example);
 deck.append(left,right);root.replaceChildren(E('p','course-source',code==='2MAGSHIN'?'사진 한 장으로 만드는 나만의 잡지 표지':info.group==='fall'?'교재 연계 · 가을, 다시 만나는 나':'교재 연계 · 왕초탈 이미지 '+(info.index+1)+'강'),E('h2','',info.items.length===1?practical.n:info.title),deck);
}
const prev=render;
render=function(){prev();if(view.tab!=='home'||view.r<0)return;const code=ROUNDS[view.r]?.blocks[view.b]?.code,target=document.querySelector('#lesson-panel .det');if(target&&sections[code])lab(target,sections[code],code);};
const autumnShort=['가을 화보','과거의 나','10년 뒤의 나','내 인생 영화 포스터','나에게 쓰는 엽서','시간 이모티콘 12칸'];
const kingShort=['이미지 프롬프트','내 사진 합성','공개 프롬프트 편집','나의 캐릭터 시트','내 캐릭터로 웹툰'];
for(const [code,x] of Object.entries(sections))SHORT_LESSON[code]=code==='2MAGSHIN'?'잡지 화보 스타일':x.group==='fall'?autumnShort[x.index]:'왕초탈 '+(x.index+1)+'강 · '+kingShort[x.index];
render();
})();
