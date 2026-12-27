// Dáng riêng cho từng chiêu của Nhật Minh (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { P, DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const PI = Math.PI,
    // góc xoay cả người, gói về (-π, π] để lúc trở lại đứng không quay ngược
    goc = a => a - 2 * PI * Math.round(a / (2 * PI));
  // mỗi khung một dáng, xoay đều "vong" vòng từ khung a tới khung b
  const lon = (a, b, dang, vong) =>
    Array.from({ length: b - a + 1 }, (_, i) => [a + i, { p: { ...dang, rot: goc((2 * PI * vong * i) / (b - a)) }, k: 1 }]);
  const nhun = d(0.55, [-0.9, -0.3], [-1.1, -0.5], [1.6, -0.5], [0.8, -1.6]),
    cuon = d(0.8, [1.1, 2.2], [0.9, 2.2], [1.75, 1.65], [1.5, -0.9]),
    dapTroi = d(-0.25, [-1.1, -0.6], [-1.3, -0.8], [2.85, 2.8], [0.5, -0.6]),
    khoan = d(0.05, [3.05, 3.1], [2.95, 3.05], [0.05, 0], [-0.1, -0.15], 2.25);

  // bánh xe: nhún, cuộn người lộn hai vòng, đáp
  DIEN['nhatminh-sp'] = [[0, { p: nhun }], ...lon(8, 29, cuon, 2), [30, { p: P.crouch }], [36, { p: P.idle }]];
  // đạp trăng: nhún sâu, lộn ngược một vòng với chân đạp thẳng lên
  DIEN['nhatminh-un'] = [[0, { p: nhun }], ...lon(6, 22, dapTroi, -1), [23, { p: P.jump }], [36, { p: P.crouch }]];
  // giã bánh: ba nhịp giơ chày cao rồi nện
  const gio = d(-0.3, [2.9, 3.1], [2.8, 3], [0.5, 0], [-0.5, -0.5]),
    nen = d(0.7, [1.1, 0.7], [0.9, 0.6], [1.2, -0.4], [0.2, -1.3]);
  DIEN['nhatminh-su'] = [[0, { p: gio, cao: 0.15 }]];
  for (const at of [12, 29, 46]) DIEN['nhatminh-su'].push([at, { p: nen, k: 0.8 }], [at + 8, { p: gio, k: 0.4 }]);
  DIEN['nhatminh-su'].push([62, { p: P.idle }]);
  // đào hang: nhảy cắm đầu, lặn mất, trồi lên tung tay
  DIEN['nhatminh-ti'] = [
    [0, { p: nhun }],
    [3, { p: P.jump, cao: t => t * 0.2 }],
    [5, { p: d(0.1, [3, 3.1], [2.9, 3], [0.3, -0.4], [-0.2, -0.8], 2.6), cao: t => 0.5 - t * 0.55, k: 0.9 }],
    [9, { p: P.crouch, cao: -4, k: 1 }],
    [25, { p: P.upper, cao: t => Math.min(0, -1.6 + t * 0.4) + Math.max(0, Math.sin((t - 4) * 0.3)) * 0.5, k: 0.9 }],
    [36, { p: P.crouch }]
  ];
  // mũi khoan: cuộn người, chúc đầu lao xuống, đáp đất ngồi xổm
  DIEN['nhatminh-kh'] = [[0, { p: cuon }], [6, { p: khoan, k: 0.8 }], [47, { p: P.crouch, k: 0.8 }], [56, { p: P.idle }]];
  // sút trăng: sút thẳng, sút bổng, xoay người sút trái
  DIEN['nhatminh-s2'] = [
    [0, { p: P.kickw }],
    [9, { p: P.kick, k: 0.85 }],
    [16, { p: P.kickw }],
    [23, { p: P.high, k: 0.85 }],
    [30, { p: P.axew, cao: t => Math.sin((t / 9) * PI) * 0.8, quay: t => (t / 9) * 2 * PI }],
    [39, { p: dapTroi, k: 0.9 }],
    [50, { p: P.crouch }],
    [60, { p: P.idle }]
  ];
})(window);

// Dáng cho vài đòn nối đặc trưng (nhịp đánh riêng)
(function (G) {
  const { DIEN } = G.Ve2;
  DIEN['nhatminh-n1'] = [[0, { p: 'jump', k: 0.8 }], [4, { p: 'jkick', k: 1, cao: 0.45, quay: 0.25 }], [14, { p: 'jump', k: 0.4, cao: 0.25 }]];
  DIEN['nhatminh-n2'] = [[0, { p: 'jump', k: 0.8, cao: 0.3 }], [4, { p: 'high', k: 1, cao: 0.55, quay: -0.35 }], [14, { p: 'jump', k: 0.4, cao: 0.25 }]];
  DIEN['nhatminh-n3'] = [[0, { p: 'jump', k: 0.8, cao: t => Math.min(0.8, t * 0.12), quay: t => t * 0.8 }], [8, { p: 'axe', k: 1, cao: 0.5, quay: t => Math.PI * 2 }], [16, { p: 'crouch', k: 0.5 }]];
})(window);
