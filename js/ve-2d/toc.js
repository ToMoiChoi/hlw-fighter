// Vẽ 2D: tóc. Mỗi kiểu tóc (toc trong `hinh` của võ sĩ) có phần sau đầu và phần mái trước mặt
(function (G) {
  const { TAU, TAM, path, ell } = G.Ve2;
  const [X, Y] = TAM,
    mang = (c, L, f) => path(c, f, L.hair);

  // phần sau: vẽ trước cổ và mặt
  const SAU = {
    re(c, L) {
      path(
        c,
        () => {
          c.moveTo(-34, Y - 10);
          c.quadraticCurveTo(-44, 20, -36, 52);
          c.lineTo(-10, 46);
          c.lineTo(20, 0);
          c.closePath();
        },
        L.hair
      );
    },
    reDai(c, L) {
      path(
        c,
        () => {
          c.moveTo(-34, Y - 10);
          c.quadraticCurveTo(-46, 20, -38, 58);
          c.lineTo(-12, 50);
          c.lineTo(20, 0);
          c.closePath();
        },
        L.hair
      );
    },
    song(c, L) {
      if (L.ngan)
        path(
          c,
          () => {
            c.moveTo(-34, Y - 8);
            c.quadraticCurveTo(-46, 4, -50, Y + 44); // đuôi tóc vểnh ra ngoài
            c.quadraticCurveTo(-24, Y + 52, 6, Y + 20);
            c.closePath();
          },
          L.hair
        );
      else
        path(
          c,
          () => {
            c.moveTo(-34, Y - 8);
            c.quadraticCurveTo(-56, 8, -40, 26);
            c.quadraticCurveTo(-54, 44, -30, 56);
            c.quadraticCurveTo(-8, 52, 10, 0);
            c.closePath();
          },
          L.hair
        );
    },
    xoan(c, L) {
      for (const [x, y, r] of [
        [-34, -20, 17],
        [-40, 6, 16],
        [-30, 30, 15],
        [34, -10, 13],
        [-24, -38, 17]
      ])
        path(c, () => ell(c, X + x, Y + y, r, r), L.hair);
    },
    ngang(c, L) {
      path(
        c,
        () => {
          c.moveTo(-34, Y - 12);
          c.quadraticCurveTo(-44, 2, -30, 10);
          c.lineTo(-6, 0);
          c.closePath();
        },
        L.hair
      );
    }
  };
  // --- kiểu của nhân vật One Piece ---
  const cum = (c, L, ds) => {
    for (const [x, y, r] of ds) path(c, () => ell(c, X + x, Y + y, r, r), L.hair, 4);
  };
  SAU.afro = (c, L) => {
    path(c, () => ell(c, X - 5, Y - 14, 56, 54), L.hair);
    cum(c, L, [[-52, 4, 18], [-44, 30, 17], [44, 2, 15], [-52, -28, 18], [40, -40, 18]]);
  };
  SAU.bom = (c, L) =>
    path(
      c,
      () => {
        c.moveTo(X - 30, Y - 30);
        c.quadraticCurveTo(X - 66, Y + 10, X - 66, Y + 92);
        c.lineTo(X - 50, Y + 74);
        c.lineTo(X - 42, Y + 100);
        c.lineTo(X - 28, Y + 76);
        c.lineTo(X - 16, Y + 92);
        c.quadraticCurveTo(X + 6, Y + 50, X + 10, Y + 10);
        c.closePath();
      },
      L.hair
    );
  SAU.bu = (c, L) => {
    path(c, () => ell(c, X - 8, Y - 62, 21, 16), L.hair);
    path(c, () => c.roundRect(X - 20, Y - 53, 24, 9, 4), '#ffc83c', 3);
    SAU.ngang(c, L);
  };
  SAU.haiDuoi = (c, L) => {
    for (const k of [-1, 1]) for (let i = 7; i >= 0; i--) path(c, () => ell(c, X + k * (42 + Math.sin(i * 0.6) * 4), Y - 16 + i * 14, 16 - Math.abs(i - 2) * 1.4, 10, k * 0.35), L.hair, 4);
  };
  SAU.gai = SAU.ngang;

  // phần mái: vẽ đè lên mặt
  const MAI = {
    ngang(c, L) {
      mang(c, L, () => {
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
    },
    vuotSau(c, L) {
      mang(c, L, () => {
        c.moveTo(X - 38, Y + 4);
        c.quadraticCurveTo(X - 46, Y - 50, X, Y - 49);
        c.quadraticCurveTo(X + 40, Y - 48, X + 36, Y - 10);
        c.lineTo(X - 20, Y - 16);
        c.closePath();
      });
    },
    re(c, L) {
      mang(c, L, () => {
        c.moveTo(X - 37, Y + 20);
        c.quadraticCurveTo(X - 46, Y - 46, X, Y - 47);
        c.quadraticCurveTo(X + 44, Y - 44, X + 37, Y + 18);
        c.quadraticCurveTo(X + 32, Y - 22, X + 8, Y - 32);
        c.quadraticCurveTo(X - 24, Y - 20, X - 24, Y + 18);
        c.closePath();
      });
    },
    vuotCao(c, L) {
      mang(c, L, () => {
        c.moveTo(X - 36, Y - 4);
        c.quadraticCurveTo(X - 44, Y - 46, X - 4, Y - 50);
        c.quadraticCurveTo(X + 8, Y - (L.hat ? 50 : 72), X + (L.hat ? 34 : 44), Y - (L.hat ? 44 : 56)); // mái vuốt cao về một bên
        c.quadraticCurveTo(X + 44, Y - 34, X + 36, Y - 14);
        c.lineTo(X + 26, Y - 26);
        c.quadraticCurveTo(X - 6, Y - 24, X - 24, Y - 14);
        c.closePath();
      });
    },
    bong(c, L) {
      mang(c, L, () => {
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
    },
    gai(c, L) {
      mang(c, L, () => {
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
    },
    song(c, L) {
      if (L.hat === 'chop') return MAI.re(c, L); // đội mũ chóp: tóc rẽ, hở trán
      mang(c, L, () => {
        c.moveTo(X - 38, Y + 26);
        c.quadraticCurveTo(X - 50, Y - 44, X, Y - 48);
        c.quadraticCurveTo(X + 48, Y - 44, X + 38, Y + 14);
        c.lineTo(X + 32, Y - 14);
        c.quadraticCurveTo(X + 8, Y - 6, X - 20, Y - 14);
        c.quadraticCurveTo(X - 28, Y + 6, X - 26, Y + 26);
        c.closePath();
      });
    },
    xoan(c, L) {
      for (const [x, y, r, k] of [
        [-30, -24, 14, 1],
        [-16, -40, 16, 1],
        [6, -46, 16, 1],
        [26, -36, 15, 1],
        [36, -18, 11, 0],
        [14, -30, 10, 0],
        [-8, -28, 10, 0]
      ])
        path(c, () => ell(c, X + x, Y + y, r, r), k ? '#8a5230' : L.hair, 4);
    }
  };
  MAI.afro = (c, L) => {
    c.fillStyle = L.hair;
    c.beginPath();
    c.ellipse(X, Y - 36, 38, 17, 0, 0, TAU);
    c.fill();
  };
  MAI.haiDuoi = MAI.ngang;
  MAI.bu = MAI.vuotSau;
  MAI.bom = (c, L) =>
    mang(c, L, () => {
      c.moveTo(X - 38, Y + 34);
      c.quadraticCurveTo(X - 50, Y - 46, X, Y - 50);
      c.quadraticCurveTo(X + 48, Y - 44, X + 41, Y + 26);
      c.quadraticCurveTo(X + 34, Y - 26, X + 10, Y - 30);
      c.quadraticCurveTo(X - 24, Y - 22, X - 24, Y + 28);
      c.closePath();
    });
  MAI.reDai = MAI.re;

  function tocSau(c, L) {
    if (L.bui && !L.hat)
      for (const x of [-24, 24]) {
        path(c, () => ell(c, X + x, Y - 53, 15, 15), L.hair);
        path(c, () => ell(c, X + x * 0.88, Y - 41, 11, 5, x > 0 ? 0.4 : -0.4), L.bui, 3);
      }
    if (SAU[L.toc]) SAU[L.toc](c, L);
  }
  function tocTruoc(c, L) {
    if (MAI[L.toc]) MAI[L.toc](c, L);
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
  }

  Object.assign(G.Ve2, { tocSau, tocTruoc });
})(window);
