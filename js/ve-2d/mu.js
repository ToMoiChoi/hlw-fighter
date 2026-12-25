// Vẽ 2D: mũ, tai, sừng, băng đô
(function (G) {
  const { tt, INK, TAU, TAM, path, ell } = G.Ve2;
  const [X, Y] = TAM;

  function mu(c, L) {
    if (L.mask) {
      path(c, () => c.roundRect(X - 30, Y - 38, 64, 19, 9), L.mask, 4);
      c.strokeStyle = '#fff';
      c.lineWidth = 2.5;
      c.beginPath();
      for (const x of [-10, 16]) {
        c.moveTo(X + x - 7, Y - 31);
        c.quadraticCurveTo(X + x, Y - 24, X + x + 7, Y - 31);
      }
      c.stroke();
    }
    if (L.hat === 'santa') {
      path(
        c,
        () => {
          c.moveTo(X - 38, Y - 28);
          c.quadraticCurveTo(X - 22, Y - 84, X + 8, Y - 78);
          c.quadraticCurveTo(X + 34, Y - 62, X + 36, Y - 28);
          c.closePath();
        },
        L.top
      );
      path(
        c,
        () => {
          c.moveTo(X + 8, Y - 78);
          c.quadraticCurveTo(X - 46, Y - 104, X - 58, Y - 54);
          c.lineTo(X - 48, Y - 52);
          c.quadraticCurveTo(X - 38, Y - 74, X - 22, Y - 62);
          c.closePath();
        },
        L.top
      );
      path(c, () => c.roundRect(X - 44, Y - 38, 86, 16, 8), '#fff', 4);
      path(c, () => ell(c, X - 54, Y - 48, 11, 11), '#fff', 4);
    }
    if (L.hat === 'cunhan') {
      // mũ tốt nghiệp: đế, tấm vuông, tua vàng
      path(
        c,
        () => {
          c.moveTo(X - 36, Y - 26);
          c.lineTo(X - 33, Y - 56);
          c.lineTo(X + 33, Y - 56);
          c.lineTo(X + 36, Y - 26);
          c.quadraticCurveTo(X, Y - 36, X - 36, Y - 26);
        },
        '#1d2030',
        4
      );
      path(
        c,
        () => {
          c.moveTo(X - 60, Y - 58);
          c.lineTo(X, Y - 76);
          c.lineTo(X + 60, Y - 58);
          c.lineTo(X, Y - 42);
          c.closePath();
        },
        '#2b3048',
        4
      );
      c.strokeStyle = '#ffd23c';
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(X, Y - 59);
      c.lineTo(X - 44, Y - 55);
      c.lineTo(X - 46, Y - 30);
      c.stroke();
      path(c, () => c.roundRect(X - 51, Y - 32, 10, 16, 3), '#ffd23c', 3);
    }
    if (L.hat === 'sung') {
      for (const k of [-1, 1])
        for (const [w, col] of [
          [13, INK],
          [6, '#7a4a28']
        ]) {
          c.strokeStyle = col;
          c.lineWidth = w;
          c.lineCap = c.lineJoin = 'round';
          c.beginPath();
          c.moveTo(X + k * 14, Y - 46);
          c.lineTo(X + k * 26, Y - 84);
          c.moveTo(X + k * 20, Y - 64);
          c.lineTo(X + k * 40, Y - 76);
          c.stroke();
        }
      path(c, () => ell(c, X + 12, Y + 11, 7, 6), '#f0323c', 3);
    }
  }
  // các thứ mọc sau đầu, vẽ trước tóc
  function tai(c, L) {
    if (L.tai && !L.hat)
      for (const k of [-1, 1])
        for (const [z, col] of [
          [1, L.hair],
          [0.55, L.tai]
        ])
          path(
            c,
            () => {
              c.moveTo(X + k * 22 - 13 * z, Y - 38);
              c.lineTo(X + k * 28, Y - 38 - 32 * z);
              c.lineTo(X + k * 22 + 13 * z, Y - 34);
              c.closePath();
            },
            col,
            z === 1 ? 5 : 1
          );
    if (L.taiTho) taiTho(c);
  }
  function taiTho(c) {
    for (const [x, r] of [
      [-14, -0.25],
      [14, 0.12]
    ]) {
      c.save();
      c.translate(X + x, Y - 32);
      c.rotate(r + Math.sin(tt.tick * 0.08) * 0.04);
      path(c, () => ell(c, 0, -30, 12, 34), '#a08b84');
      c.fillStyle = '#ff8fb4';
      c.beginPath();
      c.ellipse(0, -28, 6, 24, 0, 0, TAU);
      c.fill();
      c.restore();
    }
  }
  // các thứ đeo đè lên mái tóc
  function phuKien(c, L) {
    if (L.sungrong)
      for (const k of [-1, 1])
        path(
          c,
          () => {
            c.moveTo(X + k * 12, Y - 42);
            c.quadraticCurveTo(X + k * 18, Y - 72, X + k * 46, Y - 88);
            c.quadraticCurveTo(X + k * 40, Y - 74, X + k * 42, Y - 66);
            c.quadraticCurveTo(X + k * 30, Y - 60, X + k * 28, Y - 36);
            c.closePath();
          },
          L.sungrong,
          4
        );
    if (L.mien)
      path(
        c,
        () => {
          c.moveTo(X - 37, Y - 26);
          for (const [x, y] of [
            [-44, -54],
            [-24, -42],
            [-17, -70],
            [-6, -45],
            [4, -82],
            [13, -45],
            [24, -70],
            [28, -42],
            [44, -54],
            [38, -26]
          ])
            c.lineTo(X + x, Y + y);
          c.quadraticCurveTo(X, Y - 38, X - 37, Y - 26);
        },
        L.mien,
        4
      );
    if (L.bang && !L.hat)
      path(
        c,
        () => {
          c.moveTo(X - 40, Y - 14);
          c.quadraticCurveTo(X, Y - 30, X + 38, Y - 18);
          c.lineTo(X + 39, Y - 30);
          c.quadraticCurveTo(X, Y - 43, X - 43, Y - 27);
          c.closePath();
        },
        L.bang,
        4
      );
  }
  function muTrum(c, L) {
    if (L.chum || L.vit)
      path(
        c,
        () => {
          // mũ trùm hở mặt
          c.moveTo(X + 30, Y - 34);
          if (L.chum) c.quadraticCurveTo(X - 6, Y - 66, X - 62, Y - 62);
          else c.quadraticCurveTo(X - 6, Y - 74, X - 42, Y - 34);
          c.quadraticCurveTo(X - 50, Y - 10, X - 44, Y + 46);
          c.lineTo(X + 2, Y + 48);
          c.quadraticCurveTo(X - 28, Y + 6, X - 12, Y - 26);
          c.quadraticCurveTo(X + 6, Y - 38, X + 30, Y - 34);
        },
        L.chum || L.vit[0],
        4
      );
    if (L.vit) {
      path(c, () => ell(c, X - 6, Y - 62, 5, 14, 0.4), L.vit[0], 4);
      path(c, () => ell(c, X + 38, Y - 34, 24, 8, 0.1), L.vit[1], 4);
      path(c, () => ell(c, X + 12, Y - 48, 10, 12), '#fff', 3);
      c.fillStyle = INK;
      c.beginPath();
      c.arc(X + 16, Y - 47, 5, 0, TAU);
      c.fill();
    }
  }

  Object.assign(G.Ve2, { mu, tai, phuKien, muTrum });
})(window);
