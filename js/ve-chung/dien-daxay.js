// Dáng riêng cho từng chiêu của võ sĩ daxay (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const tan = d(0.3, [-0.5, 1.9], [-0.9, 1.9], [1.2, -0.25], [-0.9, -0.9]), // xuống tấn, rút tay về
    chuong = d(0.45, [1.55, 1.85], [1.4, 1.9], [0.95, 0], [-0.95, -0.9]), // đẩy song chưởng
    om = d(0.65, [1.2, 1.1], [1.75, 1.5], [0.75, -0.05], [-0.65, -0.85]), // chồm tới ôm
    nang = d(-0.3, [2.75, 3.05], [2.6, 2.95], [0.55, 0], [-0.55, -0.35]), // nâng quá đầu
    nem = d(0.85, [1, 0.55], [0.85, 0.4], [1.3, -0.35], [0.1, -1.35]), // quật xuống
    uon = d(-0.95, [-2.9, -2.6], [-3, -2.7], [0.9, -0.2], [0.3, -0.5]), // ưỡn lưng quật ra sau
    huc = d(1, [-0.9, -0.4], [-1.15, -0.6], [1.15, -0.25], [-0.95, -1.35]),
    huc2 = d(1, [-1.1, -0.6], [-0.9, -0.4], [-0.3, -1], [0.7, -0.4]),
    co = d(0.5, [1.4, 2.6], [-1.4, -2.6], [1.6, -0.7], [1, -1.3]), // co người trên không
    sap = d(0.1, [2.3, 2.5], [-2.3, -2.5], [0.9, 0.5], [-0.9, -0.5], 1.4), // giang tay úp mặt
    dam = d(0.75, [1.3, 0.3], [1.2, 0.25], [1.45, -0.35], [0.2, -1.5]); // nện hai tay xuống sàn

  DIEN['daxay-sp'] = [
    [0, { p: tan, k: 0.6, to: [1.08, 0.94] }],
    [8, { p: chuong, k: 0.9, to: [1.12, 1.02] }],
    [19, { p: tan, k: 0.3 }],
    [28, { p: 'idle', k: 0.3 }]
  ];
  DIEN['daxay-un'] = [
    [0, { p: tan, k: 0.6 }],
    [8, { p: om, k: 0.85 }],
    [18, { p: nang, k: 0.8, quay: t => Math.min(Math.PI * 2, t * 0.6), cao: t => Math.min(0.35, t * 0.06) }],
    [29, { p: nem, k: 0.9 }],
    [38, { p: 'idle', k: 0.3 }]
  ];
  DIEN['daxay-su'] = [
    [0, { p: om, k: 0.7 }],
    [8, { p: nang, k: 0.85, cao: 0.25 }],
    [13, { p: uon, k: 0.9 }],
    [18, { p: nang, k: 0.85, quay: t => Math.min(1, t / 6) * Math.PI * 2, cao: 0.35 }],
    [25, { p: nem, k: 0.9 }],
    [28, { p: uon, k: 0.9, cao: t => Math.sin(Math.min(1, t / 8) * Math.PI) * 0.45 }],
    [36, { p: nang, k: 0.9, cao: t => Math.min(1.1, t * 0.4), quay: t => t * 1.2 }],
    [40, { p: nem, k: 1, to: [1.2, 0.9] }],
    [58, { p: tan, k: 0.3 }]
  ];
  DIEN['daxay-ti'] = [
    [0, { p: tan, k: 0.5 }],
    ...[9, 13, 17, 21].map((at, n) => [at, { p: n % 2 ? huc2 : huc, k: 0.8 }]),
    [27, { p: tan, k: 0.35 }],
    [38, { p: 'idle', k: 0.3 }]
  ];
  DIEN['daxay-kh'] = [
    [0, { p: co, k: 0.7, quay: t => Math.min(Math.PI * 2, t * 0.75) }],
    [9, { p: sap, k: 0.85, to: [1.2, 1.05] }],
    [51, { p: sap, k: 1, to: t => [1.35 - Math.min(0.25, t * 0.03), 0.8 + Math.min(0.2, t * 0.03)] }],
    [62, { p: 'crouch', k: 0.35 }]
  ];
  // chạm đất là nhảy tới khung 60
  DIEN['daxay-s2'] = [
    [0, { p: tan, k: 0.8, to: [1.15, 0.85] }],
    [8, { p: nang, k: 0.8, to: [0.95, 1.08] }],
    [22, { p: co, k: 0.6, quay: t => Math.min(Math.PI * 2, t * 0.5), to: [1.15, 1.15] }],
    [36, { p: nang, k: 0.8, to: [1.2, 1.2] }],
    [60, { p: dam, k: 1, to: t => [1 + Math.max(0, 0.35 - t * 0.03), 1 - Math.max(0, 0.25 - t * 0.02)] }],
    [78, { p: 'crouch', k: 0.3 }]
  ];
})(window);

// Dáng cho vài đòn nối đặc trưng (nhịp đánh riêng)
(function (G) {
  const { DIEN } = G.Ve2;
  DIEN['daxay-n1'] = [[0, { p: 'upw', k: 0.55, to: [1.05, 1.02] }], [9, { p: 'elbow', k: 0.95, to: [1.14, 0.93] }], [24, { p: 'idle', k: 0.3 }]];
  DIEN['daxay-n2'] = [[0, { p: 'crouch', k: 0.55, to: [1.08, 0.9] }], [9, { p: 'head', k: 0.95, to: [1.12, 1] }], [27, { p: 'idle', k: 0.3 }]];
  DIEN['daxay-n3'] = [[0, { p: 'upw', k: 0.6, cao: t => Math.min(0.3, t * 0.04) }], [9, { p: 'slam', k: 1, to: [1.18, 0.88] }], [27, { p: 'idle', k: 0.3 }]];
})(window);
