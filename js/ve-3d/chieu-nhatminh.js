// Hiệu ứng 3D riêng của Nhật Minh (xem chieu-rieng.js): bánh xe trăng, vầng trăng đạp, chày giã bánh,
// ụ đất tai thỏ, mũi khoan cà rốt, trăng rằm nảy
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, SU_KIEN, T, PI, glow, SP, cyl, cap, tor, add, grp, burst, ring, star, chieuCua } = G.Ve3;
  const HONG = '#ff8fb4';
  // chất liệu sáng riêng từng món để đổi màu theo trang phục và mờ dần được
  const son = (c, o = 1) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: o > 0.9, side: T.DoubleSide });
  const co = (g, geo, m, pos, rot, sc) => add(g, geo, m, pos, rot, sc, false);
  const mau = (c, md) => (c.rieng ? c.rieng.col : md);
  const tia = (c, md) => (c.rieng ? c.rieng.mau : md);
  // vành khuyết: một đoạn hình xuyến, dày ở giữa nhờ chồng hai vòng
  const khuyet = (g, r, m, arc) => {
    const h = grp(g);
    co(h, tor(r, 0.07, arc), m);
    co(h, tor(r * 0.86, 0.035, arc * 0.8), m, [0, 0, 0], [0, 0, arc * 0.1]);
    return h;
  };
  const taiTho = (g, y, to) => {
    for (const q of [-1, 1]) {
      const h = grp(g);
      h.position.set(q * 0.13 * to, y, 0);
      h.rotation.z = -q * 0.22;
      add(h, cap(0.09 * to, 0.42 * to), 0xfff3ee, [0, 0.28 * to, 0]);
      co(h, cap(0.045 * to, 0.3 * to), glow(0xff8fb4), [0, 0.28 * to, 0.075 * to]);
    }
  };

  // Bánh Xe Trăng: hai lưỡi trăng hồng quay theo người đang lộn, dấu chân thỏ rơi lại
  CHIEU['nhatminh-sp'] = {
    tao() {
      const g = new T.Group(),
        m = son(HONG, 0.85),
        w = son('#ffffff', 0.8),
        r = grp(g);
      khuyet(r, 1.05, m, 2.4);
      khuyet(r, 1.05, m, 2.4).rotation.z = PI;
      khuyet(r, 0.75, w, 1.6).rotation.z = PI / 2;
      g.userData = { r, m };
      return g;
    },
    ve(g, c) {
      const on = c.sf >= 8 && c.sf < 31;
      g.userData.r.visible = on;
      g.userData.m.color.set(mau(c, HONG));
      g.position.set(c.X, c.Y + 1.15, 0.25);
      g.userData.r.rotation.z = -c.dir * c.sf * 0.58;
      if (on && !c.dung && c.sf % 3 === 0) c.burst(c.X - c.dir * 0.5, c.Y + 0.7, 4, tia(c, [0xff8fb4, 0xffffff]), 4);
      if (on && !c.dung && c.sf % 7 === 0) c.pop('paw', c.X - c.dir * 0.7, 0.35, 0.4, 24);
    }
  };

  // Thỏ Đạp Trăng: trăng khuyết vàng to mọc dưới chân, vệt đá cong đuổi theo mũi chân
  CHIEU['nhatminh-un'] = {
    tao() {
      const g = new T.Group(),
        trang = grp(g),
        vet = grp(g),
        m = son('#ffe58a', 0.95),
        v = son(HONG, 0.8);
      // lưỡi liềm: nhiều hạt cầu to dần về giữa
      for (let i = 0; i <= 24; i++) {
        const a = PI * 0.95 + (i / 24) * PI * 1.1,
          r = 0.04 + Math.sin((i / 24) * PI) * 0.22;
        co(trang, SP, m, [Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0], null, [r, r, r * 0.6]);
      }
      khuyet(vet, 1.25, v, 3.4);
      g.userData = { trang, vet, m, v };
      return g;
    },
    ve(g, c) {
      const u = g.userData;
      u.v.color.set(mau(c, HONG));
      g.position.set(c.X, 0, 0);
      const k = Math.min(1, c.sf / 7),
        mo = Math.max(0, 1 - Math.max(0, c.sf - 14) / 18);
      u.trang.position.set(c.dir * 0.2, 1.3 + Math.min(c.sf, 12) * 0.04, -0.7);
      u.trang.scale.setScalar(k);
      u.m.opacity = 0.95 * mo;
      u.vet.visible = c.sf >= 6 && c.sf < 24;
      u.vet.position.set(0, c.Y + 1.1, 0.35);
      u.vet.scale.x = c.dir;
      u.vet.rotation.z = c.dir * ((c.sf - 6) * 0.38 - 2.4);
      if (c.sf === 7 && !c.dung) {
        c.ring(c.X, 0.05, 0xffe58a, 1);
        c.burst(c.X + c.dir * 0.3, 0.2, 18, [0xffe58a, 0xffffff, 0xff8fb4], 8);
      }
    }
  };

  // Thỏ Ngọc Giã Bánh: trăng rằm khổng lồ sau lưng, có bóng thỏ
  CHIEU['nhatminh-su'] = {
    tao() {
      const g = new T.Group(),
        m = son('#fff1b0', 0.92),
        q = son('#ffd86a', 0.25),
        bong = son('#e0a23c', 1);
      co(g, new T.CircleGeometry(1.5, 48), m);
      co(g, new T.RingGeometry(1.55, 1.95, 48), q, [0, 0, 0.01]);
      // bóng con thỏ trên mặt trăng
      co(g, SP, bong, [0.05, -0.35, 0.05], null, [0.55, 0.42, 0.03]);
      co(g, SP, bong, [-0.35, 0.2, 0.05], null, [0.33, 0.3, 0.03]);
      for (const [x, a] of [[-0.45, 0.25], [-0.18, -0.2]]) co(g, SP, bong, [x, 0.72, 0.05], [0, 0, a], [0.09, 0.38, 0.03]);
      co(g, SP, bong, [0.58, -0.3, 0.05], null, [0.17, 0.17, 0.03]);
      g.userData = { m, q };
      return g;
    },
    ve(g, c) {
      const k = Math.min(1, c.sf / 14),
        mo = Math.min(1, Math.max(0, (76 - c.sf) / 12));
      g.position.set(c.X - c.dir * 0.3, 1.2 + k * 1.7, -1.05);
      g.scale.setScalar(0.3 + k * 0.7);
      g.userData.m.opacity = 0.92 * mo;
      g.userData.q.opacity = (0.22 + Math.sin(c.t * 0.2) * 0.08) * mo;
      if (!c.dung && c.sf % 4 === 0) c.burst(c.X + (Math.random() - 0.5) * 2.4, 0.2 + Math.random() * 2.4, 2, [0xfff1b0, 0xffffff], 2);
    }
  };

  // cái chày giã bánh rơi từ trời
  DAN.chaytrang = {
    tao(g) {
      const than = grp(g),
        dau = new T.MeshToonMaterial({ color: '#c98a4a' }),
        vanh = son(HONG);
      add(than, cyl(0.17, 0.17, 0.9), 0xe2b070, [0, 0.55, 0]);
      add(than, cyl(0.46, 0.52, 0.72), dau, [0, -0.3, 0]);
      add(than, cyl(0.36, 0.42, 0.34), dau, [0, 1.12, 0]);
      co(than, tor(0.5, 0.075), vanh, [0, -0.42, 0], [PI / 2, 0, 0]);
      co(than, tor(0.49, 0.045), vanh, [0, -0.02, 0], [PI / 2, 0, 0]);
      taiTho(than, 1.28, 1);
      g.than = than;
      g.vanh = vanh;
      g.dau = dau;
      // vệt gió phía trên
      const gio = son('#ffffff', 0.45);
      g.gio = [-0.4, 0, 0.4].map((x, i) => co(g, new T.ConeGeometry(0.05, 1.3, 6), gio, [x, 2.4 + (i % 2) * 0.3, -0.1]));
    },
    ve(g, q, s) {
      const r = chieuCua(s, q.o);
      g.vanh.color.set(r ? r.col : HONG);
      const cham = q.y + q.vy < 60;
      g.position.y = Math.max(0.55, q.y / 100);
      g.than.scale.set(cham ? 1.3 : 1, cham ? 0.75 : 1, cham ? 1.3 : 1);
      g.gio.forEach(v => (v.visible = !cham));
      if (cham && !s.stop) {
        const X = g.position.x;
        ring(X, 0.05, 0xfff1b0, 1);
        burst(X, 0.12, 14, r ? r.mau : [0xfff1b0, 0xff8fb4, 0xffffff], 11);
      }
    }
  };

  // Thỏ Đào Hang: ụ đất chạy dưới sàn, đôi tai nhô lên, đất văng phía sau
  CHIEU['nhatminh-ti'] = {
    tao() {
      const g = new T.Group(),
        u = grp(g),
        tai = grp(g),
        dat = new T.MeshToonMaterial({ color: '#8a5a38' });
      add(u, SP, dat, [0, 0, 0], null, [0.62, 0.34, 0.45]);
      for (const [x, y, r] of [[-0.55, 0.05, 0.22], [0.5, 0.04, 0.18], [-0.2, 0.3, 0.14], [0.28, 0.26, 0.12], [-0.95, 0.02, 0.13]])
        add(u, SP, dat, [x, y, 0.12], null, [r, r * 0.8, r]);
      taiTho(tai, 0.2, 1.05);
      g.userData = { u, tai, dat };
      return g;
    },
    ve(g, c) {
      const { u, tai, dat } = g.userData,
        duoi = c.sf >= 8 && c.sf < 27;
      dat.color.set(c.rieng ? c.rieng.mau[0] : '#8a5a38');
      g.visible = duoi;
      g.position.set(c.X, 0.02, 0);
      u.scale.set(c.dir, 1 + Math.sin(c.sf * 1.7) * 0.14, 1);
      tai.rotation.z = c.dir * (0.3 + Math.sin(c.sf * 1.3) * 0.12);
      if (!c.dung && duoi) c.burst(c.X - c.dir * 0.55, 0.12, 4, [0x8a5a38, 0xc99a6a, 0x5a3a28], 7);
      if (!c.dung && c.sf === 8) c.ring(c.X, 0.05, 0xc99a6a, 1);
      if (!c.dung && c.sf === 26) {
        c.ring(c.X, 0.05, 0xc99a6a, 1);
        c.burst(c.X, 0.2, 30, [0x8a5a38, 0xc99a6a, 0x3f9c5a], 12);
        c.lac(0.1);
      }
    }
  };

  // Mũi Khoan Cà Rốt: củ cà rốt khổng lồ trùm từ đầu, xoáy rãnh
  CHIEU['nhatminh-kh'] = {
    tao() {
      const g = new T.Group(),
        truc = grp(g),
        xoay = grp(truc),
        cu = son('#ff8a24', 0.78),
        ranh = son('#fff0c8', 0.9),
        la = son('#3fae52');
      // mũi nhọn chĩa theo +Y của trục
      co(xoay, new T.ConeGeometry(0.62, 1.9, 20, 1, true), cu, [0, 0.55, 0]);
      for (let i = 0; i < 4; i++) {
        const y = -0.25 + i * 0.4,
          r = 0.62 * (1 - (y + 0.4) / 1.9);
        co(xoay, tor(r + 0.02, 0.03, 4.4), ranh, [0, y, 0], [PI / 2 + 0.22, 0, i * 1.7]);
      }
      for (const a of [-0.6, -0.2, 0.2, 0.6]) co(xoay, new T.ConeGeometry(0.09, 0.8, 6), la, [a * 0.6, -0.75, a * 0.2], [0, 0, PI + a]);
      const vet = son('#ffffff', 0.5);
      for (const x of [-0.8, 0.8]) co(truc, new T.ConeGeometry(0.035, 1.4, 6), vet, [x, -0.6, 0], [0, 0, 0]);
      g.userData = { truc, xoay, cu };
      return g;
    },
    ve(g, c) {
      const { truc, xoay, cu } = g.userData,
        lao = c.sf >= 7 && c.p.y > 0;
      g.visible = lao;
      cu.color.set(mau(c, '#ff8a24'));
      g.position.set(c.X + c.dir * 0.25, c.Y + 0.9, 0.1);
      truc.rotation.z = -c.dir * 2.45; // chúc xuống, hơi tới trước
      xoay.rotation.y = c.t * 0.9 * c.dir;
      if (lao && !c.dung) c.burst(c.X + c.dir * 0.9, Math.max(0.15, c.Y), 3, tia(c, [0xff8a24, 0xffe04a, 0x3fae52]), 6);
    }
  };
  SU_KIEN.thud = c => {
    if (c.p.mv !== 'kh') return;
    c.ring(c.X, 0.05, 0xff8a24, 1);
    c.burst(c.X + c.dir * 0.4, 0.15, 30, [0x8a5a38, 0xff8a24, 0x3fae52], 11);
    c.lac(0.14);
  };

  // Sút Trăng: mỗi cú sút vẽ một vệt liềm trước chân
  CHIEU['nhatminh-s2'] = {
    tao() {
      const g = new T.Group(),
        m = son('#ffe58a', 0.9),
        h = grp(g);
      khuyet(h, 1.1, m, 2.6);
      const vong = co(g, new T.RingGeometry(1.25, 1.34, 40), son('#ffe58a', 0.55), [0, -1.05, 0], [-PI / 2, 0, 0]);
      g.userData = { h, m, vong };
      return g;
    },
    ve(g, c) {
      const { h, m, vong } = g.userData;
      m.color.set(mau(c, '#ffe58a'));
      vong.material.color.set(mau(c, '#ffe58a'));
      g.position.set(c.X, c.Y + 1.1, 0.3);
      const at = [10, 24, 40].find(a => c.sf >= a - 1 && c.sf < a + 10);
      h.visible = at !== undefined;
      if (at !== undefined) {
        const t = c.sf - at;
        h.scale.set(c.dir * (0.8 + t * 0.04), 0.8 + t * 0.04, 1);
        h.rotation.z = c.dir * (-1.6 + t * 0.14 + (at === 40 ? 0.6 : 0));
        m.opacity = Math.max(0, 0.95 - t * 0.09);
        if (t === 0 && !c.dung) {
          c.star(c.X + c.dir * 0.9, c.Y + [0.7, 1.3, 1.9][[10, 24, 40].indexOf(at)], 1.3, 0xffe58a, 10);
          c.lac(0.07);
        }
      }
      vong.scale.setScalar(1 + Math.sin(c.t * 0.25) * 0.08);
    }
  };
  DAN.trangbong = {
    tao(g) {
      const qua = grp(g),
        m = new T.MeshToonMaterial({ color: '#ffe58a', emissive: '#7a5a10' }),
        lom = son('#e8b84a');
      add(qua, SP, m, [0, 0, 0], null, [0.58, 0.58, 0.58]);
      for (const [x, y, z, r] of [[0.2, 0.22, 0.49, 0.13], [-0.25, -0.1, 0.5, 0.1], [0.14, -0.28, 0.47, 0.07], [-0.2, 0.3, -0.45, 0.14], [0.5, -0.1, 0.2, 0.1]])
        co(qua, SP, lom, [x, y, z], null, [r, r, r * 0.5]);
      const quang = son('#fff1b0', 0.28);
      co(g, SP, quang, [0, 0, 0], null, [0.76, 0.76, 0.76]);
      g.qua = qua;
      g.m = m;
      g.quang = quang;
    },
    ve(g, q, s) {
      const r = chieuCua(s, q.o);
      g.m.color.set(r ? r.col : '#ffe58a');
      g.m.emissive.set(r ? r.col : '#7a5a10').multiplyScalar(r ? 0.3 : 1);
      g.quang.color.set(r ? r.mau[1] : '#fff1b0');
      g.position.y = Math.max(0.58, q.y / 100);
      g.qua.rotation.z = -q.d * q.age * 0.22;
      if (!s.stop && q.age % 2 === 0) burst(g.position.x - q.d * 0.6, g.position.y, 1, r ? r.mau : [0xffe58a, 0xffffff, 0xff8fb4], 2);
    }
  };

  // Nhảy lần hai: đạp vào không khí, mây hồng bung ra dưới chân
  SU_KIEN.jump2 = c => {
    c.ring(c.X, c.Y + 0.15, 0xffc4da, 1);
    c.burst(c.X, c.Y + 0.1, 16, [0xffffff, 0xffc4da], 5);
    c.star(c.X, c.Y + 0.2, 0.9, 0xffc4da, 8);
  };
  TRANG.maytho = {
    co: (p, o, s, i) => G.Ve3.CH[p.c].id === 'nhatminh' && p.nj === 1 && p.st === 'jump' && p.vy > 4,
    tao() {
      const g = new T.Group(),
        m = son('#ffffff', 0.85);
      for (const [x, r] of [[-0.3, 0.16], [0, 0.23], [0.3, 0.16]]) co(g, SP, m, [x, 0, 0], null, [r * 1.2, r * 0.55, r]);
      return g;
    },
    ve(g, c) {
      g.position.set(c.X, c.Y - 0.05, 0.1);
    }
  };
})(window);
