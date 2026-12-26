// Vẽ 3D: hiệu ứng chiêu độc nhất và phản ứng với sự kiện trận đấu
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, R2, PI, wx, mat, glow, SP, cap, tor, add, tex, scene, burst, star, ring, chieuCua, hoaTuyet
  } = G.Ve3;

  // ---------- hiệu ứng của chiêu độc nhất: mỗi loại có sẵn vài bản, dùng xoay vòng ----------
  const pops = {},
    decal = (map, c, w, h) =>
      new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ map, color: c, transparent: true, depthWrite: false, side: T.DoubleSide })
      );
  const crescT = tex(256, 256, c => {
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(110, 128, 120, 0, PI * 2);
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(62, 128, 122, 0, PI * 2);
    c.fill();
  });
  const clawT = tex(256, 256, c => {
    for (let n = 0; n < 3; n++) {
      const y = n * 52;
      for (const [f, k] of [
        ['#ff8a2e', 1],
        ['#fff4d0', 0.45]
      ]) {
        c.fillStyle = f;
        c.beginPath();
        c.moveTo(12, 14 + y);
        c.quadraticCurveTo(150, 34 + y, 244, 140 + y);
        c.quadraticCurveTo(130, 34 + y + 38 * k, 12, 14 + y);
        c.fill();
      }
    }
  });
  const pawT = tex(128, 128, c => {
    c.fillStyle = '#fff';
    for (const [x, y, a, b] of [
      [64, 84, 26, 34],
      [34, 36, 11, 17],
      [64, 26, 12, 18],
      [94, 36, 11, 17]
    ]) {
      c.beginPath();
      c.ellipse(x, y, a, b, 0, 0, PI * 2);
      c.fill();
    }
  });
  const crackT = tex(512, 512, c => {
    c.translate(256, 256);
    const g = c.createRadialGradient(0, 0, 10, 0, 0, 240);
    g.addColorStop(0, 'rgba(255,150,50,.85)');
    g.addColorStop(1, 'rgba(255,90,20,0)');
    c.fillStyle = g;
    c.fillRect(-256, -256, 512, 512);
    c.lineCap = c.lineJoin = 'round';
    for (const [w, col] of [
      [16, '#1b1020'],
      [6, '#ffcf5c']
    ])
      for (let i = 0; i < 11; i++) {
        c.strokeStyle = col;
        c.beginPath();
        c.moveTo(0, 0);
        for (let k = 1; k < 6; k++) {
          const a = (i * PI * 2) / 11 + Math.sin(i * 7 + k * 5) * 0.22,
            r = k * (36 + (i % 3) * 5);
          c.lineWidth = w * (1.15 - k * 0.1);
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.stroke();
      }
  });
  const moonT = tex(256, 256, c => {
    const g = c.createRadialGradient(128, 128, 80, 128, 128, 127);
    g.addColorStop(0, 'rgba(255,60,80,1)');
    g.addColorStop(0.25, 'rgba(255,60,80,.55)');
    g.addColorStop(1, 'rgba(255,60,80,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    c.fillStyle = '#ff5a5f';
    c.beginPath();
    c.arc(128, 128, 88, 0, PI * 2);
    c.fill();
    c.strokeStyle = '#ffe2c8';
    c.lineWidth = 5;
    c.stroke();
    c.fillStyle = 'rgba(150,20,45,.45)';
    for (const [x, y, r] of [
      [98, 100, 20],
      [155, 140, 26],
      [120, 170, 13],
      [160, 88, 11]
    ]) {
      c.beginPath();
      c.arc(x, y, r, 0, PI * 2);
      c.fill();
    }
  });
  const tuyetT = tex(256, 256, c => {
    c.fillStyle = 'rgba(110,200,255,.38)';
    c.strokeStyle = '#fff';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(128, 128, 118, 0, PI * 2);
    c.fill();
    c.stroke();
    hoaTuyet(c, 128, 128, 108);
  });
  const flakes = (geo, cs) => {
    const g = new T.Group();
    for (let i = 0; i < 18; i++) {
      const m = new T.Mesh(
        geo,
        new T.MeshBasicMaterial({
          color: cs[i % cs.length],
          transparent: true, opacity: 0.95,
          side: T.DoubleSide
        })
      );
      g.add(m);
    }
    return g;
  };
  const fly = (g, u, grav) => {
    const t = u * g.m;
    g.children.forEach((m, i) => {
      if (!m.v || u === 0)
        m.v = [(Math.random() - 0.5) * 0.16, (Math.random() - 0.25) * 0.13, (Math.random() - 0.3) * 0.1];
      m.position.set(m.v[0] * t, m.v[1] * t - grav * t * t, m.v[2] * t);
      m.rotation.set(t * 0.13 + i, t * 0.17, i);
    });
  };
  const MK = {
    crack: () => {
      const g = new T.Group(),
        m = decal(crackT, 0xffffff, 4.4, 3);
      m.rotation.x = -PI / 2;
      g.add(m);
      return g;
    },
    cresc: () => {
      const g = new T.Group();
      g.add(decal(crescT, 0xffffff, 2.6, 2.6));
      return g;
    },
    claw: () => {
      const g = new T.Group();
      g.add(decal(clawT, 0xffffff, 1.7, 1.7));
      return g;
    },
    paw: () => {
      const g = new T.Group();
      g.add(decal(pawT, 0xff8fb4, 0.5, 0.5));
      return g;
    },
    shade: () => {
      const g = new T.Group();
      add(g, cap(0.3, 0.75), glow(0x1a0f38, 0.8), [0, 0.95, 0], null, null, false);
      add(g, SP, glow(0x1a0f38, 0.8), [0, 1.85, 0], null, [0.33, 0.36, 0.32], false);
      for (const z of [-0.12, 0.12])
        add(g, SP, glow(0xc9a8ff, 0.99), [z, 1.88, 0.33], [0, 0, z * 3], [0.075, 0.035, 0.03], false);
      return g;
    },
    vitcon: () => {
      // vịt con cao su, mặt quay về +X
      const g = new T.Group();
      add(g, SP, 0xffd21f, [0, 0, 0], null, [0.36, 0.25, 0.27]);
      add(g, SP, 0xffd21f, [0.16, 0.34, 0], null, [0.21, 0.21, 0.2]);
      add(g, SP, 0xff8a1c, [0.4, 0.31, 0], null, [0.13, 0.045, 0.1]);
      add(g, new T.ConeGeometry(0.1, 0.24, 8), 0xffd21f, [-0.36, 0.13, 0], [0, 0, 0.9]);
      for (const z of [-1, 1]) {
        add(g, SP, glow(0x1b1020), [0.31, 0.41, z * 0.1], null, [0.03, 0.04, 0.03], false);
        add(g, SP, 0xffbe12, [-0.04, 0.03, z * 0.25], [0, 0, 0.2], [0.18, 0.11, 0.05]);
      }
      return g;
    },
    glass: () => flakes(new T.CircleGeometry(0.17, 3), [0xff4a4f, 0xffe2c8, 0xff8f98]),
    bangvo: () => flakes(new T.CircleGeometry(0.15, 3), [0x8fdcff, 0xffffff, 0x4fa8f0]),
    petal: () => {
      const q = new T.CircleGeometry(0.1, 10);
      q.scale(1, 0.6, 1);
      return flakes(q, [0xb8242f, 0xffd05c, 0xffffff]);
    },
    paper: () => flakes(new T.PlaneGeometry(0.2, 0.12), [0xe2475f, 0xffd84a, 0x3f9c5a, 0xffffff]),
    blanket: () => {
      const g = new T.Group();
      add(
        g,
        new T.SphereGeometry(0.62, 22, 12, 0, PI * 2, 0, 1.75),
        mat('#d8c4a0', { side: T.DoubleSide }),
        [0, 0, 0],
        null,
        [1, 1.25, 0.95]
      );
      return g;
    },
    wrap: () => {
      const g = new T.Group();
      for (let i = 0; i < 4; i++)
        add(
          g,
          tor(0.42, 0.055, 5.6),
          i % 2 ? 0xffd05c : 0xb8242f,
          [0, 0.6 + i * 0.33, 0],
          [PI / 2, 0, i],
          null,
          false
        );
      return g;
    }
  };
  // roi gai trói: như ruy băng trói nhưng là dây gai
  MK.troigai = () => {
    const g = new T.Group();
    for (let i = 0; i < 5; i++) {
      add(g, tor(0.42, 0.035, 5.9), 0x5a3a28, [0, 0.5 + i * 0.28, 0], [PI / 2 + (i % 2 ? 0.2 : -0.2), 0, i], null, false);
      for (let j = 0; j < 6; j++) {
        const a = j * 1.05 + i;
        add(g, new T.ConeGeometry(0.03, 0.11, 6), 0xd9c8a8, [Math.cos(a) * 0.46, 0.5 + i * 0.28, Math.sin(a) * 0.46], [0, -a, -PI / 2], null, false);
      }
    }
    return g;
  };
  // ba hồn ma trắng bay vòng quanh người bị ám
  MK.hontrum = () => {
    const g = new T.Group();
    for (let i = 0; i < 3; i++) {
      const m = new T.Group(),
        a = i * 2.094;
      add(m, SP, glow(0xffffff, 0.92), [0, 0, 0], null, [0.2, 0.22, 0.18], false);
      add(m, new T.ConeGeometry(0.16, 0.36, 12), glow(0xffffff, 0.92), [0, -0.22, 0], [PI, 0, 0], null, false);
      for (const q of [-1, 1]) add(m, SP, glow(0x1b1020), [q * 0.07, 0.05, 0.16], null, [0.035, 0.05, 0.03], false);
      m.position.set(Math.cos(a) * 0.75, 0.9 + i * 0.35, Math.sin(a) * 0.75);
      g.add(m);
    }
    return g;
  };
  const UP = {
    troigai: (g, u, s) => {
      const p = s.p[g.o.i],
        k = 1.5 - Math.min(1, u * 4) * 0.5;
      g.position.set(wx(p.x), p.y / 100, 0);
      g.rotation.y = tt.now * 0.2;
      g.scale.set(k, 1, k);
    },
    hontrum: (g, u, s) => {
      const p = s.p[g.o.i];
      g.position.set(wx(p.x), p.y / 100 + u * 0.3, 0.1);
      g.children.forEach((m, i) => {
        const a = tt.now * 0.08 + i * 2.094;
        m.position.set(Math.cos(a) * 0.75, 0.9 + i * 0.35, Math.sin(a) * 0.75);
      });
    },
    crack: (g, u) => g.children[0].scale.setScalar(Math.min(1, 0.35 + u * 9)),
    cresc: (g, u) => {
      g.scale.set(g.o.d * g.o.k * (0.7 + u * 0.5), g.o.k * (0.7 + u * 0.5), 1);
      g.rotation.z = g.o.d * (g.o.r - u * g.o.w);
      g.position.x += g.o.d * (g.o.vx || 0);
    },
    claw: (g, u) => {
      g.scale.set(g.o.d * (0.8 + u * 0.35), g.o.f * (0.8 + u * 0.35), 1);
    },
    paw: (g, u) => g.scale.setScalar(Math.min(1, 0.3 + u * 5)),
    shade: (g, u) => {
      g.scale.set(1 + u * 0.35, 1 - u * 0.15, 1);
      g.position.y = u * 0.35;
    },
    glass: (g, u) => fly(g, u, 0.0022),
    bangvo: (g, u) => fly(g, u, 0.0022),
    petal: (g, u) => fly(g, u, 0.0008),
    paper: (g, u) => fly(g, u, 0.0012),
    blanket: (g, u, s) => {
      const p = s.p[g.o.i],
        k = Math.min(1, u * 5);
      g.position.set(wx(p.x), Math.max(0.35, p.y / 100 + 0.9 + (1 - k) * 1.2), 0.1);
      g.scale.set(0.7 + k * 0.5, 1.1 - k * 0.15, 0.7 + k * 0.5);
    },
    wrap: (g, u, s) => {
      const p = s.p[g.o.i];
      g.position.set(wx(p.x), p.y / 100, 0);
      g.children.forEach((m, i) => {
        m.rotation.z = tt.now * 0.35 + i * 1.5;
      });
      g.scale.set(1.5 - Math.min(1, u * 4) * 0.5, 1, 1.5 - Math.min(1, u * 4) * 0.5);
    }
  };
  function pop(k, x, y, z, life, o) {
    const L = pops[k] || (pops[k] = []);
    let g = L.find(q => q.l <= 0);
    if (!g) {
      if (L.length < 6) {
        g = MK[k]();
        scene.add(g);
        L.push(g);
      } else g = L.reduce((a, b) => (a.l < b.l ? a : b));
    }
    g.position.set(x, y, z);
    g.rotation.set(0, 0, 0);
    g.scale.set(1, 1, 1);
    g.l = g.m = life;
    g.o = o || {};
    g.visible = true;
    g.traverse(m => {
      if (m.material && g.o.c !== undefined) m.material.color.set(g.o.c);
    });
    if (k === 'shade')
      g.children.forEach((m, i) => m.material.color.set(i < 2 ? 0x1a0f38 : g.o.mat || 0xc9a8ff)); // mat: màu mắt
  }
  function drawPops(s) {
    for (const k in pops)
      for (const g of pops[k]) {
        g.visible = g.l > 0;
        if (!g.visible) continue;
        const u = 1 - g.l / g.m,
          a = Math.min(1, g.l / (g.m * 0.45));
        UP[k](g, u, s);
        if (k !== 'wrap' && k !== 'blanket')
          g.traverse(m => {
            if (m.material) {
              if (m.userData.b === undefined) m.userData.b = m.material.opacity;
              m.material.opacity = m.userData.b * a;
            }
          });
        if (s.flash < 0) g.l--;
      }
  }
  function uniqueFx(t, i, x, y, e, rieng, s) {
    // sự kiện: [loại, người, x, hướng hoặc độ cao]
    const X = wx(x),
      d = y;
    if (t === 'quake') {
      pop('crack', X + d * 0.3, 0.025, 0.2, 95);
      ring(X, 0.05, 0xff9a3c, 1);
      burst(X, 0.15, 34, [0x8b7a78, 0xff9a3c, 0xd8c3b4], 12);
      tt.shake = 0.2;
    } else if (t === 'vanish') {
      pop('shade', X, 0, 0, 34, { mat: rieng && rieng.col });
      burst(X, 1.2, 34, rieng ? rieng.mau : [0x8d7bff, 0x4a2f94, 0x1b1826], 6);
    } else if (t === 'appear') {
      burst(X, 1.2, 30, rieng ? rieng.mau : [0x8d7bff, 0x4a2f94, 0x1b1826], 8);
      ring(X, 1.2, rieng ? rieng.col : 0x8d7bff);
    } else if (t === 'moonkick') {
      pop('cresc', X + d * 0.35, 1.7, 0.5, 26, { d, k: 1.15, c: 0xffa6c8, r: -0.5, w: -1.3 });
      for (let n = 0; n < 3; n++) pop('paw', X + d * (0.25 + n * 0.42), 0.9 + n * 0.75, -0.4, 34 + n * 9);
      burst(X, 0.3, 16, [0xff8fb4, 0xffffff], 7);
    } else if (t === 'splash') {
      ring(X, 0.05, rieng ? rieng.col : 0x7dff5a, 1);
      burst(X, 0.15, 34, rieng ? rieng.mau : [0x7dff5a, 0xd8ff9a, 0x4fe0d0, 0xdffcf4], 10);
      tt.shake = 0.06;
    } else if (t === 'bounce') {
      ring(X, 0.05, 0xffd84a, 1);
      star(X, 0.2, 0.9, 0xff9a3c, 8);
      burst(X, 0.1, 14, [0xffd84a, 0xff7b2e], 8);
    } else if (t === 'claw') {
      pop('claw', X + d * 0.95, 1.45, 0.55, 24, { d, f: e[4] % 2 ? -1 : 1 });
      burst(X + d * 0.9, 1.4, 6, [0xff9a3c, 0xfff0c8], 7);
    } else if (t === 'giftpop') {
      pop('paper', X, y / 100, 0.3, 60);
      star(X, y / 100, 1.5, 0xffd84a, 10);
      burst(X, y / 100, 26, [0xe2475f, 0xffd84a, 0x3f9c5a, 0xffffff], 9);
    } else if (t === 'boxland') {
      pop('paper', X, 0.3, 0.5, 55);
      ring(X, 0.05, 0xffd84a, 1);
      burst(X, 0.15, 34, [0xd3222e, 0xffd84a, 0xffffff], 12);
      tt.shake = 0.2;
    } else if (t === 'blanket') {
      const kia = chieuCua(s, 1 - i);
      pop((kia && kia.trum) || 'blanket', X, 1, 0.1, 42, { i });
      burst(X, y / 100, 18, [0xd8c4a0, 0xf1e6cc, 0xffffff], 6);
    } else if (t === 'bind') {
      const day = (chieuCua(s, 1 - i) || {}).day;
      pop(day ? 'troigai' : 'wrap', X, 0, 0, 30, { i });
      if (day) burst(X, y / 100, 20, day, 7);
      else pop('petal', X, y / 100, 0.3, 60);
    } else if (t === 'shield') {
      ring(X, y / 100, rieng ? rieng.col : 0xff4a4f);
      burst(X, y / 100, 14, rieng ? rieng.mau : [0xff4a4f, 0xffe2c8], 7);
    } else if (t === 'counter') {
      pop((rieng && rieng.manh) || 'glass', X, 1.4, 0.3, 55);
      ring(X, 1.4, rieng ? 0xffffff : 0xffe2c8);
      star(X, 1.4, 2.4, rieng ? rieng.col : 0xff5a5f, 14);
      tt.shake = 0.16;
    }
  }
  function event(e, s) {
    R2.event(e, s);
    R2.clearFx();
    const [t, i, x, y] = e,
      X = wx(x),
      Y = y / 100;
    uniqueFx(t, i, x, y, e, i >= 0 ? chieuCua(s, i) : null, s);
    if (t === 'light' || t === 'heavy' || t === 'throw') {
      const b = t !== 'light',
        danh = chieuCua(s, 1 - i); // i là người trúng đòn
      star(X, Y, b ? 1.7 : 1, danh ? danh.col : 0xffd84a, b ? 12 : 8);
      burst(X, Y, b ? 22 : 10, danh ? danh.mau : [0xffffff, 0xffe04a, 0xff7b2e], b ? 11 : 7);
      if (danh && danh.manh && b) pop(danh.manh, X, Y, 0.3, 45);
      if (b) ring(X, Y, 0xffffff);
      tt.shake = Math.max(tt.shake, b ? 0.13 : 0.05);
    } else if (t === 'block') {
      star(X, Y, 0.8, 0x5ab4ff, 8);
      burst(X, Y, 8, [0xbfe9ff, 0x5ab4ff], 6);
    } else if (t === 'parry' || t === 'tech') {
      const mau = t === 'parry' ? 0xffd84a : 0x9affc8;
      star(X, Y, 1.8, mau, 14);
      ring(X, Y, mau);
      burst(X, Y, 22, [0xffffff, mau, 0x5ab4ff], 10);
      tt.shake = Math.max(tt.shake, 0.09);
    } else if (t === 'clash' || t === 'reflect') {
      burst(X, Y, 22, [0xffffff, 0xb9fff4, 0xffd05c], 10);
      ring(X, Y, 0xb9fff4);
      tt.shake = 0.08;
    } else if (t === 'boom') tt.shake = 0.11;
    else if (t === 'thud' || t === 'land') {
      const b = t === 'thud',
        a = wx(s.p[i].x);
      burst(a, 0.08, b ? 16 : 5, [0xd8c3b4, 0xa58d84], b ? 6 : 3);
      if (b) {
        tt.shake = 0.08;
        ring(a, 0.03, 0xd8c3b4, 1);
      }
    } else if (t === 'ko') tt.shake = 0.24;
  }

  Object.assign(G.Ve3, { pops, decal, moonT, tuyetT, MK, pop, drawPops, event });
})(window);
