// Vẽ 3D: tóc, mặt, kính, mũ
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, mat, glow, SP, BX, cyl, cap, tor, add, grp } = G.Ve3;

  // ---------- võ sĩ: mặt trước hướng +X, tay/chân phải ở +Z ----------
  function headOf(h, id, L) {
    const C = [0.02, 0.36, 0],
      hair = (g, p, r, s, c = L.hair) => add(h, g, mat(c, { side: T.DoubleSide }), p, r, s),
      ball = (x, y, z, r, c, s) =>
        add(h, SP, c || L.hair, [C[0] + x, C[1] + y, C[2] + z], null, s ? s.map(k => k * r) : [r, r, r]);
    add(h, cyl(0.1, 0.11, 0.2), L.skin, [0, 0, 0]);
    add(h, SP, L.skin, C, null, [0.35, 0.38, 0.34]);
    add(h, SP, L.skin, [C[0] + 0.06, C[1] - 0.16, 0], null, [0.25, 0.21, 0.24]);
    for (const z of [-0.34, 0.34]) add(h, SP, L.skin, [C[0] - 0.02, C[1] - 0.03, z], null, [0.07, 0.1, 0.05]);
    const ok = grp(h),
      hurt = grp(h),
      yell = grp(h),
      calm = grp(h),
      F = C[0] + 0.345,
      Y = C[1];
    if (id !== 'vit') {
      for (const k of [-1, 1]) {
        const z = k * 0.135;
        add(ok, SP, glow(0x1b1020), [F - 0.02, Y - 0.01, z], null, [0.03, 0.066, 0.046], false);
        add(ok, SP, glow(0xffffff), [F + 0.005, Y + 0.018, z + 0.015], null, [0.012, 0.02, 0.016], false);
        for (const q of [-1, 1])
          add(
            hurt,
            BX,
            glow(0x1b1020),
            [F, Y - 0.01 + q * 0.025, z],
            [q * k * 0.6, 0, 0],
            [0.02, 0.022, 0.1],
            false
          );
        add(h, BX, glow(0x1b1020), [F - 0.025, Y + 0.115, z], [-k * 0.18, 0, 0], [0.03, 0.026, 0.13], false);
      }
      add(h, SP, L.skin, [F + 0.005, Y - 0.08, 0], null, [0.04, 0.035, 0.035], false);
      add(
        calm,
        tor(0.055, 0.012, PI),
        glow(0x5a1c28),
        [F - 0.03, Y - (id === 'daxay' ? 0.215 : 0.16), 0],
        [0, PI / 2, 0].map((v, i) => (i === 0 && id !== 'daxay' ? PI : v)),
        null,
        false
      );
      add(yell, SP, glow(0x7a1c2a), [F - 0.045, Y - 0.19, 0], null, [0.03, 0.065, 0.08], false);
      if (['nhatminh', 'linhdau', 'pe', 'urin', 'den'].includes(id))
        for (const z of [-0.2, 0.2])
          add(h, SP, glow(0xff8f98, 0.55), [F - 0.085, Y - 0.1, z], null, [0.02, 0.035, 0.05], false);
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
      add(h, SP, mn, [F - 0.06, Y - 0.02, 0], null, [0.13, 0.43, 0.3]);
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
    // tóc
    const shell = (tilt, len, k = 1) =>
      hair(new T.SphereGeometry(0.395, 28, 14, 0, PI * 2, 0, len), C, [0, 0, tilt], [1, 1.02 * k, 0.98]);
    const lock = (x, y, z, r, s) => add(h, cap(0.06, 0.2), L.hair, [C[0] + x, C[1] + y, z], r, s);
    if (id === 'daxay') {
      shell(0.55, 1.6);
      for (const z of [-0.2, -0.07, 0.07, 0.2]) lock(0.3, 0.17, z, [z * 1.5, 0, 0.5], [1, 0.9, 1.1]);
      for (const z of [-0.29, 0.29]) lock(-0.08, -0.14, z, [0, 0, 0], [1.6, 1.6, 1]);
      add(h, SP, L.hair, [-0.18, 0.14, 0], null, [0.2, 0.26, 0.3]);
    }
    if (id === 'vit') {
      shell(0.35, 1.55);
      add(h, SP, L.hair, [-0.14, 0.28, 0], null, [0.22, 0.26, 0.32]);
    }
    if (['nhatminh', 'linhdau', 'urin', 'den'].includes(id)) {
      shell(0.55, 1.62);
      const wv = id === 'linhdau' || id === 'den',
        dai = L.ngan ? 2 : 4; // số tầng tóc từ trên xuống
      for (const z of [-0.3, 0.3])
        for (let i = 0; i < dai; i++)
          add(
            h,
            SP,
            L.hair,
            [
              -0.02 - i * 0.035 + (wv && i % 2 ? 0.05 : 0),
              0.26 - i * 0.17,
              z * (1 + (wv && i % 2 ? 0.12 : 0.02))
            ],
            null,
            [0.12, 0.17, 0.09]
          );
      if (L.ngan)
        for (const z of [-1, 1]) {
          add(h, SP, L.hair, [0.02, 0, z * 0.37], [z * 0.5, 0, 0], [0.14, 0.12, 0.1]); // đuôi tóc vểnh ra ngoài
          add(h, SP, L.hair, [-0.2, 0.0, z * 0.22], null, [0.16, 0.13, 0.17]);
        }
      for (let i = 0; i < dai; i++)
        add(h, SP, L.hair, [-0.2 - (wv && i % 2 ? 0.05 : 0), 0.24 - i * 0.17, 0], null, [0.16, 0.18, 0.28]);
      if (wv) for (const z of [-0.18, -0.06, 0.06, 0.18]) lock(0.3, 0.18, z, [z, 0, 0.35], [1, 0.85, 1.15]);
      else for (const k of [-1, 1]) lock(0.24, 0.24, k * 0.15, [k * 1, 0, 0.6], [1, 1.1, 1]);
    }
    if (id === 'nhatminh')
      h.ears = [-0.15, 0.15].map(z => {
        const e = grp(h, -0.04, 0.72, z);
        e.rotation.x = z * 1.5;
        add(e, cap(0.085, 0.36), 0xa08b84, [0, 0.22, 0], null, [0.7, 1, 1]);
        add(e, cap(0.05, 0.3), 0xff8fb4, [0.04, 0.22, 0], null, [0.6, 1, 1], false);
        return e;
      });
    if (id === 'namtuan') {
      shell(0.5, 1.45);
      // mái rẽ ngôi lệch, vuốt cao dần về một bên (đội mũ thì ép xuống)
      for (let i = 0; i < 5 && !L.hat; i++)
        add(
          h,
          SP,
          L.hair,
          [0.17 - i * 0.012, 0.6 + i * 0.03, -0.2 + i * 0.105],
          [0.35, 0, 0.45],
          [0.17, 0.09 + i * 0.012, 0.1]
        );
      if (!L.hat) add(h, SP, L.hair, [-0.06, 0.68, 0.06], null, [0.26, 0.1, 0.26]);
    }
    if (id === 'moon') {
      shell(0.5, 1.5);
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4,
          r = 0.1 + (i % 5) * 0.055;
        ball(Math.cos(a) * r - 0.02, 0.33 - r * 0.28, Math.sin(a) * r, 0.13);
      }
    }
    if (id === 'tiendao') {
      shell(0.55, 1.6);
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4,
          r = 0.08 + (i % 6) * 0.055;
        add(
          h,
          new T.ConeGeometry(0.12, 0.3, 7),
          L.hair,
          [Math.cos(a) * r, C[1] + 0.36 - r * 0.5, Math.sin(a) * r],
          [Math.sin(a) * r * 3, 0, -Math.cos(a) * r * 3]
        );
        if (L.ngon && i % 2 === 0) {
          const e = grp(h, Math.cos(a) * r, C[1] + 0.36 - r * 0.5, Math.sin(a) * r);
          e.rotation.set(Math.sin(a) * r * 3, 0, -Math.cos(a) * r * 3);
          add(e, new T.ConeGeometry(0.062, 0.15, 7), L.ngon, [0, 0.085, 0], null, null, false);
        }
      }
      for (const z of [-0.2, -0.07, 0.07, 0.2]) lock(0.31, 0.16, z, [z * 2, 0, 0.4], [1, 0.7, 1.1]);
      for (const z of [-0.2, 0, 0.2]) lock(-0.28, -0.16, z, [0, 0, -0.1], [1.3, 1.3, 1.3]);
    }
    if (id === 'pe')
      for (let i = 0; i < 46; i++) {
        const y = 1 - (i / 46) * 1.5,
          r = Math.sqrt(1 - y * y),
          a = i * 2.4,
          x = Math.cos(a) * r,
          z = Math.sin(a) * r;
        if (x > 0.35 && y < 0.62) continue;
        const lo = y < 0.35;
        ball(
          x * 0.36 - 0.04,
          y * 0.37 + 0.02,
          z * 0.38,
          0.1 + (i % 3) * 0.014,
          lo || i % 4 === 0 ? L.hair : '#8a5230'
        );
      }
    // băng đô, tai mèo, búi tóc: ẩn khi đội mũ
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
    if (L.bui && !L.hat)
      for (const k of [-1, 1]) {
        add(h, SP, L.hair, [-0.06, 0.76, k * 0.25], null, [0.155, 0.15, 0.155]);
        add(h, tor(0.105, 0.035), L.bui, [-0.05, 0.655, k * 0.215], [PI / 2 + k * 0.35, 0, 0], null, false);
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
