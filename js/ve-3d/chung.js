// Vẽ 3D: khởi động WebGL, vật liệu, khối cơ bản, gộp khối. 100px của lõi = 1 đơn vị 3D.
// Nếu máy không có WebGL thì G.Ve3 không tồn tại: các file ve-3d khác tự bỏ qua và game giữ bộ vẽ 2D
(function (G) {
  const T = G.THREE,
    R2 = G.Render,
    { Sim } = G,
    { CH, WORLD } = Sim,
    { LOOK, lookOf, skin, WIN, winAt, winHop, poseOf, CANH, chieuCua, mauCua, mungCua, doBua, loaiDan, hoaTuyet } = R2,
    PI = Math.PI,
    INK = 0x1b1020,
    TAM = [0.02, 0.36, 0]; // tâm đầu so với cổ
  // Trạng thái hình ảnh dùng chung giữa các file ve-3d
  const tt = {
    now: 0, // số khung hình đã vẽ
    parts: [], // các hạt đang bay
    shake: 0 // độ rung màn hình
  };

  if (!T) return;
  let gl;
  try {
    gl = new T.WebGLRenderer({
      canvas: document.getElementById('gl'),
      antialias: true, powerPreference: 'high-performance'
    });
  } catch (e) {
    console.warn('Không có WebGL, dùng hình 2D');
    return;
  }
  const coarse = matchMedia('(pointer:coarse)').matches,
    wx = x => (x - WORLD / 2) / 100;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = T.PCFShadowMap;
  gl.shadowMap.autoUpdate = true;

  // Hiệu ứng, đạn chờ dùng đang ẩn chiếm phần lớn cảnh: khỏi tính lại vị trí mỗi khung hình. Hiện ra thì tính ngay
  const tinhViTri = T.Object3D.prototype.updateMatrixWorld;
  T.Object3D.prototype.updateMatrixWorld = function (ep) {
    if (this.visible) tinhViTri.call(this, ep);
    else this.matrixWorldNeedsUpdate = true;
  };
  G.kiemViTri = tinhViTri;

  // ---------- vật liệu & khối ----------
  // ba nấc sáng tối, mép giữa hai nấc mượt chứ không răng cưa
  const ramp = new T.DataTexture(
    new Uint8Array(128).map((_, i) => {
      const buoc = m => Math.min(1, Math.max(0, (i - m) / 3));
      return 120 + 70 * buoc(42) + 65 * buoc(84);
    }),
    128,
    1,
    T.RedFormat
  );
  ramp.minFilter = ramp.magFilter = T.LinearFilter;
  ramp.needsUpdate = true;
  const line = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
  line.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace(
      '#include <begin_vertex>',
      'vec3 transformed = position + normalize(normal) * 0.02;'
    );
  };
  // viền của khối đã gộp: ngả theo màu của khối thay vì đen tuyền
  const lineMau = line.clone();
  lineMau.color.set(0xffffff);
  lineMau.vertexColors = true;
  lineMau.onBeforeCompile = line.onBeforeCompile;
  const muc = new T.Color(INK),
    mauVien = m => (m.map ? muc.clone() : m.color.clone().multiplyScalar(0.1).lerp(muc, 0.5));
  const mats = {},
    mat = (c, o) => {
      const k = c + JSON.stringify(o || '');
      return mats[k] || (mats[k] = new T.MeshToonMaterial(Object.assign({ color: c, gradientMap: ramp }, o)));
    };
  const glow = (c, op = 1) => new T.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op });
  // khối cầu: càng to càng nhiều mặt; điện thoại dùng bản nhẹ
  const SP = new T.SphereGeometry(1, 20, 14),
    CAU = (
      coarse
        ? [[0.12, 10, 8], [9, 20, 14]]
        : [[0.05, 10, 8], [0.12, 16, 12], [0.2, 24, 16], [9, 40, 28]]
    ).map(([r, a, b]) => [r, new T.SphereGeometry(1, a, b)]),
    BX = new T.BoxGeometry(1, 1, 1),
    cyl = (a, b, h, n = coarse ? 20 : 32, open = false) => new T.CylinderGeometry(a, b, h, n, 1, open),
    cap = (r, l) => new T.CapsuleGeometry(r, l, coarse ? 4 : 8, r < 0.05 ? 8 : coarse ? 12 : 22),
    tor = (r, t, arc = PI * 2) => new T.TorusGeometry(r, t, coarse ? 8 : 12, coarse ? 24 : 40, arc);
  function add(p, geo, m, pos = [0, 0, 0], rot, sc, ol = true) {
    if (geo === SP && sc) geo = CAU.find(q => Math.max(...sc) < q[0] || q[0] === 9)[1];
    const g = sc ? geo.clone().scale(...sc) : geo,
      me = new T.Mesh(g, typeof m === 'object' ? m : mat(m));
    me.position.set(...pos);
    if (rot) me.rotation.set(...rot);
    me.castShadow = ol;
    me.receiveShadow = false;
    if (ol) {
      let og = g;
      if (geo.type === 'BoxGeometry') {
        og = g.clone();
        og.setAttribute('normal', og.attributes.position.clone());
      }
      const o = new T.Mesh(og, line);
      o.userData.ol = 1;
      me.add(o);
    }
    p.add(me);
    return me;
  }
  const grp = (p, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  };
  function tex(w, h, f, rx, ry) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    f(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    if (rx) {
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.repeat.set(rx, ry);
    }
    return t;
  }
  function slab(w, h, d, r) {
    const s = new T.Shape(),
      a = w / 2 - 0.05,
      b = h / 2 - 0.05;
    s.moveTo(-a + r, -b);
    s.lineTo(a - r, -b);
    s.quadraticCurveTo(a, -b, a, -b + r);
    s.lineTo(a, b - r);
    s.quadraticCurveTo(a, b, a - r, b);
    s.lineTo(-a + r, b);
    s.quadraticCurveTo(-a, b, -a, b - r);
    s.lineTo(-a, -b + r);
    s.quadraticCurveTo(-a, -b, -a + r, -b);
    const g = new T.ExtrudeGeometry(s, {
      depth: d - 0.1,
      bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 8
    });
    g.translate(0, 0, -(d - 0.1) / 2);
    g.rotateY(PI / 2);
    return g;
  }

  // hoạ tiết vải kẻ caro / sọc ngang, dùng lại theo thông số
  const cloth = {},
    fabric = (p, rx = 3, ry = 2) => {
      const k = p.join() + rx + ry;
      return (
        cloth[k] ||
        (cloth[k] = new T.MeshToonMaterial({
          gradientMap: ramp,
          map: tex(
            128,
            128,
            c => {
              const [kind, base, band, thin] = p;
              c.fillStyle = base;
              c.fillRect(0, 0, 128, 128);
              c.globalAlpha = 0.7;
              c.fillStyle = band;
              c.fillRect(0, 16, 128, 48);
              if (kind === 'plaid') c.fillRect(16, 0, 48, 128);
              c.globalAlpha = 0.9;
              c.fillStyle = thin;
              c.fillRect(0, 92, 128, 7);
              if (kind === 'plaid') c.fillRect(92, 0, 7, 128);
            },
            rx,
            ry
          )
        }))
      );
    };
  function giftBox(g, w, h, a, b) {
    add(g, BX, a, [0, 0, 0], null, [w, h, w]);
    for (const [x, z] of [
      [0.16, 1.03],
      [1.03, 0.16]
    ])
      add(g, BX, b, [0, 0, 0], null, [w * x, h * 1.01, w * z], false);
    add(g, BX, a, [0, h * 0.46, 0], null, [w * 1.1, h * 0.18, w * 1.1]);
    for (const [x, z] of [
      [0.17, 1.13],
      [1.13, 0.17]
    ])
      add(g, BX, b, [0, h * 0.465, 0], null, [w * x, h * 0.19, w * z], false);
    for (const k of [-1, 1])
      add(g, SP, b, [k * w * 0.17, h * 0.66, 0], [0, 0, k * 0.5], [w * 0.19, h * 0.11, w * 0.12]);
    add(g, SP, b, [0, h * 0.61, 0], null, [w * 0.08, w * 0.08, w * 0.08]);
  }
  function pillowOf(g, k, pos, rot) {
    const q = grp(g, ...(pos || [0, 0, 0]));
    if (rot) q.rotation.set(...rot);
    const s = grp(q);
    s.rotation.y = -PI / 2;
    add(s, slab(0.72 * k, 0.52 * k, 0.22 * k, 0.12 * k), 0xf6f3ff);
    for (const z of [-0.2, 0, 0.2])
      add(s, BX, 0x9db4e6, [0, 0, z * k], null, [0.235 * k, 0.44 * k, 0.035 * k], false);
    for (const y of [-1, 1])
      for (const z of [-1, 1])
        add(s, SP, 0xf6f3ff, [0, y * 0.22 * k, z * 0.32 * k], null, [0.05 * k, 0.07 * k, 0.07 * k]);
    return q;
  }

  // Gộp các khối cùng loại vật liệu thành một mesh (màu lưu ở đỉnh) để giảm số lần vẽ.
  function bake(root, list, inv) {
    const by = {};
    for (const m of list) {
      const q = m.material,
        ol = !!m.userData.ol,
        k = ol
          ? 'ol'
          : [q.type, q.side, q.map ? q.map.uuid : '', q.transparent, q.opacity, q.fog, m.castShadow].join();
      (by[k] || (by[k] = [])).push(m);
    }
    for (const k in by) {
      const L = by[k],
        pos = [],
        nor = [],
        uv = [],
        cl = [],
        bg = [],
        idx = [],
        v = new T.Vector3(),
        first = L[0],
        ol = k === 'ol';
      for (const m of L) {
        m.updateWorldMatrix(true, false);
        const M = inv.clone().multiply(m.matrixWorld),
          g = m.geometry,
          P = g.attributes.position,
          N = g.attributes.normal,
          U = g.attributes.uv,
          b = pos.length / 3,
          c = ol ? mauVien(m.parent.material) : m.material.color,
          bong = m.userData.bong || 0;
        for (let i = 0; i < P.count; i++) {
          v.fromBufferAttribute(P, i).applyMatrix4(M);
          pos.push(v.x, v.y, v.z);
          v.fromBufferAttribute(N, i).transformDirection(M);
          nor.push(v.x, v.y, v.z);
          uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
          cl.push(c.r, c.g, c.b);
          bg.push(bong);
        }
        if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(b + g.index.getX(i));
        else for (let i = 0; i < P.count; i++) idx.push(b + i);
      }
      const G2 = new T.BufferGeometry(),
        at = (n, a, s) => G2.setAttribute(n, new T.BufferAttribute(new Float32Array(a), s));
      at('position', pos, 3);
      at('normal', nor, 3);
      at('uv', uv, 2);
      at('color', cl, 3);
      if (!ol && bg.some(v => v)) at('bong', bg, 1);
      G2.setIndex(new T.BufferAttribute(new Uint32Array(idx), 1));
      let mt = lineMau;
      if (!ol) {
        mt = first.material.clone();
        mt.vertexColors = true;
        mt.color.set(0xffffff);
      }
      const me = new T.Mesh(G2, mt);
      me.castShadow = first.castShadow;
      me.receiveShadow = first.receiveShadow;
      if (ol) me.userData.ol = 1;
      root.add(me);
    }
    for (const m of list) if (m.parent) m.parent.remove(m);
  }
  const meshes = (n, deep) => {
    const r = [];
    for (const c of n.children) {
      if (c.isMesh && !c.isInstancedMesh) {
        r.push(c);
        for (const o of c.children) r.push(o);
      } else if (deep && c.isGroup) r.push(...meshes(c, 1));
    }
    return r;
  };
  function bakeNode(n, deep) {
    n.updateWorldMatrix(true, true);
    const inv = n.matrixWorld.clone().invert(),
      L = meshes(n, deep);
    if (L.length) bake(n, L, inv);
    if (!deep) n.children.filter(c => c.isGroup).forEach(c => bakeNode(c, 0));
  }

  G.Ve3 = {
    tt, T, R2, CH, LOOK, lookOf, skin, WIN, winAt, winHop, poseOf, CANH, chieuCua, mauCua, mungCua, doBua, loaiDan,
    hoaTuyet, PI, TAM, gl, coarse, wx, ramp, mat, glow, SP, BX, cyl, cap, tor, add, grp, tex, slab, fabric,
    giftBox, pillowOf, bakeNode
  };
})(window);
