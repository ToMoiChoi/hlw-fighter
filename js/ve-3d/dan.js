// Vẽ 3D: đạn
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, PI, wx, ramp, glow, SP, BX, cyl, cap, tor, add, grp, slab, giftBox, pillowOf, scene, burst, tex,
    loaiDan, banhRang, MK
  } = G.Ve3;

  // ---------- đạn (dùng lại theo loại vì rollback tạo lại đối tượng) ----------
  const shots = {},
    fx = grp(scene);
  // tia sét gấp khúc dài d theo trục X, tâm ở giữa
  function tiaSet(cha, d, r) {
    const t = grp(cha),
      n = 6,
      P = i => [(i / n - 0.5) * d, i % n ? Math.sin(i * 4.1) * d * 0.11 : 0];
    for (let i = 0; i < n; i++) {
      const [x0, y0] = P(i),
        [x1, y1] = P(i + 1),
        dai = Math.hypot(x1 - x0, y1 - y0),
        a = Math.atan2(y1 - y0, x1 - x0) - PI / 2;
      add(t, cap(r, dai), glow(0xffc02e), [(x0 + x1) / 2, (y0 + y1) / 2, 0], [0, 0, a]);
      add(
        t,
        cap(r * 0.5, dai),
        glow(0xffffff),
        [(x0 + x1) / 2, (y0 + y1) / 2, r * 0.7],
        [0, 0, a],
        null,
        false
      );
    }
    return t;
  }
  // tia sét nhấp nháy: bật tắt và lật dáng theo tuổi viên đạn
  const nhay = (g, age) =>
    g.set.forEach((t, j) => {
      const u = Math.floor(age / 3) + j;
      t.visible = g.set.length > 2 ? u % 3 !== 0 : u % 2 === 0;
      t.scale.y = u % 4 < 2 ? 1 : -1;
    });
  // đuôi lửa ba lớp chĩa về -X, r = bán kính quả bóng
  function duoiLua(cha, r) {
    const g = grp(cha);
    for (const [d, c, o] of [
      [3.6, 0xff4a1e, 0.4],
      [2.7, 0xff9a2e, 0.55],
      [1.9, 0xffe04a, 0.7]
    ])
      add(g, SP, glow(c, o), [-d * r * 0.55, 0, 0], null, [d * r * 0.8, r * (0.6 + d * 0.2), r], false);
    return g;
  }
  function mkShot(k) {
    const g = grp(scene);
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
    } else if (k === 'hopchay') {
      add(g, BX, 0x3a2a22, [0, 0, 0], null, [0.52, 0.42, 0.44]);
      add(g, BX, 0xffc81e, [0, 0, 0], null, [0.12, 0.43, 0.45]);
      for (const [x, y, h] of [[-0.14, 0.34, 0.34], [0.05, 0.42, 0.5], [0.2, 0.32, 0.3]]) add(g, new T.ConeGeometry(0.11, h, 8), glow(0xff7a1e), [x, y, 0], null, null, false);
      g.duoi = duoiLua(g, 0.26);
    } else if (k === 'goi') {
      // bong bóng réo tên đòi nợ
      const t = tex(256, 160, c => {
        c.fillStyle = '#fff';
        c.beginPath();
        c.ellipse(128, 70, 120, 66, 0, 0, PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(70, 118);
        c.lineTo(46, 158);
        c.lineTo(124, 130);
        c.fill();
        c.fillStyle = '#c0303c';
        c.font = '900 46px "Arial Black",Arial';
        c.textAlign = 'center';
        c.fillText('TRẢ NỢ!', 128, 92);
      });
      add(g, new T.PlaneGeometry(1.9, 1.19), new T.MeshBasicMaterial({ map: t, transparent: true }), [0, 0.7, 0.6], null, null, false);
    } else if (k === 'sono') {
      // cuốn sổ nợ khổng lồ
      add(g, BX, 0x2f8a6a, [0, 0, 0], null, [1.9, 2.2, 0.5]);
      add(g, BX, 0xfff6df, [0.06, 0, 0], null, [1.84, 2.06, 0.54]);
      add(g, BX, 0x2f8a6a, [0, 0, 0.29], null, [1.9, 2.2, 0.06]);
      add(g, BX, 0x1f5f48, [-0.93, 0, 0], null, [0.18, 2.24, 0.66]);
      const t = tex(256, 256, c => {
        c.fillStyle = '#fff6df';
        c.fillRect(0, 0, 256, 256);
        c.fillStyle = '#c0303c';
        c.font = '900 84px "Arial Black",Arial';
        c.textAlign = 'center';
        c.fillText('SỔ', 128, 112);
        c.fillText('NỢ', 128, 206);
      });
      add(g, new T.PlaneGeometry(1.3, 1.3), new T.MeshBasicMaterial({ map: t }), [0.05, 0, 0.33], null, null, false);
    } else if (k === 'ghe') {
      // ghế nhựa đỏ
      add(g, slab(0.56, 0.12, 0.56, 0.05), 0xe0303c, [0, 0.2, 0]);
      for (const x of [-0.22, 0.22])
        for (const z of [-0.22, 0.22]) add(g, cap(0.05, 0.42), 0xc4222e, [x * 1.15, -0.09, z * 1.15], [-z * 0.5, 0, x * 0.5]);
      add(g, SP, glow(0x7a1018), [0, 0.265, 0], null, [0.09, 0.012, 0.09], false);
    } else if (k === 'goihang' || k === 'bom') {
      // thùng các-tông dán băng keo; bom thì to và có ngòi
      const s = k === 'bom' ? 1.35 : 0.68;
      g.hop = grp(g);
      add(g.hop, BX, 0xc99a5c, [0, 0, 0], null, [s, s * 0.78, s * 0.8]);
      add(g.hop, BX, 0xf2dfae, [0, 0, 0], null, [s * 0.2, s * 0.8, s * 0.82], false);
      add(g.hop, BX, 0xf2dfae, [0, s * 0.395, 0], null, [s * 1.01, 0.02, s * 0.18], false);
      if (k === 'bom') {
        add(g.hop, cyl(0.04, 0.04, 0.34), 0x2a2430, [s * 0.25, s * 0.55, 0], [0, 0, -0.4]);
        g.lua = add(g, SP, glow(0xffd23c), [s * 0.32, s * 0.7, 0], null, [0.13, 0.13, 0.13], false);
        g.no = add(g, SP, glow(0xff8a2e, 0.55), [0, 0, 0], null, [1.3, 1.3, 1.3], false);
      }
    } else if (k === 'saovang') {
      // ngôi sao đánh giá năm cánh
      const s = new T.Shape();
      for (let i = 0; i < 10; i++) {
        const a = (i * PI) / 5,
          r = i % 2 ? 0.25 : 0.58;
        s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r);
      }
      add(g, new T.ExtrudeGeometry(s, { depth: 0.14, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }), 0xffc81e, [0, 0, -0.07]);
      add(g, SP, glow(0xffd84a, 0.25), [0, 0, 0], null, [0.62, 0.62, 0.25], false);
    } else if (k === 'carrot') {
      add(g, new T.ConeGeometry(0.2, 0.85, 14), 0xff8a24, [0, 0, 0], [PI, 0, 0]);
      for (const x of [-0.09, 0, 0.09]) add(g, cap(0.04, 0.24), 0x5cb63c, [x, 0.56, 0], [0, 0, -x * 4]);
    } else if (k === 'beam') {
      add(g, cap(0.13, 0.75), glow(0x4fe0d0, 0.6), [0, 0, 0], [0, 0, PI / 2], null, false);
      add(g, cap(0.06, 0.75), glow(0xffffff), [0, 0, 0], [0, 0, PI / 2], null, false);
    } else if (k === 'boom')
      for (const [r, c, o] of [
        [1.05, 0xff8a2e, 0.45],
        [0.8, 0x8dff6a, 0.6],
        [0.45, 0xffffff, 1]
      ])
        add(g, SP, glow(c, o), [0, 0, 0], null, [r, r, r], false);
    else if (k === 'vee' || k === 'bigvee') {
      const s = k === 'vee' ? 1 : 2.1;
      for (const q of [-1, 1]) {
        add(g, cap(0.075 * s, 0.5 * s), glow(0xff4a4f), [q * 0.13 * s, 0, 0], [0, 0, -q * 0.42]);
        add(
          g,
          cap(0.03 * s, 0.5 * s),
          glow(0xffe2c8),
          [q * 0.13 * s, 0, 0.07 * s],
          [0, 0, -q * 0.42],
          null,
          false
        );
      }
    } else if (k === 'saobang') {
      // sao tám cánh bằng tinh thể, lõi sáng
      const kim = new T.SphereGeometry(1, 4, 2);
      for (let i = 0; i < 4; i++) {
        const dai = i % 2 ? 0.3 : 0.5;
        add(g, kim, 0x6cc6ff, [0, 0, 0], [0, 0, (i * PI) / 4], [0.1, dai, 0.1]);
        add(g, kim, glow(0xe8f8ff), [0, 0, 0.05], [0, 0, (i * PI) / 4], [0.05, dai * 0.7, 0.09], false);
      }
      add(g, SP, glow(0x8fdcff, 0.3), [0, 0, 0], null, [0.42, 0.42, 0.2], false);
    } else if (k === 'vuongmien') {
      add(g, tor(0.62, 0.09), 0xffffff, [0, -0.55, 0], [PI / 2, 0, 0]);
      for (let i = 0; i < 9; i++) {
        const a = (i * PI * 2) / 9,
          cao = i % 3 ? 0.8 : 1.35,
          x = Math.cos(a) * 0.64,
          z = Math.sin(a) * 0.64;
        add(
          g,
          new T.ConeGeometry(0.19, cao, 4),
          0x6cc6ff,
          [x, -0.5 + cao / 2, z],
          [Math.sin(a) * 0.18, 0, -Math.cos(a) * 0.18]
        );
      }
      add(g, new T.SphereGeometry(1, 4, 2), glow(0xe8f8ff), [0, 0.05, 0], null, [0.24, 0.5, 0.24], false);
      add(g, SP, glow(0x8fdcff, 0.22), [0, 0, 0], null, [0.85, 0.95, 0.85], false);
    } else if (k === 'gift') giftBox(g, 0.52, 0.5, 0xe2475f, 0xfff3d6);
    else if (k === 'trap') giftBox(g, 0.6, 0.46, 0x3f9c5a, 0xffd84a);
    else if (k === 'bigbox') giftBox(g, 2.2, 1.95, 0xd3222e, 0xffd84a);
    else if (k === 'pillow' || k === 'pil') pillowOf(g, 1.1);
    else if (k === 'quake') {
      for (let i = 0; i < 6; i++)
        add(
          g,
          new T.ConeGeometry(0.17, 0.75, 5),
          i % 2 ? 0x8b7a78 : 0x6e5c60,
          [(i - 2.5) * 0.17, 0.05, ((i % 3) - 1) * 0.28],
          [0, i, -0.25]
        );
      add(g, SP, glow(0xff8a2e, 0.6), [0, -0.2, 0], null, [0.6, 0.12, 0.5], false);
    } else if (k === 'flask') {
      const m = new T.MeshToonMaterial({
        color: 0xdffcf4, gradientMap: ramp, transparent: true, opacity: 0.55
      });
      add(g, cyl(0.06, 0.26, 0.42), m, [0, -0.05, 0]);
      add(g, cyl(0.06, 0.06, 0.2), m, [0, 0.24, 0]);
      add(g, cyl(0.13, 0.22, 0.2), glow(0x7dff5a), [0, -0.14, 0], null, null, false);
      add(g, cyl(0.075, 0.075, 0.08), 0x9a5732, [0, 0.36, 0]);
    } else if (k === 'pool') {
      g.disc = add(
        g,
        new T.CircleGeometry(1, 36),
        glow(0x2f9c2a, 0.8),
        [0, -0.225, 0.1],
        [-PI / 2, 0, 0],
        null,
        false
      );
      g.disc2 = add(
        g,
        new T.CircleGeometry(0.8, 36),
        glow(0x8dff5a, 0.75),
        [0, -0.215, 0.1],
        [-PI / 2, 0, 0],
        null,
        false
      );
      g.bub = Array.from({ length: 12 }, (_, i) =>
        add(g, SP, glow(i % 3 ? 0xb8ff7a : 0x4fe0d0, 0.8), [0, 0, 0], null, [0.09, 0.09, 0.09], false)
      );
    } else if (k === 'setdien') g.set = [tiaSet(g, 1.25, 0.075), tiaSet(g, 1.25, 0.075)];
    else if (k === 'ngocrong') {
      g.bong = grp(g);
      add(g.bong, SP, 0xff9a1c, [0, 0, 0], null, [0.28, 0.28, 0.28]);
      for (const z of [-0.262, 0.262])
        for (let i = 0; i < 5; i++) {
          const a = (i * PI * 2) / 5;
          add(
            g.bong,
            new T.ConeGeometry(0.045, 0.15, 3),
            glow(0xd3202e),
            [Math.cos(a) * 0.05, Math.sin(a) * 0.05, z],
            [0, 0, a - PI / 2],
            [1, 1, 0.5],
            false
          );
        }
      g.duoi = duoiLua(g, 0.28);
    } else if (k === 'rong') {
      // rồng lửa: đầu ở gốc, quay mặt về +X, thân nối phía sau uốn theo thời gian
      const dau = grp(g);
      g.than = Array.from({ length: 16 }, (_, i) => {
        const r = 0.36 - i * 0.02,
          t = grp(g);
        add(t, SP, i % 2 ? 0xe03a24 : 0xc41a24, [0, 0, 0], null, [r, r, r]);
        add(t, new T.ConeGeometry(0.09, 0.3, 5), 0xffd23c, [-0.05, r, 0], [0, 0, 0.5]);
        add(t, SP, glow(0xff8a24, 0.3), [0, 0, 0], null, [r * 1.3, r * 1.3, r * 1.3], false);
        return t;
      });
      for (let i = 0; i < 11; i++) {
        const a = (i * PI * 2) / 11;
        add(
          dau,
          new T.ConeGeometry(0.13, 0.5, 5),
          i % 2 ? 0xffb02e : 0xff6a24,
          [-0.2, Math.cos(a) * 0.4, Math.sin(a) * 0.4],
          [Math.sin(a) * 1.1, 0, Math.cos(a) > 0 ? 0.7 : 2.4]
        );
      }
      add(dau, SP, 0xd3202e, [0, 0.05, 0], null, [0.42, 0.36, 0.36]);
      add(dau, SP, 0xd3202e, [0.42, 0.04, 0], null, [0.36, 0.15, 0.23]);
      add(dau, SP, 0xa81420, [0.3, -0.24, 0], [0, 0, -0.35], [0.33, 0.09, 0.19]);
      for (const z of [-1, 1]) {
        add(dau, SP, glow(0xffe04a), [0.26, 0.22, z * 0.24], [0, 0, 0.3], [0.1, 0.06, 0.05], false);
        add(dau, SP, glow(0x1b1020), [0.3, 0.22, z * 0.275], null, [0.03, 0.045, 0.03], false);
        add(dau, SP, 0xd3202e, [0.68, 0.14, z * 0.1], null, [0.07, 0.06, 0.06]);
        add(dau, new T.ConeGeometry(0.075, 0.62, 8), 0xffe9a8, [-0.2, 0.55, z * 0.2], [z * 0.25, 0, 1]);
        add(dau, cap(0.02, 0.5), 0xffd23c, [0.55, 0.36, z * 0.24], [z * 0.5, 0, 0.5]);
        for (const x of [0.5, 0.66])
          add(
            dau,
            new T.ConeGeometry(0.035, 0.12, 5),
            0xffffff,
            [x, -0.1, z * 0.12],
            [PI, 0, 0],
            null,
            false
          );
      }
    } else if (k === 'banhrang') {
      banhRang(g, 0.36, 0xffc02e);
      add(g, SP, glow(0xffd23c, 0.25), [0, 0, 0], null, [0.42, 0.42, 0.2], false);
    } else if (k === 'machdien') {
      g.dia = grp(g, 0, -0.22, 0.1);
      for (const [r, y, c] of [
        [1, 0, 0x9c1522],
        [0.82, 0.01, 0xffc02e],
        [0.74, 0.02, 0x7a0f1b]
      ])
        add(g.dia, new T.CircleGeometry(r, 36), glow(c, 0.85), [0, y, 0], [-PI / 2, 0, 0], null, false);
      g.set = [-0.6, -0.2, 0.2, 0.6].map((x, i) => {
        const t = tiaSet(g, 0.7, 0.03);
        t.rotation.z = PI / 2;
        t.position.set(x, 0.12, 0.1 + (i % 2) * 0.25);
        return t;
      });
    } else if (k === 'nodien') {
      g.rang = grp(g);
      banhRang(g.rang, 0.95, 0xffc02e);
      add(g, SP, glow(0xffd23c, 0.3), [0, 0, 0], null, [0.95, 0.95, 0.5], false);
      g.set = [0, 1].map(i => {
        const t = tiaSet(g, 3.4, 0.12);
        t.rotation.z = PI / 2;
        t.position.set(i * 0.12, 0.75, 0.25);
        return t;
      });
    } else if (k === 'lua' || k === 'saochoi') {
      // quả bóng chày bốc cháy: bóng xoay riêng, đuôi lửa chĩa ngược hướng bay
      const r = k === 'lua' ? 0.27 : 0.52;
      g.bong = grp(g);
      add(g.bong, SP, 0xfff6df, [0, 0, 0], null, [r, r, r]);
      for (const q of [-1, 1])
        add(
          g.bong,
          tor(r * 0.74, r * 0.07),
          glow(0xd3202e),
          [q * r * 0.57, 0, 0],
          [0, PI / 2, 0],
          null,
          false
        );
      g.duoi = duoiLua(g, r);
    } else if (k === 'ghost') {
      // hồn ma: đầu tròn, tà áo, mắt sáng
      add(g, SP, glow(0xb9a4ff, 0.3), [0, 0, 0], null, [0.55, 0.62, 0.45], false);
      add(g, SP, 0x5a3cb0, [0, 0.12, 0], null, [0.36, 0.38, 0.34]);
      add(g, cyl(0.35, 0.42, 0.42), 0x5a3cb0, [0, -0.12, 0]);
      for (let i = 0; i < 5; i++) add(g, SP, 0x5a3cb0, [(i - 2) * 0.17, -0.36, 0.1], null, [0.1, 0.14, 0.2]);
      for (const x of [-0.13, 0.13]) add(g, SP, glow(0xf0e6ff), [x, 0.16, 0.32], null, [0.075, 0.11, 0.05], false);
      add(g, SP, glow(0x1a0f38), [0, -0.06, 0.34], null, [0.06, 0.09, 0.04], false);
    } else if (k === 'vitcon') {
      const v = MK.vitcon();
      v.scale.setScalar(1.25);
      g.add(v);
    } else if (k === 'paw') {
      // bàn chân mèo giậm xuống: bàn chân lông cam, đệm thịt hồng
      add(g, SP, 0xffa552, [0, 0, 0], null, [0.62, 0.42, 0.45]);
      add(g, cyl(0.36, 0.46, 1.5), 0xffa552, [0, 0.85, -0.05]);
      for (const y of [0.75, 1.15]) add(g, cyl(0.42, 0.44, 0.14), 0xe27a2a, [0, y, -0.05], null, null, false);
      for (const x of [-0.45, -0.16, 0.16, 0.45]) {
        add(g, SP, 0xffa552, [x, -0.2, 0.3], null, [0.18, 0.2, 0.2]);
        add(g, SP, glow(0xff8fb4), [x, -0.24, 0.48], null, [0.09, 0.1, 0.05], false);
      }
      add(g, SP, glow(0xff8fb4), [0, 0.08, 0.42], null, [0.25, 0.17, 0.07], false);
    } else if (k === 'bow') {
      for (const q of [-1, 1]) {
        add(g, SP, 0xff6f9f, [q * 0.29, 0, 0], [0, 0, q * 0.4], [0.3, 0.21, 0.14]);
        add(g, SP, 0xd23a72, [q * 0.3, 0, 0.09], [0, 0, q * 0.4], [0.15, 0.09, 0.08], false);
        add(g, cap(0.06, 0.3), 0xff6f9f, [q * 0.13, -0.28, 0], [0, 0, q * 0.45]);
      }
      add(g, SP, 0xffd05c, [0, 0, 0.06], null, [0.13, 0.13, 0.13]);
    } else if (k === 'trang') {
      // vầng trăng khuyết
      const s = new T.Shape();
      s.absarc(0, 0, 0.42, 0.75, PI * 2 - 0.75, false);
      s.quadraticCurveTo(-0.76, 0, 0.42 * Math.cos(0.75), 0.42 * Math.sin(0.75));
      add(
        g,
        new T.ExtrudeGeometry(s, { depth: 0.08, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 20 }),
        glow(0xffe27a),
        [0, 0, -0.04]
      );
      add(g, SP, glow(0xffd84a, 0.25), [0, 0, 0], null, [0.55, 0.55, 0.2], false);
    } else if (k === 'namdam') {
      // nắm đấm cao su kéo dài, bốn ngón nắm
      add(g, SP, 0xecba92, [0, 0, 0], null, [0.3, 0.27, 0.25]);
      for (let i = 0; i < 4; i++) add(g, SP, 0xecba92, [0.2, 0.17 - i * 0.115, 0.03], null, [0.13, 0.068, 0.2]);
      add(g, SP, 0xecba92, [0.12, -0.05, 0.25], [0, 0, 0.5], [0.15, 0.07, 0.07]);
      add(g, cyl(0.13, 0.17, 0.7), 0xecba92, [-0.52, 0, 0], [0, 0, PI / 2]);
      add(g, cyl(0.2, 0.2, 0.12), 0xd3222e, [-0.86, 0, 0], [0, 0, PI / 2]);
    } else if (k === 'boro') {
      // cầu lửa đặc, đuôi lửa dài
      add(g, SP, glow(0xff4a1e, 0.45), [0, 0, 0], null, [0.42, 0.42, 0.42], false);
      add(g, SP, glow(0xff9a2e), [0, 0, 0], null, [0.32, 0.32, 0.32], false);
      add(g, SP, glow(0xfff0a0), [0.04, 0, 0.12], null, [0.21, 0.21, 0.21], false);
      g.duoi = duoiLua(g, 0.32);
    } else if (k === 'maydien') {
      // đám mây giông và tia sét
      for (const [x, y, r] of [
        [-0.3, 0.3, 0.22],
        [0, 0.4, 0.3],
        [0.3, 0.3, 0.23],
        [0, 0.24, 0.26]
      ])
        add(g, SP, 0x5a5f7a, [x, y, 0], null, [r, r * 0.85, r]);
      g.set = [0, 1].map(i => {
        const t = tiaSet(g, 0.85, 0.05);
        t.rotation.z = PI / 2;
        t.position.set(i * 0.16 - 0.08, -0.3, 0.05);
        return t;
      });
    } else if (k === 'bantay') {
      // bàn tay mở, cánh hoa quanh cổ tay
      add(g, SP, 0xf3c6a6, [0, 0, 0], null, [0.2, 0.22, 0.1]);
      for (let i = 0; i < 4; i++) add(g, cap(0.05, 0.22), 0xf3c6a6, [(i - 1.5) * 0.105, 0.3 - Math.abs(i - 1.5) * 0.04, 0], [0, 0, (1.5 - i) * 0.12]);
      add(g, cap(0.052, 0.15), 0xf3c6a6, [0.24, 0.05, 0], [0, 0, -0.8]);
      for (let i = 0; i < 6; i++) add(g, SP, i % 2 ? 0xff8fb4 : 0xd48bff, [Math.cos(i * 1.05) * 0.2, -0.28, Math.sin(i * 1.05) * 0.2], null, [0.12, 0.05, 0.12]);
    } else if (k === 'honam') {
      // hồn ma trắng của Perona: đầu tròn, mắt to, lưỡi thè, đuôi nhỏ, hai tay ngắn
      add(g, SP, 0xffffff, [0, 0.08, 0], null, [0.34, 0.36, 0.3]);
      for (const [x, y, r] of [[-0.02, -0.1, 0.32], [-0.06, -0.25, 0.26], [-0.13, -0.38, 0.19], [-0.23, -0.48, 0.13], [-0.34, -0.53, 0.08]])
        add(g, SP, 0xffffff, [x, y, 0], null, [r, r * 0.9, r * 0.85]);
      for (const q of [-1, 1]) {
        add(g, SP, 0xffffff, [q * 0.34, -0.06, 0.06], [0, 0, q * 0.9], [0.07, 0.15, 0.07]);
        add(g, SP, glow(0x1b1020), [q * 0.12, 0.17, 0.27], null, [0.06, 0.085, 0.04], false);
      }
      add(g, SP, glow(0x1b1020), [0, -0.03, 0.29], null, [0.13, 0.055, 0.04], false);
      add(g, SP, 0xff6f91, [0.03, -0.12, 0.31], [0.3, 0, 0], [0.06, 0.12, 0.03], false);
    } else if (k === 'bot') {
      // chùm bong bóng xà phòng
      for (const [x, y, z, r] of [[0, 0, 0, 0.27], [-0.3, 0.14, 0.05, 0.17], [-0.24, -0.2, 0.08, 0.14], [0.2, 0.26, -0.05, 0.12], [-0.5, -0.04, 0, 0.09]]) {
        add(g, SP, glow(0xffd9ee, 0.45), [x, y, z], null, [r, r, r], false);
        add(g, tor(r, 0.014), glow(0xffffff, 0.9), [x, y, z], null, null, false);
        add(g, SP, glow(0xffffff), [x - r * 0.4, y + r * 0.45, z + r * 0.75], null, [r * 0.2, r * 0.14, 0.02], false);
      }
    } else if (k === 'locbot') {
      // lốc bọt xà phòng: bong bóng xoáy thành phễu, dưới nhỏ trên to; g.children[i] là một bong bóng
      for (let i = 0; i < 26; i++) {
        const r = 0.1 + (i / 26) * 0.11 + (i % 3) * 0.035,
          m = grp(g, 0, 0, 0);
        add(m, SP, glow([0xffc4e2, 0xbfe9ff, 0xffffff][i % 3], 0.5), [0, 0, 0], null, [r, r, r], false);
        add(m, tor(r, 0.013), glow(0xffffff, 0.95), [0, 0, 0], null, null, false);
        add(m, SP, glow(0xffffff), [-r * 0.4, r * 0.45, r * 0.75], null, [r * 0.22, r * 0.15, 0.02], false);
      }
      // đám bọt dưới chân lốc
      for (let i = 0; i < 9; i++) add(g, SP, 0xffffff, [Math.cos(i * 0.7) * 0.34, -1.22 + (i % 2) * 0.06, Math.sin(i * 0.7) * 0.3], null, [0.17, 0.13, 0.16], false);
    } else if (k === 'chanto') {
      // bàn chân khổng lồ mọc từ trên trời, mũi chân hướng +X
      const da = 0xf3c6a6;
      add(g, SP, da, [0.1, -0.75, 0], null, [1.05, 0.34, 0.48]);
      add(g, SP, da, [-0.62, -0.62, 0], null, [0.42, 0.46, 0.42]);
      add(g, cyl(0.42, 0.34, 1.9), da, [-0.62, 0.45, 0]);
      for (let i = 0; i < 5; i++) add(g, SP, da, [1.06 - i * 0.05, -0.82, 0.36 - i * 0.18], null, [0.22 - i * 0.02, 0.17 - i * 0.012, 0.11]);
      for (let i = 0; i < 9; i++) add(g, SP, i % 2 ? 0xff8fb4 : 0xd48bff, [-0.62 + Math.cos(i * 0.7) * 0.46, 1.35, Math.sin(i * 0.7) * 0.46], null, [0.2, 0.08, 0.2]);
    } else if (k === 'coca') {
      add(g, cyl(0.13, 0.13, 0.3), 0x5a2418, [0, -0.08, 0]);
      add(g, cyl(0.05, 0.13, 0.16), 0x5a2418, [0, 0.15, 0]);
      add(g, cyl(0.05, 0.05, 0.12), 0x5a2418, [0, 0.28, 0]);
      add(g, cyl(0.137, 0.137, 0.13), 0xe01f2e, [0, -0.08, 0], null, null, false);
      add(g, cyl(0.06, 0.06, 0.05), 0xffd23c, [0, 0.36, 0]);
    } else if (k === 'nuoc') {
      // khối nước hình cá mập: thân, vây lưng, đuôi
      add(g, SP, glow(0x8fdcff, 0.35), [0, 0, 0], null, [0.5, 0.36, 0.34], false);
      add(g, SP, 0x3fa0ff, [0, 0, 0], null, [0.4, 0.24, 0.23]);
      add(g, new T.ConeGeometry(0.12, 0.28, 4), 0x3fa0ff, [-0.05, 0.3, 0], [0, 0, 0.4], [1, 1, 0.4]);
      for (const q of [-1, 1]) {
        add(g, new T.ConeGeometry(0.09, 0.3, 4), 0x3fa0ff, [-0.46, q * 0.12, 0], [0, 0, q > 0 ? 0.7 : 2.44], [1, 1, 0.4]);
        add(g, SP, glow(0xffffff), [0.26, 0.07, q * 0.17], null, [0.05, 0.05, 0.03], false);
      }
    } else if (k === 'zzz') {
      // tiếng ngáy: ba chữ Z to dần
      g.z = [
        [-0.42, -0.5, 0.36, 0x9db4e6],
        [-0.1, -0.05, 0.56, 0xc4d2ff],
        [0.3, 0.5, 0.8, 0xffffff]
      ].map(([x, y, c, mau]) => {
        const z = grp(g, x, y, 0);
        for (const q of [-1, 1]) add(z, BX, mau, [0, (q * c) / 2, 0], null, [c * 0.8, c * 0.2, 0.16]);
        add(z, BX, mau, [0, 0, 0], [0, 0, 0.9], [c * 0.98, c * 0.19, 0.15]);
        return z;
      });
    } else if (k === 'ball') {
      add(g, SP, 0xffffff, [0, 0, 0], null, [0.23, 0.23, 0.23]);
      for (const q of [-1, 1])
        add(g, tor(0.17, 0.014), glow(0xd3202e), [q * 0.13, 0, 0], [0, PI / 2, 0], null, false);
      g.halo = add(g, SP, glow(0xff8a2e, 0.35), [0, 0, 0], null, [0.34, 0.34, 0.34], false);
    } else
      for (let i = 0; i < 9; i++)
        add(
          g,
          tor(0.22 + i * 0.075, 0.05, 5.2),
          i % 2 ? 0xffffff : 0xffd05c,
          [0, -1.15 + i * 0.3, 0],
          [PI / 2, 0, 0]
        );
    return g;
  }
  function drawShots(s) {
    const n = {};
    for (const q of s.pr) {
      const k = loaiDan(s, q),
        L = shots[k] || (shots[k] = []),
        i = (n[k] = (n[k] || 0) + 1),
        g = L[i - 1] || (L[i - 1] = mkShot(k));
      g.visible = true;
      g.position.set(wx(q.x), q.y / 100, 0.05);
      if (g.b) {
        g.rotation.y = q.d * 0.35;
        g.rotation.z = Math.sin(q.age * 0.3) * 0.08;
      } else if (k === 'boom') g.scale.setScalar(Math.min(1, q.age / 6) * (1 + Math.sin(q.age * 1.5) * 0.08));
      else if (k === 'carrot') g.rotation.y = q.age * 0.3;
      else if (k === 'namdam' || k === 'nuoc') {
        // hướng theo đường bay, to theo cỡ viên đạn
        const goc = Math.atan2(q.vy, Math.abs(q.vx)), // mặt trước luôn là +X rồi mới lật theo hướng bay
          len = Math.max(0.85, q.w / 72);
        g.rotation.set(0, q.d > 0 ? 0 : PI, goc);
        g.scale.setScalar(len);
        if (!s.stop) {
          const cs = k === 'namdam' ? [0xffffff, 0xffe04a] : [0x8fdcff, 0xffffff];
          burst(g.position.x - q.d * 0.3, g.position.y, 2, cs, 3);
        }
      } else if (k === 'boro') {
        const to = Math.max(0.9, q.w / 64);
        g.scale.setScalar(to * (1 + Math.sin(tt.now * 0.9) * 0.06));
        g.duoi.rotation.z = Math.atan2(q.vy, q.vx);
        if (!s.stop) burst(g.position.x, g.position.y, 4, [0xffd84a, 0xff7b2e, 0xff4a2e], 4);
      } else if (k === 'maydien') {
        nhay(g, q.age);
        g.scale.setScalar(1.15);
        if (!s.stop) burst(g.position.x, g.position.y, 2, [0xffe04a, 0xffffff], 4);
      } else if (k === 'bantay') {
        g.rotation.set(0, q.d * 0.4, -q.d * (0.5 + Math.sin(q.age * 0.3) * 0.35));
        g.scale.setScalar(q.k === 'trap' ? 1.5 * Math.min(1, q.age / 8, q.life / 8) : 1.25);
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xff8fb4, 0xd48bff, 0xffffff], 3);
      } else if (k === 'coca') {
      } else if (k === 'honam') {
        g.rotation.set(0, q.d * 0.55, Math.sin(q.age * 0.25) * 0.25);
        g.scale.setScalar(Math.max(1, q.h / 88));
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xffffff, 0xff9ac8], 2.5);
      } else if (k === 'bot') {
        g.scale.setScalar(1.25 + Math.sin(q.age * 0.3) * 0.08);
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 2, [0xffffff, 0xffd9ee, 0xbfe9ff], 3);
      } else if (k === 'locbot') {
        for (let i = 0; i < 26; i++) {
          const u = (i / 26 + q.age * 0.006) % 1, // bong bóng vừa xoáy vừa bay dần lên
            a = i * 2.4 + q.age * 0.28,
            r = 0.2 + u * 0.55;
          g.children[i].position.set(Math.cos(a) * r + Math.sin(q.age * 0.15 + u * 4) * 0.1, -1.15 + u * 2.5, Math.sin(a) * r * 0.8);
          g.children[i].scale.setScalar(Math.min(1, u * 8, (1 - u) * 8) + 0.01);
        }
        if (!s.stop) burst(g.position.x, g.position.y + 0.9, 1, [0xffffff, 0xffd9ee, 0xbfe9ff], 4);
      } else if (k === 'chanto') g.rotation.y = q.d > 0 ? -0.25 : PI + 0.25;
      else if (k === 'coca') {
        g.rotation.z = -q.d * q.age * 0.3;
        if (!s.stop) burst(g.position.x, g.position.y, 1, [0xffffff, 0xc98a5a], 2);
      } else if (k === 'ghost') {
        g.rotation.set(0, q.d * 0.6, Math.sin(q.age * 0.25) * 0.2);
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0x8d7bff, 0xe4d6ff], 2.5);
      } else if (k === 'vitcon') g.rotation.set(0, q.d > 0 ? -0.3 : PI + 0.3, Math.sin(q.age * 0.5) * 0.25);
      else if (k === 'paw') g.scale.setScalar(Math.min(1.15, 0.5 + q.age / 10));
      else if (k === 'bow') {
        g.rotation.set(0, q.d * 0.3, Math.sin(q.age * 0.3) * 0.5);
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xff8fb4, 0xffd05c, 0xffffff], 3);
      } else if (k === 'trang') {
        g.rotation.z = -q.d * q.age * 0.22;
        if (!s.stop) burst(g.position.x, g.position.y, 2, [0xffe27a, 0xffffff], 2.5);
      } else if (k === 'zzz') {
        g.scale.setScalar(Math.min(1, 0.3 + q.age / 9));
        g.z.forEach((z, j) => (z.rotation.z = Math.sin(q.age * 0.22 + j) * 0.18));
      }
      else if (k === 'vee' || k === 'bigvee') g.rotation.y = q.d * 0.3;
      else if (k === 'saobang') {
        g.rotation.z = -q.d * q.age * 0.12;
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 2, [0xffffff, 0x8fdcff], 2.5);
      } else if (k === 'vuongmien') {
        g.rotation.set(0.12, q.age * 0.12, 0);
        g.scale.setScalar(Math.min(1, 0.3 + q.age / 8));
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 3, [0xffffff, 0x8fdcff, 0x4fa8f0], 5);
      } else if (k === 'gift') {
        g.rotation.set(0, q.age * 0.08, -q.d * q.age * 0.1);
      } else if (k === 'trap') {
        const w = q.age % 40 < 12 ? Math.sin(q.age * 1.6) * 0.1 : 0;
        g.position.y = 0.26;
        g.rotation.set(0, 0.5, w);
        g.scale.setScalar(Math.min(1, q.age / 8, q.life / 8));
      } else if (k === 'bigbox') {
        g.rotation.y = 0.35;
        g.scale.setScalar(Math.min(1, q.life / 8));
      } else if (k === 'tra') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 2, [0xe0a050, 0xdff6ff], 3);
      } else if (k === 'da') {
        g.position.y = 0.26;
        g.scale.set(Math.min(1, q.age / 8, q.life / 10), 1, Math.min(1, q.age / 8, q.life / 10));
        if (!s.stop && q.age % 9 === 0) burst(g.position.x + Math.sin(q.age) * 0.5, 0.15, 1, [0xffffff, 0xaee2ff], 2);
      } else if (k === 'dep') {
        g.rotation.set(0, 0.35, -q.d * q.age * 0.35);
      } else if (k === 'cautuyet' || k === 'tranchau') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        g.position.y = Math.max(0.22, g.position.y); // vãi ra sàn (bãi đá) vẫn nằm trên mặt đất
        g.scale.setScalar(Math.min(1, q.life / 8));
        if (!s.stop && q.vx) burst(g.position.x - q.d * 0.4, g.position.y, 1, k === 'cautuyet' ? [0xffffff, 0xcfeeff] : [0xd8a070, 0xe0a0ff], 2.5);
      } else if (k === 'keogay' || k === 'chuongvang' || k === 'banhgung') {
        g.rotation.set(0, q.d * 0.3, k === 'chuongvang' ? Math.sin(q.age * 0.5) * 0.45 : -q.d * q.age * 0.22);
        g.scale.setScalar(Math.max(1, q.h / 80));
      } else if (k === 'bongtuyet') {
        g.rotation.z = -q.d * q.age * 0.12;
        g.scale.setScalar(Math.max(1, q.h / 80));
        if (!s.stop) burst(g.position.x - q.d * 0.3, g.position.y, 1, [0xffffff, 0xcfeeff], 2.5);
      } else if (k === 'caythong') {
        g.rotation.y = q.age * 0.08;
        g.scale.setScalar(Math.max(0.7, q.h / 215) * Math.min(1, q.life / 8));
      } else if (k === 'lytra') {
        const to = q.h > 150; // ly khổng lồ thì úp ngược
        g.ly.rotation.z = to ? PI : -q.d * q.age * 0.18;
        g.scale.setScalar(Math.max(1, q.h / 90) * Math.min(1, q.life / 8));
      } else if (['tatnoel', 'quachau', 'keomut', 'hopbatngo', 'muffin', 'ungtuyet', 'vonghoa', 'saobac', 'thiep'].includes(k)) {
        g.rotation.set(0, q.d * 0.3, ['hopbatngo', 'muffin'].includes(k) ? Math.sin(q.age * 0.3) * 0.2 : -q.d * q.age * 0.2);
        g.position.y = Math.max(0.3, g.position.y);
        g.scale.setScalar(Math.max(1, q.h / 80) * Math.min(1, q.life / 8));
      } else if (k === 'nguoituyet' || k === 'cauthuy' || k === 'cacao') {
        g.rotation.set(0, q.d > 0 ? -0.4 : PI + 0.4, Math.sin(q.age * 0.25) * 0.2);
        g.scale.setScalar(Math.max(1, q.h / 90) * Math.min(1, q.life / 8));
      } else if (k === 'denbong') {
        g.rotation.y = q.d > 0 ? 0 : PI;
      } else if (k === 'khucgo') {
        g.rotation.set(q.age * 0.2, 0.3, 0);
      } else if (k === 'hopchay') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 3, [0xffe04a, 0xff7a1e, 0xff3b2e], 4);
      } else if (k === 'goi') {
        g.scale.setScalar(Math.min(1, 0.4 + q.age / 6) * (1 + Math.sin(q.age) * 0.05));
      } else if (k === 'sono') {
        g.rotation.y = 0.2;
        g.scale.setScalar(Math.min(1, q.life / 8));
      } else if (k === 'ghe') {
        g.rotation.set(0.3, q.age * 0.12, -q.d * q.age * 0.25);
      } else if (k === 'goihang') {
        g.hop.rotation.set(0.3, q.age * 0.25, -q.d * q.age * 0.15);
      } else if (k === 'bom') {
        const cho = q.wait > 0 && q.n === 5; // chưa nổ
        g.no.visible = !cho && q.age > 6;
        g.hop.scale.setScalar(cho ? 1 + Math.sin(q.age * 1.4) * 0.07 : 1);
        g.lua.scale.setScalar(0.1 + (q.age % 4) * 0.02);
        g.no.scale.setScalar(1 + (q.age % 6) * 0.09);
        if (!cho && !s.stop) burst(g.position.x, g.position.y, 4, [0xffd84a, 0xff7b2e, 0xc99a5c], 9);
      } else if (k === 'saovang') {
        g.rotation.set(0, Math.sin(q.age * 0.2) * 0.6, -q.d * q.age * 0.18);
        if (!s.stop) burst(g.position.x, g.position.y + 0.5, 2, [0xffd23c, 0xffffff], 3);
      } else if (k === 'pillow' || k === 'pil') {
        g.rotation.z = -q.d * q.age * 0.28;
        g.rotation.y = 0.25;
        if (!s.stop && q.age % 3 === 0) burst(g.position.x, g.position.y, 1, [0xffffff, 0xdfe6ff], 2);
      } else if (k === 'quake') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        g.children.forEach((m, j) => {
          if (j < 6) m.scale.y = 0.35 + Math.abs(Math.sin(q.age * 0.35 + j * 1.3)) * 0.9;
        });
        if (!s.stop) burst(g.position.x, 0.1, 2, [0xd8c3b4, 0xff9a3c], 6);
      } else if (k === 'flask') {
        g.rotation.z = -q.d * q.age * 0.3;
        if (!s.stop) burst(g.position.x, g.position.y, 1, [0x7dff5a, 0xd8ff9a], 2);
      } else if (k === 'pool') {
        const r = Math.min(1, q.age / 8) * Math.min(1, q.life / 15);
        g.disc.scale.set(r, r * 0.75, 1);
        g.disc2.scale.set(r * (1 + Math.sin(tt.now * 0.15) * 0.04), r * 0.72, 1);
        g.bub.forEach((b, j) => {
          const u = (q.age * 0.022 + j * 0.37) % 1;
          b.position.set(Math.cos(j * 2.4) * 0.8 * r, -0.2 + u * 0.8, 0.1 + Math.sin(j * 2.4) * 0.5 * r);
          b.scale.setScalar(r * (1 - u));
        });
      } else if (k === 'setdien') {
        nhay(g, q.age);
        if (!s.stop) burst(g.position.x - q.d * 0.4, g.position.y, 3, [0xffe04a, 0xff3b4e, 0xffffff], 4);
      } else if (k === 'banhrang') {
        g.rotation.z = -q.d * q.age * 0.2;
        if (!s.stop) burst(g.position.x, g.position.y, 1, [0xffe04a, 0xffffff], 3);
      } else if (k === 'machdien') {
        const r = Math.min(1, q.age / 8) * Math.min(1, q.life / 15);
        g.dia.scale.set(r, 1, r * 0.75);
        g.scale.y = Math.max(0.05, r);
        nhay(g, q.age);
        if (!s.stop && q.age % 4 === 0)
          burst(g.position.x + Math.sin(q.age) * 0.8 * r, 0.1, 2, [0xffe04a, 0xffffff], 4);
      } else if (k === 'nodien') {
        g.rang.rotation.z = q.age * 0.15;
        g.scale.setScalar(Math.min(1, 0.2 + q.age / 6));
        nhay(g, q.age);
        if (!s.stop) burst(g.position.x, g.position.y, 4, [0xffe04a, 0xff3b4e, 0xffffff], 8);
      } else if (k === 'rong') {
        g.rotation.y = q.d > 0 ? 0 : PI;
        g.scale.setScalar(Math.min(1.15, 0.4 + q.age / 10));
        g.than.forEach((t, j) =>
          t.position.set(
            -0.3 - j * 0.23,
            Math.sin(j * 0.6 - q.age * 0.35) * Math.min(0.28, 0.05 * j),
            Math.cos(j * 0.5 - q.age * 0.3) * 0.03 * j
          )
        );
        if (!s.stop) burst(g.position.x - q.d * 0.8, g.position.y, 6, [0xffd84a, 0xff7b2e, 0xff4a2e], 6);
      } else if (k === 'lua' || k === 'saochoi' || k === 'ngocrong') {
        const to = k === 'saochoi';
        g.bong.rotation.z = -q.d * q.age * 0.4;
        g.duoi.rotation.z = Math.atan2(q.vy, q.vx);
        g.duoi.scale.set(1 + Math.sin(tt.now * 0.9) * 0.12, 1 + Math.cos(tt.now * 0.7) * 0.1, 1);
        if (!s.stop)
          burst(g.position.x, g.position.y, to ? 6 : 3, [0xffd84a, 0xff7b2e, 0xff4a2e], to ? 5 : 3);
      } else if (k === 'ball') {
        g.rotation.z = -q.d * q.age * 0.4;
        g.halo.scale.setScalar(1 + Math.sin(tt.now * 0.8) * 0.15);
        if (!s.stop) burst(g.position.x, g.position.y, 3, [0xffd84a, 0xff7b2e, 0xff4a2e], 2.5);
      } else if (k === 'tornado')
        g.children.forEach((m, j) => {
          m.rotation.z = tt.now * 0.4 + j;
          m.position.x = Math.sin(tt.now * 0.25 + j * 0.7) * 0.12;
        });
    }
    for (const k in shots)
      shots[k].forEach((g, i) => {
        if (i >= (n[k] || 0)) g.visible = false;
      });
  }

  Object.assign(G.Ve3, { mkShot, drawShots });
})(window);
