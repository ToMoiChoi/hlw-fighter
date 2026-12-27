// Dáng riêng cho từng chiêu của võ sĩ urin (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const gioNut = d(-0.2, [2.6, 3.0], [0.9, 2.2], [0.4, 0], [-0.4, -0.4]), // giơ cao cái nút bấm
    bamNut = d(0.3, [1.55, 1.6], [0.4, 2.6], [0.75, -0.05], [-0.65, -0.8]), // chĩa thẳng, bấm
    om = d(0.05, [0.9, 2.0], [1.1, 1.9], [0.3, 0], [-0.3, -0.3]), // ôm hộp trước ngực
    dat = d(0.75, [1.05, 0.75], [0.9, 0.7], [1.45, -0.5], [0.3, -1.6]), // quỳ đặt xuống sàn
    suyt = d(0.15, [0.5, 2.9], [-0.4, -0.2], [0.6, -0.1], [-0.4, -0.6]), // suỵt, nháy mắt
    nap = d(0.55, [1.3, 2.4], [1.2, 2.3], [1.4, -0.6], [0.6, -1.4]), // co người trong thùng
    bung = d(-0.15, [2.9, 3.05], [-2.9, -3.05], [0.35, 0], [-0.35, -0.2]), // bung hai tay
    nguyen = d(-0.3, [2.4, 2.9], [-2.4, -2.9], [0.55, 0], [-0.55, -0.3]),
    rut = d(0.15, [0.3, 2.2], [0.6, 2.4], [1.3, -0.3], [0.5, -1]),
    danh = d(0.5, [1.15, 1.2], [1.0, 1.15], [1.1, -0.6], [-0.2, -1.1]), // đẩy găng chéo xuống
    nhac = d(-0.3, [2.8, 3.0], [2.7, 2.9], [1.0, -0.2], [-0.5, -0.7]), // nhấc cần kích
    dap = d(0.85, [0.8, 0.6], [0.7, 0.55], [1.4, -0.45], [0.35, -1.5]); // đè cần xuống

  DIEN['urin-sp'] = [[0, { p: gioNut, k: 0.5 }], [9, { p: bamNut, k: 0.95 }], [18, { p: bamNut, k: 0.5 }], [26, { p: 'idle', k: 0.25 }]];
  DIEN['urin-un'] = [[0, { p: om, k: 0.6 }], [8, { p: dat, k: 0.7 }], [18, { p: suyt, k: 0.5 }], [25, { p: 'idle', k: 0.3 }]];
  DIEN['urin-ti'] = [
    [0, { p: nap, k: 0.7, to: t => [1, Math.max(0.7, 1 - t * 0.06)] }],
    [9, { p: nap, k: 0.8, to: t => [1, 0.7 + Math.abs(Math.sin(t * 0.6)) * 0.08] }],
    [27, { p: bung, k: 1, to: t => [1, Math.min(1.12, 0.8 + t * 0.12)] }],
    [38, { p: 'idle', k: 0.25 }]
  ];
  DIEN['urin-su'] = [
    [0, { p: om, k: 0.5 }],
    [7, { p: nguyen, k: 0.8, cao: t => Math.sin(Math.min(1, t / 6) * Math.PI) * 0.25 }],
    [20, { p: nguyen, k: 0.4, cao: t => Math.abs(Math.sin(t * 0.39)) * 0.14 }],
    [41, { p: 'idle', k: 0.2 }]
  ];
  DIEN['urin-kh'] = [[0, { p: rut, k: 0.7 }], [8, { p: danh, k: 1 }], [19, { p: rut, k: 0.35 }]];
  DIEN['urin-s2'] = [
    [0, { p: om, k: 0.5 }],
    [5, { p: nhac, k: 0.6, cao: t => Math.min(0.2, t * 0.04) }],
    [13, { p: dap, k: 0.95 }],
    [50, { p: suyt, k: 0.3 }],
    [66, { p: 'idle', k: 0.25 }]
  ];

  // đòn nối có nhịp riêng
  DIEN['urin-n1'] = [[0, { p: 'kickw', k: 0.6 }], [8, { p: 'knee', k: 0.9, cao: t => Math.max(0, 0.25 - t * 0.025) }]];
  DIEN['urin-n2'] = [[0, { p: 'swingw', k: 0.6 }], [6, { p: 'toss', k: 1 }], [18, { p: 'idle', k: 0.3 }]];
  DIEN['urin-n3'] = [[0, { p: 'crouch', k: 0.7 }], [6, { p: 'upper', k: 0.9, cao: t => Math.max(0, 0.3 - t * 0.025) }]];
})(window);
