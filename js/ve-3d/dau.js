// Vẽ 3D: ghép thành cái đầu; kính và mặt nạ (mắt miệng ở mat.js, tóc ở toc.js, mũ ở mu.js)
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, TAM: C, glow, SP, BX, cyl, tor, add, grp, danMat, hinhDau, tocOf, muOf } = G.Ve3;
  const F = C[0] + 0.345, // mặt trước của đầu
    Y = C[1];

  function kinhOf(h, L) {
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
  function matNaOf(h, L) {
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

  // Võ sĩ quay mặt về +X, tay/chân phải ở +Z. Trả về bốn nhóm biểu cảm để pose() bật tắt
  function headOf(h, id, L) {
    add(h, cyl(0.1, 0.11, 0.2), L.skin, [0, 0, 0]);
    add(h, hinhDau(), L.skin, C);
    for (const z of [-0.34, 0.34]) add(h, SP, L.skin, [C[0] - 0.02, C[1] - 0.03, z], null, [0.07, 0.1, 0.05]);
    const ok = grp(h),
      hurt = grp(h),
      yell = grp(h),
      calm = grp(h);
    if (L.soNguoi) {
      // đầu lâu: hốc mắt to, lỗ mũi, hàm răng nhe
      const N = glow(0x1b1020);
      for (const k of [-1, 1]) add(h, SP, N, [F - 0.025, Y + 0.02, k * 0.135], [0, k * -0.3, 0], [0.04, 0.1, 0.09], false);
      for (const k of [-1, 1]) add(h, SP, N, [F + 0.0, Y - 0.105, k * 0.022], [k * 0.3, 0, 0], [0.02, 0.035, 0.014], false);
      add(h, BX, N, [F - 0.035, Y - 0.215, 0], null, [0.06, 0.016, 0.26], false);
      for (let i = -3; i < 4; i++) add(h, BX, N, [F - 0.035 - Math.abs(i) * 0.004, Y - 0.215, i * 0.04], null, [0.06, 0.085, 0.01], false);
    } else if (L.deoMatNa) matNaOf(h, L);
    else {
      for (const [g, ten] of [
        [ok, 'ok'],
        [hurt, 'hurt'],
        [yell, 'yell'],
        [calm, 'calm']
      ])
        danMat(g, id, L.mat, ten);
      if (L.kinh) kinhOf(h, L);
    }
    tocOf(h, L);
    muOf(h, L);
    return { ok, hurt, yell, calm };
  }

  Object.assign(G.Ve3, { headOf });
})(window);
