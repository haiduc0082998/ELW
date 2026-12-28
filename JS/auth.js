/* Đăng nhập / đăng ký (bản demo lưu trong trình duyệt — không dùng cho dữ liệu thật) */
(function(){
  function lsGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function lsSet(k, v){ try { localStorage.setItem(k, v); return true; } catch(e){ return false; } }
  // Băm mật khẩu (cyrb53) để không lưu mật khẩu dạng chữ thường
  function hash(str, seed){
    var h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (var i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  function users(){ try { return JSON.parse(lsGet('lv_users') || '{}') || {}; } catch(e){ return {}; } }
  function saveUsers(u){ return lsSet('lv_users', JSON.stringify(u)); }
  function login(name, email){ lsSet('lv_user', JSON.stringify({ name: name, email: email })); location.href = 'main.html'; }

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', function(){
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    lsSet('lv_theme', next);
  });

  var guest = document.getElementById('guest');
  if (guest) guest.addEventListener('click', function(){ login('Bạn mới', 'guest@learnverse.local'); });

  var lf = document.getElementById('login-form');
  if (lf) lf.addEventListener('submit', function(e){
    e.preventDefault();
    var email = document.getElementById('log-email').value.trim().toLowerCase();
    var pass = document.getElementById('log-pass').value;
    var err = document.getElementById('log-err');
    var all = users(), u = all[email];
    if (!u) { err.textContent = 'Email này chưa được đăng ký.'; return; }
    var ok = u.hash ? u.hash === hash(pass, email.length) : u.pass === pass;
    if (!ok) { err.textContent = 'Sai mật khẩu. Vui lòng thử lại.'; return; }
    if (!u.hash) { u.hash = hash(pass, email.length); delete u.pass; all[email] = u; saveUsers(all); } // nâng cấp tài khoản cũ
    login(u.name, email);
  });

  var rf = document.getElementById('reg-form');
  if (rf) rf.addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('reg-name').value.trim();
    var email = document.getElementById('reg-email').value.trim().toLowerCase();
    var pass = document.getElementById('reg-pass').value;
    var confirm = document.getElementById('reg-confirm').value;
    var grade = document.getElementById('reg-grade').value;
    var err = document.getElementById('reg-err');
    err.className = 'auth-err';
    if (!name) { err.textContent = 'Vui lòng nhập tên hiển thị.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Email chưa đúng định dạng.'; return; }
    if (pass.length < 6) { err.textContent = 'Mật khẩu phải có ít nhất 6 ký tự.'; return; }
    if (pass !== confirm) { err.textContent = 'Hai mật khẩu không khớp nhau.'; return; }
    var all = users();
    if (all[email]) { err.textContent = 'Email này đã được đăng ký. Hãy đăng nhập.'; return; }
    all[email] = { name: name, hash: hash(pass, email.length), grade: grade, created: Date.now() };
    if (!saveUsers(all)) { err.textContent = 'Trình duyệt đang chặn lưu dữ liệu (chế độ ẩn danh?).'; return; }
    // gợi ý trình độ ban đầu cho mục Luyện thi / Tiếng Anh
    var lvMap = { '6': ['ts10', 'ket'], '7': ['ts10', 'ket'], '8': ['ts10', 'pet'], '9': ['ts10', 'thpt10'], '10': ['thpt', 'fce'], '11': ['thpt', 'fce'], '12': ['thpt', 'thptqg'], 'other': ['thpt', 'c1'] };
    var lv = lvMap[grade] || ['ts10', 'starters'];
    lsSet('lv:' + email + ':exam_level', JSON.stringify(lv[0]));
    lsSet('lv:' + email + ':lang_lv', JSON.stringify(lv[1]));
    err.className = 'auth-err auth-ok';
    err.textContent = 'Đăng ký thành công! Đang vào trung tâm học tập…';
    setTimeout(function(){ login(name, email); }, 700);
  });
})();
