// Vẽ 3D: tóc. Mỗi lọn là một dải thuôn nhọn uốn theo đường cong, ôm theo đầu
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, mat, SP, tor, add, coarse, TAM } = G.Ve3;
  const C = TAM;

  // Điểm trên đầu: a góc quanh trục đứng (0 = trước mặt, dương = bên phải), e góc ngẩng, r độ phồng (1 = sát da)
  const o = (a, e, r) => [
    C[0] + Math.cos(e) * Math.cos(a) * 0.35 * r,
    C[1] + Math.sin(e) * 0.38 * r,
    Math.cos(e) * Math.sin(a) * 0.34 * r
  ];
  const cong = (P, t) => {
    let q = P;
    while (q.length > 1) q = q.slice(1).map((p, i) => p.map((v, k) => q[i][k] * (1 - t) + v * t));
    return q[0];
  };
  // Lọn tóc: P các điểm điều khiển từ gốc đến ngọn, w nửa bề rộng, d nửa bề dày, tu phần bắt đầu (0..1, dùng để nhuộm ngọn), gai = 1 thì nhọn đều từ gốc
  function hinhLon(P, w, d, tu = 0, gai = 0) {
    const n = coarse ? 7 : 12,
      m = coarse ? 6 : 10,
      pos = [],
      idx = [],
      t = new T.Vector3(),
      ra = new T.Vector3(),
      ng = new T.Vector3(),
      tam = new T.Vector3(...C);
    for (let i = 0; i <= n; i++) {
      const s = tu + ((1 - tu) * i) / n,
        p = new T.Vector3(...cong(P, s));
      t.set(...cong(P, Math.min(1, s + 0.02))).sub(new T.Vector3(...cong(P, Math.max(0, s - 0.02)))).normalize();
      ra.copy(p).sub(tam);
      ra.addScaledVector(t, -ra.dot(t));
      if (ra.lengthSq() < 1e-5) ra.set(1, 0, 0).addScaledVector(t, -t.x);
      ra.normalize();
      ng.crossVectors(t, ra);
      let k = s < 0.4 ? 0.55 + 0.45 * Math.sin((s / 0.4) * (PI / 2)) : Math.cos(((s - 0.4) / 0.6) * (PI / 2)) ** 0.75;
      if (gai) k = (1 - s) ** 0.8;
      if (!i) k = 0; // bịt kín gốc lọn
      for (let j = 0; j < m; j++) {
        const a = (j / m) * PI * 2;
        pos.push(
          p.x + (ng.x * Math.cos(a) * w + ra.x * Math.sin(a) * d) * k,
          p.y + (ng.y * Math.cos(a) * w + ra.y * Math.sin(a) * d) * k,
          p.z + (ng.z * Math.cos(a) * w + ra.z * Math.sin(a) * d) * k
        );
        if (i < n) {
          const x = i * m + j,
            y = i * m + ((j + 1) % m);
          idx.push(x, x + m, y, y, x + m, y + m);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function tocOf(h, L) {
    // userData.bong: phần tóc có vệt bóng chạy ngang (xem chatNguoi trong nguoi.js)
    const bong = m => ((m.userData.bong = 1), m),
      lon = (P, w = 0.075, d = 0.035, c = L.hair, tu, gai) => bong(add(h, hinhLon(P, w, d, tu, gai), c)),
      cuc = (p, s, c = L.hair, r) => bong(add(h, SP, c, p, r, s)),
      vo = (tilt, len, k = 1) =>
        bong(
          add(
            h,
            new T.SphereGeometry(0.395, coarse ? 28 : 44, coarse ? 14 : 22, 0, PI * 2, 0, len),
            mat(L.hair, { side: T.DoubleSide }),
            C,
            [0, 0, tilt],
            [1, 1.02 * k, 0.98]
          )
        ),
      hai = f => [-1, 1].forEach(f),
      mu = L.hat || L.chum || L.vit; // đội mũ: tóc trên đỉnh ép sát
    // mái thẳng: n lọn xoè đều, dài ngắn xen kẽ
    const mai = (n, thap = 0.3, rong = 0.95) => {
      for (let i = 0; i < n; i++) {
        const a = ((i / (n - 1)) * 2 - 1) * rong,
          e = thap + (i % 2 ? 0.1 : 0) - Math.abs(a) * 0.12;
        lon([o(a * 0.5, 1.2, 1.08), o(a * 0.85, 0.85, 1.24), o(a, 0.6, 1.24), o(a * 1.08, e, 1.17)], 0.085, 0.035);
      }
    };
    // mái rẽ ngôi giữa, vén sang hai bên
    const maiRe = () =>
      hai(k => {
        lon([o(k * 0.1, 1.2, 1.1), o(k * 0.3, 0.95, 1.26), o(k * 0.75, 0.7, 1.26), o(k * 1.15, 0.1, 1.18)], 0.1, 0.04);
        lon([o(k * 0.05, 1.15, 1.1), o(k * 0.15, 0.9, 1.22), o(k * 0.45, 0.65, 1.24), o(k * 0.72, 0.36, 1.18)], 0.075, 0.035);
        lon([o(k * 0.3, 1.2, 1.1), o(k * 0.7, 0.9, 1.24), o(k * 1.15, 0.5, 1.25), o(k * 1.4, -0.25, 1.2)], 0.1, 0.04);
      });
    // tóc xoã: y cao độ của ngọn, song độ lượn, venh ngọn hất ra ngoài
    const xoa = (y, song = 0, venh = 0) => {
      for (let i = 0; i < 11; i++) {
        const a = 1.45 + (i / 10) * (PI * 2 - 2.9), // vòng ra sau từ tai này sang tai kia
          c = Math.cos(a),
          s = Math.sin(a),
          q = i % 2,
          yy = y + (q ? 0.05 : 0) + (c < -0.5 ? -0.03 : 0),
          tai = (0.36 - yy) / 4,
          r = u => [C[0] - 0.02 + c * u, 0, s * u * 0.97],
          tai1 = r(0.42 + (q ? song : -song * 0.3)),
          tai2 = r(0.36 + (q ? -song * 0.4 : song)),
          tai3 = r(0.33 + venh + (q ? song * 0.6 : 0));
        lon(
          [
            o(a, 0.75, 1.1),
            o(a, 0.2, 1.24),
            [tai1[0], 0.36 - tai * 1.6, tai1[2]],
            [tai2[0], 0.36 - tai * 3, tai2[2]],
            [tai3[0], yy, tai3[2]]
          ],
          0.115,
          0.055
        );
      }
    };
    // tóc gáy ngắn: ngọn ở góc ngẩng e, độ phồng r
    const gay = (e, r) => {
      for (let i = 0; i < 6; i++) {
        const a = PI * 0.68 + i * PI * 0.128;
        lon([o(a, 0.3, 1.1), o(a, -0.2, 1.24), o(a, e, r)], 0.09, 0.05);
      }
    };
    // các kiểu tóc, chọn bằng toc trong `hinh` của võ sĩ
    const KIEU = {
      ngang() {
        vo(0.55, 1.6);
        mai(7, 0.27);
        xoa(-0.02);
      },
      vuotSau() {
        vo(0.35, 1.55);
        cuc([-0.14, 0.28, 0], [0.22, 0.26, 0.32]);
        for (let i = 0; i < 9; i++) {
          // vuốt ngược ra sau gáy
          const a = PI * 0.62 + (i / 8) * PI * 0.76;
          lon([o(a, 0.9, 1.1), o(a, 0.3, 1.2), o(a, -0.3, 1.2), o(a, -0.85 + (i % 2) * 0.12, 1.12)], 0.09, 0.04);
        }
      },
      re() {
        vo(0.55, 1.62);
        xoa(-0.42);
        maiRe();
      },
      song() {
        vo(0.55, 1.62);
        if (L.ngan) xoa(-0.02, 0.07, 0.16);
        else xoa(-0.42, 0.07, 0.05);
        if (L.hat === 'chop') maiRe();
        else mai(7, 0.27);
      },
      vuotCao() {
        vo(0.5, 1.45);
        gay(-0.55, 1.12);
        // mái rẽ ngôi lệch, vuốt cao dần về một bên (đội mũ thì ép xuống)
        if (!mu)
          for (let i = 0; i < 7; i++) {
            const a = -0.8 + i * 0.24,
              f = 0.1 + i * 0.045;
            lon(
              [o(a, 0.55, 1.08), o(a, 0.75, 1.2 + f), o(a + 0.25, 1.15, 1.25 + f), o(a + PI * 0.8, 1.15, 1.18 + f * 0.6)],
              0.095,
              0.055
            );
          }
        hai(k => {
          for (const x of [1.45, 1.8]) lon([o(k * x, 0.5, 1.1), o(k * x, 0.15, 1.18), o(k * x, -0.2, 1.1)], 0.07, 0.03);
        });
      },
      bong() {
        vo(0.5, 1.5);
        gay(-0.55, 1.2);
        // tóc uốn bồng: lọn ngắn nhiều hướng
        if (!mu && !L.mien)
          for (let i = 0; i < 16; i++) {
            const a = i * 2.4,
              e = 1.35 - (i / 16) * 0.95;
            if (Math.cos(a + 0.6) > 0.3 && e < 1) continue; // chừa mặt
            lon([o(a, e, 1.05), o(a + 0.15, e, 1.4), o(a + 0.55, e - 0.25, 1.42), o(a + 0.8, e - 0.55, 1.18)], 0.1, 0.06);
          }
        for (let i = 0; i < 6; i++) {
          const a = -0.9 + i * 0.36;
          lon([o(a * 0.6, 1.1, 1.1), o(a * 0.9 - 0.1, 0.8, 1.28), o(a, 0.62, 1.26), o(a + 0.2, 0.42, 1.17)], 0.085, 0.045);
        }
        hai(k => lon([o(k * 1.4, 0.6, 1.1), o(k * 1.5, 0.2, 1.24), o(k * 1.45, -0.2, 1.12)], 0.09, 0.04));
      },
      gai() {
        vo(0.55, 1.6);
        if (!mu)
          for (let i = 0; i < 18; i++) {
            // gai nhọn chĩa ra, ngọn nhuộm màu
            const a = i * 2.4,
              e = 1.45 - (i / 18) * 1.15,
              r = 1.58 + (i % 3) * 0.08;
            if (Math.cos(a) > 0.35 && e < 0.75) continue;
            const P = [o(a, e, 0.98), o(a, e, 1.3), o(a + 0.12, e + 0.08, r)];
            lon(P, 0.13, 0.1, L.hair, 0, 1);
            if (L.ngon && i % 2 === 0) lon(P, 0.15, 0.118, L.ngon, 0.5, 1);
          }
        for (let i = 0; i < 7; i++) {
          const a = -0.95 + i * 0.317;
          lon([o(a * 0.7, 1, 1.08), o(a * 0.9, 0.75, 1.25), o(a * 1.1, i % 2 ? 0.4 : 0.26, 1.19)], 0.08, 0.035);
        }
        gay(-0.72, 1.3);
      },
      xoan() {
        // tóc xoăn: nhiều búp nhỏ, xen hai màu
        for (let i = 0; i < 64; i++) {
          const y = 1 - (i / 64) * 1.5,
            r = Math.sqrt(1 - y * y),
            a = i * 2.4,
            x = Math.cos(a) * r,
            z = Math.sin(a) * r;
          if (x > 0.35 && y < 0.6) continue;
          const k = 0.084 + (i % 3) * 0.014;
          cuc(
            [C[0] + x * 0.37 - 0.04, C[1] + y * 0.38 + 0.02, z * 0.39],
            [k, k, k],
            y < 0.35 || i % 4 === 0 ? L.hair : '#8a5230'
          );
        }
      }
    };
    // --- kiểu của nhân vật One Piece ---
    KIEU.afro = () => {
      // tóc xù khổng lồ, chừa mặt
      for (let i = 0; i < 90; i++) {
        const y = 1 - (i / 90) * 1.45,
          r = Math.sqrt(1 - y * y),
          a = i * 2.4,
          x = Math.cos(a) * r,
          z = Math.sin(a) * r;
        if (x > 0.3 && y < 0.55) continue;
        cuc([C[0] - 0.1 + x * 0.5, C[1] + 0.09 + y * 0.5, z * 0.56], [0.15, 0.15, 0.15]);
      }
    };
    KIEU.bom = () => {
      // bờm dài hoang dã, hở trán
      vo(0.35, 1.5);
      xoa(-0.62, 0.1, 0.14);
      xoa(-0.3, 0.14, 0.2);
      hai(k => {
        lon([o(k * 0.1, 1.2, 1.1), o(k * 0.5, 1, 1.35), o(k * 1.2, 0.5, 1.35), o(k * 1.35, -0.5, 1.35)], 0.12, 0.06);
        lon([o(k * 0.3, 1.2, 1.1), o(k * 0.8, 1, 1.4), o(k * 1.5, 0.4, 1.5), [C[0] - 0.02, -0.12, k * 0.46]], 0.12, 0.06);
      });
    };
    KIEU.haiDuoi = () => {
      // mái ngang, hai đuôi tóc xoắn lò xo thả dài
      vo(0.55, 1.62);
      mai(7, 0.3);
      gay(-0.6, 1.15);
      hai(k => {
        cuc([C[0] - 0.12, C[1] + 0.2, k * 0.4], [0.13, 0.13, 0.12]);
        for (let i = 0; i < 9; i++) {
          const r = 0.145 - Math.abs(i - 3) * 0.011;
          cuc([C[0] - 0.14 - i * 0.012, C[1] + 0.06 - i * 0.125, k * (0.49 + Math.sin(i * 0.5) * 0.05)], [r, 0.085, r], L.hair, [k * 0.3, 0, 0.35]);
        }
      });
    };
    KIEU.bu = () => {
      // chải ngược, búi to trên đỉnh, hai vệt màu
      vo(0.42, 1.5);
      cuc([C[0] - 0.12, C[1] + 0.45, 0], [0.14, 0.13, 0.14]);
      cuc([C[0] - 0.16, C[1] + 0.62, 0], [0.2, 0.15, 0.2]);
      add(h, tor(0.11, 0.035), 0xffc83c, [C[0] - 0.12, C[1] + 0.5, 0], [PI / 2, 0, 0], null, false);
      gay(-0.7, 1.2);
    };
    KIEU.reDai = KIEU.re;
    if (KIEU[L.toc]) KIEU[L.toc]();
    if (L.bui && !L.hat)
      hai(k => {
        cuc([-0.06, 0.76, k * 0.25], [0.155, 0.15, 0.155]);
        add(h, tor(0.105, 0.035), L.bui, [-0.05, 0.655, k * 0.215], [PI / 2 + k * 0.35, 0, 0], null, false);
      });
  }

  Object.assign(G.Ve3, { tocOf });
})(window);
