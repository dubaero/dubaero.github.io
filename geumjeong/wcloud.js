/* 2026.12.30 업무 워드클라우드: 업무 자료실 항목을 고르거나 직접 써서 복사 → 단톡방 → 강사가 붙여 넣으면 모두의 결과가 된다.
   홈페이지에서 바깥 중계(ntfy.sh)로 보내는 길은 그 서비스가 막아(403) 쓰지 않는다. 고른 것과 모은 것은 이 기기에만 남는다. */
(function(){
'use strict';
const GR=[['문서·서식',['사업계획서','프로그램 계획서','자원봉사 활동계획서','결과보고서','자원봉사 활동일지','업무일지','회의록','공문','우수사례 응모신청서','실무서식']],
['소식·홍보',['오늘 소식','홍보 뉴스','홈페이지 글','블로그 후기','참여 활동 후기','인스타 글','웹진','카드뉴스','포스터·전단지','재미있는 영상']],
['소통·그 밖',['봉사자 문자','후원 감사 글','2027 새해 업무','맞춤 프롬프트','나만의 사진관','AI 작곡']]];
const ALL=GR.flatMap(g=>g[1]),CO=['#B0004E','#C2510C','#1D663E','#174EA6','#6C3BD1','#302A2C'];
const day=()=>new Date(Date.now()+324e5).toISOString().slice(0,10).replace(/-/g,'');
/* p 고른 것, my 직접 쓴 것, v 1이면 모두의 결과, all 날짜별로 모은 사람별 업무 */
const s=()=>{const c=S.wcl=S.wcl||{};if(c.day!==day()){c.day=day();c.all=[]}c.p=c.p||[];c.my=c.my||[];c.all=c.all||[];return c};
const clean=w=>String(w||'').replace(/\s+/g,' ').trim().slice(0,20);
const PRIV=/01[016789][- .]?\d{3,4}[- .]?\d{4}|\d{6}-[1-8]\d{6}/;
const mine=()=>{const c=s();return[...new Set([...ALL.filter(w=>c.p.includes(w)),...c.my])]};
const count=()=>{const o={};s().all.forEach(L=>new Set(L).forEach(w=>o[w]=(o[w]||0)+1));return Object.entries(o).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1))};
const keep2=()=>{save();gjKeep()};let arm=0;
window.wclP=w=>{const c=s();c.p=c.p.includes(w)?c.p.filter(x=>x!==w):c.p.concat(w);keep2()};
window.wclAdd=()=>{const e=document.getElementById('wcli'),c=s(),L=e.value.split(/[,\n]/).map(clean).filter(Boolean);if(!L.length)return;
 if(PRIV.test(e.value)){toast('전화번호나 주민번호는 적지 마세요');return}
 L.forEach(w=>{if(ALL.includes(w)){if(!c.p.includes(w))c.p.push(w)}else if(!c.my.includes(w)&&c.my.length<10)c.my.push(w)});keep2();const n=document.getElementById('wcli');if(n)n.focus()};
window.wclX=i=>{s().my.splice(i,1);keep2()};
window.wclSend=()=>{const e=document.getElementById('wcli');if(e&&clean(e.value))wclAdd();const L=mine();if(!L.length){toast('업무를 먼저 고르거나 적어 주세요');return}copyTxt('[업무] '+L.join(', '))};
window.wclV=v=>{s().v=v;keep2()};
/* 단톡방에서 복사한 글에서 [업무] 줄만 읽는다. 이름과 시간은 저장하지 않는다 */
window.wclIn=()=>{const e=document.getElementById('wclb'),L=[...e.value.matchAll(/\[업무\][ \t]*([^\n]+)/g)].map(m=>[...new Set(m[1].split(',').map(clean).filter(w=>w&&!PRIV.test(w)))]).filter(x=>x.length);
 if(!L.length){toast('[업무]로 시작하는 글을 찾지 못했어요');return}s().all.push(...L);save();RIGHT();toast(L.length+'명의 업무를 모았어요')};
window.wclMe=()=>{const L=mine();if(!L.length){toast('왼쪽에서 업무를 먼저 골라 주세요');return}s().all.push(L);save();RIGHT()};
window.wclCopy=()=>{copyTxt('금정구자원봉사센터 업무 워드클라우드 ('+day().replace(/(\d{4})(\d\d)(\d\d)/,'$1.$2.$3')+')\n참여 '+s().all.length+'명\n\n'+count().map((x,i)=>(i+1)+'. '+x[0]+' - '+x[1]+'명').join('\n'))};
window.wclClr=()=>{if(!arm){arm=1;RIGHT();setTimeout(()=>{arm=0;if(VIEW==='wcloud')RIGHT()},4000);return}arm=0;s().all=[];save();RIGHT()};
const J=w=>esc(JSON.stringify(w));
function left(){const c=s(),n=mine().length,chip=w=>{const o=c.p.includes(w);return'<button type="button" class="'+(o?'on':'')+'" aria-pressed="'+o+'" onclick="wclP('+J(w)+')">'+w+'</button>'};
 return'<div class="rvp wclp"><div class="gl">1. AI에게 맡기고 싶은 업무를 고르세요</div>'
 +GR.map(g=>'<div class="wclg">'+g[0]+'</div><div class="gjb" data-di="1">'+g[1].map(chip).join('')+'</div>').join('')
 +'<div class="gl">2. 없는 업무는 직접 쓰세요</div><form class="wclf" onsubmit="wclAdd();return false"><input id="wcli" maxlength="60" autocomplete="off" aria-label="업무 직접 입력" placeholder="예: 봉사시간 확인서 (쓰고 엔터)"><button type="submit" class="btn">추가</button></form>'
 +(c.my.length?'<div class="gjb" data-di="1">'+c.my.map((w,i)=>'<button type="button" class="on" aria-label="'+esc(w)+' 빼기" onclick="wclX('+i+')">'+esc(w)+' ×</button>').join('')+'</div>':'')
 +'<div class="gl">3. 복사해서 단톡방에 올리세요</div><button type="button" class="wcls" onclick="wclSend()">고른 업무 '+(n?n+'개 ':'')+'복사</button><div class="note">사람 이름과 전화번호는 적지 마세요.</div></div>'}
