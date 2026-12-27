// Vẽ 3D: khối đạn gốc và đạn của trang phục
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    T, PI, glow, SP, BX, cyl, cap, tor, add, grp, slab
  } = G.Ve3;

  // Đạn gốc đầu tiên và đạn của trang phục. Trả về false nếu k không thuộc nhóm này
  function khoiTrangPhuc(k, g) {
    if (k === 'chat' || k === 'noti') {
      const c = k === 'chat',
        b = grp(g);
      b.rotation.y = -PI / 2;
      g.b = b;
      add(b, slab(c ? 0.8 : 0.58, c ? 0.62 : 0.5, 0.24, 0.14), c ? 0x2f8fe8 : 0xffffff);
      add(
        b,
        new T.ConeGeometry(0.1, 0.26, 4),
        c ? 0x2f8fe8 : 0xffffff,
        [0, c ? -0.38 : -0.31, -0.15],
        [PI, 0, 0]
      );
      if (c)
        for (const z of [-0.2, 0, 0.2])
          add(b, SP, glow(0xffffff), [0.13, 0, z], null, [0.04, 0.065, 0.065], false);
      else {
        add(b, slab(0.26, 0.07, 0.05, 0.01), 0x2f8fe8, [0.12, 0.1, 0], null, null, false);
        add(b, slab(0.26, 0.07, 0.05, 0.01), 0x2f8fe8, [0.12, -0.1, 0], null, null, false);
        add(b, BX, 0x2f8fe8, [0.12, 0, 0], [0.85, 0, 0], [0.05, 0.07, 0.28], false);
        add(b, SP, 0xf0323c, [0.1, 0.23, -0.27], null, [0.13, 0.13, 0.13]);
      }
    } else if (k === 'tra') {
      // vệt trà đá: khối nước màu hổ phách kèm vài viên đá
      add(g, SP, glow(0xc9782a, 0.75), [0, 0, 0], null, [0.42, 0.22, 0.24], false);
      for (const [x, y, r] of [[-0.45, 0.04, 0.14], [-0.68, -0.06, 0.09], [-0.86, 0.03, 0.06]])
        add(g, SP, glow(0xe0a050, 0.8), [x, y, 0], null, [r, r, r], false);
      for (const [x, y, z] of [[0.12, 0.1, 0.16], [-0.14, -0.08, 0.18], [0.24, -0.1, 0.1]])
        add(g, BX, 0xdff6ff, [x, y, z], [x * 4, y * 6, 0.5], [0.13, 0.13, 0.13]);
    } else if (k === 'da') {
      // bãi đá lạnh đổ ra sàn
      add(g, new T.CircleGeometry(0.62, 30), glow(0x9fdcff, 0.55), [0, -0.23, 0.1], [-PI / 2, 0, 0], null, false);
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4,
          r = 0.09 + i * 0.043,
          s = 0.14 + (i % 3) * 0.04;
        add(g, BX, i % 2 ? 0xdff6ff : 0xaee2ff, [Math.cos(a) * r, -0.23 + s / 2, 0.1 + Math.sin(a) * r * 0.6], [0, a, 0.25 * (i % 3)], [s, s, s]);
      }
    } else if (k === 'dep') {
      // dép tổ ong: đế vàng, lỗ tổ ong, quai
      add(g, slab(0.74, 0.34, 0.13, 0.16), 0xf0c23c);
      for (let i = 0; i < 8; i++)
        add(g, SP, glow(0x8a6410), [-0.24 + (i % 4) * 0.16, i < 4 ? 0.07 : -0.07, 0.075], null, [0.038, 0.038, 0.012], false);
      add(g, tor(0.17, 0.055, PI), 0xe0ac20, [0.12, 0.02, 0.07], [0, PI / 2, 0]);
    } else if (k === 'cautuyet') {
      add(g, SP, 0xffffff, [0, 0, 0], null, [0.29, 0.29, 0.29]);
      for (const [x, y, r] of [[-0.32, 0.1, 0.11], [-0.47, -0.08, 0.08], [-0.6, 0.04, 0.055]]) add(g, SP, glow(0xcfeeff, 0.85), [x, y, 0], null, [r, r, r], false);
    } else if (k === 'keogay') {
      for (let i = 0; i < 6; i++) add(g, cyl(0.095, 0.095, 0.13), i % 2 ? 0xffffff : 0xd3222e, [0, -0.4 + i * 0.13, 0]);
      for (let i = 0; i < 4; i++) {
        const a = (i + 0.5) * (PI / 4);
        add(g, SP, i % 2 ? 0xffffff : 0xd3222e, [0.18 - Math.cos(a) * 0.18, 0.34 + Math.sin(a) * 0.18, 0], null, [0.11, 0.11, 0.095]);
      }
    } else if (k === 'chuongvang') {
      add(g, cyl(0.13, 0.33, 0.42), 0xffc81e, [0, 0, 0]);
      add(g, SP, 0xffc81e, [0, 0.2, 0], null, [0.135, 0.13, 0.135]);
      add(g, tor(0.33, 0.04), 0xd99a10, [0, -0.21, 0], [PI / 2, 0, 0]);
      add(g, SP, 0x7a5a10, [0, -0.27, 0], null, [0.08, 0.08, 0.08]);
      for (const q of [-1, 1]) add(g, SP, 0xd3222e, [q * 0.11, 0.33, 0], [0, 0, q * 0.5], [0.13, 0.07, 0.07]);
    } else if (k === 'banhgung') {
      // người bánh gừng
      const m = 0xb8743a;
      add(g, SP, m, [0, 0.24, 0], null, [0.2, 0.2, 0.1]);
      add(g, SP, m, [0, -0.05, 0], null, [0.19, 0.22, 0.1]);
      for (const q of [-1, 1]) {
        add(g, cap(0.075, 0.2), m, [q * 0.23, 0.02, 0], [0, 0, q * 1.25]);
        add(g, cap(0.085, 0.2), m, [q * 0.13, -0.3, 0], [0, 0, q * 0.45]);
        add(g, SP, glow(0x3a1c10), [q * 0.07, 0.27, 0.1], null, [0.025, 0.032, 0.012], false);
      }
      add(g, cap(0.014, 0.08), glow(0xffffff), [0, 0.17, 0.1], [0, 0, PI / 2], null, false);
      for (const y of [0.02, -0.1]) add(g, SP, 0xd3222e, [0, y, 0.11], null, [0.035, 0.035, 0.02], false);
    } else if (k === 'bongtuyet') {
      for (let i = 0; i < 3; i++) add(g, cap(0.035, 0.66), glow(0xdff4ff), [0, 0, 0], [0, 0, (i * PI) / 3], null, false);
      for (let i = 0; i < 6; i++) {
        const a = (i * PI) / 3;
        add(g, SP, glow(0xffffff), [Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0], null, [0.065, 0.065, 0.05], false);
      }
      add(g, SP, glow(0x8fdcff, 0.3), [0, 0, 0], null, [0.42, 0.42, 0.2], false);
    } else if (k === 'caythong') {
      for (const [r, y] of [[0.78, -0.45], [0.62, 0.05], [0.43, 0.52]]) add(g, new T.ConeGeometry(r, 0.72, 14), 0x2f8a4c, [0, y, 0]);
      add(g, cyl(0.14, 0.17, 0.34), 0x6a4a2c, [0, -0.96, 0]);
      for (let i = 0; i < 12; i++) {
        const a = i * 2.4,
          y = -0.62 + i * 0.11,
          r = 0.62 - i * 0.042;
        add(g, SP, glow([0xff3b4e, 0xffd23c, 0x4fd0ff][i % 3]), [Math.cos(a) * r, y, Math.sin(a) * r], null, [0.075, 0.075, 0.075], false);
      }
      add(g, SP, glow(0xffd23c), [0, 0.98, 0], null, [0.14, 0.14, 0.14], false);
    } else if (k === 'tranchau') {
      add(g, SP, 0x3a1c14, [0, 0, 0], null, [0.3, 0.3, 0.3]);
      add(g, SP, glow(0xffffff, 0.85), [-0.09, 0.11, 0.26], null, [0.07, 0.05, 0.03], false);
      for (const [x, y, r] of [[-0.42, 0.14, 0.13], [-0.45, -0.16, 0.1], [-0.68, 0.02, 0.08]]) add(g, SP, 0x3a1c14, [x, y, 0], null, [r, r, r]);
      add(g, SP, glow(0xd8a070, 0.3), [0, 0, 0], null, [0.45, 0.45, 0.25], false);
    } else if (k === 'lytra') {
      g.ly = grp(g);
      add(g.ly, cyl(0.34, 0.25, 0.68), 0xd8a070, [0, 0, 0]);
      add(g.ly, cyl(0.37, 0.37, 0.07), 0xf7f3fa, [0, 0.37, 0]);
      add(g.ly, cyl(0.04, 0.04, 0.5), 0xd3222e, [0.1, 0.58, 0], [0, 0, -0.28]);
      add(g.ly, cyl(0.305, 0.285, 0.2), 0xf7f3fa, [0, 0.02, 0], null, null, false);
      for (let i = 0; i < 9; i++) add(g.ly, SP, 0x3a1c14, [Math.cos(i * 0.7) * 0.25, -0.25 + (i % 2) * 0.07, Math.sin(i * 0.7) * 0.25], null, [0.06, 0.06, 0.06]);
    } else if (k === 'tatnoel') {
      add(g, cap(0.16, 0.36), 0xd3222e, [-0.06, 0.08, 0]);
      add(g, cap(0.15, 0.2), 0xd3222e, [0.08, -0.24, 0], [0, 0, PI / 2]);
      add(g, cyl(0.2, 0.2, 0.13), 0xffffff, [-0.06, 0.42, 0]);
      add(g, SP, 0x2f8a4c, [0.24, -0.24, 0], null, [0.09, 0.15, 0.16]);
    } else if (k === 'nguoituyet') {
      add(g, SP, 0xffffff, [0, -0.17, 0], null, [0.3, 0.28, 0.3]);
      add(g, SP, 0xffffff, [0, 0.21, 0], null, [0.21, 0.2, 0.21]);
      add(g, new T.ConeGeometry(0.045, 0.2, 8), 0xff8a24, [0.25, 0.2, 0], [0, 0, -PI / 2]);
      add(g, cyl(0.12, 0.15, 0.16), 0x2f6fd8, [0, 0.45, 0]);
      for (const z of [-0.08, 0.08]) add(g, SP, glow(0x1b1020), [0.18, 0.28, z], null, [0.03, 0.035, 0.03], false);
    } else if (k === 'quachau') {
      add(g, SP, 0xe0362e, [0, -0.04, 0], null, [0.3, 0.3, 0.3]);
      add(g, tor(0.3, 0.028), 0xffd23c, [0, -0.04, 0], [PI / 2, 0, 0]);
      add(g, cyl(0.09, 0.09, 0.11), 0xffd23c, [0, 0.3, 0]);
      add(g, SP, glow(0xffffff, 0.9), [-0.11, 0.08, 0.26], null, [0.06, 0.08, 0.03], false);
    } else if (k === 'denbong') {
      add(g, SP, glow(0x5dff8a), [0.08, 0, 0], null, [0.29, 0.2, 0.2], false);
      add(g, SP, glow(0x5dff8a, 0.3), [0.08, 0, 0], null, [0.48, 0.36, 0.36], false);
      add(g, cyl(0.11, 0.11, 0.18), 0x44505e, [-0.24, 0, 0], [0, 0, PI / 2]);
    } else if (k === 'cauthuy') {
      add(g, SP, glow(0xbfeaff, 0.45), [0, 0.07, 0], null, [0.32, 0.32, 0.32], false);
      add(g, new T.ConeGeometry(0.13, 0.3, 8), 0x2f8a4c, [0, 0.04, 0]);
      add(g, cyl(0.24, 0.29, 0.14), 0x8a5a34, [0, -0.28, 0]);
    } else if (k === 'saobac') {
      const s = new T.SphereGeometry(1, 4, 2);
      add(g, s, 0xdfe8f5, [0, 0, 0], null, [0.13, 0.58, 0.13]);
      add(g, s, 0xdfe8f5, [0, 0, 0], [0, 0, PI / 2], [0.13, 0.42, 0.13]);
      add(g, SP, glow(0xa8c8ff, 0.35), [0, 0, 0], null, [0.34, 0.34, 0.2], false);
    } else if (k === 'khucgo') {
      add(g, cyl(0.6, 0.6, 1.7), 0x6a3f22, [0, 0, 0], [0, 0, PI / 2]);
      for (const x of [-0.86, 0.86]) add(g, cyl(0.48, 0.48, 0.04), 0xe8c890, [x, 0, 0], [0, 0, PI / 2]);
      for (const x of [-0.4, 0.1, 0.55]) add(g, SP, 0xffffff, [x, 0.54, 0], null, [0.32, 0.14, 0.42]);
      for (const x of [0.02, 0.2]) add(g, SP, 0xd3222e, [x, 0.68, 0.2], null, [0.1, 0.1, 0.1]);
    } else if (k === 'keomut') {
      add(g, cyl(0.035, 0.035, 0.5), 0xffffff, [0, -0.34, 0]);
      add(g, SP, 0x20d5c0, [0, 0.06, 0], null, [0.3, 0.3, 0.1]);
      for (const [r, c] of [[0.22, 0xffffff], [0.13, 0xd3222e]]) add(g, tor(r, 0.03), c, [0, 0.06, 0.09]);
    } else if (k === 'vonghoa') {
      add(g, tor(0.31, 0.1), 0x2f8a4c);
      for (let i = 0; i < 7; i++) add(g, SP, i % 2 ? 0xd3222e : 0xffd23c, [Math.cos(i * 0.9) * 0.31, Math.sin(i * 0.9) * 0.31, 0.1], null, [0.065, 0.065, 0.065]);
      for (const q of [-1, 1]) add(g, SP, 0xd3222e, [q * 0.13, -0.34, 0.11], [0, 0, q * 0.5], [0.14, 0.08, 0.06]);
    } else if (k === 'hopbatngo') {
      add(g, BX, 0x8a4fd0, [0, -0.12, 0], null, [0.5, 0.4, 0.5]);
      for (let i = 0; i < 3; i++) add(g, tor(0.11, 0.028), 0xc9d2de, [0, 0.12 + i * 0.08, 0], [PI / 2, 0, 0]);
      add(g, SP, 0xffd9c0, [0, 0.47, 0], null, [0.17, 0.17, 0.17]);
      add(g, new T.ConeGeometry(0.16, 0.26, 10), 0x9be04a, [0, 0.68, 0]);
      add(g, SP, 0xd3222e, [0.17, 0.46, 0], null, [0.05, 0.05, 0.05]);
    } else if (k === 'cacao') {
      add(g, cyl(0.3, 0.26, 0.48), 0xd3222e, [0, 0, 0]);
      add(g, tor(0.14, 0.045), 0xd3222e, [0.33, 0, 0]);
      add(g, cyl(0.27, 0.27, 0.04), 0x6a3a22, [0, 0.24, 0]);
      for (const [x, z] of [[-0.09, 0.05], [0.08, -0.04]]) add(g, BX, 0xffffff, [x, 0.3, z], [0.3, x * 9, 0.2], [0.11, 0.11, 0.11]);
    } else if (k === 'ungtuyet') {
      add(g, cyl(0.15, 0.17, 0.4), 0x7a4a2c, [-0.08, 0.06, 0]);
      add(g, cap(0.15, 0.22), 0x7a4a2c, [0.06, -0.18, 0], [0, 0, PI / 2]);
      add(g, tor(0.16, 0.06), 0xffffff, [-0.08, 0.27, 0], [PI / 2, 0, 0]);
    } else if (k === 'muffin') {
      add(g, cyl(0.29, 0.21, 0.3), 0xc98a4a, [0, -0.14, 0]);
      for (const [y, r] of [[0.07, 0.31], [0.23, 0.22], [0.36, 0.12]]) add(g, SP, 0xff8fb4, [0, y, 0], null, [r, r * 0.6, r]);
      add(g, SP, 0xd3222e, [0, 0.47, 0], null, [0.08, 0.08, 0.08]);
    } else if (k === 'thiep') {
      add(g, slab(0.66, 0.44, 0.07, 0.03), 0xf4ead8);
      for (const q of [-1, 1]) add(g, BX, 0xc0262e, [q * 0.15, 0.08, 0.045], [0, 0, -q * 0.5], [0.36, 0.035, 0.012]);
      add(g, SP, 0xc0262e, [0, 0, 0.055], null, [0.09, 0.09, 0.025]);
    } else return false;
    return true;
  }

  Object.assign(G.Ve3, {
    khoiTrangPhuc
  });
})(window);
