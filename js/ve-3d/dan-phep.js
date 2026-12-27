// Vẽ 3D: khối đạn là phép, thú, lửa, điện
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    T, PI, glow, SP, BX, cyl, cap, tor, add, grp, banhRang, MK, tiaSet, duoiLua
  } = G.Ve3;

  // Phép, thú, lửa, điện; không khớp gì thì là lốc xoáy. Trả về false nếu k không thuộc nhóm này
  function khoiPhep(k, g) {
    if (k === 'rong') {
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
    } else if (k === 'ghost') {
      // hồn ma: đầu tròn, tà áo, mắt sáng
      add(g, SP, glow(0xb9a4ff, 0.3), [0, 0, 0], null, [0.55, 0.62, 0.45], false);
      add(g, SP, 0x5a3cb0, [0, 0.12, 0], null, [0.36, 0.38, 0.34]);
      add(g, cyl(0.35, 0.42, 0.42), 0x5a3cb0, [0, -0.12, 0]);
      for (let i = 0; i < 5; i++) add(g, SP, 0x5a3cb0, [(i - 2) * 0.17, -0.36, 0.1], null, [0.1, 0.14, 0.2]);
      for (const x of [-0.13, 0.13]) add(g, SP, glow(0xf0e6ff), [x, 0.16, 0.32], null, [0.075, 0.11, 0.05], false);
      add(g, SP, glow(0x1a0f38), [0, -0.06, 0.34], null, [0.06, 0.09, 0.04], false);
    } else if (k === 'vitcon') {
      const v = MK.vitcon();
      v.scale.setScalar(1.25);
      g.add(v);
    } else if (k === 'paw') {
      // bàn chân mèo giậm xuống: bàn chân lông cam, đệm thịt hồng
      add(g, SP, 0xffa552, [0, 0, 0], null, [0.62, 0.42, 0.45]);
      add(g, cyl(0.36, 0.46, 1.5), 0xffa552, [0, 0.85, -0.05]);
      for (const y of [0.75, 1.15]) add(g, cyl(0.42, 0.44, 0.14), 0xe27a2a, [0, y, -0.05], null, null, false);
      for (const x of [-0.45, -0.16, 0.16, 0.45]) {
        add(g, SP, 0xffa552, [x, -0.2, 0.3], null, [0.18, 0.2, 0.2]);
        add(g, SP, glow(0xff8fb4), [x, -0.24, 0.48], null, [0.09, 0.1, 0.05], false);
      }
      add(g, SP, glow(0xff8fb4), [0, 0.08, 0.42], null, [0.25, 0.17, 0.07], false);
    } else if (k === 'bow') {
      for (const q of [-1, 1]) {
        add(g, SP, 0xff6f9f, [q * 0.29, 0, 0], [0, 0, q * 0.4], [0.3, 0.21, 0.14]);
        add(g, SP, 0xd23a72, [q * 0.3, 0, 0.09], [0, 0, q * 0.4], [0.15, 0.09, 0.08], false);
        add(g, cap(0.06, 0.3), 0xff6f9f, [q * 0.13, -0.28, 0], [0, 0, q * 0.45]);
      }
      add(g, SP, 0xffd05c, [0, 0, 0.06], null, [0.13, 0.13, 0.13]);
    } else if (k === 'trang') {
      // vầng trăng khuyết
      const s = new T.Shape();
      s.absarc(0, 0, 0.42, 0.75, PI * 2 - 0.75, false);
      s.quadraticCurveTo(-0.76, 0, 0.42 * Math.cos(0.75), 0.42 * Math.sin(0.75));
      add(
        g,
        new T.ExtrudeGeometry(s, { depth: 0.08, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 20 }),
        glow(0xffe27a),
        [0, 0, -0.04]
      );
      add(g, SP, glow(0xffd84a, 0.25), [0, 0, 0], null, [0.55, 0.55, 0.2], false);
    } else if (k === 'namdam') {
      // nắm đấm cao su kéo dài, bốn ngón nắm
      add(g, SP, 0xecba92, [0, 0, 0], null, [0.3, 0.27, 0.25]);
      for (let i = 0; i < 4; i++) add(g, SP, 0xecba92, [0.2, 0.17 - i * 0.115, 0.03], null, [0.13, 0.068, 0.2]);
      add(g, SP, 0xecba92, [0.12, -0.05, 0.25], [0, 0, 0.5], [0.15, 0.07, 0.07]);
      add(g, cyl(0.13, 0.17, 0.7), 0xecba92, [-0.52, 0, 0], [0, 0, PI / 2]);
      add(g, cyl(0.2, 0.2, 0.12), 0xd3222e, [-0.86, 0, 0], [0, 0, PI / 2]);
    } else if (k === 'boro') {
      // cầu lửa đặc, đuôi lửa dài
      add(g, SP, glow(0xff4a1e, 0.45), [0, 0, 0], null, [0.42, 0.42, 0.42], false);
      add(g, SP, glow(0xff9a2e), [0, 0, 0], null, [0.32, 0.32, 0.32], false);
      add(g, SP, glow(0xfff0a0), [0.04, 0, 0.12], null, [0.21, 0.21, 0.21], false);
      g.duoi = duoiLua(g, 0.32);
    } else if (k === 'maydien') {
      // đám mây giông và tia sét
      for (const [x, y, r] of [
        [-0.3, 0.3, 0.22],
        [0, 0.4, 0.3],
        [0.3, 0.3, 0.23],
        [0, 0.24, 0.26]
      ])
        add(g, SP, 0x5a5f7a, [x, y, 0], null, [r, r * 0.85, r]);
      g.set = [0, 1].map(i => {
        const t = tiaSet(g, 0.85, 0.05);
        t.rotation.z = PI / 2;
        t.position.set(i * 0.16 - 0.08, -0.3, 0.05);
        return t;
      });
    } else if (k === 'bantay') {
      // bàn tay mở, cánh hoa quanh cổ tay
      add(g, SP, 0xf3c6a6, [0, 0, 0], null, [0.2, 0.22, 0.1]);
      for (let i = 0; i < 4; i++) add(g, cap(0.05, 0.22), 0xf3c6a6, [(i - 1.5) * 0.105, 0.3 - Math.abs(i - 1.5) * 0.04, 0], [0, 0, (1.5 - i) * 0.12]);
      add(g, cap(0.052, 0.15), 0xf3c6a6, [0.24, 0.05, 0], [0, 0, -0.8]);
      for (let i = 0; i < 6; i++) add(g, SP, i % 2 ? 0xff8fb4 : 0xd48bff, [Math.cos(i * 1.05) * 0.2, -0.28, Math.sin(i * 1.05) * 0.2], null, [0.12, 0.05, 0.12]);
    } else if (k === 'honam') {
      // hồn ma trắng của Perona: đầu tròn, mắt to, lưỡi thè, đuôi nhỏ, hai tay ngắn
      add(g, SP, 0xffffff, [0, 0.08, 0], null, [0.34, 0.36, 0.3]);
      for (const [x, y, r] of [[-0.02, -0.1, 0.32], [-0.06, -0.25, 0.26], [-0.13, -0.38, 0.19], [-0.23, -0.48, 0.13], [-0.34, -0.53, 0.08]])
        add(g, SP, 0xffffff, [x, y, 0], null, [r, r * 0.9, r * 0.85]);
      for (const q of [-1, 1]) {
        add(g, SP, 0xffffff, [q * 0.34, -0.06, 0.06], [0, 0, q * 0.9], [0.07, 0.15, 0.07]);
        add(g, SP, glow(0x1b1020), [q * 0.12, 0.17, 0.27], null, [0.06, 0.085, 0.04], false);
      }
      add(g, SP, glow(0x1b1020), [0, -0.03, 0.29], null, [0.13, 0.055, 0.04], false);
      add(g, SP, 0xff6f91, [0.03, -0.12, 0.31], [0.3, 0, 0], [0.06, 0.12, 0.03], false);
    } else if (k === 'bot') {
      // chùm bong bóng xà phòng
      for (const [x, y, z, r] of [[0, 0, 0, 0.27], [-0.3, 0.14, 0.05, 0.17], [-0.24, -0.2, 0.08, 0.14], [0.2, 0.26, -0.05, 0.12], [-0.5, -0.04, 0, 0.09]]) {
        add(g, SP, glow(0xffd9ee, 0.45), [x, y, z], null, [r, r, r], false);
        add(g, tor(r, 0.014), glow(0xffffff, 0.9), [x, y, z], null, null, false);
        add(g, SP, glow(0xffffff), [x - r * 0.4, y + r * 0.45, z + r * 0.75], null, [r * 0.2, r * 0.14, 0.02], false);
      }
    } else if (k === 'locbot') {
      // lốc bọt xà phòng: bong bóng xoáy thành phễu, dưới nhỏ trên to; g.children[i] là một bong bóng
      for (let i = 0; i < 26; i++) {
        const r = 0.1 + (i / 26) * 0.11 + (i % 3) * 0.035,
          m = grp(g, 0, 0, 0);
        add(m, SP, glow([0xffc4e2, 0xbfe9ff, 0xffffff][i % 3], 0.5), [0, 0, 0], null, [r, r, r], false);
        add(m, tor(r, 0.013), glow(0xffffff, 0.95), [0, 0, 0], null, null, false);
        add(m, SP, glow(0xffffff), [-r * 0.4, r * 0.45, r * 0.75], null, [r * 0.22, r * 0.15, 0.02], false);
      }
      // đám bọt dưới chân lốc
      for (let i = 0; i < 9; i++) add(g, SP, 0xffffff, [Math.cos(i * 0.7) * 0.34, -1.22 + (i % 2) * 0.06, Math.sin(i * 0.7) * 0.3], null, [0.17, 0.13, 0.16], false);
    } else if (k === 'chanto') {
      // bàn chân khổng lồ mọc từ trên trời, mũi chân hướng +X
      const da = 0xf3c6a6;
      add(g, SP, da, [0.1, -0.75, 0], null, [1.05, 0.34, 0.48]);
      add(g, SP, da, [-0.62, -0.62, 0], null, [0.42, 0.46, 0.42]);
      add(g, cyl(0.42, 0.34, 1.9), da, [-0.62, 0.45, 0]);
      for (let i = 0; i < 5; i++) add(g, SP, da, [1.06 - i * 0.05, -0.82, 0.36 - i * 0.18], null, [0.22 - i * 0.02, 0.17 - i * 0.012, 0.11]);
      for (let i = 0; i < 9; i++) add(g, SP, i % 2 ? 0xff8fb4 : 0xd48bff, [-0.62 + Math.cos(i * 0.7) * 0.46, 1.35, Math.sin(i * 0.7) * 0.46], null, [0.2, 0.08, 0.2]);
    } else if (k === 'coca') {
      add(g, cyl(0.13, 0.13, 0.3), 0x5a2418, [0, -0.08, 0]);
      add(g, cyl(0.05, 0.13, 0.16), 0x5a2418, [0, 0.15, 0]);
      add(g, cyl(0.05, 0.05, 0.12), 0x5a2418, [0, 0.28, 0]);
      add(g, cyl(0.137, 0.137, 0.13), 0xe01f2e, [0, -0.08, 0], null, null, false);
      add(g, cyl(0.06, 0.06, 0.05), 0xffd23c, [0, 0.36, 0]);
    } else if (k === 'nuoc') {
      // khối nước hình cá mập: thân, vây lưng, đuôi
      add(g, SP, glow(0x8fdcff, 0.35), [0, 0, 0], null, [0.5, 0.36, 0.34], false);
      add(g, SP, 0x3fa0ff, [0, 0, 0], null, [0.4, 0.24, 0.23]);
      add(g, new T.ConeGeometry(0.12, 0.28, 4), 0x3fa0ff, [-0.05, 0.3, 0], [0, 0, 0.4], [1, 1, 0.4]);
      for (const q of [-1, 1]) {
        add(g, new T.ConeGeometry(0.09, 0.3, 4), 0x3fa0ff, [-0.46, q * 0.12, 0], [0, 0, q > 0 ? 0.7 : 2.44], [1, 1, 0.4]);
        add(g, SP, glow(0xffffff), [0.26, 0.07, q * 0.17], null, [0.05, 0.05, 0.03], false);
      }
    } else if (k === 'zzz') {
      // tiếng ngáy: ba chữ Z to dần
      g.z = [
        [-0.42, -0.5, 0.36, 0x9db4e6],
        [-0.1, -0.05, 0.56, 0xc4d2ff],
        [0.3, 0.5, 0.8, 0xffffff]
      ].map(([x, y, c, mau]) => {
        const z = grp(g, x, y, 0);
        for (const q of [-1, 1]) add(z, BX, mau, [0, (q * c) / 2, 0], null, [c * 0.8, c * 0.2, 0.16]);
        add(z, BX, mau, [0, 0, 0], [0, 0, 0.9], [c * 0.98, c * 0.19, 0.15]);
        return z;
      });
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
    return true;
  }

  Object.assign(G.Ve3, {
    khoiPhep
  });
})(window);
