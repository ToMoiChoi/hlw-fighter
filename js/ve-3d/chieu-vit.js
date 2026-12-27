// Hiệu ứng 3D riêng của võ sĩ vit (xem chieu-rieng.js): mọi thứ làm bằng bóng tối, mỗi chiêu một hình
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, T, glow, SP, BX, cyl, cap, tor, add, grp } = G.Ve3;
  const PI = Math.PI,
    TAU = PI * 2,
    kep = v => Math.min(1, Math.max(0, v));
  const DEN = 0x140d24;
  // khối cầu dẹt, khối trụ, nón… đều dùng chung hình, chỉ khác tỉ lệ
  const NON = new T.ConeGeometry(1, 1, 10),
    TRON = new T.CircleGeometry(1, 40),
    VANH = new T.RingGeometry(0.82, 1, 48),
    CUNG = new T.RingGeometry(0.62, 1, 32, 1, -1.1, 2.2); // vệt chém hình lưỡi liềm
  // một bộ chất liệu riêng cho mỗi vật thể, để đổi màu theo trang phục
  function bo() {
    const m = (c, op) => {
      const x = glow(c, 0.99);
      x.opacity = op;
      x.side = T.DoubleSide;
      x.depthWrite = false;
      x.userData.op = op;
      return x;
    };
    return { den: m(DEN, 0.9), mau: m(0x8d7bff, 0.95), sang: m(0xe4dcff, 1) };
  }
  // màu theo bộ chiêu của trang phục
  function nhuom(b, rieng) {
    b.mau.color.set(rieng ? rieng.col : '#8d7bff');
    b.sang.color.set(rieng ? '#ffffff' : '#e4dcff');
  }
  const mo = (m, k) => (m.opacity = m.userData.op * kep(k));
  const phu = (cha, geo, m, pos, rot, sc) => add(cha, geo, m, pos, rot, sc, false);
  // hình nhân bằng bóng: thân, đầu, hai mắt, viền áo. Mặt quay về +X
  function bongNguoi(cha, b) {
    const g = grp(cha);
    phu(g, cap(0.27, 0.7), b.den, [0, 1.15, 0]);
    phu(g, SP, b.den, [0.04, 2.02, 0], null, [0.34, 0.37, 0.32]);
    phu(g, NON, b.den, [-0.22, 2.3, 0], [0, 0, 0.9], [0.17, 0.42, 0.17]); // chỏm tóc vuốt
    for (const z of [-0.14, 0.14]) {
      phu(g, cap(0.11, 0.6), b.den, [z * 1.4, 0.4, z], [0, 0, z * 1.5]);
      phu(g, SP, b.sang, [0.34, 2.06, z], null, [0.03, 0.04, 0.09]);
    }
    phu(g, tor(0.3, 0.025), b.mau, [0, 1.45, 0], [PI / 2, 0, 0]);
    return g;
  }

  // ---------- Lướt Xuyên Hồn: bốn tàn ảnh kéo phía sau và một vệt chém dài quét ngang ----------
  CHIEU['vit-sp'] = {
    tao() {
      const g = new T.Group();
      g.anh = [0, 1, 2, 3].map(i => {
        const b = bo();
        return { b, g: bongNguoi(g, b), i };
      });
      const b = (g.vet = bo());
      g.kiem = grp(g);
      phu(g.kiem, SP, b.mau, [0, 0, 0], null, [1, 0.11, 0.05]);
      phu(g.kiem, SP, b.sang, [0, 0, 0.06], null, [1.05, 0.035, 0.03]);
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        dau = c.m.s,
        cuoi = c.m.s + c.m.a;
      g.position.set(0, 0, 0);
      const luot = sf >= dau && sf < cuoi;
      g.anh.forEach(a => {
        nhuom(a.b, c.rieng);
        const tre = (a.i + 1) * 0.62,
          hien = luot ? kep((sf - dau) / 4) : sf < dau ? 0 : kep(1 - (sf - cuoi) / 8);
        a.g.visible = hien > 0;
        a.g.position.set(X - dir * tre * (luot ? 1 : kep(1 - (sf - cuoi) / 6)), Y, -0.25);
        a.g.scale.set(dir * (1 + a.i * 0.12), 1 - a.i * 0.1, 1);
        a.g.rotation.z = -dir * 0.45;
        mo(a.b.den, hien * (0.75 - a.i * 0.15));
        mo(a.b.mau, hien * (1 - a.i * 0.2));
        mo(a.b.sang, hien);
      });
      // vệt chém hiện ra lúc dừng lại, dài ngược về chỗ vừa lướt qua
      nhuom(g.vet, c.rieng);
      const k = kep((sf - cuoi + 6) / 4),
        tat = kep(1 - (sf - cuoi - 4) / 10);
      g.kiem.visible = k > 0 && tat > 0;
      g.kiem.position.set(X - dir * 1.5, 1.25, 0.6);
      g.kiem.scale.set(2.6 * k, 0.4 + tat, 1);
      g.kiem.rotation.z = dir * 0.12;
      mo(g.vet.mau, tat);
      mo(g.vet.sang, tat);
      if (luot && !c.dung) c.burst(X - dir * 0.4, Y + 0.2, 2, [0x8d7bff, 0x1b1826], 3);
    }
  };

  // ---------- Cắm Bóng: vũng đen loang ra, sáu móng bóng chĩa lên quanh chân ----------
  CHIEU['vit-un'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.vung = phu(g, TRON, b.den, [0, 0.03, 0], [-PI / 2, 0, 0]);
      g.vanh = phu(g, VANH, b.mau, [0, 0.05, 0], [-PI / 2, 0, 0]);
      g.mong = [0, 1, 2, 3, 4, 5].map(i => {
        const h = grp(g),
          a = (i * TAU) / 6;
        h.position.set(Math.cos(a) * 0.85, 0, Math.sin(a) * 0.55);
        h.rotation.set(Math.sin(a) * -0.4, 0, Math.cos(a) * 0.45);
        phu(h, NON, b.den, [0, 0.5, 0], null, [0.14, 1, 0.14]);
        phu(h, NON, b.mau, [0, 0.95, 0], null, [0.055, 0.3, 0.055]);
        return h;
      });
      g.dinh = grp(g); // cây đinh bóng cắm xuống từ trên
      phu(g.dinh, NON, b.sang, [0, 0.3, 0], [PI, 0, 0], [0.09, 0.6, 0.09]);
      phu(g.dinh, tor(0.14, 0.035), b.mau, [0, 0.74, 0]);
      return g;
    },
    ve(g, c) {
      const b = g.b,
        sf = c.sf,
        no = kep((sf - 5) / 6),
        tat = kep((c.m.s + c.m.a + c.m.r - sf) / 8);
      nhuom(b, c.rieng);
      g.position.set(c.X, 0, 0);
      g.vung.scale.setScalar(0.15 + no * 1.25);
      g.vanh.scale.setScalar(0.2 + no * 1.45);
      g.mong.forEach((h, i) => h.scale.setScalar(Math.max(0.001, kep((sf - 6 - (i % 3)) / 4) * tat * 1.15)));
      g.dinh.position.set(c.dir * 0.75, Math.max(0.05, 2.2 - sf * 0.3), 0.55);
      for (const k in b) mo(b[k], tat);
      if (sf === c.m.s && !c.dung) c.burst(c.X, 0.1, 20, [0x8d7bff, 0x2a1b52, 0xffffff], 7);
    }
  };

  // ---------- Đổi Chỗ: xoáy đen ở chỗ cũ, rồi hai lưỡi liềm xoay một vòng ở chỗ bóng ----------
  CHIEU['vit-doi'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.xoay = grp(g);
      g.liem = [0, 1].map(i => {
        const h = grp(g.xoay);
        h.rotation.y = i * PI;
        const k = grp(h);
        k.rotation.x = -PI / 2 + 0.28;
        phu(k, CUNG, g.b.mau, [0, 0, 0], null, [1.9, 1.9, 1]);
        phu(k, CUNG, g.b.sang, [0, 0, 0.02], null, [1.55, 1.55, 1]);
        return h;
      });
      g.xoan = grp(g);
      for (let i = 0; i < 5; i++) phu(g.xoan, tor(0.62 - i * 0.07, 0.05, 4.4), i % 2 ? g.b.mau : g.b.den, [0, 0.25 + i * 0.45, 0], [PI / 2, 0, i * 1.3]);
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        ve = c.m.ve,
        b = g.b;
      nhuom(b, c.rieng);
      g.position.set(c.X, c.Y, 0);
      const truoc = sf < ve + 3,
        chem = kep((sf - ve - 2) / 3) * kep((c.m.s + c.m.a + 6 - sf) / 7);
      g.xoan.visible = truoc;
      g.xoan.children.forEach((m, i) => (m.rotation.z = sf * 0.7 + i * 1.3));
      g.xoan.scale.set(1.2, sf < ve ? 0.5 + sf * 0.14 : 1.3 - (sf - ve) * 0.3, 1.2);
      g.xoay.visible = chem > 0;
      g.xoay.position.y = 1.15;
      g.xoay.rotation.y = c.dir * (sf - ve) * 0.75;
      g.xoay.scale.setScalar(0.6 + 0.4 * kep((sf - ve) / 6));
      mo(b.mau, truoc ? 1 : chem);
      mo(b.den, truoc ? 1 : chem);
      mo(b.sang, chem);
      if (sf === c.m.s && !c.dung) {
        c.burst(c.X, 1.2, 26, [0x8d7bff, 0xffffff, 0x2a1b52], 10);
        c.lac(0.1);
      }
    }
  };

  // ---------- Gai Bóng Trồi: vết nứt đen chạy trên sàn, ba cụm gai trồi lên theo lịch của đạn ----------
  // Đạn của luật bị xoá ngay lúc chạm người nên hình vẽ ở đây, không vẽ theo đạn
  const trong = { tao() {}, ve() {} };
  DAN.gaibong = DAN.vetchem = trong;
  function cumGai(cha, b) {
    const cum = grp(cha);
    for (const [x, cao, to, nghieng, z] of [[0, 1.75, 0.2, 0, 0], [-0.26, 1.15, 0.15, 0.35, 0.12], [0.27, 1.25, 0.15, -0.32, -0.1], [-0.45, 0.62, 0.1, 0.6, -0.05], [0.47, 0.7, 0.1, -0.6, 0.15]]) {
      const h = grp(cum);
      h.position.set(x, 0, z);
      h.rotation.z = nghieng;
      phu(h, NON, b.den, [0, cao / 2, 0], null, [to * 1.45, cao, to]);
      phu(h, NON, b.mau, [0, cao * 0.82, 0], null, [to * 0.7, cao * 0.4, to * 0.7]);
      phu(h, cyl(1, 1, 1, 6, true), b.sang, [to * 0.5, cao * 0.36, to * 0.4], [0, 0, 0.07], [0.012, cao * 0.62, 0.012]);
    }
    phu(cum, TRON, b.den, [0, 0.03, 0], [-PI / 2, 0, 0], [0.6, 0.45, 1]);
    return cum;
  }
  CHIEU['vit-ti'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.vet = grp(g);
      for (let i = 0; i < 9; i++) phu(g.vet, BX, i % 2 ? b.mau : b.den, [0.19 + i * 0.36, 0.04, (i % 3 - 1) * 0.12], [0, (i % 2 ? 0.45 : -0.45), 0], [0.46, 0.05, 0.14]);
      g.vanh = phu(g, VANH, b.mau, [0.55, 0.06, 0], [-PI / 2, 0, 0]);
      g.cum = [0, 1, 2].map(() => {
        const v = bo();
        return { b: v, g: cumGai(g, v) };
      });
      return g;
    },
    ve(g, c) {
      const b = g.b,
        sf = c.sf,
        tat = kep((c.m.s + c.m.a + c.m.r - sf) / 10);
      nhuom(b, c.rieng);
      g.position.set(c.X, 0, 0.15);
      g.scale.x = c.dir;
      g.vet.children.forEach((m, i) => (m.visible = sf > 8 + i * 1.9));
      const v = kep((sf - 9) / 10);
      g.vanh.visible = v > 0 && v < 1;
      g.vanh.scale.setScalar(0.2 + v);
      for (const k in b) mo(b[k], tat);
      if (sf === 9) c.lac(0.08);
      g.cum.forEach((o, i) => {
        const q = c.m.spawn[i],
          t = sf - q.at,
          len = kep(t / 4),
          het = kep((24 - t) / 7);
        o.g.visible = t >= 0 && het > 0;
        if (!o.g.visible) return;
        nhuom(o.b, c.rieng);
        o.g.position.set(q.x / 100, 0, 0);
        // trồi quá đà một chút rồi thụt về
        o.g.scale.set(1.1, Math.max(0.05, len + Math.sin(len * PI) * 0.35) * (0.3 + 0.7 * het), 1);
        for (const k in o.b) mo(o.b[k], het);
        if (t === 1 && !c.dung) c.burst(c.X + (c.dir * q.x) / 100, 0.1, 10, [0x8d7bff, 0x2a1b52, 0xd8c3b4], 6);
      });
    }
  };
  // ---------- Rơi Từ Hư Không: cổng tròn đen mở trên đầu, cả người thành mũi khoan bóng cắm xuống ----------
  CHIEU['vit-kh'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.cong = grp(g);
      phu(g.cong, TRON, b.den, [0, 0, 0], null, [0.85, 0.85, 1]);
      g.vanh = phu(g.cong, VANH, b.mau, [0, 0, 0.02]);
      g.xoan = phu(g.cong, tor(0.55, 0.04, 4.2), b.sang, [0, 0, 0.04]);
      g.khoan = grp(g);
      phu(g.khoan, NON, b.den, [0, 0.3, -0.3], [PI, 0, 0], [0.75, 2.4, 0.5]);
      for (let i = 0; i < 3; i++) phu(g.khoan, tor(0.62 - i * 0.1, 0.035), i % 2 ? b.sang : b.mau, [0, 0.1 + i * 0.55, -0.1], [PI / 2, 0.2, 0]);
      for (const x of [-0.45, 0.45]) phu(g.khoan, cyl(1, 0.2, 1, 6, true), b.mau, [x, 2.1, -0.2], null, [0.04, 1.8, 0.04]);
      g.no = grp(g); // cột bóng toé lên lúc chạm đất
      for (let i = 0; i < 7; i++) phu(grp(g.no), NON, b.den, [0, 0.45, 0], null, [0.12, 0.9, 0.12]);
      g.no.children.forEach((h, i) => {
        h.position.set((i - 3) * 0.3, 0, (i % 2) * 0.3 - 0.15);
        h.rotation.z = -(i - 3) * 0.27;
      });
      g.quang = phu(g, VANH, b.mau, [0, 0.06, 0], [-PI / 2, 0, 0]);
      return g;
    },
    ve(g, c) {
      const b = g.b,
        sf = c.sf,
        cham = sf >= 60, // đã đáp đất (khựng từ khung s + a + r - tre)
        u = kep((sf - 60) / 8);
      nhuom(b, c.rieng);
      g.position.set(0, 0, 0);
      // cổng ở chỗ sẽ hiện ra
      if (!g.o || sf < 3 || Math.abs(g.o.sf - sf) > 30) g.o = { sf, x: c.X, y: c.Y };
      if (sf >= 9 && sf < 13) g.o = { sf, x: c.X, y: c.Y };
      g.cong.visible = sf < 26;
      g.cong.position.set(sf < 9 ? c.X : g.o.x, (sf < 9 ? c.Y : g.o.y) + 1.4, -0.45);
      g.cong.scale.setScalar(Math.max(0.01, sf < 12 ? kep(sf / 5) * 1.1 : 1.1 * kep((26 - sf) / 12)));
      g.xoan.rotation.z = c.t * 0.3;
      g.khoan.visible = sf >= 12 && !cham;
      g.khoan.position.set(c.X, c.Y, 0);
      g.no.visible = g.quang.visible = cham && u < 1;
      g.no.position.set(c.X, 0, 0);
      g.no.scale.set(0.6 + u, Math.max(0.01, Math.sin(Math.min(1, u + 0.25) * PI) * 1.5), 1);
      g.quang.position.x = c.X;
      g.quang.scale.setScalar(0.3 + u * 2);
      mo(b.den, cham ? 1 - u : 1);
      mo(b.mau, cham ? 1 - u : 1);
      mo(b.sang, 1);
      if (sf === c.m.s + c.m.a + c.m.r - c.m.tre + 1) {
        c.burst(c.X, 0.15, 30, [0x8d7bff, 0x2a1b52, 0xffffff], 11);
        c.lac(0.16);
      }
    }
  };

  // ---------- Nuốt Vào Bóng Tối: cái đầu bóng khổng lồ há miệng ngoạm năm lần ----------
  CHIEU['vit-su'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      const ham = duoi => {
        const h = grp(g),
          s = duoi ? -1 : 1;
        phu(h, SP, b.den, [-0.35, s * 0.55, -0.5], null, [1.9, 0.62, 0.45]);
        phu(h, tor(1, 0.06, PI), b.mau, [0.05, s * 0.1, -0.1], [duoi ? PI : 0, 0, 0], [1.85, 0.95, 1]);
        h.rang = [];
        h.vit = [];
        for (let i = 0; i < 7; i++) {
          const x = -1.45 + i * 0.5,
            y = s * (0.2 + Math.sin(((i + 0.5) / 7) * PI) * 0.34),
            cao = i % 2 ? 0.3 : 0.5;
          h.rang.push(phu(h, NON, b.sang, [x, y - s * cao * 0.45, 0.25], [duoi ? 0 : PI, 0, 0], [0.16, cao, 0.14]));
          const v = G.Ve3.MK.vitcon();
          v.position.set(x, y - s * 0.3, 0.3);
          v.scale.setScalar(0.62);
          h.add(v);
          h.vit.push(v);
        }
        return h;
      };
      g.tren = ham(0);
      g.duoi = ham(1);
      g.mat = [-1.05, 1.15].map((x, i) => {
        const h = grp(g);
        h.position.set(x, 1.3, -0.3);
        h.rotation.z = i ? 0.55 : -0.55;
        phu(h, SP, b.mau, [0, 0, 0], null, [0.42, 0.17, 0.05]);
        phu(h, SP, b.sang, [0.05, 0, 0.06], null, [0.1, 0.15, 0.03]);
        return h;
      });
      g.hong = phu(g, TRON, b.den, [0.2, 0, -0.8], null, [2.3, 1.55, 1]);
      return g;
    },
    ve(g, c) {
      const b = g.b,
        { sf, m } = c,
        hien = kep((sf - 6) / 8) * kep((m.s + m.a + 14 - sf) / 10);
      nhuom(b, c.rieng);
      g.visible = hien > 0;
      // mỗi lần trúng (12, 20, 28…) là một cú ngậm lại
      const u = sf < m.s ? 0.6 : ((sf - m.s) % m.gap) / m.gap,
        ha = sf >= m.s + m.a ? 0.3 : u < 0.3 ? 0.32 : 0.32 + ((u - 0.3) / 0.7) * 0.9;
      g.position.set(c.X + c.dir * 2.35, 1.35, 0.45);
      g.scale.set(c.dir * (0.4 + 0.6 * hien), 0.4 + 0.6 * hien, 1);
      g.tren.position.y = ha * 0.95;
      g.duoi.position.y = -ha * 0.8;
      g.tren.rotation.z = ha * 0.12;
      g.duoi.rotation.z = -ha * 0.12;
      const vit = !!(c.rieng && c.rieng.toi === 'vitcon');
      for (const h of [g.tren, g.duoi]) {
        h.rang.forEach(r => (r.visible = !vit));
        h.vit.forEach(v => (v.visible = vit));
      }
      mo(b.den, hien * 0.95);
      mo(b.mau, hien);
      mo(b.sang, hien);
      if (sf >= m.s && sf < m.s + m.a && (sf - m.s) % m.gap === 0 && !c.dung) {
        c.lac(0.14);
        c.burst(c.X + c.dir * 2.4, 1.35, 16, [0xffffff, 0x8d7bff, 0x2a1b52], 9);
      }
    }
  };

  // ---------- Vạn Nhát Đêm: trăng đen sau lưng đối thủ, ba cái bóng lượn quanh, bảy vệt chém theo lịch của đạn ----------
  CHIEU['vit-s2'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo()),
        v = (g.v = bo());
      g.trang = grp(g);
      phu(g.trang, TRON, b.den, [0, 0, 0]);
      phu(g.trang, VANH, b.mau, [0, 0, 0.02], null, [1.1, 1.1, 1]);
      phu(g.trang, CUNG, b.sang, [0.1, 0.1, 0.04], [0, 0, 0.7], [1.04, 1.04, 1]);
      g.anh = [0, 1, 2].map(() => bongNguoi(g, v));
      g.chem = [0, 1, 2, 3, 4, 5, 6].map(() => {
        const m = bo(),
          h = grp(g);
        phu(h, SP, m.den, [0, 0, -0.04], null, [1.55, 0.17, 0.04]);
        phu(h, SP, m.mau, [0, 0, 0], null, [1.4, 0.085, 0.05]);
        phu(h, SP, m.sang, [0, 0, 0.05], null, [1.15, 0.03, 0.03]);
        return { b: m, g: h };
      });
      return g;
    },
    ve(g, c) {
      const { sf, m } = c,
        cuoi = m.van[1],
        hien = kep((sf - 8) / 6) * kep((cuoi + 6 - sf) / 8),
        ox = c.wx(c.o.x);
      nhuom(g.b, c.rieng);
      nhuom(g.v, c.rieng);
      g.position.set(0, 0, 0);
      g.visible = hien > 0;
      g.trang.position.set(ox, 2.15, -1.2);
      g.trang.scale.setScalar(0.25 + kep((sf - 8) / 12));
      g.anh.forEach((a, i) => {
        const goc = sf * 0.23 + (i * TAU) / 3;
        a.position.set(ox + Math.cos(goc) * 1.5, Math.max(0, c.o.y / 100) + 0.15 + Math.sin(goc * 2) * 0.15, Math.sin(goc) * 0.9 - 0.2);
        a.scale.set(Math.sin(goc) > 0 ? -0.85 : 0.85, 0.85, 1);
        a.rotation.z = Math.cos(goc) * 0.35;
      });
      mo(g.b.den, hien * 0.65);
      mo(g.b.mau, hien);
      mo(g.b.sang, hien);
      mo(g.v.den, hien * 0.55);
      mo(g.v.mau, hien * 0.8);
      mo(g.v.sang, hien);
      g.chem.forEach((o, i) => {
        const q = m.spawn[i],
          t = sf - q.at,
          con = kep((18 - t) / 8);
        o.g.visible = t >= 0 && con > 0;
        if (!o.g.visible) return;
        nhuom(o.b, c.rieng);
        o.g.position.set(ox + (c.dir * q.x) / 100, q.y / 100 + c.o.y / 100, 0.95);
        // mỗi nhát một góc, lấy theo độ cao để không phải ngẫu nhiên
        o.g.rotation.z = c.dir * (((q.y * 37) % 180) / 180) * PI - PI / 2;
        o.g.scale.set((0.7 + 0.3 * kep(t / 3)) * (1.15 + (1 - con) * 0.2), 0.5 + con * 1.1, 1);
        for (const k in o.b) mo(o.b[k], con);
        if (t === 1 && !c.dung) c.burst(ox, q.y / 100, 8, [0xffffff, 0x8d7bff], 8);
      });
      // hiện lại: một vòng sáng ở chỗ đứng
      if (sf === cuoi && !c.dung) {
        c.burst(c.X, 1.2, 30, [0x8d7bff, 0xffffff, 0x2a1b52], 9);
        c.ring(c.X, 1.2, c.rieng ? c.rieng.col : 0x8d7bff);
      }
    }
  };
  // ---------- cái bóng đang cắm: đứng chờ, mắt sáng, vũng xoay dưới chân; sắp hết thì nhấp nháy ----------
  TRANG.bong = {
    co: p => p.bg > 0,
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.nguoi = bongNguoi(g, b);
      g.vung = phu(g, TRON, b.den, [0, 0.025, 0], [-PI / 2, 0, 0], [0.75, 0.55, 1]);
      g.xoay = grp(g);
      for (let i = 0; i < 2; i++) phu(g.xoay, tor(0.78, 0.03, 2.4), b.mau, [0, 0.06, 0], [PI / 2, 0, i * PI]);
      g.dau = grp(g); // hình thoi đánh dấu trên đầu
      phu(g.dau, NON, b.mau, [0, 0.13, 0], null, [0.13, 0.24, 0.13]);
      phu(g.dau, NON, b.mau, [0, -0.11, 0], [PI, 0, 0], [0.13, 0.24, 0.13]);
      return g;
    },
    ve(g, c) {
      const b = g.b,
        p = c.p,
        nhay = p.bg < 60 && Math.floor(p.bg / 4) % 2 ? 0.35 : 1;
      nhuom(b, c.rieng);
      g.position.set(c.wx(p.bx), 0, -0.3);
      g.nguoi.scale.set(c.o.x > p.bx ? 0.92 : -0.92, 0.92 + Math.sin(c.t * 0.09) * 0.03, 0.92);
      g.xoay.rotation.y = c.t * 0.08;
      g.dau.position.y = 2.85 + Math.sin(c.t * 0.12) * 0.1;
      g.dau.rotation.y = c.t * 0.06;
      mo(b.den, 0.6 * nhay);
      mo(b.mau, nhay);
      mo(b.sang, nhay);
    }
  };
})(window);
