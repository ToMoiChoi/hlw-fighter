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
    if (L.hat === 'xo') path(c, () => (c.moveTo(X - 36, Y - 32), c.lineTo(X - 22, Y - 80), c.lineTo(X + 24, Y - 80), c.lineTo(X + 38, Y - 32), c.closePath()), '#4f8fe8', 4);
    if (L.hat === 'muNgu') {
      path(c, () => (c.moveTo(X - 40, Y - 30), c.quadraticCurveTo(X - 20, Y - 92, X - 72, Y - 52), c.quadraticCurveTo(X + 10, Y - 68, X + 40, Y - 30), c.closePath()), '#8a4a24', 4);
      path(c, () => ell(c, X - 72, Y - 50, 10, 10), '#6fc3d8', 3);
    }
    if (L.saoDinh)
      path(c, () => {
        for (let i = 0; i < 10; i++) c.lineTo(X + Math.sin(i * 0.6283) * (i % 2 ? 9 : 21), Y - 76 - Math.cos(i * 0.6283) * (i % 2 ? 9 : 21));
        c.closePath();
      }, '#ffd23c', 4);
    if (L.chupTai) for (const k of [-1, 1]) path(c, () => ell(c, X + k * 40, Y, 12, 18), L.chupTai, 4);
    if (L.noTo) {
      for (const k of [-1, 1]) path(c, () => ell(c, X + k * 20, Y - 52, 20, 12, k * 0.4), L.noTo, 4);
      path(c, () => ell(c, X, Y - 50, 8, 8), '#ffd23c', 3);
    }
    if (L.tiara) path(c, () => (c.moveTo(X - 28, Y - 36), c.lineTo(X - 18, Y - 58), c.lineTo(X - 9, Y - 46), c.lineTo(X, Y - 70), c.lineTo(X + 9, Y - 46), c.lineTo(X + 18, Y - 58), c.lineTo(X + 28, Y - 36), c.closePath()), L.tiara, 4);
    if (L.vuongChau) {
      path(c, () => c.roundRect(X - 30, Y - 52, 60, 14, 7), L.vuongChau, 4);
      for (const x of [-18, 0, 18]) path(c, () => ell(c, X + x, Y - 58, 8, 8), '#3a1c14', 3);
    }
    if (L.vongLa) for (let i = -3; i <= 3; i++) path(c, () => ell(c, X + i * 12, Y - 38 - (9 - i * i), 9, 6, i), i % 3 ? '#2f8a4c' : '#d3222e', 3);
    if (L.cayNon) path(c, () => (c.moveTo(X - 14, Y - 74), c.lineTo(X, Y - 108), c.lineTo(X + 14, Y - 74), c.closePath()), '#2f8a4c', 3);
    if (L.hat === 'yeutinh') {
      path(c, () => (c.moveTo(X - 40, Y - 30), c.quadraticCurveTo(X - 30, Y - 80, X - 6, Y - 102), c.quadraticCurveTo(X + 30, Y - 70, X + 40, Y - 30), c.closePath()), '#2f9c4a', 4);
      path(c, () => c.roundRect(X - 44, Y - 38, 88, 13, 6), '#d3222e', 3);
      path(c, () => ell(c, X - 6, Y - 104, 9, 9), '#ffd23c', 3);
    }
    if (L.rauNoel) {
      for (const [x, y, r] of [[-20, 16, 13], [34, 14, 12], [-10, 30, 15], [24, 30, 15], [7, 42, 17], [7, 60, 11]]) path(c, () => ell(c, X + x, Y + y, r, r), '#fdfdff', 3);
      for (const k of [-1, 1]) path(c, () => ell(c, X + 9 + k * 11, Y + 16, 13, 6, k * 0.3), '#ffffff', 3);
    }
    if (L.muiCaRot) path(c, () => (c.moveTo(X + 6, Y + 4), c.lineTo(X + 52, Y + 11), c.lineTo(X + 6, Y + 18), c.closePath()), '#ff8a24', 3);
    if (L.haoQuang) {
      c.strokeStyle = L.haoQuang;
      c.lineWidth = 8;
      c.beginPath();
      c.ellipse(X, Y - 78, 34, 10, 0, 0, TAU);
      c.stroke();
    }
    if (L.hat === 'baohiem') {
      path(c, () => (c.moveTo(X - 42, Y - 24), c.quadraticCurveTo(X - 40, Y - 76, X + 2, Y - 76), c.quadraticCurveTo(X + 40, Y - 76, X + 42, Y - 34), c.closePath()), L.non, 4);
      path(c, () => c.roundRect(X + 24, Y - 40, 34, 9, 4), '#22202a', 3);
    }
    if (L.hat === 'rom') {
      path(
        c,
        () => {
          c.moveTo(X - 38, Y - 28);
          c.quadraticCurveTo(X - 34, Y - 72, X, Y - 72);
          c.quadraticCurveTo(X + 34, Y - 72, X + 38, Y - 28);
          c.closePath();
        },
        '#f0c85a'
      );
      path(c, () => c.rect(X - 38, Y - 42, 76, 13), '#d3222e', 3);
      path(c, () => ell(c, X, Y - 27, 62, 9), '#f0c85a');
    }
    if (L.hat === 'chop') {
      const y = Y - (L.toc === 'afro' ? 56 : 30);
      path(c, () => c.rect(X - 32, y - 52, 64, 52), '#1b1822');
      path(c, () => c.rect(X - 32, y - 15, 64, 12), L.dai, 3);
      path(c, () => c.roundRect(X - 52, y - 4, 104, 9, 4), '#1b1822', 4);
    }
    if (L.vuongNho) {
      path(c, () => (c.moveTo(X - 18, Y - 44), c.lineTo(X - 22, Y - 68), c.lineTo(X - 9, Y - 58), c.lineTo(X, Y - 72), c.lineTo(X + 9, Y - 58), c.lineTo(X + 22, Y - 68), c.lineTo(X + 18, Y - 44), c.closePath()), L.vuongNho, 4);
      c.fillStyle = INK;
      c.fillRect(X - 2, Y - 88, 5, 20);
      c.fillRect(X - 8, Y - 83, 17, 5);
    }
    if (L.sungTo)
      for (const k of [-1, 1])
        path(
          c,
          () => {
            c.moveTo(X + k * 28, Y - 40);
            c.quadraticCurveTo(X + k * 62, Y - 44, X + k * 60, Y - 104);
            c.quadraticCurveTo(X + k * 46, Y - 62, X + k * 24, Y - 54);
            c.closePath();
          },
          L.sungTo,
          4
        );
    if (L.rau === 'rong') {
      for (const [x, k] of [[-2, -1], [20, 1]])
        path(
          c,
          () => {
            c.moveTo(X + 9, Y + 12);
            c.quadraticCurveTo(X + x + k * 12, Y + 12, X + x + k * 8, Y + 74);
            c.quadraticCurveTo(X + x + k * 2, Y + 30, X + 9, Y + 18);
            c.closePath();
          },
          L.hair,
          2
        );
      path(c, () => (c.moveTo(X - 6, Y + 30), c.lineTo(X + 8, Y + 62), c.lineTo(X + 23, Y + 28), c.closePath()), L.hair, 3);
    }
    if (L.rau === 'jinbe') {
      for (const k of [-1, 1])
        path(
          c,
          () => {
            c.moveTo(X + k * 30, Y - 12);
            for (const [x, y] of [[50, -8], [38, 4], [52, 14], [34, 18], [40, 32], [24, 24]]) c.lineTo(X + k * x, Y + y);
            c.closePath();
          },
          '#ffc83c',
          3
        );
      path(c, () => ell(c, X + 9, Y + 38, 8, 11), L.hair, 3);
    }
    if (L.muiTo) path(c, () => ell(c, X + 9, Y + 11, 10, 8), L.skin, 3);
    if (L.muiHong) path(c, () => ell(c, X + 9, Y + 11, 4, 3), L.muiHong, 2);
    if (L.kinhTran) for (const x of [-7, 21]) path(c, () => ell(c, X + x, Y - 27, 12, 9), L.kinhTran, 4);
    if (L.nanh)
      for (const x of [-1, 18])
        path(
          c,
          () => {
            c.moveTo(X + x - 4, Y + 22);
            c.lineTo(X + x, Y + 8);
            c.lineTo(X + x + 4, Y + 22);
            c.closePath();
          },
          '#fff',
          3
        );
    if (L.seo) {
      c.strokeStyle = L.seo === 'ma' ? '#8a3a34' : '#274a78';
      c.lineWidth = 3;
      c.beginPath();
      if (L.seo === 'ma') {
        c.moveTo(X - 13, Y + 14);
        c.lineTo(X - 1, Y + 14);
      } else {
        c.moveTo(X - 2, Y - 24);
        c.lineTo(X - 12, Y - 12);
        c.lineTo(X - 3, Y - 6);
        c.lineTo(X - 14, Y + 12);
      }
      c.stroke();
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
    if (L.taiTho) taiTho(c, L.taiTho);
  }
  function taiTho(c, mau) {
    for (const [x, r] of [
      [-14, -0.25],
      [14, 0.12]
    ]) {
      c.save();
      c.translate(X + x, Y - 32);
      c.rotate(r + Math.sin(tt.tick * 0.08) * 0.04);
      path(c, () => ell(c, 0, -30, 12, 34), mau[0] || '#a08b84');
      c.fillStyle = mau[1] || '#ff8fb4';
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
