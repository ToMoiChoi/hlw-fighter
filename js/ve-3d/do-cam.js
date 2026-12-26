// Vẽ 3D: đồ cầm tay và cánh vịt
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, mat, glow, SP, BX, cyl, cap, tor, add, grp, slab, pillowOf } = G.Ve3;

  // aF, aB: tay trước, tay sau (h bàn tay, e cẳng tay)
  function doCam(aF, aB, L) {
    if (L.pillow) pillowOf(aF.h, 0.68, [0.24, 0.02, 0.04], [0, 0, PI / 2]);
    if (L.bat) {
      add(aF.h, cyl(0.045, 0.085, 1.15), L.bat === 1 ? 0x2b2830 : L.bat, [0.13, -0.5, 0], [0, 0, PI + 0.25]);
      add(aF.h, SP, L.bat === 1 ? 0x2b2830 : L.bat, [0.27, -1.05, 0], null, [0.085, 0.05, 0.085]);
    }
    if (L.truong) {
      // quyền trượng: thân dài, đầu gắn tinh thể băng
      const g = grp(aF.h, 0.02, 0, 0.03);
      g.rotation.z = 0.2;
      add(g, cyl(0.026, 0.026, 1.35), 0xe8f2fb, [0, -0.3, 0]);
      for (const [x, y, k] of [
        [0.13, 0.26, PI / 2],
        [0.13, 0.36, 0]
      ])
        add(g, new T.SphereGeometry(1, 4, 2), L.truong, [0, -1.05, 0], [0, 0, k], [x * 0.6, y * 0.7, 0.07]);
    }
    if (L.luoiHai) {
      // lưỡi hái: cán dài, lưỡi cong
      const g = grp(aF.h, 0.02, 0, 0.03),
        s = new T.Shape();
      g.rotation.z = 0.2;
      add(g, cyl(0.03, 0.03, 1.75), 0x4a2a3a, [0, -0.3, 0]);
      add(g, SP, 0xff2b4e, [0, -1.14, 0], null, [0.075, 0.075, 0.075]);
      s.moveTo(-0.08, 0.1);
      s.quadraticCurveTo(0.55, 0.12, 0.95, 0.62);
      s.quadraticCurveTo(0.65, -0.1, -0.08, -0.12);
      const l = new T.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: false, curveSegments: 10 });
      add(g, l, L.luoiHai, [0, -1.08, -0.018]);
    }
    if (L.kiem) {
      // kiếm rút từ gậy: chuôi, chắn tay, lưỡi mảnh
      const g = grp(aF.h, 0.02, 0, 0.02);
      g.rotation.z = 0.3;
      add(g, cyl(0.032, 0.032, 0.26), 0x5a2a8a, [0, 0.04, 0]);
      add(g, cyl(0.06, 0.06, 0.03), 0xffd05c, [0, -0.11, 0]);
      add(g, BX, 0xe8eef6, [0, -0.62, 0], null, [0.05, 1.0, 0.024]);
      add(g, new T.ConeGeometry(0.036, 0.16, 4), 0xe8eef6, [0, -1.18, 0], [PI, 0, 0], [0.7, 1, 0.35]);
    }
    if (L.chuy) {
      // chuỳ sắt: thân to dần, đầy gai
      const g = grp(aF.h, 0.02, 0, 0.02);
      g.rotation.z = 0.25;
      add(g, cyl(0.045, 0.045, 0.5), 0x6a4fa0, [0, 0, 0]);
      add(g, tor(0.06, 0.025), 0xffd05c, [0, 0.27, 0], [PI / 2, 0, 0]);
      add(g, cyl(0.075, 0.16, 1.05), L.chuy, [0, -0.76, 0]);
      add(g, SP, L.chuy, [0, -1.29, 0], null, [0.16, 0.06, 0.16]);
      for (let t = 0; t < 4; t++)
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047 + t * 0.5,
            r = 0.1 + t * 0.022;
          add(g, new T.ConeGeometry(0.03, 0.07, 6), 0xd9d3c4, [Math.cos(a) * r, -0.45 - t * 0.24, Math.sin(a) * r], [0, -a, -PI / 2], null, false);
        }
    }
    if (L.gangThu)
      for (const m of [aF, aB]) {
        // găng chân thỏ có đệm hồng và vuốt
        add(m.h, SP, L.gangThu, [0.02, -0.04, 0], null, [0.16, 0.16, 0.15]);
        add(m.e, tor(0.09, 0.05), L.gangThu, [0, -0.3, 0], [PI / 2, 0, 0]);
        add(m.h, SP, 0xffb0b8, [0.09, -0.16, 0], null, [0.06, 0.05, 0.07], false);
        for (const z of [-0.08, 0, 0.08]) add(m.h, new T.ConeGeometry(0.022, 0.09, 8), 0xe4e6f0, [0.13, -0.15, z], [0, 0, -2.4], null, false);
      }
    if (L.gay) {
      // gậy thời tiết ba khúc
      const g = grp(aF.h, 0.02, 0, 0.03);
      g.rotation.z = 0.2;
      add(g, cyl(0.036, 0.036, 1.5), L.gay, [0, -0.3, 0]);
      for (const y of [-0.8, -0.05, 0.42]) add(g, cyl(0.046, 0.046, 0.07), 0xffd23c, [0, y, 0]);
      for (const y of [-1.07, 0.47]) add(g, SP, 0xffe9a8, [0, y, 0], null, [0.08, 0.08, 0.08]);
    }
    if (L.du) {
      // dù nhỏ viền bèo
      const g = grp(aF.h, 0.02, 0, 0.03);
      g.rotation.z = 0.25;
      add(g, cyl(0.022, 0.022, 1.25), 0x1b1822, [0, -0.4, 0]);
      add(g, tor(0.07, 0.02, PI), 0x1b1822, [0.07, 0.22, 0], [PI, 0, 0]);
      add(g, new T.ConeGeometry(0.5, 0.34, 10, 1, true), mat(L.du[0], { side: T.DoubleSide }), [0, -0.92, 0], [PI, 0, 0]);
      for (let i = 0; i < 10; i++) add(g, SP, L.du[1], [Math.cos(i * 0.628) * 0.49, -0.76, Math.sin(i * 0.628) * 0.49], null, [0.08, 0.05, 0.08], false);
      add(g, new T.ConeGeometry(0.03, 0.14, 8), 0x1b1822, [0, -1.14, 0], [PI, 0, 0]);
    }
    if (L.tayTo)
      for (const m of [aF, aB]) {
        // cẳng tay thép to như cái thùng, có ngôi sao xanh
        add(m.e, SP, L.tayTo, [0, -0.2, 0], null, [0.2, 0.28, 0.2]);
        const s = new T.Shape();
        for (let i = 0; i < 10; i++) s[i ? 'lineTo' : 'moveTo'](Math.sin(i * 0.6283) * (i % 2 ? 0.045 : 0.11), Math.cos(i * 0.6283) * (i % 2 ? 0.045 : 0.11));
        for (const k of [-1, 1]) add(m.e, new T.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: false }), mat(0x2f6fd8, { side: T.DoubleSide }), [0, -0.18, k * 0.203], null, null, false);
        add(m.e, tor(0.13, 0.03), 0xc9d2de, [0, -0.36, 0], [PI / 2, 0, 0]);
        add(m.a, SP, 0xc9d2de, [0, 0, 0], null, [0.17, 0.17, 0.17]);
      }
    if (L.vit)
      for (const m of [aF, aB]) {
        // cánh vịt: lông xoè dọc cẳng tay
        add(m.e, SP, L.vit[0], [-0.07, -0.14, 0], [0, 0, -0.15], [0.16, 0.3, 0.09]);
        for (const y of [-0.16, -0.3]) add(m.e, SP, L.vit[0], [-0.18, y, 0], [0, 0, -0.7], [0.07, 0.17, 0.06]);
      }
    if (L.tach) {
      // ly cacao nóng bốc khói
      add(aF.h, cyl(0.12, 0.1, 0.22), L.tach, [0.1, -0.06, 0]);
      add(aF.h, tor(0.065, 0.02), L.tach, [0.23, -0.06, 0]);
      for (let i = 0; i < 3; i++) add(aF.h, SP, glow(0xffffff, 0.55), [0.1 + Math.sin(i * 2) * 0.05, 0.12 + i * 0.11, 0], null, [0.045 - i * 0.008, 0.06, 0.04], false);
    }
    if (L.canBot) {
      // cây cán bột
      const g = grp(aF.h, 0.02, 0, 0.02);
      g.rotation.z = 0.25;
      add(g, cyl(0.11, 0.11, 0.62), 0xd9a868, [0, -0.55, 0]);
      for (const y of [-0.17, -0.93]) add(g, cyl(0.04, 0.04, 0.18), 0x8a5a34, [0, y, 0]);
    }
    if (L.keoGay) {
      // kẹo gậy sọc đỏ trắng, đầu móc
      const g = grp(aF.h, 0.02, 0, 0.03);
      g.rotation.z = 0.2;
      for (let i = 0; i < 8; i++) add(g, cyl(0.05, 0.05, 0.135), i % 2 ? 0xffffff : 0xd3222e, [0, -0.03 - i * 0.135, 0]);
      for (let i = 0; i < 5; i++) {
        const a = (i + 0.5) * (PI / 5);
        add(g, SP, i % 2 ? 0xffffff : 0xd3222e, [0.17 - Math.cos(a) * 0.17, -1.04 - Math.sin(a) * 0.17, 0], null, [0.064, 0.064, 0.055]);
      }
    }
    if (L.quat) {
      // quạt nan: cán tre, lá quạt tròn
      const g = grp(aF.h, 0.02, 0, 0.03);
      g.rotation.z = 0.25;
      add(g, cyl(0.022, 0.022, 0.42), 0x8a6a2c, [0, -0.2, 0]);
      add(g, SP, L.quat, [0, -0.62, 0], null, [0.29, 0.3, 0.035]);
      add(g, tor(0.29, 0.022), 0xa8842c, [0, -0.62, 0], null, null, false);
      for (const a of [-0.6, 0, 0.6]) add(g, cap(0.012, 0.44), 0xa8842c, [Math.sin(a) * 0.12, -0.62, 0.037], [0, 0, a], null, false);
    }
    if (L.dienThoai) {
      add(aF.h, slab(0.13, 0.24, 0.045, 0.03), 0x22202a, [0.07, -0.08, 0]);
      add(aF.h, BX, glow(0x8fdcff), [0.07, -0.08, 0.027], null, [0.09, 0.18, 0.006], false);
    }
    if (L.mayDo) {
      add(aF.h, slab(0.13, 0.2, 0.06, 0.03), 0x4d2f26, [0.05, -0.12, 0], [0, 0, 0]);
      add(aF.h, SP, glow(L.chieu ? 0xffe04a : 0x8ffff2), [0.05, -0.25, 0], null, [0.04, 0.04, 0.04], false);
    }
  }

  Object.assign(G.Ve3, { doCam });
})(window);
