// Vẽ 3D: khối đạn là đồ vật
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    T, PI, ramp, glow, SP, BX, cyl, cap, tor, add, grp, slab, giftBox, pillowOf, tex, tiaSet, duoiLua
  } = G.Ve3;

  // Đồ vật ném được. Trả về false nếu k không thuộc nhóm này
  function khoiDoVat(k, g) {
    if (k === 'hopchay') {
      add(g, BX, 0x3a2a22, [0, 0, 0], null, [0.52, 0.42, 0.44]);
      add(g, BX, 0xffc81e, [0, 0, 0], null, [0.12, 0.43, 0.45]);
      for (const [x, y, h] of [[-0.14, 0.34, 0.34], [0.05, 0.42, 0.5], [0.2, 0.32, 0.3]]) add(g, new T.ConeGeometry(0.11, h, 8), glow(0xff7a1e), [x, y, 0], null, null, false);
      g.duoi = duoiLua(g, 0.26);
    } else if (k === 'goi') {
      // bong bóng réo tên đòi nợ
      const t = tex(256, 160, c => {
        c.fillStyle = '#fff';
        c.beginPath();
        c.ellipse(128, 70, 120, 66, 0, 0, PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(70, 118);
        c.lineTo(46, 158);
        c.lineTo(124, 130);
        c.fill();
        c.fillStyle = '#c0303c';
        c.font = '900 46px "Arial Black",Arial';
        c.textAlign = 'center';
        c.fillText('TRẢ NỢ!', 128, 92);
      });
      add(g, new T.PlaneGeometry(1.9, 1.19), new T.MeshBasicMaterial({ map: t, transparent: true }), [0, 0.7, 0.6], null, null, false);
    } else if (k === 'sono') {
      // cuốn sổ nợ khổng lồ
      add(g, BX, 0x2f8a6a, [0, 0, 0], null, [1.9, 2.2, 0.5]);
      add(g, BX, 0xfff6df, [0.06, 0, 0], null, [1.84, 2.06, 0.54]);
      add(g, BX, 0x2f8a6a, [0, 0, 0.29], null, [1.9, 2.2, 0.06]);
      add(g, BX, 0x1f5f48, [-0.93, 0, 0], null, [0.18, 2.24, 0.66]);
      const t = tex(256, 256, c => {
        c.fillStyle = '#fff6df';
        c.fillRect(0, 0, 256, 256);
        c.fillStyle = '#c0303c';
        c.font = '900 84px "Arial Black",Arial';
        c.textAlign = 'center';
        c.fillText('SỔ', 128, 112);
        c.fillText('NỢ', 128, 206);
      });
      add(g, new T.PlaneGeometry(1.3, 1.3), new T.MeshBasicMaterial({ map: t }), [0.05, 0, 0.33], null, null, false);
    } else if (k === 'ghe') {
      // ghế nhựa đỏ
      add(g, slab(0.56, 0.12, 0.56, 0.05), 0xe0303c, [0, 0.2, 0]);
      for (const x of [-0.22, 0.22])
        for (const z of [-0.22, 0.22]) add(g, cap(0.05, 0.42), 0xc4222e, [x * 1.15, -0.09, z * 1.15], [-z * 0.5, 0, x * 0.5]);
      add(g, SP, glow(0x7a1018), [0, 0.265, 0], null, [0.09, 0.012, 0.09], false);
    } else if (k === 'goihang' || k === 'bom') {
      // thùng các-tông dán băng keo; bom thì to và có ngòi
      const s = k === 'bom' ? 1.35 : 0.68;
      g.hop = grp(g);
      add(g.hop, BX, 0xc99a5c, [0, 0, 0], null, [s, s * 0.78, s * 0.8]);
      add(g.hop, BX, 0xf2dfae, [0, 0, 0], null, [s * 0.2, s * 0.8, s * 0.82], false);
      add(g.hop, BX, 0xf2dfae, [0, s * 0.395, 0], null, [s * 1.01, 0.02, s * 0.18], false);
      if (k === 'bom') {
        add(g.hop, cyl(0.04, 0.04, 0.34), 0x2a2430, [s * 0.25, s * 0.55, 0], [0, 0, -0.4]);
        g.lua = add(g, SP, glow(0xffd23c), [s * 0.32, s * 0.7, 0], null, [0.13, 0.13, 0.13], false);
        g.no = add(g, SP, glow(0xff8a2e, 0.55), [0, 0, 0], null, [1.3, 1.3, 1.3], false);
      }
    } else if (k === 'saovang') {
      // ngôi sao đánh giá năm cánh
      const s = new T.Shape();
      for (let i = 0; i < 10; i++) {
        const a = (i * PI) / 5,
          r = i % 2 ? 0.25 : 0.58;
        s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r);
      }
      add(g, new T.ExtrudeGeometry(s, { depth: 0.14, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }), 0xffc81e, [0, 0, -0.07]);
      add(g, SP, glow(0xffd84a, 0.25), [0, 0, 0], null, [0.62, 0.62, 0.25], false);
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
    } else if (k === 'setdien') g.set = [tiaSet(g, 1.25, 0.075), tiaSet(g, 1.25, 0.075)];
    else if (k === 'ngocrong') {
      g.bong = grp(g);
      add(g.bong, SP, 0xff9a1c, [0, 0, 0], null, [0.28, 0.28, 0.28]);
      for (const z of [-0.262, 0.262])
        for (let i = 0; i < 5; i++) {
          const a = (i * PI * 2) / 5;
          add(
            g.bong,
            new T.ConeGeometry(0.045, 0.15, 3),
            glow(0xd3202e),
            [Math.cos(a) * 0.05, Math.sin(a) * 0.05, z],
            [0, 0, a - PI / 2],
            [1, 1, 0.5],
            false
          );
        }
      g.duoi = duoiLua(g, 0.28);
    } else return false;
    return true;
  }

  Object.assign(G.Ve3, {
    khoiDoVat
  });
})(window);
