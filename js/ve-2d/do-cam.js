// Vẽ 2D: đồ cầm tay, gối và hộp quà
(function (G) {
  const { TAU, pt, path, ell } = G.Ve2;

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
  // h vị trí bàn tay, f góc cẳng tay
  function doCam(c, L, h, f) {
    if (L.pillow) {
      c.save();
      c.translate(...pt(h[0], h[1], f, 26));
      c.rotate(-f);
      pillow(c, 60, 46);
      c.restore();
    }
    if (L.bat) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(-14, -9, 122, 18, 9), L.bat === 1 ? '#2b2830' : L.bat);
      c.fillStyle = L.bat === 1 ? '#6a6472' : '#fff0b8';
      c.fillRect(20, -5, 76, 4);
      c.restore();
    }
    if (L.truong) {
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
    if (L.luoiHai) {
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
    if (L.kiem || L.chuy || L.gay || L.du) {
      // kiếm Nhật, chuỳ gai, gậy thời tiết hoặc dù
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      if (L.kiem) {
        path(
          c,
          () => {
            c.moveTo(12, -5);
            c.lineTo(110, -6);
            c.lineTo(122, 4);
            c.lineTo(12, 5);
            c.closePath();
          },
          '#e8eef6',
          4
        );
        path(c, () => c.roundRect(-20, -5, 30, 10, 4), '#5a2a8a', 3);
        path(c, () => c.roundRect(8, -12, 7, 24, 3), '#ffd05c', 3);
      } else if (L.gay) {
        path(c, () => c.roundRect(-46, -5, 144, 10, 5), L.gay, 4);
        for (const x of [-46, 98]) path(c, () => ell(c, x, 0, 9, 9), '#ffe9a8', 3);
      } else if (L.du) {
        path(c, () => c.roundRect(-34, -3, 146, 6, 3), '#1b1822', 3);
        path(c, () => (c.moveTo(108, 0), c.quadraticCurveTo(84, -20, 66, -46), c.quadraticCurveTo(76, 0, 66, 46), c.quadraticCurveTo(84, 20, 108, 0)), L.du[0], 4);
        for (const y of [-40, -20, 0, 20, 40]) path(c, () => ell(c, 69 + (y ? 0 : 3), y, 6, 9), L.du[1], 2);
      } else {
        path(c, () => c.roundRect(-26, -5, 50, 10, 4), '#6a4fa0', 4);
        path(c, () => (c.moveTo(18, -8), c.lineTo(116, -18), c.quadraticCurveTo(126, 0, 116, 18), c.lineTo(18, 8), c.closePath()), L.chuy, 4);
        c.fillStyle = '#d9d3c4';
        for (const x of [40, 64, 88, 108]) for (const y of [-7, 7]) c.fillRect(x, y - 3, 6, 6);
      }
      c.restore();
    }
    if (L.tach) path(c, () => c.roundRect(h[0] - 4, h[1] - 14, 24, 28, 5), L.tach, 4);
    if (L.canBot) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(10, -5, 90, 10, 5), '#8a5a34', 3);
      path(c, () => c.roundRect(24, -12, 62, 24, 8), '#d9a868', 4);
      c.restore();
    }
    if (L.keoGay) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      for (const [w, col, gach] of [[20, '#1b1020', []], [13, '#ffffff', []], [13, '#d3222e', [12, 12]]]) {
        c.strokeStyle = col;
        c.lineWidth = w;
        c.setLineDash(gach);
        c.beginPath();
        c.moveTo(-10, 0);
        c.lineTo(92, 0);
        c.arc(92, 17, 17, -Math.PI / 2, Math.PI / 2);
        c.stroke();
      }
      c.setLineDash([]);
      c.restore();
    }
    if (L.quat) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(-8, -4, 44, 8, 4), '#8a6a2c', 3);
      path(c, () => ell(c, 62, 0, 30, 29), L.quat, 4);
      c.strokeStyle = '#8a6a2c';
      c.lineWidth = 2.5;
      c.beginPath();
      for (const a of [-0.6, 0, 0.6]) {
        c.moveTo(36, 0);
        c.lineTo(36 + Math.cos(a) * 46, Math.sin(a) * 34);
      }
      c.stroke();
      c.restore();
    }
    if (L.dienThoai) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f);
      path(c, () => c.roundRect(-8, -2, 16, 28, 4), '#22202a', 3);
      c.fillStyle = '#8fdcff';
      c.fillRect(-4, 3, 8, 17);
      c.restore();
    }
    if (L.mayDo) {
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
  }

  Object.assign(G.Ve2, { pillow, gift, doCam });
})(window);
