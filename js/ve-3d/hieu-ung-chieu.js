// Vẽ 3D: hiệu ứng của chiêu, dựng (MK), cử động (UP) và dùng lại
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, PI, wx, mat, glow, SP, cap, tor, add, scene, pops, crescT, clawT, pawT, crackT, decal
  } = G.Ve3;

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

  Object.assign(G.Ve3, {
    MK, pop, drawPops
  });
})(window);
