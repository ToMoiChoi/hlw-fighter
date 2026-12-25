// Hình ảnh 3D (Three.js). Luật đánh vẫn ở sim.js; file này chỉ đọc trạng thái rồi dựng hình.
// Đơn vị: 100px của lõi = 1 đơn vị 3D. Nếu máy không có WebGL thì giữ bộ vẽ 2D trong render.js.
(function (G) {
  const T = G.THREE, R2 = G.Render, { Sim } = G, { CH, WORLD } = Sim, { LOOK, lookOf, skin, WIN, winAt, winHop, poseOf } = R2, PI = Math.PI, INK = 0x1b1020;
  if (!T) return; let gl;
  try { gl = new T.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { console.warn('Không có WebGL, dùng hình 2D'); return; }
  const coarse = matchMedia('(pointer:coarse)').matches, wx = x => (x - WORLD / 2) / 100;
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = true;

  // ---------- vật liệu & khối ----------
  const ramp = new T.DataTexture(new Uint8Array([120, 190, 255]), 3, 1, T.RedFormat); ramp.minFilter = ramp.magFilter = T.NearestFilter; ramp.needsUpdate = true;
  const line = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
  line.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * 0.02;'); };
  const mats = {}, mat = (c, o) => { const k = c + JSON.stringify(o || ''); return mats[k] || (mats[k] = new T.MeshToonMaterial(Object.assign({ color: c, gradientMap: ramp }, o))); };
  const glow = (c, op = 1) => new T.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op });
  const SP = new T.SphereGeometry(1, 20, 14), SS = new T.SphereGeometry(1, 10, 8), BX = new T.BoxGeometry(1, 1, 1), cyl = (a, b, h, n = 20, open = false) => new T.CylinderGeometry(a, b, h, n, 1, open), cap = (r, l) => new T.CapsuleGeometry(r, l, 4, r < .05 ? 8 : 12), tor = (r, t, arc = PI * 2) => new T.TorusGeometry(r, t, 8, 24, arc);
  function add(p, geo, m, pos = [0, 0, 0], rot, sc, ol = true) {
    if (geo === SP && sc && Math.max(...sc) < .12) geo = SS; const g = sc ? geo.clone().scale(...sc) : geo, me = new T.Mesh(g, typeof m === 'object' ? m : mat(m)); me.position.set(...pos); if (rot) me.rotation.set(...rot); me.castShadow = ol; me.receiveShadow = false;
    if (ol) { let og = g; if (geo.type === 'BoxGeometry') { og = g.clone(); og.setAttribute('normal', og.attributes.position.clone()); } const o = new T.Mesh(og, line); o.userData.ol = 1; me.add(o); }
    p.add(me); return me;
  }
  const grp = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  function tex(w, h, f, rx, ry) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } return t; }
  function slab(w, h, d, r) { const s = new T.Shape(), a = w / 2 - .05, b = h / 2 - .05; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const g = new T.ExtrudeGeometry(s, { depth: d - .1, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -(d - .1) / 2); g.rotateY(PI / 2); return g; }

  // hoạ tiết vải kẻ caro / sọc ngang, dùng lại theo thông số
  const cloth = {}, fabric = (p, rx = 3, ry = 2) => { const k = p.join() + rx + ry; return cloth[k] || (cloth[k] = new T.MeshToonMaterial({ gradientMap: ramp, map: tex(128, 128, c => { const [kind, base, band, thin] = p; c.fillStyle = base; c.fillRect(0, 0, 128, 128); c.globalAlpha = .7; c.fillStyle = band; c.fillRect(0, 16, 128, 48); if (kind === 'plaid') c.fillRect(16, 0, 48, 128); c.globalAlpha = .9; c.fillStyle = thin; c.fillRect(0, 92, 128, 7); if (kind === 'plaid') c.fillRect(92, 0, 7, 128); }, rx, ry) })); };
  function giftBox(g, w, h, a, b) { add(g, BX, a, [0, 0, 0], null, [w, h, w]); for (const [x, z] of [[.16, 1.03], [1.03, .16]]) add(g, BX, b, [0, 0, 0], null, [w * x, h * 1.01, w * z], false); add(g, BX, a, [0, h * .46, 0], null, [w * 1.1, h * .18, w * 1.1]); for (const [x, z] of [[.17, 1.13], [1.13, .17]]) add(g, BX, b, [0, h * .465, 0], null, [w * x, h * .19, w * z], false); for (const k of [-1, 1]) add(g, SP, b, [k * w * .17, h * .66, 0], [0, 0, k * .5], [w * .19, h * .11, w * .12]); add(g, SP, b, [0, h * .61, 0], null, [w * .08, w * .08, w * .08]); }
  function pillowOf(g, k, pos, rot) { const q = grp(g, ...(pos || [0, 0, 0])); if (rot) q.rotation.set(...rot); const s = grp(q); s.rotation.y = -PI / 2; add(s, slab(.72 * k, .52 * k, .22 * k, .12 * k), 0xf6f3ff); for (const z of [-.2, 0, .2]) add(s, BX, 0x9db4e6, [0, 0, z * k], null, [.235 * k, .44 * k, .035 * k], false); for (const y of [-1, 1]) for (const z of [-1, 1]) add(s, SP, 0xf6f3ff, [0, y * .22 * k, z * .32 * k], null, [.05 * k, .07 * k, .07 * k]); return q; }

  // Gộp các khối cùng loại vật liệu thành một mesh (màu lưu ở đỉnh) để giảm số lần vẽ.
  function bake(root, list, inv) {
    const by = {};
    for (const m of list) {
      const q = m.material, ol = !!m.userData.ol, k = ol ? 'ol' : [q.type, q.side, q.map ? q.map.uuid : '', q.transparent, q.opacity, q.fog, m.castShadow].join();
      (by[k] || (by[k] = [])).push(m);
    }
    for (const k in by) {
      const L = by[k], pos = [], nor = [], uv = [], cl = [], idx = [], v = new T.Vector3(), first = L[0], ol = k === 'ol';
      for (const m of L) {
        m.updateWorldMatrix(true, false); const M = inv.clone().multiply(m.matrixWorld), g = m.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, b = pos.length / 3, c = m.material.color;
        for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).transformDirection(M); nor.push(v.x, v.y, v.z); uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); cl.push(c.r, c.g, c.b); }
        if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(b + g.index.getX(i)); else for (let i = 0; i < P.count; i++) idx.push(b + i);
      }
      const G2 = new T.BufferGeometry(), at = (n, a, s) => G2.setAttribute(n, new T.BufferAttribute(new Float32Array(a), s)); at('position', pos, 3); at('normal', nor, 3); at('uv', uv, 2); at('color', cl, 3); G2.setIndex(new T.BufferAttribute(new Uint32Array(idx), 1));
      let mt = line; if (!ol) { mt = first.material.clone(); mt.vertexColors = true; mt.color.set(0xffffff); }
      const me = new T.Mesh(G2, mt); me.castShadow = first.castShadow; me.receiveShadow = first.receiveShadow; if (ol) me.userData.ol = 1; root.add(me);
    }
    for (const m of list) if (m.parent) m.parent.remove(m);
  }
  const meshes = (n, deep) => { const r = []; for (const c of n.children) { if (c.isMesh && !c.isInstancedMesh) { r.push(c); for (const o of c.children) r.push(o); } else if (deep && c.isGroup) r.push(...meshes(c, 1)); } return r; };
  function bakeNode(n, deep) { n.updateWorldMatrix(true, true); const inv = n.matrixWorld.clone().invert(), L = meshes(n, deep); if (L.length) bake(n, L, inv); if (!deep) n.children.filter(c => c.isGroup).forEach(c => bakeNode(c, 0)); }

  // ---------- võ sĩ: mặt trước hướng +X, tay/chân phải ở +Z ----------
  function headOf(h, id, L) {
    const C = [.02, .36, 0], hair = (g, p, r, s, c = L.hair) => add(h, g, mat(c, { side: T.DoubleSide }), p, r, s), ball = (x, y, z, r, c, s) => add(h, SP, c || L.hair, [C[0] + x, C[1] + y, C[2] + z], null, s ? s.map(k => k * r) : [r, r, r]);
    add(h, cyl(.1, .11, .2), L.skin, [0, 0, 0]);
    add(h, SP, L.skin, C, null, [.35, .38, .34]); add(h, SP, L.skin, [C[0] + .06, C[1] - .16, 0], null, [.25, .21, .24]);
    for (const z of [-.34, .34]) add(h, SP, L.skin, [C[0] - .02, C[1] - .03, z], null, [.07, .1, .05]);
    const ok = grp(h), hurt = grp(h), yell = grp(h), calm = grp(h), F = C[0] + .345, Y = C[1];
    if (id !== 'vit') {
      for (const k of [-1, 1]) {
        const z = k * .135; add(ok, SP, glow(0x1b1020), [F - .02, Y - .01, z], null, [.03, .066, .046], false); add(ok, SP, glow(0xffffff), [F + .005, Y + .018, z + .015], null, [.012, .02, .016], false);
        for (const q of [-1, 1]) add(hurt, BX, glow(0x1b1020), [F, Y - .01 + q * .025, z], [q * k * .6, 0, 0], [.02, .022, .1], false);
        add(h, BX, glow(0x1b1020), [F - .025, Y + .115, z], [-k * .18, 0, 0], [.03, .026, .13], false);
      }
      add(h, SP, L.skin, [F + .005, Y - .08, 0], null, [.04, .035, .035], false);
      add(calm, tor(.055, .012, PI), glow(0x5a1c28), [F - .03, Y - (id === 'daxay' ? .215 : .16), 0], [0, PI / 2, 0].map((v, i) => i === 0 && id !== 'daxay' ? PI : v), null, false);
      add(yell, SP, glow(0x7a1c2a), [F - .045, Y - .19, 0], null, [.03, .065, .08], false);
      if (['nhatminh', 'linhdau', 'pe', 'urin', 'den'].includes(id)) for (const z of [-.2, .2]) add(h, SP, glow(0xff8f98, .55), [F - .085, Y - .1, z], null, [.02, .035, .05], false);
      if (id === 'tiendao' || id === 'urin') for (const z of [-.14, .14]) add(h, tor(id === 'urin' ? .115 : .105, .014), glow(id === 'urin' ? 0x8a5a4a : 0x141018), [F + .03, Y, z], [0, PI / 2, 0], null, false);
      if (['daxay', 'namtuan', 'moon'].includes(id)) for (const z of [-.14, .14]) for (const [y, w, t, q] of [[.075, .22, .024, 0], [-.075, .22, .016, 0], [0, .016, .16, .105], [0, .016, .16, -.105]]) add(h, BX, glow(0x141018), [F + .03, Y + y, z + q], null, [.02, t, w], false);
      if (['daxay', 'namtuan', 'moon', 'tiendao', 'urin'].includes(id)) { add(h, BX, glow(0x141018), [F + .035, Y + .02, 0], null, [.02, .02, .07], false); for (const z of [-.3, .3]) add(h, BX, glow(0x141018), [F - .15, Y + .03, z * 1.03], [0, z > 0 ? .32 : -.32, 0], [.34, .02, .015], false); }
    } else {
      add(h, SP, 0xf8f7fb, [F - .06, Y - .02, 0], null, [.13, .43, .3]); const V = glow(0x8a86b8), N = glow(0x1b1020);
      for (const z of [-.125, .125]) { add(h, SP, N, [F + .055, Y + .02, z], null, [.03, .04, .058], false); add(h, new T.ConeGeometry(.042, .17, 8), V, [F + .045, Y + .165, z], [0, 0, .16], [.8, 1, 1], false); add(h, new T.ConeGeometry(.042, .17, 8), V, [F + .045, Y - .15, z], [PI, 0, -.16], [.8, 1, 1], false); }
      add(h, BX, N, [F + .045, Y - .27, 0], null, [.05, .024, .14], false);
    }
    // tóc
    const shell = (tilt, len, k = 1) => hair(new T.SphereGeometry(.395, 28, 14, 0, PI * 2, 0, len), C, [0, 0, tilt], [1, 1.02 * k, .98]);
    const lock = (x, y, z, r, s) => add(h, cap(.06, .2), L.hair, [C[0] + x, C[1] + y, z], r, s);
    if (id === 'daxay') { shell(.55, 1.6); for (const z of [-.2, -.07, .07, .2]) lock(.3, .17, z, [z * 1.5, 0, .5], [1, .9, 1.1]); for (const z of [-.29, .29]) lock(-.08, -.14, z, [0, 0, 0], [1.6, 1.6, 1]); add(h, SP, L.hair, [-.18, .14, 0], null, [.2, .26, .3]); }
    if (id === 'vit') { shell(.35, 1.55); add(h, SP, L.hair, [-.14, .28, 0], null, [.22, .26, .32]); }
    if (['nhatminh', 'linhdau', 'urin', 'den'].includes(id)) {
      shell(.55, 1.62); const wv = id === 'linhdau' || id === 'den'; for (const z of [-.3, .3]) for (let i = 0; i < 4; i++) add(h, SP, L.hair, [-.02 - i * .035 + (wv && i % 2 ? .05 : 0), .26 - i * .17, z * (1 + (wv && i % 2 ? .12 : .02))], null, [.12, .17, .09]);
      for (let i = 0; i < 4; i++) add(h, SP, L.hair, [-.2 - (wv && i % 2 ? .05 : 0), .24 - i * .17, 0], null, [.16, .18, .28]);
      if (wv) for (const z of [-.18, -.06, .06, .18]) lock(.3, .18, z, [z, 0, .35], [1, .85, 1.15]); else for (const k of [-1, 1]) lock(.24, .24, k * .15, [k * 1, 0, .6], [1, 1.1, 1]);
    }
    if (id === 'nhatminh') h.ears = [-.15, .15].map(z => { const e = grp(h, -.04, .72, z); e.rotation.x = z * 1.5; add(e, cap(.085, .36), 0xa08b84, [0, .22, 0], null, [.7, 1, 1]); add(e, cap(.05, .3), 0xff8fb4, [.04, .22, 0], null, [.6, 1, 1], false); return e; });
    if (id === 'namtuan') { shell(.5, 1.45); add(h, SP, L.hair, [.12, .67, .02], [0, 0, -.2], [.25, .11, .28]); }
    if (id === 'moon') { shell(.5, 1.5); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = .1 + (i % 5) * .055; ball(Math.cos(a) * r - .02, .33 - r * .28, Math.sin(a) * r, .13); } }
    if (id === 'tiendao') { shell(.55, 1.6); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .08 + (i % 6) * .055; add(h, new T.ConeGeometry(.12, .3, 7), L.hair, [Math.cos(a) * r, C[1] + .36 - r * .5, Math.sin(a) * r], [Math.sin(a) * r * 3, 0, -Math.cos(a) * r * 3]); } for (const z of [-.2, -.07, .07, .2]) lock(.31, .16, z, [z * 2, 0, .4], [1, .7, 1.1]); for (const z of [-.2, 0, .2]) lock(-.28, -.16, z, [0, 0, -.1], [1.3, 1.3, 1.3]); }
    if (id === 'pe') for (let i = 0; i < 46; i++) { const y = 1 - i / 46 * 1.5, r = Math.sqrt(1 - y * y), a = i * 2.4, x = Math.cos(a) * r, z = Math.sin(a) * r; if (x > .35 && y < .62) continue; const lo = y < .35; ball(x * .36 - .04, y * .37 + .02, z * .38, .1 + (i % 3) * .014, lo || i % 4 === 0 ? L.hair : '#8a5230'); }
    // mũ, bịt mắt
    if (L.mask) { add(h, SP, L.mask, [C[0] + .3, C[1] + .2, 0], [0, 0, .5], [.1, .085, .3]); add(h, tor(.4, .022), L.mask, [C[0] - .02, C[1] + .16, 0], [PI / 2, .16, 0], null, false); }
    if (L.hat === 'santa') { const x = C[0] - .03, y = C[1] + .06; add(h, new T.SphereGeometry(id === 'moon' ? .5 : .45, 26, 12, 0, PI * 2, 0, 1.35), mat(L.top, { side: T.DoubleSide }), [x, y, 0], [0, 0, .25]); add(h, tor(.43, .07), 0xffffff, [x - .024, y + .093, 0], [PI / 2, .25, 0]); add(h, new T.ConeGeometry(.24, .55, 16), L.top, [x - .3, y + .42, 0], [0, 0, 1.15]); add(h, SP, 0xffffff, [x - .57, y + .53, 0], null, [.11, .11, .11]); }
    if (L.hat === 'sung') { for (const k of [-1, 1]) { add(h, cap(.032, .34), 0x7a4a28, [C[0] - .02, C[1] + .55, k * .23], [k * .35, 0, 0]); add(h, cap(.026, .15), 0x7a4a28, [C[0], C[1] + .56, k * .34], [k * 1.1, 0, 0]); add(h, cap(.026, .12), 0x7a4a28, [C[0] + .06, C[1] + .68, k * .27], [0, 0, -.7]); } add(h, SP, 0xf0323c, [F + .03, Y - .07, 0], null, [.055, .055, .055]); }
    return { ok, hurt, yell, calm };
  }
  function bodyOf(b, id, L) {
    const prof = (pts) => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 26), trunk = (c, k = 1) => add(b, prof([[0, -.08], [.22 * k, -.06], [.235 * k, .1], [.225 * k, .35], [.28 * k, .62], [.285 * k, .76], [.2 * k, .87], [.09, .92], [0, .92]]), c, [0, 0, 0], null, [.78, 1, 1.12]);
    const skirt = m => add(b, new T.CylinderGeometry(.23, .42, .48, 28, 1, true), m, [0, -.13, 0], null, [.9, 1, 1.05]);
    if (L.fit) {
      trunk(L.pt ? fabric(L.pt, 4, 2) : L.top); const n = L.nkc || L.top;
      if (L.nk === 'hood') { add(b, tor(.2, .075), n, [-.05, .84, 0], [PI / 2, -.3, 0]); add(b, SP, n, [-.2, .74, 0], null, [.13, .17, .23]); add(b, SP, n, [.13, .18, 0], null, [.09, .12, .19]); for (const z of [-.07, .07]) add(b, cap(.013, .17), '#fff', [.215, .64, z], null, null, false); }
      else if (L.nk === 'turtle') add(b, cyl(.135, .15, .15), n, [.01, .92, 0]);
      else if (L.nk === 'collar') for (const k of [-1, 1]) add(b, BX, n, [.15, .82, k * .09], [k * .7, 0, .5], [.05, .06, .18]);
      else add(b, tor(.135, .032), n, [0, .87, 0], [PI / 2, 0, 0], null, false);
      if (L.pr) { const t = tex(128, 128, c => { c.translate(64, 64); c.fillStyle = L.pr; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 - PI / 2, r = i % 2 ? 26 : 60; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); }); add(b, new T.PlaneGeometry(.26, .26), new T.MeshBasicMaterial({ map: t, transparent: true }), [.232, .5, 0], [0, PI / 2, 0], null, false); }
      if (L.btn) for (const y of [.62, .42, .22, .04]) add(b, SP, '#fff', [.2 + (y > .5 ? .01 : -.01), y, 0], null, [.02, .024, .024], false);
      if (L.santa) { add(b, tor(.235, .06), '#fff', [0, -.05, 0], [PI / 2, 0, 0], [.85, 1.12, 1]); add(b, tor(.225, .04), 0x2a2028, [0, .2, 0], [PI / 2, 0, 0], [.82, 1.12, 1]); add(b, BX, 0xffd05c, [.215, .2, 0], null, [.05, .11, .12]); add(b, cap(.045, .42), '#fff', [.19, .52, 0], [0, 0, -.06], [.7, 1, 1]); }
    }
    else if (id === 'daxay') { trunk('#2f8fe8'); add(b, slab(1.12, 1.45, .3, .34), '#1e78d2', [-.2, .24, 0]); add(b, slab(1.12, 1.45, .32, .34), '#f7f9ff', [.12, .28, 0]); const t = tex(256, 128, c => { c.fillStyle = '#2f8fe8'; c.font = '900 100px "Arial Black",Arial'; c.textAlign = 'center'; c.fillText('Zola', 128, 98); }); add(b, new T.PlaneGeometry(.95, .48), new T.MeshBasicMaterial({ map: t, transparent: true }), [.29, .16, 0], [0, PI / 2, 0], null, false); }
    else if (id === 'vit') { trunk(L.top); add(b, new T.CylinderGeometry(.3, .62, 1.35, 24, 1, true, PI * .95, PI * 1.1), mat('#1b1826', { side: T.DoubleSide }), [-.04, .14, 0]); add(b, tor(.2, .06), '#1b1826', [0, .84, 0], [PI / 2, 0, 0]); add(b, SP, '#f0eef4', [.17, .66, 0], null, [.07, .18, .1]); }
    else if (id === 'nhatminh') { trunk(L.top); skirt(mat(L.skirt, { side: T.DoubleSide })); for (const k of [-1, 1]) add(b, BX, '#d3e4f8', [.17, .82, k * .08], [k * .7, 0, .5], [.05, .06, .17]); add(b, BX, '#33435c', [.235, .52, 0], [0, 0, -.1], [.04, .48, .1]); add(b, BX, '#33435c', [.2, .79, 0], null, [.06, .08, .08]); }
    else if (id === 'namtuan') { trunk('#e8e3da'); add(b, new T.CylinderGeometry(.31, .42, 1.3, 26, 1, true, PI * .64, PI * 1.72), mat(L.top, { side: T.DoubleSide }), [-.01, .19, 0]); add(b, SP, L.top, [-.02, .8, 0], null, [.2, .12, .33]); add(b, BX, '#fff', [.27, .52, .2], [0, -.5, 0], [.03, .16, .14]); add(b, BX, '#e04848', [.29, .62, .2], [0, -.5, 0], [.02, .12, .03], false); }
    else if (id === 'moon') { trunk(L.top, 1.08); add(b, tor(.13, .03), '#8f1420', [0, .88, 0], [PI / 2, 0, 0], null, false); }
    else if (id === 'tiendao') { trunk('#1c1a20'); add(b, new T.CylinderGeometry(.33, .3, .86, 26, 1, true, PI * .67, PI * 1.66), mat(L.top, { side: T.DoubleSide }), [0, .4, 0]); add(b, tor(.17, .016), '#e8c25a', [.05, .83, 0], [PI / 2, .35, 0], null, false); }
    else if (id === 'linhdau') { trunk(L.top); skirt(mat(L.skirt, { side: T.DoubleSide })); for (const [y, r] of [[.8, .22], [.36, .235]]) for (let i = 0; i < 16; i++) { const a = i * PI / 8; add(b, SP, '#dcc3a4', [Math.cos(a) * r, y, Math.sin(a) * r * 1.15], null, [.055, .055, .055], false); } }
    else { trunk(L.top); const t = tex(128, 128, c => { c.fillStyle = '#b8242f'; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(30,8,20,.6)'; c.fillRect(0, 30, 128, 26); c.fillRect(30, 0, 26, 128); c.fillStyle = '#f0c65a'; c.fillRect(0, 90, 128, 5); c.fillRect(90, 0, 5, 128); }, 7, 1); skirt(new T.MeshToonMaterial({ map: t, gradientMap: ramp, side: T.DoubleSide })); for (const k of [-1, 1]) { add(b, SP, '#fff', [.24, .76, k * .13], [k * .3, 0, 0], [.05, .09, .15]); add(b, cap(.05, .28), '#fff', [.27, .54, k * .08], [k * -.25, 0, 0], [.6, 1, 1]); } add(b, SP, '#fff', [.27, .76, 0], null, [.06, .06, .06]); for (const y of [.36, .24, .12]) add(b, SP, '#cfd4ea', [.19, y, 0], null, [.02, .025, .025], false); }
  }
  function build(ci, sk) {
    const id = CH[ci].id, L = lookOf(ci, sk), root = new T.Group(), tilt = grp(root), wide = id === 'daxay' && !L.fit ? .28 : 0, legM = L.pl ? fabric(L.pl === 1 ? L.pt : L.pl, 2, 2) : L.leg, slM = L.ps ? fabric(L.pt, 2, 2) : L.sl, foM = L.ps ? slM : L.fore;
    const leg = z => { const a = grp(tilt, 0, 0, z); add(a, cap(.135, .4), legM, [0, -.27, 0]); const k = grp(a, 0, -.54, 0); add(k, cap(.105, .42), legM, [0, -.27, 0]); if (L.santa) add(k, tor(.115, .045), '#fff', [0, -.42, 0], [PI / 2, 0, 0]); const f = grp(k, 0, -.54, 0); add(f, cap(.095, .17), L.shoe, [.07, -.01, 0], [0, 0, PI / 2]); return { a, k, f }; };
    const lF = leg(.13), lB = leg(-.13), torso = grp(tilt), chest = grp(torso), head = grp(torso, .02, .9, 0); bodyOf(chest, id, L); const face = headOf(head, id, L);
    const arm = z => { const a = grp(torso, .02, .77, z + Math.sign(z) * wide), rolled = !L.fit && ['nhatminh', 'moon', 'tiendao', 'vit'].includes(id); add(a, SP, slM, [0, 0, 0], null, [.125, .125, .12]); add(a, cap(.1, .3), slM, [0, -.21, 0]); if (rolled) add(a, tor(.095, .028), L.sl, [0, -.36, 0], [PI / 2, 0, 0]); const e = grp(a, 0, -.42, 0); add(e, cap(.08, .28), foM, [0, -.19, 0]); if (L.santa) add(e, tor(.085, .04), '#fff', [0, -.32, 0], [PI / 2, 0, 0]); if (!L.fit && (id === 'pe' || id === 'linhdau')) add(e, tor(.085, .035), id === 'pe' ? '#fff' : '#e2cbb0', [0, -.32, 0], [PI / 2, 0, 0]); const h = grp(e, 0, -.42, 0); add(h, SP, L.skin, [0, 0, 0], null, [.105, .115, .09]); const v = grp(h); for (const k of [-1, 1]) add(v, cap(.028, .17), L.skin, [0, -.17, k * .055], [k * -.35, 0, 0]); v.visible = false; return { a, e, h, v }; };
    const aF = arm(.3), aB = arm(-.3);
    if (L.pillow) pillowOf(aF.h, .68, [.24, .02, .04], [0, 0, PI / 2]);
    if (L.bat) { add(aF.h, cyl(.045, .085, 1.15), 0x2b2830, [.13, -.5, 0], [0, 0, PI + .25]); add(aF.h, SP, 0x2b2830, [.27, -1.05, 0], null, [.085, .05, .085]); }
    if (id === 'namtuan') { add(aF.h, slab(.13, .2, .06, .03), 0x4d2f26, [.05, -.12, 0], [0, 0, 0]); add(aF.h, SP, glow(0x8ffff2), [.05, -.25, 0], null, [.04, .04, .04], false); }
    bakeNode(root, 0); const own = []; root.traverse(m => { if (m.isMesh && !m.userData.ol) own.push(m.material); });
    const ols = []; root.traverse(m => { if (m.userData.ol) ols.push(m); });
    return { root, tilt, torso, chest, head, face, lF, lB, aF, aB, own, ols, ghost: 0, a: null, yaw: null, raise: 0 };
  }
  const hipY = a => { const l = (t, s) => Math.cos(t) * .54 + Math.cos(s) * .54 + .11; return Math.max(.26, Math.max(l(a[5], a[6]), l(a[7], a[8])) * Math.max(0, Math.cos(a[9])) + Math.abs(Math.sin(a[9])) * .34); };
  function pose(f, a, x, y, dir, o) {
    f.root.position.set(x, y + hipY(a), 0); f.root.rotation.y = f.yaw + (o.spin || 0); f.tilt.rotation.z = -a[9]; f.torso.rotation.z = -a[0]; f.chest.rotation.y = -dir * .28; f.head.rotation.set(0, -dir * .42, a[0] * .6);
    const arm = (m, u, l, s) => { m.a.rotation.set(s * f.raise, 0, u + a[0]); m.e.rotation.z = l - u; m.v.visible = !!o.vee; }; arm(f.aF, a[1], a[2], 1); arm(f.aB, a[3], a[4], -1);
    const leg = (m, t, s) => { m.a.rotation.z = t; m.k.rotation.z = s - t; m.f.rotation.z = -s * .25; }; leg(f.lF, a[5], a[6]); leg(f.lB, a[7], a[8]);
    const M = o.mood; f.face.hurt.visible = M === 'hurt'; f.face.ok.visible = M !== 'hurt'; f.face.yell.visible = M === 'yell' || M === 'hurt'; f.face.calm.visible = M === 'ok';
    if (f.head.ears) f.head.ears.forEach((e, i) => { e.rotation.z = Math.sin(now * .09 + i) * .08 + (M === 'hurt' ? .7 : 0); });
    const g = o.alpha || 0; if (g !== f.ghost) { f.ghost = g; for (const m of f.own) { if (m.userData.t === undefined) { m.userData.t = m.transparent; m.userData.o = m.opacity; } m.transparent = g ? true : m.userData.t; m.opacity = g ? g * m.userData.o : m.userData.o; m.needsUpdate = true; } f.ols.forEach(q => { q.visible = !g; }); }
  }

  // ---------- sân đấu ----------
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 16 / 9, .1, 80), hemi = new T.HemisphereLight(0xffffff, 0x60405a, 1.5), sun = new T.DirectionalLight(0xffffff, 2.2); scene.add(hemi, sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 6, bottom: -3, near: 1, far: 30 }); sun.shadow.bias = -.002; sun.shadow.normalBias = .03;
  const sets = [];
  function floorOf(g, a, b, plank) { const t = tex(512, 512, c => { c.fillStyle = a; c.fillRect(0, 0, 512, 512); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { c.fillStyle = (r * 3 + k * 5) % 4 < 2 ? a : b; const x = plank ? k * 256 - (r % 2) * 128 : k * 128 * 2 - (r % 2) * 0, w = 254; c.fillRect(x, r * 128, w, 125); if (plank) { c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(x, r * 128 + i * 24); c.bezierCurveTo(x + 80, r * 128 + i * 24 + 8, x + 160, r * 128 + i * 24 - 8, x + w, r * 128 + i * 24); c.stroke(); } } } c.fillStyle = 'rgba(0,0,0,.4)'; for (let r = 0; r < 4; r++) c.fillRect(0, r * 128 + 125, 512, 3); }, 8, 3); const m = new T.Mesh(new T.PlaneGeometry(32, 11), new T.MeshLambertMaterial({ map: t })); m.rotation.x = -PI / 2; m.position.set(0, 0, 2.2); m.receiveShadow = true; g.add(m); }
  function pumpkin(g, x, z, k) { const p = grp(g, x, 0, z); p.scale.setScalar(k); for (let i = 0; i < 8; i++) { const a = i * PI / 4; add(p, SP, 0xf08a24, [Math.cos(a) * .17, .3, Math.sin(a) * .17], null, [.2, .3, .2], i % 2 === 0); } add(p, cyl(.04, .06, .18), 0x4c7a2c, [0, .66, 0], [0, 0, .2]); const F = glow(0xffe873); for (const s of [-1, 1]) add(p, new T.ConeGeometry(.07, .12, 3), F, [s * .13, .38, .36], [0, 0, 0], [1, 1, .3], false); add(p, SP, F, [0, .2, .35], null, [.17, .05, .05], false); }
  function kitchen(g) {
    floorOf(g, '#7d5140', '#6d4334', 1);
    const cg = new T.PlaneGeometry(10.5, 6.6, 260, 1), ps = cg.attributes.position; for (let i = 0; i < ps.count; i++) { const x = ps.getX(i); ps.setZ(i, Math.sin(x * 12) * .14 + Math.sin(x * 5) * .06); } cg.computeVertexNormals(); add(g, cg, new T.MeshLambertMaterial({ color: 0xb98791 }), [-2, 3.3, -3.1], null, null, false).receiveShadow = true;
    add(g, BX, 0x6d3444, [0, 3.5, -3.6], null, [34, 7, .2], false); add(g, BX, 0x221820, [-9.4, 2.5, -3.2], null, [3.6, 5, .3]); add(g, BX, 0x54444a, [-9.4, 2.3, -3], null, [2.6, 4.4, .1]); add(g, SP, 0xe8c25a, [-8.4, 2.2, -2.9], null, [.09, .09, .09]);
    // đèn thả hồng
    const l = grp(g, -1.7, 0, -1.7); add(l, cyl(.02, .02, 2.4), 0xf3e4e4, [0, 5.6, 0], null, null, false); add(l, cyl(.15, .15, .45), 0xf7eeee, [0, 4.6, 0]); add(l, cyl(.25, .95, .34, 32), 0xf7e8ea, [0, 4.3, 0]); add(l, cyl(.55, .55, .2, 28), glow(0xff7fa6), [0, 4.04, 0]); add(l, cyl(.34, .3, .18, 28), glow(0xffd9e4), [0, 3.86, 0]); const pl = new T.PointLight(0xff3d78, 30, 9, 1.6); pl.position.set(-1.7, 3.5, -1.5); g.add(pl);
    // bếp
    const wood = 0x9a5732; add(g, BX, 0x74402a, [8, 4.9, -3.3], null, [9.4, 4, .3], false); for (const y of [3.35, 4.9]) add(g, BX, wood, [8, y, -2.8], null, [9.2, .12, .9]); for (const x of [3.6, 6.4, 9.3]) add(g, BX, wood, [x, 5, -2.9], null, [.12, 3.2, .7]); add(g, BX, 0xa8623a, [7.9, 4.1, -2.75], null, [2.7, 1.3, .75]);
    const tl = tex(256, 128, c => { c.fillStyle = '#c9cfc0'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#93a08a'; for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) c.fillRect(x * 128 - (y % 2) * 64 + 2, y * 32 + 2, 124, 28); }, 5, 2); add(g, new T.PlaneGeometry(10, 1.8), new T.MeshToonMaterial({ map: tl, gradientMap: ramp }), [8.2, 2.4, -3.1], null, null, false);
    add(g, BX, 0x3a2a2c, [8.2, 1.52, -2.5], null, [9.8, .14, 1.3]); add(g, BX, 0x6b3a28, [8.2, .73, -2.55], null, [9.6, 1.45, 1.1]); add(g, BX, 0x1d181c, [7.4, .75, -1.98], null, [1.9, 1.1, .06]); add(g, BX, 0xc9c0c0, [7.4, 1.18, -1.9], null, [1.5, .05, .06]);
    add(g, BX, 0xf4f0e6, [4.9, 5.2, -2.7], null, [1.7, .5, .4]); add(g, BX, 0xb8d93c, [4.9, 5.4, -2.68], null, [1.72, .1, .42]);
    const bl = grp(g, 7.8, 4.98, -2.65); add(bl, cyl(.2, .32, .5), 0xb9dc3e, [0, .25, 0]); add(bl, cyl(.28, .2, .72), new T.MeshToonMaterial({ color: 0xe6f7ee, gradientMap: ramp, transparent: true, opacity: .55 }), [0, .86, 0]); add(bl, cyl(.29, .29, .1), 0xb9dc3e, [0, 1.26, 0]);
    for (const [x, c, h] of [[4.1, 0xffffff, .4], [4.45, 0x5aa8e0, .4], [4.85, 0x4a1d16, .6], [5.15, 0x6a2a1c, .7], [5.5, 0x2e4a2a, .6]]) add(g, cyl(.11, .11, h), c, [x, 3.41 + h / 2, -2.65]);
    for (const [x, c] of [[9.4, 0x9fd6ea], [9.85, 0x9fd6ea], [10.4, 0xf3f3f3], [10.8, 0xd5271f], [5.2, 0xd5271f]]) { add(g, cyl(.14, .16, .6), c, [x, 1.9, -2.4]); add(g, cyl(.07, .07, .14), 0x2673c9, [x, 2.26, -2.4]); } add(g, SP, 0xc6e02e, [6.1, 1.72, -2.3], null, [.5, .16, .3]);
    for (let i = 0; i < 16; i++) { const x = -7.2 + i * .68, y = 5.1 - Math.abs(Math.sin((x + 7) * .62)) * .35; add(g, new T.ConeGeometry(.2, .4, 3), i % 2 ? 0xff9a2e : 0x4a2560, [x, y, -2.5], [PI, 0, 0], [1, 1, .15]); }
    pumpkin(g, -6.6, -1.9, 1.1); pumpkin(g, -5.7, -2.2, .7); pumpkin(g, 2.6, -2.1, .9);
    g.userData = { bg: 0x3a1a2c, h: [0xffeef0, 0x7a5060, 1.35], s: [0xfff4ea, 1.9] };
  }
  function roof(g) {
    floorOf(g, '#6d6080', '#61556f', 0);
    const sky = tex(8, 256, c => { const q = c.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#120b2e'); q.addColorStop(.55, '#4a2478'); q.addColorStop(1, '#e0673f'); c.fillStyle = q; c.fillRect(0, 0, 8, 256); }); const B = m => Object.assign(new T.MeshBasicMaterial(m), { fog: false }); add(g, new T.PlaneGeometry(90, 34), B({ map: sky }), [0, 9, -30], null, null, false);
    add(g, new T.CircleGeometry(2.7, 40), B({ color: 0xffe9ae }), [7, 13, -29], null, null, false); for (const [x, y, r] of [[6, 13.7, .5], [7.8, 12.2, .7], [8, 14.3, .3]]) add(g, new T.CircleGeometry(r, 24), B({ color: 0xefd08a }), [x, y, -28.9], null, null, false);
    const st = new T.InstancedMesh(new T.CircleGeometry(.05, 6), B({ color: 0xffffff }), 130), d = new T.Object3D(); for (let i = 0; i < 130; i++) { d.position.set((i * 7.31) % 60 - 30, 7 + (i * 3.77) % 14, -29.5); d.scale.setScalar(.6 + i % 3 * .5); d.updateMatrix(); st.setMatrixAt(i, d.matrix); } g.add(st);
    for (let k = 0; k < 2; k++) { const w = tex(128, 256, c => { c.fillStyle = k ? '#1d1236' : '#33205a'; c.fillRect(0, 0, 128, 256); for (let y = 0; y < 12; y++) for (let x = 0; x < 5; x++) if ((x * 7 + y * 11 + k) % 5 < 2) { c.fillStyle = (x + y) % 3 ? '#ffc65c' : '#ff9a5c'; c.fillRect(10 + x * 23, 10 + y * 21, 12, 12); } }), m = B({ map: w }); for (let i = 0; i < 15; i++) { const h = 6 + (i * 37 + k * 13) % 7 - k * 2; add(g, BX, m, [i * 3.2 - 23 + k * 1.3, h / 2 - 3, -20 + k * 6], null, [2.4, h, 2], false); } }
    add(g, BX, 0x5c4b6c, [0, .55, -3.2], null, [32, 1.1, .35]); add(g, BX, 0x8571a0, [0, 1.15, -3.2], null, [32, .14, .55]);
    const t = grp(g, -6.4, 0, -2.2); add(t, cyl(.75, .75, 1.4, 28), 0x9fb0c4, [0, 1.9, 0]); add(t, new T.ConeGeometry(.85, .5, 28), 0x71839a, [0, 2.85, 0]); for (const [x, z] of [[-.5, -.3], [.5, -.3], [-.5, .3], [.5, .3]]) add(t, cyl(.05, .05, 1.2), 0x3d3448, [x, .6, z]);
    for (const x of [-10, -3.4, 3.4, 10]) add(g, cyl(.05, .06, 4.4), 0x3d3448, [x, 2.2, -2.8]); for (let s = 0; s < 3; s++) for (let i = 0; i < 11; i++) { const u = i / 10, x = -10 + s * 6.7 + u * 6.7; add(g, SP, glow([0xffd35c, 0xff7b3a, 0xb57bff][i % 3]), [x, 4.35 - 3.4 * u * (1 - u), -2.8], null, [.09, .11, .09], false); }
    add(g, BX, 0x6f6282, [7, .55, -2.4], null, [1.6, 1.1, .8]); add(g, tor(.36, .05), 0x3d3448, [7, .6, -1.97]);
    pumpkin(g, -4.2, -2.1, 1.1); pumpkin(g, 5.2, -2.1, 1); pumpkin(g, 4.4, -1.9, .7); const pl = new T.PointLight(0xffa04a, 26, 11, 1.7); pl.position.set(0, 3.4, -1.4); g.add(pl);
    g.userData = { bg: 0x2a1748, h: [0xc9b6ff, 0x5a3a60, 1.7], s: [0xffe6c0, 2] };
  }
  function studio(g) { // phòng trưng bày cho màn Thông tin võ sĩ: tròn đều, xoay hướng nào cũng kín
    const sky = tex(8, 256, c => { const q = c.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#150b2c'); q.addColorStop(.42, '#43206b'); q.addColorStop(.52, '#8a3f7e'); q.addColorStop(.56, '#2a1540'); q.addColorStop(1, '#1a0d2c'); c.fillStyle = q; c.fillRect(0, 0, 8, 256); });
    add(g, new T.SphereGeometry(34, 32, 20), new T.MeshBasicMaterial({ map: sky, side: T.BackSide }), [0, 0, 0], null, null, false).castShadow = false;
    const fl = tex(1024, 1024, c => { c.translate(512, 512); for (const [r, f] of [[512, '#4a3266'], [498, '#ffb347'], [488, '#5b3f7c'], [330, '#ffb347'], [324, '#6b4b8f'], [150, '#ffb347'], [145, '#7d59a6']]) { c.fillStyle = f; c.beginPath(); c.arc(0, 0, r, 0, PI * 2); c.fill(); } c.strokeStyle = 'rgba(27,16,32,.3)'; c.lineWidth = 4; for (let i = 0; i < 24; i++) { c.rotate(PI / 12); c.beginPath(); c.moveTo(150, 0); c.lineTo(486, 0); c.stroke(); } });
    const top = new T.Mesh(new T.CircleGeometry(6, 64), new T.MeshLambertMaterial({ map: fl })); top.rotation.x = -PI / 2; top.receiveShadow = true; g.add(top); add(g, cyl(6, 6.3, .5, 64), 0x3a2452, [0, -.26, 0]); add(g, cyl(30, 30, .1, 48), 0x1d1030, [0, -.6, 0], null, null, false);
    for (let i = 0; i < 10; i++) { const a = i * PI / 5 + .3, q = grp(g, Math.cos(a) * 7.6, -.55, Math.sin(a) * 7.6); q.rotation.y = -a - PI / 2; pumpkin(q, 0, 0, i % 2 ? 1.25 : .85); }
    g.userData = { bg: 0x1a0d2c, h: [0xf2e6ff, 0x6a4a70, 1.6], s: [0xfff0dc, 2.1] };
  }
  let cur = -1;
  function setStage(i) { if (i === cur) return; if (!sets[i]) { sets[i] = grp(scene);[kitchen, roof, studio][i](sets[i]); bakeNode(sets[i], 1); } sets.forEach((s, n) => { if (s) s.visible = n === i; }); cur = i; const u = sets[i].userData; scene.background = new T.Color(u.bg); hemi.color.set(u.h[0]); hemi.groundColor.set(u.h[1]); hemi.intensity = u.h[2]; sun.color.set(u.s[0]); sun.intensity = u.s[1]; }

  // ---------- đạn (dùng lại theo loại vì rollback tạo lại đối tượng) ----------
  const shots = {}, fx = grp(scene);
  function mkShot(k) {
    const g = grp(scene);
    if (k === 'chat' || k === 'noti') { const c = k === 'chat', b = grp(g); b.rotation.y = -PI / 2; g.b = b; add(b, slab(c ? .8 : .58, c ? .62 : .5, .24, .14), c ? 0x2f8fe8 : 0xffffff); add(b, new T.ConeGeometry(.1, .26, 4), c ? 0x2f8fe8 : 0xffffff, [0, c ? -.38 : -.31, -.15], [PI, 0, 0]); if (c) for (const z of [-.2, 0, .2]) add(b, SP, glow(0xffffff), [.13, 0, z], null, [.04, .065, .065], false); else { add(b, slab(.26, .07, .05, .01), 0x2f8fe8, [.12, .1, 0], null, null, false); add(b, slab(.26, .07, .05, .01), 0x2f8fe8, [.12, -.1, 0], null, null, false); add(b, BX, 0x2f8fe8, [.12, 0, 0], [.85, 0, 0], [.05, .07, .28], false); add(b, SP, 0xf0323c, [.1, .23, -.27], null, [.13, .13, .13]); } }
    else if (k === 'carrot') { add(g, new T.ConeGeometry(.2, .85, 14), 0xff8a24, [0, 0, 0], [PI, 0, 0]); for (const x of [-.09, 0, .09]) add(g, cap(.04, .24), 0x5cb63c, [x, .56, 0], [0, 0, -x * 4]); }
    else if (k === 'beam') { add(g, cap(.13, .75), glow(0x4fe0d0, .6), [0, 0, 0], [0, 0, PI / 2], null, false); add(g, cap(.06, .75), glow(0xffffff), [0, 0, 0], [0, 0, PI / 2], null, false); }
    else if (k === 'boom') for (const [r, c, o] of [[1.05, 0xff8a2e, .45], [.8, 0x8dff6a, .6], [.45, 0xffffff, 1]]) add(g, SP, glow(c, o), [0, 0, 0], null, [r, r, r], false);
    else if (k === 'vee' || k === 'bigvee') { const s = k === 'vee' ? 1 : 2.1; for (const q of [-1, 1]) { add(g, cap(.075 * s, .5 * s), glow(0xff4a4f), [q * .13 * s, 0, 0], [0, 0, -q * .42]); add(g, cap(.03 * s, .5 * s), glow(0xffe2c8), [q * .13 * s, 0, .07 * s], [0, 0, -q * .42], null, false); } }
    else if (k === 'gift') giftBox(g, .52, .5, 0xe2475f, 0xfff3d6);
    else if (k === 'trap') giftBox(g, .6, .46, 0x3f9c5a, 0xffd84a);
    else if (k === 'bigbox') giftBox(g, 2.2, 1.95, 0xd3222e, 0xffd84a);
    else if (k === 'pillow' || k === 'pil') pillowOf(g, 1.1);
    else if (k === 'quake') { for (let i = 0; i < 6; i++) add(g, new T.ConeGeometry(.17, .75, 5), i % 2 ? 0x8b7a78 : 0x6e5c60, [(i - 2.5) * .17, .05, (i % 3 - 1) * .28], [0, i, -.25]); add(g, SP, glow(0xff8a2e, .6), [0, -.2, 0], null, [.6, .12, .5], false); }
    else if (k === 'flask') { const m = new T.MeshToonMaterial({ color: 0xdffcf4, gradientMap: ramp, transparent: true, opacity: .55 }); add(g, cyl(.06, .26, .42), m, [0, -.05, 0]); add(g, cyl(.06, .06, .2), m, [0, .24, 0]); add(g, cyl(.13, .22, .2), glow(0x7dff5a), [0, -.14, 0], null, null, false); add(g, cyl(.075, .075, .08), 0x9a5732, [0, .36, 0]); }
    else if (k === 'pool') { g.disc = add(g, new T.CircleGeometry(1, 36), glow(0x2f9c2a, .8), [0, -.225, .1], [-PI / 2, 0, 0], null, false); g.disc2 = add(g, new T.CircleGeometry(.8, 36), glow(0x8dff5a, .75), [0, -.215, .1], [-PI / 2, 0, 0], null, false); g.bub = Array.from({ length: 12 }, (_, i) => add(g, SP, glow(i % 3 ? 0xb8ff7a : 0x4fe0d0, .8), [0, 0, 0], null, [.09, .09, .09], false)); }
    else if (k === 'ball') { add(g, SP, 0xffffff, [0, 0, 0], null, [.23, .23, .23]); for (const q of [-1, 1]) add(g, tor(.17, .014), glow(0xd3202e), [q * .13, 0, 0], [0, PI / 2, 0], null, false); g.halo = add(g, SP, glow(0xff8a2e, .35), [0, 0, 0], null, [.34, .34, .34], false); }
    else for (let i = 0; i < 9; i++) add(g, tor(.22 + i * .075, .05, 5.2), i % 2 ? 0xffffff : 0xffd05c, [0, -1.15 + i * .3, 0], [PI / 2, 0, 0]);
    return g;
  }
  function drawShots(s) {
    const n = {}; for (const q of s.pr) {
      const L = shots[q.k] || (shots[q.k] = []), i = n[q.k] = (n[q.k] || 0) + 1, g = L[i - 1] || (L[i - 1] = mkShot(q.k)); g.visible = true; g.position.set(wx(q.x), q.y / 100, .05); if (g.b) { g.rotation.y = q.d * .35; g.rotation.z = Math.sin(q.age * .3) * .08; } else if (q.k === 'boom') g.scale.setScalar(Math.min(1, q.age / 6) * (1 + Math.sin(q.age * 1.5) * .08)); else if (q.k === 'carrot') g.rotation.y = q.age * .3; else if (q.k === 'vee' || q.k === 'bigvee') g.rotation.y = q.d * .3;
      else if (q.k === 'gift') { g.rotation.set(0, q.age * .08, -q.d * q.age * .1); }
      else if (q.k === 'trap') { const w = q.age % 40 < 12 ? Math.sin(q.age * 1.6) * .1 : 0; g.position.y = .26; g.rotation.set(0, .5, w); g.scale.setScalar(Math.min(1, q.age / 8, q.life / 8)); }
      else if (q.k === 'bigbox') { g.rotation.y = .35; g.scale.setScalar(Math.min(1, q.life / 8)); }
      else if (q.k === 'pillow' || q.k === 'pil') { g.rotation.z = -q.d * q.age * .28; g.rotation.y = .25; if (!s.stop && q.age % 3 === 0) burst(g.position.x, g.position.y, 1, [0xffffff, 0xdfe6ff], 2); }
      else if (q.k === 'quake') { g.rotation.y = q.d > 0 ? 0 : PI; g.children.forEach((m, j) => { if (j < 6) m.scale.y = .35 + Math.abs(Math.sin(q.age * .35 + j * 1.3)) * .9; }); if (!s.stop) burst(g.position.x, .1, 2, [0xd8c3b4, 0xff9a3c], 6); }
      else if (q.k === 'flask') { g.rotation.z = -q.d * q.age * .3; if (!s.stop) burst(g.position.x, g.position.y, 1, [0x7dff5a, 0xd8ff9a], 2); }
      else if (q.k === 'pool') { const r = Math.min(1, q.age / 8) * Math.min(1, q.life / 15); g.disc.scale.set(r, r * .75, 1); g.disc2.scale.set(r * (1 + Math.sin(now * .15) * .04), r * .72, 1); g.bub.forEach((b, j) => { const u = (q.age * .022 + j * .37) % 1; b.position.set(Math.cos(j * 2.4) * .8 * r, -.2 + u * .8, .1 + Math.sin(j * 2.4) * .5 * r); b.scale.setScalar(r * (1 - u)); }); }
      else if (q.k === 'ball') { g.rotation.z = -q.d * q.age * .4; g.halo.scale.setScalar(1 + Math.sin(now * .8) * .15); if (!s.stop) burst(g.position.x, g.position.y, 3, [0xffd84a, 0xff7b2e, 0xff4a2e], 2.5); } else if (q.k === 'tornado') g.children.forEach((m, j) => { m.rotation.z = now * .4 + j; m.position.x = Math.sin(now * .25 + j * .7) * .12; });
    }
    for (const k in shots) shots[k].forEach((g, i) => { if (i >= (n[k] || 0)) g.visible = false; });
  }
  // ---------- hiệu ứng ----------
  const PN = 220, dust = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshBasicMaterial(), PN), dm = new T.Object3D(), col = new T.Color(); dust.frustumCulled = false; scene.add(dust); for (let i = 0; i < PN; i++) dust.setColorAt(i, col.set(0xffffff));
  let parts = [], now = 0, shake = 0, zoom = 12, cx = 0, cy = 1.7, yawCam = 0;
  const burst = (x, y, n, cs, sp) => { for (let i = 0; i < n && parts.length < PN; i++) { const a = Math.random() * PI * 2, b = Math.random() * 2 - 1, v = sp * (.4 + Math.random()) / 100, r = Math.sqrt(1 - b * b); parts.push({ x, y, z: .3, vx: Math.cos(a) * r * v, vy: Math.sin(a) * r * v, vz: b * v, l: 14 + Math.random() * 14, r: .035 + Math.random() * .055, c: cs[i % cs.length], g: .004 }); } };
  const starT = tex(256, 256, c => { c.translate(128, 128); for (const [r, f] of [[124, '#ffffff'], [70, '#ffffff']]) { c.fillStyle = f; c.globalAlpha = r > 100 ? .75 : 1; c.beginPath(); for (let i = 0; i < 20; i++) { const a = i * PI / 10, R = r * (i % 2 ? .38 : i % 4 ? .75 : 1); c.lineTo(Math.cos(a) * R, Math.sin(a) * R); } c.fill(); } });
  const stars = Array.from({ length: 8 }, () => { const m = new T.Sprite(new T.SpriteMaterial({ map: starT, transparent: true, depthTest: false, blending: T.AdditiveBlending })); m.visible = false; m.l = 0; scene.add(m); return m; }), rings = Array.from({ length: 5 }, () => { const m = new T.Mesh(new T.RingGeometry(.8, 1, 40), new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthTest: false })); m.visible = false; m.l = 0; scene.add(m); return m; }); let si = 0, ri = 0;
  const star = (x, y, r, c, l) => { const m = stars[si++ % 8]; m.position.set(x, y, .6); m.material.color.set(c); m.material.rotation = Math.random() * 6; m.r = r; m.l = m.m = l; }, ring = (x, y, c, flat) => { const m = rings[ri++ % 5]; m.position.set(x, y, flat ? 0 : .5); m.rotation.x = flat ? -PI / 2 : 0; m.material.color.set(c); m.l = 16; };
  // ---------- hiệu ứng của chiêu độc nhất: mỗi loại có sẵn vài bản, dùng xoay vòng ----------
  const pops = {}, decal = (map, c, w, h) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, color: c, transparent: true, depthWrite: false, side: T.DoubleSide }));
  const crescT = tex(256, 256, c => { c.fillStyle = '#fff'; c.beginPath(); c.arc(110, 128, 120, 0, PI * 2); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(62, 128, 122, 0, PI * 2); c.fill(); });
  const clawT = tex(256, 256, c => { for (let n = 0; n < 3; n++) { const y = n * 52; for (const [f, k] of [['#ff8a2e', 1], ['#fff4d0', .45]]) { c.fillStyle = f; c.beginPath(); c.moveTo(12, 14 + y); c.quadraticCurveTo(150, 34 + y, 244, 140 + y); c.quadraticCurveTo(130, 34 + y + 38 * k, 12, 14 + y); c.fill(); } } });
  const pawT = tex(128, 128, c => { c.fillStyle = '#fff'; for (const [x, y, a, b] of [[64, 84, 26, 34], [34, 36, 11, 17], [64, 26, 12, 18], [94, 36, 11, 17]]) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, PI * 2); c.fill(); } });
  const crackT = tex(512, 512, c => { c.translate(256, 256); const g = c.createRadialGradient(0, 0, 10, 0, 0, 240); g.addColorStop(0, 'rgba(255,150,50,.85)'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.fillRect(-256, -256, 512, 512); c.lineCap = c.lineJoin = 'round'; for (const [w, col] of [[16, '#1b1020'], [6, '#ffcf5c']]) for (let i = 0; i < 11; i++) { c.strokeStyle = col; c.beginPath(); c.moveTo(0, 0); for (let k = 1; k < 6; k++) { const a = i * PI * 2 / 11 + Math.sin(i * 7 + k * 5) * .22, r = k * (36 + i % 3 * 5); c.lineWidth = w * (1.15 - k * .1); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); } });
  const moonT = tex(256, 256, c => { const g = c.createRadialGradient(128, 128, 80, 128, 128, 127); g.addColorStop(0, 'rgba(255,60,80,1)'); g.addColorStop(.25, 'rgba(255,60,80,.55)'); g.addColorStop(1, 'rgba(255,60,80,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); c.fillStyle = '#ff5a5f'; c.beginPath(); c.arc(128, 128, 88, 0, PI * 2); c.fill(); c.strokeStyle = '#ffe2c8'; c.lineWidth = 5; c.stroke(); c.fillStyle = 'rgba(150,20,45,.45)'; for (const [x, y, r] of [[98, 100, 20], [155, 140, 26], [120, 170, 13], [160, 88, 11]]) { c.beginPath(); c.arc(x, y, r, 0, PI * 2); c.fill(); } });
  const flakes = (geo, cs) => { const g = new T.Group(); for (let i = 0; i < 18; i++) { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: cs[i % cs.length], transparent: true, opacity: .95, side: T.DoubleSide })); g.add(m); } return g; };
  const fly = (g, u, grav) => { const t = u * g.m; g.children.forEach((m, i) => { if (!m.v || u === 0) m.v = [(Math.random() - .5) * .16, (Math.random() - .25) * .13, (Math.random() - .3) * .1]; m.position.set(m.v[0] * t, m.v[1] * t - grav * t * t, m.v[2] * t); m.rotation.set(t * .13 + i, t * .17, i); }); };
  const MK = {
    crack: () => { const g = new T.Group(), m = decal(crackT, 0xffffff, 4.4, 3); m.rotation.x = -PI / 2; g.add(m); return g; },
    cresc: () => { const g = new T.Group(); g.add(decal(crescT, 0xffffff, 2.6, 2.6)); return g; },
    claw: () => { const g = new T.Group(); g.add(decal(clawT, 0xffffff, 1.7, 1.7)); return g; },
    paw: () => { const g = new T.Group(); g.add(decal(pawT, 0xff8fb4, .5, .5)); return g; },
    shade: () => { const g = new T.Group(); add(g, cap(.3, .75), glow(0x1a0f38, .8), [0, .95, 0], null, null, false); add(g, SP, glow(0x1a0f38, .8), [0, 1.85, 0], null, [.33, .36, .32], false); for (const z of [-.12, .12]) add(g, SP, glow(0xc9a8ff, .99), [z, 1.88, .33], [0, 0, z * 3], [.075, .035, .03], false); return g; },
    glass: () => flakes(new T.CircleGeometry(.17, 3), [0xff4a4f, 0xffe2c8, 0xff8f98]),
    petal: () => { const q = new T.CircleGeometry(.1, 10); q.scale(1, .6, 1); return flakes(q, [0xb8242f, 0xffd05c, 0xffffff]); },
    paper: () => flakes(new T.PlaneGeometry(.2, .12), [0xe2475f, 0xffd84a, 0x3f9c5a, 0xffffff]),
    blanket: () => { const g = new T.Group(); add(g, new T.SphereGeometry(.62, 22, 12, 0, PI * 2, 0, 1.75), mat('#d8c4a0', { side: T.DoubleSide }), [0, 0, 0], null, [1, 1.25, .95]); return g; },
    wrap: () => { const g = new T.Group(); for (let i = 0; i < 4; i++) add(g, tor(.42, .055, 5.6), i % 2 ? 0xffd05c : 0xb8242f, [0, .6 + i * .33, 0], [PI / 2, 0, i], null, false); return g; }
  };
  const UP = {
    crack: (g, u) => g.children[0].scale.setScalar(Math.min(1, .35 + u * 9)),
    cresc: (g, u) => { g.scale.set(g.o.d * g.o.k * (.7 + u * .5), g.o.k * (.7 + u * .5), 1); g.rotation.z = g.o.d * (g.o.r - u * g.o.w); g.position.x += g.o.d * (g.o.vx || 0); },
    claw: (g, u) => { g.scale.set(g.o.d * (.8 + u * .35), g.o.f * (.8 + u * .35), 1); }, paw: (g, u) => g.scale.setScalar(Math.min(1, .3 + u * 5)),
    shade: (g, u) => { g.scale.set(1 + u * .35, 1 - u * .15, 1); g.position.y = u * .35; }, glass: (g, u) => fly(g, u, .0022), petal: (g, u) => fly(g, u, .0008),
    paper: (g, u) => fly(g, u, .0012), blanket: (g, u, s) => { const p = s.p[g.o.i], k = Math.min(1, u * 5); g.position.set(wx(p.x), Math.max(.35, p.y / 100 + .9 + (1 - k) * 1.2), .1); g.scale.set(.7 + k * .5, 1.1 - k * .15, .7 + k * .5); },
    wrap: (g, u, s) => { const p = s.p[g.o.i]; g.position.set(wx(p.x), p.y / 100, 0); g.children.forEach((m, i) => { m.rotation.z = now * .35 + i * 1.5; }); g.scale.set(1.5 - Math.min(1, u * 4) * .5, 1, 1.5 - Math.min(1, u * 4) * .5); }
  };
  function pop(k, x, y, z, life, o) {
    const L = pops[k] || (pops[k] = []); let g = L.find(q => q.l <= 0);
    if (!g) { if (L.length < 6) { g = MK[k](); scene.add(g); L.push(g); } else g = L.reduce((a, b) => a.l < b.l ? a : b); }
    g.position.set(x, y, z); g.rotation.set(0, 0, 0); g.scale.set(1, 1, 1); g.l = g.m = life; g.o = o || {}; g.visible = true;
    g.traverse(m => { if (m.material && g.o.c !== undefined) m.material.color.set(g.o.c); });
  }
  function drawPops(s) {
    for (const k in pops) for (const g of pops[k]) {
      g.visible = g.l > 0; if (!g.visible) continue; const u = 1 - g.l / g.m, a = Math.min(1, g.l / (g.m * .45)); UP[k](g, u, s);
      if (k !== 'wrap' && k !== 'blanket') g.traverse(m => { if (m.material) { if (m.userData.b === undefined) m.userData.b = m.material.opacity; m.material.opacity = m.userData.b * a; } }); if (s.flash < 0) g.l--;
    }
  }
  function uniqueFx(t, i, x, y, e) { // sự kiện: [loại, người, x, hướng hoặc độ cao]
    const X = wx(x), d = y;
    if (t === 'quake') { pop('crack', X + d * .3, .025, .2, 95); ring(X, .05, 0xff9a3c, 1); burst(X, .15, 34, [0x8b7a78, 0xff9a3c, 0xd8c3b4], 12); shake = .2; }
    else if (t === 'vanish') { pop('shade', X, 0, 0, 34); burst(X, 1.2, 34, [0x8d7bff, 0x4a2f94, 0x1b1826], 6); }
    else if (t === 'appear') { burst(X, 1.2, 30, [0x8d7bff, 0x4a2f94, 0x1b1826], 8); ring(X, 1.2, 0x8d7bff); }
    else if (t === 'moonkick') { pop('cresc', X + d * .35, 1.7, .5, 26, { d, k: 1.15, c: 0xffa6c8, r: -.5, w: -1.3 }); for (let n = 0; n < 3; n++) pop('paw', X + d * (.25 + n * .42), .9 + n * .75, -.4, 34 + n * 9); burst(X, .3, 16, [0xff8fb4, 0xffffff], 7); }
    else if (t === 'splash') { ring(X, .05, 0x7dff5a, 1); burst(X, .15, 34, [0x7dff5a, 0xd8ff9a, 0x4fe0d0, 0xdffcf4], 10); shake = .06; }
    else if (t === 'bounce') { ring(X, .05, 0xffd84a, 1); star(X, .2, .9, 0xff9a3c, 8); burst(X, .1, 14, [0xffd84a, 0xff7b2e], 8); }
    else if (t === 'claw') { pop('claw', X + d * .95, 1.45, .55, 24, { d, f: e[4] % 2 ? -1 : 1 }); burst(X + d * .9, 1.4, 6, [0xff9a3c, 0xfff0c8], 7); }
    else if (t === 'giftpop') { pop('paper', X, y / 100, .3, 60); star(X, y / 100, 1.5, 0xffd84a, 10); burst(X, y / 100, 26, [0xe2475f, 0xffd84a, 0x3f9c5a, 0xffffff], 9); }
    else if (t === 'boxland') { pop('paper', X, .3, .5, 55); ring(X, .05, 0xffd84a, 1); burst(X, .15, 34, [0xd3222e, 0xffd84a, 0xffffff], 12); shake = .2; }
    else if (t === 'blanket') { pop('blanket', X, 1, .1, 42, { i }); burst(X, y / 100, 18, [0xd8c4a0, 0xf1e6cc, 0xffffff], 6); }
    else if (t === 'bind') { pop('wrap', X, 0, 0, 30, { i }); pop('petal', X, y / 100, .3, 60); }
    else if (t === 'shield') { ring(X, y / 100, 0xff4a4f); burst(X, y / 100, 14, [0xff4a4f, 0xffe2c8], 7); }
    else if (t === 'counter') { pop('glass', X, 1.4, .3, 55); ring(X, 1.4, 0xffe2c8); star(X, 1.4, 2.4, 0xff5a5f, 14); shake = .16; }
  }
  function event(e, s) {
    R2.event(e, s); R2.clearFx(); const [t, i, x, y] = e, X = wx(x), Y = y / 100; uniqueFx(t, i, x, y, e);
    if (t === 'light' || t === 'heavy' || t === 'throw') { const b = t !== 'light'; star(X, Y, b ? 1.7 : 1, 0xffd84a, b ? 12 : 8); burst(X, Y, b ? 22 : 10, [0xffffff, 0xffe04a, 0xff7b2e], b ? 11 : 7); if (b) ring(X, Y, 0xffffff); shake = Math.max(shake, b ? .13 : .05); }
    else if (t === 'block') { star(X, Y, .8, 0x5ab4ff, 8); burst(X, Y, 8, [0xbfe9ff, 0x5ab4ff], 6); } else if (t === 'clash' || t === 'reflect') { burst(X, Y, 22, [0xffffff, 0xb9fff4, 0xffd05c], 10); ring(X, Y, 0xb9fff4); shake = .08; }
    else if (t === 'boom') shake = .11; else if (t === 'thud' || t === 'land') { const b = t === 'thud', a = wx(s.p[i].x); burst(a, .08, b ? 16 : 5, [0xd8c3b4, 0xa58d84], b ? 6 : 3); if (b) { shake = .08; ring(a, .03, 0xd8c3b4, 1); } } else if (t === 'ko') shake = .24;
  }
  const dark = new T.Mesh(new T.PlaneGeometry(60, 30), new T.MeshBasicMaterial({ color: 0x0c041e, transparent: true, opacity: 0, depthWrite: false })); dark.position.set(0, 5, -1.1); scene.add(dark);
  const rays = grp(scene); for (let i = 0; i < 14; i++) { const m = new T.Mesh(new T.ConeGeometry(.28, 5, 3), glow(0xffffff, .75)); m.position.y = -2.5; const h = grp(rays); h.rotation.z = i * PI / 7; h.add(m); } rays.position.z = -.9; rays.visible = false;
  const slots = [0, 1].map(() => ({ cache: {}, f: null, rib: null, extra: null }));
  function extras(k) { // ruy băng, bóng tối, gió, vệt gậy
    const v = slots[k]; v.extra = grp(scene); v.rib = Array.from({ length: 26 }, () => add(v.extra, SP, 0xffffff, [0, 0, 0], null, [.085, .1, .05])); v.dark = Array.from({ length: 12 }, (_, i) => add(v.extra, SP, glow(i % 2 ? 0x120a26 : 0x4a2f94, .8), [0, 0, 0], null, [.5, .5, .5], false)); v.wind = Array.from({ length: 6 }, (_, i) => add(v.extra, tor(1 + i % 3 * .14, .035, 4), glow(i % 2 ? 0xffffff : 0xdcb283), [0, 0, 0], [PI / 2, 0, 0], null, false)); v.moon = decal(moonT, 0xffffff, 3.6, 3.6); v.extra.add(v.moon); v.arc = add(v.extra, new T.RingGeometry(1.25, 1.65, 32, 1, -.9, 1.9), new T.MeshBasicMaterial({ color: 0xfff0be, transparent: true, opacity: .75, side: T.DoubleSide }), [0, 0, 0], null, null, false);
  }
  // ---------- ăn mừng chiến thắng: đồ vật riêng của từng võ sĩ bay quanh người thắng ----------
  const cheers = {}; function mkProp(k) {
    if (k === 'ghost') { const g = MK.shade(), r = grp(scene); g.scale.setScalar(.5); g.position.y = -.5; r.add(g); return r; }
    if (k === 'paw') { const g = MK.paw(); g.children[0].material.color.set(0xff9a3c); scene.add(g); return g; }
    if (k === 'bow') { const g = grp(scene); for (const q of [-1, 1]) add(g, SP, 0xb8242f, [q * .17, 0, 0], [0, 0, q * .4], [.17, .12, .08]); add(g, SP, 0xffd05c, [0, 0, .03], null, [.08, .08, .08]); return g; }
    return mkShot(k);
  }
  function drawWin(s) {
    for (const k in cheers) cheers[k].forEach(g => { g.visible = false; });
    for (const p of s.p) if (p.st === 'win') {
      const w = WIN[CH[p.c].id], X = wx(p.x), L = cheers[w.k] || (cheers[w.k] = Array.from({ length: 9 }, () => mkProp(w.k)));
      L.forEach((g, j) => {
        const [x, y, z, k] = winAt(w.go, j, 9, p.sf), t = p.sf + j * 9; g.visible = k > .01; g.position.set(X + x, y, z); g.scale.setScalar(Math.max(.01, k * .75));
        if (w.k === 'chat') g.rotation.set(0, 0, Math.sin(t * .1) * .15); else if (w.k === 'ghost' || w.k === 'vee') g.rotation.set(0, Math.sin(t * .06) * .4, Math.sin(t * .08) * .2); else if (w.k === 'paw') g.rotation.set(0, 0, Math.sin(t * .1) * .5); else g.rotation.set(0, t * .05, (j % 2 ? 1 : -1) * t * .045);
      });
      if (p.sf % 7 === 1) burst(X + (Math.random() - .5) * 4, 2.3 + Math.random() * 1.1, 10, w.cs, 5);
      if (p.sf === 2) { ring(X, .05, w.cs[0], 1); star(X, 1.4, 2.6, w.cs[0], 16); for (const d of [-1, 1]) burst(X + d * 1.6, .3, 26, w.cs, 13); }
    }
  }
  const RAISED = new Set(['vsign', 'cheer', 'spin']);
  function drawFighter(s, i) {
    const p = s.p[i], v = slots[i]; if (!v.extra) extras(i); const key = p.c + '_' + skin[i], f = v.cache[key] || (v.cache[key] = build(p.c, skin[i])); if (v.f !== f) { if (v.f) scene.remove(v.f.root); v.f = f; f.a = f.yaw = null; scene.add(f.root); }
    const m = p.st === 'atk' ? CH[p.c].mv[p.mv] : null, on = m && p.sf >= m.s && p.sf < m.s + m.a, won = p.st === 'win' && WIN[CH[p.c].id], up = won && won.up || (m && RAISED.has(m.pose) && p.sf < m.s + m.a + 5 && p.sf >= m.s - 2);
    let [q, k] = poseOf(p); if (up) { q = q.slice(); q[1] = q[3] = 2.35; q[2] = q[4] = 2.9; }
    if (!f.a) f.a = q.slice(); const kk = s.stop && s.flash < 0 ? 0 : k; for (let n = 0; n < 10; n++) f.a[n] += (q[n] - f.a[n]) * kk;
    const turn = p.st === 'win' ? 1.35 : up ? .85 : m ? .16 : p.st === 'hit' || p.st === 'knock' ? .3 : .45, ty = p.dir > 0 ? -turn : -PI + turn; if (f.yaw === null) f.yaw = ty; f.yaw += (ty - f.yaw) * .22; f.raise += ((up ? .75 : 0) - f.raise) * .3;
    const X = wx(p.x) + (s.stop && s.flash < 0 && p.st === 'hit' ? (now % 2 ? .05 : -.05) : 0), Y = p.y / 100 + (won ? winHop(p) : 0), mood = ['hit', 'knock', 'down'].includes(p.st) ? 'hurt' : p.st === 'atk' || p.st === 'win' ? 'yell' : 'ok';
    pose(f, f.a, X, Y, p.dir, { mood, alpha: m && m.ghost && on ? .4 : 0, spin: m && m.pose === 'spin' && on ? p.sf * .6 : won && won.spin ? p.sf * won.spin : 0, vee: CH[p.c].id === 'moon' && (up || p.st === 'win') }); f.root.visible = !(p.inv && now % 6 < 2) && !(m && m.tele && p.sf >= m.van[0] && p.sf < m.van[1]);
    v.moon.visible = !!(m && m.ctr && on); if (v.moon.visible) { const k = Math.min(1, (p.sf - m.s + 2) / 6); v.moon.scale.setScalar(k * (1 + Math.sin(now * .3) * .03)); v.moon.position.set(X, 1.45, -.75); v.moon.rotation.z = now * .01; }
    if (m && on && !s.stop && m.pose === 'moonkick') burst(X + p.dir * .5, Y + 1.7, 3, [0xff8fb4, 0xffffff, 0xffd6e6], 3);
    const cut = !!(m && on && (m.pose === 'slash' || m.fx === 'riposte' || m.str && !m.fx)), up2 = m && (m.lift || m.pose === 'high'); if (cut && v.cut !== p.mv) pop('cresc', X + p.dir * .45, m.str ? 1.4 : 1.35, .5, m.str && !m.end ? 12 : 18, { d: p.dir, k: m.str ? m.end ? .95 : .7 : 1, c: m.str ? LOOK[CH[p.c].id].col : m.fx ? 0xff5a5f : 0xa08bff, r: up2 ? -.5 : .5, w: up2 ? -1.1 : 1, vx: .02 }); v.cut = cut && p.mv;
    if (m && m.ghost && on && !s.stop) burst(X, Y + 1.1, 4, [0x8d7bff, 0x4a2f94, 0x1b1826], 4);
    const rb = !!m && m.fx === 'ribbon' && p.sf >= m.s - 2 && p.sf < m.s + m.a + 6, rk = rb ? Math.min(1, (p.sf - m.s + 4) / 5) : 0; if (rb) { f.root.updateMatrixWorld(true); f.aF.h.getWorldPosition(dm.position); const hx = dm.position.x, hy = dm.position.y; const o = s.p[1 - i], len = m.len ? Math.min(m.len * rk, o.st === 'hit' ? Math.abs(wx(o.x) - hx) : 9) : 2.5 * rk; v.rib.forEach((b, n) => { b.material = mat(!m.len ? 0xffffff : n % 6 < 3 ? 0xb8242f : 0xffd05c); }); v.rib.forEach((b, n) => b.position.set(hx + p.dir * n / 25 * len, hy + Math.sin(n * .5 - now * .6) * .013 * n, .2 + Math.cos(n * .5 - now * .6) * .012 * n)); } v.rib.forEach(b => { b.visible = rb; });
    const dk = !!m && m.fx === 'dark' && on; v.dark.forEach((b, n) => { b.visible = dk; if (dk) b.position.set(X + p.dir * ((now * 7 + n * 47) % 400) / 100, 1.1 + Math.sin(n * 2 + now * .2) * .75, Math.cos(n * 3) * .5); });
    const wd = !!m && m.fx === 'wind' && on; v.wind.forEach((b, n) => { b.visible = wd; if (wd) { b.position.set(X, .3 + n * .42, 0); b.rotation.z = -now * .5 - n; } });
    v.arc.visible = !!(m && m.pose === 'swing' && on); if (v.arc.visible) { v.arc.position.set(X, Y + 1.4, .3); v.arc.rotation.y = p.dir > 0 ? 0 : PI; }
  }
  // ---------- khung hình ----------
  let W = 0, H = 0, ratio = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2), slow = 0, lastT = 0;
  function size() { const c = gl.domElement, w = c.clientWidth || 1280, h = c.clientHeight || 720; if (w === W && h === H) return; W = w; H = h; gl.setPixelRatio(ratio); gl.setSize(w, h, false); }
  function adapt() { const t = performance.now(), d = t - lastT; lastT = t; if (d > 200) return; slow = slow * .98 + (d > 21 ? 1 : 0) * .02; if (slow > .6) { slow = 0; if (ratio > 1) { ratio = Math.max(1, ratio - .5); W = 0; } else if (gl.shadowMap.enabled && sun.shadow.mapSize.x > 512) { sun.shadow.mapSize.set(512, 512); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } else if (ratio > .6) { ratio -= .2; W = 0; } } }
  const V = new T.Vector3();
  function draw(c, s, o) {
    const vo = o.view, hold = vo && vo.hold; if (!hold) now++; size(); adapt(); setStage(o.stage); const [a, b] = s.p, fl = s.flash >= 0;
    if (!hold) { drawFighter(s, 0); drawFighter(s, 1); drawShots(s); drawPops(s); drawWin(s); }
    if (slots[1].f) { if (vo && vo.solo) slots[1].f.root.visible = false; slots[1].extra.visible = !(vo && vo.solo); }
    dark.material.opacity += ((fl ? .82 : 0) - dark.material.opacity) * .3; dark.visible = dark.material.opacity > .01; rays.visible = fl; if (fl) { const p = s.p[s.flash]; rays.position.x = wx(p.x); rays.position.y = 1.4; rays.rotation.z += .04; rays.children.forEach((h, i) => h.children[0].material.color.set(i % 2 ? LOOK[CH[p.c].id].col : 0xffffff)); }
    // máy quay: bám giữa hai võ sĩ, lại gần khi áp sát, cận cảnh khi tung siêu chiêu / K.O.
    const gap = Math.abs(a.x - b.x) / 100, koz = s.ph === 'ko' && s.t < 70, won = s.ph === 'ko' && s.t > 105 && s.win >= 0 || s.ph === 'over' && s.win >= 0; let vw = Math.min(12.8, Math.max(8.2, gap + 4.2)), tx = (wx(a.x) + wx(b.x)) / 2, ty = vw * .5625 * .5 - .42 + Math.max(a.y, b.y) / 100 * .25;
    if (fl) { vw = 6; tx = wx(s.p[s.flash].x) + s.p[s.flash].dir * .5; ty = 1.5; } else if (koz) { vw = Math.min(vw, 7.2); ty = 1.55; } else if (won) { vw = 6.2; tx = wx(s.p[s.win].x); ty = 1.55; }
    const L = Math.max(0, 8.9 - vw / 2); tx = Math.max(-L, Math.min(L, tx)); const e = fl ? .2 : .1; zoom += (vw - zoom) * e; cx += (tx - cx) * (fl ? .2 : .16); cy += (ty - cy) * e; yawCam += ((fl ? -s.p[s.flash].dir * .28 : koz ? .22 : 0) - yawCam) * .1;
    if (vo) return drawView(c, s, vo, hold); if (cam.view && cam.view.enabled) { cam.clearViewOffset(); dark.position.set(0, 5, -1.1); dark.rotation.y = rays.rotation.y = 0; rays.position.z = -.9; }
    const D = zoom / 2 / Math.tan(15 * PI / 180) / (16 / 9), sx = (Math.random() - .5) * shake, sy = (Math.random() - .5) * shake; shake *= .86; cam.position.set(cx + Math.sin(yawCam) * D + sx, cy + .35 + sy, Math.cos(yawCam) * D); cam.lookAt(cx + sx, cy + sy, 0);
    sun.position.set(cx + 3.5, 9, 7); sun.target.position.set(cx, .5, 0);
    drawDust();
    gl.render(scene, cam); c.clearRect(0, 0, 1280, 720); let tag = null; if (o.tags && s.ph === 'intro') { V.set(wx(s.p[o.me].x), 3.05, 0).project(cam); tag = [(V.x + 1) * 640, (1 - V.y) * 360]; } R2.overlay(c, s, o, tag);
  }
  function drawDust() {
    parts = parts.filter(q => (q.l -= 1) > 0); parts.forEach((q, i) => { q.x += q.vx; q.y += q.vy; q.z += q.vz; q.vy -= q.g; dm.position.set(q.x, Math.max(.03, q.y), q.z); dm.scale.setScalar(q.r * Math.min(1, q.l / 10)); dm.updateMatrix(); dust.setMatrixAt(i, dm.matrix); dust.setColorAt(i, col.set(q.c)); }); dust.count = parts.length; dust.instanceMatrix.needsUpdate = true; dust.instanceColor.needsUpdate = true;
    for (const m of stars) { m.visible = m.l-- > 0; if (m.visible) { m.scale.setScalar(m.r * (1.25 - m.l / m.m * .5)); m.material.opacity = Math.min(1, m.l / 5); } } for (const m of rings) { m.visible = m.l-- > 0; if (m.visible) { m.scale.setScalar(.3 + (16 - m.l) * .1); m.material.opacity = m.l / 18; } }
  }
  // màn Thông tin võ sĩ: máy quay xoay quanh nhân vật, đẩy hình sang nửa trái, không vẽ thanh máu
  const eye = { w: 0, x: 0, y: 1.3 };
  function drawView(c, s, v, hold) {
    const [a, b] = s.p, gap = v.solo ? 0 : Math.abs(a.x - b.x) / 100, top = Math.max(a.y, v.solo ? 0 : b.y) / 100;
    const w = Math.min(17, v.solo ? 7.2 : Math.max(8.4, (gap + 2.6) / .5)) + top * .8, x = v.solo ? wx(a.x) : (wx(a.x) + wx(b.x)) / 2, e = eye.w ? .1 : 1;
    eye.w += (w - eye.w) * e; eye.x += (x - eye.x) * e; eye.y += (1.25 + top * .35 - eye.y) * e;
    const D = eye.w / v.zoom / 2 / Math.tan(15 * PI / 180) / (16 / 9), sx = (Math.random() - .5) * shake, sy = (Math.random() - .5) * shake, sn = Math.sin(v.yaw), cs = Math.cos(v.yaw); if (!hold) shake *= .86;
    cam.setViewOffset(1280, 720, 320, 0, 1280, 720); cam.position.set(eye.x + sn * D + sx, eye.y + .55 + sy, cs * D); cam.lookAt(eye.x + sx, eye.y + sy, 0);
    dark.position.set(eye.x - sn * 1.6, 5, -cs * 1.6); dark.rotation.y = rays.rotation.y = v.yaw; if (s.flash >= 0) { rays.position.x = wx(s.p[s.flash].x) - sn * 1.2; rays.position.z = -cs * 1.2; }
    sun.position.set(eye.x + 3.5, 9, 7); sun.target.position.set(eye.x, .5, 0); if (!hold) drawDust();
    gl.render(scene, cam); c.clearRect(0, 0, 1280, 720);
  }
  // ---------- chân dung ở màn hình chọn ----------
  const faces = []; function portrait(cv, ci, sk) {
    const key = ci + '_' + (sk || 0); if (!faces[key]) { const tall = CH[ci].id === 'nhatminh' || lookOf(ci, sk).hat, sc = new T.Scene(), f = build(ci, sk), k = new T.PerspectiveCamera(24, 1.2, .1, 20), l = new T.DirectionalLight(0xffffff, 2.6), id = CH[ci].id; sc.background = new T.Color(LOOK[id].col).lerp(new T.Color(0x2a1438), .3); l.position.set(2, 3, 4); sc.add(new T.HemisphereLight(0xffffff, 0x80607a, 1.7), l, f.root); f.yaw = -1.05; pose(f, [0, .15, .5, .15, .5, 0, 0, 0, 0, 0], 0, 0, 1, { mood: 'ok' }); const y = f.root.position.y + 1.2 + (tall ? .14 : 0); k.position.set(0, y + .05, tall ? 4 : 3.4); k.lookAt(0, y - .02, 0); gl.setPixelRatio(1); gl.setSize(360, 300, false); gl.render(sc, k); const c = document.createElement('canvas'); c.width = 360; c.height = 300; c.getContext('2d').drawImage(gl.domElement, 0, 0); faces[key] = c; W = 0; }
    cv.getContext('2d').drawImage(faces[key], 0, 0, cv.width, cv.height);
  }
  function reset() { R2.reset(); parts = []; for (const k in pops) for (const g of pops[k]) { g.l = 0; g.visible = false; } shake = 0; cx = 0; zoom = 12; slots.forEach(v => { if (v.f) v.f.a = v.f.yaw = null; }); }
  G.Render = { draw, event, reset, portrait, LOOK, skins: R2.skins, dress: R2.dress, is3d: true, get info() { return { calls: gl.info.render.calls, tris: gl.info.render.triangles, geos: gl.info.memory.geometries, ratio }; } };
})(window);
