// Thanh máu, đồng hồ, thanh nộ, số đòn combo; bản 3D cũng vẽ bằng file này
(function (G) {
  const { tt, CH, W, INK, call, combo, path, ell, mauCua, mungCua, doBua, tenChieu } = G.Ve2;

  function txt(c, t, x, y, sz, col, al = 'center', lw) {
    c.font = `900 ${sz}px "Segoe UI Black","Arial Black",Arial,sans-serif`;
    c.textAlign = al;
    c.lineJoin = 'round';
    c.strokeStyle = INK;
    c.lineWidth = lw || sz / 5;
    c.strokeText(t, x, y);
    c.fillStyle = col;
    c.fillText(t, x, y);
  }
  // Thanh máu, đồng hồ, thanh siêu, số đòn combo
  function hud(c, s, o) {
    if (o && o.an) return; // đang kể chuyện
    // Điện thoại cầm dọc: khung hình cao hơn 720 và chữ to hơn (ve-3d/khung-hinh.js đặt cao, chu)
    const them = (tt.cao || 720) - 720,
      z = tt.chu || 1,
      dong = y => 62 + (y - 62) * z; // dòng chữ dưới thanh máu
    for (let i = 0; i < 2; i++) {
      const p = s.p[i],
        C = CH[p.c],
        k = p.hp / C.hp;
      tt.dispHp[i] =
        s.stop || p.st === 'hit' || p.st === 'knock' ? tt.dispHp[i] : tt.dispHp[i] + (k - tt.dispHp[i]) * 0.1;
      if (tt.dispHp[i] < k) tt.dispHp[i] = k;
      c.save();
      if (i) {
        c.translate(W, 0);
        c.scale(-1, 1);
      }
      const bar = (x, y, w, h, v, col, lag) => {
        path(c, () => c.rect(x, y, w, h), '#3a1626', 6);
        if (lag) {
          c.fillStyle = '#fff';
          c.fillRect(x + w * (1 - lag), y, w * lag, h);
        }
        c.fillStyle = col;
        c.fillRect(x + (lag === undefined ? 0 : w * (1 - v)), y, w * v, h);
      };
      const g = c.createLinearGradient(0, 30, 0, 62);
      g.addColorStop(0, k < 0.25 ? '#ff7a5a' : '#ffe96a');
      g.addColorStop(1, k < 0.25 ? '#d3202e' : '#ff9f1c');
      bar(50, 30, 510, 32, k, g, tt.dispHp[i]);
      const full = p.meter >= 100;
      bar(50, 672 + them, 330, 20, p.meter / 100, full && tt.tick % 20 < 10 ? '#fff' : full ? '#ff5fc8' : '#46b4ff');
      for (let n = 0; n < 2; n++)
        path(c, () => ell(c, 540 - n * 32, 84, 11, 11), s.wins[i] > n ? '#ff4038' : '#3a1626', 4);
      c.restore();
      const x = i ? W - 50 : 50,
        al = i ? 'right' : 'left';
      txt(
        c,
        ((i && o && o.vai) || C.name) + (o.tags && o.tags[i] ? '  ' + o.tags[i] : ''),
        x,
        dong(98),
        27 * z,
        i ? '#8fd0ff' : '#ff9a8f',
        al
      );
      const hieu = doBua(i, 'hieu');
      if (hieu && call[i].t <= 0) txt(c, hieu.icon + ' ' + hieu.ten, x, dong(124), 18 * z, G.Bua.BAC[hieu.bac].mau, al);
      txt(c, full ? 'SIÊU CHIÊU!' : 'NỘ', x, 664 + them, 18 * z, full ? '#ff9be0' : '#cfe8ff', al);
      if (call[i].t > 0) {
        const u = call[i].t--;
        c.globalAlpha = Math.min(1, u / 15);
        const lao = Math.max(0, u - 68) * 9;
        txt(c, call[i].n, x + (i ? lao : -lao), dong(142), 34 * Math.min(z, 1.25), mauCua(s, i), al);
        c.globalAlpha = 1;
      }
      if (combo[i].t > 0) {
        const k = combo[i];
        k.t--;
        if (k.p > 0) k.p--;
        c.globalAlpha = Math.min(1, k.t / 12);
        txt(c, k.n + ' HIT', x, dong(200), (54 + k.p * 3) * z, k.n > 4 ? '#ff7b2e' : '#ffe04a', al);
        txt(c, k.d + ' sát thương', x, dong(232), 22 * z, '#fff', al);
        c.globalAlpha = 1;
      }
    }
    path(c, () => c.roundRect(588, 18, 104, 66, 12), '#2a1030', 6);
    txt(
      c,
      s.tr ? '∞' : String(Math.ceil(s.time / 60)),
      640,
      68,
      46,
      s.time < 600 && !s.tr ? '#ff5a4a' : '#fff'
    );
    if (s.ph === 'intro')
      txt(
        c,
        s.tr ? 'LUYỆN TẬP' : s.wins[0] === 1 && s.wins[1] === 1 ? 'HIỆP CUỐI' : 'HIỆP ' + s.round,
        W / 2,
        330 + them / 3,
        96,
        '#fff'
      );
    if (o.ai && s.ph === 'intro') txt(c, o.ai, W / 2, 225 + them / 3, 44, '#ffd83d');
    for (const [i, p] of s.p.entries())
      if (p.st === 'win') {
        const k = Math.min(1, p.sf / 10);
        c.globalAlpha = k;
        txt(c, mungCua(s, i).say, W / 2, 610 + them * 0.9 + (1 - k) * 30, 44, mauCua(s, i));
        c.globalAlpha = 1;
      }
    if (o.ping)
      txt(
        c,
        Math.round(o.ping) + ' ms',
        640,
        108 + 6 * (z - 1),
        17 * z,
        o.ping < 90 ? '#8dff9a' : o.ping < 180 ? '#ffe04a' : '#ff7a5a'
      );
    tt.texts = tt.texts.filter(t => t.l-- > 0);
    for (const t of tt.texts) {
      const k = Math.min(1, (t.m - t.l) / 7);
      txt(c, t.t, W / 2, 380 + them / 3, t.sz * (2.2 - 1.2 * k), t.col);
    }
  }
  function banner(c, s) {
    if (s.flash >= 0) {
      c.fillStyle = mauCua(s, s.flash);
      c.fillRect(0, 142, W, 86);
      c.fillStyle = INK;
      c.fillRect(0, 142, W, 6);
      c.fillRect(0, 222, W, 6);
      txt(c, tenChieu(s, s.flash, s.p[s.flash].mv === 's2' ? 's2' : 'su'), W / 2, 204, 54, '#fff');
    }
  }

  Object.assign(G.Ve2, { txt, hud, banner });
})(window);
