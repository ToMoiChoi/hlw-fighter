// Bàn phím và nút cảm ứng
(function (G) {
  const { tt, IN, $, ui } = G.GD;

  const KEY = [
    { KeyA: 'L', KeyD: 'R', KeyW: 'U', KeyS: 'D', KeyF: 'P', KeyG: 'K', KeyH: 'S', KeyR: 'X' },
    {
      ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', KeyJ: 'P', KeyK: 'K', KeyL: 'S',
      KeyI: 'X'
    }
  ];
  const down = new Set();
  const tBtn = new Map();

  // ---- nhập liệu: nhấn nhanh giữa 2 khung hình vẫn được ghi nhận qua press ----
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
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

  Object.assign(G.GD, { read, touch, solo });
})(window);
