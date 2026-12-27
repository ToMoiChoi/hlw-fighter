// Vẽ 3D: hiệu ứng riêng của võ sĩ daxay (xem chieu-rieng.js): song chưởng, bế ném, đầu tàu, đè bụng, võ đài, địa chấn
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, T, PI, SP, cyl, cap, tor, add, grp, tex, wx, CH } = G.Ve3;

  const hop = new T.BoxGeometry(1, 1, 1),
    mo = (c, op = 0.9) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }),
    mau = (c, i, md) => (c.rieng ? c.rieng.mau[i % c.rieng.mau.length] : md);
  // chữ nổi (tiếng hô, tiếng còi, đếm đòn)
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
    m.scale.set(rong, rong * 0.375, 1);
    m.userData.r = rong;
    return m;
  };
  const nay = (m, t, dai = 30) => {
    const k = t < 0 || t > dai ? 0 : Math.min(1, t / 5) * (1 + Math.max(0, 1 - t / 9) * 0.35);
    m.visible = k > 0;
    m.scale.set(m.userData.r * k, m.userData.r * 0.375 * k, 1);
  };
  // vòng sóng nằm sát sàn
  const vongSan = (g, c, op) => add(g, new T.RingGeometry(0.82, 1, 40), mo(c, op), [0, 0.04, 0], [-PI / 2, 0, 0], null, false);
  const lan = (m, u, r) => {
    m.visible = u > 0 && u < 1;
    m.scale.setScalar(0.3 + u * r);
    m.material.opacity = 1 - u * u;
  };

  // ---------- chưởng sumo: hai bàn tay khổng lồ đẩy ra ----------
  const banTay = p => {
    const g = grp(p),
      m = mo(0xffd9a8, 0.85);
    add(g, SP, m, [0, 0, 0], null, [0.14, 0.42, 0.36], false);
    for (let i = 0; i < 4; i++) add(g, cap(0.085, 0.36), m, [0, 0.55, (i - 1.5) * 0.19], null, null, false);
    add(g, cap(0.09, 0.3), m, [0, 0.12, 0.46], [0.9, 0, 0], null, false);
    g.m = m;
    return g;
  };
  CHIEU['daxay-sp'] = {
    tao() {
      const g = new T.Group();
      g.tay = [banTay(g), banTay(g)];
      g.song = Array.from({ length: 3 }, () => add(g, tor(0.55, 0.06), mo(0xffffff), [0, 0, 0], [0, PI / 2, 0], null, false));
      g.add((g.chu = chu('HÂY!', '#ffd9a8', 1.9)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(c.X, c.Y, 0);
      g.tay.forEach((h, i) => {
        h.visible = t >= -2 && t < 17;
        const u = Math.min(1, Math.max(0, (t + 2) / 7));
        h.position.set(d * (0.7 + u * 1.15), i ? 1.85 : 1.15, i ? -0.25 : 0.35);
        h.scale.setScalar(0.5 + u * 0.75);
        h.rotation.set(0, -d * 1.05, -d * 0.12);
        h.m.opacity = 0.85 * Math.min(1, (17 - t) / 8);
        h.m.color.set(mau(c, i, 0xffd9a8));
      });
      g.song.forEach((m, i) => {
        const u = (t - i * 3) / 13;
        lan(m, u, 1.6);
        m.position.set(d * (1.6 + u * 1.2), 1.5, 0);
      });
      g.chu.position.set(d * 0.4, 2.9, 0);
      nay(g.chu, t, 22);
      if (t === 1 && !c.dung) {
        c.burst(c.X + d * 1.8, 1.5, 14, [0xffffff, mau(c, 1, 0xffd9a8)], 9);
        c.lac(0.1);
      }
    }
  };

  // ---------- bế bổng ném: hai gọng kìm khép lại, rồi lốc xoay dựng đứng ----------
  CHIEU['daxay-un'] = {
    tao() {
      const g = new T.Group();
      g.kim = [0, 1].map(() => add(g, new T.TorusGeometry(0.75, 0.09, 8, 24, PI * 0.8), mo(0xff9a2e), [0, 0, 0], null, null, false));
      g.loc = Array.from({ length: 4 }, () => add(g, tor(0.7, 0.05), mo(0xffe9c0), [0, 0, 0], [PI / 2, 0, 0], null, false));
      g.add((g.chu = chu('BẮT ĐƯỢC RỒI!', '#ff9a2e', 2.6)), (g.chu2 = chu('HÂY DÔ!', '#ffffff', 2.3)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, trung = c.p.hit > 0;
      g.position.set(c.X, c.Y, 0);
      g.kim.forEach((m, i) => {
        m.visible = c.sf > 3 && t < c.m.a + 2;
        const mo2 = Math.max(0, 1 - Math.max(0, t + 4) / 7);
        m.position.set(d * 1.05, 1.35 + (i ? -1 : 1) * mo2 * 0.55, 0.3);
        m.rotation.z = (i ? PI + PI * 0.1 : PI * 0.1) + (i ? -1 : 1) * d * mo2;
        m.material.color.set(mau(c, i, 0xff9a2e));
      });
      g.loc.forEach((m, i) => {
        const u = (t - 7 - i * 2) / 16;
        lan(m, u, 0.9);
        m.position.set(d * 0.25, 0.4 + i * 0.75 + u * 0.5, 0);
        m.visible = m.visible && trung;
      });
      g.chu.position.set(d * 0.8, 3.1, 0);
      nay(g.chu, trung ? c.sf - c.p.hit : -1, 14);
      g.chu2.position.set(d * 0.4, 3.3, 0);
      nay(g.chu2, trung ? c.sf - c.p.hit - 16 : -1, 16);
      if (trung && c.sf === c.p.hit + 16 && !c.dung) {
        c.lac(0.3);
        c.burst(c.X + d * 1.2, 0.2, 24, [0xd8c3b4, 0xffffff, mau(c, 0, 0xff9a2e)], 9);
      }
    }
  };

  // ---------- đầu tàu hoả: gầm chắn, đèn pha, khói đen ----------
  CHIEU['daxay-ti'] = {
    tao() {
      const g = new T.Group();
      g.dau = grp(g);
      for (let i = 0; i < 5; i++) add(g.dau, hop, 0xc9202f, [0.14 - Math.abs(i - 2) * 0.03, 0.3, (i - 2) * 0.22], [0, 0, 0.6], [0.09, 0.75, 0.09]);
      add(g.dau, hop, 0x3a3f4a, [-0.05, 0.62, 0], null, [0.16, 0.12, 1.1]);
      add(g.dau, hop, 0x3a3f4a, [0.3, 0.04, 0], null, [0.14, 0.08, 1.1]);
      add(g.dau, SP, mo(0xfff2a0, 0.95), [0.15, 1.95, 0.2], null, [0.16, 0.16, 0.16], false);
      g.tia = add(g.dau, new T.ConeGeometry(0.5, 1.5, 16, 1, true), mo(0xfff2a0, 0.3), [0.95, 1.95, 0.2], [0, 0, PI / 2], null, false);
      g.khoi = Array.from({ length: 9 }, () => add(g, SP, mo(0x55505c, 0.8), [0, 0, 0], null, null, false));
      g.vach = Array.from({ length: 6 }, () => add(g, hop, mo(0xffffff, 0.7), [0, 0, 0], null, null, false));
      g.add((g.chu = chu('TU TUUU!', '#ffffff', 2.4)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, chay = t >= -3 && t < c.m.a + 4;
      g.position.set(c.X, c.Y, 0);
      g.dau.visible = chay;
      g.dau.position.set(d * 0.95, 0, 0.1);
      g.dau.rotation.y = d > 0 ? -0.35 : PI + 0.35;
      g.dau.scale.setScalar(1.25);
      g.tia.material.color.set(mau(c, 0, 0xfff2a0));
      g.khoi.forEach((m, i) => {
        const u = ((c.sf * 2 + i * 9) % 36) / 36;
        m.visible = c.sf > 4;
        m.position.set(-d * (u * 2.1), 2.4 + u * 0.9 + (i % 3) * 0.1, (i % 3) * 0.15 - 0.15);
        m.scale.setScalar(0.14 + u * 0.36);
        m.material.opacity = 0.8 * (1 - u) * Math.min(1, (40 - t) / 16);
      });
      g.vach.forEach((m, i) => {
        m.visible = t >= 0 && t < c.m.a;
        m.position.set(-d * (1 + ((c.sf * 0.3 + i * 0.37) % 1.4)), 0.45 + i * 0.35, i % 2 ? 0.4 : -0.3);
        m.scale.set(0.9, 0.04, 0.04);
      });
      g.chu.position.set(d * 1.4, 3.1, 0);
      nay(g.chu, c.sf - 5, 26);
      if (t >= 0 && t < c.m.a && !c.dung) c.burst(c.X - d * 0.4, 0.1, 3, [0xd8c3b4, 0xffffff], 5);
    }
  };

  // ---------- đè bụng: bóng đổ trên sàn, chạm đất toả sóng tròn ----------
  CHIEU['daxay-kh'] = {
    tao() {
      const g = new T.Group();
      g.bong = add(g, new T.CircleGeometry(1, 36), mo(0x1b1020, 0.5), [0, 0.03, 0], [-PI / 2, 0, 0], null, false);
      g.dich = vongSan(g, 0xff3b2e, 0.9);
      g.roi = Array.from({ length: 5 }, () => add(g, hop, mo(0xffffff, 0.7), [0, 0, 0], null, null, false));
      g.song = [vongSan(g, 0xffffff, 0.9), vongSan(g, 0xd8c3b4, 0.9)];
      g.add((g.chu = chu('BẸP!!', '#ff7a1e', 2.4)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, dat = c.m.s + c.m.a + c.m.r - c.m.tre, xuong = c.sf - dat, bay = xuong < 0 && c.Y > 0.05;
      g.position.set(c.X, 0, 0);
      g.bong.visible = g.dich.visible = bay;
      const k = 1.5 - Math.min(1, c.Y / 3) * 0.8;
      g.bong.scale.set(k, k * 0.6, 1);
      g.dich.scale.set(k * 1.12, k * 0.7, 1);
      g.roi.forEach((m, i) => {
        m.visible = bay && c.sf >= c.m.s;
        m.position.set((i - 2) * 0.42 - d * 0.2, c.Y + 1.9 + ((c.sf * 0.23 + i * 0.4) % 1), -0.3);
        m.scale.set(0.05, 0.8, 0.05);
      });
      g.song.forEach((m, i) => lan(m, (xuong - i * 3) / 16, 2.6));
      g.chu.position.set(0, 2.6, 0);
      nay(g.chu, xuong, 18);
      if (xuong === 1 && !c.dung) {
        c.lac(0.3);
        c.burst(c.X, 0.15, 26, [0xd8c3b4, 0xffffff, mau(c, 0, 0xa58d84)], 10);
      }
    }
  };

  // ---------- bão suplex: võ đài mọc lên, đèn rọi, trọng tài đếm ----------
  CHIEU['daxay-su'] = {
    tao() {
      const g = new T.Group();
      g.dai = grp(g);
      add(g.dai, hop, 0xf4f6fb, [0, 0.01, -0.2], null, [4.4, 0.04, 2.4], false);
      g.day = [];
      for (const x of [-2.2, 2.2]) {
        add(g.dai, cyl(0.11, 0.13, 2.1), 0x3a3f4a, [x, 1.05, -1.2]);
        add(g.dai, SP, 0xe0303c, [x, 2.15, -1.2], null, [0.2, 0.2, 0.2]);
      }
      [0xe0303c, 0xffffff, 0x2f8fe8].forEach((m, i) => g.day.push(add(g.dai, cyl(0.04, 0.04, 4.4), m, [0, 0.75 + i * 0.55, -1.2], [0, 0, PI / 2], null, false)));
      g.den = [-1, 1].map(h => add(g, new T.ConeGeometry(1, 4.6, 20, 1, true), mo(0xfff2a0, 0.16), [h * 1.3, 2.3, -0.5], [0, 0, h * 0.35], null, false));
      g.dem = ['MỘT!', 'HAI!', 'BA!', 'KNOCK OUT!'].map((x, i) => {
        const m = chu(x, i < 3 ? '#ffd23c' : '#ff4438', i < 3 ? 1.8 : 3.2);
        g.add(m);
        return m;
      });
      g.no = vongSan(g, 0xffd23c, 0.9);
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, mo2 = Math.min(1, c.sf / 6) * Math.min(1, Math.max(0, (c.m.s + c.m.a + c.m.r - c.sf) / 8));
      g.position.set(c.X + d * 0.55, 0, 0);
      g.dai.scale.set(mo2, mo2, 1);
      g.dai.visible = mo2 > 0.02;
      g.den.forEach((m, i) => {
        m.material.opacity = 0.16 * mo2;
        m.rotation.z = (i ? 1 : -1) * 0.35 + Math.sin(c.t * 0.12 + i * 3) * 0.1;
        m.material.color.set(mau(c, i, 0xfff2a0));
      });
      g.dem.forEach((m, i) => {
        m.position.set(d * 0.1, 3.5 + (i % 2) * 0.15, 0);
        nay(m, t - i * c.m.gap, i < 3 ? c.m.gap - 1 : 22);
      });
      const u = t >= 0 && t < c.m.n * c.m.gap ? (t % c.m.gap) / c.m.gap : 1;
      lan(g.no, u, 2);
      if (t >= 0 && t < c.m.n * c.m.gap && t % c.m.gap === 0 && !c.dung) {
        c.lac(t >= 30 ? 0.35 : 0.18);
        c.star(c.X + d * 1.1, 1.3, 1.6, mau(c, 0, 0xffd23c), 10);
        c.burst(c.X + d * 1.1, 0.2, 14, [0xffffff, mau(c, 0, 0xffd23c)], 8);
      }
    }
  };

  // ---------- địa chấn: đá tảng quay quanh người khi bay, chạm đất nứt sàn ----------
  CHIEU['daxay-s2'] = {
    tao() {
      const g = new T.Group();
      g.da = Array.from({ length: 8 }, (_, i) => add(g, hop, i % 2 ? 0x8c8478 : 0x6a6258, [0, 0, 0], null, null, true));
      g.nut = Array.from({ length: 12 }, (_, i) => add(g, hop, mo(0x1b1020, 0.85), [0, 0.03, 0], [0, (i * PI) / 6, 0], null, false));
      g.song = [vongSan(g, 0xffffff, 0.9), vongSan(g, 0xff7a1e, 0.9), vongSan(g, 0xffd23c, 0.9)];
      g.add((g.ho = chu('NGÀN CÂN!', '#ffd23c', 2.8)), (g.chu = chu('RẦMMM!!', '#ff4438', 3.6)));
      return g;
    },
    ve(g, c) {
      const dat = c.m.s + c.m.a + c.m.r - c.m.tre, xuong = c.sf - dat;
      g.position.set(c.X, 0, 0);
      g.da.forEach((m, i) => {
        const a = (i * PI) / 4 + c.sf * 0.22, r = Math.min(1.25, c.sf * 0.12);
        m.visible = xuong < 0;
        m.position.set(Math.cos(a) * r, c.Y + 1.2 + Math.sin(a * 2) * 0.35, Math.sin(a) * r * 0.6);
        m.rotation.set(a, a * 1.3, 0);
        m.scale.setScalar(0.17 + (i % 3) * 0.06);
        if (c.rieng) m.material.color.set(mau(c, i, 0x8c8478));
      });
      g.nut.forEach((m, i) => {
        const dai = Math.min(1, xuong / 6) * (1.6 + (i % 3) * 0.8);
        m.visible = xuong >= 0;
        m.position.set(Math.cos((i * PI) / 6) * dai * 0.5, 0.03, -Math.sin((i * PI) / 6) * dai * 0.3);
        m.scale.set(Math.max(0.01, dai), 0.02, 0.07);
        m.material.opacity = 0.85 * Math.max(0, 1 - xuong / 28);
      });
      g.song.forEach((m, i) => lan(m, (xuong - i * 4) / 20, 4.5));
      g.ho.position.set(0, c.Y + 3.2, 0);
      nay(g.ho, c.sf - 3, 22);
      g.chu.position.set(0, 3, 0);
      nay(g.chu, xuong, 26);
      if (xuong >= 0 && xuong < 18 && !c.dung) {
        c.lac(0.45 - xuong * 0.02);
        if (xuong % 6 === 0) c.burst(c.X, 0.15, 22, [0xd8c3b4, 0x8c8478, mau(c, 0, 0xff7a1e)], 11);
      }
    }
  };

  // ---------- giáp: hai vòng vàng ôm thân trong lúc chiêu không bị khựng ----------
  TRANG.daxayGiap = {
    co(p) {
      const m = p.st === 'atk' && CH[p.c].id === 'daxay' && CH[p.c].mv[p.mv];
      return !!(m && m.giap && p.sf < m.s + m.a);
    },
    tao() {
      const g = new T.Group();
      g.vong = [0, 1].map(() => add(g, tor(0.85, 0.035), mo(0xffd23c, 0.85), [0, 0, 0], [PI / 2, 0, 0], null, false));
      return g;
    },
    ve(g, c) {
      g.position.set(c.X, c.Y, 0);
      g.vong.forEach((m, i) => {
        const u = ((c.t * 0.035 + i * 0.5) % 1);
        m.position.y = 0.25 + u * 1.9;
        m.scale.set(1, 0.65 + Math.sin(u * PI) * 0.35, 1);
        m.material.opacity = 0.9 * Math.sin(u * PI);
      });
    }
  };

  // ---------- cột đá trồi của địa chấn ----------
  DAN.cotda = {
    tao(g) {
      g.cot = grp(g);
      [[0, -0.3, 0, 0.55, 1.2, 0.1], [-0.34, -0.55, 0.15, 0.36, 0.75, -0.35], [0.33, -0.5, -0.1, 0.38, 0.85, 0.32]].forEach(([x, y, z, w, h, r], i) => {
        add(g.cot, hop, i ? 0x6a6258 : 0x8c8478, [x, y, z], [0, 0.6 * i, -r], [w, h, w]);
        add(g.cot, new T.ConeGeometry(w * 0.72, w * 1.1, 4), i ? 0x8c8478 : 0xaaa294, [x + (r * h) / 2, y + h / 2 + w * 0.45, z], [0, PI / 4 + 0.6 * i, -r]);
      });
      g.lua = add(g, SP, mo(0xff7a1e, 0.7), [0, -0.85, 0], null, [0.75, 0.18, 0.55], false);
    },
    ve(g, q) {
      g.visible = q.wait <= 0;
      const u = Math.min(1, Math.max(0, (24 - q.life) / 5));
      g.cot.scale.set(1, Math.max(0.05, u * (1 + Math.sin(u * PI) * 0.35)) * Math.min(1, q.life / 7), 1);
      g.cot.position.y = -0.9 * (1 - g.cot.scale.y);
      g.lua.material.opacity = 0.7 * Math.min(1, q.life / 16);
    }
  };
})(window);
