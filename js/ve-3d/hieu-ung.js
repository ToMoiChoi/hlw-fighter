// Vẽ 3D: hạt, tia sao, vòng sóng
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { tt, T, PI, tex, scene } = G.Ve3;

  // ---------- hiệu ứng ----------
  const PN = 220,
    dust = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshBasicMaterial(), PN),
    dm = new T.Object3D(),
    col = new T.Color();
  dust.frustumCulled = false;
  scene.add(dust);
  for (let i = 0; i < PN; i++) dust.setColorAt(i, col.set(0xffffff));
  const burst = (x, y, n, cs, sp) => {
    for (let i = 0; i < n && tt.parts.length < PN; i++) {
      const a = Math.random() * PI * 2,
        b = Math.random() * 2 - 1,
        v = (sp * (0.4 + Math.random())) / 100,
        r = Math.sqrt(1 - b * b);
      tt.parts.push({
        x, y, z: 0.3,
        vx: Math.cos(a) * r * v,
        vy: Math.sin(a) * r * v,
        vz: b * v,
        l: 14 + Math.random() * 14,
        r: 0.035 + Math.random() * 0.055,
        c: cs[i % cs.length],
        g: 0.004
      });
    }
  };
  const starT = tex(256, 256, c => {
    c.translate(128, 128);
    for (const [r, f] of [
      [124, '#ffffff'],
      [70, '#ffffff']
    ]) {
      c.fillStyle = f;
      c.globalAlpha = r > 100 ? 0.75 : 1;
      c.beginPath();
      for (let i = 0; i < 20; i++) {
        const a = (i * PI) / 10,
          R = r * (i % 2 ? 0.38 : i % 4 ? 0.75 : 1);
        c.lineTo(Math.cos(a) * R, Math.sin(a) * R);
      }
      c.fill();
    }
  });
  const stars = Array.from({ length: 8 }, () => {
      const m = new T.Sprite(
        new T.SpriteMaterial({
          map: starT, transparent: true, depthTest: false,
          blending: T.AdditiveBlending
        })
      );
      m.visible = false;
      m.l = 0;
      scene.add(m);
      return m;
    }),
    rings = Array.from({ length: 5 }, () => {
      const m = new T.Mesh(
        new T.RingGeometry(0.8, 1, 40),
        new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthTest: false })
      );
      m.visible = false;
      m.l = 0;
      scene.add(m);
      return m;
    });
  let si = 0,
    ri = 0;
  const star = (x, y, r, c, l) => {
      const m = stars[si++ % 8];
      m.position.set(x, y, 0.6);
      m.material.color.set(c);
      m.material.rotation = Math.random() * 6;
      m.r = r;
      m.l = m.m = l;
    },
    ring = (x, y, c, flat) => {
      const m = rings[ri++ % 5];
      m.position.set(x, y, flat ? 0 : 0.5);
      m.rotation.x = flat ? -PI / 2 : 0;
      m.material.color.set(c);
      m.l = 16;
    };
  function drawDust() {
    tt.parts = tt.parts.filter(q => (q.l -= 1) > 0);
    tt.parts.forEach((q, i) => {
      q.x += q.vx;
      q.y += q.vy;
      q.z += q.vz;
      q.vy -= q.g;
      dm.position.set(q.x, Math.max(0.03, q.y), q.z);
      dm.scale.setScalar(q.r * Math.min(1, q.l / 10));
      dm.updateMatrix();
      dust.setMatrixAt(i, dm.matrix);
      dust.setColorAt(i, col.set(q.c));
    });
    dust.count = tt.parts.length;
    dust.instanceMatrix.needsUpdate = true;
    dust.instanceColor.needsUpdate = true;
    for (const m of stars) {
      m.visible = m.l-- > 0;
      if (m.visible) {
        m.scale.setScalar(m.r * (1.25 - (m.l / m.m) * 0.5));
        m.material.opacity = Math.min(1, m.l / 5);
      }
    }
    for (const m of rings) {
      m.visible = m.l-- > 0;
      if (m.visible) {
        m.scale.setScalar(0.3 + (16 - m.l) * 0.1);
        m.material.opacity = m.l / 18;
      }
    }
  }

  Object.assign(G.Ve3, { dm, burst, star, ring, drawDust });
})(window);
