// Vẽ 2D: ghép đầu, thân, tay chân thành người; ảnh chân dung
(function (G) {
  const { tt, CH, FLOOR, INK, LOOK, lookOf, arm, leg, torso, head, path, ell } = G.Ve2;

  function figure(c, ci, a, x, y, dir, o) {
    // y = độ cao so với sàn (dương là lên)
    const L = lookOf(ci, o.sk),
      fy = (t, s) => Math.cos(t) * 54 + Math.cos(s) * 54 + 9;
    const rot = a[9],
      up = Math.max(
        24,
        Math.max(fy(a[5], a[6]), fy(a[7], a[8])) * Math.max(0, Math.cos(rot)) + Math.abs(Math.sin(rot)) * 30
      );
    c.save();
    c.translate(x, FLOOR - y - up);
    c.scale(dir * (o.sx || 1), 1);
    c.rotate(rot);
    if (o.alpha) c.globalAlpha = o.alpha;
    const t = a[0],
      sh = [Math.sin(t) * 80, -Math.cos(t) * 80],
      s = Math.sin(t),
      co = Math.cos(t);
    const B = [sh[0] - 18 * co, sh[1] - 18 * s],
      F = [sh[0] + 20 * co, sh[1] + 20 * s],
      wide = L.vaiRong && !L.fit ? 1.9 : (L.fit && L.beo) || 1;
    B[0] -= (wide - 1) * 20;
    F[0] += (wide - 1) * 20;
    leg(c, -9, 0, a[7], a[8], L);
    const hb = arm(c, B[0], B[1], a[3], a[4], L, 0);
    leg(c, 9, 0, a[5], a[6], L);
    c.save();
    c.rotate(t);
    torso(c, L, dir);
    c.translate(3, -92);
    c.rotate(-t * 0.6);
    head(c, L, o.mood);
    if (o.doi) {
      // đồ bựa đội đầu: bản 2D vẽ bằng biểu tượng
      c.font = '58px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#fff';
      c.fillText(o.doi, 5, -84);
    }
    c.restore();
    const hf = arm(c, F[0], F[1], a[1], a[2], L, 1);
    if (o.xe && L.xe) {
      // xe máy che phần chân lúc lao tới; up = hông cách sàn
      c.save();
      c.rotate(-rot);
      c.translate(0, up);
      path(c, () => c.roundRect(-70, -72, 120, 34, 17), L.xe, 5);
      path(c, () => c.roundRect(-62, -86, 70, 16, 8), '#22202a', 4);
      path(c, () => (c.moveTo(34, -52), c.lineTo(58, -108), c.lineTo(74, -104), c.lineTo(62, -44), c.closePath()), L.xe, 5);
      path(c, () => c.roundRect(40, -124, 32, 9, 4), '#22202a', 3);
      for (const x of [-62, 66]) {
        path(c, () => ell(c, x, -28, 28, 28), '#22202a', 4);
        path(c, () => ell(c, x, -28, 11, 11), '#c9d2de', 3);
      }
      c.restore();
    }
    if (o.ribbon) {
      c.strokeStyle = INK;
      const rb = w => {
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(...hf);
        for (let i = 1; i <= 20; i++)
          c.lineTo(hf[0] + i * 12 * o.ribbon, hf[1] + Math.sin(i * 0.7 - tt.tick * 0.6) * 22 * (i / 14));
        c.stroke();
      };
      rb(19);
      c.strokeStyle = o.ribCol || '#fff';
      rb(11);
    }
    c.restore();
  }
  function portrait(cv, ci, sk) {
    const c = cv.getContext('2d'),
      L = lookOf(ci, sk);
    c.setTransform(1, 0, 0, 1, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, cv.height);
    g.addColorStop(0, LOOK[CH[ci].id].col);
    g.addColorStop(1, '#241433');
    c.fillStyle = g;
    c.fillRect(0, 0, cv.width, cv.height);
    const k = cv.width / 150;
    c.setTransform(k, 0, 0, k, cv.width / 2 - 6 * k, cv.height * 0.78);
    c.save();
    c.translate(0, 90);
    torso(c, L, 1);
    c.restore();
    head(c, L, 'ok');
    c.setTransform(1, 0, 0, 1, 0, 0);
  }

  Object.assign(G.Ve2, { figure, portrait });
})(window);
