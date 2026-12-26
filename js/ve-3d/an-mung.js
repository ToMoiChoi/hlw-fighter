// Vẽ 3D: đồ vật bay quanh người thắng
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { CANH, mungCua, winAt, wx, SP, add, grp, scene, mkShot, burst, star, ring, MK } = G.Ve3;

  // ---------- ăn mừng chiến thắng: đồ vật riêng của từng võ sĩ bay quanh người thắng ----------
  const cheers = {};
  function mkProp(k) {
    if (k === 'ghost') {
      const g = MK.shade(),
        r = grp(scene);
      g.scale.setScalar(0.5);
      g.position.y = -0.5;
      r.add(g);
      return r;
    }
    if (k === 'vitcon') {
      const g = MK.vitcon();
      scene.add(g);
      return g;
    }
    if (k === 'paw') {
      const g = MK.paw();
      g.children[0].material.color.set(0xff9a3c);
      scene.add(g);
      return g;
    }
    if (k === 'bow') {
      const g = grp(scene);
      for (const q of [-1, 1]) add(g, SP, 0xb8242f, [q * 0.17, 0, 0], [0, 0, q * 0.4], [0.17, 0.12, 0.08]);
      add(g, SP, 0xffd05c, [0, 0, 0.03], null, [0.08, 0.08, 0.08]);
      return g;
    }
    return mkShot(k);
  }
  // cảnh riêng của skin huyền thoại (CANH): dựng sẵn mỗi loại một nhóm, dùng lại
  const canh = {};
  const mon = (k, j) => {
    const L = canh[k] || (canh[k] = []);
    return L[j] || (L[j] = mkProp(k));
  };
  // gọi lúc làm nóng để lần thắng đầu không khựng
  function mungSan(s) {
    for (const i of [0, 1]) {
      const fx = mungCua(s, i).fx;
      if (fx) {
        const dem = {};
        for (const [k] of CANH[fx](60)) mon(k, (dem[k] = (dem[k] || 0) + 1) - 1).visible = false;
      }
    }
  }
  function veCanh(fx, X, t) {
    const dem = {};
    for (const [k, x, y, z, co, goc] of CANH[fx](t)) {
      const g = mon(k, (dem[k] = (dem[k] || 0) + 1) - 1);
      g.visible = co > 0.01;
      g.position.set(X + x, y, z);
      g.scale.setScalar(Math.max(0.01, co));
      g.rotation.set(0, k === 'rong' ? goc : 0, k === 'rong' ? 0 : goc);
      if (k === 'rong') g.than.forEach((m, j) => m.position.set(-0.3 - j * 0.23, Math.sin(j * 0.6 - t * 0.35) * Math.min(0.28, 0.05 * j), 0));
    }
  }
  function drawWin(s) {
    for (const k in canh) canh[k].forEach(g => (g.visible = false));
    for (const k in cheers)
      cheers[k].forEach(g => {
        g.visible = false;
      });
    for (const [i, p] of s.p.entries())
      if (p.st === 'win') {
        const w = mungCua(s, i),
          X = wx(p.x);
        if (w.fx) veCanh(w.fx, X, p.sf);
        const
          L = cheers[w.k] || (cheers[w.k] = Array.from({ length: 9 }, () => mkProp(w.k)));
        L.forEach((g, j) => {
          const [x, y, z, k] = winAt(w.go, j, 9, p.sf),
            t = p.sf + j * 9;
          g.visible = k > 0.01;
          g.position.set(X + x, y, z);
          g.scale.setScalar(Math.max(0.01, k * 0.75));
          if (w.k === 'chat') g.rotation.set(0, 0, Math.sin(t * 0.1) * 0.15);
          else if (w.k === 'vitcon') g.rotation.set(0, -t * 0.045, Math.sin(t * 0.2) * 0.25);
          else if (w.k === 'ghost' || w.k === 'vee')
            g.rotation.set(0, Math.sin(t * 0.06) * 0.4, Math.sin(t * 0.08) * 0.2);
          else if (w.k === 'paw') g.rotation.set(0, 0, Math.sin(t * 0.1) * 0.5);
          else g.rotation.set(0, t * 0.05, (j % 2 ? 1 : -1) * t * 0.045);
        });
        if (p.sf % 7 === 1) burst(X + (Math.random() - 0.5) * 4, 2.3 + Math.random() * 1.1, 10, w.cs, 5);
        if (p.sf === 2) {
          ring(X, 0.05, w.cs[0], 1);
          star(X, 1.4, 2.6, w.cs[0], 16);
          for (const d of [-1, 1]) burst(X + d * 1.6, 0.3, 26, w.cs, 13);
        }
      }
  }

  Object.assign(G.Ve3, { drawWin, mungSan });
})(window);
