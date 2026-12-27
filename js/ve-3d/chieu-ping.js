// Hiệu ứng 3D riêng của võ sĩ ping (xem chieu-rieng.js): đồ game thủ — bàn phím, gói tin, router, pixel, con trỏ
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, add, grp, tex, mat, glow, burst, wx } = G.Ve3;
  const T = G.THREE;
  const XANH = 0x35d0c8,
    TIM = 0xb36bff,
    DO = 0xff3b5c,
    TRANG_ = 0xffffff,
    MAU = [XANH, TIM, TRANG_];
  const HOP = new T.BoxGeometry(1, 1, 1);
  // khối hộp không viền; mờ được vì mỗi khối một chất liệu
  const hop = (cha, mau, x, y, z, w, h, d, mo = 1) => {
    const m = add(cha, HOP, glow(mau, mo), [x, y, z], null, null, false);
    m.scale.set(w, h, d);
    return m;
  };
  // tấm chữ luôn quay về máy quay; viet(chữ) đổi nội dung (chỉ vẽ lại khi khác)
  function bang(cha, w, h, mau, nen) {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = Math.round((512 * h) / w);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    const s = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthTest: false }));
    s.scale.set(w, h, 1);
    cha.add(s);
    let cu = null;
    s.viet = (chu, m = mau) => {
      if (chu + m === cu) return;
      cu = chu + m;
      const c = cv.getContext('2d'),
        H = cv.height;
      c.clearRect(0, 0, 512, H);
      if (nen) {
        c.fillStyle = nen;
        c.fillRect(0, 0, 512, H);
        c.strokeStyle = m;
        c.lineWidth = 10;
        c.strokeRect(5, 5, 502, H - 10);
      }
      let co = Math.round(H * 0.66);
      c.font = `900 ${co}px monospace`;
      const rong = c.measureText(chu).width;
      if (rong > 470) c.font = `900 ${Math.floor((co * 470) / rong)}px monospace`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineWidth = 12;
      c.strokeStyle = '#100820';
      c.strokeText(chu, 256, H / 2);
      c.fillStyle = m;
      c.fillText(chu, 256, H / 2);
      map.needsUpdate = true;
    };
    s.viet('');
    return s;
  }
  // chùm hình vuông nhỏ (pixel)
  const pixel = (cha, n, co) => Array.from({ length: n }, (_, i) => hop(cha, MAU[i % 3], 0, 0, 0, co, co, co));
  const ngau = i => ((Math.sin(i * 91.7) * 4371.3) % 1 + 1) % 1; // ngẫu nhiên cố định theo số thứ tự
  // vạch sóng wifi: ba cung tròn và một chấm
  function wifi(cha, r, mau) {
    const g = grp(cha),
      cung = [1, 2, 3].map(i =>
        add(g, new T.TorusGeometry(r * i, r * 0.22, 6, 20, Math.PI * 0.55), glow(mau, 0.99), [0, 0, 0], [0, 0, Math.PI * 0.225], null, false)
      );
    const cham = add(g, new T.SphereGeometry(r * 0.35, 8, 6), glow(mau, 0.99), [0, 0, 0], null, null, false);
    g.cung = cung;
    g.cham = cham;
    return g;
  }

  // ---------- Gói Tin Trễ: bàn phím ảo hiện trước mặt, phím sáng lần lượt, phím Enter nổ sáng ----------
  CHIEU['ping-sp'] = {
    tao() {
      const g = new T.Group(),
        ban = grp(g);
      g.ban = ban;
      hop(ban, 0x1c1636, 0, -0.04, 0, 1.3, 0.07, 0.62, 0.92);
      g.phim = [];
      for (let h = 0; h < 3; h++)
        for (let c = 0; c < 7; c++) g.phim.push(hop(ban, XANH, -0.54 + c * 0.18, 0.04, -0.19 + h * 0.19, 0.13, 0.07, 0.13));
      g.enter = hop(ban, TIM, 0.56, 0.06, 0.08, 0.17, 0.1, 0.34);
      g.chu = bang(g, 1.3, 0.3, '#35d0c8');
      return g;
    },
    ve(g, c) {
      const sf = c.sf;
      g.position.set(c.X + c.dir * 0.75, c.Y + 1.05, 0.55);
      g.ban.rotation.set(0.75, c.dir * 0.25, 0);
      const k = Math.min(1, sf / 4) * Math.max(0, Math.min(1, (26 - sf) / 6));
      g.ban.scale.setScalar(k);
      const chon = Math.floor(ngau(Math.floor(sf / 2) + 3) * 21);
      g.phim.forEach((m, i) => {
        const on = sf < 10 && (i === chon || i === (chon + 9) % 21);
        m.material.color.set(on ? TRANG_ : (i + (i / 7 | 0)) % 2 ? XANH : 0x2a7f8a);
        m.position.y = on ? 0.005 : 0.04;
      });
      const no = sf >= 9 && sf < 16;
      g.enter.material.color.set(no ? TRANG_ : TIM);
      g.enter.position.y = no ? 0 : 0.06;
      g.chu.viet(sf < 11 ? 'đang gõ' + '.'.repeat(1 + (Math.floor(sf / 3) % 3)) : 'ĐÃ GỬI ✓');
      g.chu.position.set(0, 0.95, 0);
      g.chu.material.opacity = k;
      if (sf === 11 && !c.dung) c.burst(c.X + c.dir * 1.1, c.Y + 1.3, 14, MAU, 7);
    }
  };
  DAN.pinggoi = {
    tao(g) {
      g.loi = hop(g, 0x1c1636, 0, 0, 0, 0.42, 0.42, 0.42);
      g.vien = add(g, new T.BoxGeometry(0.56, 0.56, 0.56), new T.MeshBasicMaterial({ color: XANH, wireframe: true }), [0, 0, 0], null, null, false);
      g.song = wifi(g, 0.09, TIM);
      g.song.position.set(0, -0.12, 0.3);
      g.duoi = pixel(g, 14, 0.12);
      g.ms = bang(g, 0.9, 0.26, '#ff5a78');
      g.ms.position.set(0, 0.55, 0);
    },
    ve(g, q) {
      g.loi.rotation.set(q.age * 0.14, q.age * 0.19, 0);
      g.vien.rotation.set(-q.age * 0.1, q.age * 0.12, 0);
      g.song.cung.forEach((m, i) => (m.visible = Math.floor(q.age / 4) % 4 > i));
      g.duoi.forEach((m, i) => {
        const u = ((q.age + i * 5) % 18) / 18;
        m.position.set(-q.d * (0.3 + u * 1.2), (ngau(i) - 0.5) * 0.55, (ngau(i + 7) - 0.5) * 0.3);
        m.scale.setScalar(0.14 * (1 - u));
      });
      g.ms.viet('999ms');
    }
  };

  // ---------- Rút Dây Mạng: router đỏ đèn, dây bị giật tung, sóng đứt kết nối quét dọc sàn ----------
  CHIEU['ping-un'] = {
    tao() {
      const g = new T.Group();
      g.router = grp(g);
      add(g.router, new T.BoxGeometry(0.55, 0.16, 0.34), mat('#2a2550'), [0, 0.09, 0]);
      for (const x of [-0.2, 0.2]) add(g.router, new T.CylinderGeometry(0.02, 0.02, 0.42, 6), mat('#14121c'), [x, 0.36, -0.1], [0, 0, -x]);
      g.den = [0, 1, 2, 3].map(i => hop(g.router, XANH, -0.15 + i * 0.1, 0.1, 0.18, 0.045, 0.045, 0.02));
      g.day = Array.from({ length: 12 }, () => add(g, new T.CylinderGeometry(0.035, 0.035, 1, 6), glow(0xffc81e, 0.99), [0, 0, 0], null, null, false));
      g.phich = hop(g, TRANG_, 0, 0, 0, 0.14, 0.11, 0.11);
      g.song = Array.from({ length: 5 }, () => {
        const w = grp(g);
        w.cot = hop(w, DO, 0, 0.45, 0, 0.05, 0.9, 0.7, 0.55);
        w.vet = hop(w, XANH, 0, 0.3, 0.1, 0.03, 0.55, 0.6, 0.5);
        w.gay = [0, 1, 2].map(i => hop(w, TRANG_, 0, 0.2 + i * 0.3, 0.36, 0.24, 0.035, 0.02));
        return w;
      });
      g.chu = bang(g, 1.5, 0.32, '#ff5a78', 'rgba(16,8,32,.85)');
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir,
        giat = sf >= 20;
      g.position.set(c.X, c.Y, 0);
      g.router.position.set(d * 1.15, 0, 0.45);
      g.router.scale.setScalar(Math.min(1, sf / 4));
      g.den.forEach((m, i) => m.material.color.set(giat ? (Math.floor(sf / 2) % 2 ? DO : 0x501020) : (sf + i) % 6 < 3 ? XANH : 0x2a7f8a));
      // đầu dây: cắm ở router, giật ra thì văng lên theo tay
      const u = Math.min(1, Math.max(0, (sf - 19) / 6)),
        ax = d * 0.9,
        ay = 0.1,
        bx = d * (0.75 - u * 1.0),
        by = 0.35 + u * 2.0,
        vong = giat ? 0.5 : -0.05;
      const diem = t => [ax + (bx - ax) * t, ay + (by - ay) * t + Math.sin(t * Math.PI) * vong + (giat ? Math.sin(t * 9 + sf * 0.6) * 0.07 : 0)];
      g.day.forEach((m, i) => {
        const [x0, y0] = diem(i / 12),
          [x1, y1] = diem((i + 1) / 12);
        m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.45);
        m.scale.set(1, Math.hypot(x1 - x0, y1 - y0) + 0.02, 1);
        m.rotation.set(0, 0, Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2);
      });
      g.phich.position.set(bx, by, 0.45);
      g.song.forEach((w, i) => {
        const t = sf - 20 - i * 1.5;
        w.visible = t >= 0 && t < 14;
        if (!w.visible) return;
        const x = 0.5 + Math.min(1, t / 9) * 4.4;
        w.position.set(d * x, 0, 0);
        const cao = 1.15 - i * 0.12;
        w.scale.set(1, cao * (1 - Math.max(0, t - 8) / 8), 1);
        w.cot.material.opacity = 0.65 - i * 0.1;
        w.gay.forEach((m, j) => (m.position.x = (ngau(j + Math.floor(sf / 2) + i * 3) - 0.5) * 0.4));
      });
      g.chu.visible = giat;
      g.chu.viet('MẤT KẾT NỐI');
      g.chu.position.set(d * 1.6, 1.75, 0.6);
      if (sf === 20 && !c.dung) {
        c.burst(c.X + d * 0.9, c.Y + 0.2, 22, [0xffc81e, TRANG_, DO], 9);
        c.lac(0.1);
      }
      if (giat && sf < 32 && !c.dung) c.burst(c.X + d * (0.5 + (sf - 20) * 0.45), 0.08, 3, [DO, XANH], 4);
    }
  };

  // ---------- RỚT MẠNG: màn hình NO SIGNAL phủ sau lưng, sọc nhiễu cả sân ----------
  CHIEU['ping-su'] = {
    tao() {
      const g = new T.Group();
      g.man = grp(g);
      g.man.nen = hop(g.man, 0x14104a, 0, 0, 0, 7.4, 3.4, 0.05, 0.78);
      g.man.cot = [0xffffff, 0xffe04a, 0x35d0c8, 0x3fcf5a, 0xb36bff, 0xff3b5c, 0x3b5cff].map((mau, i) =>
        hop(g.man, mau, -3.15 + i * 1.05, 1.35, 0.05, 1.05, 0.55, 0.02, 0.9)
      );
      g.soc = Array.from({ length: 18 }, (_, i) => hop(g, [XANH, DO, TRANG_][i % 3], 0, 0, 0.7, 1, 0.05, 0.02, 0.55));
      g.chu = bang(g, 4.2, 0.95, '#ffffff', 'rgba(200,30,60,.92)');
      g.phu = bang(g, 3, 0.4, '#35d0c8');
      g.mat = grp(g);
      g.mat.song = wifi(g.mat, 0.13, TRANG_);
      for (const a of [0.8, -0.8]) hop(g.mat, DO, 0, 0.2, 0.1, 0.9, 0.11, 0.05).rotation.z = a;
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        k = Math.min(1, (sf + 3) / 8) * Math.max(0, Math.min(1, (66 - sf) / 10));
      const giua = (c.X + wx(c.o.x)) / 2;
      g.position.set(0, 0, 0);
      g.man.position.set(giua, 1.9, -0.95);
      g.man.scale.set(k, k, 1);
      g.man.cot.forEach((m, i) => (m.visible = (Math.floor(sf / 3) + i) % 6 > 0));
      g.soc.forEach((m, i) => {
        const nhip = Math.floor(sf / 3) * 18 + i;
        m.visible = sf >= 10 && sf < 56 && ngau(nhip) > 0.35;
        m.position.set(giua + (ngau(nhip + 1) - 0.5) * 9, ngau(nhip + 2) * 3.4, 0.7);
        m.scale.set(0.5 + ngau(nhip + 3) * 3.2, 0.025 + ngau(nhip + 4) * 0.14, 0.02);
      });
      g.chu.viet(sf % 12 < 8 ? 'NO SIGNAL' : 'N0 S1GN4L');
      g.chu.position.set(giua + (sf % 9 < 2 ? 0.14 : 0), 3.05, -0.4);
      g.chu.material.opacity = k;
      g.phu.viet('404: mạng không tìm thấy');
      g.phu.position.set(giua, 2.3, -0.4);
      g.phu.material.opacity = k;
      g.mat.position.set(c.X, c.Y + 2.85, 0.5);
      g.mat.scale.setScalar(k * (1 + Math.sin(sf * 0.5) * 0.08));
      if (sf >= 10 && sf < 50 && (sf - 10) % 8 === 0 && !c.dung) {
        c.burst(wx(c.o.x), c.o.y / 100 + 1.3, 20, [DO, XANH, TRANG_], 10);
        c.lac(0.14);
      }
    }
  };

  // ---------- Lướt Pixel: người vỡ thành đám ô vuông bay theo đường lướt rồi ráp lại ----------
  CHIEU['ping-ti'] = {
    tao() {
      const g = new T.Group();
      g.px = pixel(g, 70, 0.13);
      g.vet = [0, 1, 2, 3, 4].map(() => hop(g, XANH, 0, 0, 0, 1, 0.05, 0.05, 0.6));
      g.khung = add(g, new T.BoxGeometry(1, 2.3, 0.5), new T.MeshBasicMaterial({ color: XANH, wireframe: true }), [0, 0, 0], null, null, false);
      g.dau = 0;
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir;
      if (sf <= 8) g.dau = c.X; // chỗ xuất phát
      const xp = g.dau;
      g.position.set(0, c.Y, 0);
      const tan = sf >= 8 && sf < 20;
      g.px.forEach((m, i) => {
        m.visible = tan;
        if (!tan) return;
        const h = ngau(i) * 2.3,
          dx = (ngau(i + 11) - 0.5) * 0.8,
          u = Math.min(1, Math.max(0, (sf - 8 - ngau(i + 5) * 3) / 5)); // 0: ở chỗ cũ, 1: đã tới chỗ mới
        const x = xp + dx + (c.X + dx - xp - dx) * u;
        m.position.set(x, h + Math.sin(u * Math.PI) * (ngau(i + 3) - 0.5) * 0.7, (ngau(i + 9) - 0.5) * 0.5 + 0.2);
        m.scale.setScalar(0.15 * (sf < 14 ? 1 : Math.max(0, (20 - sf) / 8)));
        m.rotation.set(0, 0, u * 3);
      });
      g.vet.forEach((m, i) => {
        m.visible = sf >= 10 && sf < 22;
        const dai = Math.abs(c.X - xp);
        m.position.set((c.X + xp) / 2, 0.35 + i * 0.42, 0.1);
        m.scale.set(dai * (1 - ngau(i) * 0.3), 0.04, 0.04);
      });
      g.khung.visible = sf >= 8 && sf < 14;
      g.khung.position.set(xp, 1.15, 0);
      g.khung.material.color.set(sf % 2 ? XANH : TIM);
      if (sf === 14 && !c.dung) {
        c.burst(c.X + d * 0.6, c.Y + 1.3, 24, MAU, 9);
        c.ring(c.X + d * 0.5, c.Y + 1.3, XANH);
      }
    }
  };

  // ---------- Click Chuột Phải: chuột khổng lồ trong tay, vòng ngắm khoá trên đầu đối thủ ----------
  CHIEU['ping-kh'] = {
    tao() {
      const g = new T.Group();
      g.chuot = grp(g);
      add(g.chuot, new T.SphereGeometry(0.2, 14, 10), mat('#e8eef6'), [0, 0, 0], null, [1.25, 0.6, 0.85]);
      g.nut = hop(g.chuot, XANH, 0.11, 0.11, -0.07, 0.17, 0.04, 0.11);
      hop(g.chuot, 0x14121c, 0.08, 0.12, 0, 0.2, 0.02, 0.015);
      g.ngam = grp(g);
      add(g.ngam, new T.TorusGeometry(0.55, 0.035, 6, 32), glow(DO, 0.99), [0, 0, 0], [Math.PI / 2, 0, 0], null, false);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        hop(g.ngam, DO, Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6, i % 2 ? 0.07 : 0.34, 0.05, i % 2 ? 0.34 : 0.07);
      }
      g.chu = bang(g, 0.8, 0.28, '#ffffff', 'rgba(16,8,32,.85)');
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        d = c.dir;
      g.position.set(0, 0, 0);
      g.chuot.position.set(c.X + d * 0.95, c.Y + 1.35, 0.45);
      g.chuot.rotation.set(0.5, d > 0 ? 0 : Math.PI, -0.35);
      g.chuot.scale.setScalar(Math.min(1, sf / 4) * (sf >= 9 && sf < 13 ? 0.85 : 1) * 1.15);
      g.chuot.visible = sf < 30;
      g.nut.material.color.set(sf >= 9 && sf < 15 ? TRANG_ : XANH);
      g.ngam.position.set(wx(c.o.x), 0.06, 0);
      g.ngam.rotation.y = sf * 0.15;
      g.ngam.scale.setScalar(Math.max(1, 1.9 - sf * 0.09));
      g.chu.visible = sf >= 9 && sf < 22;
      g.chu.viet('CLICK!');
      g.chu.position.set(c.X + d * 1.1, c.Y + 2, 0.5);
      if (sf === 9 && !c.dung) c.burst(c.X + d * 1.1, c.Y + 1.4, 10, [TRANG_, XANH], 5);
    }
  };
  DAN.pingchuot = {
    tao(g) {
      // mũi tên con trỏ, mũi chĩa xuống
      const q = grp(g);
      g.tro = q;
      const dang = [[0, -0.75], [0.55, -0.2], [0.22, -0.18], [0.45, 0.45], [0.16, 0.55], [-0.06, -0.08], [-0.34, 0.14]];
      const s = new T.Shape();
      dang.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
      const hinh = new T.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false });
      add(q, hinh, glow(0x100820), [-0.03, 0, -0.16], null, [1.14, 1.12, 1], false);
      add(q, hinh, glow(TRANG_), [0, 0, 0], null, null, false);
      g.duoi = pixel(g, 10, 0.12);
    },
    ve(g, q) {
      g.tro.rotation.y = Math.sin(q.age * 0.4) * 0.25;
      g.duoi.forEach((m, i) => {
        const u = ((q.age + i * 3) % 12) / 12;
        m.position.set((ngau(i) - 0.5) * 0.6, 0.6 + u * 1.5, 0);
        m.scale.setScalar(0.13 * (1 - u));
      });
    }
  };

  // ---------- PENTAKILL: bóng ảo quay quanh đối thủ, chữ đếm mạng, vết chém pixel từng đòn ----------
  const MANG = ['1 MẠNG', 'DOUBLE KILL', 'TRIPLE KILL', 'QUADRA KILL', 'PENTAKILL!'];
  CHIEU['ping-s2'] = {
    tao() {
      const g = new T.Group();
      g.bong = [0, 1, 2, 3, 4].map(i => {
        const b = grp(g),
          mau = MAU[i % 2];
        // bóng ảo dạng pixel: đầu, tai nghe, thân, hai tay, hai chân
        hop(b, mau, 0, 1.9, 0, 0.42, 0.42, 0.3, 0.6);
        for (const x of [-0.26, 0.26]) hop(b, TRANG_, x, 1.92, 0, 0.11, 0.24, 0.2, 0.7);
        hop(b, mau, 0, 1.28, 0, 0.44, 0.7, 0.25, 0.6);
        b.tay = hop(b, mau, 0.4, 1.45, 0, 0.55, 0.16, 0.16, 0.7);
        hop(b, mau, -0.14, 0.45, 0, 0.17, 0.85, 0.17, 0.6);
        hop(b, mau, 0.18, 0.5, 0, 0.17, 0.75, 0.17, 0.6).rotation.z = 0.5;
        return b;
      });
      g.vet = pixel(g, 26, 0.14);
      g.chu = bang(g, 3.2, 0.62, '#ffe04a');
      g.dau = 0;
      return g;
    },
    ve(g, c) {
      const sf = c.sf,
        ox = wx(c.o.x),
        oy = c.o.y / 100;
      if (sf <= 4) g.dau = c.X;
      g.position.set(0, 0, 0);
      const n = Math.min(4, Math.floor((sf - 14) / 7)); // đòn đang đánh: 0..4
      g.bong.forEach((b, i) => {
        const t = sf - 14 - i * 7;
        b.visible = c.p.hit > 0 && t >= -2 && sf < 56 && i <= n;
        const ben = i % 2 ? 1 : -1;
        b.position.set(ox + ben * (1.15 + (i === 4 ? 0.2 : 0)), oy + [0, 0, 0.25, 0.55, 0.9][i], i === n ? 0.15 : -0.5);
        b.scale.x = -ben;
        b.tay.position.x = t >= 0 && t < 4 ? 0.65 : 0.35;
      });
      // vết cắt chéo mỗi đòn
      const u = (sf - 14) % 7,
        goc = [0.5, -0.6, 1.4, -1.2, 0.05][Math.max(0, n)];
      g.vet.forEach((m, i) => {
        m.visible = c.p.hit > 0 && sf >= 14 && sf < 49 && u < 5;
        if (!m.visible) return;
        const a = (i / 25 - 0.5) * 2.6;
        m.position.set(ox + Math.cos(goc) * a, oy + 1.3 + Math.sin(goc) * a, 0.6);
        m.scale.setScalar((0.2 - Math.abs(a) * 0.11) * (1 - u / 6));
      });
      g.chu.visible = c.p.hit > 0 && sf >= 14;
      if (g.chu.visible) {
        g.chu.viet(MANG[Math.max(0, n)], ['#ffffff', '#35d0c8', '#b36bff', '#ff8a3c', '#ffe04a'][Math.max(0, n)]);
        const to = (1 + Math.max(0, 4 - u) * 0.07) * (n === 4 ? 1.3 : 0.8 + n * 0.05);
        g.chu.scale.set(3.2 * to, 0.62 * to, 1);
        g.chu.position.set(ox, 3.15 + (n === 4 ? 0.2 : 0), 0.6);
      }
      if (sf >= 4 && sf < 11 && !c.dung) c.burst(g.dau, 1.3, 6, MAU, 6);
      if (sf === 11 && !c.dung) c.ring(c.X, 1.2, TIM);
      if (sf === 42 && c.p.hit && !c.dung) {
        c.burst(ox, oy + 1.4, 46, [0xffe04a, XANH, TIM, TRANG_], 14);
        c.lac(0.25);
      }
    }
  };

  // ---------- trạng thái bị lag: sóng yếu nhấp nháy, bóng lệch màu, ô nhiễu quanh người ----------
  TRANG['ping-lag'] = {
    co: p => p.lag > 0,
    tao() {
      const g = new T.Group();
      g.icon = grp(g);
      hop(g.icon, 0x100820, 0, 0.14, -0.05, 0.6, 0.5, 0.02, 0.85);
      g.vach = [0, 1, 2].map(i => hop(g.icon, DO, -0.15 + i * 0.15, 0.02 + i * 0.07, 0, 0.09, 0.1 + i * 0.14, 0.03));
      g.chu = bang(g, 0.85, 0.24, '#ff5a78');
      g.lech = [0, 1].map(i => add(g, new T.BoxGeometry(0.85, 2.3, 0.4), new T.MeshBasicMaterial({ color: i ? DO : XANH, wireframe: true, transparent: true, opacity: 0.35 }), [0, 0, 0], null, null, false));
      g.soc = [0, 1, 2, 3, 4].map(i => hop(g, i % 2 ? DO : XANH, 0, 0, 0.5, 1, 0.06, 0.02, 0.7));
      return g;
    },
    ve(g, c) {
      const t = c.t;
      g.position.set(c.X, c.Y, 0);
      g.icon.position.set(0, 2.85, 0.4);
      g.vach.forEach((m, i) => {
        m.material.color.set(i === 0 ? (t % 16 < 9 ? DO : 0x701828) : 0x4a4660);
      });
      g.chu.position.set(0, 2.58, 0.45);
      g.chu.viet('LAG ' + [999, 760, 888, 512][Math.floor(t / 12) % 4] + 'ms');
      const nhip = Math.floor(t / 5),
        giat = ngau(nhip) > 0.55;
      g.lech.forEach((m, i) => {
        m.visible = giat;
        m.position.set((i ? 0.16 : -0.16) * (1 + ngau(nhip + i)), 1.15, 0);
      });
      g.soc.forEach((m, i) => {
        const k = nhip * 5 + i;
        m.visible = ngau(k + 40) > 0.6;
        m.position.set((ngau(k) - 0.5) * 0.6, ngau(k + 1) * 2.3, 0.5);
        m.scale.set(0.3 + ngau(k + 2) * 0.8, 0.05, 0.02);
      });
    }
  };
})(window);
