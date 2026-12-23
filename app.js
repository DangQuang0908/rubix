{
  // ===== Tiện ích =====
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => new Date().toLocaleDateString('en-CA');
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString('en-CA'); };
  const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const M = (pose, still) => Mascot.svg(pose, { still });
  const fmt = ms => { if (ms == null || !isFinite(ms)) return '—'; const s = ms / 1000; return s >= 60 ? Math.floor(s / 60) + ':' + (s % 60).toFixed(2).padStart(5, '0') : s.toFixed(2); };
  const HEART_MS = 30 * 60 * 1000, MAX_HEARTS = 5;

  const I = {
    fire: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/><path fill="#ffd500" d="M12 13c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1-3 1 1 2 0 2-2z"/></svg>',
    gem: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 3h12l4 6-10 12L2 9z"/><path fill="#fff" opacity=".45" d="M6 3l3 6H2zM9 9h6l-3 12z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21 3.5 12.6A5 5 0 0 1 12 6a5 5 0 0 1 8.5 6.6z"/><path fill="#fff" opacity=".4" d="M7 7.5a3 3 0 0 0-2 3"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="m12 2 3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5v14c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z"/><path stroke="#fff" stroke-width="1.6" d="M12 5.5v14"/></svg>',
    cube: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 21 7v10l-9 5-9-5V7z"/><path stroke="#fff" stroke-width="1.3" fill="none" d="M3 7l9 5 9-5M12 12v10M6 8.7v10M9 10.4v10M15 10.4v10M18 8.7v10"/></svg>',
    dumb: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M2 10h3V7h3v10H5v-3H2zM22 10h-3V7h-3v10h3v-3h3zM8 11h8v2H8z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 3h12v5a6 6 0 0 1-12 0zM3 4h3v3a3 3 0 0 1-3-3zm18 0h-3v3a3 3 0 0 0 3-3zM10 14h4v3h3v4H7v-4h3z"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle fill="currentColor" cx="12" cy="8" r="4.5"/><path fill="currentColor" d="M3 21c1-5 5-7 9-7s8 2 9 7z"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 4h3l2 10h10l2-7H7.2L6.6 4z"/><circle fill="currentColor" cx="9" cy="19" r="2"/><circle fill="currentColor" cx="17" cy="19" r="2"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M5 5l14 14M19 5 5 19"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect fill="currentColor" x="5" y="10" width="14" height="11" rx="3"/><path stroke="currentColor" stroke-width="2.6" fill="none" d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none" d="m4 12 5 5L20 6"/></svg>',
    snow: '<svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>',
    crown: '<svg viewBox="0 0 24 24" style="color:#e0a100"><path fill="currentColor" d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z"/><path fill="#fff" opacity=".5" d="M6 17h12v1.5H6z"/></svg>',
    timer: '<svg viewBox="0 0 24 24"><circle stroke="currentColor" stroke-width="2.6" fill="none" cx="12" cy="13" r="8"/><path stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M12 13V9M9 2h6"/></svg>'
  };

  // ===== Lưu trữ: db của artifact nếu có, không thì localStorage =====
  const LS = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } },
    del(k) { try { localStorage.removeItem(k); } catch { } }
  };
  let db = null, fbAuth = null;
  async function connect() {
    // Bản Vercel: dùng Firebase Firestore nếu đã dán cấu hình vào js/firebase-config.js
    const cfg = window.FIREBASE_CONFIG;
    if (cfg && cfg.apiKey && cfg.projectId && window.firebase) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(cfg);
        db = firebase.firestore();
        fbAuth = firebase.auth ? firebase.auth() : null;
        return;
      } catch (x) { console.warn('Firebase lỗi, dùng bộ nhớ trình duyệt', x); db = null; }
    }
    let p = Promise.resolve(null);
    try { if (window.claude?.use) p = window.claude.use('db'); } catch { }
    db = await Promise.race([Promise.resolve(p).catch(() => null), new Promise(r => setTimeout(() => r(null), 9000))]);
  }
  const store = {
    async getAcc(u) { if (db) { const s = await db.doc('accounts/' + u).get(); return s.exists ? s.data() : null; } return LS.get('rbx_acc_' + u); },
    async setAcc(u, d) { if (db) return db.doc('accounts/' + u).set(d); LS.set('rbx_acc_' + u, d); },
    async getProg(u) { if (db) { const s = await db.doc('progress/' + u).get(); return s.exists ? JSON.parse(JSON.stringify(s.data())) : null; } return LS.get('rbx_prog_' + u); },
    async setProg(u, d) { if (db) return db.doc('progress/' + u).set(d); LS.set('rbx_prog_' + u, d); },
    async board() {
      if (!db) return P ? [P] : [];
      let snap;
      try { snap = await db.collection('progress').orderBy('xp', 'desc').limit(30).get(); }
      catch { snap = await db.collection('progress').get(); }
      return snap.docs.map(d => d.data()).sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 30);
    }
  };

  async function sha(s) {
    try {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    } catch {
      let h = 5381; for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0; return 'x' + h.toString(16);
    }
  }

  // ===== Trạng thái =====
  let U = null, P = null;
  let saving = false, again = false;
  async function save() {
    if (!U || !P) return;
    if (saving) { again = true; return; }
    saving = true;
    try { await store.setProg(U, P); } catch { toast('Chưa lưu được tiến độ, sẽ thử lại'); }
    saving = false;
    if (again) { again = false; save(); }
  }
  const COLORS = ['#1e6bff', '#e6261f', '#00a651', '#ff8a00', '#8e44ad', '#e0a100', '#0aa3c2'];
  const fresh = (u, name) => ({
    user: u, name, xp: 0, gems: 50, hearts: MAX_HEARTS, heartsTs: Date.now(), streak: 0, best: 0, lastDay: '',
    freezes: 0, goal: 20, day: today(), dayXp: 0, done: {}, times: [], ach: [], perfect: 0, pose: 'idle',
    color: COLORS[Math.floor(Math.random() * COLORS.length)], created: Date.now()
  });

  // ===== VIP =====
  const PLANS = [
    { id: 'W', name: 'Gói tuần', days: 7, price: 2000 },
    { id: 'M', name: 'Gói tháng', days: 30, price: 5000, tag: 'Phổ biến' },
    { id: 'Y', name: 'Gói năm', days: 365, price: 39000, tag: 'Tiết kiệm nhất' }
  ];
  const vnd = n => Number(n || 0).toLocaleString('vi-VN') + 'đ';
  let VIP = { until: 0 };
  const isVip = () => (VIP.until || 0) > Date.now();
  async function loadVip() {
    if (!db || !U) return;
    try { const s = await db.doc('vip/' + U).get(); VIP = s.exists ? { ...s.data() } : { until: 0 }; } catch { }
  }
  const ADMIN_CFG = () => window.RUBIX_ADMIN || {};
  const isAdminUser = () => (ADMIN_CFG().users || []).map(x => String(x).toLowerCase()).includes(U);

  const ALL = []; Course.units.forEach((u, ui) => u.lessons.forEach(l => ALL.push({ l, u, ui })));
  const isDone = id => (P.done[id] || 0) > 0;
  const unlocked = i => i === 0 || isVip() || isDone(ALL[i - 1].l.id);
  const lessonsDone = () => Object.values(P.done).filter(n => n > 0).length;

  function regen() {
    const now = Date.now();
    if (P.hearts >= MAX_HEARTS) { P.heartsTs = now; return; }
    const n = Math.floor((now - P.heartsTs) / HEART_MS);
    if (n > 0) { P.hearts = Math.min(MAX_HEARTS, P.hearts + n); P.heartsTs = P.hearts >= MAX_HEARTS ? now : P.heartsTs + n * HEART_MS; }
  }
  function dailyCheck() {
    let changed = false;
    const t = today();
    if (P.day !== t) { P.day = t; P.dayXp = 0; changed = true; }
    if (P.streak > 0 && P.lastDay && dayDiff(P.lastDay, t) > 1) {
      const missed = dayDiff(P.lastDay, t) - 1;
      if (P.freezes >= missed) { P.freezes -= missed; P.lastDay = yesterday(); toast('Đá băng đã giữ chuỗi của bạn!'); }
      else { P.streak = 0; }
      changed = true;
    }
    return changed;
  }
  function addXp(n) { P.xp += n; P.dayXp += n; }
  function extendStreak() {
    const t = today();
    if (P.lastDay === t) return false;
    P.streak = P.lastDay === yesterday() ? P.streak + 1 : 1;
    P.lastDay = t; P.best = Math.max(P.best, P.streak);
    return true;
  }

  const unitDone = id => Course.units.find(u => u.id === id).lessons.every(l => isDone(l.id));
  const aoN = (n) => {
    const xs = P.times.slice(0, n).map(x => x.t);
    if (xs.length < n) return null;
    const s = xs.slice().sort((a, b) => a - b).slice(1, -1);
    return s.reduce((a, b) => a + b, 0) / s.length;
  };
  const bestTime = () => P.times.length ? Math.min(...P.times.map(x => x.t)) : null;
  const ACH = [
    { id: 'first', name: 'Bước đầu tiên', desc: 'Xong bài học đầu tiên', ic: 'star', c: '#2bb34a', ok: () => lessonsDone() >= 1 },
    { id: 'perfect', name: 'Hoàn hảo', desc: 'Một bài không sai câu nào', ic: 'check', c: '#1cb0f6', ok: () => P.perfect >= 1 },
    { id: 's3', name: 'Lửa nhỏ', desc: 'Chuỗi 3 ngày', ic: 'fire', c: '#ff8a00', ok: () => P.best >= 3 },
    { id: 's7', name: 'Một tuần', desc: 'Chuỗi 7 ngày', ic: 'fire', c: '#ff5a00', ok: () => P.best >= 7 },
    { id: 's30', name: 'Cháy cả tháng', desc: 'Chuỗi 30 ngày', ic: 'fire', c: '#e6261f', ok: () => P.best >= 30 },
    { id: 'x100', name: '100 XP', desc: 'Đạt 100 XP', ic: 'bolt', c: '#e0a100', ok: () => P.xp >= 100 },
    { id: 'x500', name: '500 XP', desc: 'Đạt 500 XP', ic: 'bolt', c: '#e08a00', ok: () => P.xp >= 500 },
    { id: 'lbl', name: 'Giải được rồi!', desc: 'Xong chương Hoàn thành cục', ic: 'cube', c: '#8e44ad', ok: () => unitDone('u6') },
    { id: 'oll', name: 'Bậc thầy OLL', desc: 'Xong chương 2-look OLL', ic: 'star', c: '#e0a100', ok: () => unitDone('u8') },
    { id: 'pll', name: 'Bậc thầy PLL', desc: 'Xong chương 2-look PLL', ic: 'trophy', c: '#1e6bff', ok: () => unitDone('u9') },
    { id: 't120', name: 'Dưới 2 phút', desc: 'Bấm giờ dưới 2:00', ic: 'timer', c: '#2bb34a', ok: () => bestTime() != null && bestTime() < 120000 },
    { id: 't60', name: 'Dưới 1 phút', desc: 'Bấm giờ dưới 1:00', ic: 'timer', c: '#ff8a00', ok: () => bestTime() != null && bestTime() < 60000 },
    { id: 't30', name: 'Dưới 30 giây', desc: 'Bấm giờ dưới 0:30', ic: 'timer', c: '#e6261f', ok: () => bestTime() != null && bestTime() < 30000 }
  ];
  function checkAch() {
    const got = [];
    for (const a of ACH) if (!P.ach.includes(a.id) && a.ok()) { P.ach.push(a.id); got.push(a); }
    got.forEach((a, i) => setTimeout(() => toast('Thành tích mới: ' + a.name), 600 + i * 1600));
    return got;
  }

  let toastT;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
    document.body.appendChild(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2400);
  }
  function sheet(html, onReady) {
    const p = document.createElement('div'); p.className = 'pop';
    p.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    p.addEventListener('click', e => { if (e.target === p) p.remove(); });
    document.body.appendChild(p); onReady?.(p, () => p.remove());
    return p;
  }

  // ===== Đăng nhập / đăng ký =====
  let regMode = false;
  function showAuth() {
    $('#boot').classList.add('hide'); $('#app').classList.add('hide'); $('#tabs').classList.add('hide');
    $('#auth').classList.remove('hide');
    $('#authM').innerHTML = M('cheer');
    $('#authNote').textContent = db ? 'Đừng dùng mật khẩu thật của bạn ở đây — chỉ cần mã PIN dễ nhớ.' : 'Tài khoản và tiến độ được lưu trên trình duyệt này. Đừng dùng mật khẩu thật.';
  }
  function setReg(on) {
    regMode = on;
    $('#tabLogin').setAttribute('aria-selected', !on); $('#tabReg').setAttribute('aria-selected', on);
    $('#nameRow').classList.toggle('hide', !on);
    $('#authBtn').textContent = on ? 'Tạo tài khoản' : 'Đăng nhập';
    $('#authErr').textContent = '';
    $('#authM').innerHTML = M(on ? 'love' : 'cheer');
  }
  $('#tabLogin').onclick = () => setReg(false);
  $('#tabReg').onclick = () => setReg(true);
  $('#authForm').addEventListener('submit', async e => {
    e.preventDefault();
    const err = $('#authErr'), btn = $('#authBtn');
    const u = $('#fUser').value.trim().toLowerCase(), pin = $('#fPin').value.trim(), name = $('#fName').value.trim();
    err.textContent = '';
    if (!/^[a-z0-9_]{3,16}$/.test(u)) { err.textContent = 'Tên đăng nhập 3–16 ký tự: chữ thường, số hoặc _'; return; }
    if (!/^\d{4,6}$/.test(pin)) { err.textContent = 'Mã PIN gồm 4–6 chữ số'; return; }
    if (regMode && name.length < 2) { err.textContent = 'Nhập tên hiển thị (ít nhất 2 ký tự)'; return; }
    btn.disabled = true; btn.textContent = 'Đang xử lý…';
    try {
      const acc = await store.getAcc(u);
      if (regMode) {
        if (acc) { err.textContent = 'Tên đăng nhập đã có người dùng'; return; }
        const salt = Math.random().toString(36).slice(2, 10);
        await store.setAcc(u, { name, salt, hash: await sha(salt + ':' + pin), created: Date.now() });
        P = fresh(u, name); U = u; await store.setProg(u, P);
        LS.set('rbx_session', { u, db: !!db });
        enterApp(true);
      } else {
        if (!acc || acc.hash !== await sha(acc.salt + ':' + pin)) { err.textContent = 'Sai tên đăng nhập hoặc mã PIN'; $('#authM').innerHTML = M('sad'); return; }
        U = u; P = await store.getProg(u) || fresh(u, acc.name);
        LS.set('rbx_session', { u, db: !!db });
        enterApp(false);
      }
    } catch (x) {
      err.textContent = 'Có lỗi kết nối, thử lại nhé';
    } finally { btn.disabled = false; btn.textContent = regMode ? 'Tạo tài khoản' : 'Đăng nhập'; }
  });

  function logout() {
    LS.del('rbx_session'); U = null; P = null; VIP = { until: 0 };
    $('#fPin').value = ''; setReg(false); showAuth(); location.hash = '';
  }

  // ===== Khung app =====
  const TABS = [['hoc', 'Học', 'book'], ['luyen', 'Luyện', 'dumb'], ['xephang', 'Xếp hạng', 'trophy'], ['hoso', 'Hồ sơ', 'user'], ['cuahang', 'Cửa hàng', 'cart']];
  function enterApp(isNew) {
    regen(); dailyCheck(); checkAch(); save();
    loadVip().then(() => { if (P) route(); });
    $('#boot').classList.add('hide'); $('#auth').classList.add('hide');
    $('#app').classList.remove('hide'); $('#tabs').classList.remove('hide');
    $('#tabsIn').innerHTML = TABS.map(([id, n, ic]) => `<a href="#${id}" data-t="${id}">${I[ic]}<span>${n}</span></a>`).join('');
    if (!location.hash) location.hash = 'hoc'; else route();
    if (isNew) setTimeout(() => sheet(`<div class="say"><div>${M('love')}</div><div class="bubble"><h3>Chào ${esc(P.name)}!</h3><p>Mình là Rubix. Mỗi ngày học vài phút, giữ chuỗi lửa và cùng nhau giải rubik nhé!</p></div></div><button class="btn wide" id="go">Bắt đầu thôi</button>`, (p, close) => p.querySelector('#go').onclick = close), 300);
  }
  function statsHtml() {
    const doneToday = P.lastDay === today();
    return `<button class="stat st-fire ${doneToday ? '' : 'st-off'}" data-act="streak" aria-label="Chuỗi ${P.streak} ngày">${I.fire}${P.streak}</button>
      <button class="stat st-gem" data-act="gem" aria-label="${P.gems} đá quý">${I.gem}${P.gems}</button>
      <button class="stat st-heart" data-act="heart" aria-label="${isVip() ? 'Tim vô hạn' : P.hearts + ' tim'}">${I.heart}${isVip() ? '∞' : P.hearts}</button>
      <button class="stat st-xp" data-act="xp" aria-label="${P.xp} XP">${I.bolt}${P.xp}</button>`;
  }
  function bindStats(root) {
    root.querySelectorAll('[data-act]').forEach(b => b.onclick = () => ({
      streak: streakSheet, heart: heartSheet,
      gem: () => location.hash = 'cuahang', xp: () => location.hash = 'hoso',
      prac: startPractice, timer: () => location.hash = 'luyen', board: () => location.hash = 'xephang'
    })[b.dataset.act]());
  }
  function topbar() {
    regen();
    $('#topbar').innerHTML = statsHtml();
    bindStats($('#topbar'));
    sidePanel();
  }
  // Cột bên phải trên máy tính
  function sidePanel() {
    const side = $('#side');
    if (!side) return;
    const goalPct = Math.min(100, Math.round(P.dayXp / P.goal * 100));
    const doneToday = P.lastDay === today();
    side.innerHTML = `<div class="side-stats">${statsHtml()}</div>
      <div class="side-card"><div class="say" style="grid-template-columns:90px minmax(0,1fr);margin:0"><div>${M(P.dayXp >= P.goal ? 'fire' : doneToday ? 'thumbs' : P.streak ? 'sleep' : 'point', true)}</div>
        <div><h3>Mục tiêu hôm nay</h3><div class="gbar"><i style="width:${goalPct}%"></i></div><small style="color:var(--mut)">${P.dayXp}/${P.goal} XP</small></div></div></div>
      <div class="side-card"><h3>${I.fire.replace('<svg', '<svg width="22" height="22" style="color:var(--org);vertical-align:-4px"')} Chuỗi ${P.streak} ngày</h3>
        <p style="margin:0 0 10px;color:var(--mut)">${doneToday ? 'Hôm nay đã giữ lửa rồi!' : 'Học 1 bài hôm nay để giữ chuỗi.'} Kỷ lục ${P.best} ngày.</p>
        <button class="btn ghost wide" data-act="prac">Ôn tập nhanh</button></div>
      <div class="side-card"><h3>Bấm giờ</h3><div class="trow"><div><b>Tốt nhất</b><span>${fmt(bestTime())}</span></div><div><b>Ao5</b><span>${fmt(aoN(5))}</span></div><div><b>Lần giải</b><span>${P.times.length}</span></div></div>
        <button class="btn ghost wide" data-act="timer" style="margin-top:10px">Mở đồng hồ</button></div>
      <div class="side-card"><h3>Thành tích</h3><p style="margin:0 0 10px;color:var(--mut)">Đã mở ${P.ach.length}/${ACH.length} huy hiệu.</p><button class="btn ghost wide" data-act="board">Bảng xếp hạng</button></div>`;
    bindStats(side);
  }
  function streakSheet() {
    const t = today(); const days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
    const on = d => { const s = d.toLocaleDateString('en-CA'); return P.streak > 0 && P.lastDay && dayDiff(s, P.lastDay) >= 0 && dayDiff(s, P.lastDay) < P.streak; };
    sheet(`<div style="text-align:center"><div style="width:150px;margin:auto">${M(P.lastDay === t ? 'fire' : 'sleep')}</div>
      <h3>Chuỗi ${P.streak} ngày</h3><p style="color:var(--mut);margin:0 0 12px">${P.lastDay === t ? 'Hôm nay đã giữ lửa rồi, giỏi lắm!' : P.streak ? 'Học 1 bài hôm nay để giữ chuỗi nhé!' : 'Học 1 bài để bắt đầu chuỗi!'}</p>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:14px">${days.map(d => `<div style="text-align:center;font-size:13px;color:var(--mut)">${['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()]}<div style="margin-top:4px;height:34px;border-radius:50%;display:grid;place-items:center;background:${on(d) ? 'var(--org)' : 'var(--line)'};color:#fff">${on(d) ? I.fire.replace('<svg', '<svg width="20" height="20"') : ''}</div></div>`).join('')}</div>
      <p style="margin:0 0 14px">Kỷ lục: <b>${P.best} ngày</b> · Đá băng: <b>${P.freezes}</b></p>
      <button class="btn wide" id="ok">Tuyệt</button></div>`, (p, c) => p.querySelector('#ok').onclick = c);
  }
  function heartSheet() {
    regen();
    if (isVip()) { sheet(`<div class="say"><div>${M('love')}</div><div class="bubble"><h3>Tim vô hạn</h3><p>Bạn đang là VIP đến ${new Date(VIP.until).toLocaleDateString('vi-VN')}. Sai bao nhiêu cũng không mất tim!</p></div></div><button class="btn wide" id="ok">Tuyệt</button>`, (p, c) => p.querySelector('#ok').onclick = c); return; }
    const next = P.hearts < MAX_HEARTS ? Math.ceil((HEART_MS - (Date.now() - P.heartsTs)) / 60000) : 0;
    sheet(`<div class="say"><div>${M(P.hearts ? 'love' : 'cry')}</div><div class="bubble"><h3>${P.hearts}/${MAX_HEARTS} tim</h3><p>${P.hearts < MAX_HEARTS ? `Tim tiếp theo sau ${next} phút.` : 'Đầy tim rồi!'} Trả lời sai sẽ mất 1 tim. Ôn tập để nhận thêm tim.</p></div></div>
      <div class="row"><button class="btn ghost" id="pr">Ôn tập +1 tim</button><button class="btn" id="sh">Cửa hàng</button></div>`, (p, c) => {
      p.querySelector('#pr').onclick = () => { c(); startPractice(); };
      p.querySelector('#sh').onclick = () => { c(); location.hash = 'cuahang'; };
    });
  }

  function route() {
    if (!P) return;
    const tab = (location.hash || '#hoc').slice(1);
    if (tab === 'admin') { document.querySelectorAll('#tabsIn a').forEach(a => a.removeAttribute('aria-current')); topbar(); stopTimerLoop(); viewAdmin(); window.scrollTo(0, 0); return; }
    const known = TABS.some(t => t[0] === tab) ? tab : 'hoc';
    document.querySelectorAll('#tabsIn a').forEach(a => { if (a.dataset.t === known) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    topbar();
    stopTimerLoop();
    ({ hoc: viewLearn, luyen: viewPractice, xephang: viewBoard, hoso: viewProfile, cuahang: viewShop })[known]();
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', route);

  // ===== Màn Học: lộ trình =====
  const OFF = [0, 52, 78, 52, 0, -52, -78, -52];
  const UNIT_POSES = ['point', 'read', 'think', 'spin', 'dance', 'thumbs', 'wink', 'love', 'fire', 'cheer'];
  function viewLearn() {
    const v = $('#view');
    const curIdx = ALL.findIndex((x, i) => !isDone(x.l.id) && unlocked(i));
    const goalPct = Math.min(100, Math.round(P.dayXp / P.goal * 100));
    const doneToday = P.lastDay === today();
    const mood = P.dayXp >= P.goal ? 'fire' : (!doneToday && P.streak > 0) ? 'sleep' : 'point';
    const msg = P.dayXp >= P.goal ? 'Xong mục tiêu hôm nay rồi! Học thêm để leo bảng xếp hạng nhé.' : (!doneToday && P.streak > 0) ? `Chuỗi ${P.streak} ngày đang chờ bạn. Học 1 bài để giữ lửa!` : 'Hôm nay mình học gì nào? Bấm vào bài đang sáng nhé!';
    let html = `<div class="view">${db ? '' : '<div class="banner">Tiến độ đang lưu trên trình duyệt này (máy khác sẽ không thấy).</div>'}
      <div class="say" style="margin-bottom:8px"><button id="homeM" style="border:0;background:none;padding:0;cursor:pointer" aria-label="Chạm vào Rubix">${M(mood)}</button>
      <div class="bubble"><p>${esc(msg)}</p><div class="gbar" aria-label="Mục tiêu ngày"><i style="width:${goalPct}%"></i></div><small style="color:var(--mut)">${P.dayXp}/${P.goal} XP hôm nay</small></div></div>`;
    let idx = 0;
    Course.units.forEach((u, ui) => {
      html += `<div class="unit" style="background:${u.color}"><div><h2>Chương ${ui + 1}: ${esc(u.title)}</h2><p>${esc(u.desc)}</p></div><button class="guide" data-guide="${ui}">${I.book.replace('<svg', '<svg width="20" height="20" style="vertical-align:-4px"')} Ôn lý thuyết</button></div><div class="path">`;
      const mid = Math.floor(u.lessons.length / 2);
      u.lessons.forEach((l, li) => {
        const i = idx++, off = OFF[i % OFF.length];
        const done = isDone(l.id), open = unlocked(i), cur = i === curIdx;
        const ic = done ? I.check : !open ? I.lock : (li === u.lessons.length - 1 ? I.trophy : I.star);
        html += `<div style="position:relative;transform:translateX(${off}px)">
          <button class="node ${open ? '' : 'lock'} ${cur ? 'cur' : ''}" data-i="${i}" style="background:${u.color};color:#fff" aria-label="${esc(l.title)}${done ? ', đã xong' : open ? '' : ', đang khóa'}">${cur ? '<span class="bub">Bắt đầu</span>' : ''}${ic}${done && P.done[l.id] > 1 ? `<span class="crown">${Math.min(P.done[l.id], 9)}</span>` : ''}</button></div>`;
        if (li === mid) {
          const side = off >= 0 ? 'left:4%' : 'right:4%';
          html += `<div class="pm" style="${side};top:${20 + li * 88}px">${M(UNIT_POSES[ui % UNIT_POSES.length])}</div>`;
        }
      });
      html += `</div>`;
    });
    html += `<div style="text-align:center;padding:10px 0 30px;color:var(--mut)"><div style="width:140px;margin:auto">${M('love')}</div>Còn nhiều bài nữa sắp ra mắt!</div></div>`;
    v.innerHTML = html;
    const poses = Object.keys(Mascot.POSES);
    $('#homeM').onclick = () => { $('#homeM').innerHTML = M(poses[Math.floor(Math.random() * poses.length)]); };
    v.querySelectorAll('.node').forEach(b => b.onclick = () => nodeSheet(+b.dataset.i));
    v.querySelectorAll('[data-guide]').forEach(b => b.onclick = () => guideSheet(Course.units[+b.dataset.guide]));
    const cur = v.querySelector('.node.cur'); if (cur) setTimeout(() => cur.scrollIntoView({ block: 'center', behavior: 'smooth' }), 100);
  }
  function nodeSheet(i) {
    const { l, u } = ALL[i];
    if (!unlocked(i)) { toast('Hoàn thành bài trước để mở khóa'); return; }
    const done = isDone(l.id);
    sheet(`<p style="margin:0;color:${u.color};font-weight:900">${esc(u.title)}</p><h3>${esc(l.title)}</h3>
      <p style="color:var(--mut);margin:0 0 14px">${l.teach.length} thẻ lý thuyết · ${l.ex.length} câu hỏi${done ? ` · đã học ${P.done[l.id]} lần` : ''}</p>
      <button class="btn wide" id="go">${done ? 'Ôn lại +5 XP' : 'Bắt đầu +10 XP'}</button>`, (p, c) => p.querySelector('#go').onclick = () => { c(); startLesson(i); });
  }
  function guideSheet(u) {
    sheet(`<h3>${esc(u.title)}</h3>${u.lessons.map(l => `<h4 style="margin:14px 0 6px">${esc(l.title)}</h4>` + l.teach.map(t => `<div class="say"><div>${M(t.pose, true)}</div><div class="bubble"><h3>${esc(t.title)}</h3><p>${t.text}</p>${t.img ? `<div class="fig">${fig(t.img)}</div>` : ''}</div></div>`).join('')).join('')}
      <button class="btn wide" id="ok" style="margin-top:8px">Đã hiểu</button>`, (p, c) => p.querySelector('#ok').onclick = c);
  }

  function fig(img) {
    if (!img) return '';
    const st = img.setup && img.setup.startsWith('INV:') ? Cube.apply(Cube.solved(), Cube.invert(img.setup.slice(4))) : Cube.apply(Cube.solved(), img.setup || '');
    if (img.kind === 'top') return Cube.topSVG(st, img.mode || 'oll');
    if (img.kind === 'net') return Cube.netSVG(st, 16);
    return Cube.isoSVG(st);
  }

  // ===== Bài học =====
  let L = null;
  function outOfHearts() {
    sheet(`<div class="say"><div>${M('cry')}</div><div class="bubble"><h3>Hết tim rồi!</h3><p>Ôn tập để nhận lại tim, chờ tim hồi (30 phút/tim) hoặc mua ở cửa hàng.</p></div></div>
      <div class="row"><button class="btn" id="pr">Ôn tập</button><button class="btn ghost" id="sh">Cửa hàng</button></div>`, (p, c) => {
      p.querySelector('#pr').onclick = () => { c(); startPractice(); };
      p.querySelector('#sh').onclick = () => { c(); location.hash = 'cuahang'; };
    });
  }
  function startLesson(i) {
    regen();
    if (P.hearts <= 0 && !isVip()) { outOfHearts(); return; }
    const { l, u } = ALL[i];
    L = { i, l, u, practice: false, phase: 'teach', ti: 0, queue: l.ex.map(e => ({ ...e })), total: l.ex.length, right: 0, mistakes: 0, t0: Date.now() };
    openLesson();
  }
  function startPractice() {
    const pool = [];
    ALL.forEach(({ l }, i) => { if (isDone(l.id) || i < 2) l.ex.forEach(e => pool.push(e)); });
    const q = shuffle(pool).slice(0, 8);
    L = { i: -1, l: { id: 'practice', title: 'Ôn tập', teach: [] }, u: { color: '#1cb0f6' }, practice: true, phase: 'ex', ti: 0, queue: q.map(e => ({ ...e })), total: q.length, right: 0, mistakes: 0, t0: Date.now() };
    openLesson();
  }
  function openLesson() {
    $('#lesson').classList.remove('hide'); document.body.style.overflow = 'hidden';
    if (!L.l.teach.length) L.phase = 'ex';
    newEx(); renderLesson();
  }
  function closeLesson() {
    $('#lesson').classList.add('hide'); $('#lesson').innerHTML = ''; document.body.style.overflow = '';
    L = null; route();
  }
  function newEx() {
    if (L.phase !== 'ex') return;
    const e = L.queue[0]; L.sel = null; L.checked = false; L.ok = null;
    if (!e) return;
    if (e.t === 'build') {
      L.toks = shuffle([...e.answer.split(' '), ...(e.extra || [])].map((t, k) => ({ t, k })));
      L.sel = [];
    }
    if (e.t === 'match') {
      L.mL = shuffle(e.pairs.map((p, k) => ({ s: p[0], k })));
      L.mR = shuffle(e.pairs.map((p, k) => ({ s: p[1], k })));
      L.mDone = new Set(); L.mPick = null;
    }
  }

  function renderLesson() {
    const el = $('#lesson');
    const pct = L.phase === 'teach' ? 0 : Math.round(L.right / L.total * 100);
    let head = `<div class="lhead"><button class="x" id="lx" aria-label="Thoát bài học">${I.close}</button><div class="bar" role="progressbar" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <span class="stat st-heart">${L.practice ? I.dumb.replace('<svg', '<svg style="color:var(--gem)"') : I.heart + (isVip() ? '∞' : P.hearts)}</span></div>`;
    let body = '', foot = '';
    if (L.phase === 'teach') {
      const t = L.l.teach[L.ti];
      body = `<p style="margin:0;color:${L.u.color};font-weight:900">Lý thuyết ${L.ti + 1}/${L.l.teach.length}</p>
        <div class="say" style="grid-template-columns:130px minmax(0,1fr);margin-top:10px"><div>${M(t.pose)}</div><div class="bubble"><h3>${esc(t.title)}</h3><p>${t.text}</p></div></div>${t.img ? `<div class="fig">${fig(t.img)}</div>` : ''}`;
      foot = `<div class="lfoot"><div class="in"><span></span><button class="btn" id="next">Tiếp tục</button></div></div>`;
    } else if (L.phase === 'ex') {
      const e = L.queue[0];
      body = exBody(e);
      foot = exFoot(e);
    } else if (L.phase === 'end') {
      body = L.endHtml; foot = `<div class="lfoot"><div class="in"><span></span><button class="btn" id="next">Tiếp tục</button></div></div>`;
    } else if (L.phase === 'streak') {
      body = L.streakHtml; foot = `<div class="lfoot"><div class="in"><span></span><button class="btn" id="next">Tuyệt vời</button></div></div>`;
    } else if (L.phase === 'fail') {
      body = `<div class="res"><div class="m">${M('cry')}</div><h2 style="color:var(--red)">Hết tim rồi!</h2><p>Đừng buồn, ai cũng có lúc sai. Ôn tập để lấy lại tim rồi quay lại nhé!</p></div>`;
      foot = `<div class="lfoot"><div class="in"><button class="btn ghost" id="quit">Về trang chủ</button><button class="btn" id="prac">Ôn tập</button></div></div>`;
    }
    el.innerHTML = head + `<div class="lbody">${body}</div>` + foot;
    bindLesson();
  }

  function exBody(e) {
    let h = '';
    const kind = { mc: 'Chọn đáp án đúng', tf: 'Đúng hay sai?', build: 'Xếp công thức', match: 'Nối các cặp' }[e.t];
    h += `<p style="margin:0;color:var(--mut);font-weight:800">${kind}${L.practice ? ' · Ôn tập' : ''}</p><h2 class="q">${esc(e.q)}</h2>`;
    if (e.img) h += `<div class="fig">${fig(e.img)}</div>`;
    const dis = L.checked ? 'disabled' : '';
    if (e.t === 'mc') {
      h += `<div class="opts">${e.opts.map((o, k) => {
        let cls = '';
        if (L.checked && k === e.a) cls = 'right'; else if (L.checked && k === L.sel) cls = 'wrong';
        return `<button class="opt ${cls}" data-k="${k}" aria-pressed="${L.sel === k}" ${dis}><span class="kbd">${k + 1}</span>${esc(o)}</button>`;
      }).join('')}</div>`;
    }
    if (e.t === 'tf') {
      h += `<div class="opts tf">${[[true, 'Đúng'], [false, 'Sai']].map(([v, n]) => {
        let cls = '';
        if (L.checked && v === e.a) cls = 'right'; else if (L.checked && v === L.sel) cls = 'wrong';
        return `<button class="opt ${cls}" data-v="${v}" aria-pressed="${L.sel === v}" ${dis} style="text-align:center"><span class="kbd">${v ? 1 : 2}</span>${n}</button>`;
      }).join('')}</div>`;
    }
    if (e.t === 'build') {
      h += `<div class="say" style="grid-template-columns:90px minmax(0,1fr)"><div>${M('think', true)}</div><div class="slot" aria-label="Công thức của bạn">${L.sel.map(k => { const tk = L.toks.find(x => x.k === k); return `<button class="tok" data-out="${k}" ${dis}>${esc(tk.t)}</button>`; }).join('')}</div></div>
        <div class="bank">${L.toks.map(tk => `<button class="tok ${L.sel.includes(tk.k) ? 'used' : ''}" data-in="${tk.k}" ${dis}>${esc(tk.t)}</button>`).join('')}</div>`;
    }
    if (e.t === 'match') {
      const col = (arr, side) => arr.map(x => `<button class="opt ${L.mDone.has(x.k) ? 'done' : ''}" data-side="${side}" data-k="${x.k}" aria-pressed="${L.mPick && L.mPick.side === side && L.mPick.k === x.k}" ${L.mDone.has(x.k) ? 'disabled' : ''}>${esc(x.s)}</button>`);
      const a = col(L.mL, 'l'), b = col(L.mR, 'r');
      h += `<div class="mgrid">${a.map((x, k) => x + b[k]).join('')}</div>`;
    }
    return h;
  }
  function exFoot(e) {
    if (!L.checked) {
      const ready = e.t === 'mc' || e.t === 'tf' ? L.sel !== null : e.t === 'build' ? L.sel.length > 0 : false;
      if (e.t === 'match') return `<div class="lfoot"><div class="in"><span style="color:var(--mut)">Chạm 1 ô bên trái rồi 1 ô bên phải</span><button class="btn ghost" id="skip">Bỏ qua</button></div></div>`;
      return `<div class="lfoot"><div class="in"><button class="btn ghost" id="skip">Bỏ qua</button><button class="btn ok" id="check" ${ready ? '' : 'disabled'}>Kiểm tra</button></div></div>`;
    }
    const good = L.ok;
    let ans = '';
    if (!good) {
      if (e.t === 'mc') ans = `Đáp án: <b>${esc(e.opts[e.a])}</b>`;
      if (e.t === 'tf') ans = `Đáp án: <b>${e.a ? 'Đúng' : 'Sai'}</b>`;
      if (e.t === 'build') ans = `Đáp án: <span class="alg">${esc(e.answer)}</span>`;
    }
    const praise = ['Tuyệt vời!', 'Chính xác!', 'Giỏi quá!', 'Quá đỉnh!', 'Đúng rồi!'][Math.floor(Math.random() * 5)];
    const pose = good ? ['thumbs', 'cheer', 'dance', 'wink'][Math.floor(Math.random() * 4)] : (L.practice ? 'shrug' : 'sad');
    return `<div class="lfoot ${good ? 'good' : 'badf'}"><div class="in"><div class="fb"><div class="mm">${M(pose, true)}</div><div><h3>${good ? praise : 'Chưa đúng rồi'}</h3><p>${ans}${ans && e.explain ? '<br>' : ''}${esc(e.explain || '')}</p></div></div>
      <button class="btn ${good ? 'ok' : 'bad'}" id="next">Tiếp tục</button></div></div>`;
  }

  function bindLesson() {
    const el = $('#lesson');
    el.querySelector('#lx').onclick = () => {
      if (L.phase === 'end' || L.phase === 'streak' || L.phase === 'fail') { closeLesson(); return; }
      sheet(`<div class="say"><div>${M('sad')}</div><div class="bubble"><h3>Đợi đã!</h3><p>Thoát bây giờ là mất tiến độ bài này đó.</p></div></div>
        <div class="row"><button class="btn" id="stay">Học tiếp</button><button class="btn ghost" id="quit" style="color:var(--red)">Thoát</button></div>`, (p, c) => {
        p.querySelector('#stay').onclick = c; p.querySelector('#quit').onclick = () => { c(); closeLesson(); };
      });
    };
    const next = el.querySelector('#next');
    if (next) next.onclick = onNext;
    el.querySelector('#quit')?.addEventListener('click', closeLesson);
    el.querySelector('#prac')?.addEventListener('click', () => { closeLesson(); startPractice(); });
    if (L.phase !== 'ex' || L.checked) return;
    const e = L.queue[0];
    el.querySelector('#skip')?.addEventListener('click', () => judge(false));
    el.querySelector('#check')?.addEventListener('click', () => {
      if (e.t === 'mc' || e.t === 'tf') judge(L.sel === e.a);
      if (e.t === 'build') judge(L.sel.map(k => L.toks.find(x => x.k === k).t).join(' ') === e.answer);
    });
    if (e.t === 'mc') el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { L.sel = +b.dataset.k; renderLesson(); });
    if (e.t === 'tf') el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { L.sel = b.dataset.v === 'true'; renderLesson(); });
    if (e.t === 'build') {
      el.querySelectorAll('[data-in]').forEach(b => b.onclick = () => { const k = +b.dataset.in; if (!L.sel.includes(k)) L.sel.push(k); renderLesson(); });
      el.querySelectorAll('[data-out]').forEach(b => b.onclick = () => { const k = +b.dataset.out; L.sel = L.sel.filter(x => x !== k); renderLesson(); });
    }
    if (e.t === 'match') el.querySelectorAll('[data-side]').forEach(b => b.onclick = () => {
      const side = b.dataset.side, k = +b.dataset.k;
      if (!L.mPick || L.mPick.side === side) { L.mPick = { side, k }; renderLesson(); return; }
      if (L.mPick.k === k) {
        L.mDone.add(k); L.mPick = null;
        if (L.mDone.size === e.pairs.length) { judge(true); return; }
        renderLesson();
      } else {
        L.mPick = null; L.mMiss = (L.mMiss || 0) + 1; renderLesson();
        el.querySelector('.mgrid')?.animate?.([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 250);
      }
    });
  }

  function judge(ok) {
    L.checked = true; L.ok = ok;
    if (ok) L.right++;
    else {
      L.mistakes++;
      L.queue.push({ ...L.queue[0] });
      if (!L.practice && !isVip()) { P.hearts = Math.max(0, P.hearts - 1); if (P.hearts < MAX_HEARTS && P.heartsTs > Date.now() - 1000) P.heartsTs = Date.now(); save(); }
    }
    renderLesson();
  }

  function onNext() {
    if (L.phase === 'teach') {
      L.ti++;
      if (L.ti >= L.l.teach.length) { L.phase = 'ex'; newEx(); }
      renderLesson(); return;
    }
    if (L.phase === 'ex') {
      if (!L.ok && !L.practice && !isVip() && P.hearts <= 0) { L.phase = 'fail'; renderLesson(); return; }
      L.queue.shift();
      if (!L.queue.length) { finish(); return; }
      newEx(); renderLesson(); return;
    }
    if (L.phase === 'end') {
      if (L.extended) { L.phase = 'streak'; renderLesson(); return; }
      closeLesson(); return;
    }
    if (L.phase === 'streak') closeLesson();
  }

  function finish() {
    const first = !L.practice && !isDone(L.l.id);
    const perfect = L.mistakes === 0;
    let xp = L.practice ? 5 : first ? 10 : 5;
    if (perfect) xp += 5;
    const gems = (L.practice ? 2 : first ? 5 : 2) * (isVip() ? 2 : 1);
    addXp(xp); P.gems += gems;
    if (L.practice) { P.hearts = Math.min(MAX_HEARTS, P.hearts + 1); }
    else P.done[L.l.id] = (P.done[L.l.id] || 0) + 1;
    if (perfect) P.perfect = (P.perfect || 0) + 1;
    L.extended = extendStreak();
    checkAch(); save();
    const secs = Math.round((Date.now() - L.t0) / 1000);
    const acc = Math.round(L.total / (L.total + L.mistakes) * 100);
    L.phase = 'end';
    L.endHtml = `<div class="res"><div class="m">${M(perfect ? 'cheer' : 'thumbs')}</div><h2>${L.practice ? 'Ôn tập xong!' : perfect ? 'Hoàn hảo!' : 'Hoàn thành bài học!'}</h2>
      <div class="kpis">
        <div class="kpi" style="border-color:var(--yel)"><b style="background:var(--yel)">Tổng XP</b><span style="color:var(--yel)">+${xp}</span></div>
        <div class="kpi" style="border-color:var(--green)"><b style="background:var(--green)">Chính xác</b><span style="color:var(--green)">${acc}%</span></div>
        <div class="kpi" style="border-color:var(--gem)"><b style="background:var(--gem)">Thời gian</b><span style="color:var(--gem)">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</span></div>
      </div><p style="color:var(--mut)">+${gems} đá quý${L.practice ? ' · +1 tim' : ''}</p></div>`;
    const week = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); week.push(d); }
    L.streakHtml = `<div class="res"><div class="m">${M('fire')}</div><h2 style="color:var(--org);font-size:64px;margin:0">${P.streak}</h2><h3 style="font-size:24px;color:var(--org)">ngày liên tiếp!</h3>
      <p>${P.streak === 1 ? 'Chuỗi lửa bắt đầu từ hôm nay. Mai quay lại nhé!' : 'Giữ lửa mỗi ngày để giải rubik ngày càng nhanh!'}</p></div>`;
    renderLesson();
  }


  // Phím tắt trên máy tính: 1–4 chọn đáp án, Enter để kiểm tra / tiếp tục, Esc thoát
  addEventListener('keydown', e => {
    if (!L || $('#lesson').classList.contains('hide') || document.querySelector('.pop')) return;
    if (e.key === 'Enter') { const b = $('#lesson #check:not([disabled])') || $('#lesson #next'); if (b) { e.preventDefault(); b.click(); } return; }
    if (e.key === 'Escape') { $('#lesson #lx')?.click(); return; }
    if (L.phase !== 'ex' || L.checked) return;
    const e0 = L.queue[0], n = parseInt(e.key, 10);
    if (!n) return;
    if (e0.t === 'mc' && n <= e0.opts.length) { L.sel = n - 1; renderLesson(); }
    if (e0.t === 'tf' && n <= 2) { L.sel = n === 1; renderLesson(); }
    if (e0.t === 'build') { const tk = L.toks.filter(x => !L.sel.includes(x.k))[n - 1]; if (tk) { L.sel.push(tk.k); renderLesson(); } }
  });
  if (location.protocol === 'file:') window.__rbx = () => L;

  // ===== Màn Luyện: bấm giờ + khối mô phỏng =====
  let T = { phase: 'idle', t0: 0, raf: 0, hold: 0, scr: '' };
  let SIM = null, simHist = [];
  function stopTimerLoop() { cancelAnimationFrame(T.raf); clearTimeout(T.hold); T.phase = 'idle'; }
  function viewPractice() {
    if (!SIM) SIM = Cube.solved();
    T.scr = T.scr || Cube.scramble();
    const v = $('#view');
    v.innerHTML = `<div class="view">
      <div class="card" style="background:color-mix(in srgb,var(--gem) 10%,var(--bg));border-color:color-mix(in srgb,var(--gem) 40%,var(--line))">
        <div class="say" style="grid-template-columns:96px minmax(0,1fr);margin:0"><div>${M('read')}</div><div><h2>Ôn tập nhanh</h2><p style="margin:0 0 10px;color:var(--mut)">8 câu từ các bài đã học. Không mất tim, nhận +1 tim và +5 XP.</p><button class="btn" id="prac">Bắt đầu ôn</button></div></div>
      </div>
      <div class="card"><h2>Đồng hồ bấm giờ</h2>
        <p style="margin:0 0 6px;color:var(--mut);font-size:14px">Trộn theo công thức (mặt xanh lá ở trước, vàng ở trên):</p>
        <div class="scr" id="scr">${esc(T.scr)}</div>
        <div class="timer" id="timer" tabindex="0" role="button" aria-label="Giữ để sẵn sàng, thả để bắt đầu, chạm để dừng">0.00</div>
        <p style="margin:0 0 10px;text-align:center;color:var(--mut);font-size:14px" id="thint">Giữ ô số (hoặc phím cách) đến khi chuyển xanh, thả ra để bắt đầu</p>
        <div class="trow"><div><b>Tốt nhất</b><span>${fmt(bestTime())}</span></div><div><b>Ao5</b><span>${fmt(aoN(5))}</span></div><div><b>Ao12</b><span>${fmt(aoN(12))}</span></div></div>
        <div class="row" style="margin-top:12px"><button class="btn ghost" id="newScr">Trộn mới</button><button class="btn ghost" id="delLast" ${P.times.length ? '' : 'disabled'}>Xóa lần cuối</button></div>
        ${P.times.length ? `<p style="margin:12px 0 0;color:var(--mut);font-size:14px">Gần đây: ${P.times.slice(0, 8).map(x => fmt(x.t)).join(' · ')}</p>` : ''}
      </div>
      <div class="card"><h2>Khối mô phỏng</h2>
        <div class="simv"><div id="simIso">${Cube.isoSVG(SIM)}</div><div id="simNet">${Cube.netSVG(SIM, 13)}</div></div>
        <div class="mv" id="mv">${["R", "R'", "L", "L'", "U", "U'", "D", "D'", "F", "F'", "B", "B'", "M", "M'", "R2", "U2", "y", "y'"].map(m => `<button data-m="${m}">${m}</button>`).join('')}</div>
        <label for="simAlg">Thử một công thức</label>
        <div class="row"><input id="simAlg" class="inp" style="flex:2" placeholder="Ví dụ: R U R' U'" autocapitalize="off" spellcheck="false"><button class="btn" id="simRun" style="flex:1">Chạy</button></div>
        <div class="row" style="margin-top:10px"><button class="btn ghost" id="simScr">Trộn</button><button class="btn ghost" id="simUndo">Hoàn tác</button><button class="btn ghost" id="simReset">Đặt lại</button></div>
      </div></div>`;
    $('#prac').onclick = startPractice;
    $('#newScr').onclick = () => { T.scr = Cube.scramble(); $('#scr').textContent = T.scr; };
    $('#delLast').onclick = () => { P.times.shift(); save(); viewPractice(); };
    const tm = $('#timer');
    const down = e => {
      e?.preventDefault?.();
      if (T.phase === 'run') { stopRun(); return; }
      if (T.phase !== 'idle') return;
      T.phase = 'hold'; tm.className = 'timer hold';
      T.hold = setTimeout(() => { if (T.phase === 'hold') { T.phase = 'ready'; tm.className = 'timer arm'; tm.textContent = '0.00'; } }, 400);
    };
    const up = e => {
      e?.preventDefault?.();
      if (T.phase === 'ready') { T.phase = 'run'; T.t0 = performance.now(); tm.className = 'timer'; $('#thint').textContent = 'Chạm để dừng'; tick(); }
      else if (T.phase === 'hold') { clearTimeout(T.hold); T.phase = 'idle'; tm.className = 'timer'; }
    };
    const tick = () => { tm.textContent = fmt(performance.now() - T.t0); T.raf = requestAnimationFrame(tick); };
    tm.addEventListener('pointerdown', down); tm.addEventListener('pointerup', up); tm.addEventListener('pointercancel', up);
    tm.addEventListener('keydown', e => { if (e.code === 'Space' && !e.repeat) down(e); });
    tm.addEventListener('keyup', e => { if (e.code === 'Space') up(e); });
    T.keyD = e => { if (e.code === 'Space' && !e.repeat && document.activeElement?.tagName !== 'INPUT' && location.hash === '#luyen' && $('#lesson').classList.contains('hide')) down(e); };
    T.keyU = e => { if (e.code === 'Space' && document.activeElement?.tagName !== 'INPUT' && location.hash === '#luyen') up(e); };
    if (!T.bound) { addEventListener('keydown', e => T.keyD(e)); addEventListener('keyup', e => T.keyU(e)); T.bound = true; }
    function stopRun() {
      cancelAnimationFrame(T.raf);
      const t = performance.now() - T.t0;
      T.phase = 'idle'; tm.textContent = fmt(t);
      P.times.unshift({ t: Math.round(t), s: T.scr, d: Date.now() }); P.times = P.times.slice(0, 50);
      const pb = bestTime() === Math.round(t) && P.times.length > 1;
      addXp(2); checkAch(); save();
      T.scr = Cube.scramble();
      toast(pb ? 'Kỷ lục mới! ' + fmt(t) : 'Đã lưu: ' + fmt(t) + ' · +2 XP');
      setTimeout(() => { if (location.hash === '#luyen' && T.phase === 'idle') { topbar(); viewPractice(); } }, 900);
    }
    const draw = () => { $('#simIso').innerHTML = Cube.isoSVG(SIM); $('#simNet').innerHTML = Cube.netSVG(SIM, 13); if (Cube.isSolved(SIM) && simHist.length) toast('Đã giải xong!'); };
    const doAlg = a => { try { const s = Cube.apply(SIM, a); simHist.push(SIM); simHist = simHist.slice(-60); SIM = s; draw(); } catch (x) { toast(x.message); } };
    $('#mv').querySelectorAll('[data-m]').forEach(b => b.onclick = () => doAlg(b.dataset.m));
    $('#simRun').onclick = () => { const a = $('#simAlg').value.trim(); if (a) doAlg(a.replace(/’|‘|`/g, "'")); };
    $('#simScr').onclick = () => { simHist = []; SIM = Cube.apply(Cube.solved(), Cube.scramble()); draw(); };
    $('#simUndo').onclick = () => { if (simHist.length) { SIM = simHist.pop(); draw(); } };
    $('#simReset').onclick = () => { simHist = []; SIM = Cube.solved(); draw(); };
  }

  // ===== Bảng xếp hạng =====
  async function viewBoard() {
    const v = $('#view');
    v.innerHTML = `<div class="view"><div class="say"><div>${M('cheer')}</div><div class="bubble"><h3>Bảng xếp hạng</h3><p>Học nhiều để kiếm XP và leo hạng!</p></div></div><p id="lbLoad" style="color:var(--mut)">Đang tải…</p><ol class="lb" id="lb"></ol></div>`;
    let list = [];
    const timer = setTimeout(() => { const el = $('#lbLoad'); if (el) el.textContent = 'Mạng hơi chậm, đang thử tiếp…'; }, 10000);
    try { list = await store.board(); } catch { list = [P]; }
    const vipSet = new Set();
    if (db) { try { (await db.collection('vip').get()).docs.forEach(d => { const x = d.data(); if ((x.until || 0) > Date.now() && x.user) vipSet.add(x.user); }); } catch { } }
    if (isVip()) vipSet.add(U);
    clearTimeout(timer);
    if (location.hash !== '#xephang') return;
    if (!list.some(x => x.user === U)) list.push(P);
    list.sort((a, b) => (b.xp || 0) - (a.xp || 0));
    $('#lbLoad').textContent = db ? `${list.length} người chơi` : 'Bảng xếp hạng chung cần máy chủ dữ liệu, hiện chỉ có bạn trên máy này.';
    $('#lb').innerHTML = list.map((x, k) => `<li class="${x.user === U ? 'me' : ''}"><span class="rank ${k < 3 ? 'g' + (k + 1) : ''}">${k + 1}</span>
      <span class="av" style="background:${/^#[0-9a-f]{6}$/i.test(x.color) ? x.color : '#1e6bff'}">${esc((x.name || '?').trim().charAt(0).toUpperCase())}</span>
      <span><b style="${vipSet.has(x.user) ? 'color:#e0a100' : ''}">${esc(x.name || x.user)}${vipSet.has(x.user) ? ' <span class="vipb">VIP</span>' : ''}</b><br><small style="color:var(--mut)">${I.fire.replace('<svg', '<svg width="14" height="14" style="color:var(--org);vertical-align:-2px"')} ${+x.streak || 0} ngày</small></span>
      <b style="color:var(--yel)">${+x.xp || 0} XP</b></li>`).join('');
  }

  // ===== Hồ sơ =====
  function viewProfile() {
    const v = $('#view');
    const joined = new Date(P.created || Date.now()).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });
    const stat = (ic, col, val, lab) => `<div class="sbox">${I[ic].replace('<svg', `<svg style="color:${col}"`)}<div><b>${val}</b><small>${lab}</small></div></div>`;
    const goals = [[10, 'Thong thả'], [20, 'Bình thường'], [30, 'Nghiêm túc'], [50, 'Cuồng nhiệt']];
    v.innerHTML = `<div class="view">
      <div class="prof"><div id="pM">${M(P.pose || 'idle')}</div><div><h2>${esc(P.name)}</h2><p>@${esc(U)} · tham gia ${esc(joined)}</p><claude-share style="margin-top:8px;display:inline-block"></claude-share></div></div>
      ${isVip() ? `<div class="card vipcard"><h2>${I.crown} Thành viên VIP</h2><p style="margin:0">Còn hạn đến <b>${new Date(VIP.until).toLocaleDateString('vi-VN')}</b>. Tim vô hạn, mở mọi bài, x2 đá quý.</p></div>` : `<div class="card vipcard"><h2>${I.crown} Nâng cấp VIP</h2><p style="margin:0 0 10px">Tim vô hạn, mở khóa mọi bài, x2 đá quý. Chỉ từ ${vnd(PLANS[0].price)}/tuần.</p><button class="btn" id="goVip">Xem gói VIP</button></div>`}
      <div class="card"><h2>Thống kê</h2><div class="grid2">
        ${stat('fire', 'var(--org)', P.streak, 'Chuỗi ngày')}${stat('star', 'var(--yel)', P.best, 'Kỷ lục chuỗi')}
        ${stat('bolt', 'var(--yel)', P.xp, 'Tổng XP')}${stat('book', 'var(--green)', lessonsDone() + '/' + ALL.length, 'Bài đã xong')}
        ${stat('timer', 'var(--gem)', fmt(bestTime()), 'Giải nhanh nhất')}${stat('gem', 'var(--gem)', P.gems, 'Đá quý')}
      </div></div>
      <div class="card"><h2>Mục tiêu mỗi ngày</h2><div class="goals">${goals.map(([g, n]) => `<button class="opt" data-g="${g}" aria-pressed="${P.goal === g}" style="text-align:center;padding:8px 4px;font-size:14px">${n}<br><b>${g} XP</b></button>`).join('')}</div></div>
      <div class="card"><h2>Thành tích</h2><div class="ach">${ACH.map(a => `<div class="${P.ach.includes(a.id) ? '' : 'off'}"><i style="background:${a.c}">${I[a.ic]}</i><span><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></span></div>`).join('')}</div></div>
      <div class="card"><h2>Hành động của Rubix</h2><p style="margin:0 0 10px;color:var(--mut)">Chọn hành động yêu thích để hiện trên hồ sơ.</p>
        <div class="gal">${Object.keys(Mascot.POSES).map(p => `<button data-p="${p}" aria-pressed="${P.pose === p}">${M(p, true)}${esc(Mascot.LABELS[p])}</button>`).join('')}</div></div>
      ${isAdminUser() ? '<button class="btn ghost wide" id="goAdmin" style="margin-bottom:12px">Trang quản trị</button>' : ''}
      <button class="btn ghost wide" id="out" style="color:var(--red);margin-bottom:20px">Đăng xuất</button>
    </div>`;
    v.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { P.goal = +b.dataset.g; save(); viewProfile(); toast('Đã đặt mục tiêu ' + P.goal + ' XP/ngày'); });
    v.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { P.pose = b.dataset.p; save(); $('#pM').innerHTML = M(P.pose); v.querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#out').onclick = logout;
    $('#goVip')?.addEventListener('click', () => location.hash = 'cuahang');
    $('#goAdmin')?.addEventListener('click', () => location.hash = 'admin');
  }

  // ===== Cửa hàng =====
  function viewShop() {
    const v = $('#view');
    v.innerHTML = `<div class="view shop"><div class="say"><div>${M('wink')}</div><div class="bubble"><h3>Cửa hàng</h3><p>Bạn có <b style="color:var(--gem)">${P.gems} đá quý</b>. Kiếm thêm bằng cách học bài!</p></div></div>
      <div id="vipBox"></div>
      <div class="item"><span style="color:var(--gem)">${I.snow}</span><div><h3>Đá băng giữ chuỗi</h3><p>Lỡ một ngày không học, chuỗi vẫn giữ nguyên. Đang có ${P.freezes}/2.</p></div><button class="btn" id="bFreeze" ${P.freezes >= 2 || P.gems < 50 ? 'disabled' : ''}>${I.gem.replace('<svg', '<svg width="20" height="20"')}50</button></div>
      <div class="item"><span style="color:var(--red)">${I.heart}</span><div><h3>Hồi đầy tim</h3><p>Nạp lại đủ ${MAX_HEARTS} tim ngay lập tức.</p></div><button class="btn" id="bHeart" ${P.hearts >= MAX_HEARTS || P.gems < 60 ? 'disabled' : ''}>${I.gem.replace('<svg', '<svg width="20" height="20"')}60</button></div>
      <div class="item"><span style="color:var(--yel)">${I.bolt}</span><div><h3>Ôn tập miễn phí</h3><p>Không có đá quý? Ôn tập để nhận +1 tim.</p></div><button class="btn ghost" id="bPrac">Ôn</button></div>
    </div>`;
    $('#bFreeze').onclick = () => { P.gems -= 50; P.freezes++; save(); toast('Đã mua đá băng!'); route(); };
    $('#bHeart').onclick = () => { P.gems -= 60; P.hearts = MAX_HEARTS; P.heartsTs = Date.now(); save(); toast('Đầy tim rồi!'); route(); };
    $('#bPrac').onclick = startPractice;
    renderVipBox();
  }
  async function myOrders() {
    if (!db) return [];
    try { const s = await db.collection('orders').where('user', '==', U).get(); return s.docs.map(d => d.data()).sort((a, b) => b.created - a.created); } catch { return []; }
  }
  async function renderVipBox() {
    const box = $('#vipBox'); if (!box) return;
    const orders = await myOrders();
    if (!$('#vipBox')) return;
    const pend = orders.find(o => o.status === 'pending');
    const last = orders[0];
    box.innerHTML = `<div class="vipcard card" style="margin-top:12px"><h2>${I.crown} Rubix VIP</h2>
      ${isVip() ? `<p style="margin:0 0 10px">Bạn đang là VIP đến <b>${new Date(VIP.until).toLocaleDateString('vi-VN')}</b>. Mua thêm để cộng dồn ngày.</p>` : ''}
      <ul class="perks"><li>${I.heart} Tim vô hạn, sai không lo hết tim</li><li>${I.lock} Mở khóa mọi bài học ngay</li><li>${I.gem} Nhận x2 đá quý mỗi bài</li><li>${I.crown} Tên vàng + huy hiệu VIP trên bảng xếp hạng</li></ul>
      <div class="plans">${PLANS.map(pl => `<button class="plan" data-plan="${pl.id}">${pl.tag ? `<em>${pl.tag}</em>` : ''}<b>${pl.name}</b><span>${vnd(pl.price)}</span><small>${pl.days} ngày · ${vnd(Math.round(pl.price / pl.days))}/ngày</small></button>`).join('')}</div>
      ${pend ? `<p class="pending">Đơn ${esc(PLANS.find(x => x.id === pend.plan)?.name || '')} (${vnd(pend.amount)}) đang chờ admin duyệt.</p>` : last && last.status === 'rejected' ? `<p class="pending" style="color:var(--red)">Đơn gần nhất bị từ chối. Nếu đã chuyển tiền, hãy báo admin nhé.</p>` : ''}
      <p class="note">Nhớ xin phép bố mẹ trước khi chuyển tiền nhé.</p></div>`;
    box.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => buySheet(PLANS.find(x => x.id === b.dataset.plan), !!pend));
  }
  function buySheet(pl, hasPending) {
    if (!db) { toast('Cần kết nối máy chủ (Firebase) để mua VIP'); return; }
    const content = `RUBIX ${U} ${pl.id}`;
    sheet(`<h3>${esc(pl.name)} · ${vnd(pl.price)}</h3>
      <ol class="steps"><li>Mở app ngân hàng hoặc ví, quét mã QR bên dưới.</li><li>Nhập đúng số tiền <b>${vnd(pl.price)}</b>.</li><li>Nội dung chuyển khoản ghi: <span class="alg" id="ct">${esc(content)}</span> <button class="btn ghost" id="cp" style="min-height:36px;padding:4px 10px;font-size:14px">Sao chép</button></li><li>Chuyển xong bấm nút bên dưới, admin sẽ duyệt và bật VIP cho bạn.</li></ol>
      <img src="assets/qr.jpg" alt="Mã QR chuyển khoản" class="qrimg">
      ${hasPending ? '<p class="pending">Bạn đang có 1 đơn chờ duyệt. Chỉ gửi thêm nếu bạn vừa chuyển tiền cho gói khác.</p>' : ''}
      <div class="row"><button class="btn ghost" id="cancel">Để sau</button><button class="btn ok" id="paid">Tôi đã chuyển khoản</button></div>`, (p, close) => {
      p.querySelector('#cancel').onclick = close;
      p.querySelector('#cp').onclick = async () => { try { await navigator.clipboard.writeText(content); toast('Đã sao chép nội dung'); } catch { toast('Hãy tự gõ: ' + content); } };
      p.querySelector('#paid').onclick = async e => {
        e.target.disabled = true; e.target.textContent = 'Đang gửi…';
        try {
          const id = U + '_' + Date.now();
          await db.doc('orders/' + id).set({ id, user: U, name: P.name, plan: pl.id, days: pl.days, amount: pl.price, content, status: 'pending', created: Date.now() });
          close(); toast('Đã gửi! Chờ admin duyệt nhé'); renderVipBox();
        } catch { e.target.disabled = false; e.target.textContent = 'Tôi đã chuyển khoản'; toast('Gửi chưa được, thử lại nhé'); }
      };
    });
  }

  // ===== Trang quản trị =====
  async function adminOK() {
    if (!db) return false;
    if (fbAuth) {
      const want = String(ADMIN_CFG().email || '').toLowerCase();
      return !!(want && fbAuth.currentUser && String(fbAuth.currentUser.email).toLowerCase() === want);
    }
    try { const u = await window.claude?.use?.('user'); return !!(await u?.isOwner()); } catch { return false; }
  }
  async function viewAdmin() {
    const v = $('#view');
    v.innerHTML = `<div class="view"><h1 style="font-size:32px;margin-bottom:12px">Quản trị</h1><p id="admMsg" style="color:var(--mut)">Đang kiểm tra quyền…</p><div id="adm"></div></div>`;
    if (!db) { $('#admMsg').textContent = 'Trang quản trị cần kết nối Firebase.'; return; }
    if (fbAuth && !fbAuth.currentUser) await new Promise(r => { const un = fbAuth.onAuthStateChanged(() => { un(); r(); }); setTimeout(r, 4000); });
    if (!(await adminOK())) {
      $('#admMsg').innerHTML = fbAuth ? `Đăng nhập bằng tài khoản Google admin để quản lý.${fbAuth.currentUser ? `<br>Đang đăng nhập: ${esc(fbAuth.currentUser.email)} (không phải admin).` : ''}` : 'Bạn không có quyền quản trị.';
      if (fbAuth) {
        $('#adm').innerHTML = `<div class="row"><button class="btn" id="gIn">Đăng nhập Google</button>${fbAuth.currentUser ? '<button class="btn ghost" id="gOut">Đăng xuất Google</button>' : ''}</div>`;
        $('#gIn').onclick = async () => { try { await fbAuth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); viewAdmin(); } catch (x) { toast('Đăng nhập lỗi: ' + (x.code || x.message)); } };
        $('#gOut')?.addEventListener('click', async () => { await fbAuth.signOut(); viewAdmin(); });
      }
      return;
    }
    $('#admMsg').textContent = fbAuth ? 'Admin: ' + fbAuth.currentUser.email : 'Bạn là chủ app.';
    let orders = [], users = [], vips = {};
    try {
      const [o, u, vv] = await Promise.all([db.collection('orders').get(), db.collection('progress').get(), db.collection('vip').get()]);
      orders = o.docs.map(d => d.data()).sort((a, b) => b.created - a.created);
      users = u.docs.map(d => d.data()).sort((a, b) => (b.xp || 0) - (a.xp || 0));
      vv.docs.forEach(d => { const x = d.data(); if (x.user) vips[x.user] = x; });
    } catch (x) { $('#adm').innerHTML = `<p style="color:var(--red)">Không tải được dữ liệu: ${esc(x.code || x.message)}. Kiểm tra lại Rules trong Firebase.</p>`; return; }
    const pending = orders.filter(o => o.status === 'pending');
    const revenue = orders.filter(o => o.status === 'approved').reduce((a, o) => a + (o.amount || 0), 0);
    const vipNow = Object.values(vips).filter(x => x.until > Date.now()).length;
    const vipTxt = u => { const x = vips[u]; return x && x.until > Date.now() ? 'VIP đến ' + new Date(x.until).toLocaleDateString('vi-VN') : 'Thường'; };
    $('#adm').innerHTML = `
      <div class="grid2" style="margin-bottom:16px">
        <div class="sbox">${I.user.replace('<svg', '<svg style="color:var(--blue)"')}<div><b>${users.length}</b><small>Người học</small></div></div>
        <div class="sbox">${I.crown}<div><b>${vipNow}</b><small>Đang VIP</small></div></div>
        <div class="sbox">${I.timer.replace('<svg', '<svg style="color:var(--org)"')}<div><b>${pending.length}</b><small>Đơn chờ duyệt</small></div></div>
        <div class="sbox">${I.gem.replace('<svg', '<svg style="color:var(--green)"')}<div><b>${vnd(revenue)}</b><small>Đã duyệt</small></div></div>
      </div>
      <div class="card"><h2>Đơn chờ duyệt</h2>
        <p class="note" style="margin:0 0 10px">Mở app ngân hàng, kiểm tra đúng số tiền và nội dung rồi mới duyệt.</p>
        ${pending.length ? pending.map(o => `<div class="arow"><div><b>${esc(o.name || o.user)}</b> <small>@${esc(o.user)}</small><br><span>${esc(PLANS.find(x => x.id === o.plan)?.name || o.plan)} · <b>${vnd(o.amount)}</b></span><br><small>Nội dung: <span class="alg">${esc(o.content)}</span> · ${new Date(o.created).toLocaleString('vi-VN')}</small></div>
          <div class="row" style="flex:none"><button class="btn ok" data-ok="${esc(o.id)}">Duyệt</button><button class="btn ghost" data-no="${esc(o.id)}" style="color:var(--red)">Từ chối</button></div></div>`).join('') : '<p style="color:var(--mut);margin:0">Không có đơn nào.</p>'}
      </div>
      <div class="card"><h2>Người học</h2><input id="uq" class="inp" placeholder="Tìm tên hoặc tên đăng nhập" style="margin-bottom:10px">
        <div id="ulist">${users.map(x => `<div class="arow" data-u="${esc(x.user)}" data-s="${esc((x.name + ' ' + x.user).toLowerCase())}"><div><b>${esc(x.name || x.user)}</b> <small>@${esc(x.user)}</small><br><small>${+x.xp || 0} XP · chuỗi ${+x.streak || 0} · ${Object.keys(x.done || {}).length} bài · ${vipTxt(x.user)}</small></div>
          <div class="row" style="flex:none"><button class="btn ghost" data-g7="${esc(x.user)}">+7 ngày VIP</button><button class="btn ghost" data-g30="${esc(x.user)}">+30 ngày</button><button class="btn ghost" data-off="${esc(x.user)}" style="color:var(--red)">Hủy VIP</button><button class="btn ghost" data-hp="${esc(x.user)}">Hồi tim</button></div></div>`).join('')}</div>
      </div>
      <div class="card"><h2>Lịch sử đơn</h2>${orders.filter(o => o.status !== 'pending').slice(0, 30).map(o => `<div class="arow"><div><b>${esc(o.name || o.user)}</b> · ${esc(PLANS.find(x => x.id === o.plan)?.name || o.plan)} · ${vnd(o.amount)}<br><small>${o.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối'} · ${new Date(o.created).toLocaleString('vi-VN')}</small></div></div>`).join('') || '<p style="color:var(--mut);margin:0">Chưa có.</p>'}</div>
      ${fbAuth ? '<button class="btn ghost wide" id="gOut2" style="margin-bottom:20px">Đăng xuất Google admin</button>' : ''}`;
    const grant = async (user, days, plan) => {
      const cur = vips[user] && vips[user].until > Date.now() ? vips[user].until : Date.now();
      await db.doc('vip/' + user).set({ user, until: cur + days * 864e5, plan: plan || 'gift', at: Date.now() });
    };
    const act = async (fn, ok) => { try { await fn(); toast(ok); viewAdmin(); if (fbAuth || true) await loadVip(); } catch (x) { toast('Lỗi: ' + (x.code || x.message)); } };
    v.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { const o = orders.find(x => x.id === b.dataset.ok); act(async () => { await grant(o.user, o.days || PLANS.find(x => x.id === o.plan).days, o.plan); await db.doc('orders/' + o.id).set({ ...o, status: 'approved', doneAt: Date.now() }); }, 'Đã duyệt, VIP đã bật cho ' + o.user); });
    v.querySelectorAll('[data-no]').forEach(b => b.onclick = () => { const o = orders.find(x => x.id === b.dataset.no); act(() => db.doc('orders/' + o.id).set({ ...o, status: 'rejected', doneAt: Date.now() }), 'Đã từ chối đơn'); });
    v.querySelectorAll('[data-g7]').forEach(b => b.onclick = () => act(() => grant(b.dataset.g7, 7), 'Đã tặng 7 ngày VIP'));
    v.querySelectorAll('[data-g30]').forEach(b => b.onclick = () => act(() => grant(b.dataset.g30, 30), 'Đã tặng 30 ngày VIP'));
    v.querySelectorAll('[data-off]').forEach(b => b.onclick = () => act(() => db.doc('vip/' + b.dataset.off).set({ user: b.dataset.off, until: 0, plan: 'off', at: Date.now() }), 'Đã hủy VIP'));
    v.querySelectorAll('[data-hp]').forEach(b => b.onclick = () => { const x = users.find(y => y.user === b.dataset.hp); act(() => db.doc('progress/' + x.user).set({ ...x, hearts: MAX_HEARTS, heartsTs: Date.now() }), 'Đã hồi đầy tim'); });
    $('#uq').oninput = e => { const q = e.target.value.trim().toLowerCase(); v.querySelectorAll('#ulist .arow').forEach(r => r.classList.toggle('hide', !!q && !r.dataset.s.includes(q))); };
    $('#gOut2')?.addEventListener('click', async () => { await fbAuth.signOut(); viewAdmin(); });
  }

  // ===== Khởi động =====
  $('#bootM').innerHTML = M('spin');
  (async () => {
    await connect();
    const ses = LS.get('rbx_session');
    if (ses?.u) {
      try {
        const acc = await store.getAcc(ses.u);
        if (acc) {
          U = ses.u; P = await store.getProg(ses.u) || fresh(ses.u, acc.name);
          enterApp(false); return;
        }
      } catch { }
    }
    showAuth();
  })();
}
