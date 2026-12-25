// Vẽ 3D: đồ cầm tay và cánh vịt
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, glow, SP, cyl, add, grp, slab, pillowOf } = G.Ve3;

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
    if (L.vit)
      for (const m of [aF, aB]) {
        // cánh vịt: lông xoè dọc cẳng tay
        add(m.e, SP, L.vit[0], [-0.07, -0.14, 0], [0, 0, -0.15], [0.16, 0.3, 0.09]);
        for (const y of [-0.16, -0.3]) add(m.e, SP, L.vit[0], [-0.18, y, 0], [0, 0, -0.7], [0.07, 0.17, 0.06]);
      }
    if (L.mayDo) {
      add(aF.h, slab(0.13, 0.2, 0.06, 0.03), 0x4d2f26, [0.05, -0.12, 0], [0, 0, 0]);
      add(aF.h, SP, glow(L.chieu ? 0xffe04a : 0x8ffff2), [0.05, -0.25, 0], null, [0.04, 0.04, 0.04], false);
    }
  }

  Object.assign(G.Ve3, { doCam });
})(window);
