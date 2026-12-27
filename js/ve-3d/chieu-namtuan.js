// Vẽ 3D: hiệu ứng riêng của võ sĩ namtuan; khung và chú giải ở chieu-rieng.js — điện và đồ thí nghiệm
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, DAN, add, grp, mat, glow, burst, wx, chieuCua } = G.Ve3;
  const T = G.THREE;
  const DIEN_ = 0x4fe0ff,
    VANG = 0xffe04a,
    TRANG_ = 0xffffff;
  const HOP = new T.BoxGeometry(1, 1, 1),
    TRU = new T.CylinderGeometry(1, 1, 1, 14),
    CAU = new T.SphereGeometry(1, 14, 10),
    VONG = new T.TorusGeometry(1, 0.035, 6, 36),
    VONG_DAY = new T.TorusGeometry(1, 0.13, 8, 24);
  const khoi = (cha, geo, m, sx = 1, sy = sx, sz = sx) => {
    const o = add(cha, geo, m, [0, 0, 0], null, null, false);
    o.scale.set(sx, sy, sz);
    return o;
  };
  const sang = (cha, geo, mau, mo, sx, sy, sz) => khoi(cha, geo, glow(mau, mo), sx, sy, sz);
  const ngau = i => ((Math.sin(i * 91.7) * 4371.3) % 1 + 1) % 1; // ngẫu nhiên cố định theo số thứ tự
  // màu chính theo bộ chiêu trang phục
  const mauCua = (rieng, md) => (rieng && rieng.col ? rieng.col : md);
  // tia sét: n đoạn gấp khúc nối hai điểm, lõi trắng viền màu; ve(a, b, lệch, hạt, dày)
  function set_(cha, n) {
    const ds = Array.from({ length: n }, () => [sang(cha, HOP, DIEN_, 0.6), sang(cha, HOP, TRANG_, 0.99)]);
    return (ax, ay, bx, by, lech, hat, day = 0.06, mau = DIEN_, z = 0) => {
      const dx = bx - ax,
        dy = by - ay,
        L = Math.hypot(dx, dy) || 1,
        nx = -dy / L,
        ny = dx / L;
      let x0 = ax,
        y0 = ay;
      ds.forEach(([vien, loi], i) => {
        const u = (i + 1) / n,
          o = i === n - 1 ? 0 : (ngau(hat * 13 + i) - 0.5) * 2 * lech,
          x1 = ax + dx * u + nx * o,
          y1 = ay + dy * u + ny * o,
          dai = Math.hypot(x1 - x0, y1 - y0),
          goc = Math.atan2(y1 - y0, x1 - x0);
        for (const [m, w] of [[vien, day * 2.4], [loi, day]]) {
          m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z);
          m.scale.set(dai + w * 0.6, w, w);
          m.rotation.set(0, 0, goc);
        }
        vien.material.color.set(mau);
        x0 = x1;
        y0 = y1;
      });
    };
  }

  // ---------- Định Vị Sét: điều khiển có ăng-ten, sét giáng đúng chỗ đã đánh dấu ----------
  CHIEU['namtuan-sp'] = {
    tao() {
      const g = new T.Group();
      g.may = grp(g);
      khoi(g.may, HOP, mat('#2b3350'), 0.22, 0.34, 0.12);
      khoi(g.may, TRU, mat('#c9ccd2'), 0.015, 0.34, 0.015).position.set(0.06, 0.32, 0);
      g.nut = sang(g.may, CAU, 0xff3b4e, 0.99, 0.05);
      g.nut.position.set(-0.03, 0.04, 0.08);
      g.dau = sang(g.may, CAU, DIEN_, 0.99, 0.06);
      g.dau.position.set(0.06, 0.5, 0);
      g.song = [0, 1, 2].map(() => sang(g, VONG, DIEN_, 0.7, 0.2));
      g.set = set_(g, 9);
      g.nen = sang(g, TRU, DIEN_, 0.45, 0.6, 0.04, 0.6);
      g.cot = grp(g);
      g.tx = null;
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir,
        mau = mauCua(c.rieng, DIEN_),
        cao = sf >= 6 && sf < 21;
      const hx = c.X + d * (cao ? 0.25 : 0.8),
        hy = c.Y + (cao ? 2.75 : 1.5);
      g.may.position.set(hx, hy, 0.45);
      g.nut.visible = sf % 4 < 2;
      g.song.forEach((m, i) => {
        const u = ((sf + i * 4) % 12) / 12;
        m.visible = sf >= 7 && sf < 24;
        m.position.set(hx + 0.06, hy + 0.5 + u * 0.9, 0.45);
        m.rotation.set(Math.PI / 2, 0, 0);
        m.scale.setScalar(0.12 + u * 0.55);
        m.material.color.set(mau);
        m.material.opacity = 0.8 * (1 - u);
      });
      const q = c.s.pr.find(q => q.o === c.i && q.k === 'sam');
      if (q) g.tx = wx(q.x);
      const no = sf >= 21 && sf < 31 && g.tx !== null;
      g.nen.visible = no;
      if (no) {
        const u = (sf - 21) / 10;
        g.set(g.tx + d * 0.3, 7, g.tx, 0.05, 0.4, sf, 0.13 * (1 - u * 0.8), mau, 0.2);
        g.nen.position.set(g.tx, 0.04, 0);
        g.nen.scale.set(0.45 + u * 0.8, 0.05, 0.45 + u * 0.8);
        g.nen.material.opacity = 0.6 * (1 - u);
        g.nen.material.color.set(mau);
        if (sf === 21 && !c.dung) {
          c.burst(g.tx, 0.15, 20, [mau, TRANG_, VANG], 9);
          c.lac(0.12);
        }
      } else g.set(0, -9, 0.1, -9, 0, 0, 0.001);
    }
  };
  // vòng ngắm trên sàn trong lúc chờ, rồi cột sét
  DAN.sam = {
    tao(g) {
      g.vong = [0, 1].map(() => sang(g, VONG_DAY, VANG, 0.85, 0.6));
      g.vach = [0, 1, 2, 3].map(() => sang(g, HOP, VANG, 0.9, 0.3, 0.05, 0.05));
      g.cham = sang(g, HOP, 0xff3b4e, 0.99, 0.16, 0.16, 0.16);
      g.may = grp(g);
      for (const [x, y, r] of [[-0.3, 0, 0.3], [0.05, 0.12, 0.42], [0.38, 0, 0.28]])
        khoi(g.may, CAU, mat('#4a4668'), r, r * 0.7, r * 0.6).position.set(x, y, 0);
      g.set = set_(g, 9);
    },
    ve(g, q, s) {
      const mau = mauCua(chieuCua(s, q.o), DIEN_),
        cho = q.wait,
        san = -q.y / 100,
        u = Math.min(1, q.age / 13);
      g.vong.forEach((m, i) => {
        m.position.set(0, san + 0.08, 0);
        m.rotation.set(Math.PI / 2, 0, 0);
        m.scale.setScalar(i ? 0.3 : 0.9 - u * 0.45);
        m.material.color.set(cho % 4 < 2 ? VANG : 0xff3b4e);
      });
      g.vach.forEach((m, i) => {
        const a = (i * Math.PI) / 2 + q.age * 0.2,
          r = 0.85 - u * 0.35;
        m.position.set(Math.cos(a) * r, san + 0.1, Math.sin(a) * r);
        m.rotation.set(0, -a, 0);
      });
      g.cham.position.set(0, san + 2.9 - q.age * 0.03, 0);
      g.cham.rotation.set(q.age * 0.2, q.age * 0.3, 0);
      g.cham.visible = cho > 4;
      g.may.position.set(0, 2.6, 0);
      g.may.scale.setScalar(u * 1.2);
      if (cho <= 3) g.set(0, 2.5, 0, san + 0.05, 0.4, q.age, 0.11, mau, 0.15);
      else g.set(0, 2.4, (ngau(q.age) - 0.5) * 0.5, 2, 0.18, q.age, 0.02, mau, 0.15);
    }
  };

  // ---------- Trụ Điện: quỳ cắm trụ, tay toé lửa hàn ----------
  CHIEU['namtuan-un'] = {
    tao() {
      const g = new T.Group();
      g.co = grp(g); // cờ-lê
      khoi(g.co, HOP, mat('#b9bec9'), 0.09, 0.6, 0.07);
      const d = khoi(g.co, VONG_DAY, mat('#b9bec9'), 0.14);
      d.position.set(0, 0.38, 0);
      g.luoi = [0, 1, 2, 3, 4, 5].map(i => sang(g, HOP, i % 2 ? DIEN_ : TRANG_, 0.45, 1, 0.015, 0.015));
      g.vong = sang(g, VONG_DAY, DIEN_, 0.8, 0.5);
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir,
        mau = mauCua(c.rieng, DIEN_),
        x = c.X + d * 1.2,
        ha = sf >= 9;
      g.co.position.set(c.X + d * (ha ? 0.85 : 0.2), c.Y + (ha ? 0.55 : 2.6), 0.5);
      g.co.rotation.set(0, 0, -d * (ha ? 1.9 + Math.sin(sf * 0.9) * 0.3 : 0.3));
      // lưới bản vẽ hiện trên sàn chỗ sắp dựng
      const k = Math.min(1, sf / 6) * (sf < 22 ? 1 : Math.max(0, 1 - (sf - 22) / 8));
      g.luoi.forEach((m, i) => {
        m.position.set(x, 0.05, 0);
        if (i < 3) {
          m.position.z = (i - 1) * 0.35;
          m.scale.set(1.3 * k, 0.015, 0.03);
          m.rotation.set(0, 0, 0);
        } else {
          m.position.x += (i - 4) * 0.5;
          m.scale.set(0.03, 0.015, 0.9 * k);
        }
        m.material.color.set(mau);
      });
      g.vong.visible = sf >= 14 && sf < 26;
      g.vong.position.set(x, 0.12, 0);
      g.vong.rotation.set(Math.PI / 2, 0, 0);
      g.vong.scale.setScalar(0.3 + (sf - 14) * 0.13);
      g.vong.material.opacity = Math.max(0, 0.9 - (sf - 14) * 0.07);
      g.vong.material.color.set(mau);
      if (ha && sf < 20 && !c.dung) c.burst(c.X + d * 0.9, 0.3, 2, [VANG, TRANG_, mau], 5);
      if (sf === 14 && !c.dung) c.burst(x, 0.2, 16, [mau, TRANG_], 8);
    }
  };
  DAN.tru = {
    tao(g) {
      const than = (g.than = grp(g));
      khoi(than, HOP, mat('#39425a'), 0.72, 0.16, 0.5).position.y = 0.08;
      khoi(than, TRU, mat('#8a93a8'), 0.09, 1.15, 0.09).position.y = 0.7;
      g.cuon = [0, 1, 2, 3, 4].map(i => {
        const m = khoi(than, VONG_DAY, mat('#d9822b'), 0.24 - i * 0.022);
        m.position.y = 0.36 + i * 0.17;
        m.rotation.x = Math.PI / 2;
        return m;
      });
      g.nap = sang(than, VONG_DAY, DIEN_, 0.99, 0.3);
      g.nap.position.y = 1.38;
      g.qua = sang(than, CAU, DIEN_, 0.99, 0.17);
      g.qua.position.y = 1.38;
      g.quang = sang(than, CAU, DIEN_, 0.3, 0.3);
      g.quang.position.y = 1.38;
      g.tia = [set_(than, 4), set_(than, 4)];
    },
    ve(g, q, s) {
      const mau = mauCua(chieuCua(s, q.o), DIEN_),
        nap = (q.age % 90) / 90; // đầy dần tới lần bắn kế
      const k = Math.min(1, q.age / 8, q.life / 10);
      g.than.position.y = -q.y / 100;
      g.than.scale.set(1, Math.max(0.01, k), 1);
      g.nap.rotation.set(Math.PI / 2 + Math.sin(q.age * 0.1) * 0.3, q.age * 0.08, 0);
      g.nap.scale.setScalar(0.44 - nap * 0.18);
      g.qua.material.color.set(nap > 0.85 || q.age % 90 < 4 ? TRANG_ : mau);
      g.qua.scale.setScalar(0.13 + nap * 0.09);
      g.quang.material.color.set(mau);
      g.quang.scale.setScalar(0.2 + nap * 0.24 + Math.sin(q.age * 0.7) * 0.03);
      g.nap.material.color.set(mau);
      g.tia.forEach((t, i) => {
        const a = ngau(Math.floor(q.age / 3) + i * 7) * 6.28,
          r = 0.25 + nap * 0.3;
        t(0, 1.38, Math.cos(a) * r, 1.38 + Math.sin(a) * r, 0.1, Math.floor(q.age / 3) + i, 0.018, mau, 0.1);
      });
    }
  };
  DAN.tiadien = {
    tao(g) {
      g.a = set_(g, 6);
      g.b = set_(g, 5);
      g.dau = sang(g, CAU, TRANG_, 0.99, 0.12);
    },
    ve(g, q, s) {
      const mau = mauCua(chieuCua(s, q.o), DIEN_),
        duoi = -q.d * Math.min(1.3, 0.2 + q.age * 0.15);
      g.dau.position.set(q.d * 0.3, 0, 0);
      g.a(duoi, 0, q.d * 0.3, 0, 0.2, q.age, 0.05, mau);
      g.b(duoi * 0.7, 0, q.d * 0.25, 0, 0.3, q.age + 37, 0.022, mau);
    }
  };

  // ---------- Sốc Điện Hồi Sức: hai tấm sốc, nhịp tim, giật hai phát ----------
  CHIEU['namtuan-ti'] = {
    tao() {
      const g = new T.Group();
      g.tam = [0, 1].map(() => {
        const t = grp(g);
        khoi(t, HOP, mat('#d8332e'), 0.14, 0.38, 0.34);
        khoi(t, HOP, mat('#e4e7ee'), 0.06, 0.36, 0.32).position.x = 0.1;
        khoi(t, TRU, mat('#20202a'), 0.06, 0.2, 0.06).position.x = -0.14;
        return t;
      });
      g.ho = set_(g, 5);
      g.day = set_(g, 6);
      g.tim = Array.from({ length: 8 }, () => sang(g, HOP, 0x5dff8a, 0.99, 1, 0.045, 0.02));
      g.no = [0, 1].map(() => sang(g, VONG_DAY, TRANG_, 0.9, 0.5));
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir,
        mau = mauCua(c.rieng, DIEN_),
        duoi = sf >= 10 && sf < 26;
      const xa = duoi ? 1.02 : 0.6;
      g.tam.forEach((t, i) => {
        t.position.set(c.X + d * (xa + (duoi ? 0 : (i ? 0.12 : -0.12) * Math.abs(Math.sin(sf * 0.8)))), c.Y + (i ? 1.75 : 1.2), 0.45);
        t.scale.x = d;
      });
      g.ho(c.X + d * (xa + 0.12), c.Y + 1.2, c.X + d * (xa + 0.12), c.Y + 1.75, 0.2, sf, 0.035, mau, 0.6);
      g.day(c.X, c.Y + 1.2, c.X + d * (xa - 0.2), c.Y + 1.2, 0.18, 3, 0.016, VANG, 0.3);
      // đường nhịp tim: phẳng, rồi vọt lên đúng lúc giật
      const nhip = [0, 0, 0.12, -0.28, 0.75, -0.4, 0, 0, 0];
      const k = sf < 12 ? 0.25 : 1;
      g.tim.forEach((m, i) => {
        const x0 = c.X + d * (-0.9 + i * 0.3),
          x1 = c.X + d * (-0.9 + (i + 1) * 0.3),
          y0 = c.Y + 2.85 + nhip[i] * k,
          y1 = c.Y + 2.85 + nhip[i + 1] * k;
        m.visible = i <= sf / 1.5 && sf < 32;
        m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.3);
        m.scale.x = Math.hypot(x1 - x0, y1 - y0) + 0.03;
        m.rotation.z = Math.atan2(y1 - y0, x1 - x0);
      });
      g.no.forEach((m, i) => {
        const t = sf - 10 - i * 6;
        m.visible = t >= 0 && t < 7;
        if (!m.visible) return;
        m.position.set(c.X + d * 1.25, c.Y + 1.45, 0.4);
        m.rotation.y = 1.1;
        m.scale.setScalar(0.25 + t * 0.14);
        m.material.opacity = 0.9 - t * 0.12;
        m.material.color.set(i ? mau : TRANG_);
      });
      if ((sf === 10 || sf === 16) && !c.dung) c.burst(c.X + d * 1.25, c.Y + 1.45, 14, [mau, TRANG_, VANG], 8);
    }
  };

  // ---------- Lồng Faraday: lồng điện tròn quanh người ----------
  CHIEU['namtuan-kh'] = {
    tao() {
      const g = new T.Group();
      g.long = grp(g);
      g.doc = [0, 1, 2, 3].map(i => {
        const m = sang(g.long, VONG, DIEN_, 0.99);
        m.rotation.y = (i * Math.PI) / 4;
        return m;
      });
      g.ngang = [-0.6, 0, 0.6].map(y => {
        const m = sang(g.long, VONG, DIEN_, 0.99, Math.sqrt(1 - y * y));
        m.rotation.x = Math.PI / 2;
        m.position.y = y;
        return m;
      });
      g.bong = sang(g.long, CAU, DIEN_, 0.18, 0.96);
      g.tia = Array.from({ length: 6 }, () => set_(g, 4));
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        mau = mauCua(c.rieng, DIEN_),
        x = c.X,
        y = c.Y + 1.15;
      const no = Math.min(1, sf / 8),
        tan = sf < 24 ? 1 : Math.max(0, 1 - (sf - 24) / 8),
        r = (0.35 + no * 1.1) * (1 + (1 - tan) * 0.35);
      g.long.position.set(x, y, 0);
      g.long.scale.setScalar(r);
      g.long.rotation.set(0.15, sf * 0.22, 0);
      for (const m of [...g.doc, ...g.ngang]) {
        m.material.color.set(sf % 3 ? mau : TRANG_);
        m.material.opacity = tan;
      }
      g.bong.material.color.set(mau);
      g.bong.material.opacity = 0.2 * tan;
      g.tia.forEach((t, i) => {
        const a = ngau(Math.floor(sf / 2) * 5 + i) * 6.28,
          dai = sf >= 8 && sf < 24 ? r + 0.45 : 0.001;
        t(x + Math.cos(a) * r * 0.4, y + Math.sin(a) * r * 0.4, x + Math.cos(a) * dai, y + Math.sin(a) * dai, 0.22, sf + i, sf >= 8 && sf < 24 ? 0.03 : 0.001, mau, 0.5);
      });
      if (sf === 8 && !c.dung) c.burst(x, y, 24, [mau, TRANG_, VANG], 10);
    }
  };

  // ---------- Khép Kín Mạch: kéo cầu dao, cột điện khép vào ----------
  CHIEU['namtuan-su'] = {
    tao() {
      const g = new T.Group();
      g.dao = grp(g);
      khoi(g.dao, HOP, mat('#2b3350'), 0.7, 1.1, 0.25).position.y = 0.9;
      khoi(g.dao, HOP, mat('#ffd23c'), 0.62, 0.16, 0.27).position.y = 1.36;
      khoi(g.dao, HOP, mat('#20202a'), 0.12, 0.45, 0.12).position.y = 0.2;
      g.can = grp(g.dao);
      g.can.position.set(0, 0.85, 0.2);
      khoi(g.can, HOP, mat('#c9ccd2'), 0.09, 0.55, 0.09).position.y = 0.27;
      khoi(g.can, CAU, mat('#d8332e'), 0.13).position.y = 0.6;
      g.den = sang(g.dao, CAU, 0x5dff8a, 0.99, 0.09);
      g.den.position.set(0, 1.55, 0.1);
      g.day = set_(g, 12);
      g.vong = [0, 1, 2].map(() => sang(g, VONG, DIEN_, 0.9));
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir,
        mau = mauCua(c.rieng, DIEN_);
      g.dao.position.set(c.X + d * 0.95, c.Y, 0.3);
      g.dao.scale.setScalar(Math.min(1, sf / 6) * (sf < 66 ? 1 : Math.max(0, 1 - (sf - 66) / 10)));
      const sap = Math.min(1, Math.max(0, (sf - 36) / 6));
      g.can.rotation.x = 0.25 + sap * 2.4;
      g.den.material.color.set(sap === 1 ? (sf % 4 < 2 ? 0xff3b4e : TRANG_) : 0x5dff8a);
      const ox = wx(c.o.x);
      g.day(c.X + d * 1.3, c.Y + 0.1, ox, 0.1, 0.16, Math.floor(sf / 3), sf >= 8 && sf < 56 ? 0.025 + sap * 0.03 : 0.001, mau, 0.35);
      g.vong.forEach((m, i) => {
        m.visible = sf < 44;
        m.position.set(c.X, c.Y + 2.95 + i * 0.12, 0);
        m.rotation.set(Math.PI / 2 + Math.sin(sf * 0.12 + i * 2) * 0.45, Math.cos(sf * 0.1 + i) * 0.45, 0);
        m.scale.setScalar(0.45 + i * 0.16);
        m.material.color.set(i === 1 ? TRANG_ : mau);
      });
      if (sf === 42 && !c.dung) {
        c.burst(c.X + d * 0.95, c.Y + 0.9, 20, [VANG, TRANG_, mau], 8);
        c.lac(0.14);
      }
    }
  };
  DAN.khep = {
    tao(g) {
      g.ong = sang(g, TRU, DIEN_, 0.5, 0.5, 4, 0.5);
      g.loi = sang(g, TRU, TRANG_, 0.85, 0.1, 4, 0.1);
      g.tia = [set_(g, 10), set_(g, 10)];
      g.san = sang(g, VONG_DAY, DIEN_, 0.9);
      g.cuc = [-2, 2].map(y => {
        const m = khoi(g, HOP, mat('#39425a'), 0.8, 0.18, 0.5);
        m.position.y = y;
        return m;
      });
    },
    ve(g, q, s) {
      const mau = mauCua(chieuCua(s, q.o), DIEN_),
        r = q.w / 100,
        u = Math.min(1, q.age / 4);
      g.ong.material.color.set(mau);
      g.ong.scale.set(r * 0.25 * u, 4, r * 0.25 * u);
      g.loi.scale.set(0.09 * u, 4, 0.09 * u);
      g.tia.forEach((t, i) => t((i ? 0.25 : -0.25) * r, 2, (i ? -0.1 : 0.1) * r, -2, r * 0.22, q.age + i * 29, 0.085, mau, 0.15));
      g.san.position.y = -1.95;
      g.san.rotation.x = Math.PI / 2;
      g.san.scale.setScalar(r * 0.3 + q.age * 0.035);
      g.san.material.color.set(mau);
    }
  };

  // ---------- Pháo Điện Từ: hai thanh ray, nạp cầu điện, bắn luồng khổng lồ ----------
  CHIEU['namtuan-s2'] = {
    tao() {
      const g = new T.Group();
      g.sung = grp(g);
      for (const y of [-0.34, 0.34]) {
        khoi(g.sung, HOP, mat('#39425a'), 1.3, 0.14, 0.26).position.set(0.65, y, 0);
        for (const x of [0.2, 0.65, 1.1]) khoi(g.sung, HOP, mat('#d9822b'), 0.14, 0.2, 0.32).position.set(x, y, 0);
      }
      g.qua = sang(g.sung, CAU, TRANG_, 0.99);
      g.quang = sang(g.sung, CAU, DIEN_, 0.45);
      g.hut = Array.from({ length: 10 }, () => sang(g.sung, HOP, DIEN_, 0.99, 0.1));
      g.tia = grp(g.sung);
      g.ngoai = sang(g.tia, TRU, DIEN_, 0.35);
      g.giua = sang(g.tia, TRU, DIEN_, 0.75);
      g.loi = sang(g.tia, TRU, TRANG_, 0.99);
      for (const m of [g.ngoai, g.giua, g.loi]) m.rotation.z = Math.PI / 2;
      g.vong = Array.from({ length: 8 }, () => sang(g.tia, VONG_DAY, TRANG_, 0.8));
      g.set = [set_(g.tia, 16), set_(g.tia, 16)];
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir,
        mau = mauCua(c.rieng, DIEN_),
        ban = sf >= 20 && sf < 68;
      g.sung.position.set(c.X + d * 0.55, c.Y + 1.5, 0.35);
      g.sung.scale.set(d * Math.min(1, sf / 7), 1, 1);
      g.sung.visible = sf < 80;
      const nap = Math.min(1, sf / 20),
        tat = ban ? Math.min(1, (68 - sf) / 8) : 0;
      g.qua.position.set(1.0, 0, 0);
      g.qua.scale.setScalar((0.06 + nap * 0.22 + Math.sin(sf * 1.3) * 0.02) * (sf < 68 ? 1 : 0.2));
      g.quang.position.copy(g.qua.position);
      g.quang.scale.setScalar(g.qua.scale.x * 1.7);
      g.quang.material.color.set(mau);
      g.hut.forEach((m, i) => {
        const u = ((sf * 0.09 + ngau(i)) % 1),
          a = ngau(i + 5) * 6.28;
        m.visible = sf < 20;
        m.position.set(1 + Math.cos(a) * 1.3 * (1 - u), Math.sin(a) * 1.3 * (1 - u), 0);
        m.material.color.set(mau);
      });
      g.tia.visible = ban;
      if (!ban) return;
      const dai = Math.min(11, (sf - 19) * 2.4),
        giat = 1 + Math.sin(sf * 1.9) * 0.1;
      for (const [m, r] of [[g.ngoai, 0.62], [g.giua, 0.34], [g.loi, 0.15]]) {
        m.scale.set(r * tat * giat, dai, r * tat * giat);
        m.position.set(1 + dai / 2, 0, 0);
      }
      g.ngoai.material.color.set(mau);
      g.giua.material.color.set(mau);
      g.vong.forEach((m, i) => {
        const x = ((i * 1.35 + sf * 0.55) % 10.8) + 1;
        m.visible = x < 1 + dai;
        m.position.set(x, 0, 0);
        m.rotation.y = 1.25;
        m.scale.setScalar(0.62 * tat * (1 + Math.sin(i + sf * 0.5) * 0.15));
      });
      g.set.forEach((t, i) => t(1, i ? 0.4 : -0.4, 1 + dai, i ? -0.3 : 0.3, 0.45, sf + i * 31, 0.035 * tat + 0.001, mau, 0.2));
      if (!c.dung) {
        c.burst(c.X + d * 1.6, c.Y + 1.5, 3, [mau, TRANG_], 7);
        c.burst(c.X + d * (1.6 + ngau(sf) * 6), 0.1, 2, [mau, VANG], 4);
        c.lac(0.07);
      }
    }
  };
})(window);
