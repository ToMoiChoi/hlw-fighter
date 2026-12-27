// Vẽ 3D: hiệu ứng riêng của võ sĩ linhdau; khung và chú giải ở chieu-rieng.js
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, SU_KIEN, T, PI, SP, cyl, tor, add, grp, tt, CH } = G.Ve3;

  const NON = new T.ConeGeometry(1, 1, 4),
    VANH = new T.RingGeometry(0.82, 1, 36),
    CUNG = new T.RingGeometry(0.72, 1, 24, 1, 0, PI * 0.7),
    CAM = 0xff9a3c, KEM = 0xfff0c8, NAU = 0x7a4a2a, HONG = 0xff8fa8, LEN = 0xf0567a, NHAT = 0xffc2d0;
  const mo = (c, op = 0.9) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide });
  const kep = v => Math.max(0, Math.min(1, v));
  // màu chính của bộ chiêu: trang phục khác thì đổi theo
  const nhuom = (m, c, goc) => m.color.set(c.rieng ? c.rieng.col : goc);
  const mau = c => (c.rieng ? c.rieng.mau : ['#ff9a3c', '#fff0c8', '#f0567a']);

  // dấu chân mèo: một đệm lớn, bốn ngón
  function dauChan(cha, m) {
    const g = grp(cha);
    add(g, SP, m, [0, -0.12, 0], null, [0.34, 0.27, 0.05], false);
    for (const [x, y] of [[-0.4, 0.18], [-0.15, 0.4], [0.15, 0.4], [0.4, 0.18]])
      add(g, SP, m, [x, y, 0], null, [0.12, 0.14, 0.05], false);
    return g;
  }
  // ba vết cào song song
  function vetCao(cha, m) {
    const g = grp(cha);
    for (let i = 0; i < 3; i++) add(g, NON, m, [(i - 1) * 0.22, 0, 0], null, [0.05, 1.3 - Math.abs(i - 1) * 0.25, 0.03], false);
    for (let i = 0; i < 3; i++) add(g, NON, m, [(i - 1) * 0.22, -(1.3 - Math.abs(i - 1) * 0.25), 0], [PI, 0, 0], [0.05, 1.3 - Math.abs(i - 1) * 0.25, 0.03], false);
    return g;
  }
  // bóng mèo: thân tròn, đầu, hai tai, đuôi cong
  function meo(cha, m, mat) {
    const g = grp(cha);
    add(g, SP, m, [-0.12, 0, 0], null, [0.48, 0.28, 0.25], false);
    add(g, SP, m, [0.4, 0.2, 0], null, [0.27, 0.25, 0.23], false);
    for (const x of [0.25, 0.54]) add(g, NON, m, [x, 0.47, 0], [0, PI / 4, x > 0.4 ? -0.3 : 0.3], [0.11, 0.24, 0.07], false);
    add(g, tor(0.3, 0.06, PI), m, [-0.68, 0.2, 0], [0, 0, PI * 0.35], null, false);
    for (const [x, y, r] of [[0.3, -0.28, -0.7], [-0.45, -0.25, 0.7]]) add(g, cyl(0.06, 0.07, 0.34), m, [x, y, 0], [0, 0, r], null, false);
    for (const x of [0.36, 0.55]) add(g, SP, mat, [x, 0.23, 0.24], null, [0.055, 0.04, 0.02], false);
    return g;
  }

  // ---------- Vồ Đạp Mặt: hai bàn vuốt to đi trước, ba vệt cam phía sau ----------
  CHIEU['linhdau-sp'] = {
    tao() {
      const g = new T.Group();
      g.m = mo(CAM, 0.85);
      g.dem = mo(HONG, 1);
      g.vuot = [0, 1].map(() => dauChan(g, g.dem));
      g.vet = Array.from({ length: 5 }, () => add(g, NON, g.m, [0, 0, 0], null, null, false));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, on = t >= 0 && t < c.m.a;
      g.position.set(c.X, c.Y, 0.35);
      nhuom(g.m, c, CAM);
      g.vuot.forEach((v, i) => {
        v.visible = c.sf > 2 && t < c.m.a;
        const k = t < 0 ? 0.45 + c.sf * 0.04 : 1 + Math.sin(t * 0.7 + i * 2) * 0.12;
        v.position.set(d * (t < 0 ? 0.5 : 0.95 + i * 0.2), 1.15 + i * 0.65, i * 0.1);
        v.rotation.z = -d * (0.7 + i * 0.25);
        v.scale.setScalar(k * 0.85);
      });
      g.vet.forEach((m, i) => {
        m.visible = on;
        const u = (t * 0.13 + i * 0.21) % 1;
        m.position.set(-d * (0.9 + u * 0.9), 0.4 + i * 0.35, -0.2);
        m.rotation.z = d * PI / 2;
        m.scale.set(0.07, 1.3 * (1 - u * 0.6), 0.02);
      });
    }
  };

  // ---------- Cuộn Len: vung tay một đường cong, sợi len còn nối từ tay tới cuộn ----------
  CHIEU['linhdau-un'] = {
    tao() {
      const g = new T.Group();
      g.m = mo(LEN, 0.95);
      g.cung = add(g, CUNG, g.m, [0, 0, 0], null, [1.1, 1.1, 1], false);
      g.soi = Array.from({ length: 14 }, () => add(g, cyl(1, 1, 1, 5, true), g.m, [0, 0, 0], null, null, false));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(0, 0, 0.1);
      nhuom(g.m, c, LEN);
      g.cung.visible = t > -3 && t < 7;
      g.cung.position.set(c.X + d * 0.5, c.Y + 1.35, 0.3);
      g.cung.rotation.z = (d > 0 ? PI * 0.1 : PI * 0.9) - d * (t + 3) * 0.2 - (d > 0 ? 0 : PI * 0.7);
      const q = c.s.pr.find(q => q.o === c.i && q.k === 'lencuon');
      const x0 = c.X + d * 0.75, y0 = c.Y + 1.3;
      let px = x0, py = y0;
      g.soi.forEach((m, i) => {
        m.visible = !!q;
        if (!q) return;
        const u = (i + 1) / g.soi.length,
          x = x0 + (c.wx(q.x) - x0) * u,
          y = Math.max(0.05, y0 + (q.y / 100 - y0) * u - Math.sin(u * PI) * 0.45 + Math.sin(u * 9 + c.sf * 0.5) * 0.12);
        const dx = x - px, dy = y - py;
        m.position.set((x + px) / 2, (y + py) / 2, 0);
        m.rotation.z = Math.atan2(-dx, dy);
        m.scale.set(0.022, Math.hypot(dx, dy), 0.022);
        px = x;
        py = y;
      });
    }
  };

  // ---------- Trượt Bụng: tia lửa cạnh sàn, vệt trượt, lưỡi vuốt quét thấp ----------
  CHIEU['linhdau-ti'] = {
    tao() {
      const g = new T.Group();
      g.m = mo(CAM, 0.9);
      g.sang = mo(KEM, 0.95);
      g.vet = Array.from({ length: 4 }, (_, i) => add(g, NON, i % 2 ? g.sang : g.m, [0, 0, 0], null, null, false));
      g.quet = grp(g);
      add(g.quet, CUNG, g.sang, [0, 0, 0], [-PI / 2, 0, -PI * 0.35], [1, 1, 1], false);
      add(g.quet, CUNG, g.m, [0, 0.02, 0], [-PI / 2, 0, -PI * 0.35], [1.3, 1.3, 1], false);
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, on = t >= 0 && t < c.m.a;
      g.position.set(c.X, 0, 0.2);
      nhuom(g.m, c, CAM);
      g.vet.forEach((m, i) => {
        m.visible = t >= 0 && t < c.m.a + 8;
        m.position.set(-d * (1.1 + i * 0.12), 0.08 + i * 0.17, i * 0.08 - 0.15);
        m.rotation.z = d * PI / 2;
        m.scale.set(0.055, kep(t / 4) * (1.8 - i * 0.25), 0.03);
      });
      g.quet.visible = on;
      g.quet.position.set(d * 0.75, 0.22, 0);
      g.quet.scale.x = d;
      g.quet.rotation.y = d * Math.sin(t * 0.6) * 0.5;
      if (on && !c.dung) c.burst(c.X + d * 0.3, 0.06, 3, ['#d8c3b4', '#ffffff', mau(c)[0]], 5);
    }
  };

  // ---------- Đạp Đầu: bốn đệm chân dưới người, hồng tâm trên sàn ----------
  CHIEU['linhdau-kh'] = {
    tao() {
      const g = new T.Group();
      g.m = mo(CAM, 0.9);
      g.dem = mo(HONG, 1);
      g.chan = dauChan(g, g.dem);
      g.vong = [0, 1, 2].map(() => add(g, VANH, g.m, [0, 0, 0], [PI / 2, 0, 0], null, false));
      g.bong = add(g, VANH, g.m, [0, 0.03, 0], [-PI / 2, 0, 0], null, false);
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.lao.at, roi = t >= 0 && c.p.y > 0;
      g.position.set(c.X, 0, 0.2);
      nhuom(g.m, c, CAM);
      g.chan.visible = roi;
      g.chan.position.set(d * 0.35, c.Y - 0.1, 0.3);
      g.chan.scale.set(1.5, 1.2, 1);
      g.vong.forEach((m, i) => {
        m.visible = roi;
        const u = (c.sf * 0.11 + i / 3) % 1;
        m.position.set(-d * u * 0.5, c.Y + 0.9 + u * 1.5, 0);
        m.scale.setScalar(0.75 * (1 - u));
      });
      g.bong.visible = c.p.y > 0;
      g.bong.position.x = d * 0.6;
      g.bong.scale.setScalar(0.5 + Math.min(1, c.p.y / 300) * 0.5);
    }
  };

  // ---------- LỒNG VUỐT: ba bóng mèo phóng qua lại quanh đối thủ, vết cào chéo nhau ----------
  CHIEU['linhdau-su'] = {
    tao() {
      const g = new T.Group();
      g.m = [mo(CAM, 0.95), mo(KEM, 0.95), mo(NAU, 0.95)];
      g.mat = mo(0x1b1020, 1);
      g.cao = mo(0xffffff, 0.95);
      g.vong = mo(CAM, 0.55);
      g.meo = g.m.map(m => meo(g, m, g.mat));
      g.duoi = g.m.map(m => [0, 1, 2].map(() => add(g, SP, m, [0, 0, 0], null, null, false)));
      g.vet = [0, 1, 2, 3].map(() => vetCao(g, g.cao));
      g.san = add(g, VANH, g.vong, [0, 0.03, 0], [-PI / 2, 0, 0], null, false);
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, on = t >= -1 && t < c.m.a;
      g.visible = on;
      if (!on) return;
      g.position.set(c.X + d * 0.2, 0, 0.3);
      nhuom(g.m[0], c, CAM);
      nhuom(g.vong, c, CAM);
      // điểm tựa của "lồng": mỗi bóng mèo nhảy lần lượt từ điểm này sang điểm kia
      const P = [[-1.6, 0.35], [1.4, 2.1], [1.6, 0.4], [-1.3, 2.3], [0, 2.9]],
        o = (i, lui) => {
          const u = (t + 30 - lui) / 7 + i * 1.7,
            a = P[Math.floor(u) % 5],
            b = P[(Math.floor(u) + 1) % 5],
            f = u % 1;
          return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(f * PI) * 0.35, b[0] - a[0], b[1] - a[1]];
        };
      g.meo.forEach((m, i) => {
        const [x, y, vx, vy] = o(i, 0);
        m.position.set(x, y, i * 0.12);
        m.scale.set(vx < 0 ? -1.05 : 1.05, 1.05, 1.05);
        m.rotation.z = Math.atan2(vy, Math.abs(vx)) * (vx < 0 ? -0.7 : 0.7);
        g.duoi[i].forEach((k, j) => {
          const [a, b] = o(i, (j + 1) * 1.3);
          k.position.set(a, b, -0.1);
          k.scale.setScalar(0.19 - j * 0.045);
        });
      });
      g.vet.forEach((v, i) => {
        const u = (t + i * 2) % 7,
          n = Math.floor((t + i * 2) / 7) + i * 3;
        v.visible = u < 5;
        v.position.set(((n * 0.73) % 1.8) - 0.9, 0.8 + ((n * 0.57) % 1.4), 0.4);
        v.rotation.z = (i % 2 ? 1 : -1) * (0.6 + (n % 3) * 0.25);
        v.scale.set(1, 0.3 + u * 0.18, 1);
      });
      g.san.scale.setScalar(1.7 + Math.sin(t * 0.5) * 0.1);
      if (!c.dung && t % 7 === 0) {
        c.burst(c.X + d * 0.3, 1.3, 9, mau(c), 7);
        c.lac(0.07);
      }
    }
  };

  // ---------- BÃO CUỘN LEN: hồn mèo khổng lồ hiện sau lưng, vỗ tay theo từng cuộn ----------
  CHIEU['linhdau-s2'] = {
    tao() {
      const g = new T.Group();
      g.m = mo(CAM, 0.55);
      g.sang = mo(KEM, 0.95);
      g.tai = mo(HONG, 0.8);
      g.den = mo(0x1b1020, 1);
      g.dau = grp(g);
      add(g.dau, SP, g.m, [0, 0, 0], null, [1.55, 1.3, 0.4], false);
      for (const h of [1, -1]) {
        add(g.dau, NON, g.m, [h * 0.95, 1.35, 0], [0, PI / 4, -h * 0.45], [0.58, 1.1, 0.25], false);
        add(g.dau, NON, g.tai, [h * 0.95, 1.33, 0.22], [0, PI / 4, -h * 0.45], [0.3, 0.65, 0.1], false);
        add(g.dau, SP, g.sang, [h * 0.6, 0.2, 0.42], null, [0.36, 0.28, 0.08], false);
        add(g.dau, SP, g.den, [h * 0.6, 0.2, 0.52], null, [0.07, 0.24, 0.04], false);
        for (let j = 0; j < 3; j++) add(g.dau, cyl(0.016, 0.016, 1.2), g.sang, [h * 1.35, -0.25 - j * 0.18, 0.45], [0, 0, PI / 2 + h * (j - 1) * 0.18], null, false);
      }
      add(g.dau, SP, g.tai, [0, -0.25, 0.48], null, [0.14, 0.1, 0.06], false);
      for (const h of [1, -1]) add(g.dau, tor(0.18, 0.035, PI), g.den, [h * 0.18, -0.4, 0.5], [0, 0, PI], null, false);
      g.chan = [0, 1].map(() => dauChan(g, g.sang));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf, ra = kep((t - 3) / 8), tat = kep((c.m.s + c.m.a + c.m.r - t) / 14);
      g.position.set(c.X, 0, 0);
      nhuom(g.m, c, CAM);
      g.m.opacity = 0.55 * tat;
      g.sang.opacity = 0.95 * tat;
      g.tai.opacity = 0.8 * tat;
      g.den.opacity = tat;
      g.dau.position.set(-d * 0.9, 2.6 + Math.sin(t * 0.12) * 0.1, -1.1);
      g.dau.scale.setScalar(Math.max(0.001, ra));
      g.dau.rotation.z = Math.sin(t * 0.18) * 0.08;
      g.chan.forEach((m, i) => {
        const vo = Math.max(0, Math.sin(((t - 12) / 9 - i) * PI));
        m.position.set(d * (i ? -1.9 : 1.2) + d * vo * 0.3, 1.3 + (t > 12 && t < 58 ? vo * 0.8 : 0), -0.4);
        m.scale.setScalar(Math.max(0.001, ra * 1.4));
        m.rotation.z = -d * vo * 0.6;
      });
      if (t === 8 && !c.dung) c.lac(0.12);
    }
  };

  // ---------- cuộn len đang bay: quả len quấn sợi, đuôi sợi kéo lê ----------
  DAN.lencuon = {
    tao(g) {
      g.cuon = grp(g);
      add(g.cuon, SP, LEN, [0, 0, 0], null, [0.3, 0.3, 0.3]);
      [[0, 0, 0], [PI / 2, 0.3, 0], [0.5, PI / 2, 0], [1, -0.6, 0.8]].forEach((r, i) =>
        add(g.cuon, tor(0.3, 0.028), i % 2 ? NHAT : 0xc22f58, [0, 0, 0], r, null, false));
      g.duoi = [0, 1, 2, 3, 4].map(() => add(g, SP, NHAT, [0, 0, 0], null, [0.11, 0.035, 0.035], false));
    },
    ve(g, q) {
      g.cuon.rotation.set(q.age * 0.12, q.age * 0.08, -q.age * 0.28 * (q.vx > 0 ? 1 : -1));
      g.scale.setScalar(q.w / 66);
      const h = q.vx > 0 ? -1 : 1;
      g.duoi.forEach((m, i) => {
        m.position.set(h * (0.34 + i * 0.17), Math.sin(q.age * 0.45 - i) * 0.12 - 0.12, 0);
        m.rotation.z = Math.cos(q.age * 0.45 - i) * 0.6;
      });
    }
  };

  // ---------- bật nảy và đạp tường: in dấu chân mèo tại chỗ đạp ----------
  const moc = [null, null];
  const truoc = SU_KIEN.jump2;
  SU_KIEN.jump2 = (c, e) => {
    if (CH[c.p.c].id !== 'linhdau') return truoc && truoc(c, e);
    const tuong = c.p.x <= 60 || c.p.x >= 1640,
      dap = c.p.st === 'jump' && c.p.vx * c.dir < 0 && !tuong;
    const x = c.X + (tuong ? (c.p.x < 850 ? -0.35 : 0.35) : dap ? c.dir * 0.6 : 0),
      y = c.Y + (tuong ? 0.8 : 0.5);
    moc[c.i] = { at: tt.now, x, y, x0: c.X };
    c.ring(x, y, 0xff9a3c, 1);
    c.burst(x, y, 16, ['#ff9a3c', '#fff0c8', '#ffffff'], 6);
  };
  TRANG['linhdau-dau'] = {
    co: (p, o, s, i) => CH[p.c].id === 'linhdau' && !!moc[i] && tt.now - moc[i].at >= 0 && tt.now - moc[i].at < 18,
    tao() {
      const g = new T.Group();
      g.m = mo(HONG, 1);
      g.chan = dauChan(g, g.m);
      return g;
    },
    ve(g, c) {
      const m = moc[c.i], t = tt.now - m.at;
      g.position.set(m.x, m.y, 0.55);
      nhuom(g.m, c, HONG);
      g.m.opacity = 1 - (t / 18) * (t / 18);
      g.chan.scale.setScalar(1 + Math.min(1, t / 4) * 0.5);
      g.chan.rotation.z = -c.dir * 0.5;
    }
  };
})(window);
