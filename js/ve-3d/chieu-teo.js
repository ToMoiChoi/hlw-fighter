// Hiệu ứng 3D riêng của võ sĩ teo (xem chieu-rieng.js): còi hơi, nổ máy, drift, lộn vòng, bom hàng, đoàn shipper
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, T, PI, SP, cyl, cap, tor, add, grp, glow, tex, tt, burst, CH } = G.Ve3;

  const hop = new T.BoxGeometry(1, 1, 1),
    mo = (c, op = 0.9) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide });
  // chữ nổi (tiếng còi, tiếng máy, lời gọi)
  const chu = (noiDung, mau, rong) => {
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
          c.fillStyle = mau;
          c.fillText(noiDung, 256, 100);
        }),
        transparent: true, depthTest: false
      })
    );
    m.scale.set(rong, rong * 0.375, 1);
    m.userData.r = rong;
    return m;
  };
  const nay = (m, t) => {
    const k = t < 0 ? 0 : Math.min(1, t / 5) * (1 + Math.max(0, 1 - t / 9) * 0.35);
    m.visible = k > 0;
    m.scale.set(m.userData.r * k, m.userData.r * 0.375 * k, 1);
  };
  const thung = (p, w, h, d, pos) => {
    const g = grp(p, ...pos);
    add(g, hop, 0xc99a5c, [0, 0, 0], null, [w, h, d]);
    add(g, hop, 0xf2dfae, [0, 0, 0], null, [w * 0.18, h * 1.03, d * 1.03], false);
    add(g, hop, 0xe0303c, [w * 0.27, h * 0.16, d * 0.5], null, [w * 0.24, h * 0.22, 0.03], false);
    return g;
  };

  // ---------- còi hơi: loa đỏ chĩa tới trước, sóng âm toả ra ----------
  CHIEU['teo-sp'] = {
    tao() {
      const g = new T.Group();
      g.coi = grp(g);
      add(g.coi, new T.ConeGeometry(0.26, 0.55, 18, 1, true), new T.MeshToonMaterial({ color: 0xe0303c, side: T.DoubleSide }), [0.3, 0, 0], [0, 0, PI / 2]);
      add(g.coi, tor(0.26, 0.04), 0xffd23c, [0.57, 0, 0], [0, PI / 2, 0]);
      add(g.coi, cyl(0.07, 0.07, 0.3), 0xc9d2de, [-0.05, 0, 0], [0, 0, PI / 2]);
      add(g.coi, SP, 0x22202a, [-0.28, 0, 0], null, [0.15, 0.13, 0.13]);
      g.song = Array.from({ length: 6 }, (_, i) => add(g, tor(0.5, 0.035), mo(i % 2 ? 0xffffff : 0xffd23c), [0, 0, 0], [0, PI / 2, 0], null, false));
      g.add((g.chu = chu('BÍP BÍP!', '#ffd23c', 2.3)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(c.X, c.Y, 0.25);
      g.coi.visible = c.sf > 3 && c.sf < c.m.s + 16;
      g.coi.position.set(d * 0.65, 1.55, 0.2);
      g.coi.rotation.y = d > 0 ? 0 : PI;
      g.coi.scale.setScalar(t >= 0 && t < 8 ? 1.35 - t * 0.04 : 1);
      g.song.forEach((m, i) => {
        const u = (t - i * 2) / 14;
        m.visible = u > 0 && u < 1;
        m.position.set(d * (1.2 + u * 1.7), 1.45, 0);
        m.scale.setScalar(0.35 + u * 1.7);
        m.material.opacity = 1 - u * u;
        if (c.rieng && i % 2 === 0) m.material.color.set(c.rieng.col);
      });
      g.chu.position.set(d * 1.6, 2.75, 0);
      nay(g.chu, t);
      if (t === 0 && !c.dung) c.lac(0.12);
    }
  };

  // ---------- nổ máy: khói cuộn, tia lửa dưới bánh sau ----------
  CHIEU['teo-un'] = {
    tao() {
      const g = new T.Group();
      g.khoi = Array.from({ length: 10 }, () => add(g, SP, mo(0xd8d8e4, 0.7), [0, 0, 0], null, null, false));
      g.add((g.chu = chu('BRỪM!!', '#ff7a1e', 2)));
      return g;
    },
    ve(g, c) {
      const d = c.dir;
      g.position.set(c.X, c.Y, 0);
      g.khoi.forEach((m, i) => {
        const u = ((c.sf * 2 + i * 7) % 30) / 30;
        m.visible = c.sf > 4;
        m.position.set(-d * (0.75 + u * 1.3), 0.25 + u * (0.3 + (i % 3) * 0.2), (i % 5) * 0.14 - 0.28);
        m.scale.setScalar(0.1 + u * 0.28);
        m.material.opacity = 0.75 * (1 - u);
      });
      g.chu.position.set(-d * 0.3, 2.75, 0);
      nay(g.chu, c.sf - 5);
      if (!c.dung && c.sf >= c.m.s && c.sf < c.m.s + c.m.a) burst(c.X - d * 0.6, 0.08, 4, c.rieng ? c.rieng.mau : [0xffe04a, 0xff7a1e, 0xffffff], 6);
    }
  };

  // ---------- drift: vệt bánh cong trên sàn, khói và tia lửa văng ----------
  CHIEU['teo-ti'] = {
    tao() {
      const g = new T.Group();
      g.vet = [0.95, 1.25].map(r => add(g, new T.RingGeometry(r, r + 0.11, 36, 1, 0, PI * 1.25), mo(0x1b1020, 0.75), [0, 0.02, 0], [-PI / 2, 0, 0], null, false));
      g.cung = add(g, new T.RingGeometry(1.5, 1.95, 36, 1, 0, PI * 0.9), mo(0xfff0be, 0.8), [0, 0.3, 0], [-PI / 2, 0, 0], null, false);
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, on = t >= 0 && t < c.m.a;
      g.position.set(c.X, c.Y, 0);
      g.vet.forEach(m => {
        m.visible = t >= 0;
        m.rotation.z = (d > 0 ? PI * 0.6 : -PI * 0.85) + d * t * 0.05;
        m.material.opacity = 0.75 * Math.max(0, 1 - t / 30);
      });
      g.cung.visible = on;
      g.cung.rotation.z = d > 0 ? PI * 0.9 - t * 0.24 : -PI * 0.8 + t * 0.24;
      if (c.rieng) g.cung.material.color.set(c.rieng.col);
      if (on && !c.dung) {
        burst(c.X - d * 0.5, 0.12, 4, [0xd8c3b4, 0xffffff, 0xa58d84], 5);
        burst(c.X + d * 1.1, 0.18, 3, c.rieng ? c.rieng.mau : [0xffe04a, 0xff7a1e], 8);
      }
    }
  };

  // ---------- lộn vòng: hai dải gió quay quanh người ----------
  CHIEU['teo-kh'] = {
    tao() {
      const g = new T.Group();
      g.quay = grp(g);
      for (const [i, mau] of [0xffd23c, 0xffffff].entries())
        add(g.quay, new T.RingGeometry(1.15, 1.5, 36, 1, i * PI, PI * 0.75), mo(mau, 0.8), [0, 0, 0.1], null, null, false);
      g.add((g.chu = chu('Ổ GÀ!', '#ffffff', 1.7)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - 6;
      g.position.set(c.X, c.Y + 0.9, 0);
      g.quay.visible = t >= 0 && t < 26;
      g.quay.rotation.z = d * t * 0.3;
      g.quay.scale.x = d;
      if (c.rieng) g.quay.children[0].material.color.set(c.rieng.col);
      g.chu.position.set(0, 1.9, 0);
      nay(g.chu, t);
      g.chu.visible = g.chu.visible && t < 24;
    }
  };

  // ---------- bom hàng: điện thoại reo mãi, khách không nghe ----------
  CHIEU['teo-su'] = {
    tao() {
      const g = new T.Group();
      g.may = grp(g);
      add(g.may, hop, 0x22202a, [0, 0, 0], null, [0.5, 0.86, 0.1]);
      add(g.may, hop, glow(0x8fe0ff), [0, 0.03, 0.055], null, [0.42, 0.66, 0.02], false);
      add(g.may, SP, glow(0xe0303c), [0, -0.18, 0.08], null, [0.09, 0.09, 0.03], false);
      add(g.may, SP, glow(0x1b1020), [0, 0.14, 0.08], null, [0.12, 0.12, 0.02], false);
      g.reo = Array.from({ length: 3 }, () => add(g, tor(0.55, 0.03), mo(0x8fe0ff), [0, 0, 0], null, null, false));
      g.add((g.a = chu('ALO??', '#8fe0ff', 1.8)), (g.b = chu('KHÁCH BOM!', '#ff4038', 2.8)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf;
      g.position.set(c.X, c.Y, 0.2);
      g.may.position.set(-d * 0.15, 3.05, 0);
      g.may.rotation.z = Math.sin(t * 1.3) * (t < 34 ? 0.3 : 0.05);
      g.may.visible = t < 58;
      g.reo.forEach((m, i) => {
        const u = ((t + i * 6) % 18) / 18;
        m.visible = t < 34;
        m.position.copy(g.may.position);
        m.scale.setScalar(0.5 + u * 1.2);
        m.material.opacity = 1 - u;
      });
      g.a.position.set(d * 1.1, 2.85, 0);
      nay(g.a, t - 6);
      g.a.visible = g.a.visible && t < 34;
      g.b.position.set(d * 0.4, 2.95, 0);
      nay(g.b, t - 34);
    }
  };

  // chồng hàng bị bom đổ xuống đầu đối thủ
  DAN.bom = {
    tao(g) {
      g.kien = [
        [0.95, 0.55, 0.7, -0.45, -0.9],
        [0.8, 0.55, 0.65, 0.5, -0.9],
        [0.9, 0.55, 0.65, 0.1, -0.35],
        [0.7, 0.5, 0.6, -0.25, 0.18],
        [0.65, 0.5, 0.55, 0.22, 0.68],
        [0.5, 0.42, 0.45, -0.02, 1.14]
      ].map(([w, h, d, x, y], i) => {
        const k = thung(g, w, h, d, [x, y, i % 2 ? 0.45 : -0.45]);
        k.userData.p = [x, y];
        return k;
      });
    },
    ve(g, q, s) {
      g.kien.forEach((k, j) => {
        const u = (q.age - j * 2) / 7,
          [x, y] = k.userData.p;
        k.visible = u > 0;
        const roi = Math.max(0, 1 - u),
          do_ = Math.max(0, q.age - 44) / 20; // cuối cùng đổ sập
        k.position.x = x * (1 + do_ * 1.6);
        k.position.y = Math.max(-0.95, y + roi * roi * 4 - do_ * do_ * 2);
        k.rotation.z = (j % 2 ? 1 : -1) * (0.08 + roi * 0.9 + do_ * 1.2) + Math.sin(q.age * 0.5 + j) * 0.04;
        if (!s.stop && u > 0.9 && u <= 1.05) burst(g.position.x + x, Math.max(0.1, g.position.y + y - 0.2), 5, [0xd8c3b4, 0xffffff], 5);
      });
    }
  };

  // ---------- đoàn shipper ----------
  CHIEU['teo-s2'] = {
    tao() {
      const g = new T.Group();
      g.gio = Array.from({ length: 14 }, (_, i) => add(g, hop, mo(i % 3 ? 0xffffff : 0xffd23c, 0.65), [0, 0, 0], null, [1.4, 0.035, 0.02], false));
      g.sao = Array.from({ length: 5 }, () => g.add(chu('★', '#ffd23c', 1.3)) && g.children[g.children.length - 1]);
      g.add((g.chu = chu('TUÝT!!', '#ffffff', 1.9)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf;
      g.position.set(c.X, 0, 0);
      g.gio.forEach((m, i) => {
        const u = ((t * 0.09 + i * 0.37) % 1);
        m.visible = t > 12 && t < 56;
        m.position.set(d * (u * 8 - 2.5), 0.3 + (i % 7) * 0.38, -0.8);
      });
      // mỗi xe xuất phát thì sáng thêm một sao
      g.sao.forEach((m, i) => {
        m.position.set((i - 2) * 0.55, 3.35, 0);
        nay(m, t - 12 - i * 8);
      });
      g.chu.position.set(d * 0.9, 2.65, 0.2);
      nay(g.chu, t - 4);
      g.chu.visible = g.chu.visible && t < 22;
    }
  };
  DAN.xeship = {
    tao(g) {
      const x = grp(g, 0, -0.8, 0);
      g.banh = [-0.55, 0.6].map(px => {
        const b = grp(x, px, 0.3, 0);
        add(b, tor(0.22, 0.085), 0x22202a);
        add(b, hop, 0xc9d2de, [0, 0, 0], null, [0.3, 0.06, 0.06], false);
        return b;
      });
      add(x, cap(0.17, 0.6), 0xe0303c, [-0.1, 0.55, 0], [0, 0, PI / 2]);
      add(x, cap(0.11, 0.4), 0xe0303c, [0.48, 0.7, 0], [0, 0, 0.45]);
      add(x, cyl(0.03, 0.03, 0.5), 0x22202a, [0.36, 1.12, 0], [PI / 2, 0, 0]);
      add(x, SP, glow(0xffe9a8), [0.68, 0.82, 0], null, [0.09, 0.09, 0.09], false);
      // người lái: áo xanh, mũ bảo hiểm, thùng hàng sau lưng
      add(x, cap(0.17, 0.3), 0x22a34a, [-0.05, 1.05, 0], [0, 0, -0.45]);
      add(x, cap(0.07, 0.3), 0x22a34a, [0.2, 1.12, 0.16], [0, 0, 1.25]);
      add(x, cap(0.09, 0.3), 0x2c3340, [0.1, 0.72, 0.16], [0, 0, 1.1]);
      add(x, SP, 0xe9b896, [0.14, 1.46, 0], null, [0.18, 0.18, 0.17]);
      add(x, SP, 0xffc428, [0.12, 1.55, 0], null, [0.22, 0.17, 0.21]);
      thung(x, 0.46, 0.46, 0.5, [-0.52, 1.06, 0]);
    },
    ve(g, q, s) {
      g.rotation.y = q.d > 0 ? 0 : PI;
      g.rotation.z = q.d * 0;
      g.banh.forEach(b => (b.rotation.z = -q.age * 0.7));
      g.position.y += Math.abs(Math.sin(q.age * 0.5)) * 0.08;
      g.position.z = q.age % 2 ? 0.18 : 0.2;
      if (!s.stop) burst(g.position.x - q.d * 0.9, 0.2, 2, [0xd8d8e4, 0xffffff, 0xa58d84], 3);
    }
  };

  // ---------- đang ngồi trên xe: dáng ngồi, bốc đầu, lộn vòng, vệt tốc độ ----------
  const slot = i => G.Ve3.slots[i].f;
  const chan = (m, t, s) => {
    m.a.rotation.z = t;
    m.k.rotation.z = s - t;
    m.f.rotation.z = -s * 0.25;
  };
  // xoay điểm (x, y) quanh tâm (px, py) rồi trả về độ dời
  const xoay = (a, x, y, px, py) => {
    const c = Math.cos(a), n = Math.sin(a), u = x - px, v = y - py;
    return [u * c - v * n - u, u * n + v * c - v];
  };
  TRANG['teo-xe'] = {
    co: p => CH[p.c].id === 'teo',
    tao() {
      const g = new T.Group();
      g.gio = Array.from({ length: 6 }, (_, i) => add(g, hop, mo(0xffffff, 0.6), [0, 0, 0], null, [0.9, 0.03, 0.02], false));
      return g;
    },
    ve(g, c) {
      const { p, dir: d } = c,
        f = slot(c.i);
      g.visible = false;
      if (!f || !f.xe) return;
      // gom cả xe vào một nhóm con để nghiêng, lộn được (trong-tran.js giữ độ cao của f.xe)
      let x = f.xe.userData.trong;
      if (!x) {
        x = new T.Group();
        [...f.xe.children].forEach(m => x.add(m));
        f.xe.add(x);
        f.xe.userData.trong = x;
      }
      x.position.set(0, 0, 0);
      x.rotation.set(0, 0, 0);
      const mv = c.m && c.p.mv,
        ngoi = !['knock', 'down', 'getup', 'win', 'hit'].includes(p.st) && (p.xe > 0 || mv === 'ti' || mv === 'kh' || mv === 's2');
      if (!ngoi) return;
      // ngồi lên yên: hông cao hơn yên một chút, đùi ngang, cẳng chân buông
      const ranh = p.st !== 'atk';
      f.root.position.y = c.Y + (ranh && p.st === 'jump' ? 0.98 : 0.9);
      f.root.position.x -= d * 0.14;
      chan(f.lF, 1.45, -0.05);
      chan(f.lB, 1.3, -0.15);
      if (ranh && p.st !== 'block') {
        f.torso.rotation.z = -0.3;
        for (const m of [f.aF, f.aB]) {
          m.a.rotation.set(0, 0, 1.25);
          m.e.rotation.z = 0.6;
        }
      }
      if (mv === 'unique' && c.sf >= c.m.s) {
        const a = Math.sin(Math.min(1, (c.sf - c.m.s) / 22) * PI) * 0.65,
          xe = xoay(a, 0, 0, -0.55, 0.31),
          nguoi = xoay(a, -0.14, 0.9, -0.55, 0.31);
        x.rotation.z = a;
        x.position.set(xe[0], xe[1], 0);
        f.tilt.rotation.z += a;
        f.root.position.x += d * nguoi[0];
        f.root.position.y += nguoi[1];
      } else if (mv === 'kh') {
        const u = Math.min(1, Math.max(0, (c.sf - 6) / 24)),
          a = u * PI * 2;
        x.rotation.z = a;
        x.position.set(Math.sin(a) * 0.9, 0.9 - Math.cos(a) * 0.9, 0);
        f.tilt.rotation.z += a;
      }
      // vệt gió khi xe đang chạy
      if (p.xe > 0 && Math.abs(p.vx) > 2) {
        g.visible = true;
        g.position.set(c.X, c.Y, 0);
        const s = Math.sign(p.vx);
        g.gio.forEach((m, i) => {
          const u = (c.t * 0.11 + i * 0.29) % 1;
          m.position.set(-s * (0.8 + u * 1.6), 0.35 + i * 0.32, i % 2 ? 0.4 : -0.4);
          m.material.opacity = 0.7 * (1 - u);
        });
        if (!c.dung && c.t % 3 === 0) burst(c.X - s * 0.9, c.Y + 0.25, 2, [0xd8d8e4, 0xffffff], 2);
      }
      // xe sắp hết thì nhấp nháy
      if (p.xe > 0 && p.xe < 60 && p.st !== 'atk') x.position.y += c.t % 8 < 4 ? 0.05 : 0;
    }
  };
})(window);
