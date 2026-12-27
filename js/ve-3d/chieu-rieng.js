// Vẽ 3D: khung cho hiệu ứng riêng của từng võ sĩ. Mỗi người một file js/ve-3d/chieu-<võ sĩ>.js
//   CHIEU[m.dien] = { tao(T) -> Object3D, ve(g, c) }   hiện trong lúc đang ra chiêu đó, gọi mỗi khung hình
//   TRANG[tên]    = { co(p, o, s, i) -> bool, tao(T), ve(g, c) }   trạng thái kéo dài (bóng, xe, chậm, lag…), hỏi cho cả hai người
//   DAN[loại đạn] = { tao(g), ve(g, q, s) }             loại đạn mới: thêm khối vào nhóm g
//   SU_KIEN[tên]  = (c, e) => {}                        phản ứng thêm với sự kiện của luật, c.i = e[1]
// c = { s, i, p, o, m, sf, t, X, Y, dir, dung (đang đứng hình), rieng (bộ chiêu của trang phục), T, burst, star, ring, pop, wx, lac(độ rung) }
// Vật thể đặt theo toạ độ sân: 1 đơn vị = 100px, c.X, c.Y là chân người ra chiêu
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { tt, T, wx, scene, burst, star, ring, pop, chieuCua, CH } = G.Ve3;
  const CHIEU = {}, TRANG = {}, DAN = {}, SU_KIEN = {};
  const kho = [{}, {}]; // mỗi người một bộ vật thể, dựng khi cần
  const lay = (i, khoa, h) => {
    let g = kho[i][khoa];
    if (!g) {
      g = kho[i][khoa] = h.tao(T);
      g.visible = false;
      scene.add(g);
    }
    return g;
  };
  const ctx = (s, i, m, X, Y) => {
    const p = s.p[i];
    return {
      s, i, p, o: s.p[1 - i], m, sf: p.sf, t: tt.now, X, Y, dir: p.dir, dung: s.stop > 0,
      rieng: chieuCua(s, i), T, burst, star, ring, pop, wx,
      lac: v => (tt.shake = Math.max(tt.shake, v))
    };
  };
  function veChieu(s, i, m, X, Y) {
    for (const k in kho[i]) kho[i][k].visible = false;
    const c = ctx(s, i, m, X, Y),
      h = m && m.dien && CHIEU[m.dien];
    if (h) {
      const g = lay(i, m.dien, h);
      g.visible = true;
      h.ve(g, c);
    }
    for (const k in TRANG) {
      const t = TRANG[k];
      if (!t.co(c.p, c.o, s, i)) continue;
      const g = lay(i, 'trang:' + k, t);
      g.visible = true;
      t.ve(g, c);
    }
  }
  // dựng sẵn vật thể của hai võ sĩ trong màn loading
  function nongChieu(s) {
    s.p.forEach((p, i) => {
      for (const m of Object.values(CH[p.c].mv)) {
        const h = m.dien && CHIEU[m.dien];
        if (h) lay(i, m.dien, h).visible = true;
      }
      for (const k in TRANG) lay(i, 'trang:' + k, TRANG[k]).visible = true;
    });
  }
  const xoaChieu = () => kho.forEach(v => Object.values(v).forEach(g => (g.visible = false)));
  const cu = G.Ve3.event;
  G.Ve3.event = (e, s) => {
    cu(e, s);
    const h = SU_KIEN[e[0]];
    if (h && e[1] >= 0) h(ctx(s, e[1], null, wx(s.p[e[1]].x), s.p[e[1]].y / 100), e);
  };
  Object.assign(G.Ve3, { CHIEU, TRANG, DAN, SU_KIEN, veChieu, nongChieu, xoaChieu });
})(window);
