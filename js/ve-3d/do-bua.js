// Vẽ 3D: đồ bựa quay từ gacha (đồ đội đầu và vật bay quanh). Danh sách ở js/du-lieu/do-bua.js
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { tt, T, PI, mat, glow, SP, BX, cyl, cap, tor, add, grp, tex, bakeNode } = G.Ve3;

  // Gốc của mỗi món là đỉnh đầu, mặt trước hướng +X
  const DOI = {
    dep: g => {
      // dép dựng đứng, mặt dép quay ra trước
      const q = grp(g, 0, 0.42, 0);
      q.rotation.set(0.25, 0, 0.12);
      add(q, SP, 0xf2b632, [0, 0.16, 0], null, [0.07, 0.3, 0.23]);
      add(q, SP, 0xf2b632, [0, -0.2, 0], null, [0.07, 0.27, 0.19]);
      for (const k of [-1, 1]) add(q, cap(0.032, 0.32), 0x2f7fd8, [0.1, 0.1, k * 0.085], [k * 0.5, 0, 0]);
      for (let i = 0; i < 9; i++)
        add(q, SP, 0x8a5a10, [0.062, -0.13 - Math.floor(i / 3) * 0.09, ((i % 3) - 1) * 0.08], null, [0.015, 0.025, 0.025], false);
    },
    coc: g => {
      add(g, BX, 0xff6a1c, [0, 0.02, 0], null, [0.6, 0.07, 0.6]);
      add(g, cyl(0.05, 0.24, 0.75), 0xff6a1c, [0, 0.42, 0]);
      add(g, cyl(0.14, 0.19, 0.15), 0xffffff, [0, 0.36, 0], null, [1.04, 1, 1.04], false);
      add(g, cyl(0.075, 0.115, 0.13), 0xffffff, [0, 0.61, 0], null, [1.05, 1, 1.05], false);
    },
    thung: g => {
      const q = grp(g, 0, 0.24, 0);
      q.rotation.y = 0.3;
      add(q, BX, 0xc99358, [0, 0, 0], null, [0.62, 0.48, 0.62]);
      add(q, BX, 0xf0dcae, [0, 0, 0], null, [0.13, 0.49, 0.63], false);
      for (const k of [-1, 1]) add(q, BX, 0xb8824a, [k * 0.38, 0.27, 0], [0, 0, k * -0.5], [0.3, 0.03, 0.6]);
      add(q, BX, 0xffffff, [0.315, 0.05, 0.15], null, [0.01, 0.17, 0.2], false);
    },
    nonla: g => {
      add(g, new T.ConeGeometry(0.66, 0.46, 28), 0xf0dfa8, [0, 0.12, 0]);
      for (const [r, y] of [
        [0.5, 0.01],
        [0.32, 0.135],
        [0.16, 0.245]
      ])
        add(g, tor(r, 0.012), 0xc9a95c, [0, y, 0], [PI / 2, 0, 0], null, false);
    },
    mi: g => {
      add(g, cyl(0.4, 0.22, 0.32), 0xffffff, [0, 0.16, 0]);
      add(g, tor(0.365, 0.035), 0xd3222e, [0, 0.27, 0], [PI / 2, 0, 0], null, false);
      for (let i = 0; i < 9; i++)
        add(g, tor(0.12, 0.03), 0xffd35c, [Math.cos(i * 2.4) * 0.17, 0.33 + (i % 3) * 0.03, Math.sin(i * 2.4) * 0.17], [PI / 2 + (i % 3) * 0.3, 0, i], null, false);
      add(g, SP, 0xffffff, [0.12, 0.4, 0.1], null, [0.14, 0.05, 0.12]);
      add(g, SP, 0xff9a1c, [0.12, 0.44, 0.1], null, [0.06, 0.035, 0.06], false);
      for (const z of [-0.05, 0.05]) add(g, cyl(0.014, 0.018, 0.75), 0xa0522d, [-0.15, 0.6, z], [0, 0, 0.45]);
    },
    banhmi: g => {
      const q = grp(g, 0, 0.14, 0);
      q.rotation.y = 0.5;
      add(q, SP, 0xd98f3c, [0, 0, 0], null, [0.18, 0.15, 0.62]);
      for (let i = -2; i < 3; i++) add(q, BX, 0xf7dfa6, [0, 0.14 - Math.abs(i) * 0.013, i * 0.19], [0, 0.6, 0], [0.2, 0.02, 0.05], false);
    },
    quan: g => {
      add(g, cyl(0.36, 0.45, 0.3), 0x2fa7d8, [0, -0.03, 0]);
      add(g, tor(0.44, 0.035), 0xffffff, [0, -0.17, 0], [PI / 2, 0, 0], null, false);
      for (const k of [-1, 1]) add(g, cyl(0.2, 0.18, 0.36), 0x2fa7d8, [0, 0.24, k * 0.2], [k * 0.3, 0, 0]);
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7;
        add(g, SP, i % 2 ? 0xffd84a : 0xff5f8f, [Math.cos(a) * 0.41, -0.02, Math.sin(a) * 0.41], null, [0.05, 0.06, 0.05], false);
      }
    },
    ga: g => {
      add(g, tor(0.32, 0.09), 0xb98a48, [0, 0, 0], [PI / 2, 0, 0]);
      add(g, SP, 0xfdf6ea, [0, 0.24, 0], null, [0.33, 0.25, 0.26]);
      add(g, SP, 0xfdf6ea, [0.25, 0.48, 0], null, [0.14, 0.18, 0.13]);
      for (const x of [0.17, 0.25, 0.33]) add(g, SP, 0xe2252f, [x, 0.67, 0], null, [0.05, 0.075, 0.03]);
      add(g, new T.ConeGeometry(0.05, 0.15, 6), 0xffa01c, [0.43, 0.5, 0], [0, 0, -PI / 2]);
      add(g, SP, 0xe2252f, [0.39, 0.39, 0], null, [0.03, 0.06, 0.03], false);
      for (const z of [-1, 1]) {
        add(g, SP, glow(0x1b1020), [0.34, 0.54, z * 0.09], null, [0.03, 0.035, 0.025], false);
        add(g, SP, 0xf0dfc4, [-0.04, 0.26, z * 0.24], [0, 0, 0.3], [0.19, 0.12, 0.05]);
      }
      for (const r of [0.4, 0.8, 1.2]) add(g, SP, 0xfdf6ea, [-0.34, 0.38, 0], [0, 0, r], [0.06, 0.2, 0.05]);
    },
    noi: g => {
      add(g, cyl(0.4, 0.36, 0.42, 28), 0xf4f1ee, [0, 0.21, 0]);
      add(g, tor(0.4, 0.035), 0x9a9aa6, [0, 0.42, 0], [PI / 2, 0, 0]);
      add(g, SP, 0xe2475f, [0, 0.42, 0], null, [0.38, 0.14, 0.38]);
      add(g, cyl(0.06, 0.06, 0.09), 0x2b2830, [0, 0.58, 0]);
      add(g, BX, 0x2b2830, [0.375, 0.17, 0], null, [0.05, 0.17, 0.22]);
      add(g, SP, glow(0xff8a1c), [0.41, 0.2, 0.05], null, [0.02, 0.03, 0.03], false);
      add(g, SP, glow(0x6a6472), [0.41, 0.2, -0.05], null, [0.02, 0.03, 0.03], false);
    },
    quat: g => {
      add(g, SP, 0xffd84a, [0, 0, 0], null, [0.14, 0.08, 0.14]);
      add(g, cyl(0.025, 0.025, 0.36), 0xffd84a, [0, 0.2, 0]);
      const q = grp(g, 0, 0.4, 0);
      for (const k of [-1, 1]) add(q, SP, 0xffd84a, [k * 0.3, 0, 0], [k * 0.3, 0, 0], [0.32, 0.025, 0.09]);
      add(q, SP, 0xe2475f, [0, 0.02, 0], null, [0.05, 0.05, 0.05]);
      g.quay = q;
    },
    phan: g => {
      for (const [y, r] of [
        [0.07, 0.3],
        [0.24, 0.22],
        [0.39, 0.14]
      ])
        add(g, SP, 0x8a5230, [0, y, 0], null, [r, 0.13, r]);
      add(g, new T.ConeGeometry(0.09, 0.22, 12), 0x8a5230, [0.02, 0.55, 0], [0, 0, -0.3]);
      for (const z of [-0.1, 0.1]) {
        add(g, SP, 0xffffff, [0.2, 0.25, z], null, [0.06, 0.08, 0.07], false);
        add(g, SP, glow(0x1b1020), [0.255, 0.25, z], null, [0.02, 0.035, 0.035], false);
      }
      add(g, tor(0.08, 0.018, PI), glow(0xffffff), [0.29, 0.13, 0], [PI, PI / 2, 0], null, false);
    },
    boncau: g => {
      add(g, cyl(0.22, 0.27, 0.22), 0xffffff, [0, 0.1, 0]);
      add(g, cyl(0.36, 0.22, 0.24, 24), 0xffffff, [0.05, 0.31, 0]);
      add(g, tor(0.29, 0.06), 0xf0eef4, [0.05, 0.45, 0], [PI / 2, 0, 0]);
      add(g, cyl(0.25, 0.25, 0.02), 0x5ac8f0, [0.05, 0.44, 0], null, null, false);
      add(g, BX, 0xffffff, [-0.36, 0.62, 0], null, [0.2, 0.5, 0.56]);
      add(g, BX, 0xf0eef4, [-0.36, 0.9, 0], null, [0.25, 0.07, 0.62]);
      add(g, SP, 0xffc02e, [-0.36, 0.95, 0], null, [0.06, 0.03, 0.06]);
    }
  };
  // Đội món đồ lên đầu f (một người do build() tạo ra)
  function doiMu(f, id) {
    if (f.mu === id) return;
    f.mu = id;
    if (f.muG) f.head.remove(f.muG);
    f.muG = null;
    if (!DOI[id]) return;
    const g = (f.muG = grp(f.head, 0, f.cao, 0));
    DOI[id](g);
    bakeNode(g, 0);
  }
  const anh = {},
    anhCua = icon =>
      anh[icon] ||
      (anh[icon] = tex(128, 128, c => {
        c.font = '96px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(icon, 64, 70);
      }));
  // Ba vật bay vòng quanh người ở (X, Y); icon rỗng thì ẩn
  function bayQuanh(v, icon, X, Y) {
    if (!v.bay) {
      if (!icon) return;
      v.bay = [0, 1, 2].map(() => {
        const m = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false }));
        v.extra.add(m);
        return m;
      });
    }
    v.bay.forEach((m, i) => {
      m.visible = !!icon;
      if (!icon) return;
      if (m.icon !== icon) {
        m.icon = icon;
        m.material.map = anhCua(icon);
        m.material.needsUpdate = true;
      }
      const a = tt.now * 0.045 + (i * PI * 2) / 3;
      m.position.set(X + Math.cos(a) * 0.95, Y + 1.75 + Math.sin(tt.now * 0.08 + i * 2) * 0.4, Math.sin(a) * 0.8);
      m.scale.setScalar(0.42);
    });
  }

  Object.assign(G.Ve3, { DOI, anhCua, doiMu, bayQuanh });
})(window);
