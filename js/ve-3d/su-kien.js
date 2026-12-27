// Vẽ 3D: phản ứng với sự kiện trận đấu (trúng đòn, đỡ, ra chiêu…)
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, R2, wx, mat, burst, star, ring, chieuCua, pop
  } = G.Ve3;

  function uniqueFx(t, i, x, y, e, rieng, s) {
    // sự kiện: [loại, người, x, hướng hoặc độ cao]
    const X = wx(x),
      d = y;
    if (t === 'quake') {
      pop('crack', X + d * 0.3, 0.025, 0.2, 95);
      ring(X, 0.05, 0xff9a3c, 1);
      burst(X, 0.15, 34, [0x8b7a78, 0xff9a3c, 0xd8c3b4], 12);
      tt.shake = 0.2;
    } else if (t === 'vanish') {
      pop('shade', X, 0, 0, 34, { mat: rieng && rieng.col });
      burst(X, 1.2, 34, rieng ? rieng.mau : [0x8d7bff, 0x4a2f94, 0x1b1826], 6);
    } else if (t === 'appear') {
      burst(X, 1.2, 30, rieng ? rieng.mau : [0x8d7bff, 0x4a2f94, 0x1b1826], 8);
      ring(X, 1.2, rieng ? rieng.col : 0x8d7bff);
    } else if (t === 'moonkick') {
      pop('cresc', X + d * 0.35, 1.7, 0.5, 26, { d, k: 1.15, c: 0xffa6c8, r: -0.5, w: -1.3 });
      for (let n = 0; n < 3; n++) pop('paw', X + d * (0.25 + n * 0.42), 0.9 + n * 0.75, -0.4, 34 + n * 9);
      burst(X, 0.3, 16, [0xff8fb4, 0xffffff], 7);
    } else if (t === 'splash') {
      ring(X, 0.05, rieng ? rieng.col : 0x7dff5a, 1);
      burst(X, 0.15, 34, rieng ? rieng.mau : [0x7dff5a, 0xd8ff9a, 0x4fe0d0, 0xdffcf4], 10);
      tt.shake = 0.06;
    } else if (t === 'bounce') {
      ring(X, 0.05, 0xffd84a, 1);
      star(X, 0.2, 0.9, 0xff9a3c, 8);
      burst(X, 0.1, 14, [0xffd84a, 0xff7b2e], 8);
    } else if (t === 'claw') {
      pop('claw', X + d * 0.95, 1.45, 0.55, 24, { d, f: e[4] % 2 ? -1 : 1 });
      burst(X + d * 0.9, 1.4, 6, [0xff9a3c, 0xfff0c8], 7);
    } else if (t === 'giftpop') {
      pop('paper', X, y / 100, 0.3, 60);
      star(X, y / 100, 1.5, 0xffd84a, 10);
      burst(X, y / 100, 26, [0xe2475f, 0xffd84a, 0x3f9c5a, 0xffffff], 9);
    } else if (t === 'boxland') {
      pop('paper', X, 0.3, 0.5, 55);
      ring(X, 0.05, 0xffd84a, 1);
      burst(X, 0.15, 34, [0xd3222e, 0xffd84a, 0xffffff], 12);
      tt.shake = 0.2;
    } else if (t === 'blanket') {
      const kia = chieuCua(s, 1 - i);
      pop((kia && kia.trum) || 'blanket', X, 1, 0.1, 42, { i });
      burst(X, y / 100, 18, [0xd8c4a0, 0xf1e6cc, 0xffffff], 6);
    } else if (t === 'bind') {
      const day = (chieuCua(s, 1 - i) || {}).day;
      pop(day ? 'troigai' : 'wrap', X, 0, 0, 30, { i });
      if (day) burst(X, y / 100, 20, day, 7);
      else pop('petal', X, y / 100, 0.3, 60);
    } else if (t === 'shield') {
      ring(X, y / 100, rieng ? rieng.col : 0xff4a4f);
      burst(X, y / 100, 14, rieng ? rieng.mau : [0xff4a4f, 0xffe2c8], 7);
    } else if (t === 'counter') {
      pop((rieng && rieng.manh) || 'glass', X, 1.4, 0.3, 55);
      ring(X, 1.4, rieng ? 0xffffff : 0xffe2c8);
      star(X, 1.4, 2.4, rieng ? rieng.col : 0xff5a5f, 14);
      tt.shake = 0.16;
    }
  }
  function event(e, s) {
    R2.event(e, s);
    R2.clearFx();
    const [t, i, x, y] = e,
      X = wx(x),
      Y = y / 100;
    uniqueFx(t, i, x, y, e, i >= 0 ? chieuCua(s, i) : null, s);
    if (t === 'light' || t === 'heavy' || t === 'throw') {
      const b = t !== 'light',
        danh = chieuCua(s, 1 - i); // i là người trúng đòn
      star(X, Y, b ? 1.7 : 1, danh ? danh.col : 0xffd84a, b ? 12 : 8);
      burst(X, Y, b ? 22 : 10, danh ? danh.mau : [0xffffff, 0xffe04a, 0xff7b2e], b ? 11 : 7);
      if (danh && danh.manh && b) pop(danh.manh, X, Y, 0.3, 45);
      if (b) ring(X, Y, 0xffffff);
      tt.shake = Math.max(tt.shake, b ? 0.13 : 0.05);
    } else if (t === 'block') {
      star(X, Y, 0.8, 0x5ab4ff, 8);
      burst(X, Y, 8, [0xbfe9ff, 0x5ab4ff], 6);
    } else if (t === 'parry' || t === 'tech') {
      const mau = t === 'parry' ? 0xffd84a : 0x9affc8;
      star(X, Y, 1.8, mau, 14);
      ring(X, Y, mau);
      burst(X, Y, 22, [0xffffff, mau, 0x5ab4ff], 10);
      tt.shake = Math.max(tt.shake, 0.09);
    } else if (t === 'clash' || t === 'reflect') {
      burst(X, Y, 22, [0xffffff, 0xb9fff4, 0xffd05c], 10);
      ring(X, Y, 0xb9fff4);
      tt.shake = 0.08;
    } else if (t === 'boom') tt.shake = 0.11;
    else if (t === 'thud' || t === 'land') {
      const b = t === 'thud',
        a = wx(s.p[i].x);
      burst(a, 0.08, b ? 16 : 5, [0xd8c3b4, 0xa58d84], b ? 6 : 3);
      if (b) {
        tt.shake = 0.08;
        ring(a, 0.03, 0xd8c3b4, 1);
      }
    } else if (t === 'ko') tt.shake = 0.24;
  }

  Object.assign(G.Ve3, {
    event
  });
})(window);
