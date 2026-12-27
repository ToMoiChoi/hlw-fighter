// Vẽ 2D: hằng số, màu sắc trang phục, nét vẽ cơ bản
(function (G) {
  G.Ve2 = {};

  const { Sim } = G,
    { CH, WORLD } = Sim,
    W = 1280,
    H = 720,
    FLOOR = 640,
    INK = '#1b1020',
    TAM = [5, -40], // tâm mặt so với cổ
    TAU = Math.PI * 2;
  // Trạng thái hình ảnh dùng chung giữa các file ve-2d
  const tt = {
    tick: 0, // số khung hình đã vẽ
    parts: [], // các hạt đang bay
    texts: [], // chữ lớn giữa màn hình
    shake: 0, // độ rung màn hình
    dispHp: [1, 1] // vệt trắng tụt dần trên thanh máu
  };

  // Hình của từng võ sĩ, khai báo ở js/vo-si/: LOOK trang phục gốc, SKINS trang phục chọn thêm, WIN ăn mừng
  const LOOK = G.VoSi.lay('hinh'),
    SKINS = G.VoSi.lay('trangPhuc'),
    WIN = G.VoSi.lay('anMung');
  const skin = [0, 0],
    looks = {},
    skins = ci => ['Gốc', ...SKINS[CH[ci].id].map(k => k.n)],
    deo = [{}, {}], // đồ bựa đang đeo của hai bên, xem js/du-lieu/do-bua.js
    dress = (a, b, da, db) => {
      skin[0] = a || 0;
      skin[1] = b || 0;
      deo[0] = da || {};
      deo[1] = db || {};
    };
  function lookOf(ci, sk) {
    const id = CH[ci].id,
      k = id + (sk || 0);
    return (
      looks[k] ||
      (looks[k] = Object.assign({}, LOOK[id], sk ? { pr: 0, mask: 0 } : null, sk ? SKINS[id][sk - 1] : null))
    );
  }
  // Bộ chiêu riêng của trang phục đang mặc (xem chieu trong vo-si/_chung.js); không có thì trả về undefined
  const chieuCua = (s, i) => lookOf(s.p[i].c, skin[i]).chieu;
  const mauCua = (s, i) => (chieuCua(s, i) || LOOK[CH[s.p[i].c].id]).col;
  const doBua = (i, may) => G.Bua.tim(may, deo[i][may]);
  const mungCua = (s, i) => {
    const w = { ...WIN[CH[s.p[i].c].id], ...(chieuCua(s, i) || {}).anMung },
      noi = doBua(i, 'noi');
    return noi ? { ...w, say: noi.ten } : w;
  };
  const tenChieu = (s, i, k) => ((chieuCua(s, i) || {}).ten || {})[k] || CH[s.p[i].c][k].name;
  // Loại đạn cần vẽ. Đạn bị đánh bật thì đổi chủ, nên xét cả người ban đầu
  function loaiDan(s, q) {
    const tim = i => ((chieuCua(s, i) || {}).dan || {})[q.k];
    return tim(q.o) || (s.p[0].c !== s.p[1].c && tim(1 - q.o)) || q.k;
  }
  const pt = (x, y, a, l) => [x + Math.sin(a) * l, y + Math.cos(a) * l];
  function path(c, f, fill, lw = 5) {
    c.beginPath();
    f();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = INK;
    c.lineWidth = lw;
    c.lineJoin = c.lineCap = 'round';
    c.stroke();
  }
  const ell = (c, x, y, a, b, r = 0) => {
    c.moveTo(x + a * Math.cos(r), y + a * Math.sin(r));
    c.ellipse(x, y, a, b, r, 0, TAU);
  };

  Object.assign(G.Ve2, {
    tt, CH, WORLD, W, H, FLOOR, INK, TAU, TAM, LOOK, WIN, skin, skins, dress, lookOf, chieuCua, mauCua, mungCua, doBua,
    tenChieu, loaiDan, pt, path, ell
  });
})(window);