const cloud=L=>{const mx=Math.max(1,...L.map(x=>x[1]));return'<div class="wclc">'+L.map((x,i)=>'<span style="font-size:'+Math.round(18+34*(mx>1?(x[1]-1)/(mx-1):.35))+'px;color:'+CO[i%CO.length]+'" title="'+x[1]+'명">'+esc(x[0])+'</span>').join('')+'</div>'};
function right(){const c=s(),v=c.v?1:0,A=c.all.length;
 const tab='<div class="gjb wclt">'+[[0,'내가 고른 업무'],[1,'모두의 결과']].map(([k,t])=>'<button type="button" class="'+(v===k?'on':'')+'" aria-pressed="'+(v===k)+'" onclick="wclV('+k+')">'+t+'</button>').join('')+'</div>';
 if(!v){const L=mine();return'<div class="bar"><span class="t">업무 워드클라우드</span></div><div class="out">'+tab+(L.length?cloud(L.map(w=>[w,1])):'<p class="wcle">왼쪽에서 업무를 고르면 여기에 나와요.</p>')+'</div>'}
 const L=count();
 return'<div class="bar"><span class="t">업무 워드클라우드</span>'+(A?'<button class="btn" onclick="wclCopy()">결과 복사</button><button class="btn" onclick="wclClr()">'+(arm?'정말 지울까요? 한 번 더':'모두 지우기')+'</button>':'')+'</div><div class="out">'+tab
 +'<textarea id="wclb" aria-label="단톡방 글 붙여 넣기" placeholder="단톡방에 올라온 글을 모두 복사해 붙여 넣으세요"></textarea><div class="wclbt"><button type="button" class="btn p" onclick="wclIn()">모으기</button><button type="button" class="btn" onclick="wclMe()">내가 고른 업무 더하기</button></div>'
 +(L.length?'<p class="wcln">참여 <b>'+A+'</b>명 · 업무 <b>'+L.length+'</b>가지</p>'+cloud(L)+'<div class="wclr"><b>많이 고른 업무</b><ol>'+L.map(x=>'<li><span>'+esc(x[0])+'</span><i style="width:'+Math.round(100*x[1]/L[0][1])+'%"></i><em>'+x[1]+'명</em></li>').join('')+'</ol></div>':'')+'</div>'}
VIEWS.wcloud=()=>view('업무 워드클라우드',left(),right);RSTV.wcloud=1;RSTKEYS.wcloud=['wcl'];
const css=document.createElement('style');css.textContent=`#wclb{display:block;width:100%;box-sizing:border-box;min-height:84px;font:inherit;font-size:16px;padding:10px 12px;border:1px solid #CFC7BA;border-radius:10px;resize:vertical}.wclbt{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px}.wclg{font-size:15px;font-weight:700;color:#1D663E;margin:8px 0 3px}.wclp .gjb button.wcd{background:#EAF6EF!important;border-color:#8CC7A4!important;color:#1D663E!important;opacity:1;cursor:default}.wclf{display:flex;gap:6px;margin:4px 0 6px}.wclf input{flex:1;min-width:0;font:inherit;font-size:16px;padding:9px 12px;border:1px solid #CFC7BA;border-radius:10px;background:#fff;color:#302A2C}.wcls{display:block;width:100%;min-height:48px;margin:8px 0 4px;border:0;border-radius:10px;background:#237A4B;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}.wcls:disabled{background:#8FA79A}#wclm{min-height:1.4em;margin:2px 0 6px;font-size:15.5px;font-weight:700;color:#1D663E}.wclt{margin-bottom:10px}.wclc{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;gap:8px 20px;min-height:220px;padding:20px 14px;border:1px solid #EAD9C6;border-radius:14px;background:#FFFBF5}.wclc span{font-weight:700;line-height:1.25;word-break:keep-all;text-align:center}.wcle{padding:60px 10px;text-align:center;color:#5b5558}.wcln{margin:0 0 8px;font-size:16px}.wcln b{font-size:20px;color:#B0004E}.wcln i{font-style:normal;font-size:14px;color:#6b6568;margin-left:8px}.wcln i.on{color:#1D663E;font-weight:700}.wclr{margin-top:14px}.wclr ol{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:5px}.wclr li{display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr) 46px;gap:10px;align-items:center;font-size:15.5px}.wclr li i{height:14px;border-radius:7px;background:#F0A268}.wclr li em{font-style:normal;font-weight:700;text-align:right}@media(max-width:640px){.wclr li{grid-template-columns:minmax(0,130px) minmax(0,1fr) 40px}.wclc{min-height:150px}}`;document.head.appendChild(css);
if(location.hash==='#wcloud'){VIEW='wcloud';render()}
})();
