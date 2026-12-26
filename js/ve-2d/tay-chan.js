// Vẽ 2D: tay, chân
(function (G) {
  const { INK, pt, path, ell, doCam } = G.Ve2;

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
  function arm(c, x, y, u, f, L, front) {
    const e = pt(x, y, u, 42),
      h = pt(e[0], e[1], f, 40),
      short = !L.fit && L.tayNgan;
    const trai = !front && L.xamTrai; // tay trái xăm vảy
    limb(c, [x, y], e, h, 21, 17, trai || L.sl, trai || L.fore);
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
    if (!L.fit && L.coTay) {
      const w = pt(e[0], e[1], f, 30);
      path(c, () => ell(c, w[0], w[1], 13, 7, -f), L.coTay, 3);
    }
    path(c, () => ell(c, h[0], h[1], 14, 14), L.skin);
    if (!front && L.logPose) path(c, () => ell(c, ...pt(e[0], e[1], f, 26), 8, 8), '#bfeaff', 3);
    if (L.gangThu) path(c, () => ell(c, h[0], h[1], 19, 19), L.gangThu);
    if (L.tayTo) path(c, () => ell(c, ...pt(e[0], e[1], f, 18), 17, 26, -f), L.tayTo, 4);
    if (front) doCam(c, L, h, f);
    if (L.vit) path(c, () => ell(c, ...pt(e[0], e[1], f, 16), 14, 27, -f), L.vit[0], 4);
    if (L.tayV && f > 2.2 && !L.chieu)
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
    limb(c, [x, y], k, a, 27, 21, L.leg, L.cang || L.leg);
    if (L.longQuan) path(c, () => ell(c, k[0], k[1] - 3, 16, 7), L.longQuan, 3);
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

  Object.assign(G.Ve2, { arm, leg });
})(window);
