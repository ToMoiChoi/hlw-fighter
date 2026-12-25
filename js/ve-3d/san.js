// Vẽ 3D: ánh sáng, Căn bếp, Sân thượng, phòng trưng bày
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, ramp, glow, SP, BX, cyl, tor, add, grp, tex, bakeNode } = G.Ve3;

  // ---------- sân đấu ----------
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(30, 16 / 9, 0.1, 80),
    hemi = new T.HemisphereLight(0xffffff, 0x60405a, 1.5),
    sun = new T.DirectionalLight(0xffffff, 2.2);
  scene.add(hemi, sun, sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 6, bottom: -3, near: 1, far: 30 });
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 0.03;
  const sets = [];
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
  function setStage(i) {
    if (i === cur) return;
    if (!sets[i]) {
      sets[i] = grp(scene);
      [kitchen, roof, studio][i](sets[i]);
      bakeNode(sets[i], 1);
    }
    sets.forEach((s, n) => {
      if (s) s.visible = n === i;
    });
    cur = i;
    const u = sets[i].userData;
    scene.background = new T.Color(u.bg);
    hemi.color.set(u.h[0]);
    hemi.groundColor.set(u.h[1]);
    hemi.intensity = u.h[2];
    sun.color.set(u.s[0]);
    sun.intensity = u.s[1];
  }

  Object.assign(G.Ve3, { scene, cam, sun, setStage });
})(window);
