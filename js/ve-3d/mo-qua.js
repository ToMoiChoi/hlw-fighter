// Vẽ 3D: màn mở quà gacha. Sân khấu riêng, võ sĩ của người chơi đứng đập quà. Lời thoại ở giao-dien/gacha.js (KICH, cùng thứ tự)
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    tt, T, PI, mat, glow, SP, BX, cyl, cap, tor, add, grp, tex, giftBox, bakeNode, build, pose, poseOf, MK, DOI,
    anhCua, doiMu, bayQuanh
  } = G.Ve3;
  const { sin, cos, abs, min, max } = Math;

  // ---------- sân khấu ----------
  const sc = new T.Scene(),
    cam = new T.PerspectiveCamera(30, 16 / 9, 0.1, 60),
    den = new T.DirectionalLight(0xffffff, 2.2),
    nen = new T.Color(0x35124f),
    mau = new T.Color(0x8d4bd6);
  sc.background = nen;
  sc.add(new T.HemisphereLight(0xffffff, 0x70508a, 1.6), den, den.target);
  den.position.set(3, 8, 7);
  den.castShadow = true;
  den.shadow.mapSize.set(1024, 1024);
  Object.assign(den.shadow.camera, { left: -6, right: 6, top: 6, bottom: -3, near: 1, far: 25 });
  den.shadow.bias = -0.002;
  den.shadow.normalBias = 0.03;
  // chùm tia xoay phía sau, đổi màu theo bậc món
  const tia = new T.Mesh(
    new T.PlaneGeometry(34, 34),
    new T.MeshBasicMaterial({
      map: tex(1024, 1024, c => {
        c.fillStyle = '#8a8a8a';
        c.fillRect(0, 0, 1024, 1024);
        c.translate(512, 512);
        c.fillStyle = '#fff';
        for (let i = 0; i < 12; i++) {
          c.rotate(PI / 6);
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(900, -120);
          c.lineTo(900, 120);
          c.fill();
        }
      })
    })
  );
  tia.position.set(0, 1.4, -7);
  sc.add(tia);
  const buc = grp(sc);
  add(buc, cyl(4.6, 4.9, 0.5, 48), 0x5a2c86, [0, -0.27, 0]);
  const mat0 = new T.Mesh(new T.CircleGeometry(4.55, 48), new T.MeshLambertMaterial({ color: 0x9a5fd0 }));
  mat0.rotation.x = -PI / 2;
  mat0.receiveShadow = true;
  buc.add(mat0);
  for (let i = 0; i < 26; i++) {
    const a = (i * PI) / 13;
    add(buc, SP, glow(i % 2 ? 0xffd83d : 0xff5fa8), [cos(a) * 4.75, -0.1, sin(a) * 4.75], null, [0.1, 0.1, 0.1], false);
  }

  // ---------- đồ dựng cảnh ----------
  // Món gacha có mặt trước hướng +X; xoay để nhìn ra khán giả
  const mon = (g, id, k, x = 0, y = 0, z = 0) => {
    const q = grp(g, x, y, z),
      r = grp(q);
    r.rotation.y = -PI / 2;
    DOI[id](r);
    bakeNode(r, 1);
    q.scale.setScalar(k);
    return q;
  };
  // Mặt mũi dán lên đồ vật: mắt to, miệng há
  function mat2(g, x, y, z, k) {
    const m = grp(g, x, y, z);
    m.scale.setScalar(k);
    for (const s of [-1, 1]) {
      add(m, SP, 0xffffff, [s * 0.2, 0.1, 0], null, [0.15, 0.18, 0.07]);
      add(m, SP, glow(0x1b1020), [s * 0.17, 0.08, 0.06], null, [0.06, 0.08, 0.03], false);
    }
    m.mieng = add(m, SP, glow(0x6a1020), [0, -0.2, 0.02], null, [0.15, 0.1, 0.04], false);
    return m;
  }
  const cho = g => {
    // chó mặt quay +X
    add(g, SP, 0xd99a55, [0, 0.55, 0], null, [0.55, 0.32, 0.3]);
    add(g, SP, 0xd99a55, [0.55, 0.95, 0], null, [0.3, 0.28, 0.27]);
    add(g, SP, 0xfff0d8, [0.8, 0.87, 0], null, [0.17, 0.13, 0.15]);
    add(g, SP, 0x1b1020, [0.95, 0.93, 0], null, [0.06, 0.05, 0.06]);
    add(g, SP, 0xff7f9a, [0.86, 0.7, 0], [0, 0, 0.3], [0.05, 0.13, 0.07]);
    for (const z of [-1, 1]) {
      add(g, SP, 0x8a5428, [0.45, 1.0, z * 0.27], [z * 0.4, 0, 0.2], [0.1, 0.25, 0.06]);
      add(g, SP, glow(0x1b1020), [0.77, 1.05, z * 0.13], null, [0.04, 0.06, 0.04], false);
      for (const x of [-0.32, 0.32]) add(g, cap(0.085, 0.25), 0xd99a55, [x, 0.2, z * 0.17]);
    }
    const d = grp(g, -0.5, 0.7, 0);
    add(d, cap(0.06, 0.4), 0xd99a55, [-0.12, 0.2, 0], [0, 0, 0.5]);
    g.duoi = d;
  };
  const ech = g => {
    add(g, SP, 0x5fc24a, [0, 0.42, 0], null, [0.62, 0.45, 0.5]);
    add(g, SP, 0xd9f2a0, [0, 0.34, 0.16], null, [0.45, 0.32, 0.38], false);
    for (const s of [-1, 1]) {
      add(g, SP, 0x5fc24a, [s * 0.28, 0.85, 0.1], null, [0.2, 0.2, 0.2]);
      add(g, SP, 0xffffff, [s * 0.28, 0.88, 0.2], null, [0.13, 0.14, 0.13]);
      add(g, SP, glow(0x1b1020), [s * 0.27, 0.88, 0.33], null, [0.09, 0.035, 0.03], false);
      add(g, SP, 0x4aa838, [s * 0.58, 0.16, 0.1], null, [0.25, 0.16, 0.34]);
    }
    add(g, tor(0.26, 0.022, PI), glow(0x2a5a1c), [0, 0.6, 0.47], [PI, 0, 0], null, false);
  };
  const muThay = g => {
    add(g, cyl(0.62, 0.62, 0.05, 28), 0x4a2f94, [0, 0, 0]);
    add(g, new T.ConeGeometry(0.4, 1.1, 24), 0x5a3ab0, [0, 0.55, 0]);
    for (const [a, y] of [
      [0.2, 0.3],
      [-0.6, 0.55],
      [0.5, 0.75]
    ])
      add(g, SP, glow(0xffd83d), [sin(a) * (0.42 - y * 0.36), y, cos(a) * (0.42 - y * 0.36)], null, [0.06, 0.06, 0.04], false);
  };
  const nuoc = g => {
    const w = add(g, cyl(1, 1, 1, 36), new T.MeshBasicMaterial({ color: 0x4fc3f0, transparent: true, opacity: 0.6 }), [0, 0, 0], null, null, false);
    return w;
  };

  const muot = u => u * u * (3 - 2 * u),
    ra = (t, d) => min(1, t / d),
    // rơi xuống rồi nảy
    nay = t => {
      const u = ra(t, 34);
      return u < 0.5 ? 1 - (u * 2) ** 2 : abs(sin((u - 0.5) * PI * 4)) * 0.25 * (1 - u) * 2;
    },
    // vọt to rồi về cỡ thường
    phong = t => 1 + sin(ra(t, 24) * PI) * 0.35,
    lac = (t, k) => (t < 26 ? sin(t * 1.5) * k * (1 - t / 26) : 0);
  // Mỗi cảnh: dung(g) dựng một lần và trả về các phần động; ve(r, i, t) đặt vị trí ở bước i sau t khung hình
  const CANH = [
    {
      // hộp quà la làng
      dung: g => {
        const q = grp(g),
          h = grp(q, 0, 0.75, 0);
        giftBox(h, 1.45, 1.4, 0xe2475f, 0xffd84a);
        bakeNode(h, 0);
        return { q, m: mat2(q, 0, 0.72, 0.8, 1.25), loa: [-1, 1].map(s => add(q, cap(0.09, 0.5), 0xe2475f, [s * 0.95, 0.8, 0])) };
      },
      ve: ({ q, m, loa }, i, t) => {
        const run = i > 1 ? sin(t * 2.1) * 0.05 : 0;
        q.position.set(run, i ? (i === 3 ? abs(sin(t * 0.35)) * 0.7 : 0) : nay(t) * 5, 0);
        q.rotation.z = i ? lac(t, 0.35) : 0;
        const dep = i ? sin(ra(t, 16) * PI) * 0.35 : 0;
        q.scale.set((1 + dep) * (1 + i * 0.06), (1 - dep) * (1 + i * 0.06), 1 + i * 0.06);
        m.mieng.scale.set(1, i ? 1.6 + abs(sin(t * 0.4)) * 1.4 : 0.6, 1);
        loa.forEach((l, k) => {
          l.rotation.z = (k ? -1 : 1) * (i === 3 ? 2.6 + sin(t * 0.7) * 0.5 : i ? 1.5 + sin(t * 0.5) * 0.6 : 0.4);
        });
        if (i === 2 && t % 3 === 0) hat(1.6 + (t % 2 ? 0.35 : -0.35), 1.1, 2, [0x6ac8ff, 0xbfe9ff], 0.05);
      }
    },
    {
      // vịt đẻ trứng
      dung: g => {
        const v = grp(g),
          d = MK.vitcon();
        d.position.y = 0.26;
        d.rotation.y = -PI + 0.6;
        v.add(d);
        bakeNode(d, 0);
        const tr = add(g, SP, 0xfff3dc, [0, 0, 0], null, [0.52, 0.68, 0.52]);
        return { v, tr };
      },
      ve: ({ v, tr }, i, t) => {
        const u = muot(ra(t, 60)),
          ran = i === 2 ? min(1, t / 50) : 0;
        v.position.set(i ? 0 : (1 - u) * 5, i === 3 ? 1.35 + sin(ra(t, 20) * PI) * 0.9 : i ? 0 : abs(sin(t * 0.3)) * 0.3 * (1 - u), 0);
        v.rotation.z = i ? lac(t, 0.3) + (i === 2 ? sin(t * 2.3) * 0.06 : 0) : sin(t * 0.3) * 0.2 * (1 - u);
        const k = 2.7,
          bop = i === 1 ? sin(ra(t, 18) * PI) * 0.45 : 0;
        v.scale.set(k * (1 + bop + ran * 0.35), k * (1 - bop - ran * 0.2), k * (1 + bop + ran * 0.35));
        tr.visible = i === 3;
        tr.position.set(0, 0.68, 0);
        tr.rotation.z = sin(t * 0.5) * 0.15;
        tr.scale.setScalar(phong(t));
        if (i === 2 && t % 8 === 0) hat(3, 0.7, 4, [0xe8f0d0, 0xb8d890], 0.05);
      }
    },
    {
      // bồn cầu tràn
      dung: g => {
        const b = mon(g, 'boncau', 2.1),
          th = grp(g),
          loc = grp(g);
        add(th, cyl(0.06, 0.06, 1.5), 0xc98a4a, [0, 0.95, 0]);
        add(th, new T.SphereGeometry(0.34, 20, 10, 0, PI * 2, 0, PI / 2), mat(0xd3222e, { side: T.DoubleSide }), [0, 0, 0]);
        for (let k = 0; k < 6; k++)
          add(loc, tor(0.35 + k * 0.22, 0.09, 5), glow(k % 2 ? 0x8fe0ff : 0xffffff, 0.85), [0, 0.3 + k * 0.5, 0], [PI / 2, 0, k], null, false);
        return { b, th, loc, w: nuoc(g) };
      },
      ve: ({ b, th, loc, w }, i, t) => {
        b.position.set(0, i ? (i === 3 ? 0.5 + sin(t * 0.3) * 0.3 : 0) : nay(t) * 5, 0);
        b.rotation.set(0, i === 3 ? t * 0.45 : -0.35, i ? lac(t, 0.2) + (i === 2 ? sin(t * 1.7) * 0.05 : 0) : 0);
        th.visible = i === 1 || i === 2;
        th.position.set(0.05, 0.95 + abs(sin(t * 0.35)) * 0.6, 0.15);
        w.visible = i > 1;
        const h = i === 3 ? 0.9 : ra(t, 80) * 0.9;
        w.scale.set(4.5, max(0.01, h), 4.5);
        w.position.set(-1.6, h / 2 + sin(t * 0.2) * 0.04, 0);
        loc.visible = i === 3;
        loc.children.forEach((c, k) => {
          c.rotation.z = -t * 0.5 - k;
          c.position.x = sin(t * 0.2 + k * 0.6) * 0.18;
        });
        if (i && t % 5 === 0) hat(1.6, 1.3, i * 3, [0x8fe0ff, 0xffffff, 0x4fc3f0], 0.09);
      }
    },
    {
      // dép phang nồi cơm
      dung: g => {
        const n = mon(g, 'noi', 2.5),
          me = grp(g, -1.5, 3, -4),
          dep = Array.from({ length: 7 }, () => mon(g, 'dep', 1.5));
        for (const s of [-1, 1]) {
          add(me, SP, glow(0xffffff), [s * 1.3, 0, 0], [0, 0, s * 0.3], [0.9, 0.5, 0.2], false);
          add(me, SP, glow(0xd3222e), [s * 1.2, -0.05, 0.25], null, [0.26, 0.32, 0.1], false);
          add(me, BX, glow(0x1b1020), [s * 1.25, 0.62, 0.2], [0, 0, s * 0.45], [1.9, 0.28, 0.2], false);
        }
        return { n, me, dep };
      },
      ve: ({ n, me, dep }, i, t) => {
        n.position.set(i === 2 ? sin(t * 2.2) * 0.04 : 0, i ? 0 : nay(t) * 5, 0);
        n.rotation.set(0, 0, i ? lac(t, i === 3 ? 0.7 : 0.25) : 0);
        n.scale.setScalar(2.5 * (i ? phong(t) : 1));
        me.visible = i === 1 || i === 2;
        const mo = i === 1 ? ra(t, 25) : 1;
        me.scale.set(1, max(0.02, t % 90 > 84 ? 0.1 : mo), 1);
        dep.forEach((d, k) => {
          // loạt dép bay từ phải sang, cái cuối trúng đầu võ sĩ
          const u = i === 2 ? ((t + k * 13) % 80) / 80 : ra(t - k * 2, 14);
          d.visible = i > 1 && u < 1 && u > 0;
          d.position.set(5.5 - u * (i === 2 ? 11 : 8.3), 1.2 + ((k * 7) % 5) * 0.5 + sin(u * PI) * 0.6, i === 2 ? 1 - (k % 3) : 0.2);
          d.rotation.set(t * 0.3 + k, 0, t * 0.5 + k);
        });
      }
    },
    {
      // chó tha thùng hàng
      dung: g => {
        const th = mon(g, 'thung', 2.2),
          c = grp(g),
          x = grp(g);
        cho(c);
        for (const s of [-1, 1]) {
          for (const k of [-1, 1]) add(x, SP, 0xfff7e6, [s * 0.42, k * 0.11, 0], null, [0.15, 0.15, 0.13]);
        }
        add(x, cap(0.1, 0.8), 0xfff7e6, [0, 0, 0], [0, 0, PI / 2]);
        return { th, c, x };
      },
      ve: ({ th, c, x }, i, t) => {
        const u = muot(ra(t, 50));
        c.visible = i > 0;
        c.duoi.rotation.x = sin(t * 0.9) * 0.7;
        c.scale.setScalar(1.35);
        x.visible = i === 2;
        x.position.set(-0.2 - sin(ra(t, 30) * PI) * 0.4, 1.9 + sin(t * 0.15) * 0.15, 0.6);
        x.rotation.z = t * 0.06;
        th.rotation.set(0, 0, 0);
        if (i === 1) {
          // chạy vòng tròn quanh sân, thùng nằm trên lưng
          const a = t * 0.075;
          c.position.set(sin(a) * 2.4 - 0.8, abs(sin(t * 0.5)) * 0.3, cos(a) * 1.6);
          c.rotation.y = -a;
          th.position.set(c.position.x, c.position.y + 1.15, c.position.z);
          th.scale.setScalar(1.5);
          if (t % 5 === 0) hat(c.position.x + 1.6, 0.1, 3, [0xd8c3b4, 0xffffff], 0.05);
        } else {
          th.position.set(i ? 0.5 : (1 - u) * 6, i ? (i === 3 ? abs(sin(t * 0.3)) * 0.4 : 0) : 0, -0.4);
          th.scale.setScalar(2.2 * (i === 3 ? phong(t) : 1));
          c.position.set(-0.9, i === 2 ? abs(sin(t * 0.25)) * 0.5 : 0, 0.8);
          c.rotation.y = i === 2 ? -0.5 : 0.1;
        }
      }
    },
    {
      // thầy bói hoá ếch
      dung: g => {
        const ban = grp(g),
          cau = add(ban, SP, 0x9a6bff, [0, 1.25, 0.1], null, [0.52, 0.52, 0.52]),
          e = grp(g),
          m = grp(g),
          lua = grp(g);
        add(ban, cyl(0.85, 1.05, 0.7, 28), 0x8e1f5c, [0, 0.35, 0]);
        add(ban, tor(0.35, 0.07), 0xffc02e, [0, 0.78, 0.1], [PI / 2, 0, 0]);
        ech(e);
        muThay(m);
        for (let k = 0; k < 9; k++) {
          const a = (k * PI * 2) / 9;
          add(lua, new T.ConeGeometry(0.28, 1.1, 9), glow(k % 2 ? 0xffa02e : 0xff5a1c), [cos(a) * 1.25, 0.5, sin(a) * 1.05], null, null, false);
        }
        return { ban, cau, e, m, lua };
      },
      ve: ({ ban, cau, e, m, lua }, i, t) => {
        ban.position.y = i ? 0 : nay(t) * 5;
        ban.visible = i < 3 || t < 4;
        cau.position.set(i === 1 ? sin(t * 1.9) * 0.06 : 0, 1.25 + (i === 1 ? abs(sin(t * 0.4)) * 0.35 : 0), 0.1);
        cau.visible = i < 2;
        e.visible = i > 1;
        const cao = i === 3 ? abs(sin(t * 0.16)) * 1.1 : 0;
        e.position.set(0, (i === 2 ? 0.75 : 0) + cao, 0.1);
        e.scale.set(1.1 * phong(t), 1.1 * phong(t) * (1 - (cao < 0.15 && i === 3 ? 0.25 : 0)), 1.1 * phong(t));
        m.position.set(0, i > 1 ? e.position.y + 1.2 : 2.2 + nay(t) * (i ? 0 : 4) + sin(t * 0.1) * 0.12, 0.1);
        m.rotation.set(0, t * 0.04, i > 1 ? 0.18 : 0.08);
        lua.visible = i === 3;
        lua.children.forEach((c, k) => c.scale.set(1, 0.7 + abs(sin(t * 0.4 + k * 2)) * 0.9, 1));
        if (i === 2 && t === 2) hat(1.6, 1.5, 40, [0xd8b8ff, 0xffffff, 0x8d7bff], 0.12);
      }
    }
  ];

  // ---------- hạt, đồ văng, tia chớp ----------
  const N = 260,
    bui = new T.InstancedMesh(new T.BoxGeometry(1, 1, 0.3), new T.MeshBasicMaterial(), N),
    dm = new T.Object3D(),
    cl = new T.Color();
  let ds = []; // hạt đang bay
  bui.frustumCulled = false;
  for (let i = 0; i < N; i++) bui.setColorAt(i, cl.set(0xffffff));
  sc.add(bui);
  function hat(x, y, n, cs, sp) {
    for (let i = 0; i < n && ds.length < N; i++) {
      const a = Math.random() * PI * 2,
        v = sp * (0.4 + Math.random());
      ds.push({
        x, y, z: 0.5,
        vx: cos(a) * v, vy: sin(a) * v + sp * 0.6, vz: (Math.random() - 0.3) * v,
        l: 40 + Math.random() * 50, r: 0.05 + Math.random() * 0.07, c: cs[i % cs.length], q: Math.random() * 6
      });
    }
  }
  // Đồ văng: khối 3D nhỏ và biểu tượng, dùng xoay vòng
  const vat = [],
    MAU = [
      g => g.add(MK.vitcon()),
      g => DOI.phan(g),
      g => DOI.dep(g),
      g => giftBox(g, 0.5, 0.5, 0x3f9c5a, 0xffd84a),
      g => DOI.ga(g),
      g => DOI.mi(g)
    ];
  function dungVat() {
    if (vat.length) return;
    MAU.forEach(f => {
      const goc = new T.Group();
      f(goc);
      bakeNode(goc, 1);
      for (let k = 0; k < 4; k++) {
        const g = goc.clone();
        g.l = 0;
        sc.add(g);
        vat.push(g);
      }
    });
    for (let k = 0; k < 16; k++) {
      const g = new T.Sprite(new T.SpriteMaterial({ transparent: true }));
      g.l = 0;
      g.bt = 1; // biểu tượng
      sc.add(g);
      vat.push(g);
    }
  }
  function vang(icons, x, y, sl) {
    vat.forEach((g, i) => {
      if (i % sl) return;
      const a = Math.random() * PI * 2,
        v = 0.05 + Math.random() * 0.13;
      g.l = 110;
      g.position.set(x, y, 0.4);
      g.v = [cos(a) * v, 0.08 + Math.random() * 0.16, sin(a) * v * 0.6 + 0.02];
      g.k = g.bt ? 0.7 + Math.random() * 0.6 : 0.8 + Math.random() * 0.7;
      if (g.bt) {
        g.material.map = anhCua(icons[i % icons.length]);
        g.material.needsUpdate = true;
      }
    });
  }
  const chop = add(sc, SP, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }), [1.6, 1.2, 0.8], null, null, false);

  // Vịt thần giáng thế khi ra huyền thoại, và hộp rỗng của cú lừa
  const than = grp(sc),
    rong = grp(sc, 1.6, 0, 0);
  {
    const d = MK.vitcon();
    d.rotation.y = -PI / 2 - 0.35;
    than.add(d);
    for (let i = 0; i < 5; i++) {
      const a = (i * PI * 2) / 5;
      add(d, new T.ConeGeometry(0.05, 0.16, 4), 0xffc02e, [0.14 + cos(a) * 0.11, 0.6, sin(a) * 0.11], null, null, false);
    }
    add(d, tor(0.12, 0.03), 0xffc02e, [0.14, 0.53, 0], [PI / 2, 0, 0], null, false);
    bakeNode(d, 0);
    for (const [x, z, rx, rz] of [
      [0, 0.6, 0.5, 0],
      [0, -0.6, -0.5, 0],
      [0.6, 0, 0, -0.5],
      [-0.6, 0, 0, 0.5]
    ])
      add(rong, BX, 0xc99358, [x, 0.5, z], [rx * 0.3, 0, rz * 0.3], x ? [0.05, 1, 1.2] : [1.2, 1, 0.05]);
    mat2(rong, 0, 0.5, 0.72, 0.9);
    than.visible = rong.visible = false;
  }

  // ---------- diễn ----------
  const nguoi = {},
    vs = { extra: grp(sc) };
  let f = null, // võ sĩ
    ci = 0,
    canh = null,
    pha = 'cho', // cho | dien | lua | dua | no
    i = 0,
    t = 0,
    now = 0,
    rung = 0,
    than0 = 0, // vịt thần đang diễn
    bayId = '',
    dong = '', // đòn võ sĩ đang ra
    fx = -2.2,
    icons = [];
  const goc = CANH.map(() => null);
  const DON = [
    ['', 'punch', 'kick', 'ckick'],
    ['', 'punch', '', 'win'],
    ['', 'cpunch', 'kick', 'hit'],
    ['', 'crouch', 'block', 'knock'],
    ['', 'hit', 'cpunch', 'win'],
    ['', 'punch', 'hit', 'jpunch']
  ]; // võ sĩ làm gì ở từng bước của từng cảnh
  let so = 0;
  const datPha = p => {
    pha = p;
    t = 0;
  };
  function sanSang(c, sk, deo) {
    const k = c + '_' + sk;
    if (f) sc.remove(f.root);
    f = nguoi[k] || (nguoi[k] = build(c, sk));
    f.a = null;
    f.yaw = -0.5;
    ci = c;
    sc.add(f.root);
    khoe(deo, true);
  }
  // Võ sĩ đeo thử món vừa ra
  function khoe(d, het) {
    if (het || d.doi) doiMu(f, d.doi);
    if (het || d.bay) bayId = d.bay ? G.Bua.tim('bay', d.bay).icon : '';
  }
  function mo(n, c, sk, deo) {
    dungVat();
    so = n;
    sanSang(c, sk, deo);
    if (!goc[n]) {
      const g = grp(sc, 1.6, 0, 0);
      goc[n] = { g, r: CANH[n].dung(g) };
    }
    canh = goc[n];
    vat.forEach(g => (g.l = 0));
    ds = [];
    rung = than0 = 0;
    fx = -2.2;
    mau.set(0x8d4bd6);
  }
  function buoc(k) {
    i = k;
    dong = DON[so][k];
    datPha('dien');
    if (k) {
      rung = 0.05 + k * 0.03;
      hat(1.4, 1.1, 10 + k * 8, [0xffd84a, 0xffffff, 0xff5fa8], 0.09);
    }
  }
  function no(m, bac, ic) {
    datPha('no');
    icons = ic;
    mau.set(m);
    rung = 0.4;
    chop.material.color.set(m).lerp(cl.set(0xffffff), 0.6);
    hat(1.6, 1.2, 170, [m, '#ffffff', '#ffd84a', '#ff5fa8', '#5ac8f0'], 0.2);
    vang(ic, 1.6, 1.1, 1);
    dong = bac === 3 ? 'win' : 'knock';
    than0 = bac === 3 ? 1 : 0;
  }
  // Nhân vật giả để mượn bảng dáng của trận đấu
  function dangNguoi() {
    const danh = /punch|kick/.test(dong),
      p = { c: ci, st: danh ? 'atk' : dong || 'idle', sf: t, mv: dong, vx: 0, dir: 1, combo: 1, crb: 0, ch: 0 };
    let y = 0,
      x = -2.2;
    if (danh) x = t < 26 ? -0.45 : -2.2;
    if (dong === 'knock') {
      // bay lên rồi nằm bẹp, lát sau lồm cồm dậy
      const u = ra(t, 34);
      x = -2.2 - u * 0.7;
      y = sin(u * PI) * 1.5;
      if (u === 1) p.st = t > 95 ? 'idle' : 'down';
    }
    if (dong === 'win') y = abs(sin(t * 0.16)) * 0.35;
    if (than0 > 40) {
      // vịt thần ngồi lên đầu
      p.st = 'down';
      y = 0;
    }
    if (pha === 'lua') p.st = 'crouch';
    const [q, k] = poseOf(p);
    if (!f.a) f.a = q.slice();
    for (let n = 0; n < 10; n++) f.a[n] += (q[n] - f.a[n]) * k;
    fx += (x - fx) * 0.25;
    pose(f, f.a, fx, y, 1, {
      mood: ['hit', 'knock', 'down'].includes(p.st) ? 'hurt' : danh || p.st === 'win' ? 'yell' : 'ok'
    });
    if (f.muG && f.muG.quay) f.muG.quay.rotation.y = now * 0.35;
    bayQuanh(vs, bayId, fx, y);
  }
  function nhip() {
    t++;
    now++;
    tt.now++;
    tia.rotation.z += pha === 'no' ? 0.03 : 0.004;
    tia.material.color.lerp(mau, 0.08);
    for (const o of goc) if (o) o.g.visible = false;
    rong.visible = false;
    const g = canh && canh.g;
    if (g && pha !== 'cho') {
      g.visible = true;
      g.scale.setScalar(1);
      g.rotation.set(0, 0, 0);
      g.position.set(1.6, 0, 0);
      CANH[so].ve(canh.r, i, pha === 'dien' ? t : 60 + t);
      if (pha === 'lua') {
        // xì hơi rồi trơ ra cái hộp rỗng
        g.scale.setScalar(max(0.001, 1 - t / 14));
        g.visible = t < 14;
        rong.visible = t >= 12;
        rong.scale.setScalar(min(1, (t - 11) / 8));
        rong.rotation.z = sin(t * 0.1) * 0.06;
      } else if (pha === 'dua') {
        g.scale.setScalar(ra(t, 20) * 1.25);
        g.rotation.y = t * 0.5;
      } else if (pha === 'no') {
        // văng thẳng vào mặt người xem
        g.position.z = t * 0.55;
        g.position.y = t * 0.09;
        g.rotation.set(t * 0.25, t * 0.3, 0);
        g.visible = t < 14;
      }
    }
    if (pha === 'no' && t === 16) vang(icons, 1.6, 0.6, 2);
    chop.scale.setScalar(pha === 'no' ? 0.4 + t * 0.55 : 0.01);
    chop.material.opacity = pha === 'no' ? max(0, 0.85 - t / 26) : 0;
    chop.visible = chop.material.opacity > 0;
    // vịt thần
    than.visible = than0 > 0;
    if (than0) {
      than0++;
      const u = ra(than0, 40),
        bep = than0 > 40 && than0 < 60 ? sin(((than0 - 40) / 20) * PI) * 0.35 : 0;
      than.scale.set(3.4 * (1 + bep), 3.4 * (1 - bep), 3.4 * (1 + bep));
      than.position.set(-2.4, 0.95 + (1 - u * u) * 7, 0);
      if (than0 === 41) {
        rung = 0.45;
        hat(-2.4, 0.2, 80, ['#ffd83d', '#ffffff', '#ff8a1c'], 0.18);
        vang(['🦆', '👑', '✨'], -2.2, 1.5, 2);
      }
    }
    dangNguoi();
    for (const q of vat) {
      q.visible = q.l > 0;
      if (!q.visible) continue;
      q.l--;
      q.v[1] -= 0.0065;
      q.position.x += q.v[0];
      q.position.y += q.v[1];
      q.position.z += q.v[2];
      if (q.position.y < 0.15 && q.v[1] < 0) {
        q.position.y = 0.15;
        q.v[1] *= -0.55;
      }
      if (q.bt) q.material.rotation += q.v[0] * 2;
      else {
        q.rotation.x += 0.13;
        q.rotation.z += 0.1;
      }
      q.scale.setScalar(max(0.01, q.k * min(1, q.l / 20)));
    }
    ds = ds.filter(q => q.l-- > 0);
    ds.forEach((q, n) => {
      q.vy -= 0.005;
      q.vx *= 0.985;
      q.x += q.vx;
      q.y = max(0.03, q.y + q.vy);
      q.z += q.vz;
      dm.position.set(q.x, q.y, q.z);
      dm.rotation.set(q.q + now * 0.2, q.q, now * 0.13);
      dm.scale.setScalar(q.r * min(1, q.l / 12) * 1.4);
      dm.updateMatrix();
      bui.setMatrixAt(n, dm.matrix);
      bui.setColorAt(n, cl.set(q.c));
    });
    bui.count = ds.length;
    bui.instanceMatrix.needsUpdate = true;
    if (bui.instanceColor) bui.instanceColor.needsUpdate = true;
    rung *= 0.9;
  }
  function mayQuay() {
    const gan = pha === 'dien' ? i * 0.35 : 0,
      s = () => (Math.random() - 0.5) * rung;
    cam.position.set(sin(now * 0.012) * 0.5 + s(), 1.5 + s(), 11 - gan);
    cam.lookAt(s(), 1.2, 0);
    cam.rotation.z += s() * 0.15;
  }

  G.Ve3.qua = {
    sc, cam, nhip, mayQuay, mo, buoc, no,
    lua: () => {
      datPha('lua');
      dong = '';
      mau.set(0x4a4a58);
    },
    dua: () => {
      datPha('dua');
      dong = 'hit';
      rung = 0.2;
      mau.set(0xff5fa8);
    },
    // hết màn diễn, dọn quà; võ sĩ đứng lại chờ đeo thử
    xong: () => {
      pha = 'cho';
      dong = '';
      than0 = 0;
      t = 0;
    },
    // lật ra một món: bắn pháo giấy và đeo thử
    lat: (x, m) => {
      khoe({ [x.may]: x.id });
      if (x.may === 'noi' || x.may === 'hieu' || x.bac > 1) dong = 'win';
      t = 0;
      if (x.bac > 0) mau.set(m);
      hat(-2.2, 2.2, 20 + x.bac * 40, [m, '#ffffff', '#ffd84a'], 0.12);
      if (x.bac > 1) vang([x.icon, '✨', '🎉'], -1.8, 1.6, x.bac === 3 ? 1 : 3);
      rung = [0, 0.03, 0.12, 0.35][x.bac];
    }
  };
})(window);
