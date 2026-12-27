// Vẽ 3D: hiệu ứng riêng của võ sĩ tiendao (khung và chú giải ở chieu-rieng.js): bóng chày, mỗi chiêu một hình
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, DAN, T, glow, SP, cyl, tor, add, grp, chieuCua, wx } = G.Ve3;
  const PI = Math.PI,
    TAU = PI * 2,
    kep = v => Math.min(1, Math.max(0, v));
  const DIA = new T.CircleGeometry(1, 36),
    VUONG = new T.CircleGeometry(1, 4),
    VANH = new T.RingGeometry(0.84, 1, 44),
    CUNG = new T.RingGeometry(0.6, 1, 32, 1, -1.2, 2.4), // vệt gậy lưỡi liềm
    NON = new T.ConeGeometry(1, 1, 10);
  const phu = (cha, geo, m, pos, rot, sc) => add(cha, geo, m, pos, rot, sc, false);
  function chat(c, op = 1) {
    const m = glow(c, 0.99);
    m.opacity = op;
    m.side = T.DoubleSide;
    m.depthWrite = false;
    m.userData.op = op;
    return m;
  }
  const mo = (m, k) => (m.opacity = m.userData.op * kep(k));
  // ba màu của một vật thể: vệt chính (đổi theo trang phục), lõi sáng, bụi đất
  const bo = () => ({ mau: chat(0xffa62e, 0.92), sang: chat(0xfff2c0), dat: chat(0xb9814a, 0.9), do: chat(0xe0362e) });
  const nhuom = (b, rieng) => b.mau.color.set(rieng ? rieng.col : '#ffa62e');
  const tat = (b, k) => {
    for (const x in b) mo(b[x], k);
  };
  // quả bóng chày: thân trắng, hai đường chỉ đỏ
  function bong(cha, r, mau = 0xfdfaf0, ol = true) {
    const g = grp(cha);
    add(g, SP, chat(mau), [0, 0, 0], null, [r, r, r], ol);
    const chi = chat(0xd8262e);
    for (const h of [1, -1]) phu(g, tor(r * 0.72, r * 0.075), chi, [h * r * 0.72, 0, 0], [0, PI / 2, 0]);
    return g;
  }
  const sao = (cha, m, r) => {
    const g = grp(cha);
    for (let i = 0; i < 4; i++) phu(g, SP, m, [0, 0, 0], [0, 0, (i * PI) / 4], [r, r * 0.13, r * 0.08]);
    return g;
  };

  // ---------- Tung Bóng: vòng ngắm co dần quanh quả bóng, báo lúc bấm vụt ----------
  const vang = chat(0xffe04a),
    trang = chat(0xffffff, 0.85);
  DAN.bongtung = {
    tao(g) {
      g.qua = bong(g, 0.2);
      g.vanh = phu(g, VANH, vang, [0, 0, 0.1]);
      g.vach = grp(g);
      for (let i = 0; i < 4; i++)
        phu(g.vach, NON, trang, [Math.cos((i * PI) / 2) * 0.56, Math.sin((i * PI) / 2) * 0.56, 0.1], [0, 0, (i * PI) / 2 + PI / 2], [0.07, 0.17, 0.07]);
    },
    ve(g, q) {
      g.qua.rotation.z = q.age * 0.25;
      g.vanh.scale.setScalar(Math.max(0.28, 0.75 - q.age * 0.016));
      g.vach.rotation.z = q.age * 0.08;
    }
  };

  // ---------- Vụt Thẳng: bóng kéo vệt trắng dài, ba vòng xé gió ----------
  DAN.bongthang = {
    tao(g) {
      g.b = bo();
      g.than = grp(g);
      g.qua = bong(g.than, 0.24);
      phu(g.than, NON, g.b.mau, [-1.15, 0, -0.05], [0, 0, PI / 2], [0.24, 1.9, 0.1]);
      phu(g.than, NON, g.b.sang, [-0.95, 0, 0.02], [0, 0, PI / 2], [0.11, 1.5, 0.06]);
      g.vong = [0, 1, 2].map(i => phu(g.than, tor(0.34, 0.025), g.b.sang, [-0.35 - i * 0.5, 0, 0], [0, PI / 2, 0]));
    },
    ve(g, q, s) {
      const r = chieuCua(s, q.o);
      nhuom(g.b, r);
      g.than.scale.x = q.d;
      g.than.rotation.z = 0;
      g.qua.rotation.z = -q.age * 0.9;
      g.vong.forEach((v, i) => v.scale.setScalar(0.6 + ((q.age * 0.12 + i * 0.33) % 1)));
    }
  };

  // ---------- Vụt Nảy: bóng xoáy có vòng xoắn xanh và bụi đất mỗi lần chạm sàn ----------
  DAN.bongnay = {
    tao(g) {
      const luc = chat(0x6dff5a, 0.9),
        dat = chat(0xb9814a, 0.9);
      g.qua = bong(g, 0.25, 0xeaff9a);
      g.xoay = grp(g);
      for (let i = 0; i < 3; i++) phu(g.xoay, tor(0.38, 0.035, PI * 0.8), luc, [0, 0, 0.06], [0, 0, (i * TAU) / 3]);
      g.bui = grp(g);
      for (let i = 0; i < 6; i++) phu(g.bui, SP, dat, [(i - 2.5) * 0.2, 0, i % 2 ? 0.15 : -0.1], null, [0.13, 0.08, 0.1]);
    },
    ve(g, q) {
      g.qua.rotation.z = -q.d * q.age * 0.6;
      g.xoay.rotation.z = -q.d * q.age * 0.75;
      const gan = kep(1 - (q.y - 24) / 45);
      g.bui.visible = gan > 0;
      g.bui.position.y = -q.y / 100 + 0.08;
      g.bui.scale.set(1 + gan * 0.4, gan, 1);
    }
  };

  // ---------- Gậy Xoay: cây gậy to quay tít quanh tâm, vòng gió hai đầu ----------
  DAN.gayxoay = {
    tao(g) {
      g.b = bo();
      g.xoay = grp(g);
      const go = chat(0xd99a4e),
        quan = chat(0x2a2430);
      add(g.xoay, cyl(0.2, 0.07, 1.25, 12), go, [0, 0.12, 0], null, null, true);
      phu(g.xoay, SP, go, [0, 0.74, 0], null, [0.2, 0.12, 0.2]);
      phu(g.xoay, cyl(0.078, 0.078, 0.36, 10), quan, [0, -0.66, 0]);
      phu(g.xoay, SP, quan, [0, -0.86, 0], null, [0.12, 0.06, 0.12]);
      g.gio = grp(g);
      for (const h of [0, PI]) phu(g.gio, CUNG, g.b.mau, [0, 0, -0.08], [0, 0, h], [0.92, 0.92, 1]);
    },
    ve(g, q, s) {
      nhuom(g.b, chieuCua(s, q.o));
      g.xoay.rotation.z = -q.d * q.age * 0.62;
      g.gio.rotation.z = -q.d * q.age * 0.62 - q.d * 0.7;
    }
  };

  // ---------- Đại Cầu: quả bóng khổng lồ lăn trên sàn, cuốn bụi và đá văng ----------
  DAN.quacau = {
    tao(g) {
      g.b = bo();
      g.qua = bong(g, 1.08, 0xfff3da);
      g.hao = phu(g, VANH, g.b.mau, [0, 0, -0.2], null, [1.42, 1.42, 1]);
      g.bui = grp(g);
      for (let i = 0; i < 12; i++) phu(g.bui, SP, g.b.dat, [0, 0, 0], null, [0.2, 0.15, 0.15]);
      g.san = phu(g, DIA, g.b.mau, [0, -1.12, 0], [-PI / 2, 0, 0], [1.5, 0.8, 1]);
    },
    ve(g, q, s) {
      nhuom(g.b, chieuCua(s, q.o));
      g.position.y = 1.15;
      g.qua.rotation.z = -q.d * q.age * 0.085;
      g.hao.scale.setScalar(1.32 + Math.sin(q.age * 0.5) * 0.08);
      g.bui.children.forEach((m, i) => {
        const u = ((q.age + i * 5) % 30) / 30;
        m.position.set(-q.d * (0.3 + u * 1.9), -1.05 + Math.sin(u * PI) * (0.25 + (i % 3) * 0.28), (i % 4) * 0.25 - 0.4);
        m.scale.setScalar(0.22 * (1 - u) + 0.03);
      });
      mo(g.b.mau, 0.6);
    }
  };

  // đường bóng bay lên từ tay (dùng chung cho Tung Bóng)
  CHIEU['tiendao-sp'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.cham = [0, 1, 2, 3, 4].map(() => sao(g, g.b.sang, 0.16));
      g.san = phu(g, VANH, g.b.mau, [0, 0.05, 0], [-PI / 2, 0, 0], [0.55, 0.35, 1]);
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        k = kep((sf - 4) / 3) * kep((24 - sf) / 8);
      nhuom(g.b, c.rieng);
      g.position.set(c.X + c.dir * 0.64, c.Y, 0.2);
      g.cham.forEach((m, i) => {
        const h = 1.65 + i * 0.3;
        m.visible = sf > 5 + i * 2;
        m.position.set(Math.sin(i * 2 + sf * 0.3) * 0.16, h, 0);
        m.scale.setScalar(0.5 + 0.5 * Math.abs(Math.sin(sf * 0.4 + i)));
      });
      g.san.scale.set(0.3 + kep(sf / 10) * 0.3, 0.2 + kep(sf / 10) * 0.2, 1);
      tat(g.b, k);
    }
  };

  // ---------- vệt gậy khi vụt: lưỡi liềm lớn quét trước người, tia nổ ở điểm chạm ----------
  function vutGay(o) {
    return {
      tao() {
        const g = new T.Group();
        g.b = bo();
        g.vet = grp(g);
        phu(g.vet, CUNG, g.b.mau, [0, 0, 0], null, [1.45, 1.45, 1]);
        phu(g.vet, CUNG, g.b.sang, [0, 0, 0.04], null, [1.1, 1.1, 1]);
        g.no = sao(g, g.b.sang, 0.45);
        g.dat = grp(g);
        for (let i = 0; i < 8; i++) phu(g.dat, VUONG, g.b.dat, [0, 0, 0], null, [0.12, 0.12, 1]);
        return g;
      },
      ve(g, c) {
        const t = c.sf - c.m.s,
          k = kep((t + 3) / 3) * kep((11 - t) / 7);
        nhuom(g.b, c.rieng);
        g.position.set(c.X, c.Y, 0.5);
        g.vet.visible = k > 0;
        g.vet.position.set(c.dir * 0.3, o.cao, 0);
        g.vet.scale.set(c.dir, o.det, 1);
        g.vet.rotation.z = c.dir * (o.nghieng - kep((t + 3) / 7) * o.quet);
        g.no.visible = t >= 0 && t < 6;
        g.no.position.set(c.dir * o.xa, o.cao + o.len, 0.1);
        g.no.scale.setScalar(0.3 + t * 0.14);
        g.no.rotation.z = t * 0.2;
        g.dat.visible = !!o.dat && t >= 0 && t < 18;
        g.dat.children.forEach((m, i) => {
          m.position.set(c.dir * (0.9 + i * 0.13 + t * 0.07), Math.max(0.06, t * (0.11 + (i % 3) * 0.04) - t * t * 0.009), (i % 3) * 0.2 - 0.2);
          m.rotation.z = t * 0.3 + i;
        });
        tat(g.b, k);
        mo(g.b.sang, Math.max(k, t >= 0 ? kep((9 - t) / 5) : 0));
        mo(g.b.dat, kep((18 - t) / 6));
        if (c.sf === c.m.s && !c.dung) c.lac(0.08);
      }
    };
  }
  CHIEU['tiendao-vutthang'] = vutGay({ cao: 1.5, det: 0.42, nghieng: 0.5, quet: 0.5, xa: 0.95, len: 0 });
  CHIEU['tiendao-vutnay'] = vutGay({ cao: 1.1, det: 0.9, nghieng: 0.1, quet: 1.35, xa: 0.9, len: -0.55, dat: 1 });

  // ---------- Xúc Đất: cột đất trồi theo cú xúc, lưỡi liềm dựng đứng đi từ sàn lên quá đầu ----------
  CHIEU['tiendao-un'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.liem = [0, 1, 2].map(i => {
        const h = grp(g);
        phu(h, CUNG, g.b.mau, [0, 0, 0], null, [1.35, 1.35, 1]);
        phu(h, CUNG, g.b.sang, [0, 0, 0.03], null, [1.05, 1.05, 1]);
        return h;
      });
      g.dat = grp(g);
      for (let i = 0; i < 16; i++) add(g.dat, VUONG, g.b.dat, [0, 0, 0], null, [0.19, 0.19, 1], false);
      g.ho = phu(g, DIA, g.b.dat, [0, 0.03, 0], [-PI / 2, 0, 0]);
      return g;
    },
    ve(g, c) {
      const t = c.sf - c.m.s + 2,
        k = kep((20 - t) / 8);
      nhuom(g.b, c.rieng);
      g.position.set(c.X, c.Y, 0.45);
      g.liem.forEach((h, i) => {
        const u = kep((t - i * 2) / 7);
        h.visible = u > 0;
        h.position.set(c.dir * (0.35 + u * 0.2), 0.55 + u * 1.55, -i * 0.05);
        h.scale.set(c.dir * (1 - i * 0.14), 1 - i * 0.14, 1);
        h.rotation.z = c.dir * (-1.1 + u * 2);
      });
      g.ho.position.x = c.dir * 0.85;
      g.ho.scale.set(0.2 + kep(t / 6) * 0.8, 0.2 + kep(t / 6) * 0.45, 1);
      g.dat.children.forEach((m, i) => {
        const u = Math.max(0, t - (i % 4));
        m.visible = t >= 0 && u > 0;
        m.position.set(c.dir * (0.75 + (i % 5) * 0.2 + u * 0.012 * (i % 3)), Math.max(0.08, u * (0.2 + (i % 4) * 0.055) - u * u * 0.009), ((i * 7) % 5) * 0.12 - 0.25);
        m.rotation.z = u * 0.35 + i;
      });
      tat(g.b, k);
      if (c.sf === c.m.s && !c.dung) {
        c.burst(c.X + c.dir, 0.15, 22, [0xb9814a, 0xffd23c, 0xffffff], 8);
        c.lac(0.14);
      }
    }
  };

  // ---------- Trượt Về Gôn: bụi cuộn phía sau, vạch trượt, tấm gôn hiện ra chỗ dừng ----------
  CHIEU['tiendao-ti'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.bui = grp(g);
      for (let i = 0; i < 14; i++) phu(g.bui, SP, g.b.dat, [0, 0, 0], null, [0.2, 0.2, 0.2]);
      g.vach = grp(g);
      for (let i = 0; i < 5; i++) phu(g.vach, SP, i % 2 ? g.b.mau : g.b.sang, [-0.9 - (i % 2) * 0.4, 0.18 + i * 0.24, 0.3], null, [0.8, 0.028, 0.02]);
      g.gon = grp(g);
      phu(g.gon, VUONG, g.b.do, [0, 0.03, 0], [-PI / 2, 0, 0], [0.95, 0.62, 1]);
      phu(g.gon, VUONG, g.b.sang, [0, 0.05, 0], [-PI / 2, 0, 0], [0.72, 0.46, 1]);
      g.sao = sao(g, g.b.sang, 0.55);
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        s = c.m.s,
        het = s + c.m.a,
        dang = sf >= s && sf < het;
      nhuom(g.b, c.rieng);
      g.position.set(0, 0, 0);
      const k = kep((sf - s) / 3) * kep((het + 12 - sf) / 10);
      g.bui.position.set(c.X, 0, 0.1);
      g.bui.visible = k > 0;
      g.bui.children.forEach((m, i) => {
        const u = ((sf * 2 + i * 3) % 28) / 28;
        m.position.set(-c.dir * (0.1 + u * 2.3), 0.1 + u * (0.25 + (i % 3) * 0.25), (i % 5) * 0.17 - 0.3);
        m.scale.setScalar(0.08 + Math.sin(u * PI) * 0.22);
      });
      g.vach.visible = dang;
      g.vach.position.set(c.X, 0, 0);
      g.vach.scale.x = c.dir;
      g.gon.visible = sf >= s + 8;
      g.gon.position.x = c.X + c.dir * (dang ? 1.7 : 0.55);
      g.gon.scale.setScalar(0.4 + 0.6 * kep((sf - s - 8) / 6));
      g.sao.visible = sf >= het && sf < het + 10;
      g.sao.position.set(c.X + c.dir * 0.55, 2.1, 0.4);
      g.sao.scale.setScalar(0.4 + kep((sf - het) / 5) * 0.7);
      g.sao.rotation.z = sf * 0.15;
      tat(g.b, sf < s ? 0 : kep((c.m.s + c.m.a + c.m.r - sf) / 8));
      mo(g.b.dat, k * 0.8);
      if (dang && !c.dung && sf % 3 === 0) c.burst(c.X + c.dir * 0.8, 0.1, 3, [0xb9814a, 0xe8c48a], 4);
    }
  };

  // ---------- Gậy Xoay Khứ Hồi: vòng gió quanh người lúc lấy đà ----------
  CHIEU['tiendao-kh'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.vong = [0, 1, 2].map(i => phu(g, tor(0.8 - i * 0.12, 0.035, PI * 1.5), i === 1 ? g.b.sang : g.b.mau, [0, 0.5 + i * 0.6, 0], [PI / 2, 0, i * 2]));
      return g;
    },
    ve(g, c) {
      nhuom(g.b, c.rieng);
      g.position.set(c.X, c.Y, 0);
      g.vong.forEach((m, i) => (m.rotation.z = c.sf * 0.75 * (i % 2 ? -1 : 1) + i * 2));
      tat(g.b, kep((c.sf - 1) / 3) * kep((c.m.s + 6 - c.sf) / 6));
    }
  };

  // ---------- HOME RUN: chỉ lên trời, đèn sân rọi và sao chỉ điểm; vụt một phát, pháo hoa nổ khi trúng ----------
  CHIEU['tiendao-su'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.chi = grp(g); // ngôi sao và vệt chỉ lên khán đài
      g.sao = sao(g.chi, g.b.sang, 0.75);
      g.sao.position.set(2.5, 4.1, 0);
      for (let i = 0; i < 6; i++) phu(g.chi, SP, g.b.mau, [0.75 + i * 0.27, 2.45 + i * 0.25, 0], [0, 0, 0.75], [0.11, 0.045, 0.045]);
      g.den = [-1, 1].map(h => {
        const d = phu(g, NON, chat(0xfff2c0, 0.16), [h * 1.3, 2.7, -0.5], [0, 0, h * 0.42], [0.9, 5.4, 0.3]);
        return d;
      });
      g.vet = grp(g);
      phu(g.vet, CUNG, g.b.mau, [0, 0, 0], null, [2, 2, 1]);
      phu(g.vet, CUNG, g.b.sang, [0, 0, 0.04], null, [1.55, 1.55, 1]);
      phu(g.vet, CUNG, g.b.do, [0, 0, -0.04], null, [2.2, 2.2, 1]);
      g.duoi = grp(g);
      for (let i = 0; i < 6; i++) phu(g.duoi, SP, i % 2 ? g.b.mau : g.b.sang, [-1 - (i % 3) * 0.5, 0.35 + i * 0.38, 0.2], null, [1.5, 0.04, 0.03]);
      g.hoa = [0, 1, 2].map(i => {
        const h = grp(g);
        for (let j = 0; j < 12; j++) {
          const a = (j * TAU) / 12;
          phu(h, SP, [g.b.mau, g.b.sang, g.b.do][i], [Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0], [0, 0, a], [0.26, 0.055, 0.05]);
        }
        return h;
      });
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        s = c.m.s,
        dir = c.dir,
        t = sf - s;
      nhuom(g.b, c.rieng);
      g.position.set(c.X, 0, 0);
      g.chi.visible = sf >= 2 && sf < 11;
      g.chi.scale.x = dir;
      g.sao.scale.setScalar(0.5 + kep((sf - 2) / 5) * 0.6 + Math.sin(sf * 0.6) * 0.1);
      g.sao.rotation.z = sf * 0.1;
      g.den.forEach(d => (d.visible = sf < s + 4));
      const k = kep((t + 3) / 3) * kep((16 - t) / 8);
      g.vet.visible = k > 0;
      g.vet.position.set(dir * 0.35, 1.35, 0.6);
      g.vet.scale.set(dir, 0.72, 1);
      g.vet.rotation.z = dir * (0.55 - kep((t + 3) / 9) * 0.95);
      g.duoi.visible = t >= 0 && t < c.m.a;
      g.duoi.scale.x = dir;
      // trúng thì pháo hoa nổ phía đối thủ
      const tu = c.p.hit ? sf - c.p.hit : -1;
      g.hoa.forEach((h, i) => {
        const u = tu - i * 7;
        h.visible = tu >= 0 && u >= 0 && u < 24;
        h.position.set(dir * (1.6 + i * 0.55), 3.1 + (i % 2) * 0.9, -0.3);
        h.scale.setScalar(0.3 + kep(u / 12) * (1.1 - i * 0.1));
        h.rotation.z = u * 0.03;
      });
      tat(g.b, 1);
      mo(g.b.do, 0.85);
      if (sf === s && !c.dung) {
        c.burst(c.X + dir * 1.3, 1.5, 34, [0xffe04a, 0xffffff, 0xff6a24], 13);
        c.lac(0.3);
      }
    }
  };

  // ---------- Đại Cầu (lấy đà): quả bóng nhỏ tung lên rồi phình to trên đầu trước khi bị vụt ----------
  CHIEU['tiendao-s2'] = {
    tao() {
      const g = new T.Group();
      g.b = bo();
      g.qua = bong(g, 1, 0xfff3da);
      g.hao = [0, 1].map(i => phu(g, VANH, i ? g.b.sang : g.b.mau, [0, 0, -0.1]));
      g.hut = grp(g);
      for (let i = 0; i < 10; i++) phu(g.hut, SP, i % 2 ? g.b.mau : g.b.sang, [0, 0, 0], [0, 0, (i * TAU) / 10], [0.32, 0.035, 0.03]);
      g.san = phu(g, VANH, g.b.mau, [0, 0.05, 0], [-PI / 2, 0, 0]);
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        s = c.m.s,
        no = kep((sf - 4) / 16),
        r = 0.2 + no * no * 0.88,
        xuong = kep((sf - s + 5) / 5);
      nhuom(g.b, c.rieng);
      g.position.set(c.X, 0, 0);
      const x = c.dir * (0.5 + xuong * 0.8),
        y = 1.8 + no * 2.1 - xuong * 2.75;
      g.qua.visible = sf >= 4 && sf < s;
      g.qua.position.set(x, y, 0);
      g.qua.scale.setScalar(r);
      g.qua.rotation.z = sf * 0.2;
      g.hao.forEach((h, i) => {
        h.visible = sf >= 8 && sf < s;
        h.position.set(x, y, -0.15);
        h.scale.setScalar(r * (1.25 + i * 0.3) + Math.sin(sf * 0.5 + i * 3) * 0.08);
      });
      g.hut.visible = sf >= 6 && sf < s - 4;
      g.hut.position.set(x, y, 0.1);
      g.hut.children.forEach((m, i) => {
        const a = (i * TAU) / 10,
          d = r + 1.3 - ((sf * 0.11 + i * 0.3) % 1.3);
        m.position.set(Math.cos(a) * d, Math.sin(a) * d, 0);
      });
      g.san.position.x = c.dir * 1.2;
      g.san.scale.setScalar(sf < s ? 0.3 + no : 1.3 + (sf - s) * 0.28);
      tat(g.b, sf < s ? 1 : kep(1 - (sf - s) / 12));
      if (sf === s && !c.dung) {
        c.burst(c.X + c.dir * 1.3, 0.9, 30, [0xffe04a, 0xffffff, 0xb9814a], 11);
        c.lac(0.28);
      }
    }
  };
})(window);
