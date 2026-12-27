// Vẽ 3D: hiệu ứng riêng của võ sĩ bacgang; khung và chú giải ở chieu-rieng.js
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, DAN, T, PI, SP, cyl, tor, add, grp, tex } = G.Ve3;

  const hop = new T.BoxGeometry(1, 1, 1),
    mo = (c, op = 0.9) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }),
    mau = (c, i, md) => (c.rieng ? c.rieng.mau[i % c.rieng.mau.length] : md);
  const chu = (noiDung, m2, rong) => {
    const m = new T.Sprite(
      new T.SpriteMaterial({
        map: tex(512, 192, c => {
          c.font = '900 108px Arial';
          c.font = '900 ' + Math.min(108, Math.floor((108 * 470) / c.measureText(noiDung).width)) + 'px Arial';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.lineJoin = 'round';
          c.lineWidth = 22;
          c.strokeStyle = '#1b1020';
          c.strokeText(noiDung, 256, 100);
          c.fillStyle = m2;
          c.fillText(noiDung, 256, 100);
        }),
        transparent: true, depthTest: false
      })
    );
    m.userData.r = rong;
    return m;
  };
  const nay = (m, t, dai) => {
    const k = t < 0 || t > dai ? 0 : Math.min(1, t / 5) * (1 + Math.max(0, 1 - t / 9) * 0.35);
    m.visible = k > 0;
    m.scale.set(m.userData.r * k, m.userData.r * 0.375 * k, 1);
  };
  const lan = (m, u, r) => {
    m.visible = u > 0 && u < 1;
    m.scale.setScalar(0.3 + u * r);
    m.material.opacity = 1 - u * u;
  };
  // ngọn lửa: nón nhọn chỉ lên
  const non = new T.ConeGeometry(0.5, 1, 10);
  // chảo gang: đáy, vành, cán (cán chĩa về -x)
  const chao = p => {
    const g = grp(p);
    add(g, cyl(0.62, 0.45, 0.2), 0x2b2b33, [0, 0, 0]);
    add(g, tor(0.62, 0.055), 0x55555f, [0, 0.1, 0], [PI / 2, 0, 0]);
    add(g, cyl(0.06, 0.06, 0.75), 0x8a5a34, [-0.95, 0.08, 0], [0, 0, PI / 2]);
    return g;
  };
  const RAU = [0x4fb83c, 0xff7a1e, 0xe0303c, 0xffd23c, 0xf4ead8];

  // ---------- xóc chảo: chảo lớn hất từ dưới lên, đồ ăn bay vòng cung ----------
  CHIEU['bacgang-sp'] = {
    tao() {
      const g = new T.Group();
      g.chao = chao(g);
      g.lua = Array.from({ length: 5 }, (_, i) => add(g, non, mo(i % 2 ? 0xffd23c : 0xff5a1e, 0.85), [0, 0, 0], null, null, false));
      g.rau = Array.from({ length: 14 }, (_, i) => add(g, i % 3 ? hop : SP, RAU[i % 5], [0, 0, 0], null, null, true));
      g.add((g.chu = chu('XÀO!', '#ffd23c', 1.9)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, u = Math.min(1, Math.max(0, (t + 4) / 9));
      g.position.set(c.X, c.Y, 0);
      g.chao.visible = c.sf < c.m.s + c.m.a + 9;
      g.chao.position.set(d * (0.85 + u * 0.35), 0.7 + u * 1.45, 0.3);
      g.chao.rotation.set(0, d > 0 ? 0 : PI, -0.35 + u * 1.1);
      g.lua.forEach((m, i) => {
        m.visible = g.chao.visible && t < 3;
        m.position.set(g.chao.position.x + (i - 2) * 0.2, g.chao.position.y - 0.35, 0.3);
        m.scale.set(0.22, 0.3 + ((c.sf * 0.17 + i * 0.31) % 1) * 0.35, 0.22);
      });
      g.rau.forEach((m, i) => {
        const k = (t - (i % 4)) / 24;
        m.visible = k > 0 && k < 1;
        m.position.set(d * (1 + k * ((i % 7) * 0.22 - 0.25)), 1.9 + k * (3.4 + (i % 5) * 0.4) - k * k * 4, ((i % 5) - 2) * 0.16);
        m.rotation.set(k * 9 + i, k * 7, i);
        m.scale.setScalar(m.geometry === hop ? 0.18 : 0.1);
      });
      g.chu.position.set(d * 0.3, 3.4, 0);
      nay(g.chu, t + 2, 20);
      if (t === 0 && !c.dung) {
        c.lac(0.15);
        c.burst(c.X + d * 1.2, 1.9, 16, [mau(c, 0, 0xff7a1e), mau(c, 1, 0xffd23c)], 8);
      }
    }
  };

  // ---------- đổ dầu: can dầu nghiêng, dòng dầu vàng bay vòng xuống sàn ----------
  CHIEU['bacgang-un'] = {
    tao() {
      const g = new T.Group();
      g.can = grp(g);
      add(g.can, hop, 0xd3222e, [0, 0, 0], null, [0.5, 0.62, 0.3]);
      add(g.can, tor(0.16, 0.045), 0x8a1620, [-0.05, 0.4, 0]);
      add(g.can, cyl(0.05, 0.07, 0.28), 0xffd23c, [0.26, 0.38, 0], [0, 0, -0.8]);
      g.giot = Array.from({ length: 16 }, () => add(g, SP, mo(0xf0b020, 0.92), [0, 0, 0], null, null, false));
      g.add((g.chu = chu('TRƠN NHA!', '#ffd23c', 2.2)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(c.X, c.Y, 0);
      g.can.visible = c.sf < c.m.s + 9;
      g.can.position.set(d * 0.8, 1.7, 0.35);
      g.can.rotation.set(0, d > 0 ? 0 : PI, -Math.min(1.5, c.sf * 0.15));
      g.giot.forEach((m, i) => {
        const k = (t + 6 - i * 0.55) / 12;
        m.visible = k > 0 && k < 1;
        m.position.set(d * (1 + k * 1.3 + (i % 3) * 0.08), 1.75 * (1 - k * k) + 0.2 + Math.sin(k * PI) * 0.35, 0.25 - (i % 4) * 0.08);
        m.scale.set(0.17, 0.13, 0.13);
        m.material.color.set(mau(c, 0, 0xf0b020));
      });
      g.chu.position.set(d * 1.6, 2.7, 0);
      nay(g.chu, t - 2, 18);
      if (t === 5 && !c.dung) c.burst(c.X + d * 2.05, 0.2, 16, [0xf0b020, 0xffe9a0], 7);
    }
  };

  // ---------- khò lửa: đèn khò xanh, lưỡi lửa dài 3 lớp ----------
  CHIEU['bacgang-ti'] = {
    tao() {
      const g = new T.Group();
      g.den = grp(g);
      add(g.den, cyl(0.2, 0.2, 0.55), 0x2f6fd8, [-0.35, -0.12, 0], [0, 0, 0.2]);
      add(g.den, cyl(0.07, 0.07, 0.6), 0xb8bcc8, [0.05, 0.08, 0], [0, 0, PI / 2]);
      g.lua = [[0xe0303c, 2.3, 0.95], [0xff8a1e, 1.9, 0.66], [0xffe04a, 1.4, 0.42], [0x8fd8ff, 0.6, 0.24]].map(([m, dai, to], i) => {
        const l = add(g.den, non, mo(m, i ? 0.85 : 0.6), [0, 0.08, 0.01 * i], [0, 0, PI / 2], null, false);
        l.dai = dai;
        l.to = to;
        return l;
      });
      g.tan = Array.from({ length: 10 }, () => add(g.den, SP, mo(0xff8a1e, 0.9), [0, 0, 0], null, null, false));
      g.add((g.chu = chu('PHỤỤỤT!', '#ff7a1e', 2.4)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, phun = t >= 0 && t < c.m.a;
      g.position.set(c.X, c.Y, 0);
      g.den.position.set(d * 0.95, 1.25, 0.35);
      g.den.rotation.y = d > 0 ? 0 : PI;
      g.den.visible = c.sf < c.m.s + c.m.a + 8;
      g.lua.forEach((l, i) => {
        l.visible = phun;
        const k = Math.min(1, (t + 2) / 5) * (1 + Math.sin(c.sf * 1.7 + i * 2) * 0.12);
        const dai = l.dai * Math.max(0.05, k);
        // đỉnh nón chỉ về phía súng, miệng loe ra xa
        l.position.x = 0.35 + dai / 2;
        l.scale.set(l.to * Math.max(0.05, k), dai, l.to);
        l.material.color.set(mau(c, 2 - i < 0 ? 0 : 2 - i, [0xe0303c, 0xff8a1e, 0xffe04a, 0x8fd8ff][i]));
      });
      g.tan.forEach((m, i) => {
        const u = ((c.sf * 3 + i * 7) % 24) / 24;
        m.visible = phun;
        m.position.set(0.5 + u * 2.4, 0.08 + Math.sin(i * 2.3 + c.sf * 0.3) * 0.45 * u + u * 0.3, 0.1);
        m.scale.setScalar(0.09 * (1 - u) + 0.02);
      });
      g.chu.position.set(d * 1.4, 2.8, 0);
      nay(g.chu, t, 22);
      if (t === 0 && !c.dung) c.lac(0.2);
    }
  };

  // ---------- rắc tiêu: hũ tiêu to lắc, đám hạt đỏ đen tuôn xuống ----------
  CHIEU['bacgang-kh'] = {
    tao() {
      const g = new T.Group();
      g.hu = grp(g);
      add(g.hu, cyl(0.24, 0.27, 0.62), 0xf4f6fb, [0, 0, 0]);
      add(g.hu, cyl(0.245, 0.245, 0.2), 0x2b2b33, [0, 0, 0]);
      add(g.hu, cyl(0.2, 0.2, 0.18), 0xd3222e, [0, 0.4, 0]);
      g.hat = Array.from({ length: 34 }, (_, i) => add(g, hop, mo([0x2b2028, 0xe0303c, 0x8a5a34][i % 3], 0.95), [0, 0, 0], null, null, false));
      g.may = Array.from({ length: 5 }, () => add(g, SP, mo(0x8a6a58, 0.35), [0, 0, 0], null, null, false));
      g.add((g.chu = chu('HẮT XÌ!', '#ff5a3c', 2.2)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(c.X, c.Y, 0);
      g.hu.visible = c.sf < c.m.s + c.m.a + 6;
      g.hu.position.set(d * (0.75 + Math.sin(c.sf * 1.9) * 0.14), 2.1 + Math.cos(c.sf * 1.9) * 0.16, 0.35);
      g.hu.rotation.z = -d * (2.2 + Math.sin(c.sf * 1.9) * 0.3);
      g.hat.forEach((m, i) => {
        const u = ((c.sf * 1.6 + i * 5.3) % 28) / 28;
        m.visible = t >= -1 && t < c.m.a + 6;
        m.position.set(d * (0.9 + u * ((i % 9) * 0.19)), 1.9 - u * 2.2 + Math.sin(i) * 0.15, ((i % 5) - 2) * 0.17);
        m.rotation.set(i + c.sf * 0.3, i, 0);
        m.scale.setScalar(0.07 + (i % 2) * 0.03);
      });
      g.may.forEach((m, i) => {
        const u = Math.min(1, Math.max(0, (t - i * 2) / 18));
        m.visible = u > 0 && u < 1;
        m.position.set(d * (0.8 + i * 0.3), 1 - i * 0.12, -0.2);
        m.scale.setScalar(0.3 + u * 0.55);
        m.material.opacity = 0.35 * (1 - u);
        m.material.color.set(mau(c, i, 0x8a6a58));
      });
      g.chu.position.set(d * 1.9, 2.2, 0);
      nay(g.chu, t - 6, 18);
    }
  };

  // ---------- nồi áp suất: rít hơi, rung bần bật, nắp bay, nổ tung ----------
  CHIEU['bacgang-su'] = {
    tao() {
      const g = new T.Group();
      g.noi = grp(g);
      add(g.noi, cyl(0.72, 0.66, 0.85), 0xb8bcc8, [0, 0.45, 0]);
      add(g.noi, tor(0.73, 0.05), 0x55555f, [0, 0.86, 0], [PI / 2, 0, 0]);
      for (const h of [-1, 1]) add(g.noi, hop, 0x2b2b33, [h * 0.86, 0.72, 0], null, [0.3, 0.13, 0.22]);
      g.ruot = add(g.noi, SP, mo(0xff4a2e, 0.5), [0, 0.45, 0], null, [0.82, 0.55, 0.82], false);
      g.nap = grp(g);
      add(g.nap, SP, 0x8c909c, [0, 0, 0], null, [0.74, 0.24, 0.74]);
      add(g.nap, cyl(0.1, 0.13, 0.26), 0xd3222e, [0, 0.3, 0]);
      g.hoi = Array.from({ length: 10 }, () => add(g, SP, mo(0xffffff, 0.75), [0, 0, 0], null, null, false));
      g.no = Array.from({ length: 3 }, (_, i) => add(g, SP, mo([0xffffff, 0xffd23c, 0xff5a1e][i], 0.7), [0, 1, 0], null, null, false));
      g.song = [0, 1, 2].map(() => add(g, new T.RingGeometry(0.82, 1, 40), mo(0xffffff, 0.9), [0, 0.05, 0], [-PI / 2, 0, 0], null, false));
      g.add((g.rit = chu('XÌÌÌ…', '#ffffff', 2.1)), (g.chu = chu('NỔ NỒI!!', '#ff4438', 3.6)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(c.X, 0, 0);
      const rung = t < 0 ? (c.sf / c.m.s) * 0.09 : 0;
      g.noi.visible = c.sf < c.m.s + c.m.a + 8;
      g.noi.position.set(d * 1.05 + Math.sin(c.sf * 2.9) * rung, 0, 0.45);
      g.noi.scale.setScalar(Math.min(1, c.sf / 3) * (t < 0 ? 1 + (c.sf / c.m.s) * 0.12 : 1));
      g.ruot.material.opacity = t < 0 ? (c.sf / c.m.s) * (0.35 + Math.sin(c.sf * 0.8) * 0.2) : 0;
      g.nap.visible = c.sf > 3 && t < 26;
      g.nap.position.set(
        g.noi.position.x + (t < 0 ? 0 : d * t * 0.045),
        t < 0 ? 1.02 + Math.abs(Math.sin(c.sf * 1.7)) * rung * 2 : 1 + t * 0.42 - t * t * 0.009,
        0.45
      );
      g.nap.rotation.set(t > 0 ? t * 0.45 : 0, 0, t > 0 ? -d * t * 0.3 : 0);
      g.hoi.forEach((m, i) => {
        const u = ((c.sf * 2 + i * 6) % 20) / 20;
        m.visible = t < 0 && c.sf > 2;
        m.position.set(g.noi.position.x + (i % 2 ? 1 : -1) * u * 0.7, 1.15 + u * 1.3, 0.45);
        m.scale.setScalar(0.08 + u * 0.26);
        m.material.opacity = 0.75 * (1 - u);
      });
      g.no.forEach((m, i) => {
        const u = (t - i * 3) / 13;
        lan(m, u, 2.9 - i * 0.5);
        m.material.opacity = 0.55 * Math.max(0, 1 - u);
        m.position.set(d * 0.7, 1.1, -0.3 - i * 0.05);
        m.material.color.set(mau(c, i, [0xffffff, 0xffd23c, 0xff5a1e][i]));
      });
      g.song.forEach((m, i) => {
        lan(m, (t - i * 4) / 18, 4.4);
        m.position.x = d * 0.8;
      });
      g.rit.position.set(d * 0.4, 3, 0);
      nay(g.rit, t < 0 ? c.sf - 1 : -1, 24);
      g.chu.position.set(d * 0.5, 3.3, 0);
      nay(g.chu, t, 26);
      if (t >= 0 && t < 16 && !c.dung) {
        c.lac(0.55 - t * 0.02);
        if (t % 5 === 0) c.burst(c.X + d * 1.05, 0.9, 28, [0xffffff, mau(c, 0, 0xff7a1e), mau(c, 1, 0xffd23c)], 13);
      }
    }
  };

  // ---------- băm thớt: tấm thớt gỗ, hai dao phay chặt luân phiên, rau thịt văng ----------
  CHIEU['bacgang-s2'] = {
    tao() {
      const g = new T.Group();
      g.thot = grp(g);
      add(g.thot, cyl(1.25, 1.25, 0.16), 0xc99a5c, [0, 0.08, 0]);
      add(g.thot, tor(1.25, 0.04), 0x8a5a34, [0, 0.17, 0], [PI / 2, 0, 0]);
      add(g.thot, tor(0.7, 0.022), 0x8a5a34, [0, 0.17, 0], [PI / 2, 0, 0]);
      g.dao = [0, 1].map(() => {
        const q = grp(g), l = grp(q); // q xoay quanh chuôi
        add(l, hop, 0xdfe4ee, [0.85, 0.05, 0], null, [0.95, 0.62, 0.07]);
        add(l, hop, 0xffffff, [0.85, -0.26, 0], null, [0.95, 0.08, 0.08]);
        add(l, cyl(0.08, 0.08, 0.6), 0x8a5a34, [0.1, 0.22, 0], [0, 0, PI / 2]);
        add(l, SP, 0x2b2b33, [1.15, 0.22, 0], null, [0.07, 0.07, 0.06]);
        return q;
      });
      g.vet = [0, 1].map(() => add(g, new T.RingGeometry(0.95, 1.3, 24, 1, -0.5, 1.7), mo(0xffffff, 0.6), [0, 0, 0], null, null, false));
      g.rau = Array.from({ length: 18 }, (_, i) => add(g, hop, RAU[i % 5], [0, 0, 0], null, null, true));
      g.add((g.chu = [chu('BĂM!', '#ffffff', 1.6), chu('CHẶT!', '#ffd23c', 1.7), chu('MỜI XƠI!', '#ff5a3c', 2.8)][0]));
      g.add((g.chu2 = chu('CHẶT!', '#ffd23c', 1.7)), (g.chu3 = chu('MỜI XƠI!', '#ff5a3c', 2.8)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, chem = t >= 0 && t < c.m.a, gap = c.m.gap;
      g.position.set(c.X, c.Y, 0);
      g.thot.position.set(d * 1.35, 0, 0);
      g.thot.scale.setScalar(Math.min(1, c.sf / 8) * Math.min(1, Math.max(0, (c.m.s + c.m.a + c.m.r - c.sf) / 8)));
      g.dao.forEach((q, i) => {
        const u = (((t + i * gap) % (gap * 2)) + gap * 2) % (gap * 2) / (gap * 2),
          goc = chem ? (u < 0.5 ? 1.5 - u * 4.4 : -0.7 + (u - 0.5) * 4.4) : 1.6;
        q.visible = c.sf < c.m.s + c.m.a + 10;
        q.position.set(d * (0.45 + i * 0.12), 1.55 + i * 0.25, i ? -0.4 : 0.45);
        q.rotation.set(0, d > 0 ? 0 : PI, goc);
        const v = g.vet[i];
        v.visible = chem && u > 0.2 && u < 0.6;
        v.position.copy(q.position);
        v.rotation.set(0, d > 0 ? 0 : PI, goc);
        v.material.color.set(mau(c, i, 0xffffff));
      });
      g.rau.forEach((m, i) => {
        const u = ((c.sf * 1.5 + i * 4.7) % 22) / 22;
        m.visible = chem && t > 3;
        m.position.set(d * (1.4 + u * ((i % 7) - 3) * 0.55), 0.3 + Math.sin(u * PI) * (1.2 + (i % 4) * 0.4), ((i % 5) - 2) * 0.22);
        m.rotation.set(u * 8 + i, u * 6, i);
        m.scale.setScalar(0.11 + (i % 3) * 0.03);
      });
      const n = Math.floor(t / gap);
      [g.chu, g.chu2].forEach((m, i) => {
        m.position.set(d * (1 + i * 0.9), 3 + i * 0.25, 0);
        nay(m, chem && n % 2 === i ? t % gap + 3 : -1, 10);
      });
      g.chu3.position.set(d * 1.1, 3.2, 0);
      nay(g.chu3, t - c.m.a, 22);
      if (chem && t % gap === 0 && !c.dung) {
        c.lac(0.12);
        c.burst(c.X + d * 1.5, 0.5, 8, [0xffffff, mau(c, 0, 0xffd23c)], 8);
      }
    }
  };

  // ---------- vũng dầu: loang bóng trên sàn, sủi bọt ----------
  DAN.dau = {
    tao(g) {
      g.vung = [[0, 0, 0.9], [-0.55, 0.12, 0.45], [0.6, -0.08, 0.4]].map(([x, z, r], i) =>
        add(g, SP, mo(0xf0b020, 0.82), [x, -0.19, z], null, [r, 0.045 + i * 0.006, r * 0.42], false)
      );
      g.bong = Array.from({ length: 5 }, () => add(g, SP, mo(0xfff3b0, 0.95), [0, 0, 0], null, null, false));
    },
    ve(g, q) {
      g.scale.set(Math.min(1, q.age / 8), 1, Math.min(1, q.age / 8));
      const m = Math.min(1, q.life / 40);
      g.vung.forEach(v => (v.material.opacity = 0.82 * m));
      g.bong.forEach((b, i) => {
        const u = ((q.age + i * 11) % 34) / 34;
        b.position.set((i - 2) * 0.33, -0.16 + u * 0.12, ((i % 3) - 1) * 0.14);
        b.scale.setScalar((0.03 + u * 0.06) * m);
      });
    }
  };
  // ---------- dầu bùng cháy: hàng lửa bập bùng ----------
  DAN.luadau = {
    tao(g) {
      g.lua = Array.from({ length: 7 }, (_, i) => {
        const o = grp(g);
        add(o, non, mo(0xff4a1e, 0.8), [0, 0, 0], null, [0.55, 1, 0.55], false);
        add(o, non, mo(0xffd23c, 0.9), [0, -0.14, 0.08], null, [0.3, 0.7, 0.3], false);
        o.position.set((i - 3) * 0.3, 0, ((i % 3) - 1) * 0.18);
        return o;
      });
    },
    ve(g, q) {
      const k = Math.min(1, q.age / 5) * Math.min(1, q.life / 14);
      g.lua.forEach((o, i) => {
        const h = Math.max(0.05, k * (0.75 + (i % 2) * 0.35 + Math.sin(q.age * 0.55 + i * 2.1) * 0.3));
        o.scale.set(1, h, 1);
        o.position.y = -0.7 + h * 0.5;
      });
    }
  };
  // ---------- luồng hơi nóng ----------
  DAN.hoinong = {
    tao(g) {
      g.puff = Array.from({ length: 6 }, (_, i) =>
        add(g, SP, mo(i % 2 ? 0xffffff : 0xffd9b0, 0.75), [0, 0, 0], null, null, false)
      );
    },
    ve(g, q) {
      g.puff.forEach((m, i) => {
        const a = q.age * 0.4 + i * 1.05;
        m.position.set(Math.cos(a) * 0.25 - q.d * (i % 3) * 0.22, (i - 2.5) * 0.24 + Math.sin(a) * 0.1, (i % 2) * 0.15);
        m.scale.setScalar(0.26 + Math.sin(a * 1.3) * 0.07);
        m.material.opacity = 0.75 * Math.min(1, q.life / 10);
      });
    }
  };
  // ---------- đám tiêu rơi ----------
  DAN.tieu = {
    tao(g) {
      g.hat = Array.from({ length: 14 }, (_, i) => add(g, hop, mo([0x2b2028, 0xe0303c, 0x8a5a34][i % 3], 0.95), [0, 0, 0], null, null, false));
    },
    ve(g, q) {
      g.hat.forEach((m, i) => {
        const a = i * 2.4 + q.age * 0.2, r = 0.1 + (i % 5) * 0.075;
        m.position.set(Math.cos(a) * r, Math.sin(a) * r, (i % 3) * 0.1 - 0.1);
        m.rotation.set(a, a, 0);
        m.scale.setScalar(0.07);
      });
    }
  };
})(window);
