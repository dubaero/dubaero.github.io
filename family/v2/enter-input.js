/* 2026.12.03 가족센터 v2 · 엔터 한 칸 입력 개편 (v2: 오른쪽 입력칸에 왼쪽 항목 줄과 맞춘 연한 가로줄)
   - 왼쪽 항목 라벨 + 오른쪽 하나의 큰 textarea(엔터로 줄바꿈) + 가상 예시 넣기
   - 계획서·일지 공통 구조, 오른쪽 상단 서식 보기 / 결재란·서명란 / 항목 빼기·추가
   - dubaero.kr/family/v2/ 전용 (홈·/lectures/·/family/ v1은 건드리지 않음) */
(function () {
  'use strict';
  if (window.__v2enter) return;
  window.__v2enter = 1;

  /* ---------------- 스타일 ---------------- */
  var CSS = [
    '.view:has(.mfx-left){grid-template-columns:minmax(0,46%) minmax(0,1fr)}',
    '.view:has(.mfx-info):not(:has(.mfx-left)){grid-template-columns:minmax(0,40%) minmax(0,1fr)}',
    '.mfx-left{min-width:0}',
    '.mfx-info{border:1px solid #D5E5DA;border-radius:12px;background:#fff;overflow:hidden;margin:2px 0 8px}',
    '.mfx-ih{display:flex;align-items:center;gap:8px;padding:7px 10px;background:#F2F9F4;border-bottom:1px solid #DFEDE3}',
    '.mfx-ih .ic{width:24px;height:24px;flex:none;border-radius:8px;background:#2F6B56;color:#fff;display:grid;place-items:center}',
    '.mfx-ih .ic svg{width:15px;height:15px}',
    '.mfx-ih b{font-size:15px;color:#1F7268;letter-spacing:-.5px;white-space:nowrap}',
    '.mfx-ih .tip{font-size:12.5px;color:#6B7A74;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
    '.mfx-demo{margin-left:auto;flex:none;border:0;background:linear-gradient(180deg,#F3A873,#E07A2E);color:#fff;font-weight:800;font-size:13.5px;border-radius:999px;padding:6px 13px;box-shadow:0 1px 4px rgba(224,122,46,.35);letter-spacing:-.3px;cursor:pointer}',
    '.mfx-demo:hover{filter:brightness(1.06)}',
    '.mfx-it{width:100%;border-collapse:collapse;table-layout:fixed}',
    '.mfx-it th{width:104px;height:30px;text-align:left;vertical-align:middle;padding:0 9px;font-size:13.5px;font-weight:800;color:#2F6B56;background:#F8FBF9;border-bottom:1px solid #E9F1EB;letter-spacing:-.4px;white-space:nowrap;box-sizing:border-box;overflow:hidden}',
    '.mfx-it tr:last-child th{border-bottom:0}',
    '.mfx-it td.v{position:relative;padding:0;vertical-align:top;background:#fff}',
    '.mfx-it td.v:focus-within{background:#FFFDF6}',
    '.mfx-it .v2rl{position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none;z-index:0;overflow:hidden}',
    '.mfx-it .v2rl i{position:absolute;left:0;right:0;height:1px;background:#E8ECE9;font-style:normal;line-height:0}',
    '.mfx-it td.v:focus-within .v2rl i{background:#E6EBE7}',
    '.mfx-it textarea{display:block;position:relative;z-index:1;width:100%;border:0;outline:0;resize:none;overflow:hidden;background:transparent;font-family:inherit;font-size:14px;line-height:30px;padding:0 10px;color:#263331;letter-spacing:-.3px;box-sizing:border-box}',
    '.mfx-qh{display:flex;align-items:center;gap:7px;margin:9px 0 5px}',
    '.mfx-qh .n{width:21px;height:21px;flex:none;border-radius:7px;background:var(--c,#2F6B56);color:#fff;font-size:12.5px;font-weight:900;display:grid;place-items:center;letter-spacing:0}',
    '.mfx-qh b{font-size:15px;letter-spacing:-.5px;color:#263331}',
    '.mfx-qh .h{margin-left:auto;font-size:12.5px;color:#8a9692;letter-spacing:-.3px;white-space:nowrap}',
    '.mfx-left .chips{gap:4px}',
    '.mfx-left .chip{font-size:14px;padding:4px 8px;border-radius:8px}',
    '.mfx-q{margin:0 0 10px;padding:8px 10px 10px;border:1px solid #E3EBE6;border-radius:12px;background:#fff}',
    '.mfx-q1{margin:0 0 10px;padding:8px 10px 10px;border:1px solid #E3EBE6;border-radius:12px;background:#fff}',
    '.mfx-q1 .mfx-qh{margin:0 0 6px}',
    '.mfx-yel{margin:7px 0 0;padding:7px 9px 9px;border:1px solid #E6EDE8;border-radius:10px;background:#F6F9F7}',
    '.mfx-yh{display:flex;align-items:center;gap:6px;margin:0 0 6px}',
    '.mfx-yh .dot{width:7px;height:7px;border-radius:2px;background:#2F6B56;flex:none}',
    '.mfx-yh b{font-size:13.5px;font-weight:900;color:#1F5A47;letter-spacing:-.4px}',
    '.mfx-yh small{margin-left:auto;font-size:12px;color:#6B7A74;font-weight:700;letter-spacing:-.3px}',
    '.mfx-yel .chip{background:#fff;border-color:#E2E8E4;color:#3D4B45}',
    '.mfx-yel .chip:hover{border-color:#B9D3C6;background:#FBFDFC}',
    '.mfx-yel .chip.on{background:#F0F7F3;border-color:#2F6B56;color:#17503E;box-shadow:0 0 0 2px rgba(47,107,86,.09)}',
    '.mfx-custom{width:100%;box-sizing:border-box;border:1px solid #D7E2DC;border-radius:8px;background:#fff;padding:6px 9px;font:inherit;font-size:14px;color:#263331}',
    '.mfx-q2{margin:0 0 10px;padding:8px 10px 10px;border:1px solid #E3EBE6;border-radius:12px;background:#fff}',
    '.mfx-q2 .mfx-qh{margin:0 0 6px}',
    '.mfx-q2 .chip{background:#fff;border-color:#E2E8E4}',
    '.mfx-cond{margin-top:10px;padding:8px 9px 9px;border:1px solid #E6EDE8;border-radius:10px;background:#F8FBF9;display:grid;gap:6px}',
    '.mfx-log{margin-top:8px;padding:8px 9px 9px;border:1px solid #E6EDE8;border-radius:10px;background:#F8FBF9;display:grid;gap:6px}',
    '.mfx-mini{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.mfx-mini>b{flex:none;width:66px;font-size:12.5px;font-weight:800;color:#2F6B56;letter-spacing:-.3px;text-align:left}',
    '.mfx-log .mfx-mini>b{color:#1F5A47}',
    '.mfx-mini .chips{flex:1}',
    '.mfx-cond .chip:not(.on),.mfx-log .chip:not(.on){background:#fff}',
    '.mfx-mini select{border:1px solid #DDE8E0;border-radius:8px;background:#fff;color:#263331;font:inherit;font-size:13.5px;padding:5px 8px;max-width:100%}',
    '.mfx-rtabs{display:flex;align-items:center;gap:6px;padding:10px 14px 0;flex:none;flex-wrap:wrap}',
    '.mfx-rt{border:1px solid #DDE8E0;background:#F7FBF8;color:#4B5B55;border-radius:999px;padding:6px 13px;font:inherit;font-size:14px;font-weight:800;letter-spacing:-.4px;cursor:pointer}',
    '.mfx-rt:hover{border-color:#BBD8C6;color:#1F7268}',
    '.mfx-rt.on{background:#2F6B56;border-color:#2F6B56;color:#fff;box-shadow:0 1px 4px rgba(47,107,86,.28)}',
    '.mfx-rtip{margin-left:auto;font-size:12.5px;color:#8a9692;letter-spacing:-.3px}',
    '.mfx-panel{padding:9px 14px 11px;flex:none;background:#FCFDFC;border-bottom:1px solid var(--line)}',
    '.mfx-ph{display:flex;align-items:baseline;gap:8px;margin-bottom:7px;flex-wrap:wrap}',
    '.mfx-ph b{font-size:14px;color:#1F7268;letter-spacing:-.4px}',
    '.mfx-ph span{font-size:12.5px;color:#8a9692;letter-spacing:-.3px}',
    '.mfx-xp{display:grid;gap:7px;border:1px solid #E1EDE6;border-radius:10px;background:#fff;padding:9px 11px}',
    '.mfx-xp .dt-r b{color:#2F6B56;min-width:46px}',
    '.mfx-xp .dlab input{width:64px}',
    '.mfx-xp input[type=checkbox]{accent-color:#2F6B56;width:15px;height:15px}',
    '.mfx-xp input#v2add{width:210px;border:1px solid var(--line);border-radius:8px;padding:5px 8px;font:inherit;font-size:14px}',
    '.mfx-xp .dchip{cursor:pointer}',
    '.mfx-cchip{border-style:dashed!important;color:#1F7268}',
    '.mfx-cchip.on{background:#2F6B56!important;border-color:#2F6B56!important;color:#fff!important;border-style:solid!important}',
    '.mfx-yel .mfx-cchip{color:#7C4A06}',
    '.mfx-grp{min-width:0}',
    '.mfx-mini .mfx-grp{flex:1}',
    '.mfx-ci{display:flex;align-items:center;gap:4px;margin:5px 0 1px;width:100%}',
    '.mfx-ci input{flex:1;min-width:0;border:1px solid #BBD8C6;border-radius:8px;background:#fff;padding:6px 9px;font:inherit;font-size:14px;color:#263331;box-sizing:border-box}',
    '.mfx-ci input:focus{outline:2px solid #BBD8C6;outline-offset:0}',
    '.mfx-cix{flex:none;border:1px solid #DDE8E0;background:#fff;border-radius:8px;width:28px;height:30px;line-height:1;font-size:17px;color:#8a9692;cursor:pointer}',
    '.mfx-cix:hover{color:#B5553A;border-color:#E8B4A8}',
    '@media (max-width:900px){.view:has(.mfx-left),.view:has(.mfx-info):not(:has(.mfx-left)){grid-template-columns:1fr}.mfx-ih .tip{display:none}.mfx-it th{width:88px;font-size:13px;padding:0 7px}.mfx-mini>b{width:56px;font-size:12px}}',
    /* ---- 2026.11.30 글자 크기 상향: 자동 1px 축소를 끄고, 화면 전체에서 작게 보이던 글자를 키움 ---- */
    '.view:has(.mfx-left){grid-template-columns:minmax(0,48%) minmax(0,1fr)}',
    '.mfx-ih .tip{font-size:13.5px}',
    '.mfx-it th{font-size:14.5px}',
    '.mfx-it textarea{font-size:15px}',
    '.mfx-qh .n{font-size:13px;min-width:22px;height:22px}',
    '.mfx-qh .h{font-size:13.5px}',
    '.mfx-left .chip{font-size:15.5px;padding:5px 11px}',
    '.mfx-yh b{font-size:14.5px}',
    '.mfx-yh small{font-size:13px}',
    '.mfx-custom{font-size:15px}',
    '.mfx-mini>b{font-size:13.5px}',
    '.mfx-mini select{font-size:14.5px}',
    '.mfx-rt{font-size:15px}',
    '.mfx-rtip{font-size:13.5px}',
    '.mfx-ph b{font-size:15px}',
    '.mfx-ph span{font-size:13.5px}',
    '.mfx-xp input#v2add{font-size:15px}',
    '.mfx-ci input{font-size:15px}',
    '@media (max-width:900px){.view:has(.mfx-left){grid-template-columns:1fr}.mfx-it th{font-size:13.5px}.mfx-mini>b{font-size:13px}}'
  ].join('\n');
  if (document.head) {
    var st = document.createElement('style');
    st.id = 'v2enter-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------------- 자료 ---------------- */
  var INFO = {
    plan: { title: '프로그램 정보 입력', sub: '왼쪽 항목 순서대로 엔터 치며 한 칸에 입력' },
    msg: { title: '문자에 넣을 정보', sub: '왼쪽 항목 순서대로 엔터 치며 한 칸에 입력' },
    promo: { title: '홍보에 넣을 정보', sub: '왼쪽 항목 순서대로 엔터 치며 한 칸에 입력' },
    gen: { title: '내가 아는 정보', sub: '모르면 비워 두세요' }
  };
  var ROWS = {
    plan: [['프로그램명', 'pname'], ['행사 일시', 'date'], ['장소', 'place'], ['모집 기간', 'recruit'],
      ['참여 인원', 'people'], ['재료·준비물', 'prep'], ['예산', 'pbud'], ['신청 방법', 'apply'],
      ['활동 내용', 'act'], ['담당자', 'staff'], ['전화번호', 'tel']],
    msg: [['일시', 'date'], ['장소', 'place'], ['준비물', 'prep'], ['담당자', 'staff'], ['전화번호', 'tel'], ['덧붙일 말', 'madd']],
    promo: [['프로그램명', 'pname'], ['행사 일시', 'date'], ['장소', 'place'], ['대상·인원', 'people'],
      ['모집 기간', 'recruit'], ['신청 방법', 'apply'], ['문의 전화', 'tel'], ['주요 내용·핵심', 'act']]
  };
  var EX = {
    plan: { pname: '문화예술 체험교실', date: '12월 5일(금) 오후 2시~4시', place: '가족센터 3층 교육실', recruit: '11월 24일 ~ 12월 2일', people: '참여 가족 8가족 · 진행자 2명', prep: '도화지·색연필·붓', pbud: '재료비 20,000원', apply: '가족센터 홈페이지 신청', act: '직접 재료를 고르고 작품을 완성해요', staff: '담당 사회복지사', tel: '063-000-0000' },
    msg: { date: '12월 5일(금) 오후 2시', place: '가족센터 3층 교육실', prep: '편한 옷, 개인 물병', staff: '담당 사회복지사', tel: '063-000-0000', madd: '참석이 어려우면 미리 연락 주세요' },
    promo: { pname: '문화예술 체험교실', date: '12월 5일(금) 오후 2시~4시', place: '가족센터 3층 교육실', people: '참여 가족 8가족', recruit: '11월 24일 ~ 12월 2일', apply: '가족센터 홈페이지 신청', tel: '063-000-0000', act: '참여 가족과 색을 고르고 작품을 완성했어요' },
    gen: { name: '문화예술 체험교실', date: '12월 5일(금) 오후 2시', place: '가족센터 3층 교육실', tel: '063-000-0000', people: '참여 가족 8가족', apply: '가족센터 홈페이지 신청', act: '색을 고르고 작품을 완성했어요', pname: '문화예술 체험교실' }
  };
  var SS = ['1회', '4회기', '8회기', '12회기', '연중'];
  var EFF = ['가족과 대화 늘리기', '양육 자신감 높이기', '돌봄 부담 줄이기', '이웃·지역 관계 넓히기', '자존감·성취감', '정서 안정', '생활 안정'];

  function svgDoc() { try { return sv('doc', 15); } catch (e) { return ''; } }

  /* ---------------- 한 칸 입력 표 ---------------- */
  function v2table(view, rows, opts) {
    rows = rows || ROWS[view] || ROWS.plan;
    opts = opts || {};
    var info = INFO[view] || INFO.plan;
    var title = opts.title || info.title, sub = opts.sub || info.sub;
    var keys = rows.map(function (r) { return r[1]; });
    var txt = keys.map(function (k) { return String(S[k] == null ? '' : S[k]).replace(/\s*\n\s*/g, ' '); }).join('\n');
    var h = rows.length * 30;
    var head = '<div class="mfx-ih"><span class="ic">' + svgDoc() + '</span><b>' + esc(title) + '</b>' +
      '<span class="tip">' + esc(sub) + '</span>' +
      '<button type="button" class="mfx-demo" onclick="v2demo(\'' + esc(view) + '\')">가상 예시 넣기</button></div>';
    var body = rows.map(function (r, i) {
      if (i === 0) {
        return '<tr><th>' + esc(r[0]) + '</th><td class="v" rowspan="' + rows.length + '">' +
          '<div class="v2rl" aria-hidden="true"></div>' +
          '<textarea id="v2ta" data-v="' + esc(view) + '" data-keys="' + esc(keys.join(',')) + '"' +
          ' oninput="v2in(this)" spellcheck="false" aria-label="' + esc(title) + '"' +
          ' style="height:' + h + 'px">' + esc(txt) + '</textarea></td></tr>';
      }
      return '<tr><th>' + esc(r[0]) + '</th></tr>';
    }).join('');
    return '<div class="mfx-info" data-v="' + esc(view) + '">' + head +
      '<table class="mfx-it"><tbody>' + body + '</tbody></table></div>';
  }

  function v2in(ta) {
    var keys = (ta.dataset.keys || '').split(',').filter(Boolean);
    var lines = String(ta.value).split('\n');
    keys.forEach(function (k, i) { S[k] = String(lines[i] == null ? '' : lines[i]).replace(/[ \t]+$/, ''); });
    if (keys.indexOf('pname') > -1) S.name = S.pname || '';
    save();
    v2sync(ta);
    if (window.RIGHT) RIGHT();
  }

  /* ---------------- 가상 예시 ---------------- */
  function v2demo(view) {
    var ex = EX[view] || {};
    var ta = document.getElementById('v2ta');
    var keys = ta && ta.dataset.keys ? ta.dataset.keys.split(',') : [];
    keys.forEach(function (k) { if (ex[k] != null) S[k] = ex[k]; });
    if (view === 'plan') {
      var b = -1;
      try { b = BIZ.findIndex(function (x) { return x.n === '성인 평생교육·여가'; }); } catch (e) { b = -1; }
      if (b > -1) {
        S.b = b;
        var pi = BIZ[b].p.findIndex(function (x) { return /평생교육/.test(BIZ[b].n) && /Art Class/.test(x); });
        S.p = pi > -1 ? pi : 0;
      }
      S.qt = 2; S.qm = 2; S.gd = 0; S.ss = 1; S.qh = 2; S.qe = [0, 1]; S.rc = 0; S.cg = [0, 2]; S.nx = 0;
      try {
        var gg = GG(B());
        var gi = gg.indexOf('여가 활용 능력');
        S.gg = gi > -1 ? gi : 0;
        var dk = KDEF[itype(BN(), P())] || '평생교육 수업';
        var ki = KN.indexOf(dk);
        S.kd = ki > -1 ? ki : 0;
      } catch (e) { }
    }
    if (view === 'promo') { S.wi = [0]; S.md = 0; S.ln = 1; }
    save();
    render();
    toast('가상 예시를 넣었어요 · 그대로 고쳐 쓰세요');
  }

  /* ---------------- 줄 맞춤 ---------------- */
  var MIR = null;
  function v2sync(ta) {
    ta = ta || document.getElementById('v2ta');
    if (!ta) return;
    var tbl = ta.closest ? ta.closest('.mfx-it') : null;
    if (!tbl) return;
    var ths = Array.prototype.slice.call(tbl.querySelectorAll('th'));
    if (!MIR) {
      MIR = document.createElement('div');
      MIR.id = 'v2mirror';
      MIR.setAttribute('aria-hidden', 'true');
      MIR.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;';
      document.body.appendChild(MIR);
    }
    var cs = getComputedStyle(ta);
    var w = ta.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    if (!w || w <= 0) return;
    MIR.style.width = w + 'px';
    MIR.style.whiteSpace = 'pre-wrap';
    MIR.style.overflowWrap = 'break-word';
    MIR.style.wordBreak = 'break-word';
    MIR.style.fontFamily = cs.fontFamily;
    MIR.style.fontSize = cs.fontSize;
    MIR.style.fontWeight = cs.fontWeight;
    MIR.style.fontStyle = cs.fontStyle;
    MIR.style.letterSpacing = cs.letterSpacing;
    MIR.style.lineHeight = '30px';
    var lines = String(ta.value).split('\n');
    var total = 0;
    lines.forEach(function (ln, i) {
      MIR.textContent = ln || 'X';
      var h = Math.max(30, Math.round(MIR.offsetHeight / 30) * 30);
      total += h;
      if (ths[i]) ths[i].style.height = h + 'px';
    });
    for (var i = lines.length; i < ths.length; i++) { ths[i].style.height = '30px'; total += 30; }
    ta.style.height = total + 'px';
    v2rules(tbl, ths);
  }

  /* 오른쪽 칸에 왼쪽 항목 줄과 똑같은 위치로 아주 연한 가로줄을 긋습니다.
     왼쪽 th의 실제 높이(줄바꿈으로 늘어난 높이 포함)를 그대로 더해 가며 그리므로
     글이 두 줄로 넘어가도 오른쪽 줄이 어긋나지 않습니다. */
  function v2rules(tbl, ths) {
    var layer = tbl.querySelector('.v2rl');
    if (!layer) return;
    var y = 0, html = '';
    for (var i = 0; i < ths.length; i++) {
      y += (ths[i].offsetHeight || 30);
      /* 왼쪽 마지막 줄은 아래 테두리가 없으므로 오른쪽도 긋지 않습니다 */
      if (i < ths.length - 1) html += '<i style="top:' + y + 'px"></i>';
    }
    layer.innerHTML = html;
  }

  /* ---------------- 공통 ---------------- */
  function qh(n, color, text, hint) {
    return '<div class="qb' + (n % 2 === 0 ? ' qb-o' : '') + '"><i>' + n + '</i><b>' + text + '</b>' +
      (hint ? '<em>' + hint + '</em>' : '') + '</div>';
  }
  function pn() { return String(V('pname') || P()); }
  function v2xt(i) { S.xt = i; save(); if (window.RIGHT) RIGHT(); }
  function v2sign(v) { sgc().sign = !!v; save(); if (window.RIGHT) RIGHT(); }
  function v2rowHide(key, l) { hideRow(key, l); }
  function v2addRow(key) {
    var el = document.getElementById('v2add');
    var v = el && el.value ? el.value.trim() : '';
    if (!v) return;
    S.add = S.add || {};
    v.split(',').map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (x) {
      S.add[key] = S.add[key] || []; S.add[key].push(x);
    });
    save(); if (window.RIGHT) RIGHT();
  }
  function v2restore(key) { restoreRows(key); }
  function v2kd(v) { S.kd = +v; save(); render(); }
  function v2pickBiz(i) {
    var old = B() ? B().n : '', oldP = String(S.pname || '');
    var b = BIZ[i];
    var auto = !oldP || (BIZ.some(function (x) { return x.n === oldP; })) || oldP === (b.p[0] || '');
    S.b = i; S.p = 0;
    if (b.n !== '기타') {
      var nm = b.p[0] || '';
      if (auto || oldP === old) { S.pname = nm; S.name = nm; }
      try { var ki = KN.indexOf(KDEF[itype(b.n, nm)] || '만들기'); if (ki > -1) S.kd = ki; } catch (e) { }
    }
    save(); render();
  }
  function v2pickProg(i) {
    var b = B(); var nm = b.p[i] || '';
    S.p = i;
    var oldP = String(S.pname || '');
    if (!oldP || b.p.indexOf(oldP) > -1) { S.pname = nm; S.name = nm; }
    try { var ki = KN.indexOf(KDEF[itype(b.n, nm)] || '만들기'); if (ki > -1) S.kd = ki; } catch (e) { }
    save(); render();
  }

  /* ---------------- 직접 입력 칩 ---------------- */
  /* 모든 선택 칩 그룹 끝에 '직접 입력' 칩 → 켜면 한 줄 입력창 → 오른쪽 결과에 반영 */
  var GLABEL = { ms: '상황', to: '받는 분', tn: '말투', pr: '상황', wi: '함께한 사람', md: '분위기', ln: '길이',
    qt: '대상', qm: '운영 방식', gg: '취지', gd: '기대 변화', rc: '참여 모습', cg: '눈에 띈 변화', nx: '다음 회기',
    ss: '운영 횟수', qh: '회당 시간', qe: '평가 방법',
    gt: '만들 것', gp: '목적', gr: '읽는 사람', gs: '시기', sy: '그림 느낌', sz: '크기', gn: '말투' };
  window.__v2gl = GLABEL;

  function xOn(k) { return !!S[k + 'O']; }
  function xTxt(k) { return String(S[k + 'X'] || '').replace(/\s+/g, ' ').trim(); }
  function xVal(k) { return xOn(k) ? xTxt(k) : ''; }

  function customInput(key) {
    return '<div class="mfx-ci"><input id="ci_' + key + '" placeholder="직접 입력해 주세요" value="' +
      esc(S[key + 'X'] || '') + '" oninput="v2ci(\'' + key + '\',this.value)" aria-label="직접 입력">' +
      '<button type="button" class="mfx-cix" onclick="v2open(\'' + key + '\')" title="직접 입력 닫기">&times;</button></div>';
  }

  function v2chips(key, labels, opts) {
    opts = opts || {};
    if (opts.label) GLABEL[key] = opts.label;
    var multi = !!opts.multi;
    var cur = S[key] ?? 0, arr = S[key] || [];
    var fn = opts.set || (multi ? 'togS' : 'setS');
    var html = '<div class="mfx-grp"><div class="chips">' + labels.map(function (l, i) {
      var on = multi ? arr.indexOf(i) > -1 : cur === i;
      return '<button class="chip' + (on ? ' on' : '') + '" onclick="' + fn + '(\'' + key + '\',' + i + ')">' + esc(l) + '</button>';
    }).join('');
    if (labels.indexOf('직접 입력') < 0) {
      html += '<button class="chip mfx-cchip' + (xOn(key) ? ' on' : '') + '" onclick="v2open(\'' + key + '\')" title="목록에 없으면 직접 입력">직접 입력</button>';
    }
    html += '</div>';
    if (xOn(key)) html += customInput(key);
    return html + '</div>';
  }

  function v2open(key) {
    var on = !xOn(key);
    S[key + 'O'] = on ? 1 : 0;
    if (!on) S[key + 'X'] = '';
    save();
    render();
    if (on) setTimeout(function () { var el = document.getElementById('ci_' + key); if (el) { el.focus(); var n = el.value.length; try { el.setSelectionRange(n, n); } catch (e) { } } }, 30);
  }
  function v2ci(key, val) {
    S[key + 'X'] = val;
    save();
    if (window.RIGHT) RIGHT();
  }

  /* 오른쪽 결과에 덧붙일 '직접 입력' 줄 */
  function notes(keys, mark) {
    var out = [];
    keys.forEach(function (k) {
      if (!xOn(k) || !xTxt(k)) return;
      out.push((mark === 'dash' ? '- ' : '※ ') + (GLABEL[k] || k) + ': ' + xTxt(k));
    });
    return out;
  }
  function genKeys() {
    var keys = ['gt', 'gp', 'gr', 'gs', 'sy', 'sz', 'gn'];
    var i = S.gt ?? 0;
    Object.keys(S).forEach(function (k) {
      if (/^go\d+_\d+O$/.test(k)) { var base = k.slice(0, -1); if (keys.indexOf(base) < 0) keys.push(base); }
    });
    return keys;
  }

  /* ---------------- 계획·일지 왼쪽 ---------------- */
  function v2PlanLeft(pl) {
    pl = pl ? 1 : 0;
    var b = B();
    var h = '<div class="mfx-left">' +
      '<div class="ptabs"><button class="pt' + (pl ? '' : ' on') + '" onclick="S.pl=0;S.xt=0;save();render()">프로그램 계획서</button>' +
      '<button class="pt' + (pl ? ' on' : '') + '" onclick="S.pl=1;S.xt=0;save();render()">프로그램 일지</button></div>';
    /* 2026.11.30 순서 바꿈: 질문 선택(1~4번)이 맨 위, 프로그램 정보 입력은 맨 아래 */

    /* 1. 어떤 사업인가요? — 박스 전체 연한 노란색 */
    h += '<div class="mfx-q1">' +
      qh(1, '#2F6B56', '어떤 사업인가요?', '사업을 고르면 세부 프로그램이 열려요') +
      '<div class="chips">' + BIZ.map(function (x, i) {
        return '<button class="chip' + ((S.b ?? 0) === i ? ' on' : '') + '" onclick="v2pickBiz(' + i + ')">' + esc(x.n) + '</button>';
      }).join('') + '</div>' +
      '<div class="mfx-yel"><div class="mfx-yh"><span class="dot"></span><b>세부 프로그램</b>' +
      '<small>' + esc(b.n) + ' · ' + b.p.length + '개</small></div>' +
      (b.n === '기타'
        ? '<input class="mfx-custom" value="' + esc(S.custom || '') + '" placeholder="사업·프로그램 이름을 적어 주세요" oninput="S.custom=this.value;save();if(window.RIGHT)RIGHT()">'
        : v2chips('p', b.p, { set: 'v2pickProg' })) +
      '</div></div>';

    /* 2. 누구를 위한 프로그램인가요? — 박스 전체 연한 파스텔 */
    h += '<div class="mfx-q2">' + qh(2, '#E07A2E', '누구를 위한 프로그램인가요?') + v2chips('qt', QT) + '</div>';

    /* 3·4. 취지 · 기대 변화 */
    h += '<div class="mfx-q">' + qh(3, '#3B82C4', '어떤 취지로 하나요?') + v2chips('gg', GG(b)) + '</div>' +
      '<div class="mfx-q">' + qh(4, '#8A5CC2', '어떤 변화를 기대하나요?') + v2chips('gd', EFF) + '</div>';

    /* 일지 전용 칩 */
    if (pl) {
      h += '<div class="mfx-log">' +
        '<div class="mfx-mini"><b>참여 모습</b>' + v2chips('rc', REACT) + '</div>' +
        '<div class="mfx-mini"><b>눈에 띈 변화</b>' + v2chips('cg', CHG, { multi: 1 }) + '</div>' +
        '<div class="mfx-mini"><b>다음 회기</b>' + v2chips('nx', NEXT) + '</div>' +
        '</div>';
    }

    /* 운영 조건 */
    h += '<div class="mfx-cond">' +
      '<div class="mfx-mini"><b>운영 방식</b>' + v2chips('qm', QM) + '</div>' +
      '<div class="mfx-mini"><b>운영 횟수</b>' + v2chips('ss', SS) + '</div>' +
      '<div class="mfx-mini"><b>회당 시간</b>' + v2chips('qh', QH) + '</div>' +
      '<div class="mfx-mini"><b>평가 방법</b>' + v2chips('qe', QE, { multi: 1 }) + '</div>' +
      '<div class="mfx-mini"><b>활동 종류</b><select onchange="v2kd(this.value)" aria-label="활동 종류">' +
      KN.map(function (k, i) { return '<option value="' + i + '"' + ((S.kd ?? 0) === i ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') +
      '</select></div></div>' + v2table('plan') + '</div>';
    return h;
  }

  /* ---------------- 계획·일지 오른쪽 ---------------- */
  function v2PlanRight(pl) {
    pl = pl ? 1 : 0;
    var p = xVal('p') || pn(), bn = BN();
    var k = KN[S.kd] || KN[0], K = KIND[k] || KIND[KN[0]];
    var g = xVal('gg') || GG(B())[S.gg ?? 0] || '';
    var gd = xVal('gd') || EFF[S.gd ?? 0] || '';
    var ss = xVal('ss') || SS[S.ss ?? 0] || SS[0];
    var qhV = xVal('qh') || QH[S.qh ?? 1] || QH[0];
    var qe = (S.qe && S.qe.length ? S.qe : [0, 1]).map(function (i) { return QE[i]; }).filter(Boolean);
    if (xTxt('qe')) qe.push(xTxt('qe'));
    var qt = xVal('qt') || QT[S.qt ?? 0], qm = xVal('qm') || QM[S.qm ?? 0], ql = QL[S.ql ?? 0];
    var rows, ttl = pl ? '프로그램 일지' : '프로그램 계획서';

    if (!pl) {
      var tot = K.steps.reduce(function (a, s) { return a + s[1]; }, 0);
      rows = [
        ['프로그램명', M(p) + ' (' + k + ')'],
        ['사업명', bn],
        ['목적', k + ' 활동으로 ' + K.goal + '. 특히 "' + M(g) + '"에 중점을 두어, 참여 가족이 스스로 고르고 참여하는 경험을 넓힌다.'],
        ['목표', '① ' + gd + ': 참여 가족의 [ ]% 이상이 목표 행동을 보인다.\n② 참여 가족 만족도 [ ]% 이상 (그림형 만족도 조사)'],
        ['대상·인원', qt + ' · ' + qm + ' / ' + (V('people') || '[인원]')],
        ['일시', V('date') || '[일시]'],
        ['장소', V('place') || ql],
        ['모집 기간', V('recruit') || '[모집 기간]'],
        ['신청 방법', V('apply') || '[신청 방법]'],
        ['재료·준비물', V('prep') ? '· ' + V('prep') : K.items.map(function (x) { return '· ' + x; }).join('\n')],
        ['활동 내용', V('act') || (p + ' — ' + k + ' 활동')],
        ['진행 내용', stepTxt(k)],
        ['운영 횟수', ss + ', 회당 ' + (/^[0-9]+$/.test(qhV) ? '약 ' + qhV + '분' : qhV)],
        ['인력·역할', '· ' + (V('staff') || '[담당자]') + ': 총괄 진행, 안전 관리\n· 보조 인력: 영유아·이동이 어려운 참여자 곁에서 지원\n· 자원봉사자: 준비·정리 지원 [필요 여부 확인]'],
        ['예산', V('pbud') ? '· ' + V('pbud') : '· [항목] [수량] × [단가] × [횟수] = [금액]\n· 합계: [    ]원'],
        ['기대 효과', K.eff + (gd ? (K.eff.endsWith('다') ? '. 특히 ' : ' 특히 ') + M(gd) + '를 기대한다.' : '')],
        ['평가 방법', qe.map(function (x) { return '· ' + x; }).join('\n') || '· 회기별 출석부로 참여율 확인'],
        ['안전·접근성', K.safe.concat(['이동 동선·영유아 동반 자리·쉬운 안내 확인', '비상 연락망과 구급함 준비']).map(function (x) { return '· ' + x; }).join('\n')],
        ['담당자·문의처', (V('staff') || '[담당자]') + ' ' + (V('tel') || '[전화번호]')]
      ];
    } else {
      var cg = (S.cg || []).map(function (i) { return CHG[i]; }).filter(Boolean);
      var rv = V('act');
      var rTxt = xVal('rc') || ['참여자들이 처음부터 끝까지 즐거운 표정으로 활동에 참여하였다.', '참여자 대부분이 활동 흐름을 잘 따라오며 참여하였다.', '일부 참여자는 활동 중 어려움을 보여 담당자가 곁에서 단계를 나누어 지원하였다.'][S.rc ?? 0];
      if (xTxt('cg')) cg.push(xTxt('cg'));
      var cTxt = {
        '스스로 해냄': '도움 없이 스스로 해낸 단계가 늘어났다.', '먼저 말을 건넴': '친구와 담당자에게 먼저 말을 건네는 모습이 보였다.',
        '웃음이 많았음': '활동 내내 웃음이 많아 분위기가 밝았다.', '집중 시간이 늘어남': '지난 회기보다 활동에 집중하는 시간이 길어졌다.',
        '처음 시도에 성공함': '처음 해 보는 과정에 도전해 성공하는 경험을 하였다.', '또래를 도와줌': '옆 친구가 어려워할 때 먼저 도와주는 모습이 있었다.'
      };
      var nTxt = {
        '같은 활동 한 번 더': '다음 회기에도 ' + k + ' 활동을 한 번 더 진행해 익숙해지도록 한다.',
        '난이도 한 단계 올리기': '다음 회기에는 단계를 하나 더 추가해 난이도를 한 단계 올린다.',
        '시간을 짧게 조정': '집중 시간을 고려해 다음 회기는 활동 시간을 짧게 나누어 진행한다.',
        '보호자와 결과 공유': '오늘 활동 사진과 변화 내용을 보호자에게 공유해 가정에서도 칭찬과 연습이 이어지도록 한다.'
      };
      rows = [
        ['프로그램명', M(p) + ' (' + k + ')'],
        ['사업명', bn],
        ['일시', V('date') || '[일시]'],
        ['장소', V('place') || ql],
        ['참여자', qt + ' · ' + qm + ' / ' + (V('people') || '[참여 인원]')],
        ['담당자·연락처', (V('staff') || '[담당자]') + ' ' + (V('tel') || '[전화번호]')],
        ['활동 내용', V('act') || (k + ' 활동')],
        ['활동 목표', g + ' — ' + K.goal],
        ['진행 내용', stepTxt(k, 1)],
        ['참여 모습', rTxt + ' ' + cg.map(function (c) { return cTxt[c] ? M(cTxt[c]) : ''; }).join(' ') + (rv ? '\n특히 ' + M(rv.replace(/[.。]$/, '')) + '.' : '')],
        ['평가', k + ' 활동은 "' + g + '" 목표에 맞게 진행되었으며, ' + ((S.rc ?? 0) === 2 ? '개별 지원 방법을 보완할 필요가 있다.' : '참여자의 긍정적인 반응을 확인하였다.') + (qe.length ? '\n· 평가 방법: ' + qe.join(', ') : '')],
        ['특이사항', '[건강·안전·정서 변화가 있으면 기록, 없으면 "특이사항 없음"]'],
        ['다음 회기 계획', M(xVal('nx') || nTxt[NEXT[S.nx ?? 0]] || '')]
      ];
    }

    var key = 'pl' + pl;
    var labs = rows.map(function (r) { return r[0]; });
    rows = rowsMod(key, rows);
    DOCB = docB(ttl, rows);
    DOCN = ttl + '_' + p;
    var pr = '너는 ' + ORG + ' 사회복지사야. 첨부한 우리 가족센터 ' + ttl + ' 서식의 칸 이름·순서·표 모양은 그대로 두고, 아래 초안 내용으로 칸을 채워 줘.\n' +
      '[필수] 진행 내용은 서술형 문장 유지 · 자료에 없는 숫자는 [확인 필요] · 이용자는 가명(이용자A)\n' +
      '[금지] 서식에 없는 항목 추가 · 실명·연락처\n' +
      '같은 서식의 한글(.hwpx) 파일로 줘. 파일이 안 되면 "칸 이름 | 내용" 표로 줘.\n\n' +
      rows.map(function (r) { return '[' + r[0] + '] ' + r[1]; }).join('\n');
    CUR = function () { return pr; };

    var xt = S.xt || 0;
    var tabs = '<div class="mfx-rtabs">' + [['서식 보기', 0], ['결재란·서명란', 1], ['항목 빼기·추가', 2]].map(function (t) {
      return '<button type="button" class="mfx-rt' + (xt === t[1] ? ' on' : '') + '" onclick="v2xt(' + t[1] + ')">' + t[0] + '</button>';
    }).join('') + '<span class="mfx-rtip">서식을 보면서 바로 조절</span></div>';

    var bar = '<div class="bar"><span class="t">' + ttl + ' 서식</span>' +
      '<button class="btn" onclick="copyTxt(CUR())">AI용 복사</button>' + dlBtns() + '</div>';

    var panel = '';
    if (xt === 1) {
      var c = sgc();
      panel = '<div class="mfx-panel"><div class="mfx-ph"><b>결재란·서명란</b><span>바꾸면 오른쪽 서식에 바로 반영돼요</span></div>' +
        '<div class="mfx-xp">' +
        '<div class="dt-r"><b>결재란</b>' + [0, 2, 3, 4].map(function (n) {
          return '<button class="dchip' + (c.n == n ? ' on' : '') + '" onclick="sgN(' + n + ');flashPrev(\'appr\',' + n + ')">' + (n ? n + '칸' : '없음') + '</button>';
        }).join('') + '</div>' +
        (c.n ? '<div class="dt-r"><b>이름</b><span class="dlab">' + c.labels.map(function (l, i) {
          return '<input value="' + esc(l) + '" onchange="sgL(' + i + ',this.value);if(window.RIGHT)RIGHT()">';
        }).join('') + '</span></div>' : '') +
        '<div class="dt-r"><b>서명란</b><label class="dck"><input type="checkbox" ' + (c.sign ? 'checked' : '') +
        ' onchange="v2sign(this.checked);flashPrev(\'sign\',this.checked)">문서 아래 작성일·서명란 넣기</label></div>' +
        '</div></div>';
    } else if (xt === 2) {
      var hid = (S.hid && S.hid[key]) || [], add = (S.add && S.add[key]) || [];
      panel = '<div class="mfx-panel"><div class="mfx-ph"><b>항목 빼기·추가</b><span>필요 없는 칸은 빼고, 우리 가족센터 서식 칸을 더하세요</span></div>' +
        '<div class="mfx-xp">' +
        '<div class="dt-r"><b>빼기</b><select onchange="if(this.value){v2rowHide(\'' + key + '\',this.value);flashPrev(\'hide\',this.value);this.value=\'\'}">' +
        '<option value="">뺄 항목 고르기</option>' +
        labs.filter(function (l) { return hid.indexOf(l) < 0; }).map(function (l) { return '<option>' + esc(l) + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="dt-r"><b>추가</b><input id="v2add" placeholder="추가할 항목 (쉼표로 여러 개)">' +
        '<button class="dchip" onclick="v2addRow(\'' + key + '\');flashPrev(\'add\')">추가</button></div>' +
        (hid.length || add.length
          ? '<div class="dt-r"><b>바뀜</b><span style="font-size:13.5px">' + (hid.length ? '뺀 항목: ' + esc(hid.join(', ')) : '') +
          (hid.length && add.length ? ' · ' : '') + (add.length ? '추가: ' + esc(add.join(', ')) : '') + '</span>' +
          '<button class="dchip" onclick="v2restore(\'' + key + '\')">처음 항목으로</button></div>'
          : '<div class="dt-r"><b>안내</b><span style="font-size:13.5px;color:#8a9692">지금은 서식에 없는 항목이 없어요</span></div>') +
        '</div></div>';
    }

    return tabs + bar + panel + '<div class="out docv" style="white-space:normal"><div class="dpaper">' + blocksHTML(DOCB) + '</div></div>';
  }

  /* ---------------- 문자·소통 왼쪽 ---------------- */
  function v2MsgLeft() {
    return '<div class="gl">상황</div>' + v2chips('ms', MSGS) + bizPick() +
      '<div class="gl">받는 분</div>' + v2chips('to', ['참여 가족', '보호자', '자원봉사자', '협력기관', '후원자']) +
      '<div class="gl">말투</div>' + v2chips('tn', TONE) +
      v2table('msg');
  }

  /* ---------------- 홍보·안내 왼쪽 ---------------- */
  function v2PromoLeft() {
    var sns = (S.pr ?? 1) <= 1;
    return '<div class="gl">상황</div>' + v2chips('pr', PROMOS) + bizPick() +
      (sns ? '<div class="gl">함께한 사람</div>' + v2chips('wi', WITH, { multi: 1 }) +
        '<div class="gl">분위기</div>' + v2chips('md', MOOD) +
        '<div class="gl">길이</div>' + v2chips('ln', LEN) : '') +
      v2table('promo') +
      '<div class="note">이용자 얼굴 사진은 본인·보호자 동의를 받은 뒤 올리세요</div>';
  }

  /* ---------------- 바깥에 연결 ---------------- */
  window.v2table = v2table;
  window.v2in = v2in;
  window.v2demo = v2demo;
  window.v2sync = v2sync;
  window.v2xt = v2xt;
  window.v2sign = v2sign;
  window.v2addRow = v2addRow;
  window.v2restore = v2restore;
  window.v2rowHide = v2rowHide;
  window.v2kd = v2kd;
  window.v2pickBiz = v2pickBiz;
  window.v2pickProg = v2pickProg;
  window.v2PlanLeft = v2PlanLeft;
  window.v2PlanRight = v2PlanRight;
  window.v2MsgLeft = v2MsgLeft;
  window.v2PromoLeft = v2PromoLeft;
  window.v2chips = v2chips;
  window.v2open = v2open;
  window.v2ci = v2ci;

  /* ---------------- 직접 입력 값을 오른쪽 결과에 반영 ---------------- */
  function wrapFns() {
    /* 문자·소통: 문자 1·2 원고 끝에 직접 입력 줄 */
    var MT = window.msgText;
    if (MT && !MT._v2) {
      var mt = function () {
        var r = MT.apply(this, arguments), n = notes(['to', 'tn']);
        var head = xOn('ms') && xTxt('ms') ? '[' + xTxt('ms') + ']\n\n' : '';
        var tail = n.length ? '\n\n' + n.join('\n') : '';
        if (r && r.length) r = [head + r[0] + tail, head + r[1] + tail];
        return r;
      };
      mt._v2 = 1; window.msgText = mt;
    }
    /* 홍보·안내: 채널별 원고 끝에 직접 입력 줄 */
    ['blog', 'insta', 'kakao', 'home'].forEach(function (fn) {
      var F = window[fn];
      if (!F || F._v2) return;
      var W = function () {
        var t = F.apply(this, arguments), n = notes(['pr', 'md', 'ln']);
        return (n.length && typeof t === 'string') ? t + '\n\n' + n.join('\n') : t;
      };
      W._v2 = 1; window[fn] = W;
    });
    /* 홍보·안내: 안내문·보도자료 등 프롬프트 */
    var PT = window.promoText;
    if (PT && !PT._v2) {
      var pt = function () {
        var t = PT.apply(this, arguments), n = notes(['pr', 'md', 'ln']);
        return (n.length && typeof t === 'string') ? t + '\n\n' + n.map(function (x) { return x; }).join('\n') : t;
      };
      pt._v2 = 1; window.promoText = pt;
    }
    /* 함께한 사람: 문장 안에 그대로 */
    var WT = window.withTxt;
    if (WT && !WT._v2) {
      var wt = function () { var t = WT.apply(this, arguments), x = xTxt('wi'); return (xOn('wi') && x) ? (t ? t + '·' + x : x) : t; };
      wt._v2 = 1; window.withTxt = wt;
    }
    /* 맞춤형 프롬프트: 프롬프트 끝에 [직접 입력] */
    var OB = window.outBox;
    if (OB && !OB._v2) {
      var ob = function (title, txt) {
        if (typeof VIEW !== 'undefined' && VIEW === 'gen' && typeof txt === 'string') {
          var n = notes(genKeys(), 'dash');
          if (n.length) txt = txt + '\n\n[직접 입력]\n' + n.join('\n');
        }
        return OB(title, txt);
      };
      ob._v2 = 1; window.outBox = ob;
    }
  }

  /* ---------------- 줄 맞춤 자동 실행 ---------------- */
  function wrapRight() {
    var G = window.RIGHT;
    if (!G || G._v2) return;
    var W = function () { var r = G.apply(this, arguments); setTimeout(function () { v2sync(); }, 0); return r; };
    W._v2 = 1;
    window.RIGHT = W;
  }
  function boot() {
    try {
      wrapFns();
      /* 첫 화면이 이미 그려진 뒤라, 직접 입력 줄이 바로 보이도록 한 번 다시 그립니다 */
      if (typeof VIEW !== 'undefined' && /^(msg|promo|gen)$/.test(VIEW) && typeof render === 'function') render();
      v2sync();
      var R = window.render;
      if (R && !R._v2) {
        var N = function () { var r = R.apply(this, arguments); setTimeout(function () { v2sync(); wrapRight(); }, 0); return r; };
        N._v2 = 1;
        window.render = N;
      }
      wrapRight();
      window.addEventListener('resize', function () { v2sync(); });
    } catch (e) { }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  else setTimeout(boot, 0);
})();
