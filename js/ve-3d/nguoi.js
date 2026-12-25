// Vẽ 3D: ghép thành người và đặt dáng
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, CH, lookOf, PI, glow, SP, cyl, cap, tor, add, grp, slab, fabric, pillowOf, bakeNode, headOf, bodyOf
  } = G.Ve3;

  // Chất liệu của người: thêm ánh sáng viền phía trên, và vệt bóng chạy ngang mái tóc (đỉnh có bong = 1)
  function chatNguoi(m) {
    m.onBeforeCompile = s => {
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float bong;varying float vBong;varying vec3 vCho;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBong = bong;vCho = position;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vBong;varying vec3 vCho;')
        .replace(
          '#include <opaque_fragment>',
          `
          vec3 huong = normalize(vViewPosition);
          float ria = 1.0 - max(dot(normal, huong), 0.0);
          float vienSang = smoothstep(0.6, 0.68, ria) * smoothstep(0.0, 0.35, normal.y);
          outgoingLight += (diffuseColor.rgb * 0.5 + 0.08) * vienSang * 0.7;
          if (vBong > 0.5) {
            vec3 q = normalize(vCho - vec3(0.02, 0.36, 0.0));
            float goc = atan(q.z, q.x);
            float rang = abs(fract(goc * 4.5) - 0.5) * 0.16;
            float vet = smoothstep(0.62 + rang, 0.65 + rang, q.y) * (1.0 - smoothstep(0.8 - rang * 0.4, 0.83 - rang * 0.4, q.y));
            outgoingLight += (diffuseColor.rgb * 0.9 + 0.09) * vet * smoothstep(0.35, 0.7, dot(normal, huong));
          }
          #include <opaque_fragment>`
        );
    };
  }

  function build(ci, sk) {
    const id = CH[ci].id,
      L = lookOf(ci, sk),
      root = new T.Group(),
      tilt = grp(root),
      wide = id === 'daxay' && !L.fit ? 0.28 : 0,
      legM = L.pl ? fabric(L.pl === 1 ? L.pt : L.pl, 2, 2) : L.leg,
      slM = L.ps ? fabric(L.pt, 2, 2) : L.sl,
      foM = L.ps ? slM : L.fore,
      sang = new T.Color(L.shoe).getHSL({}).l > 0.5,
      deGiay = sang ? 0x6a5a6c : 0xf4eee6; // giày sáng thì đế sẫm và ngược lại
    const leg = z => {
      const a = grp(tilt, 0, 0, z);
      add(a, cap(0.135, 0.4), legM, [0, -0.27, 0]);
      const k = grp(a, 0, -0.54, 0);
      add(k, cap(0.105, 0.42), legM, [0, -0.27, 0]);
      if (L.santa) add(k, tor(0.115, 0.045), '#fff', [0, -0.42, 0], [PI / 2, 0, 0]);
      const f = grp(k, 0, -0.54, 0);
      add(f, cap(0.095, 0.17), L.shoe, [0.07, -0.01, 0], [0, 0, PI / 2]);
      add(f, cap(0.1, 0.18), deGiay, [0.072, -0.075, 0], [0, 0, PI / 2], [0.36, 1, 1.02]); // đế giày
      return { a, k, f };
    };
    const lF = leg(0.13),
      lB = leg(-0.13),
      torso = grp(tilt),
      chest = grp(torso),
      head = grp(torso, 0.02, 0.9, 0);
    bodyOf(chest, id, L);
    const face = headOf(head, id, L);
    const arm = z => {
      const a = grp(torso, 0.02, 0.77, z + Math.sign(z) * wide),
        rolled = !L.fit && ['nhatminh', 'moon', 'tiendao', 'vit'].includes(id);
      add(a, SP, slM, [0, 0, 0], null, [0.125, 0.125, 0.12]);
      add(a, cap(0.1, 0.3), slM, [0, -0.21, 0]);
      if (rolled) add(a, tor(0.095, 0.028), L.sl, [0, -0.36, 0], [PI / 2, 0, 0]);
      const e = grp(a, 0, -0.42, 0);
      add(e, cap(0.08, 0.28), foM, [0, -0.19, 0]);
      if (L.santa) add(e, tor(0.085, 0.04), '#fff', [0, -0.32, 0], [PI / 2, 0, 0]);
      if (!L.fit && (id === 'pe' || id === 'linhdau'))
        add(e, tor(0.085, 0.035), id === 'pe' ? '#fff' : '#e2cbb0', [0, -0.32, 0], [PI / 2, 0, 0]);
      const h = grp(e, 0, -0.42, 0);
      add(h, SP, L.skin, [0, 0, 0], null, [0.1, 0.105, 0.088]);
      for (let i = 0; i < 4; i++) // bốn ngón nắm lại
        add(h, SP, L.skin, [0.055, -0.062, (i - 1.5) * 0.043], [0, 0, 0.5], [0.05, 0.058, 0.026]);
      add(h, SP, L.skin, [0.085, 0.012, -Math.sign(z) * 0.045], [Math.sign(z) * 0.5, 0, 0.2], [0.032, 0.058, 0.03]); // ngón cái
      const v = grp(h);
      for (const k of [-1, 1]) add(v, cap(0.028, 0.17), L.skin, [0, -0.17, k * 0.055], [k * -0.35, 0, 0]);
      v.visible = false;
      return { a, e, h, v };
    };
    const aF = arm(0.3),
      aB = arm(-0.3);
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
    if (id === 'namtuan') {
      add(aF.h, slab(0.13, 0.2, 0.06, 0.03), 0x4d2f26, [0.05, -0.12, 0], [0, 0, 0]);
      add(aF.h, SP, glow(L.chieu ? 0xffe04a : 0x8ffff2), [0.05, -0.25, 0], null, [0.04, 0.04, 0.04], false);
    }
    bakeNode(root, 0);
    const own = [];
    root.traverse(m => {
      if (!m.isMesh || m.userData.ol) return;
      own.push(m.material);
      if (m.material.isMeshToonMaterial) chatNguoi(m.material);
    });
    const ols = [];
    root.traverse(m => {
      if (m.userData.ol) ols.push(m);
    });
    return {
      cao: L.hat || L.vit || L.chum || L.mien || L.sungrong ? 0.92 : id === 'tiendao' ? 0.95 : L.bui || id === 'moon' || id === 'namtuan' ? 0.85 : 0.78, // chỗ đặt đồ bựa đội đầu
      root, tilt, torso, chest, head, face, lF, lB, aF, aB, own, ols, ghost: 0, a: null, yaw: null, raise: 0
    };
  }
  const hipY = a => {
    const l = (t, s) => Math.cos(t) * 0.54 + Math.cos(s) * 0.54 + 0.11;
    return Math.max(
      0.26,
      Math.max(l(a[5], a[6]), l(a[7], a[8])) * Math.max(0, Math.cos(a[9])) + Math.abs(Math.sin(a[9])) * 0.34
    );
  };
  function pose(f, a, x, y, dir, o) {
    f.root.position.set(x, y + hipY(a), 0);
    f.root.rotation.y = f.yaw + (o.spin || 0);
    f.tilt.rotation.z = -a[9];
    f.torso.rotation.z = -a[0];
    f.chest.rotation.y = -dir * 0.28;
    f.head.rotation.set(0, -dir * 0.42, a[0] * 0.6);
    const arm = (m, u, l, s) => {
      m.a.rotation.set(s * f.raise, 0, u + a[0]);
      m.e.rotation.z = l - u;
      m.v.visible = !!o.vee;
    };
    arm(f.aF, a[1], a[2], 1);
    arm(f.aB, a[3], a[4], -1);
    const leg = (m, t, s) => {
      m.a.rotation.z = t;
      m.k.rotation.z = s - t;
      m.f.rotation.z = -s * 0.25;
    };
    leg(f.lF, a[5], a[6]);
    leg(f.lB, a[7], a[8]);
    const M = o.mood;
    f.face.hurt.visible = M === 'hurt';
    f.face.ok.visible = M !== 'hurt';
    f.face.yell.visible = M === 'yell' || M === 'hurt';
    f.face.calm.visible = M === 'ok';
    if (f.head.ears)
      f.head.ears.forEach((e, i) => {
        e.rotation.z = Math.sin(tt.now * 0.09 + i) * 0.08 + (M === 'hurt' ? 0.7 : 0);
      });
    const g = o.alpha || 0;
    if (g !== f.ghost) {
      f.ghost = g;
      for (const m of f.own) {
        if (m.userData.t === undefined) {
          m.userData.t = m.transparent;
          m.userData.o = m.opacity;
        }
        m.transparent = g ? true : m.userData.t;
        m.opacity = g ? g * m.userData.o : m.userData.o;
        m.needsUpdate = true;
      }
      f.ols.forEach(q => {
        q.visible = !g;
      });
    }
  }

  Object.assign(G.Ve3, { build, pose });
})(window);
