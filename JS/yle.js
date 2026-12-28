/* =========================================================
   Luyện thi Starters · Movers · Flyers (tiếng Anh thiếu nhi)
   4 bước: Test xếp trình độ → Từ vựng sách tranh & Let's talk!
   → Trò chơi & bài hát → Đề thi thử (Nghe, Đọc–Viết, Nói) giao diện máy tính.
   Nội dung do LearnVerse tự soạn theo định dạng bài thi; kèm link tài liệu miễn phí chính thức.
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV || !window.YLE) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, D = window.YLE;
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function norm(s){ return String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------- Giọng đọc ---------- */
  var voice = null;
  function pickVoice(){ try { var vs = speechSynthesis.getVoices(); voice = vs.filter(function(v){ return /en-GB/i.test(v.lang); })[0] || vs.filter(function(v){ return /^en/i.test(v.lang); })[0] || null; } catch(e){} }
  if (window.speechSynthesis) { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch(e){} }
  function say(t, rate, onend){
    if (!window.speechSynthesis) { LV.toast('Trình duyệt chưa hỗ trợ đọc tiếng Anh'); return; }
    try { var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; if (voice) u.voice = voice; u.rate = rate || 0.85; if (onend) u.onend = onend; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch(e){}
  }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(cb){
    if (!SR) { cb(null, 'Trình duyệt chưa hỗ trợ micro — hãy gõ câu trả lời.'); return; }
    try { var r = new SR(); r.lang = 'en-GB'; r.interimResults = false; r.maxAlternatives = 1; r.onresult = function(e){ cb(e.results[0][0].transcript); }; r.onerror = function(e){ cb(null, 'Không nghe rõ (' + e.error + '). Thử lại hoặc gõ câu trả lời.'); }; r.start(); } catch(e){ cb(null, 'Không bật được micro.'); }
  }

  var ST = LV.store.get('yle', null) || { lv: 'starters', placed: null, known: {}, best: {}, games: 0 };
  function save(){ LV.store.set('yle', ST); }
  var tab = 'path', root;

  /* ---------- Link tài liệu chính thức (miễn phí) ---------- */
  var OFF = {
    test: ['Test Your English – Young Learners', 'https://www.cambridgeenglish.org/test-your-english/young-learners/'],
    wordlist: ['Word list Starters – Movers – Flyers (PDF)', 'https://www.cambridgeenglish.org/Images/506166-starters-movers-flyers-word-list-2018.pdf'],
    prep: ['Trang tài liệu ôn Pre A1 Starters (có Picture Book)', 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/starters/preparation/'],
    acts: ['Activities for children – Pre A1', 'https://www.cambridgeenglish.org/learning-english/parents-and-children/activities-for-children/pre-a1-level/'],
    sing: ['Sing and Learn – At the zoo', 'https://www.cambridgeenglish.org/learning-english/parents-and-children/activities-for-children/pre-a1-level/sing-and-learn-at-the-zoo/'],
    vol1: ['Sample papers Vol 1 (PDF)', 'https://www.cambridgeenglish.org/Images/young-learners-sample-papers-2018-vol1.pdf'],
    vol2: ['Sample papers Vol 2 (PDF)', 'https://www.cambridgeenglish.org/Images/423014-cambridge-english-young-learners-sample-papers-2018-volume-2.pdf'],
    digital: ['Pre A1 Starters Digital – tài liệu & bài mẫu', 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/digital/starters/preparation/'],
    speak: ['Video thi Speaking Starters mẫu', 'https://www.youtube.com/watch?v=sfzD1M5mKn8']
  };
  function link(k){ return '<a class="yle-off" href="' + OFF[k][1] + '" target="_blank" rel="noopener">🔗 ' + esc(OFF[k][0]) + '</a>'; }

  /* =========================================================
     TAB 0 — LỘ TRÌNH 4 BƯỚC
     ========================================================= */
  function renderPath(box){
    var L = D.levels;
    var h = '<div class="yle-hero"><div><h3>Tự học & thi thử Starters · Movers · Flyers — 0 đồng</h3><p>Lộ trình 4 bước cho bé: kiểm tra trình độ → học từ vựng bằng tranh → chơi game, hát → làm đề thi thử như thật. Mỗi bước có bài luyện ngay trong LearnVerse và link tài liệu miễn phí chính thức.</p>' +
      (ST.placed ? '<p class="yle-placed">🎯 Kết quả test gần nhất: nên học <b>' + L[ST.placed].n + '</b></p>' : '') + '</div><div class="yle-lvls">' + Object.keys(L).map(function(k){ return '<button class="yle-lv' + (ST.lv === k ? ' on' : '') + '" data-lv="' + k + '" style="--lc:' + L[k].col + '"><i>' + L[k].ico + '</i><b>' + L[k].n + '</b><span>' + L[k].age + '</span></button>'; }).join('') + '</div></div>';
    var steps = [
      ['1', '🎯', 'Test nhanh xếp trình độ', '15 câu có hình và có nghe, ước lượng bé đang ở tầm Starters, Movers hay Flyers (chưa phải đề thi thật).', 'place', 'Làm test ngay', ['test']],
      ['2', '📚', 'Nạp từ vựng bằng sách tranh', 'Từ vựng theo chủ đề: con vật, cơ thể, quần áo, đồ ăn, ngôi nhà… có hình, bấm để nghe, kèm câu hỏi gợi mở “Let\'s talk!” và tranh cảnh.', 'words', 'Học từ vựng', ['wordlist', 'prep']],
      ['3', '🎮', 'Chơi game & nghe bài hát', 'Nghe và chọn hình, đánh vần, lật thẻ ghép đôi, nghe và tô màu — cùng các bài hát ngắn có chữ chạy theo.', 'games', 'Chơi ngay', ['acts', 'sing']],
      ['4', '📝', 'Làm đề mẫu sát thi thật', 'Đề thi thử đủ 3 kỹ năng Nghe – Đọc & Viết – Nói, làm trên giao diện máy tính, chấm điểm theo khiên ⭐ như bài thi thật.', 'mock', 'Thi thử', ['vol1', 'vol2', 'digital', 'speak']]
    ];
    h += '<div class="yle-pre"><b>🔤 Bé mới bắt đầu, chưa đọc được?</b> Học Phonics trước: âm chữ cái → ghép âm thành từ → chữ ghép. <button class="btn btn-soft small" data-go="phonics">Học Phonics →</button></div>';
    h += '<div class="yle-steps">' + steps.map(function(s){ return '<div class="yle-step"><div class="ys-num">' + s[0] + '</div><div class="ys-ico">' + s[1] + '</div><h4>Bước ' + s[0] + ' – ' + s[2] + '</h4><p>' + s[3] + '</p><button class="btn btn-primary small" data-go="' + s[4] + '">' + s[5] + ' →</button><div class="ys-links"><small>Tài liệu chính thức miễn phí:</small>' + s[6].map(link).join('') + '</div></div>'; }).join('') + '</div>';
    h += '<p class="note" style="margin-top:12px">ℹ️ Bài luyện trong LearnVerse do chúng tôi tự soạn theo định dạng bài thi Cambridge English Qualifications dành cho thiếu nhi, không phải tài liệu chính thức. Các link 🔗 dẫn tới trang chính thức của Cambridge English (mở trong tab mới).</p>';
    box.innerHTML = h;
    box.querySelectorAll('[data-lv]').forEach(function(b){ b.onclick = function(){ ST.lv = b.getAttribute('data-lv'); save(); renderPath(box); }; });
    box.querySelectorAll('[data-go]').forEach(function(b){ b.onclick = function(){ show(b.getAttribute('data-go')); }; });
  }

  /* =========================================================
     TAB 1 — TEST XẾP TRÌNH ĐỘ (15 câu)
     ========================================================= */
  var PLACE = [
    { lv: 1, t: 'lpic', say: 'Find the dog.', o: ['🐱', '🐶', '🐟'], a: 1 },
    { lv: 1, t: 'lpic', say: 'I have got a red apple.', o: ['🍌', '🍊', '🍎'], a: 2 },
    { lv: 1, t: 'pic', q: 'What is this?', pic: '🦒', o: ['giraffe', 'monkey', 'tiger'], a: 0 },
    { lv: 1, t: 'mcq', q: 'Look! The cat is ___ the table. 🐱⬇️🍽️', o: ['under', 'eat', 'blue'], a: 0 },
    { lv: 1, t: 'mcq', q: 'How many balloons? 🎈🎈🎈', o: ['two', 'three', 'four'], a: 1 },
    { lv: 2, t: 'lpic', say: 'It is very windy today.', o: ['☀️', '🌬️', '❄️'], a: 1 },
    { lv: 2, t: 'pic', q: 'He has got a ___ .', pic: '🤕', o: ['headache', 'cough', 'toothache'], a: 0 },
    { lv: 2, t: 'mcq', q: 'Yesterday I ___ to the library with my dad.', o: ['go', 'went', 'going'], a: 1 },
    { lv: 2, t: 'mcq', q: 'An elephant is ___ than a mouse.', o: ['big', 'bigger', 'biggest'], a: 1 },
    { lv: 2, t: 'lpic', say: 'You can borrow books here.', o: ['🏦', '📚', '🏊'], a: 1 },
    { lv: 3, t: 'mcq', q: 'I have ___ been to Japan. It\'s my dream!', o: ['never', 'ever', 'yet'], a: 0 },
    { lv: 3, t: 'mcq', q: 'If it rains tomorrow, we ___ stay at home.', o: ['will', 'would', 'are'], a: 0 },
    { lv: 3, t: 'pic', q: 'This person flies planes. He is a ___ .', pic: '🧑‍✈️', o: ['pilot', 'dentist', 'journalist'], a: 0 },
    { lv: 3, t: 'mcq', q: 'The bridge ___ built in 1990.', o: ['is', 'was', 'were'], a: 1 },
    { lv: 3, t: 'lpic', say: 'You use this to look at stars and planets.', o: ['🔭', '🧲', '🪵'], a: 0 }
  ];
  var pq = null;
  function renderPlace(box){
    if (!pq) pq = { i: 0, ans: [], started: false };
    if (!pq.started) {
      box.innerHTML = '<div class="yle-card center"><div class="yle-big">🎯</div><h3>Test nhanh xếp trình độ</h3><p>15 câu có hình và câu nghe (bấm 🔊 để nghe). Làm trong khoảng 10 phút. Kết quả gợi ý bé nên học Starters, Movers hay Flyers.</p><p class="note">Bố mẹ có thể đọc hướng dẫn cho bé; để bé tự chọn đáp án.</p><button class="btn btn-primary" id="pl-go">Bắt đầu</button><div class="ys-links" style="margin-top:12px"><small>Muốn thử thêm bài test chính thức?</small>' + link('test') + '</div></div>';
      $('pl-go').onclick = function(){ pq.started = true; renderPlace(box); };
      return;
    }
    if (pq.i >= PLACE.length) return placeEnd(box);
    var q = PLACE[pq.i];
    var h = '<div class="yle-test"><div class="yt-top"><span>Câu ' + (pq.i + 1) + ' / ' + PLACE.length + '</span><div class="yt-dots">' + PLACE.map(function(_, k){ return '<i class="' + (k < pq.i ? 'done' : k === pq.i ? 'cur' : '') + '"></i>'; }).join('') + '</div></div>';
    h += qHTML(q, 'pl');
    h += '</div>';
    box.innerHTML = h;
    qBind(q, 'pl', function(ok){ pq.ans.push({ lv: q.lv, ok: ok }); setTimeout(function(){ pq.i++; renderPlace(box); }, 700); });
  }
  function placeEnd(box){
    var s = [0, 0, 0, 0]; pq.ans.forEach(function(a){ if (a.ok) s[a.lv]++; });
    var tot = s[1] + s[2] + s[3], lv = s[1] >= 4 && s[2] >= 3 ? (s[3] >= 3 ? 'flyers' : 'movers') : 'starters';
    if (s[1] >= 4 && s[2] >= 4 && s[3] >= 4) lv = 'flyers';
    ST.placed = lv; ST.lv = lv; save();
    LV.addXP(15, 'Hoàn thành test xếp trình độ');
    var L = D.levels[lv];
    box.innerHTML = '<div class="yle-card center"><div class="yle-big">' + L.ico + '</div><h3>Bé làm đúng ' + tot + '/15 câu</h3><div class="yle-bars"><div><span>Nhóm Starters</span><b>' + s[1] + '/5</b></div><div><span>Nhóm Movers</span><b>' + s[2] + '/5</b></div><div><span>Nhóm Flyers</span><b>' + s[3] + '/5</b></div></div><p>Gợi ý: bắt đầu ôn ở cấp <b style="color:' + L.col + '">' + L.n + '</b>' + (lv === 'starters' && s[1] < 3 ? ' — học kỹ từ vựng bằng tranh trước nhé.' : '.') + '</p><p class="note">Đây chỉ là ước lượng nhanh, chưa phải đề thi thật.</p><div class="row" style="gap:8px;justify-content:center"><button class="btn btn-primary" id="pl-words">Học từ vựng ' + L.short + ' →</button><button class="btn btn-ghost" id="pl-again">Làm lại</button></div></div>';
    $('pl-words').onclick = function(){ show('words'); };
    $('pl-again').onclick = function(){ pq = null; renderPlace(box); };
  }

  /* ---------- Hiển thị một câu hỏi (dùng chung cho test & đề thi) ---------- */
  function qHTML(q, p){
    var h = '';
    if (q.t === 'lpic') h += '<div class="yq-ins">🎧 Listen and choose the right picture.</div><button class="yle-play" id="' + p + '-play">🔊 Nghe</button><div class="yq-pics">' + q.o.map(function(e, k){ return '<button class="yq-pic" data-k="' + k + '">' + e + '</button>'; }).join('') + '</div>';
    else if (q.t === 'pic') h += '<div class="yq-ins">👀 Look and choose.</div><div class="yq-bigpic">' + q.pic + '</div><p class="yq-q">' + esc(q.q) + '</p><div class="yq-opts">' + q.o.map(function(o, k){ return '<button class="yq-opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    else if (q.t === 'mcq') h += '<div class="yq-ins">📖 Read and choose.</div><p class="yq-q">' + esc(q.q) + '</p><div class="yq-opts">' + q.o.map(function(o, k){ return '<button class="yq-opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    else if (q.t === 'tf') h += '<div class="yq-ins">✔️ Look and read. Tick or cross.</div><div class="yq-bigpic">' + q.pic + '</div><p class="yq-q">' + esc(q.q) + '</p><div class="yq-opts"><button class="yq-opt" data-k="1">✔️ Yes</button><button class="yq-opt" data-k="0">❌ No</button></div>';
    else if (q.t === 'lwrite') h += '<div class="yq-ins">🎧 Listen and write a name or a number.</div><button class="yle-play" id="' + p + '-play">🔊 Nghe</button><p class="yq-q">' + esc(q.q) + '</p><div class="row" style="gap:8px;justify-content:center"><input id="' + p + '-in" class="yq-input" autocomplete="off" placeholder="Viết câu trả lời…"><button class="btn btn-primary" id="' + p + '-ok">OK</button></div>';
    else if (q.t === 'def') h += '<div class="yq-ins">📖 Read the text. Write the word.</div>' + (q.pic ? '<div class="yq-bigpic small">' + q.pic + '</div>' : '') + '<p class="yq-q">' + esc(q.q) + '</p><p class="note">Gợi ý: ' + q.ans[0].length + ' chữ cái, bắt đầu bằng “' + q.ans[0][0] + '”</p><div class="row" style="gap:8px;justify-content:center"><input id="' + p + '-in" class="yq-input" autocomplete="off" placeholder="Viết từ…"><button class="btn btn-primary" id="' + p + '-ok">OK</button></div>';
    else if (q.t === 'spell') { var letters = shuffle(q.w.split('')); h += '<div class="yq-ins">🔤 Look at the picture. Put the letters in order.</div><div class="yq-bigpic">' + q.pic + '</div><div class="yq-slots" id="' + p + '-slots">' + q.w.split('').map(function(){ return '<i></i>'; }).join('') + '</div><div class="yq-tiles" id="' + p + '-tiles">' + letters.map(function(l, k){ return '<button class="yq-tile" data-k="' + k + '">' + l + '</button>'; }).join('') + '</div><button class="btn btn-ghost small" id="' + p + '-undo">↶ Xóa chữ cuối</button>'; }
    else if (q.t === 'speak') h += '<div class="yq-ins">🗣️ Speaking. Listen and answer.</div>' + (q.pic ? '<div class="yq-bigpic small">' + q.pic + '</div>' : '') + '<button class="yle-play" id="' + p + '-play">🔊 ' + esc(q.q) + '</button><div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn btn-soft" id="' + p + '-mic">🎤 Nói câu trả lời</button><input id="' + p + '-in" class="yq-input" autocomplete="off" placeholder="…hoặc gõ câu trả lời"><button class="btn btn-primary" id="' + p + '-ok">OK</button></div><p class="note" id="' + p + '-heard"></p>';
    else if (q.t === 'write') h += '<div class="yq-ins">✍️ Writing.</div>' + (q.pic ? '<div class="yq-bigpic small">' + q.pic + '</div>' : '') + '<p class="yq-q">' + esc(q.q) + '</p><textarea id="' + p + '-in" class="yq-text" rows="4" placeholder="Viết ít nhất ' + q.min + ' từ…"></textarea><div class="row" style="justify-content:center"><button class="btn btn-primary" id="' + p + '-ok">Nộp bài viết</button></div>';
    else if (q.t === 'colour') h += '<div class="yq-ins">🖍️ Listen and colour.</div>' + colourHTML(p);
    return '<div class="yq" id="' + p + '-q">' + h + '<div class="yq-fb" id="' + p + '-fb"></div></div>';
  }
  function qBind(q, p, done){
    var answered = false;
    function finish(ok, msg){
      if (answered) return; answered = true;
      $(p + '-fb').innerHTML = ok ? '<span class="ok">🌟 Great job!</span>' + (msg ? ' ' + msg : '') : '<span class="bad">💪 Not quite.</span> ' + (msg || '');
      LV.recordAnswer('language', 'Starters · Movers · Flyers', ok);
      done(ok);
    }
    if ($(p + '-play')) { var pl = function(){ say(q.say || q.q); }; $(p + '-play').onclick = pl; if (q.t !== 'speak') setTimeout(pl, 250); }
    var box = $(p + '-q');
    box.querySelectorAll('.yq-pic,.yq-opt').forEach(function(b){ b.onclick = function(){
      if (answered) return;
      var k = +b.getAttribute('data-k'), ok = q.t === 'tf' ? (k === 1) === q.a : k === q.a;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) { var r = box.querySelector('[data-k="' + (q.t === 'tf' ? (q.a ? 1 : 0) : q.a) + '"]'); if (r) r.classList.add('right'); }
      finish(ok, ok ? '' : (q.t === 'lpic' ? 'Câu nghe: “' + q.say + '”' : ''));
    }; });
    if (q.t === 'lwrite' || q.t === 'def') {
      var go = function(){ var v = norm($(p + '-in').value); if (!v) return; var ok = q.ans.some(function(a){ return norm(a) === v; }); finish(ok, ok ? '' : 'Đáp án: <b>' + esc(q.ans[0]) + '</b>'); };
      $(p + '-ok').onclick = go; $(p + '-in').onkeydown = function(e){ if (e.key === 'Enter') go(); }; setTimeout(function(){ try { $(p + '-in').focus(); } catch(e){} }, 50);
    }
    if (q.t === 'spell') {
      var got = '', used = [];
      var paint = function(){ var sl = $(p + '-slots').children; for (var i = 0; i < sl.length; i++) sl[i].textContent = got[i] || ''; };
      box.querySelectorAll('.yq-tile').forEach(function(t){ t.onclick = function(){ if (answered || t.disabled) return; got += t.textContent; used.push(t); t.disabled = true; paint(); if (got.length === q.w.length) { var ok = got === q.w; finish(ok, ok ? '' : 'Đáp án: <b>' + q.w + '</b>'); say(q.w); } }; });
      $(p + '-undo').onclick = function(){ if (answered || !used.length) return; used.pop().disabled = false; got = got.slice(0, -1); paint(); };
    }
    if (q.t === 'speak') {
      var check = function(txt){ var v = norm(txt); if (!v) return; var words = v.split(' ').length, hit = !q.keys || q.keys.some(function(k){ return v.indexOf(k) >= 0; }); var ok = words >= (q.minw || 1) && hit; finish(ok, ok ? '“' + esc(txt) + '” — ' + (words >= 4 ? 'trả lời thành câu rất tốt!' : 'tốt, thử nói thành câu đầy đủ hơn nhé.') : 'Gợi ý: ' + esc(q.model || 'Trả lời bằng một câu ngắn.')); };
      $(p + '-mic').onclick = function(){ $(p + '-heard').textContent = '🎙️ Đang nghe…'; listen(function(t, err){ if (!t) { $(p + '-heard').textContent = err; return; } $(p + '-heard').textContent = 'Bé nói: “' + t + '”'; check(t); }); };
      $(p + '-ok').onclick = function(){ check($(p + '-in').value); };
      setTimeout(function(){ say(q.q); }, 250);
    }
    if (q.t === 'write') {
      $(p + '-ok').onclick = function(){
        var v = $(p + '-in').value.trim(), n = v ? v.split(/\s+/).length : 0;
        if (n < q.min) { $(p + '-fb').innerHTML = '<span class="bad">Viết thêm nhé:</span> mới có ' + n + '/' + q.min + ' từ.'; return; }
        var caps = /^[A-Z]/.test(v), stop = /[.!?]$/.test(v), hits = (q.keys || []).filter(function(k){ return norm(v).indexOf(k) >= 0; }).length;
        var ok = caps && stop && hits >= Math.min(2, (q.keys || []).length);
        finish(ok, (caps ? '' : 'Nhớ viết hoa chữ cái đầu câu. ') + (stop ? '' : 'Nhớ dấu chấm cuối câu. ') + (hits < 2 && q.keys ? 'Hãy dùng thêm từ về bức tranh (' + q.keys.slice(0, 4).join(', ') + '…). ' : '') + (ok ? 'Bài viết đạt yêu cầu!' : ''));
      };
    }
    if (q.t === 'colour') colourBind(q, p, finish);
  }

  /* ---------- Tranh tô màu (nghe và tô) ---------- */
  var CRAYONS = [['red', '#e03131'], ['blue', '#1c7ed6'], ['green', '#2f9e44'], ['yellow', '#fcc419'], ['pink', '#f783ac'], ['purple', '#9c36b5'], ['orange', '#f76707'], ['brown', '#8d5524']];
  function colourHTML(p){
    return '<div class="yc-wrap"><svg viewBox="0 0 400 260" class="yc-svg" id="' + p + '-svg">' +
      '<rect x="0" y="0" width="400" height="190" fill="#f1f8ff"/><rect x="0" y="190" width="400" height="70" fill="#e9f5e1"/>' +
      '<g data-id="kite" class="yc-f"><path d="M300 30l28 30-28 34-28-34z" fill="#fff" stroke="#333" stroke-width="2"/></g><path d="M300 94q-10 40 10 80" fill="none" stroke="#333"/>' +
      '<g data-id="tree" class="yc-f"><circle cx="70" cy="110" r="45" fill="#fff" stroke="#333" stroke-width="2"/></g><rect x="62" y="150" width="16" height="45" fill="#fff" stroke="#333" stroke-width="2"/>' +
      '<g data-id="ball" class="yc-f"><circle cx="190" cy="222" r="18" fill="#fff" stroke="#333" stroke-width="2"/></g>' +
      '<g data-id="car" class="yc-f"><path d="M240 225h90v-22l-18-18h-48l-24 22z" fill="#fff" stroke="#333" stroke-width="2"/></g><circle cx="262" cy="228" r="9" fill="#333"/><circle cx="314" cy="228" r="9" fill="#333"/>' +
      '<g data-id="cat" class="yc-f"><ellipse cx="140" cy="222" rx="24" ry="14" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="118" cy="204" r="12" fill="#fff" stroke="#333" stroke-width="2"/></g><path d="M110 196l3-10 6 6M122 192l6-6 1 10" fill="none" stroke="#333" stroke-width="2"/>' +
      '<g data-id="sun" class="yc-f"><circle cx="190" cy="50" r="24" fill="#fff" stroke="#333" stroke-width="2"/></g>' +
      '</svg><div class="yc-pal" id="' + p + '-pal">' + CRAYONS.map(function(c, k){ return '<button data-c="' + k + '" style="--cc:' + c[1] + '" title="' + c[0] + '"></button>'; }).join('') + '</div></div><button class="yle-play" id="' + p + '-play2">🔊 Nghe lại</button><div class="row" style="justify-content:center"><button class="btn btn-primary small" id="' + p + '-ok">Kiểm tra</button></div>';
  }
  function colourBind(q, p, finish){
    var cur = 0, fills = {};
    $(p + '-play2').onclick = function(){ say(q.say); }; setTimeout(function(){ say(q.say); }, 300);
    $(p + '-pal').querySelectorAll('button').forEach(function(b){ b.onclick = function(){ cur = +b.getAttribute('data-c'); $(p + '-pal').querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); }); }; });
    $(p + '-pal').querySelector('button').classList.add('on');
    $(p + '-svg').querySelectorAll('.yc-f').forEach(function(g){ g.onclick = function(){ var id = g.getAttribute('data-id'); fills[id] = CRAYONS[cur][0]; g.querySelectorAll('circle,path,ellipse').forEach(function(s){ s.setAttribute('fill', CRAYONS[cur][1]); }); }; });
    $(p + '-ok').onclick = function(){ var ok = q.targets.every(function(t){ return fills[t[0]] === t[1]; }); finish(ok, ok ? '' : 'Yêu cầu: ' + q.targets.map(function(t){ return 'tô <b>' + t[0] + '</b> màu <b>' + t[1] + '</b>'; }).join(', ')); };
  }

  /* =========================================================
     TAB 2 — TỪ VỰNG SÁCH TRANH & LET'S TALK
     ========================================================= */
  var wTopic = null, wMode = 'cards', scene = 0;
  function renderWords(box){
    var lv = ST.lv, topics = Object.keys(D.words[lv]);
    if (!wTopic || topics.indexOf(wTopic) < 0) wTopic = topics[0];
    var h = lvBar() + '<div class="pill-row" style="margin:10px 0"><button class="pill' + (wMode === 'cards' ? ' active' : '') + '" data-wm="cards">📖 Sách tranh từ vựng</button><button class="pill' + (wMode === 'scene' ? ' active' : '') + '" data-wm="scene">🖼️ Tranh cảnh – Let\'s talk!</button></div>';
    if (wMode === 'cards') {
      var list = D.words[lv][wTopic], kn = list.filter(function(w){ return ST.known[w[0]]; }).length;
      h += '<div class="yle-topics">' + topics.map(function(t){ var l = D.words[lv][t]; return '<button class="yle-tp' + (t === wTopic ? ' on' : '') + '" data-t="' + esc(t) + '"><i>' + l[0][2] + '</i>' + esc(t) + '<small>' + l.filter(function(w){ return ST.known[w[0]]; }).length + '/' + l.length + '</small></button>'; }).join('') + '</div>';
      h += '<div class="yle-page"><div class="yp-head"><h3>' + esc(wTopic) + '</h3><span class="chip-s ok">Đã thuộc ' + kn + '/' + list.length + '</span><button class="btn btn-ghost small" id="w-all">🔊 Nghe cả trang</button></div><div class="yle-cards">' +
        list.map(function(w, k){ return '<div class="yw' + (ST.known[w[0]] ? ' known' : '') + '" data-k="' + k + '"><div class="yw-in"><div class="yw-front"><span>' + w[2] + '</span><b>' + esc(w[0]) + '</b></div><div class="yw-back"><b>' + esc(w[0]) + '</b><span>' + esc(w[1]) + '</span><button class="yw-know" data-know="' + esc(w[0]) + '">' + (ST.known[w[0]] ? '✅ Đã thuộc' : '☐ Đánh dấu đã thuộc') + '</button></div></div></div>'; }).join('') + '</div>';
      var tq = D.talk[wTopic] || [];
      if (tq.length) h += '<div class="yle-talk"><div class="yt-bubble">Let\'s talk! 💬</div><ul>' + tq.map(function(q, i){ return '<li><button class="yle-say" data-say="' + esc(q) + '">🔊</button>' + esc(q) + ' <button class="yle-mic" data-mic="' + i + '">🎤</button><span class="yle-heard" id="th-' + i + '"></span></li>'; }).join('') + '</ul><p class="note">Bố mẹ hỏi, bé trả lời bằng một câu ngắn. Bấm 🎤 để bé tự nói và xem máy nghe được gì.</p></div>';
      h += '</div><p class="note">👆 Bấm vào thẻ để nghe từ và lật xem nghĩa. ' + link('wordlist') + '</p>';
    } else {
      var sc = D.scenes[scene];
      h += '<div class="pill-row">' + D.scenes.map(function(s, i){ return '<button class="pill' + (i === scene ? ' active' : '') + '" data-sc="' + i + '">' + esc(s.n) + '</button>'; }).join('') + '</div>';
      h += '<div class="yle-scene-wrap"><div class="yle-scene ' + sc.bg + '" id="yle-scene">' + sc.items.map(function(it, i){ return '<button class="ys-it" data-i="' + i + '" style="left:' + it[2] + '%;top:' + it[3] + '%" title="' + esc(it[0]) + '">' + it[1] + '</button>'; }).join('') + '<div class="ys-label" id="ys-label">👆 Bấm vào đồ vật / người để nghe tên</div></div>' +
        '<div class="yle-talk"><div class="yt-bubble">Let\'s talk! 💬</div><ul>' + sc.q.map(function(q, i){ return '<li><button class="yle-say" data-say="' + esc(q) + '">🔊</button>' + esc(q) + ' <button class="yle-mic" data-mic="' + i + '">🎤</button><span class="yle-heard" id="th-' + i + '"></span></li>'; }).join('') + '</ul><button class="btn btn-soft small" id="ys-find">🔎 Trò chơi: Tìm đồ vật</button><p class="yle-find" id="ys-findq"></p></div></div>';
    }
    box.innerHTML = h;
    lvBind(box, function(){ renderWords(box); });
    box.querySelectorAll('[data-wm]').forEach(function(b){ b.onclick = function(){ wMode = b.getAttribute('data-wm'); renderWords(box); }; });
    box.querySelectorAll('[data-t]').forEach(function(b){ b.onclick = function(){ wTopic = b.getAttribute('data-t'); renderWords(box); }; });
    box.querySelectorAll('.yw').forEach(function(c){ c.onclick = function(e){ if (e.target.getAttribute('data-know')) return; var w = D.words[ST.lv][wTopic][+c.getAttribute('data-k')]; c.classList.toggle('flip'); say(w[0]); LV.recordWord(w[0], w[1], true, 'YLE ' + D.levels[ST.lv].short); }; });
    box.querySelectorAll('[data-know]').forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); var w = b.getAttribute('data-know'); if (ST.known[w]) delete ST.known[w]; else { ST.known[w] = Date.now(); LV.addXP(1, 'Thuộc từ ' + w); } save(); renderWords(box); }; });
    if ($('w-all')) $('w-all').onclick = function(){ var l = D.words[ST.lv][wTopic], i = 0; (function nx(){ if (i >= l.length) return; var cards = box.querySelectorAll('.yw'); cards.forEach(function(c, k){ c.classList.toggle('lit', k === i); }); say(l[i][0], 0.8, function(){ i++; setTimeout(nx, 350); }); })(); };
    box.querySelectorAll('[data-say]').forEach(function(b){ b.onclick = function(){ say(b.getAttribute('data-say')); }; });
    box.querySelectorAll('[data-mic]').forEach(function(b){ b.onclick = function(){ var i = b.getAttribute('data-mic'), el = $('th-' + i); el.textContent = ' 🎙️…'; listen(function(t, err){ el.textContent = t ? ' “' + t + '” 👍' : ' ' + err; if (t) LV.addXP(1, 'Luyện nói'); }); }; });
    box.querySelectorAll('[data-sc]').forEach(function(b){ b.onclick = function(){ scene = +b.getAttribute('data-sc'); renderWords(box); }; });
    var findT = null;
    box.querySelectorAll('.ys-it').forEach(function(b){ b.onclick = function(){ var it = D.scenes[scene].items[+b.getAttribute('data-i')]; $('ys-label').innerHTML = it[1] + ' <b>' + esc(it[0]) + '</b>'; say(it[0]); if (findT) { if (findT === it[0]) { $('ys-findq').innerHTML = '🌟 Đúng rồi! That\'s the ' + esc(it[0]) + '.'; LV.addXP(2, 'Tìm đồ vật'); findT = null; } else $('ys-findq').innerHTML = '❌ Đó là ' + esc(it[0]) + '. Tìm lại: <b>' + esc(findT) + '</b>'; } }; });
    if ($('ys-find')) $('ys-find').onclick = function(){ findT = pick(D.scenes[scene].items)[0]; $('ys-findq').innerHTML = '🔎 Where is the <b>' + esc(findT) + '</b>? Bấm vào nó trong tranh!'; say('Where is the ' + findT + '?'); };
  }
  function lvBar(){ return '<div class="yle-lvbar">' + Object.keys(D.levels).map(function(k){ var L = D.levels[k]; return '<button class="yle-lvs' + (ST.lv === k ? ' on' : '') + '" data-lv="' + k + '" style="--lc:' + L.col + '">' + L.ico + ' ' + L.short + '</button>'; }).join('') + '</div>'; }
  function lvBind(box, cb){ box.querySelectorAll('.yle-lvbar [data-lv]').forEach(function(b){ b.onclick = function(){ ST.lv = b.getAttribute('data-lv'); save(); wTopic = null; cb(); }; }); }

  /* =========================================================
     TAB 3 — TRÒ CHƠI & BÀI HÁT
     ========================================================= */
  var game = null;
  function allWords(lv){ var out = []; Object.keys(D.words[lv]).forEach(function(t){ D.words[lv][t].forEach(function(w){ out.push(w); }); }); return out; }
  function renderGames(box){
    var GAMES = [['listen', '🎧', 'Nghe & chọn hình', 'Nghe từ, chọn đúng bức tranh'], ['spell', '🔤', 'Đánh vần', 'Xếp chữ cái thành từ'], ['memory', '🃏', 'Lật thẻ ghép đôi', 'Ghép hình với từ'], ['colour', '🖍️', 'Nghe & tô màu', 'Nghe câu lệnh rồi tô']];
    if (!game) {
      var h = lvBar() + '<div class="yle-games">' + GAMES.map(function(g){ return '<button class="yle-game" data-g="' + g[0] + '"><i>' + g[1] + '</i><b>' + g[2] + '</b><span>' + g[3] + '</span></button>'; }).join('') + '</div>';
      h += '<div class="cat-head"><h3>🎵 Bài hát & chant</h3><span class="note">Lời do LearnVerse viết, máy đọc chậm cho bé hát theo</span></div><div class="yle-songs">' + D.songs.map(function(s, i){ return '<div class="yle-song"><div class="ysg-h"><b>' + esc(s.n) + '</b><span class="chip-s">' + D.levels[s.lv].short + '</span><button class="btn btn-soft small" data-song="' + i + '">▶ Hát</button></div><div class="ysg-lines" id="sg-' + i + '">' + s.lines.map(function(l){ return '<p>' + esc(l) + '</p>'; }).join('') + '</div></div>'; }).join('') + '</div>';
      h += '<div class="ys-links" style="margin-top:12px"><small>Thêm trò chơi & bài hát chính thức miễn phí:</small>' + link('acts') + link('sing') + '</div>';
      box.innerHTML = h;
      lvBind(box, function(){ renderGames(box); });
      box.querySelectorAll('[data-g]').forEach(function(b){ b.onclick = function(){ game = { k: b.getAttribute('data-g'), n: 0, ok: 0 }; renderGames(box); }; });
      box.querySelectorAll('[data-song]').forEach(function(b){ b.onclick = function(){ sing(+b.getAttribute('data-song')); }; });
      return;
    }
    var h2 = '<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn btn-ghost small" id="g-back">← Chọn trò khác</button><span class="chip-s ok">⭐ ' + game.ok + ' / ' + game.n + '</span></div><div id="g-area"></div>';
    box.innerHTML = h2;
    $('g-back').onclick = function(){ game = null; renderGames(box); };
    var area = $('g-area'), pool = allWords(ST.lv).filter(function(w){ return /^[a-z]+$/i.test(w[0]); });
    function next(){ renderGames(box); }
    function done(ok){ game.n++; if (ok) { game.ok++; ST.games++; save(); if (game.ok % 5 === 0) LV.addXP(5, 'Trò chơi tiếng Anh'); } setTimeout(next, 900); }
    if (game.k === 'listen') { var opts = shuffle(pool).slice(0, 4), a = Math.floor(Math.random() * 4); var q = { t: 'lpic', say: opts[a][0], o: opts.map(function(w){ return w[2]; }), a: a }; area.innerHTML = qHTML(q, 'gm'); qBind(q, 'gm', done); }
    else if (game.k === 'spell') { var sp = shuffle(pool.filter(function(w){ return w[0].length <= 7; }))[0]; var q2 = { t: 'spell', pic: sp[2], w: sp[0].toLowerCase() }; area.innerHTML = qHTML(q2, 'gm'); qBind(q2, 'gm', done); }
    else if (game.k === 'colour') { var items = ['kite', 'tree', 'ball', 'car', 'cat', 'sun'], cols = ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'orange', 'brown']; var t1 = pick(items), t2 = pick(items.filter(function(x){ return x !== t1; })), c1 = pick(cols), c2 = pick(cols.filter(function(x){ return x !== c1; })); var q3 = { t: 'colour', say: 'Colour the ' + t1 + ' ' + c1 + '. And colour the ' + t2 + ' ' + c2 + '.', targets: [[t1, c1], [t2, c2]] }; area.innerHTML = qHTML(q3, 'gm'); qBind(q3, 'gm', done); }
    else if (game.k === 'memory') {
      var ws = shuffle(pool).slice(0, 6), cards = shuffle(ws.map(function(w){ return { id: w[0], face: w[2], pic: true }; }).concat(ws.map(function(w){ return { id: w[0], face: w[0], pic: false }; })));
      area.innerHTML = '<p class="yq-ins">🃏 Lật 2 thẻ: một hình và một từ giống nhau là ghép được!</p><div class="yle-mem">' + cards.map(function(c, i){ return '<button class="ym" data-i="' + i + '"><span>' + esc(c.face) + '</span></button>'; }).join('') + '</div><p class="note" id="ym-st"></p>';
      var open = [], matched = 0, tries = 0, lock = false;
      area.querySelectorAll('.ym').forEach(function(b){ b.onclick = function(){
        if (lock || b.classList.contains('up') || b.classList.contains('ok')) return;
        var c = cards[+b.getAttribute('data-i')]; b.classList.add('up'); if (!c.pic) say(c.face); open.push([b, c]);
        if (open.length === 2) { tries++; lock = true; var x = open[0], y = open[1];
          if (x[1].id === y[1].id && x[1].pic !== y[1].pic) { x[0].classList.add('ok'); y[0].classList.add('ok'); matched++; say(x[1].id); open = []; lock = false; if (matched === 6) { $('ym-st').innerHTML = '🎉 Hoàn thành sau ' + tries + ' lượt lật!'; game.n += 6; game.ok += 6; LV.addXP(6, 'Lật thẻ tiếng Anh'); setTimeout(function(){ area.insertAdjacentHTML('beforeend', '<button class="btn btn-primary" id="ym-again">Chơi lại</button>'); $('ym-again').onclick = next; }, 300); } }
          else setTimeout(function(){ x[0].classList.remove('up'); y[0].classList.remove('up'); open = []; lock = false; }, 900); }
      }; });
    }
  }
  function sing(i){
    var s = D.songs[i], el = $('sg-' + i), k = 0; if (!el) return;
    var ps = el.querySelectorAll('p');
    (function nx(){ ps.forEach(function(p, j){ p.classList.toggle('on', j === k); }); if (k >= s.lines.length) { LV.addXP(2, 'Hát tiếng Anh'); return; } say(s.lines[k], 0.75, function(){ k++; setTimeout(nx, 250); }); })();
  }

  /* =========================================================
     TAB 4 — ĐỀ THI THỬ (giao diện máy tính)
     ========================================================= */
  var MOCK = {
    starters: [
      { sk: 'L', title: 'Listening – Part 1', items: [
        { t: 'lpic', say: 'The boy is eating a big red apple.', o: ['🍌', '🍎', '🍰'], a: 1 },
        { t: 'lpic', say: 'Look! The cat is sleeping on the bed.', o: ['🐱', '🐶', '🐴'], a: 0 },
        { t: 'lpic', say: 'My sister has got a new kite.', o: ['⚽', '🪁', '🧸'], a: 1 },
        { t: 'lpic', say: 'We go to school by bus.', o: ['🚲', '🚌', '✈️'], a: 1 } ] },
      { sk: 'L', title: 'Listening – Part 2', items: [
        { t: 'lwrite', q: 'What is the girl\'s name?', say: 'What is the girl\'s name? Her name is Anna. A, N, N, A.', ans: ['Anna'] },
        { t: 'lwrite', q: 'How old is she?', say: 'How old is Anna? She is seven years old.', ans: ['7', 'seven'] },
        { t: 'lwrite', q: 'How many fish has she got?', say: 'How many fish has Anna got? She has got three fish.', ans: ['3', 'three'] } ] },
      { sk: 'L', title: 'Listening – Part 3', items: [
        { t: 'colour', say: 'Find the ball. Colour the ball red. Now colour the kite yellow.', targets: [['ball', 'red'], ['kite', 'yellow']] } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 1', items: [
        { t: 'tf', pic: '🍌', q: 'This is a banana.', a: true },
        { t: 'tf', pic: '🦒', q: 'This is a monkey.', a: false },
        { t: 'tf', pic: '👟', q: 'These are shoes.', a: true },
        { t: 'tf', pic: '🐟', q: 'This is a bird.', a: false } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 2', items: [
        { t: 'spell', pic: '🐸', w: 'frog' }, { t: 'spell', pic: '🕰️', w: 'clock' }, { t: 'spell', pic: '🍞', w: 'bread' } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 3', items: [
        { t: 'mcq', q: 'I am a big grey animal. I have got a long nose. I am an ___ .', o: ['elephant', 'egg', 'apple'], a: 0 },
        { t: 'mcq', q: 'You can sleep in this. It\'s a ___ .', o: ['bed', 'bus', 'ball'], a: 0 },
        { t: 'mcq', q: 'Look at the scene 🎂🎈👧. The girl is at a birthday ___ .', o: ['party', 'zoo', 'pen'], a: 0 } ] },
      { sk: 'S', title: 'Speaking', items: [
        { t: 'speak', q: 'What is your name?', model: 'My name is …', minw: 1 },
        { t: 'speak', q: 'How old are you?', model: 'I am eight.', keys: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', '6', '7', '8', '9', '10'], minw: 1 },
        { t: 'speak', pic: '🐶', q: 'What is this?', model: 'It is a dog.', keys: ['dog', 'puppy'], minw: 1 },
        { t: 'speak', q: 'What is your favourite colour?', model: 'My favourite colour is blue.', keys: ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'orange', 'black', 'white', 'brown', 'grey', 'gray'], minw: 1 } ] }
    ],
    movers: [
      { sk: 'L', title: 'Listening – Part 1', items: [
        { t: 'lpic', say: 'Last weekend Tom went to the cinema with his cousin.', o: ['🏊', '🎬', '📚'], a: 1 },
        { t: 'lpic', say: 'It was very cloudy yesterday, but it didn\'t rain.', o: ['☁️', '🌧️', '☀️'], a: 0 },
        { t: 'lpic', say: 'Sally has got a bad toothache, so she must see the dentist.', o: ['🤧', '🦷', '🤕'], a: 1 },
        { t: 'lpic', say: 'The kangaroo is jumping next to the river.', o: ['🦘', '🐼', '🐬'], a: 0 } ] },
      { sk: 'L', title: 'Listening – Part 2', items: [
        { t: 'lwrite', q: 'Where does Peter live? On ___ Street.', say: 'Where does Peter live? He lives on Brown Street. That\'s B, R, O, W, N.', ans: ['Brown'] },
        { t: 'lwrite', q: 'What time does the film start?', say: 'What time does the film start? It starts at four o\'clock.', ans: ['4', 'four', '4 o clock', 'four o clock'] },
        { t: 'lwrite', q: 'How many people are in Peter\'s family?', say: 'How many people are in Peter\'s family? There are five people.', ans: ['5', 'five'] } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 1', items: [
        { t: 'def', pic: '📚', q: 'You can borrow books from here.', ans: ['library'] },
        { t: 'def', pic: '🌧️', q: 'This is water that falls from the sky.', ans: ['rain'] },
        { t: 'def', pic: '👩‍⚕️', q: 'This person helps you when you are ill.', ans: ['doctor', 'nurse'] } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 2', items: [
        { t: 'mcq', q: 'Mary: Where were you yesterday?  Jim: ___', o: ['I was at the swimming pool.', 'I am at home.', 'Yes, I was.'], a: 0 },
        { t: 'mcq', q: 'Mary: Do you want to play football?  Jim: ___', o: ['Good idea! Let\'s go.', 'It\'s Tuesday.', 'He is my brother.'], a: 0 } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 3 (story)', items: [
        { t: 'mcq', q: 'Last Sunday, Vicky and her dad went to the ___ to catch some fish. (river / library / shop)', o: ['river', 'library', 'shop'], a: 0 },
        { t: 'mcq', q: 'The weather was ___, so they took their coats. (windy / hungry / quiet)', o: ['windy', 'hungry', 'quiet'], a: 0 },
        { t: 'mcq', q: 'Vicky caught a big fish and she felt very ___ . (happy / tall / thirsty)', o: ['happy', 'tall', 'thirsty'], a: 0 },
        { t: 'mcq', q: 'Vicky\'s fish was ___ than her dad\'s fish.', o: ['bigger', 'big', 'biggest'], a: 0 } ] },
      { sk: 'S', title: 'Speaking', items: [
        { t: 'speak', pic: '🐱🐶🐰🚗', q: 'Which one is different? Why?', model: 'The car, because it is not an animal.', keys: ['car'], minw: 1 },
        { t: 'speak', q: 'What do you do after school?', model: 'I play football with my friends.', minw: 3 },
        { t: 'speak', q: 'What did you do last weekend?', model: 'I went to the park with my family.', minw: 3 } ] }
    ],
    flyers: [
      { sk: 'L', title: 'Listening – Part 1', items: [
        { t: 'lpic', say: 'Emma wants to be an astronaut when she grows up, because she loves the stars.', o: ['🧑‍🚀', '🧑‍🍳', '👮'], a: 0 },
        { t: 'lpic', say: 'We are going to fly to Paris, so don\'t forget your passport.', o: ['🎫', '🛂', '🗺️'], a: 1 },
        { t: 'lpic', say: 'In autumn the leaves fall from the trees.', o: ['🌷', '🍂', '⛄'], a: 1 } ] },
      { sk: 'L', title: 'Listening – Part 2', items: [
        { t: 'lwrite', q: 'Name of the hotel: The ___ Hotel', say: 'The name of our hotel is the Riverside Hotel. That\'s R, I, V, E, R, S, I, D, E.', ans: ['Riverside'] },
        { t: 'lwrite', q: 'Date of the school trip: the ___ of May', say: 'The school trip is on the twelfth of May.', ans: ['12th', '12', 'twelfth'] } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 1', items: [
        { t: 'def', pic: '🌋', q: 'This is a mountain with fire and hot rocks inside it.', ans: ['volcano'] },
        { t: 'def', pic: '🧳', q: 'You put your clothes in this when you go on holiday.', ans: ['suitcase'] },
        { t: 'def', pic: '🔭', q: 'Scientists use this to look at planets far away.', ans: ['telescope'] } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 2 (grammar)', items: [
        { t: 'mcq', q: 'I have lived in Hanoi ___ I was five.', o: ['since', 'for', 'ago'], a: 0 },
        { t: 'mcq', q: 'This is the boy ___ won the singing competition.', o: ['who', 'which', 'where'], a: 0 },
        { t: 'mcq', q: 'You ___ wear a helmet when you ride a motorbike.', o: ['must', 'mustn\'t', 'needn\'t'], a: 0 },
        { t: 'mcq', q: 'If I ___ a bird, I would fly over the ocean.', o: ['were', 'am', 'will be'], a: 0 } ] },
      { sk: 'RW', title: 'Reading & Writing – Part 3 (writing)', items: [
        { t: 'write', pic: '🏖️👨‍👩‍👧☀️🏐', q: 'Look at the picture. Write about what the family is doing at the beach (20 words or more).', min: 20, keys: ['beach', 'sun', 'sunny', 'family', 'play', 'playing', 'ball', 'swim', 'sea', 'water', 'happy'] } ] },
      { sk: 'S', title: 'Speaking', items: [
        { t: 'speak', q: 'Tell me about your best friend.', model: 'My best friend is Lan. She is kind and funny. We like reading together.', minw: 6 },
        { t: 'speak', q: 'What would you like to do in the future?', model: 'I would like to be a doctor because I want to help people.', minw: 6 },
        { t: 'speak', pic: '🌳🗑️♻️', q: 'How can we help the environment?', model: 'We can recycle paper and plastic and plant more trees.', keys: ['recycle', 'tree', 'plant', 'rubbish', 'plastic', 'clean', 'water', 'save'], minw: 5 } ] }
    ]
  };
  var mk = null;
  function renderMock(box){
    var lv = ST.lv, L = D.levels[lv];
    if (!mk || mk.lv !== lv) {
      var parts = MOCK[lv], n = parts.reduce(function(s, p){ return s + p.items.length; }, 0), best = ST.best[lv];
      box.innerHTML = lvBar() + '<div class="yle-card center"><div class="yle-big">' + L.ico + '</div><h3>Thi thử ' + L.n + '</h3><p>' + parts.length + ' phần · ' + n + ' câu · Nghe – Đọc & Viết – Nói. Làm trên giao diện giống bài thi máy tính: có đồng hồ, chấm sao từng câu và chấm <b>khiên ⭐</b> (1–5) cho mỗi kỹ năng.</p>' +
        (best ? '<p class="yle-placed">🏅 Kết quả tốt nhất: ' + ['L', 'RW', 'S'].map(function(k){ return skName(k) + ' ' + shields(best[k]); }).join(' · ') + '</p>' : '') +
        '<p class="note">🎧 Cần bật loa. 🎤 Phần Nói dùng micro (Chrome/Edge), không có micro thì gõ câu trả lời.</p><button class="btn btn-primary" id="mk-go">Bắt đầu thi thử</button><div class="ys-links" style="margin-top:14px"><small>Đề mẫu chính thức để luyện thêm (in ra giấy hoặc làm trên máy):</small>' + link('vol1') + link('vol2') + link('digital') + link('speak') + '</div></div>';
      lvBind(box, function(){ mk = null; renderMock(box); });
      $('mk-go').onclick = function(){ mk = { lv: lv, p: 0, i: 0, res: { L: [], RW: [], S: [] }, t0: Date.now() }; renderMock(box); };
      if (mk && mk.lv !== lv) mk = null;
      return;
    }
    var parts2 = MOCK[mk.lv];
    if (mk.p >= parts2.length) return mockEnd(box);
    var part = parts2[mk.p], q = part.items[mk.i];
    var totalQ = parts2.reduce(function(s, p){ return s + p.items.length; }, 0), doneQ = parts2.slice(0, mk.p).reduce(function(s, p){ return s + p.items.length; }, 0) + mk.i;
    var h = '<div class="yle-exam"><div class="ye-top"><b>' + L.ico + ' ' + L.n + '</b><span>' + esc(part.title) + '</span><span class="ye-clock" id="ye-clock">⏱ 00:00</span></div>' +
      '<div class="ye-prog"><i style="width:' + (doneQ / totalQ * 100) + '%"></i></div><div class="ye-body">' + qHTML(q, 'mk') + '</div>' +
      '<div class="ye-bot"><span>Câu ' + (doneQ + 1) + ' / ' + totalQ + '</span><button class="btn btn-ghost small" id="mk-skip">Bỏ qua →</button></div></div>';
    box.innerHTML = h;
    tickClock();
    function next(){ mk.i++; if (mk.i >= part.items.length) { mk.p++; mk.i = 0; } renderMock(box); }
    var gone = false;
    qBind(q, 'mk', function(ok){ if (gone) return; gone = true; mk.res[part.sk].push(ok); setTimeout(next, q.t === 'write' || q.t === 'speak' ? 2200 : 900); });
    $('mk-skip').onclick = function(){ if (gone) return; gone = true; mk.res[part.sk].push(false); next(); };
  }
  var clockT = null;
  function tickClock(){ clearInterval(clockT); clockT = setInterval(function(){ var el = $('ye-clock'); if (!el || !mk) { clearInterval(clockT); return; } var s = Math.floor((Date.now() - mk.t0) / 1000); el.textContent = '⏱ ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 1000); }
  function skName(k){ return k === 'L' ? '🎧 Nghe' : k === 'RW' ? '📖 Đọc & Viết' : '🗣️ Nói'; }
  function shields(p){ var n = Math.max(0, Math.min(5, Math.ceil(p * 5))); return '<span class="yle-sh">' + '⭐'.repeat(n) + '<i>' + '☆'.repeat(5 - n) + '</i></span>'; }
  function mockEnd(box){
    clearInterval(clockT);
    var r = {}, tot = 0, ok = 0;
    ['L', 'RW', 'S'].forEach(function(k){ var a = mk.res[k]; var c = a.filter(Boolean).length; r[k] = a.length ? c / a.length : 0; tot += a.length; ok += c; });
    var b = ST.best[mk.lv] || { L: 0, RW: 0, S: 0 }; ['L', 'RW', 'S'].forEach(function(k){ b[k] = Math.max(b[k] || 0, r[k]); }); ST.best[mk.lv] = b; save();
    var sum = Math.round(ok / tot * 15);
    LV.addXP(20, 'Thi thử ' + D.levels[mk.lv].short);
    LV.recordExam({ subject: 'english', name: 'Thi thử ' + D.levels[mk.lv].n, score: Math.round(ok / tot * 100) / 10, correct: ok, total: tot, t: Date.now() });
    var mins = Math.round((Date.now() - mk.t0) / 60000);
    box.innerHTML = '<div class="yle-card center"><div class="yle-big">🏆</div><h3>Kết quả thi thử ' + D.levels[mk.lv].n + '</h3><div class="yle-res">' + ['L', 'RW', 'S'].map(function(k){ return '<div><span>' + skName(k) + '</span>' + shields(r[k]) + '<small>' + Math.round(r[k] * 100) + '% đúng</small></div>'; }).join('') + '</div><p>Tổng: <b>' + sum + '/15 khiên</b> · Thời gian ' + mins + ' phút.</p><p class="note">' + (sum >= 12 ? '🌟 Rất tốt! Bé có thể thử cấp cao hơn.' : sum >= 9 ? '👍 Khá tốt. Ôn thêm kỹ năng có ít khiên nhất.' : '💪 Cần ôn thêm từ vựng và luyện nghe mỗi ngày 15 phút.') + ' (Thang khiên ở đây do LearnVerse quy đổi từ tỉ lệ đúng, chỉ để tham khảo.)</p><div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn btn-primary" id="mk-again">Thi lại</button><button class="btn btn-ghost" id="mk-words">Ôn từ vựng</button></div></div>';
    $('mk-again').onclick = function(){ mk = null; renderMock(box); };
    $('mk-words').onclick = function(){ mk = null; show('words'); };
    mk = null;
  }

  /* =========================================================
     TAB PHONICS — âm chữ cái, ghép âm, chữ ghép
     ========================================================= */
  OFF.rbs = ['Rainbow Phonics – kho slide Phonics miễn phí', 'https://www.rainbowphonics.com/learning-slideshows'];
  OFF.rbh = ['Rainbow Phonics – trang chủ', 'https://www.rainbowphonics.com/'];
  var PH = {
    letters: [['s', 'snake', '🐍'], ['a', 'ant', '🐜'], ['t', 'tiger', '🐯'], ['p', 'pig', '🐷'], ['i', 'insect', '🐞'], ['n', 'nest', '🪺'], ['m', 'moon', '🌙'], ['d', 'dog', '🐶'], ['g', 'goat', '🐐'], ['o', 'octopus', '🐙'], ['c', 'cat', '🐱'], ['k', 'kite', '🪁'], ['e', 'egg', '🥚'], ['u', 'umbrella', '☂️'], ['r', 'rabbit', '🐰'], ['h', 'hat', '🎩'], ['b', 'bus', '🚌'], ['f', 'fish', '🐟'], ['l', 'lion', '🦁'], ['j', 'jam', '🍓'], ['v', 'van', '🚐'], ['w', 'web', '🕸️'], ['x', 'fox', '🦊'], ['y', 'yo-yo', '🪀'], ['z', 'zebra', '🦓'], ['qu', 'queen', '👸']],
    cvc: [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['pig', '🐷'], ['bed', '🛏️'], ['hat', '🎩'], ['map', '🗺️'], ['cup', '🥤'], ['fox', '🦊'], ['hen', '🐔'], ['bus', '🚌'], ['net', '🥅'], ['box', '📦'], ['bug', '🐛'], ['pen', '🖊️'], ['six', '6️⃣'], ['jam', '🍓'], ['web', '🕸️'], ['van', '🚐'], ['mop', '🧹']],
    digraphs: [['sh', 'ship', '🚢'], ['ch', 'cheese', '🧀'], ['th', 'thumb', '👍'], ['ng', 'ring', '💍'], ['ck', 'duck', '🦆'], ['ee', 'bee', '🐝'], ['oo', 'moon', '🌙'], ['ai', 'rain', '🌧️'], ['oa', 'boat', '⛵'], ['ar', 'car', '🚗'], ['or', 'fork', '🍴'], ['ow', 'cow', '🐄'], ['igh', 'light', '💡'], ['ur', 'purse', '👛'], ['er', 'flower', '🌸'], ['oi', 'coin', '🪙']]
  };
  var phMode = 'letters', phGame = null;
  function renderPhonics(box){
    var h = '<div class="yle-hero ph"><div><h3>🔤 Phonics — học đọc theo âm</h3><p>Bé học <b>âm</b> của chữ cái (không phải tên chữ cái), rồi <b>ghép âm</b> thành từ như c-a-t → cat. Học theo thứ tự: âm đơn → từ 3 chữ (CVC) → chữ ghép (sh, ch, ee, oo…).</p><div class="ys-links"><small>Kho slide Phonics miễn phí (theo video bạn gửi):</small>' + link('rbs') + link('rbh') + '</div></div></div>';
    h += '<div class="pill-row" style="margin:12px 0">' + [['letters', '🅰️ Âm chữ cái'], ['cvc', '🧩 Ghép âm CVC'], ['digraphs', '👯 Chữ ghép'], ['game', '🎮 Trò chơi âm đầu']].map(function(x){ return '<button class="pill' + (phMode === x[0] ? ' active' : '') + '" data-pm="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    if (phMode === 'letters' || phMode === 'digraphs') {
      var L = PH[phMode];
      h += '<div class="ph-grid">' + L.map(function(x, i){ return '<button class="ph-card" data-i="' + i + '"><b>' + x[0] + '</b><span>' + x[2] + '</span><small>' + esc(x[1]) + '</small></button>'; }).join('') + '</div>';
      h += '<p class="note">👆 Bấm thẻ: máy đọc từ mẫu (ví dụ <b>s – snake</b>). Bố mẹ phát âm mẫu âm đứng riêng (/s/ kéo dài “sss”, không đọc “ét-xì”) để bé bắt chước — giọng máy đọc âm lẻ thường chưa chuẩn.</p>';
    } else if (phMode === 'cvc') {
      h += '<div class="ph-grid big">' + PH.cvc.map(function(x, i){ return '<button class="ph-word" data-w="' + i + '"><span>' + x[1] + '</span><b>' + x[0].split('').map(function(c){ return '<i>' + c + '</i>'; }).join('') + '</b></button>'; }).join('') + '</div><p class="note">👆 Bấm từ: từng chữ sáng lên lần lượt (bé đọc từng âm), rồi máy đọc chậm và đọc nhanh cả từ — đó chính là <b>ghép âm (blending)</b>.</p>';
    } else {
      if (!phGame) phGame = { n: 0, ok: 0 };
      var w = pick(PH.cvc.concat(PH.letters.map(function(x){ return [x[1], x[2]]; }))), first = w[0][0], opts = shuffle([first].concat(shuffle('abcdefghlmnoprstuw'.split('').filter(function(c){ return c !== first; })).slice(0, 3)));
      h += '<div class="yle-card center"><p class="yq-ins">🎧 Nghe từ — từ này bắt đầu bằng chữ nào?</p><div class="yq-bigpic">' + w[1] + '</div><button class="yle-play" id="pg-play">🔊 Nghe</button><div class="yq-opts">' + opts.map(function(c){ return '<button class="yq-opt ph-opt" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div><p class="yq-fb" id="pg-fb"></p><span class="chip-s ok">⭐ ' + phGame.ok + '/' + phGame.n + '</span></div>';
      box.innerHTML = h; bindPm(box);
      var play = function(){ say(w[0]); }; $('pg-play').onclick = play; setTimeout(play, 250);
      box.querySelectorAll('[data-c]').forEach(function(b){ b.onclick = function(){ if (phGame.lock) return; phGame.lock = true; var ok = b.getAttribute('data-c') === first; b.classList.add(ok ? 'right' : 'wrong'); phGame.n++; if (ok) { phGame.ok++; if (phGame.ok % 5 === 0) LV.addXP(4, 'Phonics'); } $('pg-fb').innerHTML = ok ? '🌟 Đúng! <b>' + w[0] + '</b> bắt đầu bằng âm <b>' + first + '</b>.' : '💪 Từ <b>' + w[0] + '</b> bắt đầu bằng <b>' + first + '</b>.'; LV.recordAnswer('language', 'Phonics', ok); setTimeout(function(){ phGame.lock = false; renderPhonics(box); }, 1100); }; });
      return;
    }
    box.innerHTML = h; bindPm(box);
    box.querySelectorAll('.ph-card').forEach(function(b){ b.onclick = function(){ var x = PH[phMode][+b.getAttribute('data-i')]; b.classList.add('lit'); setTimeout(function(){ b.classList.remove('lit'); }, 900); say(x[1]); LV.track('phonics', { s: x[0] }); }; });
    box.querySelectorAll('.ph-word').forEach(function(b){ b.onclick = function(){ var x = PH.cvc[+b.getAttribute('data-w')], is = b.querySelectorAll('i'), k = 0; (function nx(){ is.forEach(function(e, j){ e.classList.toggle('on', j === k); }); if (k < is.length) { k++; setTimeout(nx, 650); } else { is.forEach(function(e){ e.classList.add('on'); }); say(x[0], 0.45, function(){ setTimeout(function(){ say(x[0], 0.9); is.forEach(function(e){ e.classList.remove('on'); }); }, 200); }); } })(); LV.addXP(1, 'Ghép âm ' + x[0]); }; });
  }
  function bindPm(box){ box.querySelectorAll('[data-pm]').forEach(function(b){ b.onclick = function(){ phMode = b.getAttribute('data-pm'); renderPhonics(box); }; }); }

  /* =========================================================
     KHUNG
     ========================================================= */
  var TABS = [['path', '🧭 Lộ trình'], ['phonics', '🔤 Phonics'], ['place', '🎯 Test xếp trình độ'], ['words', '📚 Từ vựng sách tranh'], ['games', '🎮 Trò chơi & bài hát'], ['mock', '📝 Thi thử']];
  function show(t){
    tab = t; if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch(e){}
    root.querySelectorAll('.yle-tabs .tab').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-y') === t); });
    var box = $('yle-body');
    if (t === 'path') renderPath(box); else if (t === 'phonics') renderPhonics(box); else if (t === 'place') renderPlace(box); else if (t === 'words') renderWords(box); else if (t === 'games') renderGames(box); else renderMock(box);
    LV.track('yle_tab', { t: t });
  }
  function init(){
    root = $('yle-root'); if (!root) return;
    root.innerHTML = '<div class="tabs yle-tabs">' + TABS.map(function(x){ return '<button class="tab" data-y="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div id="yle-body"></div>';
    root.querySelectorAll('.yle-tabs .tab').forEach(function(b){ b.onclick = function(){ show(b.getAttribute('data-y')); }; });
    show('path');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.LVYLE = { show: function(t){ LV.show('yle'); show(t || 'path'); }, MOCK: MOCK, PLACE: PLACE };
})();
