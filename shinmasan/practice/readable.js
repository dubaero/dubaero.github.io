(() => {
  'use strict';
  // Shared text roles for Shinmasan practice screens only.
  if (!/^\/shinmasan\/(practice\/|reference\/mind\/|career\/)/.test(location.pathname)) return;
  // Use the Giheung chips' own colors, border, radius and focus ring.
  // The shallow edge keeps individual choices visible without changing the layout.
  const chip = ':is(.shin-options,.lab-picks,.studio-chips,.chips,.st-chips,.jx-chips,.jx-opts,.jx-grid,.sw-grid) > button';
  const css=document.createElement('style');
  css.textContent=`
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:not([hidden]){box-shadow:0 2px 0 #DCE5E0!important;border-style:solid!important;border-width:1px!important;border-radius:8px!important;cursor:pointer;min-height:30px;max-width:100%;height:auto}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:not(:is(.on,[aria-pressed=true],[aria-selected=true],.mfx-cchip,.active)){border-color:#DCE5E0!important;background:#fff!important;color:#111827!important}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:is(.on,[aria-pressed=true],[aria-selected=true],.active){background:#E7F5EE!important;border-color:#2F6B56!important;color:#111827!important;box-shadow:0 2px 0 #8FBFA2,0 0 0 2px rgba(47,107,86,.14)!important}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:focus-visible{outline:2px solid #2F6B56;outline-offset:2px}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:not(:disabled):active{box-shadow:0 1px 0 #8FBFA2!important;transform:translateY(1px)}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:is(.mfx-cchip,.shin-other):not(:is(.on,[aria-pressed=true],[aria-selected=true])){background:#fff4f1!important;border-color:#edc5b7!important;color:#9a3f32!important}
    html body:not(#shin-rule-a):not(#shin-rule-b) ${chip}:is(.mfx-cchip,.shin-other):is(.on,[aria-pressed=true],[aria-selected=true]){background:#ffe5dc!important;border-color:#ab6655!important;color:#772e24!important;box-shadow:0 2px 0 #e1a191!important}
@media screen {
  html body[data-shin-lesson] {--shin-inner:15px}
  html body[data-shin-lesson] :is(
    .shin-options button,.studio-chip,.chip,.dchip,.masan-frame-chip,.st-chips button,.jx-chips button,.jx-grid button,
    .sw-chip,.sw-opt,.sw-step,.sw-steps button,.sw-top-bar button,.sw-lyrics-head button,.htabs button,.vtabs button,.aptabs button,
    #h2-mood button,#v2-sit button,#v2-lv button,#v2-flav button,
    .character,.sn-b,.np-b,.aib,.shin-back a,.masan-dictate,.mic,.sw-next,.sw-mode-switch,
    .sp-h button,.va button,.vmsg button,.prompt-actions button,.prompt-actions a,.ys-head button,.st-acts button,.fx-act button,
    .rv-nav button,.shin-career-nav button
  ):not(#shin-type-a):not(#shin-type-b):not(#shin-type-c) {
    font-size:var(--shin-inner)!important;font-weight:400!important;
    line-height:1.4!important;max-width:100%;min-width:0;
  }
  html body[data-shin-lesson] :is(.shin-options button,.studio-chip,.chip,.dchip,.masan-frame-chip,.character,#h2-mood button,#v2-sit button)
    :is(b,strong,span):not([aria-hidden=true]) {font-size:inherit!important;font-weight:inherit!important}
  html body[data-shin-lesson] :is(.studio-chip,.chip,.dchip,.masan-frame-chip,.character,.shin-options button,#h2-mood button,#v2-sit button):not(#shin-type-a):not(#shin-type-b) {
    white-space:normal!important;overflow-wrap:anywhere;text-overflow:clip!important;
  }
  html body[data-shin-lesson] :is(label,legend,.masan-field-title,.ys-question,.studio-extra-label,.cfg-title,
    .vsg-h,.st-ql,.fg-l,.sw-label,.sw-ask,.sw-q,.sw-col-tag,.sw-lyrics-title,.st-q>h4,.studio-prompt>h3,.prompt-caption,.sp-h>strong):not(#shin-type-a):not(#shin-type-b):not(#shin-type-c) {
    font-size:var(--shin-inner)!important;font-weight:550!important;line-height:1.45!important;
  }
  html body[data-shin-lesson] :is(textarea,select,input:not([type=hidden],[type=checkbox],[type=radio],[type=range],[type=color],[type=file]),
    pre,#v2-msg,.ys-paper,.prompt-body,.st-pv,.jx-pv,#h2-out,#v2-emp p,.sw-lyrics-text,#song-p,[contenteditable=true]):not(#shin-type-a):not(#shin-type-b):not(#shin-type-c) {
    font-size:var(--shin-inner)!important;font-weight:400!important;line-height:1.55!important;overflow-wrap:anywhere;
  }
  html body[data-shin-lesson] :is(pre,.ys-paper,.prompt-body,.st-pv,.jx-pv,#h2-out,#v2-emp p,#song-p):not(#shin-type-a):not(#shin-type-b)
    :is(span,b,strong,mark,code,p) {font-size:inherit!important;line-height:inherit!important}
  html body[data-shin-lesson] :is(.usecard,.studio-prompt,.studio-choice,.ys-output,.st-box,.sright,.sleft)
    > :is(p,li,.muted,.hint,.sub,.help,.tip):not(#shin-type-a):not(#shin-type-b) {
    font-size:var(--shin-inner)!important;font-weight:400!important;line-height:1.55!important;
  }
  html body[data-shin-lesson] :is(.htabs button.on,#h2-mood button.on,.character.on,.dchip.on,.masan-frame-chip.on,.sw-chip.on) {
    outline:1px solid currentColor;outline-offset:-1px;
  }
  @media(max-width:370px){
    html body[data-shin-lesson] #v-vent #v2-lv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
    html body[data-shin-lesson] #v-vent #v2-lv button{justify-content:center;min-width:0}
  }
  html body[data-shin-lesson] :is(.sw-platforms,.sp-h,.prompt-actions,.shin-extra-ai) {flex-wrap:wrap}
  html body[data-shin-lesson] :is(.sw-platforms,.sp-h,.prompt-actions,.shin-extra-ai) :is(button,a) {white-space:nowrap!important}
}

    .st-flow,#v-vent #v2-tool .formula,[data-shin-flow-note="true"]{display:none!important}

  `;
  document.body.dataset.shinLesson = location.pathname.includes('/career/') ? 'career' : 'practice';
  document.head.append(css);
  let scheduled = false;
  const update = () => {
    scheduled = false;
    // These are static on-screen hints, not selectable steps or prompt contents.
    for(const el of document.querySelectorAll('#view .emoji-output > p.muted,#view .studio-prompt .usecard > p')){
      const t=el.textContent.trim();
      if(!el.querySelector('a,button,input,textarea,select')&&(
        /^① ChatGPT 열기\s*→\s*② .*→\s*③ 프롬프트 붙여넣기\s*→\s*④/.test(t)||
        /^새 프로젝트 만들기\s*→\s*① 지침 붙여넣기\s*→.*② 새 채팅에 첫 대화 입력\s*→\s*③ 결과 검토/.test(t)
      ))el.dataset.shinFlowNote='true';
      else delete el.dataset.shinFlowNote;
    }
    for(const el of document.querySelectorAll(chip)){
      if(/^(기타 · 직접 입력|직접 입력)$/.test(el.textContent.trim()))el.classList.add('shin-other');
    }
  };
  const schedule = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  };
  new MutationObserver(schedule).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['hidden','open']});
  schedule();
})();
