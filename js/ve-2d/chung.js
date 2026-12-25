// Vẽ 2D: hằng số, màu sắc trang phục, nét vẽ cơ bản
(function (G) {
  G.Ve2 = {};

  const { Sim } = G,
    { CH, WORLD } = Sim,
    W = 1280,
    H = 720,
    FLOOR = 640,
    INK = '#1b1020',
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
    dress = (a, b) => {
      skin[0] = a || 0;
      skin[1] = b || 0;
    };
  function lookOf(ci, sk) {
    const id = CH[ci].id,
      k = id + (sk || 0);
    return (
      looks[k] ||
      (looks[k] = Object.assign({}, LOOK[id], sk ? { pr: 0, mask: 0 } : null, sk ? SKINS[id][sk - 1] : null))
    );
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
    tt, CH, WORLD, W, H, FLOOR, INK, TAU, LOOK, WIN, skin, skins, dress, lookOf, pt, path, ell
  });
})(window);
