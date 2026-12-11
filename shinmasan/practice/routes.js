(() => {
  'use strict';
  // Only explicit, approved links are exposed. Original lesson selectors and prompt generation stay unchanged.
  const targets={
    id:['1SAEIL0'], intro:['1O'], portrait:['1SAEIL1'], badge:['1SAEIL2'],
    encourage:['1SAEIL3','2FALL4'], christmas:['1XMAS'], background:['1K'],style:['2C'],
    ages:['2FALL0','2FALL1','2FALL2','2FALL5'],magazine:['2FALL3'],
    prompt:['1P'],settings:['1M'],schedule:['2MORNING'],project:['3A'],
    design:['2N'],storybook:['4D'],song:['3L'],career:['5UX0']
  };
  const local='/shinmasan/practice/';
  const viewNode=document.querySelector('#view'), tabs=document.querySelector('#tabs');
  const labels={encourage:'엽서 선택',ages:'시간 사진 실습 선택'};
  const make=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
  const css=make('style');
  css.textContent='.shin-back{margin:0 0 14px}.shin-back a{display:inline-block;text-decoration:none;padding:8px 12px;border:1px solid #c8dece;border-radius:8px;background:#eef8f1;color:#265a43;font-weight:650}#tabs.lesson-mast,.wrap>.ft,.two>.list{display:none!important}.wrap>#view>.two{grid-template-columns:minmax(0,1fr)!important}.two>.det,#lesson-panel{min-width:0}.shin-options{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.shin-options button{border:1px solid #b5d0bc;background:#f4faf6;color:#285a45;border-radius:9px;padding:8px 13px;cursor:pointer}.shin-options button[aria-pressed=true]{background:#d5eadc;font-weight:700}.shin-sketch{display:grid;gap:12px}.shin-sketch img{display:block;max-width:100%;border:1px solid #c9dcd0;border-radius:12px}.shin-source{width:100%;height:max(730px,85vh);border:0;display:block}';
  css.textContent+='[data-shin-embedded-magazine] .shin-back{display:none!important}';
  document.head.append(css);
  let active=0;
  const find=(code)=>{for(const [r,o] of ROUNDS.entries()){const b=o.blocks.findIndex(x=>x.code===code);if(b!==-1)return {r,b,item:o.blocks[b]};}};
  const oldRender=render;
  function tidy(){
    // Remove Masan-only assignment links, not any teaching content, prompts or source functions.
    viewNode.querySelector(':scope > .sec')?.remove();
    viewNode.querySelectorAll('a[href]').forEach(a=>{if((a.getAttribute('href')||'').includes('dubaero.kr/shinmasan/')&&/과제물/.test(a.textContent))a.remove();});
  }
  function renderSketch(){
    const box=make('section');box.className='shin-sketch';
    box.append(make('h1','스케치'));
    for(const [i,alt] of [[1,'황금붕어 스케치와 원본 프롬프트'],[2,'집 스케치와 원본 프롬프트']]){
      const block=make('section');block.className='sketch-original';
      const label=make('label',i===1?'황금붕어 원본 프롬프트':'예쁜 집 원본 프롬프트');
      const raw=make('textarea');raw.id='shin-sketch-'+i;raw.className='shin-sketch-draft';raw.rows=2;label.htmlFor=raw.id;
      raw.value=i===1?'이쁜황금붕어가 이쁜 어항에서 헤엄치는 그림 만들어줘':'이쁜 집으로 바꿔줘,, 그리고 뒤에는 이쁜 구름을 가진 하늘을 넣고 앞마당에 강아지도 그려줘';
      const img=make('img');img.src='/shinmasan/practice-art/sketch-'+i+'.png';img.alt=alt;
      block.append(label,raw,img);box.append(block);
    }
    viewNode.replaceChildren(box);
  }
  function keyed(){
    const key=location.hash.slice(1);
    document.documentElement.toggleAttribute('data-shin-embedded-magazine',key==='magazine-cover'&&window.parent!==window);
    if(key==='sketch'){renderSketch();return;}
    if(key==='magazine'){
      const nav=make('div');nav.className='shin-options';
      const frame=make('iframe');frame.className='shin-source';frame.title='원본 잡지 화보·포스터 실습';frame.allow='clipboard-write; microphone';
      ['잡지 화보 스타일','내 인생 영화 포스터'].forEach((t,i)=>{const b=make('button',t);b.type='button';b.onclick=()=>{frame.src=i?local+'#film':local+'#magazine-cover';Array.from(nav.children).forEach((e,j)=>e.setAttribute('aria-pressed',String(i===j)));};nav.append(b);});
      viewNode.replaceChildren(nav,frame);nav.firstElementChild.click();return;
    }
    if(key==='promo'){
      const nav=make('div');nav.className='shin-options';nav.setAttribute('aria-label','홍보 이미지 종류');
      const frame=make('iframe');frame.className='shin-source';frame.title='원본 홍보물 실습';frame.allow='clipboard-write; microphone';
      const set=i=>{
         frame.src=i===0?local+'tools/generate.html#gen':i===1?local+'tools/photo.html#photo':local+'#cards';
         Array.from(nav.children).forEach((e,j)=>e.setAttribute('aria-pressed',String(i===j)));
      };
      ['홍보 이미지·포스터','사진 카드뉴스','카드뉴스 만들기'].forEach((t,i)=>{const b=make('button',t);b.type='button';b.onclick=()=>set(i);nav.append(b);});
      viewNode.replaceChildren(nav,frame);set(0);return;
    }
    const opts=(key==='cards'?['1A']:key==='film'?['2FALL3']:key==='magazine-cover'?['2MAGSHIN']:targets[key])?.map(find).filter(Boolean);
    if(!opts?.length){location.replace('/shinmasan/');return;}
    tabs.hidden=true;
    const entry=opts[active]||opts[0];
    view={tab:'home',r:entry.r,b:entry.b};oldRender();tidy();
    if(opts.length>1){
      const nav=make('div');nav.className='shin-options';nav.setAttribute('aria-label',labels[key]||'세부 실습');
      for(const [i,o] of opts.entries()){
        const b=make('button',o.item.title);b.type='button';b.setAttribute('aria-pressed',String(i===active));
        b.onclick=()=>{active=i;keyed();};nav.append(b);
      }
      viewNode.prepend(nav);
    }
  }
  window.addEventListener('hashchange',()=>{active=0;keyed();});
  keyed();
})();
