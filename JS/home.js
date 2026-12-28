/* =========================================================
   LearnVerse — Trang “Hôm nay”, Tìm nhanh (Ctrl + K),
   chào mừng lần đầu và thanh điều hướng dưới cho điện thoại
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); };
  var esc = LV.esc;

  var H = LV.store.get('home', null) || {};
  H.goal = H.goal || 50;
  function save(){ LV.store.set('home', H); }

  function grade(){
    try { var u = JSON.parse(localStorage.getItem('lv_users') || '{}')[LV.user.email]; return u && u.grade ? String(u.grade) : ''; } catch(e){ return ''; }
  }
  function todayXP(){ var d = LV.data().stats.days[LV.dayKey()]; return d ? d.xp || 0 : 0; }
  function todayMin(){ var d = LV.data().stats.days[LV.dayKey()]; return d ? Math.round((d.sec || 0) / 60) : 0; }
  var IV = [0, 1, 2, 4, 7, 15];
  function dueWords(){
    var W = LV.data().words, now = Date.now();
    return Object.keys(W).filter(function(k){ var w = W[k]; return w.last && now - w.last >= IV[Math.min(5, w.box || 0)] * 864e5; });
  }
  function noAccent(s){ return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }

  /* ---------- Khóa học gợi ý theo lớp ---------- */
  var BY_GRADE = {
    '5': ['math-frac', 'web-basic', 'it-basic', 'geo-earth', 'hist-vn1', 'lit-tutu'],
    '6': ['math-frac', 'it-basic', 'geo-earth', 'hist-vn1', 'lit-tutu', 'bio-cell'],
    '7': ['math-frac', 'chem-atom', 'phys-optic', 'hist-vn1', 'lit-tho', 'web-basic'],
    '8': ['math-alg9', 'chem-mol', 'phys-mech', 'bio-human', 'lit-tutu', 'py-basic'],
    '9': ['math-alg9', 'math-geo9', 'phys-elec', 'chem-acid', 'lit-tutu', 'hist-vn2'],
    '10': ['py-basic', 'math-prob', 'phys-mech', 'chem-atom', 'bio-cell', 'hist-world'],
    '11': ['algo', 'math-calc12', 'phys-wave', 'chem-org', 'bio-gen', 'js-basic'],
    '12': ['math-calc12', 'math-prob', 'phys-wave', 'bio-gen', 'hist-vn2', 'geo-vn'],
    'other': ['py-basic', 'js-basic', 'web-basic', 'algo', 'math-prob', 'hist-world']
  };
  function suggestIds(){ return BY_GRADE[grade()] || BY_GRADE['9']; }

  /* ---------- Danh sách khu học tập ---------- */
  var TILES = [
    ['courses', '📚', 'Khóa học các môn', 'Toán, Lý, Hóa, Sinh, Sử, Địa, Văn, Tin'],
    ['language', '🌏', 'Từ vựng & Tiếng Anh', '9 dạng bài, ôn tập ngắt quãng'],
    ['code', '💻', 'Lập trình', 'Python · HTML · CSS · JS'],
    ['war', '🎖️', 'Chỉ huy lịch sử', 'Bạch Đằng · Điện Biên Phủ · Stalingrad'],
    ['sims', '🔬', 'Phòng mô phỏng', '27 thí nghiệm: Lý, Hóa, Toán, Địa'],
    ['exam', '🎯', 'Luyện thi', 'Vào 10 & THPT/ĐH'],
    ['yle', '🏅', 'Starters · Movers · Flyers', 'Phonics & thi thử cho bé'],
    ['physics', '🪐', 'Vật lý', 'Mô phỏng & giải bài'],
    ['circuit', '⚡', 'Mạch điện', 'Nhập đề → vẽ & giải'],
    ['chemistry', '⚗️', 'Hóa học', 'Bảng tuần hoàn'],
    ['biology', '🧬', 'Sinh học', 'Tế bào · ADN'],
    ['math', '📈', 'Đồ thị hàm số', 'Vẽ nhiều hàm'],
    ['geometry', '📐', 'Hình học', 'Vẽ hình từ đề bài'],
    ['ai', '🤖', 'Trợ lý AI', 'Thói quen & kế hoạch']
  ];

  /* ---------- Trang Hôm nay ---------- */
  function hello(){
    var h = new Date().getHours();
    return h < 5 ? 'Khuya rồi' : h < 11 ? 'Chào buổi sáng' : h < 13 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  }
  function todo(){
    var list = [], C = window.LVCourses;
    var r = C && C.resume();
    if (r && !C.lessonDone(r.c, r.l)) list.push({ ico: r.c.icon || '📘', t: 'Học tiếp: ' + r.lesson.n, s: r.c.name, go: function(){ C.open(r.c.id, r.l); } });
    else if (C) {
      var act = C.list().filter(function(c){ return C.state().active[c.id] && C.progress(c) < 1; })[0];
      if (act) { var i = 0; while (i < act.lessons.length && C.lessonDone(act, i)) i++; list.push({ ico: act.icon, t: 'Học tiếp: ' + act.lessons[i].n, s: act.name, go: function(){ C.open(act.id, i); } }); }
    }
    var due = dueWords().length;
    if (due) list.push({ ico: '🔁', t: 'Ôn ' + due + ' từ vựng đến hạn', s: 'Ôn tập ngắt quãng giúp nhớ lâu', go: function(){ LV.show('language'); if (window.LVVocab) LVVocab.show('home'); } });
    var tried = LV.store.get('sims_tried', {}), sims = (window.LVSims && LVSims.list) || [];
    var ns = sims.filter(function(s){ return !tried[s.id]; })[0];
    if (ns) list.push({ ico: '🔬', t: 'Thử mô phỏng: ' + ns.name, s: ns.desc, go: function(){ LVSims.open(ns.id); } });
    var ex = LV.data().exams || [];
    var lastEx = ex[ex.length - 1];
    if (!lastEx || Date.now() - (lastEx.t || lastEx.time || 0) > 3 * 864e5) list.push({ ico: '🎯', t: 'Làm một đề luyện thi ngắn', s: 'Đã lâu bạn chưa luyện đề', go: function(){ LV.show('exam'); } });
    if (C && !Object.keys(C.state().active).length) list.unshift({ ico: '⚡', t: 'Kích hoạt khóa học đầu tiên', s: 'Miễn phí — chọn môn bạn thích', go: function(){ C.home(); } });
    return list.slice(0, 4);
  }
  function render(){
    var box = $('home-root'); if (!box) return;
    var parts = (LV.user.name || 'bạn').trim().split(/\s+/), name = parts.length > 2 ? parts[parts.length - 1] : parts.join(' ');
    var xp = todayXP(), pct = Math.min(100, Math.round(xp / H.goal * 100)), st = LV.data().streak;
    var li = LV.levelInfo();
    var h = '<div class="home-hero"><div class="hh-text"><p class="hh-date">' + new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' }) + '</p>' +
      '<h2>' + hello() + ', ' + esc(name) + '! 👋</h2><p>' + (pct >= 100 ? 'Bạn đã hoàn thành mục tiêu hôm nay — tuyệt vời! 🎉' : 'Còn <b>' + Math.max(0, H.goal - xp) + ' XP</b> nữa là đạt mục tiêu hôm nay.') + '</p>' +
      '<div class="hh-chips"><span>🔥 ' + (st.count || 0) + ' ngày liên tục</span><span>⭐ Cấp ' + li.level + ' · ' + esc(li.title) + '</span><span>⏱️ ' + todayMin() + ' phút hôm nay</span></div>' +
      '<button class="btn btn-ghost small" id="hh-search">🔍 Tìm nhanh bài học, công cụ… <kbd>Ctrl K</kbd></button></div>' +
      '<div class="goal-ring" style="--p:' + pct + '"><div><b>' + xp + '</b><span>/ ' + H.goal + ' XP</span></div></div>' +
      '<label class="goal-sel">Mục tiêu mỗi ngày<select id="hh-goal">' + [20, 50, 100, 200].map(function(g){ return '<option value="' + g + '"' + (g === H.goal ? ' selected' : '') + '>' + g + ' XP' + (g === 20 ? ' · nhẹ nhàng' : g === 50 ? ' · vừa phải' : g === 100 ? ' · chăm chỉ' : ' · siêu tốc') + '</option>'; }).join('') + '</select></label></div>';
    var td = todo();
    h += '<div class="home-grid"><div class="panel"><div class="panel-title">✅ Việc nên làm hôm nay <small>bấm để bắt đầu</small></div><div class="todo-list">' +
      (td.length ? td.map(function(x, i){ return '<button class="todo" data-i="' + i + '"><i>' + x.ico + '</i><div><b>' + esc(x.t) + '</b><span>' + esc(x.s || '') + '</span></div><em>▶</em></button>'; }).join('') : '<p class="note">Bạn đã làm hết việc gợi ý. Chọn một khu bên dưới để học thêm nhé!</p>') + '</div></div>';
    var C = window.LVCourses, sug = [];
    if (C) { var all = C.list(), by = {}; all.forEach(function(c){ by[c.id] = c; }); sug = suggestIds().map(function(id){ return by[id]; }).filter(Boolean).filter(function(c){ return C.progress(c) < 1; }).slice(0, 4); }
    h += '<div class="panel"><div class="panel-title">🎓 Khóa học gợi ý cho bạn <button class="btn btn-soft small" id="hh-allc">Xem tất cả</button></div><div class="sug-list">' +
      sug.map(function(c){ var s = C.SUBJ[c.subj], act = !!C.state().active[c.id], p = C.progress(c); return '<button class="sug" data-c="' + c.id + '" style="--sc:' + s.col + '"><i>' + c.icon + '</i><div><b>' + esc(c.name) + '</b><span>' + esc(s.name) + ' · ' + esc(c.lv) + (act ? ' · ' + Math.round(p * 100) + '%' : '') + '</span></div><em>' + (act ? 'Học' : '⚡ Kích hoạt') + '</em></button>'; }).join('') + '</div></div></div>';
    h += '<div class="cat-head"><h3>🧭 Tất cả khu học tập</h3><span class="note">Mẹo: nhấn <kbd>Ctrl</kbd> + <kbd>K</kbd> để tìm nhanh</span></div><div class="tile-grid">' +
      TILES.map(function(t){ return '<button class="tile" data-mod="' + t[0] + '"><i>' + t[1] + '</i><b>' + esc(t[2]) + '</b><span>' + esc(t[3]) + '</span></button>'; }).join('') + '</div>';
    box.innerHTML = h;
    box.querySelectorAll('.todo').forEach(function(b){ b.onclick = function(){ td[+b.getAttribute('data-i')].go(); }; });
    box.querySelectorAll('.tile').forEach(function(b){ b.onclick = function(){ LV.show(b.getAttribute('data-mod')); }; });
    box.querySelectorAll('.sug').forEach(function(b){ b.onclick = function(){ var id = b.getAttribute('data-c'); C.activate(id); C.open(id); }; });
    $('hh-allc').onclick = function(){ C.home(); };
    $('hh-goal').onchange = function(){ H.goal = +this.value; save(); render(); };
    $('hh-search').onclick = openPalette;
  }

  /* ---------- Tìm nhanh (bảng lệnh) ---------- */
  var pal = null, items = [], sel = 0, shown = [];
  function buildIndex(){
    items = [];
    TILES.forEach(function(t){ items.push({ ico: t[1], t: t[2], s: t[3], k: 'Khu học tập', go: function(){ LV.show(t[0]); } }); });
    items.push({ ico: '🏠', t: 'Hôm nay', s: 'Trang tổng quan', k: 'Khu học tập', go: function(){ LV.show('home'); } });
    var C = window.LVCourses;
    if (C) C.list().forEach(function(c){
      var s = C.SUBJ[c.subj];
      items.push({ ico: c.icon, t: c.name, s: s.name + ' · ' + c.lv, k: 'Khóa học', go: function(){ C.open(c.id); } });
      c.lessons.forEach(function(l, i){ items.push({ ico: l.i || '📘', t: l.n, s: c.name + ' · Bài ' + (i + 1), k: 'Bài học', go: function(){ C.open(c.id, i); } }); });
    });
    ((window.LVWar && LVWar.list()) || []).forEach(function(s){ items.push({ ico: s.icon, t: s.name, s: 'Chỉ huy lịch sử · ' + s.era, k: 'Chiến dịch lịch sử', go: function(){ LV.show('war'); } }); });
    ((window.LVSims && LVSims.list) || []).forEach(function(s){ items.push({ ico: '🔬', t: s.name, s: s.desc, k: 'Mô phỏng', go: function(){ LVSims.open(s.id); } }); });
    if (window.LVVocab) try { LVVocab.courses().forEach(function(c){ items.push({ ico: '🔤', t: c.name, s: 'Khóa từ vựng · ' + (c.desc || ''), k: 'Từ vựng', go: function(){ LV.show('language'); LVVocab.show('home'); } }); }); } catch(e){}
    items.push({ ico: '🌗', t: 'Đổi giao diện sáng / tối', s: 'Giao diện', k: 'Thao tác', go: function(){ var b = $('theme-toggle'); if (b) b.click(); } });
    items.push({ ico: '🎨', t: 'Chọn chủ đề yêu thích', s: 'Cá nhân hóa bài học', k: 'Thao tác', go: function(){ var b = $('theme-chip'); if (b) b.click(); } });
    items.push({ ico: '🎯', t: 'Đặt mục tiêu XP mỗi ngày', s: 'Trang Hôm nay', k: 'Thao tác', go: function(){ LV.show('home'); setTimeout(function(){ var s = $('hh-goal'); if (s) s.focus(); }, 50); } });
    items.push({ ico: '👋', t: 'Xem lại hướng dẫn chào mừng', s: 'Chọn lớp & môn yêu thích', k: 'Thao tác', go: function(){ onboarding(true); } });
    items.forEach(function(x){ x.n = noAccent(x.t + ' ' + x.s + ' ' + x.k); });
  }
  function openPalette(){
    buildIndex();
    if (!pal) {
      pal = document.createElement('div');
      pal.className = 'modal-bg pal-bg';
      pal.innerHTML = '<div class="modal pal" role="dialog" aria-label="Tìm nhanh"><div class="pal-in"><span>🔍</span><input id="pal-q" placeholder="Tìm bài học, khóa học, mô phỏng, công cụ…" autocomplete="off"><kbd>Esc</kbd></div><div class="pal-list" id="pal-list"></div><div class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> chọn</span><span><kbd>Enter</kbd> mở</span><span>Gõ không dấu cũng được</span></div></div>';
      document.body.appendChild(pal);
      pal.addEventListener('click', function(e){ if (e.target === pal) closePalette(); });
      var q = $('pal-q');
      q.addEventListener('input', function(){ sel = 0; filter(); });
      q.addEventListener('keydown', function(e){
        if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); paint(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
        else if (e.key === 'Enter') { e.preventDefault(); pick(sel); }
        else if (e.key === 'Escape') closePalette();
      });
    }
    pal.hidden = false;
    $('pal-q').value = ''; sel = 0; filter();
    setTimeout(function(){ $('pal-q').focus(); }, 10);
  }
  function closePalette(){ if (pal) pal.hidden = true; }
  function filter(){
    var q = noAccent($('pal-q').value.trim()), toks = q.split(/\s+/).filter(Boolean);
    if (!toks.length) shown = items.filter(function(x){ return x.k === 'Khu học tập' || x.k === 'Thao tác'; });
    else {
      shown = items.filter(function(x){ return toks.every(function(t){ return x.n.indexOf(t) >= 0; }); });
      shown.sort(function(a, b){ var ta = noAccent(a.t).indexOf(toks[0]) >= 0 ? 0 : 1, tb = noAccent(b.t).indexOf(toks[0]) >= 0 ? 0 : 1; return ta - tb; });
    }
    shown = shown.slice(0, 40);
    paint();
  }
  function paint(){
    var list = $('pal-list');
    if (!shown.length) { list.innerHTML = '<p class="note" style="padding:16px">Không tìm thấy. Thử từ khóa khác, ví dụ “python”, “khuc xa”, “Tran Hung Dao”.</p>'; return; }
    var last = '';
    list.innerHTML = shown.map(function(x, i){
      var head = x.k !== last ? '<div class="pal-k">' + esc(x.k) + '</div>' : ''; last = x.k;
      return head + '<button class="pal-it' + (i === sel ? ' on' : '') + '" data-i="' + i + '"><i>' + x.ico + '</i><div><b>' + esc(x.t) + '</b><span>' + esc(x.s || '') + '</span></div></button>';
    }).join('');
    list.querySelectorAll('.pal-it').forEach(function(b){ b.onclick = function(){ pick(+b.getAttribute('data-i')); }; b.onmousemove = function(){ var i = +b.getAttribute('data-i'); if (i !== sel) { sel = i; list.querySelectorAll('.pal-it').forEach(function(o, k){ o.classList.toggle('on', k === sel); }); } }; });
    var on = list.querySelector('.pal-it.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
  }
  function pick(i){ var x = shown[i]; if (!x) return; closePalette(); LV.track('palette', { t: x.t }); x.go(); }
  document.addEventListener('keydown', function(e){
    var tag = (e.target && e.target.tagName) || '';
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (pal && !pal.hidden) closePalette(); else openPalette(); return; }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !e.target.isContentEditable) { e.preventDefault(); openPalette(); }
  });

  /* ---------- Chào mừng lần đầu ---------- */
  var SUBS = [['it', '💻 Tin học & Lập trình'], ['math', '📐 Toán'], ['phys', '🪐 Vật lý'], ['chem', '⚗️ Hóa học'], ['bio', '🧬 Sinh học'], ['lit', '📖 Ngữ văn'], ['hist', '🏛️ Lịch sử'], ['geo', '🌏 Địa lý']];
  var obTries = 0;
  function onboarding(force){
    if (!force && LV.store.get('onboarded', false)) return;
    // chờ hộp thoại khác (ví dụ chọn chủ đề yêu thích) đóng lại trước
    if (!force && [].some.call(document.querySelectorAll('.modal-bg'), function(m){ return !m.hidden && m.offsetParent !== null; }) && obTries++ < 600) { setTimeout(function(){ onboarding(false); }, 800); return; }
    var C = window.LVCourses; if (!C) return;
    var g = grade() || '9', picked = { it: 1, math: 1 }, goal = H.goal;
    var bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal modal-wide ob"><div class="ob-art">👋</div><h3>Chào mừng đến LearnVerse!</h3><p class="note">Trả lời 3 câu nhanh để mình chuẩn bị lộ trình riêng cho bạn. Có thể đổi lại bất cứ lúc nào.</p>' +
      '<div class="ob-q"><b>1. Bạn đang học lớp mấy?</b><select id="ob-grade">' + [['5', 'Tiểu học'], ['6', 'Lớp 6'], ['7', 'Lớp 7'], ['8', 'Lớp 8'], ['9', 'Lớp 9 — thi vào 10'], ['10', 'Lớp 10'], ['11', 'Lớp 11'], ['12', 'Lớp 12 — thi THPT/ĐH'], ['other', 'Sinh viên / đi làm']].map(function(o){ return '<option value="' + o[0] + '"' + (o[0] === g ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="ob-q"><b>2. Bạn muốn học môn nào? <small>(chọn nhiều)</small></b><div class="chips" id="ob-subs">' + SUBS.map(function(s){ return '<button class="chip' + (picked[s[0]] ? ' on' : '') + '" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="ob-q"><b>3. Mỗi ngày bạn muốn học bao nhiêu?</b><div class="chips" id="ob-goal">' + [[20, '🐢 5 phút'], [50, '🚶 15 phút'], [100, '🏃 30 phút'], [200, '🚀 1 giờ']].map(function(x){ return '<button class="chip' + (x[0] === goal ? ' on' : '') + '" data-g="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="row" style="justify-content:flex-end;gap:10px;margin-top:16px"><button class="btn btn-ghost" id="ob-skip">Để sau</button><button class="btn btn-primary" id="ob-go">🚀 Bắt đầu học</button></div></div>';
    document.body.appendChild(bg);
    bg.querySelectorAll('#ob-subs .chip').forEach(function(b){ b.onclick = function(){ var k = b.getAttribute('data-s'); if (picked[k]) delete picked[k]; else picked[k] = 1; b.classList.toggle('on', !!picked[k]); }; });
    bg.querySelectorAll('#ob-goal .chip').forEach(function(b){ b.onclick = function(){ goal = +b.getAttribute('data-g'); bg.querySelectorAll('#ob-goal .chip').forEach(function(o){ o.classList.toggle('on', o === b); }); }; });
    function close(){ LV.store.set('onboarded', true); bg.parentNode.removeChild(bg); }
    $('ob-skip').onclick = function(){ close(); render(); };
    $('ob-go').onclick = function(){
      var gr = $('ob-grade').value;
      try { var all = JSON.parse(localStorage.getItem('lv_users') || '{}'); if (all[LV.user.email]) { all[LV.user.email].grade = gr; localStorage.setItem('lv_users', JSON.stringify(all)); } } catch(e){}
      H.goal = goal; H.grade = gr; save();
      var pref = BY_GRADE[gr] || BY_GRADE['9'], list = C.list(), n = 0;
      Object.keys(picked).forEach(function(sub){
        var c = list.filter(function(x){ return x.subj === sub && pref.indexOf(x.id) >= 0; })[0] || list.filter(function(x){ return x.subj === sub; })[0];
        if (c && !C.state().active[c.id]) { C.activate(c.id, true); n++; }
      });
      close();
      LV.toast('🎉 Đã chuẩn bị ' + n + ' khóa học cho bạn', 'ok');
      LV.track('onboard', { grade: gr, subs: Object.keys(picked).join(',') });
      LV.show('home');
    };
  }
  var _grade = grade;
  grade = function(){ return H.grade || _grade(); };

  /* ---------- Thanh điều hướng dưới (điện thoại) ---------- */
  function bottomNav(){
    var nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.innerHTML = [['home', '🏠', 'Hôm nay'], ['courses', '📚', 'Khóa học'], ['language', '🌏', 'Từ vựng'], ['exam', '🎯', 'Luyện thi'], ['_all', '☰', 'Tất cả']].map(function(x){ return '<button data-b="' + x[0] + '"><i>' + x[1] + '</i><span>' + x[2] + '</span></button>'; }).join('');
    document.body.appendChild(nav);
    nav.querySelectorAll('button').forEach(function(b){ b.onclick = function(){ var k = b.getAttribute('data-b'); if (k === '_all') openPalette(); else LV.show(k); }; });
    document.addEventListener('modshow', function(e){ nav.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-b') === e.detail); }); });
  }

  function init(){
    render();
    bottomNav();
    var sb = $('open-search'); if (sb) sb.onclick = openPalette;
    document.addEventListener('modshow', function(e){ if (e.detail === 'home') render(); });
    setTimeout(function(){ onboarding(false); }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.LVHome = { render: render, search: openPalette, onboarding: onboarding };
})();
