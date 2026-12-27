// Vẽ 3D: hiệu ứng riêng của võ sĩ pe; khung và chú giải ở chieu-rieng.js
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, DAN, T, PI, SP, tor, add, grp, chieuCua } = G.Ve3;

  const HOP = new T.BoxGeometry(1, 1, 1),
    NON = new T.ConeGeometry(1, 1, 4),
    LUA = 0xe8455f, VANG = 0xffd05c, TRANG_KEM = 0xfff2e0;
  const mo = (c, op = 0.95) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide });
  const kep = v => Math.max(0, Math.min(1, v));
  const nhuom = (g, rieng) => {
    g.m.color.set(rieng ? rieng.col : LUA);
    g.v.color.set(rieng ? rieng.mau[2] : VANG);
  };

  // dải lụa: n đoạn dẹt nối nhau theo đường diem(u), u từ 0 (tay) tới 1 (đầu dải)
  const daiLua = (cha, m, n) => Array.from({ length: n }, () => add(cha, HOP, m, [0, 0, 0], null, null, false));
  function keo(ds, diem, day, hien = true) {
    let a = diem(0);
    ds.forEach((doan, i) => {
      doan.visible = hien;
      if (!hien) return;
      const u = (i + 1) / ds.length,
        b = diem(u),
        dx = b[0] - a[0],
        dy = b[1] - a[1];
      doan.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, b[2] || 0);
      doan.rotation.z = Math.atan2(dy, dx);
      doan.scale.set(Math.hypot(dx, dy) * 1.15 + 0.01, day * (0.55 + 0.45 * Math.abs(Math.cos(u * 11))), 0.03);
      a = b;
    });
  }
  // chiếc nơ: hai cánh nón và một nút tròn
  function no(cha, m, giua) {
    const g = grp(cha);
    for (const h of [-1, 1]) add(g, NON, m, [h * 0.17, 0, 0], [0, 0, h * PI / 2], [0.15, 0.3, 0.07], false);
    add(g, SP, giua, [0, 0, 0.04], null, [0.09, 0.09, 0.07], false);
    return g;
  }
  const khung = f => ({
    tao() {
      const g = new T.Group();
      g.m = mo(LUA);
      g.v = mo(VANG);
      g.w = mo(TRANG_KEM, 0.75);
      f(g);
      return g;
    }
  });

  // ---------- Quất Lụa Hoa: dải lụa uốn sóng bung ra thật xa, nơ ở đầu, còn treo đó chờ cú nối ----------
  CHIEU['pe-sp'] = Object.assign(khung(g => {
    g.day = daiLua(g, g.m, 30);
    g.vien = daiLua(g, g.v, 30);
    g.no = no(g, g.m, g.v);
    g.tia = Array.from({ length: 6 }, () => add(g, NON, g.w, [0, 0, 0], null, null, false));
  }), {
    ve(g, c) {
      nhuom(g, c.rieng);
      const d = c.dir, t = c.sf, x0 = c.X + d * 0.55, y0 = c.Y + 1.35;
      const dai = t < 8 ? 0 : kep((t - 8) / 4) * (t > 22 ? 1 - kep((t - 22) / 14) * 0.35 : 1);
      const rung = t < 17 ? 0.34 : 0.34 * (1 - kep((t - 17) / 8)) + 0.07;
      const diem = lech => u => [x0 + d * u * 2.85 * dai, y0 + Math.sin(u * 11 - t * 0.7) * rung * Math.sin(u * PI) + lech + (t > 20 ? -Math.sin(u * PI) * 0.3 : 0), 0.3];
      keo(g.day, diem(0), 0.13, dai > 0);
      keo(g.vien, diem(-0.1), 0.04, dai > 0);
      const dau = diem(0)(1);
      g.no.visible = dai > 0.3;
      g.no.position.set(dau[0], dau[1], 0.35);
      g.no.scale.setScalar(1.3 + (t >= 14 ? Math.sin(t * 0.8) * 0.2 : 0));
      g.tia.forEach((m, i) => {
        const a = (i * PI) / 3, u = t - 11;
        m.visible = u >= 0 && u < 6;
        const r = 0.25 + u * 0.09;
        m.position.set(dau[0] + Math.cos(a) * r, dau[1] + Math.sin(a) * r, 0.4);
        m.rotation.z = a - PI / 2;
        m.scale.set(0.05, 0.3, 0.02);
      });
    }
  });

  // ---------- Giật Lụa Về: dây căng tới người đối thủ, quấn vòng, mũi tên chạy ngược về Pe ----------
  CHIEU['pe-keo'] = Object.assign(khung(g => {
    g.day = daiLua(g, g.m, 16);
    g.quan = [0, 1, 2].map(() => add(g, tor(0.46, 0.05), g.m, [0, 0, 0], [PI / 2, 0, 0], null, false));
    g.mui = [0, 1, 2, 3].map(() => add(g, NON, g.v, [0, 0, 0], null, [0.14, 0.26, 0.04], false));
    g.no = no(g, g.m, g.v);
  }), {
    ve(g, c) {
      nhuom(g, c.rieng);
      const d = c.dir, t = c.sf, x0 = c.X + d * 0.5, y0 = c.Y + 1.3;
      const x1 = c.wx(c.o.x), y1 = c.o.y / 100 + 1.25;
      const gan = Math.abs(x1 - x0) < 5.2 && (x1 - x0) * d > 0;
      const dai = kep((t - 2) / 4), hien = t > 2 && t < 24;
      const xa = gan ? x1 : x0 + d * 3.6, ya = gan ? y1 : y0;
      keo(g.day, u => [x0 + (xa - x0) * u * dai, y0 + (ya - y0) * u * dai + Math.sin(u * 20 + t) * 0.03, 0.35], 0.1, hien);
      g.quan.forEach((m, i) => {
        m.visible = hien && gan && t >= 6;
        m.position.set(x1, y1 - 0.45 + i * 0.36, 0);
        m.rotation.set(PI / 2 + Math.sin(t * 0.4 + i) * 0.18, 0, 0);
        m.scale.setScalar(1.25 - kep((t - 6) / 5) * 0.3);
      });
      g.mui.forEach((m, i) => {
        m.visible = t >= 7 && t < 22;
        const u = 1 - ((t * 0.09 + i * 0.25) % 1);
        m.position.set(x0 + (xa - x0) * u, y0 + 0.4 + (ya - y0) * u, 0.4);
        m.rotation.z = d * PI / 2;
      });
      g.no.visible = hien;
      g.no.position.set(x0 + (xa - x0) * dai, y0 + (ya - y0) * dai + 0.05, 0.45);
    }
  });

  // móc lụa lên một điểm neo trên cao rồi đu: dây từ neo xuống tay, kèm nơ ở neo và vệt cung sau lưng
  function duLen(g, c, neoX, neoY, hien) {
    const x0 = c.X + c.dir * 0.12, y0 = c.Y + 2.05;
    keo(g.day, u => [neoX + (x0 - neoX) * u + Math.sin(u * PI) * Math.sin(c.sf * 0.6) * 0.06, neoY + (y0 - neoY) * u, -0.15], 0.1, hien);
    keo(g.vien, u => [neoX + 0.09 + (x0 - neoX) * u, neoY + (y0 - neoY) * u, -0.18], 0.035, hien);
    g.no.visible = hien;
    g.no.position.set(neoX, neoY, 0);
    g.no.scale.setScalar(1.6);
  }
  // vệt đuôi theo đường bay của Pe (nhớ mấy vị trí gần nhất)
  function vetBay(g, c, hien) {
    if (c.sf < 2 || !g.cu) g.cu = [];
    if (!c.dung) g.cu.push([c.X, c.Y + 1.1]);
    if (g.cu.length > 9) g.cu.shift();
    const n = g.cu.length - 1;
    keo(g.duoi, u => {
      const k = Math.round((1 - u) * n);
      return [g.cu[k][0], g.cu[k][1], -0.3];
    }, 0.34, hien && n > 1);
  }
  const duKhung = khung(g => {
    g.day = daiLua(g, g.m, 14);
    g.vien = daiLua(g, g.v, 14);
    g.duoi = daiLua(g, g.w, 8);
    g.no = no(g, g.m, g.v);
    g.bui = [0, 1, 2, 3, 4].map(() => add(g, SP, g.w, [0, 0, 0], null, null, false));
  });
  const buiDap = (g, c, u) => {
    g.bui.forEach((m, i) => {
      m.visible = u >= 0 && u < 10;
      m.position.set(c.X + (i - 2) * (0.2 + u * 0.09), 0.12 + u * 0.02, 0.4);
      m.scale.setScalar(Math.max(0.02, 0.17 - u * 0.014));
    });
  };

  // ---------- Đu Lụa Đạp Gót ----------
  CHIEU['pe-duk'] = Object.assign({}, duKhung, {
    ve(g, c) {
      nhuom(g, c.rieng);
      if (c.sf <= 1) g.neo = c.X + c.dir * Math.min(2.4, Math.max(0.6, Math.abs(c.wx(c.o.x) - c.X) * 0.6));
      duLen(g, c, g.neo, 4.6, c.sf >= 2 && c.sf < 20);
      vetBay(g, c, c.sf >= 4 && c.sf < 26);
      buiDap(g, c, c.sf - 21);
    }
  });
  // ---------- Đu Lụa Qua Đầu: neo ngay trên đầu đối thủ ----------
  CHIEU['pe-un'] = Object.assign({}, duKhung, {
    ve(g, c) {
      nhuom(g, c.rieng);
      if (c.sf <= 1) g.neo = c.wx(c.o.x);
      duLen(g, c, g.neo, 5.1, c.sf >= 3 && c.sf < 34);
      vetBay(g, c, c.sf >= 7 && c.sf < 40);
      buiDap(g, c, c.sf - 38);
    }
  });

  // ---------- Quét Lụa Giật Chân: dải lụa trườn sát sàn, thòng lọng siết cổ chân ----------
  CHIEU['pe-ti'] = Object.assign(khung(g => {
    g.day = daiLua(g, g.m, 26);
    g.vien = daiLua(g, g.v, 26);
    g.vong = [0, 1].map(() => add(g, tor(0.34, 0.055), g.m, [0, 0, 0], [PI / 2, 0, 0], null, false));
    g.bui = Array.from({ length: 7 }, () => add(g, SP, g.w, [0, 0, 0], null, null, false));
  }), {
    ve(g, c) {
      nhuom(g, c.rieng);
      const d = c.dir, t = c.sf, x0 = c.X + d * 0.5;
      const dai = kep((t - 11) / 4) * (1 - kep((t - 24) / 9)), hien = t >= 11 && t < 33;
      const diem = lech => u => [x0 + d * u * 2.9 * dai, 0.14 + lech + (1 - u) * (1 - u) * 0.75 + Math.abs(Math.sin(u * 8 - t * 0.6)) * 0.14, 0.35];
      keo(g.day, diem(0), 0.12, hien);
      keo(g.vien, diem(-0.08), 0.04, hien);
      const xo = c.wx(c.o.x), trung = Math.abs(xo - c.X) < 3.6 && (xo - c.X) * d > 0;
      g.vong.forEach((m, i) => {
        m.visible = hien && t >= 14 && t < 26;
        m.position.set(trung ? xo : x0 + d * 2.9 * dai, c.o.y / 100 + 0.2 + i * 0.17, 0);
        m.scale.setScalar(1.3 - kep((t - 14) / 5) * 0.4);
      });
      g.bui.forEach((m, i) => {
        const u = t - 14 - i * 0.6;
        m.visible = u >= 0 && u < 12;
        m.position.set(x0 + d * (0.4 + i * 0.4), 0.1 + u * 0.035, 0.6);
        m.scale.setScalar(Math.max(0.02, 0.13 - u * 0.009));
      });
    }
  });

  // ---------- Lụa Trời Buông: dây nối thẳng tới đối thủ, Pe xoáy theo dây, lụa xoắn quanh người ----------
  CHIEU['pe-kh'] = Object.assign(khung(g => {
    g.day = daiLua(g, g.m, 14);
    g.xoan = daiLua(g, g.v, 36);
    g.quan = add(g, tor(0.42, 0.05), g.m, [0, 0, 0], [PI / 2, 0, 0], null, false);
    g.vong = add(g, tor(0.8, 0.04), g.w, [0, 0.08, 0], [PI / 2, 0, 0], null, false);
  }), {
    ve(g, c) {
      nhuom(g, c.rieng);
      const d = c.dir, t = c.sf, x0 = c.X + d * 0.15, y0 = c.Y + 1.9, x1 = c.wx(c.o.x), y1 = c.o.y / 100 + 1.6;
      const bay = t < 30 && c.Y > 0.02;
      const dai = kep((t - 2) / 6);
      keo(g.day, u => [x0 + (x1 - x0) * u * dai, y0 + (y1 - y0) * u * dai, 0.3], 0.09, t > 2 && bay);
      keo(g.xoan, u => [c.X + Math.sin(u * 14 - t * 0.8) * (0.25 + u * 0.35), c.Y + 0.1 + u * 2.1, Math.cos(u * 14 - t * 0.8) * 0.6], 0.09, t >= 8 && bay);
      g.quan.visible = t >= 8 && bay;
      g.quan.position.set(x1, y1 - 0.3, 0);
      g.vong.visible = t >= 30 && t < 42;
      g.vong.position.set(c.X, 0.08, 0);
      g.vong.scale.setScalar(0.5 + (t - 30) * 0.14);
    }
  });

  // ---------- KÉN LỤA: ba dải lụa phóng tới, quấn thành kén quanh đối thủ, siết theo từng nhịp ----------
  CHIEU['pe-su'] = Object.assign(khung(g => {
    g.day = [0, 1, 2].map(i => daiLua(g, i === 1 ? g.v : g.m, 22));
    g.ken = Array.from({ length: 8 }, (_, i) => add(g, tor(0.55, 0.075), i % 3 === 2 ? g.v : g.m, [0, 0, 0], [PI / 2, 0, 0], null, false));
    g.no = no(g, g.m, g.v);
    g.san = [0, 1].map(i => add(g, tor(1, 0.04), i ? g.v : g.m, [0, 0.06, 0], [PI / 2, 0, 0], null, false));
  }), {
    ve(g, c) {
      nhuom(g, c.rieng);
      const d = c.dir, t = c.sf, x0 = c.X + d * 0.5, y0 = c.Y + 1.4;
      const x1 = c.wx(c.o.x), y1 = c.o.y / 100;
      const trung = (x1 - c.X) * d > 0 && Math.abs(x1 - c.X) < 7;
      const xa = trung ? x1 : x0 + d * 5.4, hien = t >= 8 && t < 52, dai = kep((t - 8) / 5);
      g.day.forEach((day, i) =>
        keo(day, u => [x0 + (xa - x0) * u * dai, y0 + (y1 + 0.5 + i * 0.6 - y0) * u * dai + Math.sin(u * 9 - t * 0.5 + i * 2.1) * 0.4 * Math.sin(u * PI), 0.25 + i * 0.05], 0.09, hien));
      // siết: mỗi 10 khung kén bó lại một nhịp
      const nhip = 1 - kep(((t - 12) % 10) / 4) * 0.22;
      const bung = kep((t - 48) / 8);
      g.ken.forEach((m, i) => {
        m.visible = trung && t >= 13 + i && t < 56;
        m.position.set(x1, y1 + 0.2 + i * 0.3, 0);
        m.rotation.set(PI / 2 + Math.sin(t * 0.3 + i) * 0.22, Math.cos(t * 0.3 + i) * 0.18, 0);
        m.scale.setScalar((i === 0 || i === 7 ? 0.85 : 1.15) * nhip * (1 + bung * 1.8));
      });
      g.no.visible = trung && t >= 22 && t < 50;
      g.no.position.set(x1, y1 + 2.75, 0.4);
      g.no.scale.setScalar(2.4 * nhip);
      g.san.forEach((m, i) => {
        m.visible = t < 50;
        m.position.set(c.X, 0.06, 0);
        m.scale.setScalar(0.6 + ((t * 0.05 + i * 0.5) % 1) * 1.2);
      });
      if (t >= 12 && t < 48 && (t - 12) % 10 === 0) c.lac(0.12);
    }
  });

  // ---------- Lưới Lụa: lúc tung, lụa toả từ người xuống sàn; tấm lưới là viên đạn luoilua bên dưới ----------
  CHIEU['pe-s2'] = Object.assign(khung(g => {
    g.day = Array.from({ length: 6 }, (_, i) => daiLua(g, i % 2 ? g.v : g.m, 14));
    g.no = no(g, g.m, g.v);
  }), {
    ve(g, c) {
      nhuom(g, c.rieng);
      const t = c.sf, x1 = c.wx(c.o.x), x0 = c.X, y0 = c.Y + 2.1;
      const dai = kep((t - 2) / 10), hien = t >= 2 && t < 30;
      g.day.forEach((day, i) => {
        const dich = x1 + (i - 2.5) * 0.8;
        keo(day, u => [x0 + (dich - x0) * u * dai, y0 + (0.1 - y0) * u * dai + Math.sin(u * PI) * (1.5 - i * 0.12), -0.4 + i * 0.16], 0.08 * (1 - kep((t - 18) / 12)) + 0.01, hien);
      });
      g.no.visible = t < 16;
      g.no.position.set(x0, c.Y + 2.8, 0.3);
      g.no.scale.setScalar(kep(t / 10) * 2.6);
    }
  });

  // Lưới lụa nằm sàn: các dải đan chéo trong bề rộng vùng trúng, nơ ở các nút, hai cọc hai đầu
  DAN.luoilua = {
    tao(g) {
      g.m = mo(LUA, 0.92);
      g.v = mo(VANG, 0.92);
      g.luoi = grp(g);
      for (let i = 0; i < 9; i++)
        for (const h of [-1, 1]) {
          const x = -1.7 + i * 0.425;
          add(g.luoi, HOP, i % 2 ? g.v : g.m, [x, -0.22, h * 0.05], [0, 0, h * 0.72], [0.035, 1.0, 0.035], false);
        }
      for (const y of [-0.38, 0.14]) add(g.luoi, HOP, g.m, [0, y, 0.1], null, [4.2, 0.06, 0.05], false);
      g.no = [-2.1, -1.05, 0, 1.05, 2.1].map((x, i) => {
        const n = no(g.luoi, i % 2 ? g.v : g.m, g.v);
        n.position.set(x, 0.16, 0.16);
        return n;
      });
      // vài sợi trồi lên quấn chân
      g.soi = [-1.2, -0.4, 0.4, 1.2].map((x, i) => add(g.luoi, tor(0.24, 0.035, PI * 1.5), i % 2 ? g.v : g.m, [x, 0.1, 0.2], null, null, false));
    },
    ve(g, q, s) {
      const bo = chieuCua(s, q.o);
      nhuom(g, bo);
      const moc = Math.min(1, q.age / 8, q.life / 10);
      g.luoi.scale.set(q.w / 420, moc, 1);
      g.luoi.position.y = (moc - 1) * 0.35;
      g.no.forEach((n, i) => (n.rotation.z = Math.sin(q.age * 0.15 + i) * 0.3));
      g.soi.forEach((m, i) => {
        m.position.y = 0.05 + Math.abs(Math.sin(q.age * 0.12 + i * 1.4)) * 0.35;
        m.rotation.z = q.age * 0.08 * (i % 2 ? 1 : -1);
      });
    }
  };
})(window);
