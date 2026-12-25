// Vẽ 2D: tóc, mặt, mũ
(function (G) {
  const { tt, INK, TAU, path, ell } = G.Ve2;

  function hat(c, L, X, Y) {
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
  function head(c, id, L, mood) {
    // gốc = cổ
    const X = 5,
      Y = -40,
      hair = L.hair,
      glass = (kieu, mau) => {
        const r = 12;
        c.strokeStyle = mau;
        c.lineWidth = 4;
        c.beginPath();
        for (const x of [-7, 23]) {
          if (kieu === 'vuong') c.roundRect(X + x - 12, Y - 8, 24, 19, 5);
          else if (kieu === 'nua') {
            // gọng nửa: chỉ có viền trên
            c.moveTo(X + x - 12, Y + 3);
            c.lineTo(X + x - 12, Y - 7);
            c.lineTo(X + x + 12, Y - 7);
            c.lineTo(X + x + 12, Y + 3);
          } else {
            c.moveTo(X + x + r, Y + 1);
            c.arc(X + x, Y + 1, r, 0, TAU);
          }
        }
        c.moveTo(X + 5, Y);
        c.lineTo(X + 11, Y);
        c.moveTo(X - 19, Y - 2);
        c.lineTo(X - 33, Y - 5);
        c.stroke();
      };
    // tóc sau
    if (L.bui && !L.hat)
      for (const x of [-24, 24]) {
        path(c, () => ell(c, X + x, Y - 53, 15, 15), hair);
        path(c, () => ell(c, X + x * 0.88, Y - 41, 11, 5, x > 0 ? 0.4 : -0.4), L.bui, 3);
      }
    if (L.tai && !L.hat)
      for (const k of [-1, 1])
        for (const [z, col] of [
          [1, hair],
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
    if (id === 'nhatminh') {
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
      path(
        c,
        () => {
          c.moveTo(-34, Y - 10);
          c.quadraticCurveTo(-44, 20, -36, 52);
          c.lineTo(-10, 46);
          c.lineTo(20, 0);
          c.closePath();
        },
        hair
      );
    }
    if (id === 'urin')
      path(
        c,
        () => {
          c.moveTo(-34, Y - 10);
          c.quadraticCurveTo(-46, 20, -38, 58);
          c.lineTo(-12, 50);
          c.lineTo(20, 0);
          c.closePath();
        },
        hair
      );
    if (L.ngan)
      path(
        c,
        () => {
          c.moveTo(-34, Y - 8);
          c.quadraticCurveTo(-46, 4, -50, Y + 44); // đuôi tóc vểnh ra ngoài
          c.quadraticCurveTo(-24, Y + 52, 6, Y + 20);
          c.closePath();
        },
        hair
      );
    else if (id === 'linhdau' || id === 'den')
      path(
        c,
        () => {
          c.moveTo(-34, Y - 8);
          c.quadraticCurveTo(-56, 8, -40, 26);
          c.quadraticCurveTo(-54, 44, -30, 56);
          c.quadraticCurveTo(-8, 52, 10, 0);
          c.closePath();
        },
        hair
      );
    if (id === 'pe') {
      for (const [x, y, r] of [
        [-34, -20, 17],
        [-40, 6, 16],
        [-30, 30, 15],
        [34, -10, 13],
        [-24, -38, 17]
      ])
        path(c, () => ell(c, X + x, Y + y, r, r), hair);
    }
    if (id === 'daxay' || id === 'tiendao')
      path(
        c,
        () => {
          c.moveTo(-34, Y - 12);
          c.quadraticCurveTo(-44, 2, -30, 10);
          c.lineTo(-6, 0);
          c.closePath();
        },
        hair
      );
    path(c, () => c.roundRect(-9, -12, 20, 18, 5), L.skin, 4);
    path(
      c,
      () => {
        c.moveTo(X - 35, Y - 8);
        c.quadraticCurveTo(X - 34, Y - 40, X, Y - 40);
        c.quadraticCurveTo(X + 36, Y - 40, X + 35, Y - 4);
        c.quadraticCurveTo(X + 33, Y + 26, X + 8, Y + 36);
        c.quadraticCurveTo(X - 28, Y + 30, X - 35, Y - 8);
      },
      L.skin
    );
    path(c, () => ell(c, X - 33, Y + 3, 7, 10), L.skin, 4);
    // mặt
    const eye = (x, y) => {
      c.fillStyle = INK;
      if (mood === 'hurt') {
        c.strokeStyle = INK;
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(x - 6, y - 5);
        c.lineTo(x + 5, y);
        c.lineTo(x - 6, y + 5);
        c.stroke();
      } else {
        c.beginPath();
        c.ellipse(x, y, 4.5, 6.5, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(x + 1.5, y - 2.5, 1.8, 0, TAU);
        c.fill();
      }
    };
    eye(X - 6, Y + 2);
    eye(X + 22, Y + 2);
    c.strokeStyle = INK;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(X - 14, Y - 13);
    c.lineTo(X + 1, Y - 10);
    c.moveTo(X + 15, Y - 10);
    c.lineTo(X + 29, Y - 13);
    c.stroke();
    c.lineWidth = 3.5;
    c.beginPath();
    if (mood === 'hurt') c.ellipse(X + 9, Y + 22, 6, 5, 0, 0, TAU);
    else if (mood === 'yell') {
      c.fillStyle = '#7a1c2a';
      c.ellipse(X + 9, Y + 21, 9, 8, 0, 0, TAU);
      c.fill();
    } else if (id === 'daxay') {
      c.moveTo(X + 1, Y + 23);
      c.quadraticCurveTo(X + 9, Y + 18, X + 17, Y + 23);
    } else {
      c.moveTo(X + 1, Y + 19);
      c.quadraticCurveTo(X + 10, Y + 25, X + 18, Y + 18);
    }
    c.stroke();
    if (['nhatminh', 'linhdau', 'pe', 'urin', 'den'].includes(id)) {
      c.fillStyle = 'rgba(255,95,120,.38)';
      for (const x of [-15, 28]) {
        c.beginPath();
        c.ellipse(X + x, Y + 13, 7, 5, 0, 0, TAU);
        c.fill();
      }
    }
    if (L.kinh) glass(...L.kinh);
    // tóc trước
    const fr = f => path(c, f, hair);
    if (id === 'daxay')
      fr(() => {
        c.moveTo(X - 38, Y + 6);
        c.quadraticCurveTo(X - 46, Y - 48, X, Y - 50);
        c.quadraticCurveTo(X + 44, Y - 48, X + 37, Y - 2);
        c.lineTo(X + 27, Y - 20);
        c.lineTo(X + 18, Y - 9);
        c.lineTo(X + 8, Y - 24);
        c.lineTo(X - 6, Y - 9);
        c.lineTo(X - 18, Y - 20);
        c.closePath();
      });
    if (id === 'vit')
      fr(() => {
        c.moveTo(X - 38, Y + 4);
        c.quadraticCurveTo(X - 46, Y - 50, X, Y - 49);
        c.quadraticCurveTo(X + 40, Y - 48, X + 36, Y - 10);
        c.lineTo(X - 20, Y - 16);
        c.closePath();
      });
    if (id === 'nhatminh' || id === 'urin')
      fr(() => {
        c.moveTo(X - 37, Y + 20);
        c.quadraticCurveTo(X - 46, Y - 46, X, Y - 47);
        c.quadraticCurveTo(X + 44, Y - 44, X + 37, Y + 18);
        c.quadraticCurveTo(X + 32, Y - 22, X + 8, Y - 32);
        c.quadraticCurveTo(X - 24, Y - 20, X - 24, Y + 18);
        c.closePath();
      });
    if (id === 'namtuan')
      fr(() => {
        c.moveTo(X - 36, Y - 4);
        c.quadraticCurveTo(X - 44, Y - 46, X - 4, Y - 50);
        c.quadraticCurveTo(X + 8, Y - (L.hat ? 50 : 72), X + (L.hat ? 34 : 44), Y - (L.hat ? 44 : 56)); // mái vuốt cao về một bên
        c.quadraticCurveTo(X + 44, Y - 34, X + 36, Y - 14);
        c.lineTo(X + 26, Y - 26);
        c.quadraticCurveTo(X - 6, Y - 24, X - 24, Y - 14);
        c.closePath();
      });
    if (id === 'moon')
      fr(() => {
        c.moveTo(X - 36, Y - 2);
        for (const [x, y] of [
          [-46, -30],
          [-34, -46],
          [-16, -56],
          [6, -58],
          [26, -52],
          [42, -38],
          [38, -14]
        ])
          c.lineTo(X + x, Y + y);
        c.lineTo(X + 24, Y - 24);
        c.lineTo(X + 10, Y - 18);
        c.lineTo(X - 8, Y - 25);
        c.lineTo(X - 24, Y - 17);
        c.closePath();
      });
    if (id === 'tiendao')
      fr(() => {
        c.moveTo(X - 39, Y + 4);
        c.lineTo(X - 46, Y - 24);
        c.lineTo(X - 36, Y - 42);
        c.lineTo(X - 18, Y - 53);
        c.lineTo(X + 4, Y - 50);
        c.lineTo(X + 22, Y - 54);
        c.lineTo(X + 40, Y - 36);
        c.lineTo(X + 38, Y - 8);
        c.lineTo(X + 24, Y - 14);
        c.lineTo(X + 12, Y - 10);
        c.lineTo(X, Y - 16);
        c.lineTo(X - 14, Y - 10);
        c.closePath();
      });
    if (L.ngon) {
      c.fillStyle = L.ngon; // ngọn tóc nhuộm
      for (const [x, y, r] of [
        [-44, -25, -1.2],
        [-35, -41, -0.7],
        [-17, -52, -0.3],
        [22, -53, 0.3],
        [39, -36, 0.9]
      ]) {
        c.save();
        c.translate(X + x, Y + y);
        c.rotate(r);
        c.beginPath();
        c.moveTo(0, -5);
        c.lineTo(9, 11);
        c.lineTo(-9, 11);
        c.fill();
        c.restore();
      }
    }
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
    if (id === 'linhdau' || id === 'den')
      fr(() => {
        c.moveTo(X - 38, Y + 26);
        c.quadraticCurveTo(X - 50, Y - 44, X, Y - 48);
        c.quadraticCurveTo(X + 48, Y - 44, X + 38, Y + 14);
        c.lineTo(X + 32, Y - 14);
        c.quadraticCurveTo(X + 8, Y - 6, X - 20, Y - 14);
        c.quadraticCurveTo(X - 28, Y + 6, X - 26, Y + 26);
        c.closePath();
      });
    if (id === 'pe')
      for (const [x, y, r, k] of [
        [-30, -24, 14, 1],
        [-16, -40, 16, 1],
        [6, -46, 16, 1],
        [26, -36, 15, 1],
        [36, -18, 11, 0],
        [14, -30, 10, 0],
        [-8, -28, 10, 0]
      ])
        path(c, () => ell(c, X + x, Y + y, r, r), k ? '#8a5230' : hair, 4);
    if (id === 'vit') {
      path(c, () => ell(c, X + 9, Y + 1, 30, 41), L.matNa ? L.matNa[0] : '#f8f7fb');
      c.fillStyle = INK;
      for (const x of [-4, 22]) {
        c.beginPath();
        c.ellipse(X + x, Y - 3, 6.5, mood === 'hurt' ? 2 : 5, 0, 0, TAU);
        c.fill();
      }
      c.fillStyle = L.matNa ? L.matNa[1] : '#8a86b8';
      if (L.matNa)
        for (const x of [-4, 22]) {
          c.beginPath();
          c.ellipse(X + x, Y - 3, 4.5, 2.5, 0, 0, TAU);
          c.fill();
        }
      for (const x of [-4, 22]) {
        c.beginPath();
        c.moveTo(X + x - 4, Y - 13);
        c.lineTo(X + x + 4, Y - 13);
        c.lineTo(X + x, Y - 28);
        c.moveTo(X + x - 4, Y + 7);
        c.lineTo(X + x + 4, Y + 7);
        c.lineTo(X + x, Y + 20);
        c.fill();
      }
      c.strokeStyle = INK;
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(X + 1, Y + 27);
      c.quadraticCurveTo(X + 9, Y + 30, X + 17, Y + 27);
      c.stroke();
    }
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
    hat(c, L, X, Y);
  }

  Object.assign(G.Ve2, { head });
})(window);
