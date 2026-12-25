// Vẽ 2D: tay, chân và đồ cầm tay
(function (G) {
  const { INK, TAU, pt, path, ell } = G.Ve2;

  function limb(c, a, b, d, w1, w2, c1, c2) {
    c.lineCap = c.lineJoin = 'round';
    c.strokeStyle = INK;
    c.lineWidth = w1 + 9;
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
    c.lineWidth = w2 + 9;
    c.beginPath();
    c.moveTo(...b);
    c.lineTo(...d);
    c.stroke();
    c.strokeStyle = c2;
    c.lineWidth = w2;
    c.beginPath();
    c.moveTo(...b);
    c.lineTo(...d);
    c.stroke();
    c.strokeStyle = c1;
    c.lineWidth = w1;
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
  }
  function arm(c, x, y, u, f, L, id, front) {
    const e = pt(x, y, u, 42),
      h = pt(e[0], e[1], f, 40),
      short =
        !L.fit && (id === 'nhatminh' || id === 'moon' || id === 'tiendao' || id === 'daxay' || id === 'vit');
    limb(c, [x, y], e, h, 21, 17, L.sl, L.fore);
    if (short) {
      const m = [(x + e[0] * 3) / 4, (y + e[1] * 3) / 4];
      c.strokeStyle = INK;
      c.lineWidth = 3;
      c.beginPath();
      const n = [Math.cos(u) * 11, -Math.sin(u) * 11];
      c.moveTo(m[0] - n[0], m[1] - n[1]);
      c.lineTo(m[0] + n[0], m[1] + n[1]);
      c.stroke();
    }
    if (L.santa) {
      const w = pt(e[0], e[1], f, 28);
      path(c, () => ell(c, w[0], w[1], 13, 7, -f), '#fff', 3);
    }
    if (!L.fit && (id === 'pe' || id === 'linhdau')) {
      const w = pt(e[0], e[1], f, 30);
      path(c, () => ell(c, w[0], w[1], 13, 7, -f), id === 'pe' ? '#fff' : '#e2cbb0', 3);
    }
    path(c, () => ell(c, h[0], h[1], 14, 14), L.skin);
    if (L.pillow && front) {
      c.save();
      c.translate(...pt(h[0], h[1], f, 26));
      c.rotate(-f);
      pillow(c, 60, 46);
      c.restore();
    }
    if (L.bat && front) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(-14, -9, 122, 18, 9), L.bat === 1 ? '#2b2830' : L.bat);
      c.fillStyle = L.bat === 1 ? '#6a6472' : '#fff0b8';
      c.fillRect(20, -5, 76, 4);
      c.restore();
    }
    if (L.truong && front) {
      // quyền trượng: thân dài, đầu gắn sao băng
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(-44, -5, 128, 10, 5), '#e8f2fb', 4);
      path(
        c,
        () => {
          for (let i = 0; i < 8; i++) {
            const r = i % 2 ? 8 : 25;
            c.lineTo(94 + Math.cos((i * TAU) / 8) * r, Math.sin((i * TAU) / 8) * r);
          }
          c.closePath();
        },
        L.truong,
        4
      );
      c.restore();
    }
    if (L.luoiHai && front) {
      // lưỡi hái: cán dài, lưỡi cong
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(-54, -5, 166, 10, 5), '#4a2a3a', 4);
      path(
        c,
        () => {
          c.moveTo(94, 8);
          c.quadraticCurveTo(98, -56, 50, -94);
          c.quadraticCurveTo(120, -72, 118, 8);
          c.closePath();
        },
        L.luoiHai,
        4
      );
      c.restore();
    }
    if (L.vit) path(c, () => ell(c, ...pt(e[0], e[1], f, 16), 14, 27, -f), L.vit[0], 4);
    if (id === 'namtuan' && front) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2);
      path(c, () => c.roundRect(2, -9, 26, 18, 4), '#4d2f26', 4);
      c.fillStyle = L.chieu ? '#ffe04a' : '#8ffff2';
      c.beginPath();
      c.arc(29, 0, 5, 0, TAU);
      c.fill();
      c.restore();
    }
    if (id === 'moon' && f > 2.2 && !L.chieu)
      for (const k of [-0.3, 0.3]) {
        c.strokeStyle = INK;
        c.lineWidth = 13;
        c.beginPath();
        c.moveTo(...h);
        c.lineTo(...pt(h[0], h[1], f + k, 26));
        c.stroke();
        c.strokeStyle = L.skin;
        c.lineWidth = 7;
        c.beginPath();
        c.moveTo(...h);
        c.lineTo(...pt(h[0], h[1], f + k, 26));
        c.stroke();
      }
    return h;
  }
  function leg(c, x, y, t, s, L) {
    const k = pt(x, y, t, 54),
      a = pt(k[0], k[1], s, 54);
    limb(c, [x, y], k, a, 27, 21, L.leg, L.leg);
    c.save();
    c.translate(...a);
    c.rotate(-s * 0.75);
    path(
      c,
      () => {
        c.moveTo(-13, 9);
        c.lineTo(-12, -8);
        c.lineTo(8, -8);
        c.quadraticCurveTo(28, -4, 27, 9);
        c.closePath();
      },
      L.shoe
    );
    c.restore();
  }
  function pillow(c, w, h) {
    path(
      c,
      () => {
        c.moveTo(-w / 2, -h / 2);
        c.quadraticCurveTo(0, -h / 2 + 7, w / 2, -h / 2);
        c.quadraticCurveTo(w / 2 - 6, 0, w / 2, h / 2);
        c.quadraticCurveTo(0, h / 2 - 7, -w / 2, h / 2);
        c.quadraticCurveTo(-w / 2 + 6, 0, -w / 2, -h / 2);
      },
      '#f6f3ff',
      4
    );
    c.strokeStyle = '#9db4e6';
    c.lineWidth = 4;
    c.beginPath();
    for (const x of [-0.2, 0, 0.2]) {
      c.moveTo(w * x, -h / 2 + 8);
      c.lineTo(w * x, h / 2 - 8);
    }
    c.stroke();
  }
  function gift(c, w, h, a = '#e2475f', b = '#fff3d6') {
    const x = w / 2,
      y = h / 2,
      t = w * 0.09;
    path(c, () => c.rect(-x, -y, w, h), a, 5);
    c.fillStyle = b;
    c.fillRect(-t, -y + 2, t * 2, h - 4);
    c.fillRect(-x + 2, -t, w - 4, t * 2);
    path(c, () => c.rect(-x - w * 0.05, -y - h * 0.06, w * 1.1, h * 0.2), a, 4);
    c.fillStyle = b;
    c.fillRect(-t, -y - h * 0.04, t * 2, h * 0.16);
    for (const k of [-1, 1])
      path(c, () => ell(c, k * w * 0.15, -y - h * 0.16, w * 0.16, h * 0.1, k * -0.5), b, 4);
  }

  Object.assign(G.Ve2, { arm, leg, pillow, gift });
})(window);
