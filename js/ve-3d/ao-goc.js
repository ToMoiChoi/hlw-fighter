// Vẽ 3D: áo gốc riêng của từng võ sĩ (ao trong `hinh`). Trang phục có fit thì dựng theo thông số ở than.js
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, ramp, mat, SP, BX, cap, tor, add, tex, slab } = G.Ve3;

  // b nhóm thân; trunk(màu, độ rộng) dựng thân áo trơn; skirt(chất liệu) dựng váy
  const AO_GOC = {
    zola(b, L, trunk, skirt) {
      trunk('#2f8fe8');
      add(b, slab(1.12, 1.45, 0.3, 0.34), '#1e78d2', [-0.2, 0.24, 0]);
      add(b, slab(1.12, 1.45, 0.32, 0.34), '#f7f9ff', [0.12, 0.28, 0]);
      const t = tex(256, 128, c => {
        c.fillStyle = '#2f8fe8';
        c.font = '900 100px "Arial Black",Arial';
        c.textAlign = 'center';
        c.fillText('Zola', 128, 98);
      });
      add(
        b,
        new T.PlaneGeometry(0.95, 0.48),
        new T.MeshBasicMaterial({ map: t, transparent: true }),
        [0.29, 0.16, 0],
        [0, PI / 2, 0],
        null,
        false
      );
    },
    choang(b, L, trunk, skirt) {
      trunk(L.top);
      add(
        b,
        new T.CylinderGeometry(0.3, 0.62, 1.35, 24, 1, true, PI * 0.95, PI * 1.1),
        mat('#1b1826', { side: T.DoubleSide }),
        [-0.04, 0.14, 0]
      );
      add(b, tor(0.2, 0.06), '#1b1826', [0, 0.84, 0], [PI / 2, 0, 0]);
      add(b, SP, '#f0eef4', [0.17, 0.66, 0], null, [0.07, 0.18, 0.1]);
    },
    caVat(b, L, trunk, skirt) {
      trunk(L.top);
      skirt(mat(L.skirt, { side: T.DoubleSide }));
      for (const k of [-1, 1])
        add(b, BX, '#d3e4f8', [0.17, 0.82, k * 0.08], [k * 0.7, 0, 0.5], [0.05, 0.06, 0.17]);
      add(b, BX, '#33435c', [0.235, 0.52, 0], [0, 0, -0.1], [0.04, 0.48, 0.1]);
      add(b, BX, '#33435c', [0.2, 0.79, 0], null, [0.06, 0.08, 0.08]);
    },
    blouse(b, L, trunk, skirt) {
      trunk('#e8e3da');
      add(
        b,
        new T.CylinderGeometry(0.31, 0.42, 1.3, 26, 1, true, PI * 0.64, PI * 1.72),
        mat(L.top, { side: T.DoubleSide }),
        [-0.01, 0.19, 0]
      );
      add(b, SP, L.top, [-0.02, 0.8, 0], null, [0.2, 0.12, 0.33]);
      add(b, BX, '#fff', [0.27, 0.52, 0.2], [0, -0.5, 0], [0.03, 0.16, 0.14]);
      add(b, BX, '#e04848', [0.29, 0.62, 0.2], [0, -0.5, 0], [0.02, 0.12, 0.03], false);
    },
    trang(b, L, trunk, skirt) {
      trunk(L.top, 1.08);
      add(b, tor(0.13, 0.03), '#8f1420', [0, 0.88, 0], [PI / 2, 0, 0], null, false);
      const t = tex(128, 128, c => {
        c.fillStyle = '#fff0c8'; // trăng khuyết trên ngực
        c.beginPath();
        c.arc(60, 64, 50, 0.9, PI * 2 - 0.9);
        c.arc(88, 64, 39, PI * 2 - 1.55, 1.55, true);
        c.fill();
      });
      add(
        b,
        new T.PlaneGeometry(0.28, 0.28),
        new T.MeshBasicMaterial({ map: t, transparent: true }),
        [0.25, 0.5, 0],
        [0, PI / 2, 0],
        null,
        false
      );
    },
    khoac(b, L, trunk, skirt) {
      trunk('#1c1a20');
      add(
        b,
        new T.CylinderGeometry(0.33, 0.3, 0.86, 26, 1, true, PI * 0.67, PI * 1.66),
        mat(L.top, { side: T.DoubleSide }),
        [0, 0.4, 0]
      );
      add(b, tor(0.17, 0.016), '#e8c25a', [0.05, 0.83, 0], [PI / 2, 0.35, 0], null, false);
    },
    long(b, L, trunk, skirt) {
      trunk(L.top);
      skirt(mat(L.skirt, { side: T.DoubleSide }));
      for (const [y, r] of [
        [0.8, 0.22],
        [0.36, 0.235]
      ])
        for (let i = 0; i < 16; i++) {
          const a = (i * PI) / 8;
          add(
            b,
            SP,
            '#dcc3a4',
            [Math.cos(a) * r, y, Math.sin(a) * r * 1.15],
            null,
            [0.055, 0.055, 0.055],
            false
          );
        }
    },
    no(b, L, trunk, skirt) {
      trunk(L.top);
      const t = tex(
        128,
        128,
        c => {
          c.fillStyle = '#b8242f';
          c.fillRect(0, 0, 128, 128);
          c.fillStyle = 'rgba(30,8,20,.6)';
          c.fillRect(0, 30, 128, 26);
          c.fillRect(30, 0, 26, 128);
          c.fillStyle = '#f0c65a';
          c.fillRect(0, 90, 128, 5);
          c.fillRect(90, 0, 5, 128);
        },
        7,
        1
      );
      skirt(new T.MeshToonMaterial({ map: t, gradientMap: ramp, side: T.DoubleSide }));
      for (const k of [-1, 1]) {
        add(b, SP, '#fff', [0.24, 0.76, k * 0.13], [k * 0.3, 0, 0], [0.05, 0.09, 0.15]);
        add(b, cap(0.05, 0.28), '#fff', [0.27, 0.54, k * 0.08], [k * -0.25, 0, 0], [0.6, 1, 1]);
      }
      add(b, SP, '#fff', [0.27, 0.76, 0], null, [0.06, 0.06, 0.06]);
      for (const y of [0.36, 0.24, 0.12])
        add(b, SP, '#cfd4ea', [0.19, y, 0], null, [0.02, 0.025, 0.025], false);
    }
  };

  Object.assign(G.Ve3, { AO_GOC });
})(window);
