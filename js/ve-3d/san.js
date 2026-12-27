// Vẽ 3D: ánh sáng, các sân đấu (thứ tự theo SAN trong giao-dien/chung.js), phòng trưng bày
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, coarse, ramp, glow, SP, BX, cyl, tor, add, grp, tex, bakeNode } = G.Ve3;

  // ---------- sân đấu ----------
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(30, 16 / 9, 0.1, 80),
    hemi = new T.HemisphereLight(0xffffff, 0x60405a, 1.5),
    sun = new T.DirectionalLight(0xffffff, 2.2);
  scene.add(hemi, sun, sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 6, bottom: -3, near: 1, far: 30 });
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 0.03;
  const sets = {};
  function floorOf(g, a, b, plank) {
    const t = tex(
      512,
      512,
      c => {
        c.fillStyle = a;
        c.fillRect(0, 0, 512, 512);
        for (let r = 0; r < 4; r++)
          for (let k = 0; k < 3; k++) {
            c.fillStyle = (r * 3 + k * 5) % 4 < 2 ? a : b;
            const x = plank ? k * 256 - (r % 2) * 128 : k * 128 * 2 - (r % 2) * 0,
              w = 254;
            c.fillRect(x, r * 128, w, 125);
            if (plank) {
              c.strokeStyle = 'rgba(0,0,0,.12)';
              c.lineWidth = 2;
              for (let i = 1; i < 5; i++) {
                c.beginPath();
                c.moveTo(x, r * 128 + i * 24);
                c.bezierCurveTo(
                  x + 80,
                  r * 128 + i * 24 + 8,
                  x + 160,
                  r * 128 + i * 24 - 8,
                  x + w,
                  r * 128 + i * 24
                );
                c.stroke();
              }
            }
          }
        c.fillStyle = 'rgba(0,0,0,.4)';
        for (let r = 0; r < 4; r++) c.fillRect(0, r * 128 + 125, 512, 3);
      },
      8,
      3
    );
    const m = new T.Mesh(new T.PlaneGeometry(32, 11), new T.MeshLambertMaterial({ map: t }));
    m.rotation.x = -PI / 2;
    m.position.set(0, 0, 2.2);
    m.receiveShadow = true;
    g.add(m);
  }
  function pumpkin(g, x, z, k) {
    const p = grp(g, x, 0, z);
    p.scale.setScalar(k);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      add(p, SP, 0xf08a24, [Math.cos(a) * 0.17, 0.3, Math.sin(a) * 0.17], null, [0.2, 0.3, 0.2], i % 2 === 0);
    }
    add(p, cyl(0.04, 0.06, 0.18), 0x4c7a2c, [0, 0.66, 0], [0, 0, 0.2]);
    const F = glow(0xffe873);
    for (const s of [-1, 1])
      add(p, new T.ConeGeometry(0.07, 0.12, 3), F, [s * 0.13, 0.38, 0.36], [0, 0, 0], [1, 1, 0.3], false);
    add(p, SP, F, [0, 0.2, 0.35], null, [0.17, 0.05, 0.05], false);
  }
  function kitchen(g) {
    floorOf(g, '#7d5140', '#6d4334', 1);
    const cg = new T.PlaneGeometry(10.5, 6.6, 260, 1),
      ps = cg.attributes.position;
    for (let i = 0; i < ps.count; i++) {
      const x = ps.getX(i);
      ps.setZ(i, Math.sin(x * 12) * 0.14 + Math.sin(x * 5) * 0.06);
    }
    cg.computeVertexNormals();
    add(
      g,
      cg,
      new T.MeshLambertMaterial({ color: 0xb98791 }),
      [-2, 3.3, -3.1],
      null,
      null,
      false
    ).receiveShadow = true;
    add(g, BX, 0x6d3444, [0, 3.5, -3.6], null, [34, 7, 0.2], false);
    add(g, BX, 0x221820, [-9.4, 2.5, -3.2], null, [3.6, 5, 0.3]);
    add(g, BX, 0x54444a, [-9.4, 2.3, -3], null, [2.6, 4.4, 0.1]);
    add(g, SP, 0xe8c25a, [-8.4, 2.2, -2.9], null, [0.09, 0.09, 0.09]);
    // đèn thả hồng
    const l = grp(g, -1.7, 0, -1.7);
    add(l, cyl(0.02, 0.02, 2.4), 0xf3e4e4, [0, 5.6, 0], null, null, false);
    add(l, cyl(0.15, 0.15, 0.45), 0xf7eeee, [0, 4.6, 0]);
    add(l, cyl(0.25, 0.95, 0.34, 32), 0xf7e8ea, [0, 4.3, 0]);
    add(l, cyl(0.55, 0.55, 0.2, 28), glow(0xff7fa6), [0, 4.04, 0]);
    add(l, cyl(0.34, 0.3, 0.18, 28), glow(0xffd9e4), [0, 3.86, 0]);
    const pl = new T.PointLight(0xff3d78, 30, 9, 1.6);
    pl.position.set(-1.7, 3.5, -1.5);
    g.add(pl);
    // bếp
    const wood = 0x9a5732;
    add(g, BX, 0x74402a, [8, 4.9, -3.3], null, [9.4, 4, 0.3], false);
    for (const y of [3.35, 4.9]) add(g, BX, wood, [8, y, -2.8], null, [9.2, 0.12, 0.9]);
    for (const x of [3.6, 6.4, 9.3]) add(g, BX, wood, [x, 5, -2.9], null, [0.12, 3.2, 0.7]);
    add(g, BX, 0xa8623a, [7.9, 4.1, -2.75], null, [2.7, 1.3, 0.75]);
    const tl = tex(
      256,
      128,
      c => {
        c.fillStyle = '#c9cfc0';
        c.fillRect(0, 0, 256, 128);
        c.fillStyle = '#93a08a';
        for (let y = 0; y < 4; y++)
          for (let x = 0; x < 3; x++) c.fillRect(x * 128 - (y % 2) * 64 + 2, y * 32 + 2, 124, 28);
      },
      5,
      2
    );
    add(
      g,
      new T.PlaneGeometry(10, 1.8),
      new T.MeshToonMaterial({ map: tl, gradientMap: ramp }),
      [8.2, 2.4, -3.1],
      null,
      null,
      false
    );
    add(g, BX, 0x3a2a2c, [8.2, 1.52, -2.5], null, [9.8, 0.14, 1.3]);
    add(g, BX, 0x6b3a28, [8.2, 0.73, -2.55], null, [9.6, 1.45, 1.1]);
    add(g, BX, 0x1d181c, [7.4, 0.75, -1.98], null, [1.9, 1.1, 0.06]);
    add(g, BX, 0xc9c0c0, [7.4, 1.18, -1.9], null, [1.5, 0.05, 0.06]);
    add(g, BX, 0xf4f0e6, [4.9, 5.2, -2.7], null, [1.7, 0.5, 0.4]);
    add(g, BX, 0xb8d93c, [4.9, 5.4, -2.68], null, [1.72, 0.1, 0.42]);
    const bl = grp(g, 7.8, 4.98, -2.65);
    add(bl, cyl(0.2, 0.32, 0.5), 0xb9dc3e, [0, 0.25, 0]);
    add(
      bl,
      cyl(0.28, 0.2, 0.72),
      new T.MeshToonMaterial({ color: 0xe6f7ee, gradientMap: ramp, transparent: true, opacity: 0.55 }),
      [0, 0.86, 0]
    );
    add(bl, cyl(0.29, 0.29, 0.1), 0xb9dc3e, [0, 1.26, 0]);
    for (const [x, c, h] of [
      [4.1, 0xffffff, 0.4],
      [4.45, 0x5aa8e0, 0.4],
      [4.85, 0x4a1d16, 0.6],
      [5.15, 0x6a2a1c, 0.7],
      [5.5, 0x2e4a2a, 0.6]
    ])
      add(g, cyl(0.11, 0.11, h), c, [x, 3.41 + h / 2, -2.65]);
    for (const [x, c] of [
      [9.4, 0x9fd6ea],
      [9.85, 0x9fd6ea],
      [10.4, 0xf3f3f3],
      [10.8, 0xd5271f],
      [5.2, 0xd5271f]
    ]) {
      add(g, cyl(0.14, 0.16, 0.6), c, [x, 1.9, -2.4]);
      add(g, cyl(0.07, 0.07, 0.14), 0x2673c9, [x, 2.26, -2.4]);
    }
    add(g, SP, 0xc6e02e, [6.1, 1.72, -2.3], null, [0.5, 0.16, 0.3]);
    for (let i = 0; i < 16; i++) {
      const x = -7.2 + i * 0.68,
        y = 5.1 - Math.abs(Math.sin((x + 7) * 0.62)) * 0.35;
      add(
        g,
        new T.ConeGeometry(0.2, 0.4, 3),
        i % 2 ? 0xff9a2e : 0x4a2560,
        [x, y, -2.5],
        [PI, 0, 0],
        [1, 1, 0.15]
      );
    }
    pumpkin(g, -6.6, -1.9, 1.1);
    pumpkin(g, -5.7, -2.2, 0.7);
    pumpkin(g, 2.6, -2.1, 0.9);
    g.userData = { bg: 0x3a1a2c, h: [0xffeef0, 0x7a5060, 1.35], s: [0xfff4ea, 1.9] };
  }
  function roof(g) {
    floorOf(g, '#6d6080', '#61556f', 0);
    const sky = tex(8, 256, c => {
      const q = c.createLinearGradient(0, 0, 0, 256);
      q.addColorStop(0, '#120b2e');
      q.addColorStop(0.55, '#4a2478');
      q.addColorStop(1, '#e0673f');
      c.fillStyle = q;
      c.fillRect(0, 0, 8, 256);
    });
    const B = m => Object.assign(new T.MeshBasicMaterial(m), { fog: false });
    add(g, new T.PlaneGeometry(90, 34), B({ map: sky }), [0, 9, -30], null, null, false);
    add(g, new T.CircleGeometry(2.7, 40), B({ color: 0xffe9ae }), [7, 13, -29], null, null, false);
    for (const [x, y, r] of [
      [6, 13.7, 0.5],
      [7.8, 12.2, 0.7],
      [8, 14.3, 0.3]
    ])
      add(g, new T.CircleGeometry(r, 24), B({ color: 0xefd08a }), [x, y, -28.9], null, null, false);
    const st = new T.InstancedMesh(new T.CircleGeometry(0.05, 6), B({ color: 0xffffff }), 130),
      d = new T.Object3D();
    for (let i = 0; i < 130; i++) {
      d.position.set(((i * 7.31) % 60) - 30, 7 + ((i * 3.77) % 14), -29.5);
      d.scale.setScalar(0.6 + (i % 3) * 0.5);
      d.updateMatrix();
      st.setMatrixAt(i, d.matrix);
    }
    g.add(st);
    for (let k = 0; k < 2; k++) {
      const w = tex(128, 256, c => {
          c.fillStyle = k ? '#1d1236' : '#33205a';
          c.fillRect(0, 0, 128, 256);
          for (let y = 0; y < 12; y++)
            for (let x = 0; x < 5; x++)
              if ((x * 7 + y * 11 + k) % 5 < 2) {
                c.fillStyle = (x + y) % 3 ? '#ffc65c' : '#ff9a5c';
                c.fillRect(10 + x * 23, 10 + y * 21, 12, 12);
              }
        }),
        m = B({ map: w });
      for (let i = 0; i < 15; i++) {
        const h = 6 + ((i * 37 + k * 13) % 7) - k * 2;
        add(g, BX, m, [i * 3.2 - 23 + k * 1.3, h / 2 - 3, -20 + k * 6], null, [2.4, h, 2], false);
      }
    }
    add(g, BX, 0x5c4b6c, [0, 0.55, -3.2], null, [32, 1.1, 0.35]);
    add(g, BX, 0x8571a0, [0, 1.15, -3.2], null, [32, 0.14, 0.55]);
    const t = grp(g, -6.4, 0, -2.2);
    add(t, cyl(0.75, 0.75, 1.4, 28), 0x9fb0c4, [0, 1.9, 0]);
    add(t, new T.ConeGeometry(0.85, 0.5, 28), 0x71839a, [0, 2.85, 0]);
    for (const [x, z] of [
      [-0.5, -0.3],
      [0.5, -0.3],
      [-0.5, 0.3],
      [0.5, 0.3]
    ])
      add(t, cyl(0.05, 0.05, 1.2), 0x3d3448, [x, 0.6, z]);
    for (const x of [-10, -3.4, 3.4, 10]) add(g, cyl(0.05, 0.06, 4.4), 0x3d3448, [x, 2.2, -2.8]);
    for (let s = 0; s < 3; s++)
      for (let i = 0; i < 11; i++) {
        const u = i / 10,
          x = -10 + s * 6.7 + u * 6.7;
        add(
          g,
          SP,
          glow([0xffd35c, 0xff7b3a, 0xb57bff][i % 3]),
          [x, 4.35 - 3.4 * u * (1 - u), -2.8],
          null,
          [0.09, 0.11, 0.09],
          false
        );
      }
    add(g, BX, 0x6f6282, [7, 0.55, -2.4], null, [1.6, 1.1, 0.8]);
    add(g, tor(0.36, 0.05), 0x3d3448, [7, 0.6, -1.97]);
    pumpkin(g, -4.2, -2.1, 1.1);
    pumpkin(g, 5.2, -2.1, 1);
    pumpkin(g, 4.4, -1.9, 0.7);
    const pl = new T.PointLight(0xffa04a, 26, 11, 1.7);
    pl.position.set(0, 3.4, -1.4);
    g.add(pl);
    g.userData = { bg: 0x2a1748, h: [0xc9b6ff, 0x5a3a60, 1.7], s: [0xffe6c0, 2] };
  }
  function graveyard(g) {
    // Nghĩa địa: trăng xanh khổng lồ, bia mộ, cây khô, nhà mồ, sương là là
    floorOf(g, '#46544f', '#3c4945', 0);
    const B = m => Object.assign(new T.MeshBasicMaterial(m), { fog: false }),
      sky = tex(8, 256, c => {
        const q = c.createLinearGradient(0, 0, 0, 256);
        q.addColorStop(0, '#04101c');
        q.addColorStop(0.5, '#0f3f4a');
        q.addColorStop(1, '#4fa37c');
        c.fillStyle = q;
        c.fillRect(0, 0, 8, 256);
      });
    add(g, new T.PlaneGeometry(90, 34), B({ map: sky }), [0, 9, -30], null, null, false);
    add(g, new T.CircleGeometry(5.6, 48), B({ color: 0x2f7f74 }), [-4, 9.5, -29.2], null, null, false);
    add(g, new T.CircleGeometry(4.7, 48), B({ color: 0xd9ffe2 }), [-4, 9.5, -29], null, null, false);
    for (const [x, y, r] of [
      [-5.6, 10.6, 0.9],
      [-2.6, 8.4, 1.1],
      [-3.4, 11.8, 0.5]
    ])
      add(g, new T.CircleGeometry(r, 24), B({ color: 0xb2e8c4 }), [x, y, -28.9], null, null, false);
    // đàn dơi trước trăng
    const doi = new T.Shape();
    doi.moveTo(0, 0.1);
    doi.quadraticCurveTo(0.4, 0.6, 1, 0.35);
    doi.quadraticCurveTo(0.8, 0.1, 0.55, 0.02);
    doi.quadraticCurveTo(0.3, 0.05, 0, -0.25);
    doi.quadraticCurveTo(-0.3, 0.05, -0.55, 0.02);
    doi.quadraticCurveTo(-0.8, 0.1, -1, 0.35);
    doi.quadraticCurveTo(-0.4, 0.6, 0, 0.1);
    const dg = new T.ExtrudeGeometry(doi, { depth: 0.01, bevelEnabled: false }),
      den = B({ color: 0x07131a });
    for (const [x, y, k, r] of [
      [-6.5, 8.6, 0.8, 0.2],
      [-3.5, 10.2, 1.1, -0.15],
      [-1, 11.4, 0.7, 0.25],
      [3.5, 10.5, 0.9, -0.2],
      [6, 8.8, 0.6, 0.1]
    ])
      add(g, dg, den, [x, y, -28], [0, 0, r], [k, k, 1], false);
    // đồi và nhà thờ xa
    for (const [x, r, c] of [
      [-13, 9, 0x0f2c33],
      [2, 11, 0x0c252c],
      [16, 9, 0x0f2c33]
    ])
      add(g, new T.CircleGeometry(r, 40), B({ color: c }), [x, -6.5, -24], null, null, false);
    const nt = B({ color: 0x081a21 }),
      cua = B({ color: 0xffc65c });
    add(g, BX, nt, [8, 5, -23], null, [3, 5, 0.5], false);
    add(g, new T.ConeGeometry(2.3, 2.2, 4), nt, [8, 8.5, -23], [0, PI / 4, 0], null, false);
    add(g, BX, nt, [10.2, 6.5, -23], null, [1.4, 8, 0.5], false);
    add(g, new T.ConeGeometry(1.1, 3, 4), nt, [10.2, 12, -23], [0, PI / 4, 0], null, false);
    for (const [x, y] of [
      [7.3, 5.4],
      [8.7, 5.4],
      [10.2, 8.4]
    ])
      add(g, BX, cua, [x, y, -22.6], null, [0.45, 1, 0.1], false);
    // hàng rào sắt
    for (let i = 0; i < 44; i++) {
      const x = -12.5 + i * 0.58;
      add(g, cyl(0.03, 0.03, 1.7, 6), 0x18252b, [x, 0.85, -3.6], null, null, false);
      add(g, new T.ConeGeometry(0.07, 0.2, 4), 0x18252b, [x, 1.78, -3.6], null, null, false);
    }
    for (const y of [0.4, 1.4]) add(g, BX, 0x18252b, [0, y, -3.6], null, [26, 0.06, 0.06], false);
    // bia mộ
    const bia = (x, z, k, r, kieu) => {
      const q = grp(g, x, 0, z),
        c = 0x7f9490;
      q.rotation.z = r;
      q.scale.setScalar(k);
      add(q, BX, 0x5d706d, [0, 0.08, 0], null, [1.05, 0.16, 0.5]);
      if (kieu) {
        add(q, BX, c, [0, 0.8, 0], null, [0.2, 1.4, 0.18]);
        add(q, BX, c, [0, 1.05, 0], null, [0.8, 0.2, 0.18]);
      } else {
        add(q, BX, c, [0, 0.55, 0], null, [0.76, 0.85, 0.2]);
        add(q, cyl(0.38, 0.38, 0.2, 24), c, [0, 0.97, 0], [PI / 2, 0, 0]);
        add(q, BX, 0x4b5f5b, [0, 0.95, 0.11], null, [0.07, 0.34, 0.03], false);
        add(q, BX, 0x4b5f5b, [0, 1, 0.11], null, [0.24, 0.07, 0.03], false);
        for (const y of [0.62, 0.48]) add(q, BX, 0x4b5f5b, [0, y, 0.11], null, [0.46, 0.04, 0.03], false);
      }
    };
    bia(-8.6, -2.3, 1.1, 0.06, 0);
    bia(-5.4, -2.6, 0.95, -0.1, 1);
    bia(-3.2, -2.2, 1.15, 0.08, 0);
    bia(-0.6, -2.7, 0.9, -0.05, 0);
    bia(1.6, -2.3, 1.05, 0.12, 1);
    bia(9.3, -2.2, 1.1, -0.09, 0);
    // nhà mồ
    const m = grp(g, 5.6, 0, -3);
    add(m, BX, 0x6b807c, [0, 1.35, 0], null, [2.7, 2.7, 1.2]);
    add(m, BX, 0x52655f, [0, 0.1, 0.2], null, [3.2, 0.2, 1.6]);
    add(m, new T.CylinderGeometry(1.75, 1.75, 1.4, 3), 0x455853, [0, 3.2, 0], [PI / 2, 0, PI], [1, 1, 0.6]);
    add(m, BX, 0x0a1518, [0, 1.05, 0.61], null, [1.1, 1.8, 0.05], false);
    add(m, SP, glow(0x9dffb0), [-0.2, 1.4, 0.66], null, [0.07, 0.05, 0.03], false);
    add(m, SP, glow(0x9dffb0), [0.2, 1.4, 0.66], null, [0.07, 0.05, 0.03], false);
    for (const x of [-1.1, 1.1]) add(m, cyl(0.14, 0.16, 2.5), 0x9aaeaa, [x, 1.35, 0.68]);
    // cây khô
    const cay = (x, z, k, d) => {
      const q = grp(g, x, 0, z);
      q.scale.set(k * d, k, k);
      for (const [px, py, r, l, a, b] of [
        [0, 1.2, 0.05, 2.4, 0.16, 0.26],
        [0.35, 2.9, -0.5, 1.5, 0.08, 0.15],
        [-0.45, 2.8, 0.7, 1.4, 0.06, 0.13],
        [1.05, 3.75, -0.95, 1.1, 0.03, 0.08],
        [0.6, 4, 0.1, 1.1, 0.03, 0.08],
        [-1.2, 3.45, 1.15, 1, 0.03, 0.06],
        [-0.8, 3.8, 0.25, 1.1, 0.03, 0.06]
      ])
        add(q, cyl(a, b, l, 8), 0x2a2430, [px, py, 0], [0, 0, r]);
    };
    cay(-7, -3, 1.15, 1);
    cay(2.9, -3.2, 0.9, -1);
    // sương
    [
      [0, 0.35, -2.9, 0.2],
      [2, 0.25, -1.7, 0.13]
    ].forEach(([x, y, z, o]) => {
      const t = tex(256, 64, c => {
        for (let i = 0; i < 9; i++) {
          const q = c.createRadialGradient(i * 32, 36, 2, i * 32, 36, 30);
          q.addColorStop(0, 'rgba(200,255,225,.8)');
          q.addColorStop(1, 'rgba(200,255,225,0)');
          c.fillStyle = q;
          c.fillRect(0, 0, 256, 64);
        }
      });
      add(
        g,
        new T.PlaneGeometry(30, 1.6),
        new T.MeshBasicMaterial({ map: t, transparent: true, opacity: o * 2, depthWrite: false }),
        [x, y, z],
        null,
        null,
        false
      );
    });
    pumpkin(g, -4.3, -1.8, 0.9);
    pumpkin(g, 3.6, -1.9, 1.1);
    pumpkin(g, 7.9, -1.9, 0.75);
    const pl = new T.PointLight(0xc8ffdc, 13, 11, 1.7);
    pl.position.set(2, 2.6, -1.3);
    g.add(pl);
    g.userData = { bg: 0x0c2a33, h: [0xe2fff2, 0x46565c, 1.55], s: [0xfaffee, 1.9] };
  }
  function lava(g) {
    // Hang rồng lửa: sàn đá nứt dung nham, thác lửa, cột đỏ vòng vàng, bóng rồng trong hang
    const fl = tex(
      512,
      512,
      c => {
        c.fillStyle = '#3a2830';
        c.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 60; i++) {
          c.fillStyle = i % 2 ? '#443039' : '#32222a';
          c.beginPath();
          c.ellipse((i * 197) % 512, (i * 131) % 512, 30 + (i % 4) * 9, 18, i, 0, PI * 2);
          c.fill();
        }
        c.lineCap = c.lineJoin = 'round';
        for (const [w, col] of [
          [11, '#7a1a12'],
          [5, '#ff6a1c'],
          [2, '#ffe06a']
        ]) {
          c.strokeStyle = col;
          c.lineWidth = w;
          c.beginPath();
          for (const p of [
            [0, 120, 90, 150, 150, 90, 260, 140, 330, 70, 430, 130, 512, 120],
            [0, 380, 110, 340, 200, 410, 300, 350, 400, 400, 512, 380],
            [150, 90, 180, 220, 120, 340],
            [330, 70, 350, 210, 300, 350],
            [430, 130, 470, 260, 400, 400]
          ])
            for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]);
          c.stroke();
        }
      },
      5,
      2
    );
    const san = new T.Mesh(new T.PlaneGeometry(32, 11), new T.MeshLambertMaterial({ map: fl }));
    san.rotation.x = -PI / 2;
    san.position.set(0, 0, 2.2);
    san.receiveShadow = true;
    g.add(san);
    const B = m => Object.assign(new T.MeshBasicMaterial(m), { fog: false }),
      nen = tex(8, 256, c => {
        const q = c.createLinearGradient(0, 0, 0, 256);
        q.addColorStop(0, '#12060c');
        q.addColorStop(0.45, '#4a1020');
        q.addColorStop(0.72, '#c8381a');
        q.addColorStop(1, '#ffb03a');
        c.fillStyle = q;
        c.fillRect(0, 0, 8, 256);
      });
    add(g, new T.PlaneGeometry(80, 26), B({ map: nen }), [0, 6, -26], null, null, false);
    // vách đá xa và thạch nhũ
    for (let i = 0; i < 17; i++) {
      const x = -20 + i * 2.5,
        a = 2.5 + ((i * 37) % 5) * 0.8;
      add(g, new T.ConeGeometry(1.7, a * 2, 6), B({ color: 0x2a0d18 }), [x, a - 2.5, -19], null, null, false);
      add(g, new T.ConeGeometry(1.2, a * 1.5, 6), B({ color: 0x1c0912 }), [x + 1, 11.5 - a * 0.4, -16], [PI, 0, 0], null, false);
    }
    // rồng ẩn trong hang: bóng đầu, sừng và đôi mắt vàng
    const r = grp(g, 0.4, 5, -15),
      bong = B({ color: 0x18060e });
    add(r, SP, bong, [0, 0, 0], null, [2.5, 1.7, 0.5], false);
    add(r, SP, bong, [0, -1.2, 0.1], null, [1.5, 1.2, 0.5], false);
    for (const k of [-1, 1]) {
      add(r, new T.ConeGeometry(0.5, 3, 8), bong, [k * 2.1, 2, 0], [0, 0, -k * 0.6], null, false);
      add(r, new T.ConeGeometry(0.4, 1.8, 8), bong, [k * 2.7, 0.3, 0], [0, 0, -k * 1.4], null, false);
      add(r, SP, B({ color: 0xffc02e }), [k * 1, 0.15, 0.6], [0, 0, k * 0.35], [0.62, 0.24, 0.05], false);
      add(r, SP, B({ color: 0x18060e }), [k * 1, 0.15, 0.7], null, [0.08, 0.23, 0.05], false);
      add(r, SP, B({ color: 0xff6a1c }), [k * 0.4, -1.5, 0.65], null, [0.16, 0.1, 0.05], false);
    }
    // thác dung nham
    const thac = tex(64, 256, c => {
      const q = c.createLinearGradient(0, 0, 64, 0);
      q.addColorStop(0, '#d8330f');
      q.addColorStop(0.5, '#ffd84a');
      q.addColorStop(1, '#d8330f');
      c.fillStyle = q;
      c.fillRect(0, 0, 64, 256);
      c.fillStyle = 'rgba(255,250,200,.7)';
      for (let i = 0; i < 12; i++) c.fillRect((i * 23) % 60, (i * 67) % 230, 4, 34);
    });
    for (const [x, w] of [
      [-10, 1.8],
      [-5.6, 0.9],
      [6.6, 1.1],
      [11, 1.9]
    ])
      add(g, new T.PlaneGeometry(w, 13), B({ map: thac }), [x, 4.5, -12], null, null, false);
    // sông dung nham và bờ đá
    add(g, BX, glow(0xff7a1e), [0, 0.12, -5.5], null, [40, 0.05, 3.6], false);
    for (let i = 0; i < 12; i++)
      add(g, SP, glow(0xffd84a), [-12 + i * 2.2, 0.15, -4.7 - (i % 3) * 0.7], null, [0.7, 0.03, 0.14], false);
    for (let i = 0; i < 20; i++)
      add(
        g,
        new T.SphereGeometry(0.42 + (i % 4) * 0.12, 6, 4),
        i % 2 ? 0x4a323c : 0x3b2730,
        [-11.5 + i * 1.22, 0.2, -3.3 - (i % 3) * 0.15],
        [i, i * 2, 0]
      );
    // cột đỏ vòng vàng, chậu lửa
    for (const x of [-7.6, -2.9, 2.9, 7.6]) {
      const q = grp(g, x, 0, -2.7);
      add(q, BX, 0x55404a, [0, 0.25, 0], null, [1.1, 0.5, 1.1]);
      add(q, cyl(0.36, 0.4, 7, 20), 0xa81c22, [0, 4, 0]);
      for (const y of [0.75, 2.6, 4.5]) add(q, tor(0.42, 0.07), 0xffc02e, [0, y, 0], [PI / 2, 0, 0]);
    }
    for (const x of [-5.2, 0, 5.2]) {
      const q = grp(g, x, 0, -2.3);
      add(q, cyl(0.1, 0.24, 0.8), 0x7a5a20, [0, 0.4, 0]);
      add(q, cyl(0.46, 0.22, 0.3), 0xffc02e, [0, 0.9, 0]);
      for (const [k, y, c, dx] of [
        [0.3, 1.35, 0xff5a1c, 0],
        [0.2, 1.3, 0xffa02e, 0.14],
        [0.14, 1.25, 0xffe06a, -0.05]
      ])
        add(q, new T.ConeGeometry(k, k * 3, 9), glow(c), [dx, y, k === 0.3 ? 0 : 0.2], null, null, false);
    }
    // tàn lửa lơ lửng
    for (let i = 0; i < 46; i++)
      add(
        g,
        BX,
        glow(i % 2 ? 0xffa02e : 0xff5a1c),
        [((i * 7.31) % 24) - 12, 0.8 + ((i * 3.77) % 6), -2.4 - ((i * 1.7) % 6)],
        [i, i, 0],
        [0.05, 0.05, 0.05],
        false
      );
    const pl = new T.PointLight(0xff6a1c, 34, 12, 1.6);
    pl.position.set(0, 2.4, -1.5);
    g.add(pl);
    g.userData = { bg: 0x1c0912, h: [0xffd9c0, 0x7a2f28, 1.55], s: [0xffe2c0, 2] };
  }
  function studio(g) {
    // phòng trưng bày cho màn Thông tin võ sĩ: tròn đều, xoay hướng nào cũng kín
    const sky = tex(8, 256, c => {
      const q = c.createLinearGradient(0, 0, 0, 256);
      q.addColorStop(0, '#150b2c');
      q.addColorStop(0.42, '#43206b');
      q.addColorStop(0.52, '#8a3f7e');
      q.addColorStop(0.56, '#2a1540');
      q.addColorStop(1, '#1a0d2c');
      c.fillStyle = q;
      c.fillRect(0, 0, 8, 256);
    });
    add(
      g,
      new T.SphereGeometry(34, 32, 20),
      new T.MeshBasicMaterial({ map: sky, side: T.BackSide }),
      [0, 0, 0],
      null,
      null,
      false
    ).castShadow = false;
    const fl = tex(1024, 1024, c => {
      c.translate(512, 512);
      for (const [r, f] of [
        [512, '#4a3266'],
        [498, '#ffb347'],
        [488, '#5b3f7c'],
        [330, '#ffb347'],
        [324, '#6b4b8f'],
        [150, '#ffb347'],
        [145, '#7d59a6']
      ]) {
        c.fillStyle = f;
        c.beginPath();
        c.arc(0, 0, r, 0, PI * 2);
        c.fill();
      }
      c.strokeStyle = 'rgba(27,16,32,.3)';
      c.lineWidth = 4;
      for (let i = 0; i < 24; i++) {
        c.rotate(PI / 12);
        c.beginPath();
        c.moveTo(150, 0);
        c.lineTo(486, 0);
        c.stroke();
      }
    });
    const top = new T.Mesh(new T.CircleGeometry(6, 64), new T.MeshLambertMaterial({ map: fl }));
    top.rotation.x = -PI / 2;
    top.receiveShadow = true;
    g.add(top);
    add(g, cyl(6, 6.3, 0.5, 64), 0x3a2452, [0, -0.26, 0]);
    add(g, cyl(30, 30, 0.1, 48), 0x1d1030, [0, -0.6, 0], null, null, false);
    for (let i = 0; i < 10; i++) {
      const a = (i * PI) / 5 + 0.3,
        q = grp(g, Math.cos(a) * 7.6, -0.55, Math.sin(a) * 7.6);
      q.rotation.y = -a - PI / 2;
      pumpkin(q, 0, 0, i % 2 ? 1.25 : 0.85);
    }
    g.userData = { bg: 0x1a0d2c, h: [0xf2e6ff, 0x6a4a70, 1.6], s: [0xfff0dc, 2.1] };
  }
  let cur = -1;
  const DUNG = { 0: kitchen, 1: roof, 2: graveyard, 3: lava, phong: studio };
  function setStage(i) {
    if (i === cur) return;
    if (!sets[i]) {
      sets[i] = grp(scene);
      DUNG[i](sets[i]);
      bakeNode(sets[i], 1);
    }
    for (const n in sets) sets[n].visible = n === String(i);
    cur = i;
    const u = sets[i].userData;
    scene.background = new T.Color(u.bg);
    hemi.color.set(u.h[0]);
    hemi.groundColor.set(u.h[1]);
    hemi.intensity = u.h[2];
    sun.color.set(u.s[0]);
    sun.intensity = u.s[1];
  }

  Object.assign(G.Ve3, { scene, cam, sun, setStage, coSan: i => !!sets[i] });
})(window);
