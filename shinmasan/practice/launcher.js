(() => {
  'use strict';
  if (!/^\/shinmasan\/(practice\/|reference\/mind\/)/.test(location.pathname)) return;
  const icons = {"gpt": "<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAGX0lEQVRYhcVYaYwUVRCe5fCGZea9YUFRosHbxB8az2jiHTWaqBnjAdmw21Wzu7hGJITpqiEdYgIxGg0qP4xExWA0BoUY5I9XPBEiEoIXIkIUxQMV8ECuxVRPd091T8/uzAT0JZMQ9vV7X1V9VV/Vy2RaWB0zJh9rCR3LsMwSbrGMA5Zwj2HYZBmfzxPclkEcmfkfVpsh6LOEv1rGg4P9DOHXlvDG/wzZhOnTj7aES2NACPdYhlWG4EXDuCTwoAY6YBnnimGHF12hMNwwrqgCg52WkUaVppnk1nype5JhnG8J9lW9Ce9YwtVigGFcYxhfMIQ9ad+3tCxjObqMYZOAGJKjDMuGpAHD35bwwbzXd1zL4HKeM8E/qBLS33Pl7jMH2d5mGKZYhq0JMHstw2eW8S1D+E0NWMLPbck5rSWAhuABRfyeuoZQ8QLLuDJx8RbDUMzOwna9t93rHGMJugzD5up+2NrBzskNgRKXGxdnWIYPLcGBgEc/SaLUGOB1HW8ZFgUJEYQO/7SEs9P26zXew2MkwZRBqzOeN2JQcNZ1breE39fyBZ/S+yZ6nUflCFxD8EcsawkXCy0yja5CYbhleFUlVN9QyTAQ504U3pn6UMO4NhHO1dkSXpx2bt4tXpon57p65cbneWCoYdyY8bxhtYcw9qsL9/vZxXBJmmWSxcqzP+QYO9MOFeIbxuXKyA/sbOe8Os6ZG+6rMTTr9pxjCHeHqR9YmzEunpEGUC4OiL0qrURIUljGhyuFPJmxcEDo0uH1jNXfGMLzVTTuS6BXHGCYEn00JEB8JXaQ5w2z7IAkVODdnyWLbbl4quxNgN1hyzA91Gxfqap/WxCdObbUe0qVd/BGzKo6AE255/QkQMt4uSH4JPDSPsPwqJSTxHlXWYb1CaBf+BHzjYv4vyCVe6YMNzcLcAx3TTSML6Vk/ZLUuuZ5I/yGg2F7IsleV/+ep2IPC0NuJAvqUAAN449VlYEvbbl4Q47x2kA1JCl2S6EX6UviHO115wzBY1qzw1+ujLdqgK+FMpY8pAEPHpTvNJdCL/mRCdsywu+Mi3ellZls2TlbJDDmfR1J1ULtahagYVwzzp2az9RZ0q1Ywo9UAr5fp8y06RpsCLZFWe63RqFrEwrQAMAl9cApBywOEnB9VGYIFo51uztq98ITypOPhyAm15MZSzheifmiUFtD4KYJgNIFySigGoQdyfvkfMO4IeSvnxM5r390tUjjhkn9/UfGvOhnHO4KuxPR6lYBZgINt4TPRlFzi2fF9jPeX6WEc3dNmC3hQ8lL8l7fOEPwdNjZhFlqCV5uFmBwX290n+tcpvfnqHiCKlXz/f8UooumKs2ck6atIkc+0asHrE3jUixJGFY1A7DiRfitRqlkAkto5ttSAlLubbNcvNMSfBvs2+l3Ol7hiGgH4khLeK+6qCmAoVSKBCvXOrekCPs+KaZSVNObTZwTFmppk6R++YVaWviA6GFv2ShAOVdR6UntwXkqdO/GwcJ2wzgtrdvNzsKTgq5Y95E+P32db5KDokapVUUEOvyDhMvfKPIVB7o+x3C1PrDd6xxjCB8JJcswrjMuXqEMbwqgcs6A6HxqkZTSE3FJ0l7kLA50WaXlckBaqiCcv/hDVaEwPOaRJgBaF+7Qd8RCJU1iBJCci/TfJMuFD36nneQp49601kqWNAmG8L1GAFqC63XTXJOgur2Xdj95mb+nXDxXsltxdYUU7UbmY5HHNIDSC1oCNgz/KM0u1h5ZGYQ2hjKUbMn1MuxcKYNQJmXlZuOFukEIDP5UdzsyDSowETDhnYy79e6NWSbeSfJpsGVkPiZ8LjYfE/5lCT0pHbG9oko1DS5sTjbMtcvzRoSVP7B8qZnZNWqwTyaKtjJScj6WB6Is956YGimCbWp6fFOSS85pyBPSpkuDqbJpa+rzRak3myO4J/584Rv1cb3wy7Jc7I5JaiurMoUFDUH1t98QfCUAZNCpVnsMi+o2eW9JHbqV8VKOwvALLVoCqJ5550UzxyA/w7g8qp31jK4M8RvUN6XMoViiw1KQ5e3Zf4QULwpPVbmx4l3G+Wmc878n4ODRs1qEB/H0IVuWkRIaLMmxzn8OrujzyuTUJiNqwwlxKFbOLV6TwtdaGvjcc+Dwv1enLcSRhvAmw/hMAHZH0GptEW/mGacO9VZYb/0LcICV2bXgPMoAAAAASUVORK5CYII=\" alt=\"\" width=\"22\" height=\"22\">", "gem": "<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAC5UlEQVRYhe3WS08TURTA8as7cSNucCsLPgOURKHM3KlgiBqsEomkUB5CQAzV6KqL3jMFOlPc+gl8LH278ZEobowxRo3yaCnlUVNQLG3nTkk4ZiAQgmlAoPQu+CdnNcnkl5ncByH7CZTH++XYLfhcRETtKhtRPL5hSkStG0Zv9PhGPETUOiD0oAtG7xERa/VOFbRBeKGDjSV7A58OE9Fy+SbqWyCC7RDGDgg5iWhdZpNPmiCKFrKNhR8RkapXY2UNbGqpESZxDQnj5USIEA+ch9i7epjBBpjGdcj31rN888gZFm+tgzg64SduRLphvDmvuGrfnK2WzfGzMItZkGarb+JEXnBV/vliB5uP1cBvrIVfmA3pYtGYyx8p3lNcBSTKK1kyJkMCHfAHN0M2sYnZZl+4IucwrxcP2v2pTruaNO1qEu2QxC0jIWq2sIkO6x05wcl+wy71pT9W+VO4PGoKt4FEN4t8bVPD1buCojoelQaMFqnfeCP1Gyj1p1HqS+NOkS0rm/nrTjbmvuKPFG4ZdErjJUrQdFLNVKnGX8iaYcoBjvKAsTy7jWxfORbNLhh93uMbVnvhu/Om+q0k+xcLmnElaKKim0it0fjy5BrZCSHshlG8xkbQw37EswKVQQuYwXwie9hIfPNfrJugBM1nVOM810gXi3I3RJ62Q4hZt6BOdSz7L95YjR8LHbrZLOvmq91GXmTTLy+xyaZGb/gI2Y2UwUyZrPGhHSPZ7IdzEK8kucjaZJWA0b6d1a2weV4N820526jXR7W0jQZ47D+QcQkSJ8leVhU0ireEhNSM7DOOk3xEtbRNDhg8OzJpVKnpMpLPJM1wZ184houIENX423+QfcaQEFd+K0nPlNKAsbSG7E8v0b60jYiUrJuPVzdzacB4SESLauaF1WNRDvA6Ilqn72CBovEFWeeJUh0PERGjOr9PNX6XiJqiZ65TnfcSUXMEF6kSXJSIqNlvY5E1+XbsR9b1FxJnSHZ4H2XcAAAAAElFTkSuQmCC\" alt=\"\" width=\"22\" height=\"22\">", "claude": "<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAADWElEQVRYhdVZvWsUQRRfFMXCTxArjaLY2CjcvrckJEZUrESx2HnxLEz8+g/EMqQxGhtJpdiFgJrCHBJu5kxxCFFQYxobLSQhRdTmGvU8G5W3d0l252Zze3t7snkwsOzOvN9v3te9mbOshEQS3lSEf3nws5U2UQI/LRPk5/8KLoV9WhK+VALGiueP7jQThIVVgrBgmsNrWQfrYp2JkJu9kdmkBJR87huPS1ASjvvmlFh3ywQn3CObFUHZR/CPIrurWYKK7K7q2tocgjLrbplgDXxkVbGn/P3goLUhKkGeKwnfaDruWklJ7lzXNiVwKQAgnIGoBJWLV/xrpYBv025mh5WkSAHXNJCv+Uu4vRFB0+byhFdjkeCgLV7u3WL6xm5ShG+DJHG4EUEp8E7Q8jinh8eyMHZo4nDaV7MVylLAPb91wgMdf7+46BwOIzidtQ8qwoqfYEHAcV0vYzGml4wCSsYSpAQUdReyW/XdSoFPAvMIJsMIKgE5be5j3SuMwVhBK0PRRHAsmGWrGSsJe3y73SsF/ghYhfCMTrDQhyc1PeWpbOf+lY0S9rBuI6aAsTqCU9nuXVxINReu1D623LSb6ahaEYa07x+UgHkfwLz3LuiRIc/tbqaDdYXiEI4zF2McehYSNkiBr0KsWeagL1zo3CMFLgaUuzhjeq4l0+Lzs5ndiuCWJPhu0i0JZvOu0x1KrC42CPrrap8PsNAH933vKlNZOCYJR3nwsz85eK6+IV9WLzFWWGavKVzDamWiYibqPFQEDyQ5J/S1/M775s0xeQMrrJsxrFYlT5lDnK0GkEeN1vIcgzsnWWfLxOqJwilf8FdMljNbsuoBXss64nTCH6XAz5EHwQzHmRVRavE50wyGx4k785D4aDg4GazoRhiNi5N+gjKWizGGiyGei1OfJOu6zOTSWqgH0/xTlxc2KMLXLTUL1HyzwK3Xms1C6tstFbFhVWTvU4Q/4zSskpwDsRvWqC2/InyqxdCzsJZfz3y2XOyWv12HJingVyKHpijHTinwnea22xGOncOaxecmXHdj08fORqJcuB7n4F50e7fq5YrdaiUp3u0A4Rft16A/8tWHcAbaevVRjY+EL48EjCRCLvXXb7Npv8BM/RXwurhEtyJIu/6G+AfWAXcWMJn7zAAAAABJRU5ErkJggg==\" alt=\"\" width=\"22\" height=\"22\">"};
  const names = {gpt:'ChatGPT',gem:'제미나이',claude:'클로드'};
  const urls = {gpt:'https://chatgpt.com/',gem:'https://gemini.google.com/app',claude:'https://claude.ai/new'};
  const hosts = {'chatgpt.com':'gpt','gemini.google.com':'gem','claude.ai':'claude'};
  const brand = s => /chat\s*gpt|챗\s*gpt/i.test(s) ? 'gpt' : /제미나이|gemini/i.test(s) ? 'gem' : /클로드|claude/i.test(s) ? 'claude' : '';
  const src = url => {try{return hosts[new URL(url).hostname] || '';}catch{return '';}};
  const buttons='button,a[href]';
  const rows='.prompt-actions,.studio-actions,.learn-top-actions,.st-acts.sttop,.jx-acts,.sp-h,#sw-p5,.bar,.lift-acts';
  const generated=/\/tools\/(generate|photo)\.html$/.test(location.pathname);
  const rootPractice=/\/practice\/(?:index\.html)?$/.test(location.pathname);
  const format = function(raw) {return typeof raw==='string' ? raw.trim() : '';};
  const reply = (el, text) => {
    let group=el?.closest(rows) || el?.parentElement;
    if(!group) return;
    let n=group.nextElementSibling;
    if(!n?.matches('.shin-ai-feedback')){
      n=document.createElement('p');n.className='shin-ai-feedback';n.setAttribute('role','status');
      group.after(n);
    }
    n.textContent=text;
  };
  function textOf(node){return format(node?.value ?? node?.innerText ?? node?.textContent);}
  function draft(el){
    if(!el) return '';
    const ref=el.closest('.st-acts.sttop');
    if(ref) return textOf(document.getElementById('st-pv'));
    if(generated&&el.closest('.bar')&&typeof CUR==='function'){
      const t=CUR();
      return format(typeof plain==='function'?plain(t):t);
    }
    const region=el.closest('.studio-prompt,.det');
    if(region){
      // The project opener always takes the current instruction, not the separate first conversation.
      const raw=region.querySelector('textarea.studio-live,textarea.ys-paper,#prompt,pre[aria-label="현재 프롬프트"],.emoji-output pre,.prompt-body,pre.prompt');
      // The project editor mirrors each edit into the instruction preview while editing.
      return textOf(raw);
    }
    return '';
  }
  function legacyCopy(t){
    const before=document.activeElement, field=document.createElement('textarea');
    field.value=t;field.readOnly=true;field.style.cssText='position:fixed;opacity:0;left:0;top:0;width:1px;height:1px;font-size:16px';
    document.body.append(field);field.focus({preventScroll:true});field.select();field.setSelectionRange(0,t.length);
    try{return document.execCommand('copy');}catch{return false;}finally{field.remove();before?.focus?.({preventScroll:true});}
  }
  let lastControl=null;
  function launch(ai,t,el) {
    if(!urls[ai]) return false;
    t=format(t);
    if(!t){reply(el,'아직 가져갈 문장이 없어요. 실습에서 항목을 먼저 골라 주세요.');return true;}
    let copied=false, pending;try{copied=legacyCopy(t);}catch{}
    if(!copied)try{pending=navigator.clipboard?.writeText(t);}catch{}
    // Do not use ChatGPT's ?q=. It can submit as soon as the page loads.
    // Opening the clean destination never includes the person's draft in the URL.
    const a=document.createElement('a');a.href=urls[ai];a.target='_blank';a.rel='noopener noreferrer';a.hidden=true;document.body.append(a);a.click();a.remove();
    const project=location.hash==='#project'&&el?.closest('[aria-label],.prompt-actions');
    const message=ok=>reply(el,ok
      ? (project?'프로젝트 지침을 복사했어요. 프로젝트 설정 → 지침에서 붙여넣으세요.':names[ai]+'를 열고 문장을 복사했어요. 열린 입력창에 붙여넣고 확인한 뒤 보내세요.')
      :'자동 복사가 막혔어요. 이 실습에서 ‘복사’를 누르거나 문장을 직접 복사한 다음 붙여넣으세요.');
    if(pending) pending.then(()=>message(true),()=>message(false));else message(copied);
    return true;
  }
  window.shinNativeAI=(target,prompt)=>{
    const a=urls[target]?target:src(target);
    if(!a) return false;
    return launch(a,prompt,lastControl||document.activeElement);
  };
  function provider(el){
    if(el.dataset.shinLaunch) return el.dataset.shinLaunch;
    if(el.closest('.st-acts.sttop')&&['gpt','gem'].includes(el.dataset.sto))return el.dataset.sto;
    const text=el.textContent.trim();
    if(['song-gem','sw-act-gem','h2-gem','s-gem2'].includes(el.id))return 'gem';
    if(['gpt','gem'].includes(el.dataset.p)||['gpt','gem'].includes(el.dataset.h)||['gpt','gem'].includes(el.dataset.v)||['gpt','gem'].includes(el.dataset.s))return el.dataset.p||el.dataset.h||el.dataset.v||el.dataset.s;
    if(el.id==='t-gpt'||el.id==='h-gpt'||el.id==='h2-gpt'||el.id==='s-gpt'||el.id==='s-gpt2'||el.id==='m-gpt')return 'gpt';
    if(!el.closest(rows)||!text||text.length>38||/도움말|공식|사용법|다운로드|카카오톡/.test(text))return '';
    if(el.tagName==='A') return src(el.href);
    if((rootPractice||generated||/열기|받기|가져가기|다듬기/.test(text))&&!el.closest('.studio-choice'))return brand(text);
    return '';
  }
  const paint=(el,ai)=>{
    if(el.dataset.shinAi) return;
    el.dataset.shinAi=ai;
    // Replace any generic AI icon with the same artwork already used in the app guide.
    el.querySelectorAll(':scope > .aibic,:scope > .lgo,:scope > .ai-ic').forEach(n=>n.remove());
    const s=document.createElement('span');s.className='shin-ai-mark';s.setAttribute('aria-hidden','true');s.innerHTML=icons[ai];el.prepend(s);
    if(/^(ChatGPT|제미나이|Claude|클로드)$/.test(el.textContent.trim()))el.append(document.createTextNode(' 열기'));
  };
  const set = new Set();
  function scan() {
    for(const el of document.querySelectorAll(buttons)){
      const a=provider(el);
      if(a){paint(el,a);if(el.closest(rows))set.add(el.closest(rows));}
    }
    for(const row of set){
      if(!row.isConnected){set.delete(row);continue;}
      // Add missing destinations only to rows that have an actual, locally readable live draft.
      if(!row.matches('.prompt-actions,.st-acts.sttop')||!draft(row))continue;
      for(const a of Object.keys(urls)){
        if([...row.querySelectorAll(buttons)].some(el=>provider(el)===a))continue;
        const b=document.createElement('button');b.type='button';b.className=row.classList.contains('st-acts')?'s':'btn';b.textContent=names[a]+' 열기';b.dataset.shinLaunch=a;paint(b,a);
        const firstOther=row.querySelector('.ys-edit,[role=status],[aria-live]');row.insertBefore(b,firstOther||null);
      }
    }
  }
  window.addEventListener('click', e=>{
    const el=e.target instanceof Element&&e.target.closest(buttons);
    if(!el) return;
    const a=provider(el);
    if(!a) return;
    lastControl=el;setTimeout(()=>{if(lastControl===el)lastControl=null;},0);
    if(rootPractice||generated||el.closest('.st-acts.sttop')||el.dataset.shinLaunch){
      e.preventDefault();e.stopImmediatePropagation();
      launch(a,draft(el),el);
    }
  },true);
  const styles=document.createElement('style');
  styles.textContent=`
  [data-shin-ai]{white-space:normal}
  [data-shin-ai] .shin-ai-mark,[data-shin-ai] .shin-ai-mark *{pointer-events:none}
  [data-shin-ai] .shin-ai-mark{display:inline-flex;vertical-align:-.2em;margin-right:.38em;width:1.13em;height:1.13em;flex:none}
  [data-shin-ai] .shin-ai-mark :is(img,svg){width:100%;height:100%;display:block;object-fit:contain}
  [data-shin-ai]>.aibic{display:none!important}
  .shin-ai-feedback{white-space:normal;overflow-wrap:anywhere;line-height:1.48;margin:.45em 0 .55em;padding:.44em .68em;color:#17503e;border-left:3px solid #71a98c;background:#eef8f2}
  .prompt-actions,.st-acts.sttop,.bar,.jx-acts{flex-wrap:wrap}
  `;
  document.head.append(styles);
  scan();let scheduled=false;
  new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;scan();});}}).observe(document.body,{childList:true,characterData:true,subtree:true});
})();
