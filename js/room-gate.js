/* 2026.11 강의 자료실 방 비밀번호 창
   - 강사 기기(dubaero_owner)는 묻지 않고 바로 열림
   - 수강생·담당자는 한 번 비밀번호를 맞히면 그 기기에서 90일 동안 바로 열림
   - 비밀번호는 암호화 값(SHA-256)만 저장합니다.
   새 방을 만들면 ROOMS 에 '주소': ['암호화 값'] 을 한 줄 추가하세요. */
(function(){
  var ROOMS={
    '/family/':['27782676119a0706a707ff64a30386cdf9bdea6ef1033726fbd8b36a5a55caff'],
    '/giheung/':['f037893010a61f811555d791a220f2e0aa2b46125428c168b10d14b6abd27fca'],
    '/masan/':['58610cf8357f0868fdd4bee0a42894aadfa6b73a8a2aaac0e8a7459e9fdf3491','43cce5d2f89e9987210baf8b16ac6b75916c5d081c442d51637f7009cea2e8b5'],
    '/masan-course/':['8a2821e1c52d87a61117195ee0a1db64fdc47e244ec0088b68b39fbe59aed275'],
    '/geumjeong/':['22a2fa7d04248931a8853a7714b86546610afd01b2b1841890e979ba7ba6bcae']
  };
  var NAMES={'/family/':'전북특별자치도 가족센터','/giheung/':'용인시기흥장애인복지관','/masan/':'마산여성새로일하기센터','/masan-course/':'마산여성인력개발센터','/geumjeong/':'금정구자원봉사센터'};
  var MASTER=['f3a5d86222eef5c5fb1378be55098057fbd6c7c399e43e1311773b4545ad2269','d2ff28beb6a7e88b09f21b6bb19d403182f66179a16187233c027c682c7d2f6f'];
  var OKD=90*24*60*60*1000, path=location.pathname, key=null;
  Object.keys(ROOMS).forEach(function(k){ if(path.indexOf(k)===0) key=k; });
  if(!key) return;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
  function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2);}).join('');});}
  function open_(){ return ls('dubaero_owner')==='1' || (+ls('room_ok:'+key)||0) > Date.now(); }
  var adm=null; try{adm=new URLSearchParams(location.search).get('admin');}catch(e){}
  if(open_() && !adm) return;

  var root=document.documentElement; root.classList.add('rg-lock');
  var st=document.createElement('style');
  st.textContent='html.rg-lock body>*:not(#rg-gate){display:none!important}'+
  '#rg-gate{position:fixed;inset:0;z-index:2147483000;background:#FAF5E9;display:grid;place-items:center;padding:18px;font-family:"Noto Sans KR","Pretendard",system-ui,sans-serif;letter-spacing:-.01em}'+
  '#rg-gate .rg-box{position:relative;box-sizing:border-box;width:min(400px,100%);background:#fff;border:1px solid #EDE3CE;border-radius:16px;padding:34px 28px 20px;text-align:center}'+
  '#rg-gate h1{font-size:23px;line-height:1.35;color:#17304F;margin:0 0 18px;word-break:keep-all}#rg-gate form{margin:0}'+
  '#rg-gate input{box-sizing:border-box;width:100%;font:inherit;font-size:19px;text-align:center;padding:14px 52px;border:2px solid #866640;border-radius:10px;color:#17304F;background:#fff}'+
  '#rg-gate input:focus{outline:3px solid #E6D6B4;outline-offset:0}#rg-gate input::placeholder{color:#737B84}'+
  '#rg-gate .rg-pw{position:relative;display:block}#rg-gate .rg-eye{position:absolute;right:5px;top:50%;margin-top:-22px;width:44px;height:44px;padding:0;border:0;background:none;color:#6E5231;cursor:pointer;display:grid;place-items:center}#rg-gate .rg-eye[aria-pressed="true"] .eye-off{display:none}'+
  '#rg-gate .rg-x{position:absolute;right:8px;top:6px;width:44px;height:44px;display:grid;place-items:center;font-size:24px;line-height:1;color:#5F6B78;text-decoration:none}'+
  '#rg-gate .rg-m{min-height:1.5em;font-size:15.5px;color:#A8432B;margin-top:10px}';
  (document.head||root).appendChild(st);

  function unlock(){root.classList.remove('rg-lock');var g=document.getElementById('rg-gate');if(g)g.remove();}
  if(adm){ sha(adm).then(function(h){ if(MASTER.indexOf(h)>-1){ ls('dubaero_owner','1'); unlock(); } else if(open_()) unlock(); }); if(open_()){ unlock(); return; } }

  function build(){
    if(!root.classList.contains('rg-lock')||document.getElementById('rg-gate'))return;
    var g=document.createElement('div');g.id='rg-gate';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-labelledby','rg-t');
    g.innerHTML='<div class="rg-box"><a class="rg-x" href="/lectures/" aria-label="닫기">×</a><h1 id="rg-t"></h1>'+
      '<form autocomplete="off"><label for="rg-in" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">비밀번호</label>'+
      '<span class="rg-pw"><input id="rg-in" type="text" placeholder="비밀번호를 입력하세요" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button type="button" class="rg-eye" aria-label="비밀번호 숨기기" aria-pressed="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/><line class="eye-off" x1="3" y1="3" x2="21" y2="21"/></svg></button></span></form>'+
      '<div class="rg-m" aria-live="polite"></div></div>';
    g.querySelector('h1').textContent=NAMES[key]||'강의 자료실';
    document.body.appendChild(g);
    var inp=g.querySelector('input'),msg=g.querySelector('.rg-m');
    var eye=g.querySelector('.rg-eye');eye.addEventListener('click',function(){var show=inp.type==='password';inp.type=show?'text':'password';eye.setAttribute('aria-pressed',show?'true':'false');eye.setAttribute('aria-label',show?'비밀번호 숨기기':'비밀번호 보이기');inp.focus();});
    setTimeout(function(){inp.focus();},50);
    function tryOpen(enter){var v=inp.value.trim();if(!v)return;
      sha(v).then(function(h){if(inp.value.trim()!==v)return;
        if(MASTER.indexOf(h)>-1){ls('dubaero_owner','1');unlock();return;}
        if(ROOMS[key].indexOf(h)>-1){ls('room_ok:'+key,String(Date.now()+OKD));unlock();return;}
        if(enter){msg.textContent='비밀번호가 맞지 않아요.';inp.select();}
      }).catch(function(){msg.textContent='이 화면에서는 확인할 수 없어요. 주소가 https 로 시작하는지 확인해 주세요.';});
    }
    inp.addEventListener('input',function(){msg.textContent='';tryOpen(false);});
    g.querySelector('form').addEventListener('submit',function(e){e.preventDefault();tryOpen(true);});
  }
  if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
