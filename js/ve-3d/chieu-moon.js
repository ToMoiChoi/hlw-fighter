// Vẽ 3D: hiệu ứng riêng của võ sĩ moon; khung và chú giải ở chieu-rieng.js. Mọi chiêu đều xoay quanh chiếc khiên trăng
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, T, glow, SP, BX, cyl, tor, add, grp } = G.Ve3;
  const PI = Math.PI,
    TAU = PI * 2,
    kep = v => Math.min(1, Math.max(0, v));
  const TRON = new T.CircleGeometry(1, 40),
    VANH = new T.RingGeometry(0.86, 1, 48),
    LIEM = new T.RingGeometry(0.4, 0.7, 32, 1, 0.9, 4.3), // trăng khuyết trên mặt khiên
    CUNG = new T.RingGeometry(0.72, 1, 40, 1, 0, PI); // vệt quét nửa vòng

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
    return { nen: m(0xd3222e, 0.92), vien: m(0xffd84a, 1), sang: m(0xfff6e0, 1), mo: m(0xff8a7a, 0.3) };
  }
  function nhuom(b, rieng) {
    b.nen.color.set(rieng ? rieng.col : '#e0313c');
    b.vien.color.set(rieng ? rieng.mau[2] : '#ffd84a');
    b.sang.color.set(rieng ? '#ffffff' : '#fff6e0');
    b.mo.color.set(rieng ? rieng.mau[1] : '#ff8a7a');
  }
  const mo = (m, k) => (m.opacity = m.userData.op * kep(k));
  const moHet = (b, k) => {
    for (const n in b) mo(b[n], k);
  };
  const phu = (cha, geo, m, pos, rot, sc) => add(cha, geo, m, pos, rot, sc, false);
  // khiên tròn bán kính 1, mặt quay về +Z
  function khien(cha, b) {
    const g = grp(cha);
    phu(g, TRON, b.nen, [0, 0, 0]);
    phu(g, tor(1, 0.09), b.vien, [0, 0, 0]);
    phu(g, VANH, b.sang, [0, 0, 0.03], null, [0.82, 0.82, 1]);
    phu(g, LIEM, b.sang, [0, 0, 0.05]);
    phu(g, SP, b.vien, [0.2, 0, 0.06], null, [0.16, 0.16, 0.08]);
    return g;
  }

  // ---------- Khiên Xích Nguyệt: khiên buộc xích quay một vòng qua đầu rồi bổ ra trước ----------
  CHIEU['moon-sp'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.khien = khien(g, b);
      g.mat = [];
      for (let i = 0; i < 10; i++) g.mat.push(phu(g, tor(0.09, 0.028), i % 2 ? b.sang : b.vien, [0, 0, 0]));
      g.vet = phu(g, CUNG, b.mo, [0, 0, -0.1]);
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        s = c.m.s,
        a = c.m.a;
      nhuom(g.b, c.rieng);
      let x, y;
      if (sf < s) {
        // quay lấy đà trên đầu
        const q = sf * 0.62;
        x = -0.2 + Math.cos(q) * 0.85;
        y = 2.75 + Math.sin(q) * 0.3;
      } else if (sf < s + a) {
        const q = PI * (1 - kep((sf - s + 1) / (a - 2)));
        x = Math.cos(q) * 1.85;
        y = 1.35 + Math.sin(q) * 1.25;
      } else {
        const k = kep((sf - s - a) / 12);
        x = 1.85 - k * 1.35;
        y = 1.35 - k * 0.1;
      }
      g.position.set(X, Y, 0.55);
      g.khien.position.set(dir * x, y, 0);
      g.khien.rotation.z = -dir * sf * 0.7;
      g.khien.scale.setScalar(0.52);
      g.mat.forEach((m, i) => {
        const k = (i + 0.5) / 10;
        m.position.set(dir * (0.15 + (x - 0.15) * k), 1.5 + (y - 1.5) * k, 0);
        m.rotation.y = i % 2 ? 1.1 : 0;
      });
      const v = sf >= s ? kep(1 - (sf - s - a) / 9) : 0;
      g.vet.visible = v > 0;
      g.vet.position.set(0, 1.35, -0.1);
      g.vet.scale.set(2.35, 1.7, 1);
      mo(g.b.mo, v * 1.8);
      if (sf >= s && sf < s + a && !c.dung) c.burst(X + dir * x, Y + y, 2, [0xffd84a, 0xffffff], 4);
    }
  };

  // ---------- Khiên Nguyệt: tấm khiên lớn dựng trước mặt, sóng gợn lan ra để dội đạn ----------
  CHIEU['moon-un'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.khien = khien(g, b);
      g.song = [0, 1, 2].map(() => {
        const v = bo();
        return { b: v, m: phu(g, VANH, v.sang, [0, 0, 0]) };
      });
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        no = kep(sf / 4),
        tat = kep((c.m.s + c.m.a + 6 - sf) / 8);
      nhuom(g.b, c.rieng);
      g.position.set(X + dir * 0.95, Y + 1.35, 0.35);
      g.khien.rotation.y = dir * 0.85;
      g.khien.scale.setScalar(0.2 + no * 0.95 + (sf < 8 ? 0.12 : 0));
      g.khien.visible = tat > 0;
      moHet(g.b, tat);
      mo(g.b.nen, tat * 0.5);
      g.song.forEach((w, i) => {
        nhuom(w.b, c.rieng);
        const u = ((sf + i * 7) % 21) / 21;
        w.m.position.set(dir * (0.15 + u * 0.6), 0, 0);
        w.m.rotation.y = dir * 0.85;
        w.m.scale.setScalar(1.2 + u * 0.8);
        mo(w.b.sang, (1 - u) * tat * no);
      });
    }
  };

  // ---------- Lướt Khiên: khiên nằm dưới chân, tia lửa và vệt tốc độ kéo phía sau ----------
  CHIEU['moon-ti'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.nam = grp(g);
      g.khien = khien(g.nam, b);
      g.vet = grp(g);
      for (let i = 0; i < 6; i++)
        phu(g.vet, BX, i % 2 ? b.mo : b.sang, [-1.5 - (i % 3) * 0.35, 0.12 + i * 0.17, (i % 2) * 0.3], null, [1.3 - (i % 3) * 0.2, 0.035, 0.035]);
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        s = c.m.s,
        luot = sf >= s && sf < s + c.m.a,
        tat = kep((s + c.m.a + c.m.r - sf) / 8);
      nhuom(g.b, c.rieng);
      moHet(g.b, tat);
      g.position.set(X, Y, 0.1);
      g.nam.position.set(dir * 0.15, 0.2, 0);
      g.nam.rotation.set(-PI / 2 + 0.42, 0, -dir * 0.12);
      g.nam.scale.setScalar(Math.max(0.001, kep(sf / 8) * 1.05));
      g.khien.rotation.z = sf * 0.9 * -dir;
      g.vet.visible = luot;
      g.vet.scale.x = dir;
      if (luot && !c.dung) c.burst(X - dir * 0.7, 0.12, 4, [0xffe04a, 0xffffff, 0xff7a4a], 5);
    }
  };

  // ---------- Vòng Khiên Bay: hai khiên nhỏ quay quanh người thành một vòng tròn ----------
  CHIEU['moon-kh'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.khien = [0, 1].map(() => khien(g, b));
      g.vong = grp(g);
      phu(g.vong, tor(1.3, 0.05), b.sang, [0, 0, 0], [PI / 2, 0, 0]);
      phu(g.vong, tor(1.15, 0.1), b.mo, [0, -0.06, 0], [PI / 2, 0, 0]);
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        s = c.m.s,
        mo1 = kep((sf - s + 5) / 5) * kep((s + c.m.a + 8 - sf) / 8);
      nhuom(g.b, c.rieng);
      moHet(g.b, mo1);
      g.visible = mo1 > 0;
      g.position.set(X, Y + 1.15, 0);
      g.khien.forEach((h, i) => {
        const q = sf * 0.55 * dir + i * PI;
        h.position.set(Math.cos(q) * 1.3, Math.sin(q) * 0.28, Math.sin(q) * 0.75);
        h.scale.setScalar(0.5);
        h.rotation.y = Math.cos(q) * 0.7;
      });
      g.vong.rotation.x = 0.24;
      if (mo1 > 0.5 && !c.dung) c.burst(X + Math.cos(sf * 0.55 * dir) * 1.3, Y + 1.15, 2, [0xffffff, 0xffd84a], 4);
    }
  };

  // ---------- ĐẠI KHIÊN NGUYỆT: vòm trăng khổng lồ phình ra quanh người và đi theo ----------
  CHIEU['moon-su'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.vom = phu(g, SP, b.mo, [0, 0, 0]);
      g.vanh = [tor(1, 0.035), tor(0.94, 0.02), tor(0.8, 0.012)].map((t, i) => phu(g, t, i ? b.sang : b.vien, [0, 0, 0]));
      g.huy = khien(g, b);
      g.nho = [0, 1, 2, 3, 4, 5].map(() => khien(g, b));
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        s = c.m.s,
        no = kep((sf - s + 6) / 8),
        tat = kep((s + c.m.a + 10 - sf) / 10),
        dap = sf >= s && (sf - s) % 9 < 3 ? 1.07 : 1,
        rx = 2.45 * no * dap,
        ry = 1.75 * no * dap;
      nhuom(g.b, c.rieng);
      moHet(g.b, tat);
      mo(g.b.mo, tat * 0.8);
      g.position.set(X + dir * 0.35, Y + 1.45, 0);
      g.vom.scale.set(Math.max(0.001, rx), Math.max(0.001, ry), 0.9);
      g.vanh.forEach((m, i) => m.scale.set(Math.max(0.001, rx), Math.max(0.001, ry), 1));
      // huy hiệu khiên lớn ở mặt trước vòm
      g.huy.position.set(dir * 1.55 * no, 0, 0.95);
      g.huy.rotation.set(0, dir * 0.55, -dir * sf * 0.12);
      g.huy.scale.setScalar(Math.max(0.001, no * 0.85));
      g.nho.forEach((h, i) => {
        const q = sf * 0.16 * dir + (i * TAU) / 6;
        h.position.set(Math.cos(q) * rx, Math.sin(q) * ry, 0.2);
        h.scale.setScalar(Math.max(0.001, no * 0.27));
      });
      if (sf === s && !c.dung) c.lac(0.25);
      if (sf >= s && sf < s + c.m.a && !c.dung) c.burst(X + dir * (0.35 + rx), 0.15, 5, [0xffd84a, 0xffffff, 0xff4a4f], 6);
    }
  };

  // ---------- GƯƠNG TRĂNG PHẢN CHIẾU: trăng hiện trên trời, chiếu xuống khiên rồi hắt thành luồng sáng ----------
  CHIEU['moon-s2'] = {
    tao() {
      const g = new T.Group(),
        b = (g.b = bo());
      g.trang = grp(g);
      phu(g.trang, TRON, b.sang, [0, 0, 0]);
      phu(g.trang, VANH, b.vien, [0, 0, 0.02], null, [1.25, 1.25, 1]);
      phu(g.trang, TRON, b.mo, [0, 0, -0.02], null, [1.7, 1.7, 1]);
      g.chieu = grp(g); // tia từ trăng xuống gương
      phu(g.chieu, cyl(1, 0.35, 1, 14, true), b.mo, [0, 0.5, 0]);
      phu(g.chieu, cyl(0.3, 0.1, 1, 8, true), b.sang, [0, 0.5, 0]);
      g.khien = khien(g, b);
      g.tia = grp(g); // luồng sáng dài 1 đơn vị, kéo giãn theo trục x
      const ng = [0, 0, -PI / 2];
      phu(g.tia, cyl(1, 0.45, 1, 20, true), b.mo, [0.5, 0, 0], ng);
      phu(g.tia, cyl(0.62, 0.3, 1, 16, true), b.nen, [0.5, 0, 0], ng);
      phu(g.tia, cyl(0.26, 0.16, 1, 12, true), b.sang, [0.5, 0, 0], ng);
      g.song = [0, 1, 2, 3].map(() => phu(g, tor(1, 0.05), b.vien, [0, 0, 0]));
      return g;
    },
    ve(g, c) {
      const { sf, dir, X, Y } = c,
        s = c.m.s,
        hien = kep(sf / 10),
        tat = kep((s + c.m.a + 10 - sf) / 10),
        ra = kep((sf - s + 2) / 5),
        rung = 1 + Math.sin(sf * 1.7) * 0.08;
      nhuom(g.b, c.rieng);
      moHet(g.b, tat);
      mo(g.b.nen, tat * 0.55);
      g.position.set(X, Y, 0);
      const tx = -dir * 1.1,
        ty = 4.1,
        mx = dir * 0.85,
        my = 1.55;
      g.trang.position.set(tx, ty, -0.6);
      g.trang.scale.setScalar(Math.max(0.001, hien * 0.62));
      const dx = tx - mx,
        dy = ty - my;
      g.chieu.position.set(mx, my, -0.1);
      g.chieu.rotation.z = Math.atan2(-dx, dy);
      g.chieu.scale.set(0.42, Math.max(0.001, Math.hypot(dx, dy) * kep((sf - 6) / 8)), 0.42);
      g.chieu.visible = sf > 6 && tat > 0;
      g.khien.position.set(mx, my, 0.3);
      g.khien.rotation.y = dir * 0.95;
      g.khien.scale.setScalar(0.35 + hien * 0.6);
      g.tia.visible = ra > 0 && tat > 0;
      g.tia.position.set(mx + dir * 0.1, my - 0.1, 0.15);
      g.tia.scale.set(dir * Math.max(0.001, 6.1 * ra), 0.95 * tat * rung, 0.6);
      g.song.forEach((m, i) => {
        const u = ((sf * 0.06 + i / 4) % 1);
        m.visible = g.tia.visible;
        m.position.set(mx + dir * u * 6.1 * ra, my - 0.1, 0.15);
        m.rotation.y = PI / 2 - dir * 0.3;
        m.scale.setScalar((0.5 + u * 0.7) * tat);
      });
      if (sf === s && !c.dung) c.lac(0.3);
      if (g.tia.visible && sf >= s && !c.dung) c.burst(X + dir * (1.5 + ((sf * 13) % 50) / 10), Y + 1.45, 3, [0xffffff, 0xffd84a], 6);
    }
  };
})(window);
