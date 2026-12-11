(() => {
  'use strict';
  // Keep the previous increase and add one more point to practice text. Never apply this to the home page.
  if (!/^\/shinmasan\/(practice\/|reference\/mind\/)/.test(location.pathname)) return;
  const tags = 'a,button,input,textarea,select,option,label,summary,legend,output,pre,code,blockquote,h1,h2,h3,h4,h5,h6,p,li,th,td,dt,dd,figcaption,small,strong,b,em,span,mark,div,[contenteditable]';
  // Use the Giheung chips' own colors, border, radius and focus ring.
  // The shallow edge keeps individual choices visible without changing the layout.
  const chip = ':is(.shin-options,.lab-picks,.studio-chips,.chips,.st-chips,.jx-chips,.jx-opts,.jx-grid,.sw-grid) > button';
  const css=document.createElement('style');
  css.textContent=`
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:not([hidden]){box-shadow:0 2px 0 #DCE5E0!important;border-style:solid!important;border-width:1px!important;border-radius:8px!important;cursor:pointer;min-height:30px;max-width:100%;height:auto}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:not(:is(.on,[aria-pressed=true],[aria-selected=true],.mfx-cchip,.active)){border-color:#DCE5E0!important;background:#fff!important;color:#111827!important}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:is(.on,[aria-pressed=true],[aria-selected=true],.active){background:#E7F5EE!important;border-color:#2F6B56!important;color:#111827!important;font-weight:800!important;box-shadow:0 2px 0 #8FBFA2,0 0 0 2px rgba(47,107,86,.14)!important}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:focus-visible{outline:2px solid #2F6B56;outline-offset:2px}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:not(:disabled):active{box-shadow:0 1px 0 #8FBFA2!important;transform:translateY(1px)}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:is(.mfx-cchip,.shin-other):not(:is(.on,[aria-pressed=true],[aria-selected=true])){background:#fff4f1!important;border-color:#edc5b7!important;color:#9a3f32!important}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:is(.mfx-cchip,.shin-other):is(.on,[aria-pressed=true],[aria-selected=true]){background:#ffe5dc!important;border-color:#ab6655!important;color:#772e24!important;box-shadow:0 2px 0 #e1a191!important}
    .ys-paper,.studio-prompt pre{overflow-wrap:anywhere}
    .st-flow,#v-vent #v2-tool .formula,[data-shin-flow-note="true"]{display:none!important}

  `;
  document.head.append(css);
  const state = new Map();
  let scheduled = false;
  const visible = el => !el.closest('[hidden],[aria-hidden="true"],template') && (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0);
  const usesText = el => el.matches('input:not([type=hidden]),textarea,select,option,[contenteditable]') || Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim());
  const restore = (el, old) => {
    if (old.value) el.style.setProperty('font-size', old.value, old.priority);
    else el.style.removeProperty('font-size');
  };
  const update = () => {
    scheduled = false;
    for (const [el, old] of state) restore(el, old);
    state.clear();
    const roots = document.body.querySelectorAll(location.pathname.includes('/reference/mind/') ? '#v-heart,#v-vent' : '#view,#app,.shin-back');
    // These are static on-screen hints, not selectable steps or prompt contents.
    for(const el of document.querySelectorAll('#view .emoji-output > p.muted,#view .studio-prompt .usecard > p')){
      const t=el.textContent.trim();
      if(!el.querySelector('a,button,input,textarea,select')&&(
        /^① ChatGPT 열기\s*→\s*② .*→\s*③ 프롬프트 붙여넣기\s*→\s*④/.test(t)||
        /^새 프로젝트 만들기\s*→\s*① 지침 붙여넣기\s*→.*② 새 채팅에 첫 대화 입력\s*→\s*③ 결과 검토/.test(t)
      ))el.dataset.shinFlowNote='true';
      else delete el.dataset.shinFlowNote;
    }
    const mark = new Set();
    for (const root of roots.length ? roots : [document.body]) {
      for (const el of root.querySelectorAll(tags)) {
        if (!mark.has(el) && usesText(el) && visible(el)) mark.add(el);
      }
    }
    for(const el of mark) if(el.matches(chip)&&/^(기타 · 직접 입력|직접 입력)$/.test(el.textContent.trim()))el.classList.add('shin-other');
    const sizes = Array.from(mark, el => [el, parseFloat(getComputedStyle(el).fontSize)]);
    for (const [el, size] of sizes) {
      if (!Number.isFinite(size) || size <= 0) continue;
      state.set(el, {value: el.style.getPropertyValue('font-size'), priority: el.style.getPropertyPriority('font-size')});
      el.style.setProperty('font-size', (size + 8 / 3).toFixed(3) + 'px', 'important');
    }
  };
  const schedule = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  };
  new MutationObserver(schedule).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['hidden','open']});
  window.addEventListener('resize', schedule, {passive:true});
  schedule();
})();
