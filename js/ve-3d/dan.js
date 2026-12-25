// Vẽ 3D: đạn
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, PI, wx, ramp, glow, SP, BX, cyl, cap, tor, add, grp, slab, giftBox, pillowOf, scene, burst, loaiDan
  } = G.Ve3;

  // ---------- đạn (dùng lại theo loại vì rollback tạo lại đối tượng) ----------
  const shots = {},
    fx = grp(scene);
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
