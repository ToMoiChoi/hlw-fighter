// Bộ vẽ 3D: máy quay và vẽ trọn một khung hình từ các phần trong js/ve-3d/. Chỉ đọc trạng thái, không đụng luật đánh
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    mauCua, tt, T, R2, CH, LOOK, lookOf, PI, gl, coarse, wx, glow, grp, build, pose, scene, cam, sun,
    setStage, coSan, drawShots, pops, pop, MK, drawPops, event, slots, drawWin, drawFighter, drawDust
  } = G.Ve3;

  let zoom = 12,
    cx = 0,
    cy = 1.7,
    yawCam = 0;

  const dark = new T.Mesh(
    new T.PlaneGeometry(60, 30),
    new T.MeshBasicMaterial({ color: 0x0c041e, transparent: true, opacity: 0, depthWrite: false })
  );
  dark.position.set(0, 5, -1.1);
  scene.add(dark);
  const rays = grp(scene);
  for (let i = 0; i < 14; i++) {
    const m = new T.Mesh(new T.ConeGeometry(0.28, 5, 3), glow(0xffffff, 0.75));
    m.position.y = -2.5;
    const h = grp(rays);
    h.rotation.z = (i * PI) / 7;
    h.add(m);
  }
  rays.position.z = -0.9;
  rays.visible = false;
  // ---------- khung hình ----------
  let W = 0,
    H = 0,
    ratio = coarse ? 1.5 : Math.min(2, Math.max(devicePixelRatio || 1, 1.5)), // điện thoại vẽ ít điểm ảnh cho đỡ nóng; máy yếu thì adapt() tự hạ
    slow = 0,
    lastT = 0,
    tb = 0, // thời gian trung bình một khung hình (ms)
    tbDau = 0, // trung bình lúc bắt đầu phải hạ
    khoa = false; // thôi tự hạ
  const netNhat = ratio,
    netThap = coarse ? 1 : 0.6, // màn điện thoại nhỏ, dưới 1 là nhoè hẳn
    doRung = coarse ? 0.5 : 1; // cầm tay thì rung nhẹ thôi cho đỡ chóng mặt
  // Khung hình không phải lúc nào cũng 16:9: điện thoại cầm ngang tràn ra hai bên, cầm dọc thì cao hơn.
  // rong: bề ngang thấy được so với khung 16:9 cùng chiều cao; ti: tỉ lệ ngang/dọc, không quá 16:9
  let rong = 1,
    ti = 16 / 9;
  const ongKinh = m => {
    m.aspect = W / H;
    m.fov = (Math.atan((Math.tan((15 * PI) / 180) * 16) / 9 / ti) * 360) / PI;
    m.updateProjectionMatrix();
  };
  let quaDaChinh = false;
  function size() {
    const c = gl.domElement,
      w = c.clientWidth || 1280,
      h = c.clientHeight || 720;
    if (w === W && h === H) return;
    W = w;
    H = h;
    rong = Math.max(1, w / h / (16 / 9));
    ti = Math.min(16 / 9, w / h);
    if (ti > 1.75) ti = 16 / 9; // lệch do làm tròn điểm ảnh
    G.Ve2.tt.cao = Math.round(1280 / ti);
    G.Ve2.tt.chu = ti < 1.6 ? 1.6 : 1;
    ongKinh(cam);
    if (G.Ve3.qua) ongKinh(G.Ve3.qua.cam);
    gl.setPixelRatio(ratio);
    gl.setSize(w, h, false);
  }
  // Xoá lớp chữ, đổi luôn chiều cao cho khớp khung hình
  function xoa(c) {
    const cao = G.Ve2.tt.cao;
    if (c.canvas.height !== cao) c.canvas.height = cao;
    c.clearRect(0, 0, 1280, cao);
  }
  function adapt() {
    const t = performance.now(),
      d = t - lastT;
    lastT = t;
    if (khoa || d > 200) return;
    tb = tb ? tb * 0.95 + d * 0.05 : d;
    slow = slow * 0.98 + (d > 21 ? 1 : 0) * 0.02;
    if (slow <= 0.6) return;
    slow = 0;
    if (!tbDau) tbDau = tb;
    if (ratio > 1) {
      ratio = Math.max(1, ratio - 0.5);
      W = 0;
    } else if (tb > tbDau * 0.9) {
      // bớt điểm ảnh rồi mà không nhanh hơn: máy đang bị giới hạn 30 hình/giây (tiết kiệm pin), hạ nữa chỉ xấu thêm
      ratio = netNhat;
      W = 0;
      khoa = true;
    } else if (gl.shadowMap.enabled && sun.shadow.mapSize.x > 512) {
      sun.shadow.mapSize.set(512, 512);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
    } else if (ratio > netThap) {
      ratio = Math.max(netThap, ratio - 0.2);
      W = 0;
    }
  }
  // Dựng dần sân và võ sĩ còn thiếu cho trận s, mỗi lần gọi một món. Trả về số món còn lại, 0 là xong.
  // Lần gọi đầu chưa dựng gì để màn loading kịp hiện ra
  // nong = nạp sẵn luôn hiệu ứng của trận này (không cần cho trận nền ở trang chủ)
  let moi = 1;
  const daNong = new Set();
  function chuanBi(s, san, nong) {
    const viec = [];
    if (!coSan(san)) viec.push(() => setStage(san));
    s.p.forEach((p, i) => {
      const k = p.c + '_' + R2.skin[i],
        kho = slots[i].cache;
      if (!kho[k]) viec.push(() => (kho[k] = build(p.c, R2.skin[i])));
    });
    const khoa = [san, ...s.p.map((p, i) => p.c + '_' + R2.skin[i])].join();
    if (nong && !daNong.has(khoa))
      viec.push(() => {
        daNong.add(khoa);
        lamNong(s, san);
      });
    if (!viec.length) moi = 1;
    else if (moi) moi = 0;
    else {
      viec[0]();
      lastT = 0; // khung hình này chậm do dựng hình, không tính là máy yếu
    }
    return viec.length;
  }
  // Vẽ thử một lần mọi thứ có thể hiện ra trong trận (đạn, tia lửa, vệt chém, mặt đau, lúc tàng hình…).
  // Card đồ hoạ chỉ nạp một món khi nó được vẽ lần đầu; không làm trước thì combo đầu tiên bị khựng
  function lamNong(s, san) {
    setStage(san);
    const pr = [],
      them = (o, k) => pr.push({ o, k, x: 850, y: 100, vx: 1, vy: 0, d: 1, age: 9, life: 60 });
    s.p.forEach((p, i) => {
      for (const m of Object.values(CH[p.c].mv))
        for (const q of [...(m.spawn || []), ...(m.dap || []), ...(m.spawn || []).flatMap(v => v.con || [])]) {
          them(i, q.k);
          if (q.k === 'flask') them(i, 'pool'); // bình vỡ ra thành vũng
        }
    });
    G.Ve3.nongChieu(s);
    const thu = Object.assign({}, s, { pr, stop: 1, flash: -1 });
    drawFighter(thu, 0);
    drawFighter(thu, 1);
    drawShots(thu);
    G.Ve3.mungSan(thu);
    for (const k in MK) if (!pops[k]) pop(k, 0, 1, 0, 1);
    drawDust();
    const cu = [];
    const hien = g => {
      if (g.userData.bg !== undefined && !g.visible) return; // sân khác
      cu.push([g, g.visible, g.frustumCulled]);
      g.visible = true;
      g.frustumCulled = false;
      if (g.isInstancedMesh && !g.count) g.count = 1;
      g.children.forEach(hien);
    };
    scene.children.forEach(hien);
    size();
    gl.render(scene, cam);
    // võ sĩ mờ đi khi lướt xuyên người dùng chất liệu trong suốt, phải nạp riêng
    s.p.forEach((p, i) => {
      if (Object.values(CH[p.c].mv).some(m => m.ghost)) pose(slots[i].f, slots[i].f.a, 0, 0, 1, { mood: 'ok', alpha: 0.4 });
    });
    gl.render(scene, cam);
    for (const [g, v, f] of cu) {
      g.visible = v;
      g.frustumCulled = f;
    }
    reset();
  }
  const V = new T.Vector3();
  function draw(c, s, o) {
    const vo = o.view,
      hold = vo && vo.hold;
    // máy vẽ không kịp 60 hình/giây thì chạy bù phần chuyển động cho khớp với luật
    const nhip = hold ? 1 : Math.min(4, o.nhip || 1),
      bu = e => 1 - Math.pow(1 - e, nhip);
    veCho();
    size();
    if (o.nghi) lastT = 0; // cố ý vẽ thưa, không tính là máy yếu
    else adapt();
    setStage(o.stage);
    const [a, b] = s.p,
      fl = s.flash >= 0;
    if (!hold)
      for (let n = 0; n < nhip; n++) {
        tt.now++;
        drawFighter(s, 0);
        drawFighter(s, 1);
        drawShots(s);
        drawPops(s);
        drawWin(s);
        if (n) drawDust(); // lần còn lại ở dưới
      }
    if (slots[1].f) {
      if (vo && vo.solo) slots[1].f.root.visible = false;
      slots[1].extra.visible = !(vo && vo.solo);
    }
    dark.material.opacity += ((fl ? 0.82 : 0) - dark.material.opacity) * 0.3;
    dark.visible = dark.material.opacity > 0.01;
    rays.visible = fl;
    if (fl) {
      const p = s.p[s.flash];
      rays.position.x = wx(p.x);
      rays.position.y = 1.4;
      rays.rotation.z += 0.04;
      rays.children.forEach((h, i) =>
        h.children[0].material.color.set(i % 2 ? mauCua(s, s.flash) : 0xffffff)
      );
    }
    // máy quay: bám giữa hai võ sĩ, lại gần khi áp sát, cận cảnh khi tung siêu chiêu / K.O.
    const gap = Math.abs(a.x - b.x) / 100,
      koz = s.ph === 'ko' && s.t < 70,
      won = (s.ph === 'ko' && s.t > 105 && s.win >= 0) || (s.ph === 'over' && s.win >= 0);
    const dung = ti < 1.6; // cầm dọc: khung cao hơn nên lại gần được nhiều hơn mà nhảy vẫn không khuất
    let vw = Math.min(12.8, Math.max(dung ? 6.4 : 8.2, gap + (dung ? 3 : 4.2))),
      tx = (wx(a.x) + wx(b.x)) / 2,
      ty = (vw / ti) * 0.5 - (dung ? 0.85 : 0.42) + (Math.max(a.y, b.y) / 100) * 0.25;
    if (fl) {
      vw = 6;
      tx = wx(s.p[s.flash].x) + s.p[s.flash].dir * 0.5;
      ty = 1.5;
    } else if (koz) {
      vw = Math.min(vw, 7.2);
      ty = 1.55;
    } else if (won) {
      vw = 6.2;
      tx = wx(s.p[s.win].x);
      ty = 1.55;
    }
    const L = Math.max(0, 8.9 - vw / 2);
    tx = Math.max(-L, Math.min(L, tx));
    const e = bu(fl ? 0.2 : 0.1);
    zoom += (vw - zoom) * e;
    cx += (tx - cx) * bu(fl ? 0.2 : 0.16);
    cy += (ty - cy) * e;
    yawCam += ((fl ? -s.p[s.flash].dir * 0.28 : koz ? 0.22 : 0) - yawCam) * bu(0.1);
    if (vo) return drawView(c, s, vo, hold);
    if (cam.view && cam.view.enabled) {
      cam.clearViewOffset();
      dark.position.set(0, 5, -1.1);
      dark.rotation.y = rays.rotation.y = 0;
      rays.position.z = -0.9;
    }
    const D = zoom / 2 / Math.tan((15 * PI) / 180) / (16 / 9),
      sx = (Math.random() - 0.5) * tt.shake * doRung,
      sy = (Math.random() - 0.5) * tt.shake * doRung;
    tt.shake *= Math.pow(0.86, nhip); // tắt theo thời gian, máy chậm không bị rung lâu hơn
    cam.position.set(cx + Math.sin(yawCam) * D + sx, cy + 0.35 + sy, Math.cos(yawCam) * D);
    cam.lookAt(cx + sx, cy + sy, 0);
    sun.position.set(cx + 3.5, 9, 7);
    sun.target.position.set(cx, 0.5, 0);
    drawDust();
    gl.render(scene, cam);
    xoa(c);
    let tag = null;
    if (o.tags && s.ph === 'intro') {
      V.set(wx(s.p[o.me].x), 3.05, 0).project(cam);
      tag = [(V.x * rong + 1) * 640, ((1 - V.y) * G.Ve2.tt.cao) / 2];
    }
    R2.overlay(c, s, o, tag);
  }
  // màn Thông tin võ sĩ: máy quay xoay quanh nhân vật, đẩy hình sang nửa trái, không vẽ thanh máu
  const eye = { w: 0, x: 0, y: 1.3 };
  function drawView(c, s, v, hold) {
    const [a, b] = s.p,
      gap = v.solo ? 0 : Math.abs(a.x - b.x) / 100,
      top = Math.max(a.y, v.solo ? 0 : b.y) / 100;
    const w = Math.min(17, v.solo ? 7.2 : Math.max(8.4, (gap + 2.6) / 0.5)) + top * 0.8,
      x = v.solo ? wx(a.x) : (wx(a.x) + wx(b.x)) / 2,
      e = eye.w ? 0.1 : 1;
    eye.w += (w - eye.w) * e;
    eye.x += (x - eye.x) * e;
    eye.y += (1.25 + top * 0.35 - eye.y) * e;
    const D = (eye.w * (ti < 1.6 ? 0.72 : 1)) / v.zoom / 2 / Math.tan((15 * PI) / 180) / (16 / 9),
      sx = (Math.random() - 0.5) * tt.shake * doRung,
      sy = (Math.random() - 0.5) * tt.shake * doRung,
      sn = Math.sin(v.yaw),
      cs = Math.cos(v.yaw);
    if (!hold) tt.shake *= 0.86;
    // máy ngang: đẩy nhân vật sang nửa trái, chừa nửa phải cho chữ; máy dọc: chữ nằm dưới nên để giữa
    if (ti < 1.6) cam.clearViewOffset();
    else cam.setViewOffset(1280, 720, 320, 0, 1280, 720);
    cam.position.set(eye.x + sn * D + sx, eye.y + 0.55 + sy, cs * D);
    cam.lookAt(eye.x + sx, eye.y + sy, 0);
    dark.position.set(eye.x - sn * 1.6, 5, -cs * 1.6);
    dark.rotation.y = rays.rotation.y = v.yaw;
    if (s.flash >= 0) {
      rays.position.x = wx(s.p[s.flash].x) - sn * 1.2;
      rays.position.z = -cs * 1.2;
    }
    sun.position.set(eye.x + 3.5, 9, 7);
    sun.target.position.set(eye.x, 0.5, 0);
    if (!hold) drawDust();
    gl.render(scene, cam);
    xoa(c);
  }
  // ---------- chân dung ở màn hình chọn ----------
  const faces = [];
  // Chưa có ảnh thì tô màu nền rồi xếp hàng, mỗi khung hình vẽ một người để màn chọn không bị đứng
  let cho = [];
  function portrait(cv, ci, sk) {
    const key = ci + '_' + (sk || 0);
    cv.can = key;
    if (faces[key] || !cv.isConnected) return veMat(cv, ci, sk, key);
    const x = cv.getContext('2d');
    x.fillStyle = LOOK[CH[ci].id].col;
    x.fillRect(0, 0, cv.width, cv.height);
    cho.push([cv, ci, sk, key]);
  }
  function veCho() {
    cho = cho.filter(([cv, , , key]) => cv.isConnected && cv.can === key); // bỏ ảnh của màn đã đóng
    if (!cho.length) return;
    veMat(...cho.shift());
    lastT = 0;
  }
  function veMat(cv, ci, sk, key) {
    if (!faces[key]) {
      const L = lookOf(ci, sk),
          tall = L.toc === 'gai' || ['taiTho', 'hat', 'tai', 'bui', 'mien', 'sungrong', 'chum', 'vit', 'sungTo', 'vuongNho', 'haoQuang', 'saoDinh', 'noTo', 'vuongChau', 'cayNon'].some(k => L[k]),
        sc = new T.Scene(),
        f = build(ci, sk),
        k = new T.PerspectiveCamera(24, 1.2, 0.1, 20),
        l = new T.DirectionalLight(0xffffff, 2.6),
        id = CH[ci].id;
      sc.background = new T.Color(LOOK[id].col).lerp(new T.Color(0x2a1438), 0.3);
      l.position.set(2, 3, 4);
      sc.add(new T.HemisphereLight(0xffffff, 0x80607a, 1.7), l, f.root);
      f.yaw = -1.05;
      pose(f, [0, 0.15, 0.5, 0.15, 0.5, 0, 0, 0, 0, 0], 0, 0, 1, { mood: 'ok' });
      const y = f.root.position.y + 1.2 + (tall ? 0.14 : 0);
      k.position.set(0, y + 0.05, tall ? 4 : 3.4);
      k.lookAt(0, y - 0.02, 0);
      gl.setPixelRatio(1);
      gl.setSize(720, 600, false); // vẽ gấp đôi rồi thu nhỏ cho nét
      gl.render(sc, k);
      const c = document.createElement('canvas');
      c.width = 360;
      c.height = 300;
      c.getContext('2d').drawImage(gl.domElement, 0, 0, 360, 300);
      faces[key] = c;
      f.root.traverse(m => m.geometry && m.geometry.dispose()); // chụp xong thì trả bộ nhớ
      W = 0;
    }
    cv.getContext('2d').drawImage(faces[key], 0, 0, cv.width, cv.height);
  }
  function reset() {
    R2.reset();
    tt.parts = [];
    for (const k in pops)
      for (const g of pops[k]) {
        g.l = 0;
        g.visible = false;
      }
    tt.shake = 0;
    G.Ve3.xoaChieu();
    cx = 0;
    zoom = 12;
    slots.forEach(v => {
      if (v.f) v.f.a = v.f.yaw = null;
    });
  }
  G.Render = {
    draw, event, reset, portrait, chuanBi, LOOK,
    skins: R2.skins,
    dress: R2.dress,
    chieu: R2.chieu,
    is3d: true,
    get qua() {
      return G.Ve3.qua; // màn mở quà gacha, mo-qua.js tải sau
    },
    // Vẽ màn mở quà thay cho trận đấu, n = số nhịp 1/60 giây đã trôi qua
    veQua(c, n) {
      veCho();
      size();
      // mo-qua.js tải sau nên size() chưa chỉnh ống kính cho sân khấu này
      if (!quaDaChinh) ongKinh(G.Ve3.qua.cam), (quaDaChinh = true);
      while (n-- > 0) G.Ve3.qua.nhip();
      G.Ve3.qua.mayQuay();
      gl.render(G.Ve3.qua.sc, G.Ve3.qua.cam);
      xoa(c);
    },
    get info() {
      return {
        calls: gl.info.render.calls,
        tris: gl.info.render.triangles,
        geos: gl.info.memory.geometries,
        ratio
      };
    }
  };
})(window);
