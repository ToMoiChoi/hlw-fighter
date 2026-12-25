// Vẽ 3D: thân áo
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, ramp, mat, glow, SP, BX, cyl, cap, tor, add, grp, tex, slab, fabric } = G.Ve3;

  // bánh răng nằm trong mặt phẳng XY, bán kính r
  function banhRang(g, r, c) {
    add(g, tor(r * 0.66, r * 0.15), c, [0, 0, 0], null, [1, 1, 0.8]);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      add(
        g,
        BX,
        c,
        [Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88, 0],
        [0, 0, a],
        [r * 0.26, r * 0.28, r * 0.24]
      );
    }
  }

  // Đôi cánh dơi xoè sau lưng: màng khoét răng cưa và ba xương phát sáng
  function canhDoi(b, [mang, xuong]) {
    const s = new T.Shape();
    s.moveTo(0, 0.1);
    s.quadraticCurveTo(0.3, 0.75, 1.05, 0.95);
    s.quadraticCurveTo(1.3, 0.45, 1.3, -0.15);
    s.quadraticCurveTo(1.08, 0.12, 0.9, -0.35);
    s.quadraticCurveTo(0.7, 0.0, 0.5, -0.4);
    s.quadraticCurveTo(0.35, -0.1, 0, -0.25);
    const g = new T.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: false, curveSegments: 8 });
    for (const k of [-1, 1]) {
      const w = grp(b, -0.24, 0.58, k * 0.1);
      w.rotation.y = k > 0 ? -PI / 2 - 0.5 : PI / 2 + 0.5;
      add(w, g, mat(mang, { side: T.DoubleSide }));
      for (const [x, y] of [
        [1.05, 0.95],
        [1.3, -0.15],
        [0.9, -0.35]
      ]) {
        const l = Math.hypot(x, y - 0.1);
        add(
          w,
          cap(0.022, l),
          glow(xuong),
          [x / 2, (y + 0.1) / 2, 0.015],
          [0, 0, Math.atan2(y - 0.1, x) - PI / 2],
          null,
          false
        );
      }
    }
  }

  function bodyOf(b, id, L) {
    const prof = pts =>
        new T.LatheGeometry(
          pts.map(p => new T.Vector2(p[0], p[1])),
          26
        ),
      trunk = (c, k = 1) =>
        add(
          b,
          prof([
            [0, -0.08],
            [0.22 * k, -0.06],
            [0.235 * k, 0.1],
            [0.225 * k, 0.35],
            [0.28 * k, 0.62],
            [0.285 * k, 0.76],
            [0.2 * k, 0.87],
            [0.09, 0.92],
            [0, 0.92]
          ]),
          c,
          [0, 0, 0],
          null,
          [0.78, 1, 1.12]
        );
    const skirt = m =>
      add(b, new T.CylinderGeometry(0.23, 0.42, 0.48, 28, 1, true), m, [0, -0.13, 0], null, [0.9, 1, 1.05]);
    if (L.fit) {
      trunk(L.pt ? fabric(L.pt, 4, 2) : L.top);
      const n = L.nkc || L.top;
      if (L.rang) {
        const g = grp(b, -0.2, 0.52, 0);
        banhRang(g, 0.58, L.rang);
      }
      if (L.choang) {
        add(
          b,
          new T.CylinderGeometry(0.3, 0.6, 1.3, 24, 1, true, PI * 0.95, PI * 1.1),
          mat(L.choang, { side: T.DoubleSide }),
          [-0.05, 0.16, 0]
        );
        add(b, tor(0.22, 0.065), L.coChoang || '#ffffff', [-0.02, 0.82, 0], [PI / 2, 0, 0]);
      }
      if (L.canh) canhDoi(b, L.canh);
      if (L.vit) {
        // thân vịt tròn, bụng nhạt, đuôi vểnh
        add(b, SP, L.vit[0], [-0.02, 0.3, 0], null, [0.36, 0.47, 0.4]);
        add(b, SP, L.vit[2], [0.09, 0.28, 0], null, [0.29, 0.37, 0.3], false);
        for (const [y, r] of [
          [0.1, 0.9],
          [0.2, 0.5]
        ])
          add(b, new T.ConeGeometry(0.13, 0.42, 10), L.vit[0], [-0.42, y + 0.05, 0], [0, 0, r], [1, 1, 1.3]);
      }
      if (L.nk === 'hood') {
        add(b, tor(0.2, 0.075), n, [-0.05, 0.84, 0], [PI / 2, -0.3, 0]);
        add(b, SP, n, [-0.2, 0.74, 0], null, [0.13, 0.17, 0.23]);
        add(b, SP, n, [0.13, 0.18, 0], null, [0.09, 0.12, 0.19]);
        for (const z of [-0.07, 0.07]) add(b, cap(0.013, 0.17), '#fff', [0.215, 0.64, z], null, null, false);
      } else if (L.nk === 'turtle') add(b, cyl(0.135, 0.15, 0.15), n, [0.01, 0.92, 0]);
      else if (L.nk === 'collar')
        for (const k of [-1, 1]) add(b, BX, n, [0.15, 0.82, k * 0.09], [k * 0.7, 0, 0.5], [0.05, 0.06, 0.18]);
      else add(b, tor(0.135, 0.032), n, [0, 0.87, 0], [PI / 2, 0, 0], null, false);
      if (L.pr) {
        const t = tex(128, 128, c => {
          c.translate(64, 64);
          c.fillStyle = L.pr;
          c.beginPath();
          for (let i = 0; i < 10; i++) {
            const a = (i * PI) / 5 - PI / 2,
              r = i % 2 ? 26 : 60;
            c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          c.fill();
        });
        add(
          b,
          new T.PlaneGeometry(0.26, 0.26),
          new T.MeshBasicMaterial({ map: t, transparent: true }),
          [0.232, 0.5, 0],
          [0, PI / 2, 0],
          null,
          false
        );
      }
      if (L.chu) {
        const t = tex(256, 160, c => {
          c.fillStyle = L.chu[2];
          c.font = '900 66px "Arial Black",Arial';
          c.textAlign = 'center';
          c.fillText(L.chu[0], 128, 70, 240);
          c.fillText(L.chu[1], 128, 142, 240);
        });
        add(
          b,
          new T.PlaneGeometry(0.42, 0.26),
          new T.MeshBasicMaterial({ map: t, transparent: true }),
          [0.24, L.nk === 'hood' ? 0.43 : 0.5, 0], // áo hoodie: hạ chữ xuống giữa dây mũ và túi
          [0, PI / 2, 0],
          null,
          false
        );
      }
      if (L.btn)
        for (const y of [0.62, 0.42, 0.22, 0.04])
          add(b, SP, '#fff', [0.2 + (y > 0.5 ? 0.01 : -0.01), y, 0], null, [0.02, 0.024, 0.024], false);
      if (L.santa) {
        add(b, tor(0.235, 0.06), '#fff', [0, -0.05, 0], [PI / 2, 0, 0], [0.85, 1.12, 1]);
        add(b, tor(0.225, 0.04), 0x2a2028, [0, 0.2, 0], [PI / 2, 0, 0], [0.82, 1.12, 1]);
        add(b, BX, 0xffd05c, [0.215, 0.2, 0], null, [0.05, 0.11, 0.12]);
        add(b, cap(0.045, 0.42), '#fff', [0.19, 0.52, 0], [0, 0, -0.06], [0.7, 1, 1]);
      }
    } else if (id === 'daxay') {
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
    } else if (id === 'vit') {
      trunk(L.top);
      add(
        b,
        new T.CylinderGeometry(0.3, 0.62, 1.35, 24, 1, true, PI * 0.95, PI * 1.1),
        mat('#1b1826', { side: T.DoubleSide }),
        [-0.04, 0.14, 0]
      );
      add(b, tor(0.2, 0.06), '#1b1826', [0, 0.84, 0], [PI / 2, 0, 0]);
      add(b, SP, '#f0eef4', [0.17, 0.66, 0], null, [0.07, 0.18, 0.1]);
    } else if (id === 'nhatminh') {
      trunk(L.top);
      skirt(mat(L.skirt, { side: T.DoubleSide }));
      for (const k of [-1, 1])
        add(b, BX, '#d3e4f8', [0.17, 0.82, k * 0.08], [k * 0.7, 0, 0.5], [0.05, 0.06, 0.17]);
      add(b, BX, '#33435c', [0.235, 0.52, 0], [0, 0, -0.1], [0.04, 0.48, 0.1]);
      add(b, BX, '#33435c', [0.2, 0.79, 0], null, [0.06, 0.08, 0.08]);
    } else if (id === 'namtuan') {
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
    } else if (id === 'moon') {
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
    } else if (id === 'tiendao') {
      trunk('#1c1a20');
      add(
        b,
        new T.CylinderGeometry(0.33, 0.3, 0.86, 26, 1, true, PI * 0.67, PI * 1.66),
        mat(L.top, { side: T.DoubleSide }),
        [0, 0.4, 0]
      );
      add(b, tor(0.17, 0.016), '#e8c25a', [0.05, 0.83, 0], [PI / 2, 0.35, 0], null, false);
    } else if (id === 'linhdau') {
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
    } else {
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
  }

  Object.assign(G.Ve3, { bodyOf, banhRang });
})(window);
