// Bàn phím và nút cảm ứng. Bộ phím người chơi tự đổi (màn cai-dat.js) lưu trên máy
(function (G) {
  const { tt, IN, $, ui } = G.GD;

  // Phím gốc: việc -> mã phím (KeyboardEvent.code) của từng người chơi
  const GOC = [
      { L: 'KeyA', R: 'KeyD', U: 'KeyW', D: 'KeyS', P: 'KeyF', K: 'KeyG', S: 'KeyH', X: 'KeyR' },
      {
        L: 'ArrowLeft', R: 'ArrowRight', U: 'ArrowUp', D: 'ArrowDown', P: 'KeyJ', K: 'KeyK', S: 'KeyL',
        X: 'KeyI'
      }
    ],
    KHOA = 'hlw-phim',
    // Esc để tạm dừng; Ctrl, Alt, Windows, Tab, F1–F12 trình duyệt giữ
    CAM = /^(|Escape|Tab|CapsLock|NumLock|ContextMenu|Unidentified|(Control|Alt|Meta|OS)(Left|Right)?|F\d+)$/;
  // Bộ phím đọc từ máy phải đủ 8 việc mỗi người và không trùng nhau, sai thì dùng phím gốc
  function doc() {
    try {
      const d = JSON.parse(localStorage.getItem(KHOA)),
        ma = [0, 1].flatMap(k => Object.keys(GOC[k]).map(a => d[k][a]));
      if (ma.every(c => typeof c === 'string' && /^\w+$/.test(c) && !CAM.test(c)) && new Set(ma).size === 16) return d;
    } catch {}
    return GOC;
  }
  let phim = doc().map(o => Object.assign({}, o));
  const KEY = [{}, {}]; // tra ngược: mã phím -> việc
  const lap = () =>
    phim.forEach((o, k) => {
      KEY[k] = {};
      for (const a in GOC[k]) KEY[k][o[a]] = a;
    });
  lap();
  const phimCua = (k, a) => phim[k][a];
  // Tên phím để hiện lên màn hình
  const TEN = {
    ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Cách', Enter: 'Enter',
    ShiftLeft: 'Shift trái', ShiftRight: 'Shift phải', Backspace: 'Xoá lùi', Semicolon: ';', Quote: "'", Comma: ',',
    Period: '.', Slash: '/', Backslash: '\\', BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=',
    Backquote: '`', NumpadAdd: 'Số +', NumpadSubtract: 'Số -', NumpadMultiply: 'Số *', NumpadDivide: 'Số /',
    NumpadDecimal: 'Số .', NumpadEnter: 'Số Enter'
  };
  const tenMa = c => TEN[c] || c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Số ');
  const tenPhim = (k, a) => tenMa(phim[k][a]);
  function luuPhim() {
    lap();
    down.clear();
    tt.press = [0, 0];
    try {
      localStorage.setItem(KHOA, JSON.stringify(phim));
      return true;
    } catch {
      return false;
    }
  }
  // Gán phím code cho việc a của người chơi k. Phím đang dùng cho việc khác thì hai việc đổi phím cho nhau.
  // Trả về null nếu phím không dùng được; doi = [người chơi, việc] bị đổi chỗ
  function doiPhim(k, a, code) {
    if (CAM.test(code)) return null;
    const cu = phim[k][a],
      n = KEY.findIndex(m => m[code]),
      doi = n >= 0 && cu !== code ? [n, KEY[n][code]] : null;
    if (doi) phim[n][doi[1]] = cu;
    phim[k][a] = code;
    return { doi, luu: luuPhim() };
  }
  function phimGoc() {
    phim = GOC.map(o => Object.assign({}, o));
    luuPhim();
  }
  Info.tenPhim = a => tenPhim(0, a); // tên phím trong Thông tin võ sĩ
  const down = new Set();
  const tBtn = new Map();

  // ---- nhập liệu: nhấn nhanh giữa 2 khung hình vẫn được ghi nhận qua press ----
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (tt.screen === 'caidat') return G.GD.phimCaiDat(e);
    if (tt.pf && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
      e.preventDefault();
      tt.pf.view.to = null;
      tt.pf.view.yaw += e.code === 'ArrowLeft' ? 0.12 : -0.12;
      return;
    }
    if (e.code === 'Escape' && !e.repeat) return tt.pf ? G.GD.closeProfile() : G.GD.pause();
    const k = KEY.findIndex(m => m[e.code]);
    if (k < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!ui.firstChild) e.preventDefault();
    if (!e.repeat) {
      down.add(e.code);
      tt.press[k] |= IN[KEY[k][e.code]];
    }
    Snd.init();
  });
  addEventListener('keyup', e => down.delete(e.code));
  addEventListener('blur', () => {
    down.clear();
    tt.tDir = 0;
    tBtn.clear();
  });
  addEventListener('pointerdown', () => Snd.init());
  addEventListener('contextmenu', e => e.preventDefault());
  const read = k => {
    let v = tt.press[k];
    tt.press[k] = 0;
    for (const c in KEY[k]) if (down.has(c)) v |= IN[KEY[k][c]];
    return v;
  };
  const touch = () => {
    let v = tt.tDir;
    for (const b of tBtn.values()) v |= b;
    return v;
  };
  const solo = () => read(0) | read(1) | touch();
  const pad = $('#pad'),
    padMove = e => {
      if (e.pointerId !== pad.pid) return;
      const r = pad.getBoundingClientRect(),
        x = e.clientX - r.left - 84,
        y = e.clientY - r.top - 84;
      tt.tDir = 0;
      if (Math.hypot(x, y) > 18) {
        if (Math.abs(x) > Math.abs(y) * 0.5) tt.tDir |= x > 0 ? IN.R : IN.L;
        if (Math.abs(y) > Math.abs(x) * 0.7) tt.tDir |= y > 0 ? IN.D : IN.U;
      }
      for (const i of pad.children) i.classList.toggle('on', !!(tt.tDir & IN[i.dataset.d]));
    };
  pad.onpointerdown = e => {
    pad.pid = e.pointerId;
    pad.setPointerCapture(e.pointerId);
    padMove(e);
  };
  pad.onpointermove = padMove;
  pad.onpointerup = pad.onpointercancel = e => {
    if (e.pointerId !== pad.pid) return;
    pad.pid = null;
    tt.tDir = 0;
    for (const i of pad.children) i.classList.remove('on');
  };
  for (const b of $('#btns').children) {
    const v = IN[b.dataset.k];
    b.onpointerdown = e => {
      b.setPointerCapture(e.pointerId);
      tBtn.set(e.pointerId, v);
      tt.press[0] |= v;
      b.classList.add('on');
    };
    b.onpointerup = b.onpointercancel = e => {
      tBtn.delete(e.pointerId);
      b.classList.remove('on');
    };
  }

  Object.assign(G.GD, { read, touch, solo, phimCua, tenPhim, tenMa, doiPhim, phimGoc });
})(window);
