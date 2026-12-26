// Vẽ 3D: đạn
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, PI, wx, ramp, glow, SP, BX, cyl, cap, tor, add, grp, slab, giftBox, pillowOf, scene, burst,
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
