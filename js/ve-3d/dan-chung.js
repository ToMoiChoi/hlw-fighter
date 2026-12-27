// Vẽ 3D: phần dùng chung của đạn (tia sét, đuôi lửa)
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    PI, glow, SP, cap, add, grp
  } = G.Ve3;


  // ---------- đạn (dùng lại theo loại vì rollback tạo lại đối tượng) ----------
  // tia sét gấp khúc dài d theo trục X, tâm ở giữa
  function tiaSet(cha, d, r) {
    const t = grp(cha),
      n = 6,
      P = i => [(i / n - 0.5) * d, i % n ? Math.sin(i * 4.1) * d * 0.11 : 0];
    for (let i = 0; i < n; i++) {
      const [x0, y0] = P(i),
        [x1, y1] = P(i + 1),
        dai = Math.hypot(x1 - x0, y1 - y0),
        a = Math.atan2(y1 - y0, x1 - x0) - PI / 2;
      add(t, cap(r, dai), glow(0xffc02e), [(x0 + x1) / 2, (y0 + y1) / 2, 0], [0, 0, a]);
      add(
        t,
        cap(r * 0.5, dai),
        glow(0xffffff),
        [(x0 + x1) / 2, (y0 + y1) / 2, r * 0.7],
        [0, 0, a],
        null,
        false
      );
    }
    return t;
  }
  // tia sét nhấp nháy: bật tắt và lật dáng theo tuổi viên đạn
  const nhay = (g, age) =>
    g.set.forEach((t, j) => {
      const u = Math.floor(age / 3) + j;
      t.visible = g.set.length > 2 ? u % 3 !== 0 : u % 2 === 0;
      t.scale.y = u % 4 < 2 ? 1 : -1;
    });
  // đuôi lửa ba lớp chĩa về -X, r = bán kính quả bóng
  function duoiLua(cha, r) {
    const g = grp(cha);
    for (const [d, c, o] of [
      [3.6, 0xff4a1e, 0.4],
      [2.7, 0xff9a2e, 0.55],
      [1.9, 0xffe04a, 0.7]
    ])
      add(g, SP, glow(c, o), [-d * r * 0.55, 0, 0], null, [d * r * 0.8, r * (0.6 + d * 0.2), r], false);
    return g;
  }

  Object.assign(G.Ve3, {
    tiaSet, nhay, duoiLua
  });
})(window);
