// Vẽ 3D: đạn
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, PI, wx, ramp, glow, SP, BX, cyl, cap, tor, add, grp, slab, giftBox, pillowOf, scene, burst,
    loaiDan, banhRang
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
