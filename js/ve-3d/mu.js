// Vẽ 3D: mũ, tai, sừng, băng đô
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, TAM: C, mat, glow, SP, BX, cyl, cap, tor, add, grp } = G.Ve3;

  function muOf(h, L) {
    if (L.taiTho)
      h.ears = [-0.15, 0.15].map(z => {
        const e = grp(h, -0.04, 0.72, z);
        e.rotation.x = z * 1.5;
        add(e, cap(0.085, 0.36), L.taiTho[0] || 0xa08b84, [0, 0.22, 0], null, [0.7, 1, 1]);
        add(e, cap(0.05, 0.3), L.taiTho[1] || 0xff8fb4, [0.04, 0.22, 0], null, [0.6, 1, 1], false);
        return e;
      });
    // băng đô, tai mèo: ẩn khi đội mũ
    if (L.bang && !L.hat)
      add(
        h,
        new T.CylinderGeometry(0.385, 0.41, 0.085, 28, 1, true),
        mat(L.bang, { side: T.DoubleSide }),
        [C[0], C[1] + 0.17, 0],
        [0, 0, 0.12]
      );
    if (L.tai && !L.hat)
      for (const k of [-1, 1]) {
        const e = grp(h, -0.02, 0.7, k * 0.22);
        e.rotation.x = k * 0.3;
        add(e, new T.ConeGeometry(0.13, 0.27, 4), L.hair, [0, 0.08, 0], null, [0.55, 1, 1]);
        add(e, new T.ConeGeometry(0.08, 0.17, 4), L.tai, [0.045, 0.06, 0], null, [0.5, 1, 1], false);
      }
    if (L.hat === 'xo') {
      // xô úp ngược làm mũ người tuyết
      const g = grp(h, C[0] - 0.04, C[1] + 0.36, 0);
      g.rotation.z = 0.16;
      add(g, cyl(0.24, 0.37, 0.38), 0x4f8fe8, [0, 0.05, 0]);
      add(g, tor(0.37, 0.035), 0x2a5fb0, [0, -0.14, 0], [PI / 2, 0, 0]);
      add(g, tor(0.3, 0.016, PI), 0xc9d2de, [0, -0.02, 0], [0, PI / 2, 0]);
    }
    if (L.hat === 'muNgu') {
      // mũ ngủ chóp dài đổ ra sau, quả bông
      add(h, cyl(0.17, 0.4, 0.32), 0x8a4a24, [C[0] - 0.06, C[1] + 0.34, 0], [0, 0, 0.3]);
      add(h, new T.ConeGeometry(0.18, 0.5, 14), 0x8a4a24, [C[0] - 0.36, C[1] + 0.46, 0], [0, 0, 1.75]);
      add(h, tor(0.39, 0.055), 0x6fc3d8, [C[0] - 0.02, C[1] + 0.21, 0], [PI / 2, 0.3, 0]);
      add(h, SP, 0x6fc3d8, [C[0] - 0.63, C[1] + 0.4, 0], null, [0.1, 0.1, 0.1]);
    }
    if (L.saoDinh) {
      const s = new T.Shape();
      for (let i = 0; i < 10; i++) s[i ? 'lineTo' : 'moveTo'](Math.sin(i * 0.6283) * (i % 2 ? 0.09 : 0.21), Math.cos(i * 0.6283) * (i % 2 ? 0.09 : 0.21));
      add(h, new T.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }), 0xffd23c, [C[0] - 0.03, C[1] + 0.68, 0], [0, PI / 2 - 0.4, 0]);
    }
    if (L.chupTai) {
      add(h, tor(0.4, 0.035, PI), 0x3a3644, [C[0] - 0.03, C[1], 0], [0, PI / 2, 0]);
      for (const k of [-1, 1]) add(h, SP, L.chupTai, [C[0] - 0.03, C[1] - 0.02, k * 0.4], null, [0.16, 0.17, 0.1]);
    }
    if (L.noTo) {
      for (const k of [-1, 1]) add(h, SP, L.noTo, [C[0] - 0.02, C[1] + 0.45, k * 0.2], [k * 0.5, 0, 0], [0.1, 0.13, 0.21]);
      add(h, SP, 0xffd23c, [C[0] + 0.03, C[1] + 0.43, 0], null, [0.09, 0.09, 0.09]);
    }
    if (L.tiara) {
      // vương miện pha lê thấp phía trước
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.36;
        add(h, new T.SphereGeometry(1, 4, 2), L.tiara, [C[0] + Math.cos(a) * 0.31, C[1] + 0.33 + (2 - Math.abs(i)) * 0.03, Math.sin(a) * 0.32], [0, -a, 0], [0.04, 0.15 - Math.abs(i) * 0.035, 0.055]);
      }
    }
    if (L.vuongChau) {
      // vương miện kết trân châu
      const g = grp(h, C[0] - 0.01, C[1] + 0.37, 0);
      add(g, tor(0.27, 0.03), L.vuongChau, [0, 0, 0], [PI / 2, 0, 0]);
      add(g, tor(0.21, 0.025), L.vuongChau, [0, 0.11, 0], [PI / 2, 0, 0]);
      for (let i = 0; i < 9; i++) add(g, SP, 0x3a1c14, [Math.cos(i * 0.698) * 0.25, 0.07, Math.sin(i * 0.698) * 0.25], null, [0.062, 0.062, 0.062]);
      add(g, SP, 0xff5fa2, [0, 0.24, 0], null, [0.09, 0.11, 0.09]);
    }
    if (L.vongLa) {
      // vòng lá nhựa ruồi trên tóc
      for (let i = 0; i < 16; i++) {
        const a = i * 0.3927;
        add(h, SP, i % 2 ? 0x2f8a4c : 0x1f6a38, [C[0] + Math.cos(a) * 0.37, C[1] + 0.3, Math.sin(a) * 0.38], [0, -a, 0.4], [0.1, 0.045, 0.065]);
        if (i % 5 === 0) add(h, SP, 0xd3222e, [C[0] + Math.cos(a) * 0.41, C[1] + 0.32, Math.sin(a) * 0.42], null, [0.05, 0.05, 0.05]);
      }
    }
    if (L.cayNon) {
      // cây thông tí hon cắm trên mũ bảo hiểm
      add(h, new T.ConeGeometry(0.14, 0.2, 10), 0x2f8a4c, [C[0] - 0.02, C[1] + 0.62, 0]);
      add(h, new T.ConeGeometry(0.1, 0.17, 10), 0x2f8a4c, [C[0] - 0.02, C[1] + 0.73, 0]);
      add(h, SP, glow(0xffd23c), [C[0] - 0.02, C[1] + 0.83, 0], null, [0.04, 0.04, 0.04], false);
    }
    if (L.hat === 'yeutinh') {
      // mũ yêu tinh: chóp xanh cong, vành đỏ, quả chuông
      const g = grp(h, C[0] - 0.04, C[1] + 0.24, 0);
      g.rotation.z = 0.2;
      add(g, new T.ConeGeometry(0.39, 0.62, 24), 0x2f9c4a, [0, 0.27, 0]);
      add(g, tor(0.375, 0.055), 0xd3222e, [0, 0, 0], [PI / 2, 0, 0]);
      add(g, SP, 0xffd23c, [0, 0.62, 0], null, [0.085, 0.085, 0.085]);
      for (const k of [-1, 1]) add(h, new T.ConeGeometry(0.07, 0.24, 8), L.skin, [C[0] - 0.02, C[1] + 0.02, k * 0.42], [k * 1.15, 0, 0]);
    }
    if (L.rauNoel) {
      // râu và ria trắng xù
      for (const [x, y, z, r] of [[0.27, -0.27, 0, 0.17], [0.25, -0.22, 0.16, 0.13], [0.25, -0.22, -0.16, 0.13], [0.2, -0.13, 0.29, 0.09], [0.2, -0.13, -0.29, 0.09], [0.26, -0.43, 0.06, 0.11], [0.26, -0.43, -0.06, 0.11], [0.25, -0.55, 0, 0.08]])
        add(h, SP, 0xfdfdff, [C[0] + x, C[1] + y, z], null, [r * 0.85, r, r]);
      for (const k of [-1, 1]) add(h, cap(0.035, 0.11), 0xffffff, [C[0] + 0.39, C[1] - 0.13, k * 0.08], [k * 1.2, 0, 0]);
    }
    if (L.muiCaRot) add(h, new T.ConeGeometry(0.065, 0.34, 10), 0xff8a24, [C[0] + 0.5, C[1] - 0.06, 0], [0, 0, -PI / 2]);
    if (L.haoQuang) add(h, tor(0.25, 0.032), glow(L.haoQuang), [C[0] - 0.02, C[1] + 0.62, 0], [PI / 2, 0.15, 0], null, false);
    if (L.hat === 'baohiem') {
      // mũ bảo hiểm nửa đầu, đội hơi lệch, quai dưới cằm
      const g = grp(h, C[0] - 0.02, C[1] + 0.13, 0);
      g.rotation.z = 0.14;
      g.rotation.x = 0.08;
      add(g, new T.SphereGeometry(0.43, 28, 14, 0, PI * 2, 0, PI / 2), mat(L.non, { side: T.DoubleSide }), [0, 0, 0], null, [1.02, 0.98, 1]);
      add(g, tor(0.43, 0.028), 0x22202a, [0, 0, 0], [PI / 2, 0, 0]);
      add(g, BX, 0x22202a, [0.45, 0.02, 0], [0, 0, -0.15], [0.16, 0.035, 0.42]);
      add(g, SP, 0xffffff, [0, 0.42, 0], null, [0.2, 0.025, 0.07], false);
      for (const k of [-1, 1]) add(h, cap(0.014, 0.4), 0x22202a, [C[0] + 0.07, C[1] - 0.12, k * 0.37], [k * 0.14, 0, 0.25], null, false);
    }
    if (L.hat === 'cunhan') {
      // mũ tốt nghiệp: đế, tấm vuông, tua vàng
      const g = grp(h, C[0] - 0.02, C[1] + 0.3, 0);
      g.rotation.z = 0.08;
      add(g, cyl(0.33, 0.37, 0.24), 0x1d2030, [0, 0, 0]);
      add(g, BX, 0x2b3048, [0, 0.15, 0], [0, PI / 4, 0], [0.8, 0.055, 0.8]);
      add(g, SP, 0xffd23c, [0, 0.19, 0], null, [0.045, 0.035, 0.045]);
      add(g, cap(0.014, 0.4), 0xffd23c, [0.12, 0.19, 0.2], [PI / 2, 0, -0.55], null, false);
      add(g, cap(0.014, 0.2), 0xffd23c, [0.24, 0.06, 0.41], null, null, false);
      add(g, cyl(0.02, 0.05, 0.14), 0xffd23c, [0.24, -0.1, 0.41]);
    }
    if (L.hat === 'rom') {
      // mũ rơm: vành rộng, chóp tròn, dải băng đỏ
      const g = grp(h, C[0] - 0.05, C[1] + 0.2, 0);
      g.rotation.z = 0.16;
      add(g, cyl(0.62, 0.66, 0.035), 0xf0c85a, [0, 0, 0]);
      add(g, tor(0.64, 0.024), 0xd9a83c, [0, 0, 0], [PI / 2, 0, 0], null, false);
      add(g, new T.SphereGeometry(1, 26, 14, 0, PI * 2, 0, PI / 2), 0xf0c85a, [0, 0.04, 0], null, [0.43, 0.36, 0.43]);
      add(g, cyl(0.425, 0.44, 0.1), 0xd3222e, [0, 0.075, 0]);
    }
    if (L.hat === 'chop') {
      // mũ chóp; đội trên tóc xù thì cao hơn
      const xu = L.toc === 'afro',
        g = grp(h, C[0] - (xu ? 0.1 : 0.04), C[1] + (xu ? 0.58 : 0.25), 0);
      g.rotation.z = 0.1;
      add(g, cyl(0.52, 0.52, 0.04), 0x1b1822, [0, 0, 0]);
      add(g, cyl(0.38, 0.35, 0.5), 0x1b1822, [0, 0.26, 0]);
      add(g, cyl(0.362, 0.358, 0.11), L.dai, [0, 0.085, 0]);
    }
    if (L.vuongNho) {
      // vương miện nhỏ có chữ thập đen
      const g = grp(h, C[0] - 0.02, C[1] + 0.42, 0);
      add(g, cyl(0.16, 0.13, 0.12), L.vuongNho, [0, 0, 0]);
      for (let i = 0; i < 5; i++) add(g, new T.ConeGeometry(0.05, 0.13, 8), L.vuongNho, [Math.cos(i * 1.257) * 0.13, 0.11, Math.sin(i * 1.257) * 0.13]);
      add(g, BX, 0x1b1822, [0, 0.21, 0], null, [0.035, 0.18, 0.035]);
      add(g, BX, 0x1b1822, [0, 0.23, 0], null, [0.035, 0.035, 0.12]);
    }
    if (L.sungTo)
      for (const k of [-1, 1]) {
        // sừng to mọc hai bên, cong vút lên
        const m = L.sungTo;
        add(h, cyl(0.085, 0.11, 0.26), m, [C[0] - 0.02, C[1] + 0.27, k * 0.42], [k * 1.1, 0, 0]);
        add(h, cyl(0.062, 0.088, 0.3), m, [C[0] - 0.0, C[1] + 0.45, k * 0.565], [k * 0.3, 0, -0.1]);
        add(h, new T.ConeGeometry(0.064, 0.36, 14), m, [C[0] + 0.03, C[1] + 0.76, k * 0.57], [k * -0.25, 0, -0.12]);
      }
    if (L.rau === 'rong') {
      // ria dài chảy xuống ngực, chòm râu nhọn dưới cằm
      for (const k of [-1, 1]) {
        add(h, cap(0.03, 0.14), L.hair, [C[0] + 0.355, C[1] - 0.135, k * 0.1], [k * 1.25, 0, 0]);
        add(h, cap(0.026, 0.24), L.hair, [C[0] + 0.35, C[1] - 0.29, k * 0.2], [k * -0.18, 0, 0]);
        add(h, new T.ConeGeometry(0.028, 0.3, 8), L.hair, [C[0] + 0.36, C[1] - 0.56, k * 0.235], [PI, 0, 0]);
      }
      for (const [z, d] of [[0, 0.34], [-0.07, 0.24], [0.07, 0.24]])
        add(h, new T.ConeGeometry(0.055, d, 8), L.hair, [C[0] + 0.24, C[1] - 0.38 - d / 3, z], [PI, 0, -0.2]);
    }
    if (L.rau === 'jinbe') {
      // tóc mai vàng như ngọn lửa, chòm râu dưới cằm
      for (const k of [-1, 1])
        for (const [y, d, r] of [[0.0, 0.26, 0.5], [-0.13, 0.24, 0.95], [-0.24, 0.2, 1.4]])
          add(h, new T.ConeGeometry(0.075, d, 8), 0xffc83c, [C[0] + 0.05, C[1] + y, k * 0.38], [k * r, 0, 0.2]);
      add(h, SP, L.hair, [C[0] + 0.25, C[1] - 0.38, 0], [0, 0, 0.4], [0.06, 0.12, 0.07]);
    }
    if (L.muiTo) add(h, SP, L.skin, [C[0] + 0.375, C[1] - 0.07, 0], null, [0.075, 0.07, 0.095]);
    if (L.muiHong) add(h, SP, L.muiHong, [C[0] + 0.362, C[1] - 0.06, 0], null, [0.03, 0.026, 0.04], false);
    if (L.kinhTran)
      for (const k of [-1, 1]) {
        // kính đẩy lên trán
        add(h, tor(0.1, 0.026), 0x2a2430, [C[0] + 0.36, C[1] + 0.27, k * 0.125], [0, PI / 2 - k * 0.25, 0.35]);
        add(h, SP, L.kinhTran, [C[0] + 0.355, C[1] + 0.27, k * 0.125], [0, -k * 0.25, 0.35], [0.025, 0.095, 0.095], false);
      }
    if (L.nanh)
      for (const k of [-1, 1])
        add(h, new T.ConeGeometry(0.035, 0.15, 8), 0xffffff, [C[0] + 0.33, C[1] - 0.17, k * 0.13], [k * -0.1, 0, -0.1]);
    if (L.seo === 'ma') add(h, BX, 0x8a3a34, [C[0] + 0.325, C[1] - 0.11, -0.15], [0, 0.3, 0], [0.02, 0.018, 0.1], false);
    if (L.seo === 'set')
      // sẹo tia sét vắt qua mắt trái
      for (const [y, z, r] of [[0.15, -0.2, 0.7], [0.06, -0.17, -0.6], [-0.06, -0.21, 0.7]])
        add(h, BX, 0x274a78, [C[0] + 0.305, C[1] + y, z], [r, 0.5, 0], [0.025, 0.13, 0.022], false);
    if (L.sungrong)
      for (const k of [-1, 1]) {
        // sừng rồng hai đốt, cong ra sau, có nhánh
        add(h, cyl(0.045, 0.075, 0.34), L.sungrong, [C[0] - 0.02, C[1] + 0.44, k * 0.2], [k * 0.45, 0, 0.35]);
        add(
          h,
          new T.ConeGeometry(0.047, 0.34, 10),
          L.sungrong,
          [C[0] - 0.17, C[1] + 0.71, k * 0.31],
          [k * 0.3, 0, 0.75]
        );
        add(
          h,
          new T.ConeGeometry(0.035, 0.18, 8),
          L.sungrong,
          [C[0] + 0.0, C[1] + 0.65, k * 0.31],
          [k * 0.5, 0, -0.35]
        );
      }
    if (L.mien) {
      // vương miện băng: vòng đế và bảy mũi, mũi trước trán cao nhất
      const g = grp(h, C[0], C[1] + 0.27, 0);
      g.rotation.z = 0.1;
      add(g, tor(0.34, 0.035), '#ffffff', [0, 0, 0], [PI / 2, 0, 0]);
      for (let i = 0; i < 7; i++) {
        const a = (i * PI * 2) / 7,
          cao = i === 0 ? 0.42 : i === 1 || i === 6 ? 0.33 : 0.24;
        add(
          g,
          new T.ConeGeometry(0.085, cao, 4),
          L.mien,
          [Math.cos(a) * 0.35, cao / 2, Math.sin(a) * 0.35],
          [Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2]
        );
      }
    }
    if (L.chum) {
      // mũ trùm: vỏ hở mặt, chóp nhọn đổ ra sau
      const c = mat(L.chum, { side: T.DoubleSide });
      add(h, new T.SphereGeometry(0.53, 26, 14, 0, PI * 2, 0, 1.75), c, [C[0] - 0.03, C[1] + 0.04, 0], [0, 0, 0.62]);
      add(h, new T.ConeGeometry(0.3, 0.55, 16), L.chum, [C[0] - 0.3, C[1] + 0.38, 0], [0, 0, 0.95]);
      add(h, SP, L.chum, [C[0] - 0.16, C[1] - 0.3, 0], null, [0.3, 0.2, 0.36]);
    }
    if (L.vit) {
      // mũ con vịt: vỏ lông hở mặt, mỏ chìa trên trán, mắt to, chỏm lông
      const [long, mo] = L.vit,
        c = mat(long, { side: T.DoubleSide });
      add(h, new T.SphereGeometry(0.5, 26, 14, 0, PI * 2, 0, 1.7), c, [C[0] - 0.05, C[1] + 0.03, 0], [0, 0, 0.6]);
      add(h, SP, long, [C[0] - 0.16, C[1] - 0.28, 0], null, [0.3, 0.2, 0.36]);
      add(h, SP, mo, [C[0] + 0.45, C[1] + 0.36, 0], [0, 0, 0.12], [0.25, 0.055, 0.2]);
      add(h, SP, mo, [C[0] + 0.4, C[1] + 0.29, 0], [0, 0, -0.1], [0.19, 0.04, 0.16]);
      for (const k of [-1, 1]) {
        add(h, SP, 0xffffff, [C[0] + 0.23, C[1] + 0.51, k * 0.19], null, [0.1, 0.12, 0.1]);
        add(h, SP, glow(0x1b1020), [C[0] + 0.315, C[1] + 0.52, k * 0.2], null, [0.035, 0.06, 0.05], false);
        add(h, SP, 0xff9a8a, [C[0] + 0.22, C[1] + 0.3, k * 0.37], null, [0.07, 0.05, 0.04], false);
      }
      for (const [x, r] of [
        [0.02, -0.25],
        [-0.06, 0.25],
        [-0.14, 0.75]
      ])
        add(h, SP, long, [C[0] + x, C[1] + 0.6, 0], [0, 0, r], [0.045, 0.15, 0.045]);
    }
    // mũ, bịt mắt
    if (L.mask) {
      add(h, SP, L.mask, [C[0] + 0.3, C[1] + 0.2, 0], [0, 0, 0.5], [0.1, 0.085, 0.3]);
      add(h, tor(0.4, 0.022), L.mask, [C[0] - 0.02, C[1] + 0.16, 0], [PI / 2, 0.16, 0], null, false);
    }
    if (L.hat === 'santa') {
      const x = C[0] - 0.03,
        y = C[1] + 0.06;
      add(
        h,
        new T.SphereGeometry(L.toc === 'bong' ? 0.5 : 0.45, 26, 12, 0, PI * 2, 0, 1.35),
        mat(L.top, { side: T.DoubleSide }),
        [x, y, 0],
        [0, 0, 0.25]
      );
      add(h, tor(0.43, 0.07), 0xffffff, [x - 0.024, y + 0.093, 0], [PI / 2, 0.25, 0]);
      add(h, new T.ConeGeometry(0.24, 0.55, 16), L.top, [x - 0.3, y + 0.42, 0], [0, 0, 1.15]);
      add(h, SP, 0xffffff, [x - 0.57, y + 0.53, 0], null, [0.11, 0.11, 0.11]);
    }
    if (L.hat === 'sung') {
      for (const k of [-1, 1]) {
        add(h, cap(0.032, 0.34), 0x7a4a28, [C[0] - 0.02, C[1] + 0.55, k * 0.23], [k * 0.35, 0, 0]);
        add(h, cap(0.026, 0.15), 0x7a4a28, [C[0], C[1] + 0.56, k * 0.34], [k * 1.1, 0, 0]);
        add(h, cap(0.026, 0.12), 0x7a4a28, [C[0] + 0.06, C[1] + 0.68, k * 0.27], [0, 0, -0.7]);
      }
      add(h, SP, 0xf0323c, [C[0] + 0.345 + 0.03, C[1] - 0.07, 0], null, [0.055, 0.055, 0.055]);
    }
  }

  Object.assign(G.Ve3, { muOf });
})(window);
