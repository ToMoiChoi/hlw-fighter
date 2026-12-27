// Dáng riêng cho từng chiêu của võ sĩ vit (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const thu = d(0.9, [-0.8, -0.3], [-1.2, -0.6], [1.3, -0.5], [0.2, -1.5]), // thu người lấy đà
    phong = d(1.3, [1.9, 1.95], [-1.6, -1.6], [-0.7, -1.1], [-1.2, -1.5], 0.25), // phóng ngang
    thuKiem = d(0.45, [-1.5, -1.7], [1, 2.3], [1.3, -0.2], [-0.6, -1.3]), // quỳ sau nhát chém, tay duỗi ra sau
    an = d(0, [1.1, 2.9], [1.3, 2.8], [0.2, -0.05], [-0.2, -0.3]), // kết ấn
    cam = d(1.05, [0.45, 0.05], [-1.9, -2.3], [1.6, -0.5], [0.3, -1.7]), // quỳ, ấn tay xuống sàn
    chemVong = d(0.3, [1.6, 1.6], [-1.6, -1.6], [0.7, 0], [-0.7, -0.8]),
    gio = d(-0.35, [2.3, 2.8], [-0.2, 0.6], [1.7, -0.3], [-0.2, -0.3]), // co chân chuẩn bị giậm
    giam = d(0.55, [0.7, 1.2], [-1.2, -1.6], [1.2, -0.2], [-0.5, -1]),
    cuon = d(1.2, [1.2, 2.5], [1.2, 2.5], [1.8, -0.6], [1.5, -0.8]),
    cam_dau = d(0.1, [3, 3.05], [-0.25, -0.35], [0.2, -0.1], [-0.3, -0.9], 2.45), // cắm đầu xuống
    mo = d(-0.3, [2.2, 2.75], [-2.2, -2.75], [0.45, 0], [-0.45, -0.4]), // dang tay gọi bóng tối
    day = d(0.4, [1.5, 1.55], [1.3, 1.6], [0.75, 0], [-0.7, -0.85]);
  const nho = [0.001, 0.001];

  DIEN['vit-sp'] = [[0, { p: thu, k: 0.4 }], [8, { p: phong, k: 0.85 }], [26, { p: thuKiem, k: 0.7 }], [36, { p: 'idle', k: 0.3 }]];
  DIEN['vit-un'] = [[0, { p: an, k: 0.6 }], [6, { p: cam, k: 0.75 }], [15, { p: 'idle', k: 0.3 }]];
  DIEN['vit-doi'] = [
    [0, { p: an, k: 0.6, to: t => [Math.max(0.05, 1 - t * 0.22), 1 + t * 0.08] }],
    [5, { p: chemVong, k: 1, quay: t => t * 0.9, to: t => [Math.min(1, 0.3 + t * 0.2), 1] }],
    [12, { p: chemVong, k: 0.9, quay: t => Math.PI * 2 * Math.min(1, 0.87 + t * 0.03) }],
    [19, { p: thuKiem, k: 0.5 }]
  ];
  DIEN['vit-ti'] = [[0, { p: gio, k: 0.55 }], [9, { p: giam, k: 0.9 }], [33, { p: an, k: 0.4 }], [42, { p: 'idle', k: 0.3 }]];
  DIEN['vit-kh'] = [
    [0, { p: cuon, k: 0.6, quay: t => t * 1.1 }],
    [12, { p: cam_dau, k: 0.9 }],
    [60, { p: cam, k: 1 }]
  ];
  DIEN['vit-su'] = [
    [0, { p: an, k: 0.5 }],
    [7, { p: mo, k: 0.35, cao: t => Math.min(0.3, t * 0.05) }],
    [12, { p: day, k: 0.8, cao: t => 0.3 + Math.sin(t * 0.2) * 0.06 }],
    [52, { p: mo, k: 0.3, cao: t => Math.max(0, 0.3 - t * 0.04) }],
    [66, { p: an, k: 0.3 }]
  ];
  DIEN['vit-s2'] = [
    [0, { p: an, k: 0.6 }],
    [7, { p: cuon, k: 0.8, quay: t => t * 1.4, to: t => [Math.max(0.001, 1 - t * 0.34), 1 + t * 0.1] }],
    [11, { p: cuon, to: nho }],
    [62, { p: thuKiem, k: 1 }],
    [78, { p: an, k: 0.3 }]
  ];
})(window);

// Dáng cho vài đòn nối đặc trưng (nhịp đánh riêng)
(function (G) {
  const { DIEN } = G.Ve2;
  DIEN['vit-n1'] = [[0, { p: 'kickw', k: 0.7, quay: -0.5 }], [5, { p: 'high', k: 1, quay: 0.45, to: [0.9, 1.04] }], [12, { p: 'idle', k: 0.4 }]];
  DIEN['vit-n2'] = [[0, { p: 'wind2', k: 0.7, quay: 0.5 }], [5, { p: 'cross', k: 1, quay: -0.45, to: [0.9, 1.04] }], [12, { p: 'idle', k: 0.4 }]];
  DIEN['vit-n3'] = [[0, { p: 'jump', k: 0.8, quay: t => t * 0.8 }], [8, { p: 'high', k: 1, quay: t => Math.PI * 2, cao: 0.3 }], [20, { p: 'idle', k: 0.3 }]];
})(window);
