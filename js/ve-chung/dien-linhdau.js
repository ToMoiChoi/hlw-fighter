// Dáng riêng cho từng chiêu của võ sĩ linhdau (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const rinh = d(0.95, [0.7, 2.3], [0.4, 2.1], [1.6, -0.55], [0.55, -1.6]), // rình mồi, chổng mông
    bayVo = d(0.7, [2.1, 2], [1.7, 1.6], [1.5, 0.4], [-0.5, -1.4], -0.15), // bay chồm, hai tay và một chân đưa trước
    hat = d(-0.25, [-0.9, -0.3], [1.1, 2.3], [0.5, 0], [-0.5, -0.6]), // kéo tay ra sau
    vung = d(0.45, [2.1, 2], [-0.7, -0.2], [0.8, -0.1], [-0.7, -0.8]), // hất cuộn len
    liem = d(0.15, [0.9, 3], [0.9, 2.3], [0.3, -0.05], [-0.3, -0.6]), // liếm tay
    truot = d(-0.15, [2.7, 2.9], [-0.9, -0.6], [1.6, 1.55], [0.9, -0.5], -1.15), // nằm ngửa trượt, chân đưa trước
    cuon = d(1, [1.3, 2.6], [1.3, 2.6], [2, -0.5], [1.7, -0.8]), // co tròn
    dap = d(-0.2, [2.3, 2.9], [-2.3, -2.9], [0.35, 0.15], [0.1, -0.05]), // duỗi hai chân đạp xuống
    xoe = d(0.3, [1.9, 1.7], [-1.9, -1.7], [1.2, -0.4], [-0.9, -1.2]),
    keu = d(-0.3, [2.6, 3], [2.4, 2.8], [0.5, 0], [-0.5, -0.4]), // ngửa cổ gào
    nho = [0.001, 0.001];

  DIEN['linhdau-sp'] = [[0, { p: rinh, k: 0.55 }], [8, { p: bayVo, k: 0.8 }], [26, { p: rinh, k: 0.5 }]];
  DIEN['linhdau-un'] = [[0, { p: hat, k: 0.5 }], [10, { p: vung, k: 0.9 }], [21, { p: liem, k: 0.3 }]];
  DIEN['linhdau-ti'] = [[0, { p: rinh, k: 0.6 }], [8, { p: truot, k: 0.85 }], [24, { p: cuon, k: 0.5 }], [34, { p: 'idle', k: 0.3 }]];
  DIEN['linhdau-kh'] = [
    [0, { p: cuon, k: 0.8, quay: t => t * 0.9 }],
    [7, { p: dap, k: 0.9 }],
    [47, { p: rinh, k: 0.6 }]
  ];
  DIEN['linhdau-su'] = [
    [0, { p: rinh, k: 0.6 }],
    [6, { p: cuon, k: 0.8, to: t => [Math.max(0.001, 1 - t * 0.34), 1] }],
    [10, { p: cuon, to: nho }],
    [57, { p: xoe, k: 1 }],
    [72, { p: liem, k: 0.3 }]
  ];
  DIEN['linhdau-s2'] = [
    [0, { p: rinh, k: 0.6 }],
    [6, { p: keu, k: 0.4 }],
    [12, { p: vung, k: 0.8 }],
    [18, { p: hat, k: 0.6 }],
    [21, { p: vung, k: 0.8 }],
    [27, { p: hat, k: 0.6 }],
    [30, { p: vung, k: 0.8 }],
    [36, { p: hat, k: 0.6 }],
    [39, { p: vung, k: 0.8 }],
    [45, { p: hat, k: 0.6 }],
    [48, { p: vung, k: 0.9 }],
    [62, { p: liem, k: 0.3 }]
  ];

  // đòn nối có nhịp riêng
  DIEN['linhdau-n1'] = [[0, { p: 'wind2', k: 0.8 }], [3, { p: 'claw2', k: 1 }]];
  DIEN['linhdau-n2'] = [[0, { p: 'claw', k: 1 }], [6, { p: 'claw2', k: 1, quay: t => Math.sin(t) * 0.25 }], [11, { p: 'claw', k: 0.5 }]];
  DIEN['linhdau-n3'] = [[0, { p: 'crouch', k: 0.9 }], [4, { p: 'upper', k: 1, cao: t => Math.max(0, 0.45 - t * 0.035) }]];
  DIEN['linhdau-n4'] = [[0, { p: 'axew', k: 0.9, cao: t => Math.min(0.4, t * 0.1), quay: t => t * 1.1 }], [6, { p: 'axe', k: 1 }]];
})(window);
