(() => {
  'use strict';
  // Increase each practice label/control by one typographic point, without changing its original layout rules.
  if (!/^\/shinmasan\/(practice\/|reference\/mind\/)/.test(location.pathname)) return;
  const tags = 'a,button,input,textarea,select,option,label,summary,legend,output,pre,code,blockquote,h1,h2,h3,h4,p,li,th,td,dt,dd,figcaption,small,strong,b,span,mark,div';
  const state = new Map();
  let scheduled = false;
  const visible = el => !el.closest('[hidden],[aria-hidden="true"],template') && (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0);
  const usesText = el => el.matches('input:not([type=hidden]),textarea,select,option') || Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim());
  const restore = (el, old) => {
    if (old.value) el.style.setProperty('font-size', old.value, old.priority);
    else el.style.removeProperty('font-size');
  };
  const update = () => {
    scheduled = false;
    for (const [el, old] of state) restore(el, old);
    state.clear();
    const roots = document.body.querySelectorAll(location.pathname.includes('/reference/mind/') ? '#v-heart,#v-vent' : '#view,#app,.shin-back');
    const mark = new Set();
    for (const root of roots.length ? roots : [document.body]) {
      for (const el of root.querySelectorAll(tags)) {
        if (!mark.has(el) && usesText(el) && visible(el)) mark.add(el);
      }
    }
    const sizes = Array.from(mark, el => [el, parseFloat(getComputedStyle(el).fontSize)]);
    for (const [el, size] of sizes) {
      if (!Number.isFinite(size) || size <= 0) continue;
      state.set(el, {value: el.style.getPropertyValue('font-size'), priority: el.style.getPropertyPriority('font-size')});
      el.style.setProperty('font-size', (size + 4 / 3).toFixed(3) + 'px', 'important');
    }
  };
  const schedule = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  };
  new MutationObserver(schedule).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['hidden','open']});
  window.addEventListener('resize', schedule, {passive:true});
  schedule();
})();
