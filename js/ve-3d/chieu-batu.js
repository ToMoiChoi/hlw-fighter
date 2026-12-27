// Vẽ 3D: hiệu ứng riêng của võ sĩ batu; khung và chú giải ở chieu-rieng.js. Chủ đề dưỡng sinh: khí, âm dương, quạt giấy
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, T, glow, SP, add, tor, grp, chieuCua } = G.Ve3;
  const PI = Math.PI,
    TAU = PI * 2,
    kep = v => Math.min(1, Math.max(0, v));
  const TRON = new T.CircleGeometry(1, 40),
    NUA = new T.CircleGeometry(1, 24, 0, PI),
    VANH = new T.RingGeometry(0.88, 1, 48),
    CUNG = new T.RingGeometry(0.72, 1, 32, 1, 0, PI * 0.8),
    QUAT = new T.RingGeometry(0.25, 1, 24, 1, 0.35, PI - 0.7);
  const NGOC = '#63e0b4';

  // bộ chất liệu riêng cho mỗi vật thể để làm mờ và đổi màu theo trang phục
  function bo() {
    const m = (c, op) => {
      const x = glow(c, 0.99);
      x.opacity = op;
      x.side = T.DoubleSide;
      x.depthWrite = false;
      x.userData.op = op;
      return x;
    };
    return { ngoc: m(NGOC, 0.85), nhat: m(0xc8ffe6, 0.4), trang: m(0xffffff, 0.95), den: m(0x1f4a40, 0.9) };
  }
  const nhuom = (b, rieng) => b.ngoc.color.set(rieng ? rieng.col : NGOC);
  const mo = (m, k) => (m.opacity = m.userData.op * kep(k));
  const phu = (cha, geo, m, pos, rot, sc) => add(cha, geo, m, pos, rot, sc, false);
  // hình âm dương bán kính 1, mặt quay về +Z
  function amduong(cha, b) {
    const g = grp(cha);
    phu(g, NUA, b.trang, [0, 0, 0]);
    phu(g, NUA, b.den, [0, 0, 0], [0, 0, PI]);
    phu(g, TRON, b.trang, [0.5, 0, 0.01], null, [0.5, 0.5, 1]);
    phu(g, TRON, b.den, [-0.5, 0, 0.012], null, [0.5, 0.5, 1]);
    phu(g, TRON, b.den, [0.5, 0, 0.02], null, [0.14, 0.14, 1]);
    phu(g, TRON, b.trang, [-0.5, 0, 0.022], null, [0.14, 0.14, 1]);
    phu(g, VANH, b.ngoc, [0, 0, 0.03], null, [1.12, 1.12, 1]);
    return g;
  }
  // quạt giấy xoè
  function quat(cha, b) {
    const g = grp(cha);
    phu(g, QUAT, b.trang, [0, 0, 0]);
    for (let i = 0; i < 5; i++) {
      const a = 0.4 + (i * (PI - 0.8)) / 4;
      phu(g, SP, b.ngoc, [Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.02], [0, 0, a], [0.5, 0.025, 0.02]);
    }
    return g;
  }

  // ---------- Cầu Khí: gom khí vào hai lòng bàn tay rồi đẩy ----------
  CHIEU['batu-sp'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.am = amduong(g, b);
      g.hat = [0, 1, 2, 3, 4, 5].map(() => phu(g, SP, b.ngoc, [0, 0, 0], null, [0.07, 0.07, 0.07]));
      g.song = phu(g, VANH, b.nhat, [0, 0, 0]);
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        s = c.m.s;
      nhuom(g.b, c.rieng);
      g.position.set(X + dir * 0.7, Y + 1.3, 0.4);
      const gom = kep(sf / s);
      g.am.visible = sf < s;
      g.am.scale.setScalar(0.15 + gom * 0.3);
      g.am.rotation.z = -dir * sf * 0.45;
      g.hat.forEach((h, i) => {
        const a = (i * TAU) / 6 + sf * 0.3,
          r = 1.2 * (1 - gom);
        h.visible = sf < s;
        h.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      });
      const v = sf >= s ? kep((sf - s) / 12) : 0;
      g.song.visible = sf >= s && v < 1;
      g.song.scale.setScalar(0.4 + v * 1.2);
      g.song.rotation.y = dir * 0.9;
      mo(g.b.nhat, 2 - v * 2);
    }
  };

  // ---------- Hít Vào Thở Ra: vòng khí thu vào khi hít, hạt khí bốc lên quanh người ----------
  CHIEU['batu-un'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.san = amduong(g, b);
      g.vong = [0, 1, 2].map(() => {
        const v = bo();
        return { b: v, m: phu(g, tor(1, 0.025), v.ngoc, [0, 0, 0], [PI / 2, 0, 0]) };
      });
      g.hat = [];
      for (let i = 0; i < 12; i++) g.hat.push(phu(g, SP, i % 3 ? b.ngoc : b.trang, [0, 0, 0], null, [0.06, 0.1, 0.06]));
      return g;
    },
    ve(g, c) {
      const { sf, X, Y } = c,
        hien = kep(sf / 8);
      nhuom(g.b, c.rieng);
      g.position.set(X, Y, 0);
      g.san.rotation.set(-PI / 2 + 0.12, 0, sf * 0.05);
      g.san.position.y = 0.04;
      g.san.scale.setScalar(0.3 + hien * 0.75);
      g.vong.forEach((w, i) => {
        nhuom(w.b, c.rieng);
        const k = 1 - ((sf * 0.035 + i / 3) % 1); // thu từ ngoài vào
        w.m.position.y = 0.3 + (1 - k) * 1.8;
        w.m.scale.setScalar(0.35 + k * 1.1);
        mo(w.b.ngoc, (1 - k) * hien);
      });
      g.hat.forEach((h, i) => {
        const k = (sf * 0.025 + i / 12) % 1,
          a = i * 2.4 + sf * 0.06;
        h.position.set(Math.cos(a) * (0.75 - k * 0.3), k * 2.9, Math.sin(a) * 0.5);
        h.visible = sf > 6;
      });
    }
  };

  // ---------- Điểm Huyệt: vệt chỉ lực thẳng, huyệt đạo sáng lên trên người đối thủ ----------
  CHIEU['batu-ti'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.tia = phu(g, SP, b.trang, [0, 0, 0]);
      g.ngon = phu(g, SP, b.ngoc, [0, 0, 0]);
      g.huyet = grp(g);
      phu(g.huyet, VANH, b.ngoc, [0, 0, 0]);
      phu(g.huyet, VANH, b.trang, [0, 0, 0], null, [0.55, 0.55, 1]);
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        phu(g.huyet, SP, b.trang, [Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0], [0, 0, a], [0.35, 0.045, 0.02]);
      }
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y, p } = c,
        s = c.m.s,
        ra = sf >= s && sf < s + c.m.a + 4;
      nhuom(g.b, c.rieng);
      g.position.set(X, Y, 0.5);
      g.tia.visible = g.ngon.visible = ra;
      g.tia.position.set(dir * 1.05, 1.5, 0);
      g.tia.scale.set(0.75, 0.04, 0.04);
      g.ngon.position.set(dir * 1.75, 1.5, 0);
      g.ngon.scale.setScalar(0.13);
      // trúng rồi thì dấu huyệt đạo hiện trên đối thủ
      const t = p.hit ? sf - p.hit : -1;
      g.huyet.visible = t >= 0;
      if (t >= 0) {
        g.huyet.position.set(c.wx(c.o.x) - X, c.o.y / 100 + 1.45 - Y, 0.1);
        g.huyet.scale.setScalar(0.3 + kep(t / 5) * 0.3 + Math.sin(t * 0.8) * 0.03);
        g.huyet.rotation.z = t * 0.12;
      }
    }
  };

  // ---------- Hạc Trắng Lui Bước: quạt lớn phất xuống, lông hạc bay lại ----------
  CHIEU['batu-kh'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.quat = quat(g, b);
      g.vet = phu(g, CUNG, b.nhat, [0, 0, -0.05]);
      g.long = [0, 1, 2, 3, 4, 5, 6].map(() => phu(g, SP, b.trang, [0, 0, 0], null, [0.2, 0.045, 0.02]));
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        q = kep((sf - 4) / 8);
      nhuom(g.b, c.rieng);
      g.position.set(X, Y + 1.4, 0.55);
      const a = 2.2 - q * 3.2;
      g.quat.visible = sf < 22;
      g.quat.position.set(dir * Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0);
      g.quat.rotation.z = dir * (a - PI / 2);
      g.quat.scale.setScalar(0.95);
      g.vet.visible = sf >= 6 && sf < 24;
      g.vet.scale.set(dir * 1.7, 1.7, 1);
      g.vet.rotation.z = -dir * 1;
      mo(g.b.nhat, (24 - sf) / 10);
      g.long.forEach((l, i) => {
        const t = sf - 9 - i;
        l.visible = t > 0 && t < 30;
        l.position.set(dir * (0.5 + i * 0.12 + t * 0.02), 0.5 - i * 0.18 - t * 0.035 + Math.sin(t * 0.3 + i) * 0.12, 0);
        l.rotation.z = Math.sin(t * 0.25 + i) * 0.9;
      });
    }
  };

  // ---------- Bài Quyền: mỗi thế để lại một vệt cung một góc, quạt chạy quanh người, đếm nhịp bằng chấm ----------
  CHIEU['batu-su'] = {
    tao() {
      const g = new T.Group();
      g.the = [0, 1, 2, 3, 4, 5].map(() => {
        const b = bo(),
          n = grp(g);
        phu(n, CUNG, b.ngoc, [0, 0, 0]);
        phu(n, CUNG, b.trang, [0, 0, 0.02], null, [0.78, 0.78, 1]);
        return { b, n };
      });
      const b = (g.b = bo());
      g.quat = quat(g, b);
      g.dem = [0, 1, 2, 3, 4, 5].map(() => phu(g, SP, b.ngoc, [0, 0, 0], null, [0.11, 0.11, 0.05]));
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        m = c.m;
      nhuom(g.b, c.rieng);
      g.position.set(X, Y, 0.55);
      const GOC = [-0.6, 1.1, 2.6, 0.2, -1.4, -0.3];
      g.the.forEach(({ b, n }, i) => {
        nhuom(b, c.rieng);
        const t = sf - m.s - i * m.gap;
        n.visible = t >= 0 && t < 11;
        if (!n.visible) return;
        n.position.set(dir * 0.55, 1.35 + (i % 3) * 0.25 - 0.25, 0);
        n.scale.set(dir * (1 + t * 0.09), 1 + t * 0.09, 1);
        n.rotation.z = dir * (GOC[i] + t * 0.12);
        mo(b.ngoc, 1 - t / 11);
        mo(b.trang, 1 - t / 8);
      });
      const q = sf * 0.42;
      g.quat.visible = sf >= m.s && sf < m.s + m.a;
      g.quat.position.set(Math.cos(q) * 1.15 * dir, 1.4 + Math.sin(q) * 0.8, Math.sin(q) * 0.2);
      g.quat.rotation.z = q * dir - (dir * PI) / 2;
      g.quat.scale.setScalar(0.6);
      g.dem.forEach((o, i) => {
        o.visible = sf >= m.s + i * m.gap && sf < m.s + m.a + 8;
        o.position.set((i - 2.5) * 0.3, 3.05, 0);
      });
      if (sf >= m.s && sf < m.s + m.a && !c.dung && sf % 4 === 0) c.burst(X + dir * 1.2, Y + 0.15, 3, [0xc8ffe6, 0xffffff], 4);
    }
  };

  // ---------- Thái Cực Đồ: vòng âm dương lớn xoay trước mặt, hai dải khí cuốn đối thủ vào ----------
  CHIEU['batu-s2'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.san = amduong(g, b);
      const dung = bo();
      g.db = dung;
      g.tuong = amduong(g, dung);
      g.hat = [];
      for (let i = 0; i < 28; i++) g.hat.push(phu(g, SP, i % 2 ? b.trang : b.ngoc, [0, 0, 0], null, [0.11, 0.11, 0.11]));
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        m = c.m,
        no = kep(sf / m.s),
        het = m.s + m.a,
        tat = kep((het + 14 - sf) / 14);
      nhuom(g.b, c.rieng);
      nhuom(g.db, c.rieng);
      for (const k in g.db) mo(g.db[k], 0.42 * tat);
      g.position.set(X, Y, 0);
      g.san.position.set(dir * 2.1, 0.05, 0);
      g.san.rotation.set(-PI / 2 + 0.16, 0, -dir * sf * 0.14);
      g.san.scale.setScalar(no * 2.3 * (0.4 + 0.6 * tat));
      g.tuong.position.set(dir * 1.7, 1.45, -0.45);
      g.tuong.rotation.z = -dir * sf * 0.2;
      g.tuong.scale.setScalar(no * 1.45 * (sf > het ? 1 + (sf - het) * 0.08 : 1));
      g.hat.forEach((h, i) => {
        const k = ((i >> 1) / 14 + sf * 0.016) % 1,
          a = (i % 2) * PI + k * 7 + sf * 0.17,
          r = 2.4 * (1 - k);
        h.visible = sf > m.s && sf < het;
        h.position.set(dir * 1.7 + Math.cos(a) * r * dir, 1.45 + Math.sin(a) * r * 0.62, 0.5);
        h.scale.setScalar(0.05 + k * 0.1);
      });
      if (sf >= m.s && sf < het) c.lac(0.12);
    }
  };

  // ---------- Khí đang nạp: vòng khí và đốm sáng quanh người, càng đầy càng dày; đầy thì đổi vàng ----------
  TRANG.khi = {
    co: p => p.khi > 0,
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.vong = [0, 1].map(() => phu(g, tor(0.72, 0.028), b.ngoc, [0, 0, 0], [PI / 2, 0, 0]));
      g.dom = [];
      for (let i = 0; i < 10; i++) g.dom.push(phu(g, SP, b.ngoc, [0, 0, 0], null, [0.09, 0.09, 0.09]));
      return g;
    },
    ve(g, c) {
      const { p, X, Y, t } = c,
        k = p.khi / 100;
      g.b.ngoc.color.set(p.khi >= 100 ? '#ffd84a' : c.rieng ? c.rieng.col : NGOC);
      g.position.set(X, Y, 0);
      g.vong.forEach((v, i) => {
        v.visible = k > i * 0.45;
        v.position.y = 0.2 + i * 0.55 + Math.sin(t * 0.07 + i * 2) * 0.1;
        v.scale.setScalar(0.85 + k * 0.3 - i * 0.12);
      });
      const n = Math.ceil(k * 10);
      g.dom.forEach((d, i) => {
        d.visible = i < n;
        const a = (i * TAU) / Math.max(1, n) + t * 0.08;
        d.position.set(Math.cos(a) * 0.85, 1.35 + Math.sin(a * 2 + i) * 0.9, Math.sin(a) * 0.6);
      });
    }
  };

  // ---------- đạn ----------
  DAN.khicau = {
    tao(g) {
      const b = (g.userData.b = bo());
      g.userData.loi = amduong(g, b);
      g.userData.vo = phu(g, SP, b.nhat, [0, 0, 0]);
      g.userData.quy = [0, 1].map(() => phu(g, tor(0.6, 0.022), b.ngoc, [0, 0, 0]));
    },
    ve(g, q, s) {
      const u = g.userData;
      nhuom(u.b, chieuCua(s, q.o));
      const tat = kep(q.life / 12);
      g.scale.setScalar(Math.min(1, 0.4 + q.age / 12) * (0.4 + 0.6 * tat));
      u.loi.scale.setScalar(0.33);
      u.loi.rotation.z = -q.d * q.age * 0.18;
      u.vo.scale.setScalar(0.5 + Math.sin(q.age * 0.25) * 0.04);
      u.quy.forEach((r, i) => r.rotation.set(q.age * 0.07 + i * 1.6, q.age * 0.1 + i, 0));
    }
  };
  DAN.gioquet = {
    tao(g) {
      const b = (g.userData.b = bo());
      g.userData.luoi = [0, 1, 2].map(() => phu(g, CUNG, b.trang, [0, 0, 0]));
      g.userData.bui = phu(g, SP, b.nhat, [0, -0.2, 0], null, [0.6, 0.12, 0.3]);
    },
    ve(g, q, s) {
      const u = g.userData;
      nhuom(u.b, chieuCua(s, q.o));
      u.luoi.forEach((l, i) => {
        const r = 0.5 - i * 0.1;
        l.position.set(-q.d * i * 0.28, -0.3, 0);
        l.scale.set(q.d * r, r * (1 + Math.sin(q.age * 0.8 + i) * 0.15), 1);
        l.rotation.z = -q.d * 0.75;
      });
    }
  };
})(window);
