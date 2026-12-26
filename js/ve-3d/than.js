// Vẽ 3D: thân áo
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, mat, glow, SP, BX, cyl, cap, tor, add, grp, tex, slab, fabric, AO_GOC } = G.Ve3;

  // bánh răng nằm trong mặt phẳng XY, bán kính r
  function banhRang(g, r, c) {
    add(g, tor(r * 0.66, r * 0.15), c, [0, 0, 0], null, [1, 1, 0.8]);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      add(
        g,
        BX,
        c,
        [Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88, 0],
        [0, 0, a],
        [r * 0.26, r * 0.28, r * 0.24]
      );
    }
  }

  // Đôi cánh dơi xoè sau lưng: màng khoét răng cưa và ba xương phát sáng
  function canhDoi(b, [mang, xuong]) {
    const s = new T.Shape();
    s.moveTo(0, 0.1);
    s.quadraticCurveTo(0.3, 0.75, 1.05, 0.95);
    s.quadraticCurveTo(1.3, 0.45, 1.3, -0.15);
    s.quadraticCurveTo(1.08, 0.12, 0.9, -0.35);
    s.quadraticCurveTo(0.7, 0.0, 0.5, -0.4);
    s.quadraticCurveTo(0.35, -0.1, 0, -0.25);
    const g = new T.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: false, curveSegments: 8 });
    for (const k of [-1, 1]) {
      const w = grp(b, -0.24, 0.58, k * 0.1);
      w.rotation.y = k > 0 ? -PI / 2 - 0.5 : PI / 2 + 0.5;
      add(w, g, mat(mang, { side: T.DoubleSide }));
      for (const [x, y] of [
        [1.05, 0.95],
        [1.3, -0.15],
        [0.9, -0.35]
      ]) {
        const l = Math.hypot(x, y - 0.1);
        add(
          w,
          cap(0.022, l),
          glow(xuong),
          [x / 2, (y + 0.1) / 2, 0.015],
          [0, 0, Math.atan2(y - 0.1, x) - PI / 2],
          null,
          false
        );
      }
    }
  }

  // Trang phục theo thông số (fit): cổ áo, hoạ tiết, cánh, áo choàng, chữ in…
  function theoThongSo(b, L, trunk) {
    trunk(L.pt ? fabric(L.pt, 4, 2) : L.top);
    const n = L.nkc || L.top;
    if (L.rang) {
      const g = grp(b, -0.2, 0.52, 0);
      banhRang(g, 0.58, L.rang);
    }
    if (L.choang) {
      add(
        b,
        new T.CylinderGeometry(0.3, 0.6, 1.3, 24, 1, true, PI * 0.95, PI * 1.1),
        mat(L.choang, { side: T.DoubleSide }),
        [-0.05, 0.16, 0]
      );
      add(b, tor(0.22, 0.065), L.coChoang || '#ffffff', [-0.02, 0.82, 0], [PI / 2, 0, 0]);
    }
    if (L.hoNguc) {
      // áo mở: ngực trần giữa hai vạt áo
      add(b, SP, L.skin, [0.065, 0.45, 0], null, [0.195, 0.52, 0.17], false);
      for (const k of [-1, 1]) add(b, cap(0.022, 0.6), n, [0.2, 0.42, k * 0.165], [k * 0.1, 0, 0], null, false);
    }
    if (L.seoX)
      for (const k of [-1, 1]) add(b, cap(0.017, 0.19), 0xb0604a, [0.262, 0.5, 0], [k * 0.8, 0, 0], null, false);
    if (L.soMi) {
      // sơ mi và cà vạt lộ giữa hai ve áo vest
      add(b, SP, L.soMi[0], [0.06, 0.62, 0], null, [0.19, 0.29, 0.13], false);
      for (const k of [-1, 1]) {
        add(b, cap(0.03, 0.34), L.top, [0.225, 0.6, k * 0.115], [k * 0.42, 0, 0.1]);
        add(b, BX, L.soMi[0], [0.14, 0.86, k * 0.07], [k * 0.6, 0, 0.5], [0.05, 0.07, 0.12]);
      }
      add(b, BX, L.soMi[1], [0.24, 0.6, 0], [0, 0, -0.05], [0.03, 0.34, 0.075]);
      add(b, SP, L.soMi[1], [0.215, 0.8, 0], null, [0.04, 0.045, 0.05]);
      for (const y of [0.26, 0.12]) add(b, SP, 0x3a3644, [0.2, y, 0.03], null, [0.02, 0.022, 0.022], false);
    }
    if (L.khan) {
      add(b, tor(0.165, 0.065), L.khan, [0.01, 0.87, 0], [PI / 2, 0, 0]);
      add(b, slab(0.05, 0.36, 0.11, 0.02), L.khan, [0.25, 0.66, 0.1], [0.12, 0, 0.1]);
    }
    if (L.chuong) {
      add(b, tor(0.14, 0.022), 0xd3222e, [0.01, 0.86, 0], [PI / 2, 0, 0], null, false);
      add(b, SP, 0xffc81e, [0.2, 0.77, 0], null, [0.075, 0.08, 0.075]);
      add(b, SP, 0x7a5a10, [0.27, 0.74, 0], null, [0.015, 0.02, 0.035], false);
    }
    if (L.denNhay) {
      // dây đèn quấn quanh người, bóng nhiều màu
      for (let i = 0; i < 30; i++) {
        const u = i / 30,
          a = u * PI * 5.4;
        add(b, SP, glow([0xff3b4e, 0xffd23c, 0x4fd0ff, 0x7dff6a][i % 4]), [Math.cos(a) * 0.255, 0.06 + u * 0.74, Math.sin(a) * 0.295], null, [0.034, 0.034, 0.034], false);
      }
      add(b, new T.ConeGeometry(0.09, 0.14, 5), 0xffd23c, [0.25, 0.76, 0], [0, 0, -0.5]);
    }
    if (L.tuiQua) {
      // bao quà vác sau lưng, miệng buộc dây, ló hộp quà
      add(b, SP, L.tuiQua, [-0.45, 0.42, 0], null, [0.31, 0.38, 0.33]);
      add(b, cyl(0.1, 0.16, 0.16), L.tuiQua, [-0.4, 0.82, 0], [0, 0, -0.25]);
      add(b, tor(0.11, 0.028), 0xffd23c, [-0.42, 0.77, 0], [PI / 2, -0.25, 0], null, false);
      add(b, BX, 0xffd84a, [-0.44, 0.94, 0.05], [0.3, 0.5, 0.2], [0.15, 0.15, 0.15]);
      for (const k of [-1, 1]) add(b, cap(0.022, 0.5), 0x5a3a22, [0.17, 0.55, k * 0.17], [0, 0, 0.12], null, false);
    }
    if (L.hopLung) {
      // hộp quà đeo lưng, thắt nơ
      add(b, BX, L.hopLung, [-0.43, 0.46, 0], null, [0.36, 0.46, 0.48]);
      add(b, BX, 0xffd84a, [-0.43, 0.46, 0], null, [0.375, 0.47, 0.1], false);
      for (const k of [-1, 1]) add(b, SP, 0xffd84a, [-0.43, 0.74, k * 0.11], [k * 0.6, 0, 0], [0.07, 0.07, 0.13]);
    }
    if (L.coDua) {
      // cờ đua ca rô cắm sau lưng
      add(b, cyl(0.02, 0.02, 1.1), 0x3a3644, [-0.34, 0.9, 0.2], [0, 0, 0.35]);
      for (let i = 0; i < 12; i++) add(b, BX, (i + Math.floor(i / 4)) % 2 ? 0xffffff : 0x1b1822, [-0.62 - (i % 4) * 0.12, 1.38 - Math.floor(i / 4) * 0.12, 0.2], null, [0.12, 0.12, 0.02], false);
    }
    if (L.tapDe) {
      // tạp dề: yếm trước ngực, dây đeo cổ, thân dưới xoè và túi
      add(b, slab(0.05, 0.3, 0.26, 0.02), L.tapDe, [0.235, 0.45, 0]);
      // thân dưới là tấm cong ôm nửa trước người
      add(b, new T.CylinderGeometry(0.245, 0.31, 0.44, 24, 1, true, PI / 2 - 1.05, 2.1), mat(L.tapDe, { side: T.DoubleSide }), [0, 0.0, 0], null, [0.98, 1, 1.12]);
      add(b, slab(0.025, 0.12, 0.19, 0.01), 0xfff0c8, [0.285, -0.03, 0], [0, 0, 0.14], null, false);
      for (const k of [-1, 1]) add(b, cap(0.018, 0.28), L.tapDe, [0.19, 0.71, k * 0.11], [k * -0.25, 0, 0.35], null, false);
      add(b, tor(0.235, 0.025), L.tapDe, [0, 0.22, 0], [PI / 2, 0, 0], [0.95, 1.12, 1], false);
    }
    if (L.thung) {
      // thùng giao hàng đeo sau lưng
      add(b, slab(0.34, 0.6, 0.54, 0.05), L.thung, [-0.43, 0.48, 0]);
      add(b, slab(0.37, 0.1, 0.57, 0.02), 0x16202a, [-0.43, 0.77, 0]);
      add(b, BX, 0xffd23c, [-0.43, 0.42, 0], null, [0.36, 0.09, 0.56], false);
      for (const k of [-1, 1]) add(b, cap(0.025, 0.5), 0x16202a, [0.17, 0.55, k * 0.17], [0, 0, 0.12], null, false);
    }
    if (L.vayN) {
      // váy: màu, độ dài, viền
      const [mau, dai = 0.42, vien] = L.vayN,
        r = 0.26 + dai * 0.34;
      add(b, new T.CylinderGeometry(0.235, r, dai, 28, 1, true), mat(mau, { side: T.DoubleSide }), [0, 0.09 - dai / 2, 0], null, [0.9, 1, 1.05]);
      if (vien) add(b, tor(r, 0.03), vien, [0, 0.09 - dai, 0], [PI / 2, 0, 0], [0.9, 1.05, 1]);
    }
    if (L.aoVai) {
      // áo choàng ngắn ngang vai, viền và nơ
      add(b, new T.CylinderGeometry(0.17, 0.4, 0.36, 28, 1, true), mat(L.aoVai[0], { side: T.DoubleSide }), [0, 0.72, 0], null, [0.88, 1, 1.08]);
      add(b, tor(0.4, 0.022), L.aoVai[1], [0, 0.54, 0], [PI / 2, 0, 0], [0.88, 1.08, 1], false);
      for (const k of [-1, 1]) add(b, SP, L.aoVai[1], [0.24, 0.82, k * 0.07], [k * 0.5, 0, 0], [0.03, 0.05, 0.075]);
    }
    if (L.duoi) for (const [x, y, z, r] of [[-0.33, 0.04, 0, 0.17], [-0.42, 0.12, 0.07, 0.11], [-0.43, 0.0, -0.07, 0.11]]) add(b, SP, L.duoi, [x, y, z], null, [r, r, r]);
    if (L.dayXich) for (let i = 0; i < 9; i++) {
      // dây chuyền to bản vòng trước ngực
      const a = (i / 8 - 0.5) * 2.5;
      add(b, tor(0.036, 0.015), L.dayXich, [0.2 + Math.cos(a) * 0.045, 0.74 - Math.cos(a) * 0.14, Math.sin(a) * 0.17], [0, PI / 2, i], null, false);
    }
    if (L.that) {
      // khăn thắt lưng, đuôi khăn thả bên hông
      add(b, tor(0.232, 0.05), L.that, [0, 0.0, 0], [PI / 2, 0, 0], [0.84, 1.12, 1.2]);
      for (const x of [0, 0.09]) add(b, cap(0.04, 0.24), L.that, [0.06 + x, -0.16, 0.27], [-0.2, 0, x * 3]);
    }
    if (L.kiem)
      {
        // vỏ kiếm gậy đeo bên hông
        const g = grp(b, -0.08, -0.02, 0.3);
        g.rotation.z = 1.05;
        add(g, cyl(0.03, 0.036, 0.95), 0x5a2a8a, [0, -0.3, 0]);
        add(g, tor(0.05, 0.016), 0xffd05c, [0, 0.18, 0], [PI / 2, 0, 0], null, false);
      }
    if (L.canh) canhDoi(b, L.canh);
    if (L.vit) {
      // thân vịt tròn, bụng nhạt, đuôi vểnh
      add(b, SP, L.vit[0], [-0.02, 0.3, 0], null, [0.36, 0.47, 0.4]);
      add(b, SP, L.vit[2], [0.09, 0.28, 0], null, [0.29, 0.37, 0.3], false);
      for (const [y, r] of [
        [0.1, 0.9],
        [0.2, 0.5]
      ])
        add(b, new T.ConeGeometry(0.13, 0.42, 10), L.vit[0], [-0.42, y + 0.05, 0], [0, 0, r], [1, 1, 1.3]);
    }
    if (L.nk === 'hood') {
      add(b, tor(0.2, 0.075), n, [-0.05, 0.84, 0], [PI / 2, -0.3, 0]);
      add(b, SP, n, [-0.2, 0.74, 0], null, [0.13, 0.17, 0.23]);
      add(b, SP, n, [0.13, 0.18, 0], null, [0.09, 0.12, 0.19]);
      for (const z of [-0.07, 0.07]) add(b, cap(0.013, 0.17), '#fff', [0.215, 0.64, z], null, null, false);
    } else if (L.nk === 'turtle') add(b, cyl(0.135, 0.15, 0.15), n, [0.01, 0.92, 0]);
    else if (L.nk === 'collar')
      for (const k of [-1, 1]) add(b, BX, n, [0.15, 0.82, k * 0.09], [k * 0.7, 0, 0.5], [0.05, 0.06, 0.18]);
    else if (L.nk !== 'ko') add(b, tor(0.135, 0.032), n, [0, 0.87, 0], [PI / 2, 0, 0], null, false);
    if (L.pr) {
      const t = tex(128, 128, c => {
        c.translate(64, 64);
        c.fillStyle = L.pr;
        c.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i * PI) / 5 - PI / 2,
            r = i % 2 ? 26 : 60;
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.fill();
      });
      add(
        b,
        new T.PlaneGeometry(0.26, 0.26),
        new T.MeshBasicMaterial({ map: t, transparent: true }),
        [0.232, 0.5, 0],
        [0, PI / 2, 0],
        null,
        false
      );
    }
    if (L.chu) {
      const t = tex(256, 160, c => {
        c.fillStyle = L.chu[2];
        c.font = '900 66px "Arial Black",Arial';
        c.textAlign = 'center';
        c.fillText(L.chu[0], 128, 70, 240);
        c.fillText(L.chu[1], 128, 142, 240);
      });
      add(
        b,
        new T.PlaneGeometry(0.42, 0.26),
        new T.MeshBasicMaterial({ map: t, transparent: true }),
        [0.24, L.nk === 'hood' ? 0.43 : 0.5, 0], // áo hoodie: hạ chữ xuống giữa dây mũ và túi
        [0, PI / 2, 0],
        null,
        false
      );
    }
    if (L.btn)
      for (const y of [0.62, 0.42, 0.22, 0.04])
        add(b, SP, '#fff', [0.2 + (y > 0.5 ? 0.01 : -0.01), y, 0], null, [0.02, 0.024, 0.024], false);
    if (L.santa) {
      add(b, tor(0.235, 0.06), '#fff', [0, -0.05, 0], [PI / 2, 0, 0], [0.85, 1.12, 1]);
      add(b, tor(0.225, 0.04), 0x2a2028, [0, 0.2, 0], [PI / 2, 0, 0], [0.82, 1.12, 1]);
      add(b, BX, 0xffd05c, [0.215, 0.2, 0], null, [0.05, 0.11, 0.12]);
      add(b, cap(0.045, 0.42), '#fff', [0.19, 0.52, 0], [0, 0, -0.06], [0.7, 1, 1]);
    }
  }

  function bodyOf(b, L) {
    const prof = pts =>
        new T.LatheGeometry(
          pts.map(p => new T.Vector2(p[0], p[1])),
          26
        ),
      trunk = (c, k = 1) =>
        add(
          b,
          prof([
            [0, -0.08],
            [0.22 * k, -0.06],
            [0.235 * k, 0.1],
            [0.225 * k, 0.35],
            [0.28 * k, 0.62],
            [0.285 * k, 0.76],
            [0.2 * k, 0.87],
            [0.09, 0.92],
            [0, 0.92]
          ]),
          c,
          [0, 0, 0],
          null,
          [0.78, 1, 1.12]
        );
    const skirt = m =>
      add(b, new T.CylinderGeometry(0.23, 0.42, 0.48, 28, 1, true), m, [0, -0.13, 0], null, [0.9, 1, 1.05]);
    if (L.fit) theoThongSo(b, L, trunk);
    else AO_GOC[L.ao](b, L, trunk, skirt);
  }

  Object.assign(G.Ve3, { bodyOf, banhRang });
})(window);
