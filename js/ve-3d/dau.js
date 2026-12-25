// Vẽ 3D: đầu, kính, mũ (mắt miệng ở mat.js, tóc ở toc.js)
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, mat, glow, SP, BX, cyl, cap, tor, add, grp, danMat, hinhDau, tocOf } = G.Ve3;

  // ---------- võ sĩ: mặt trước hướng +X, tay/chân phải ở +Z ----------
  function headOf(h, id, L) {
    const C = [0.02, 0.36, 0];
    add(h, cyl(0.1, 0.11, 0.2), L.skin, [0, 0, 0]);
    add(h, hinhDau(), L.skin, C);
    for (const z of [-0.34, 0.34]) add(h, SP, L.skin, [C[0] - 0.02, C[1] - 0.03, z], null, [0.07, 0.1, 0.05]);
    const ok = grp(h),
      hurt = grp(h),
      yell = grp(h),
      calm = grp(h),
      F = C[0] + 0.345,
      Y = C[1];
    if (id !== 'vit') {
      for (const [g, ten] of [
        [ok, 'ok'],
        [hurt, 'hurt'],
        [yell, 'yell'],
        [calm, 'calm']
      ])
        danMat(g, id, ten, C);
      if (L.kinh) {
        const [kieu, mau] = L.kinh,
          m = glow(mau),
          nua = kieu === 'nua'; // gọng nửa: chỉ có viền trên
        for (const z of [-0.14, 0.14]) {
          if (kieu === 'tron') {
            add(h, tor(0.115, 0.014), m, [F + 0.03, Y, z], [0, PI / 2, 0], null, false);
            continue;
          }
          add(h, BX, m, [F + 0.03, Y + 0.075, z], null, [0.02, nua ? 0.03 : 0.024, 0.22], false);
          if (!nua) add(h, BX, m, [F + 0.03, Y - 0.075, z], null, [0.02, 0.016, 0.22], false);
          for (const q of [-0.105, 0.105])
            add(
              h,
              BX,
              m,
              [F + 0.03, Y + (nua ? 0.05 : 0), z + q],
              null,
              [0.02, nua ? 0.06 : 0.16, 0.016],
              false
            );
        }
        add(h, BX, m, [F + 0.035, Y + (nua ? 0.07 : 0.02), 0], null, [0.02, 0.02, 0.07], false);
        for (const z of [-0.3, 0.3])
          add(
            h,
            BX,
            m,
            [F - 0.15, Y + 0.03, z * 1.03],
            [0, z > 0 ? 0.32 : -0.32, 0],
            [0.34, 0.02, 0.015],
            false
          );
      }
    } else {
      const [mn, mt] = L.matNa || [0xf8f7fb, 0]; // mặt nạ, màu mắt phát sáng
      // đội mũ Noel thì mặt nạ thấp lại cho khỏi lòi qua mũ
      if (L.hat) add(h, SP, mn, [F - 0.06, Y - 0.09, 0], null, [0.13, 0.33, 0.3]);
      else add(h, SP, mn, [F - 0.06, Y - 0.02, 0], null, [0.13, 0.43, 0.3]);
      const V = glow(mt || 0x8a86b8),
        N = glow(0x1b1020);
      for (const z of [-0.125, 0.125]) {
        add(h, SP, N, [F + 0.055, Y + 0.02, z], null, mt ? [0.03, 0.065, 0.085] : [0.03, 0.04, 0.058], false);
        if (mt) add(h, SP, V, [F + 0.08, Y + 0.02, z], [z * 3, 0, 0], [0.025, 0.028, 0.06], false);
        add(
          h,
          new T.ConeGeometry(0.042, 0.17, 8),
          V,
          [F + 0.045, Y + 0.165, z],
          [0, 0, 0.16],
          [0.8, 1, 1],
          false
        );
        add(
          h,
          new T.ConeGeometry(0.042, 0.17, 8),
          V,
          [F + 0.045, Y - 0.15, z],
          [PI, 0, -0.16],
          [0.8, 1, 1],
          false
        );
      }
      add(h, BX, N, [F + 0.045, Y - 0.27, 0], null, [0.05, 0.024, 0.14], false);
    }
    tocOf(h, id, L);
    if (id === 'nhatminh')
      h.ears = [-0.15, 0.15].map(z => {
        const e = grp(h, -0.04, 0.72, z);
        e.rotation.x = z * 1.5;
        add(e, cap(0.085, 0.36), 0xa08b84, [0, 0.22, 0], null, [0.7, 1, 1]);
        add(e, cap(0.05, 0.3), 0xff8fb4, [0.04, 0.22, 0], null, [0.6, 1, 1], false);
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
        new T.SphereGeometry(id === 'moon' ? 0.5 : 0.45, 26, 12, 0, PI * 2, 0, 1.35),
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
      add(h, SP, 0xf0323c, [F + 0.03, Y - 0.07, 0], null, [0.055, 0.055, 0.055]);
    }
    return { ok, hurt, yell, calm };
  }

  Object.assign(G.Ve3, { headOf });
})(window);
