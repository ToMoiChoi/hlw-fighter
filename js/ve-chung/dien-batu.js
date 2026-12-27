// Dáng riêng cho từng chiêu của võ sĩ batu (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { P, DIEN } = G.Ve2;
  const PI = Math.PI;
  // dáng [thân, tay trước, tay sau, chân trước, chân sau]
  const d = (t, F, B, f = [0.5, -0.2], b = [-0.5, -0.7]) => ({ t, F, B, f, b });
  const om = d(0.05, [0.9, 1.9], [0.5, 1.6], [0.7, -0.4], [-0.5, -0.9]), // ôm cầu khí trước bụng
    day = d(0.25, [1.55, 1.6], [1.45, 1.55], [1, -0.1], [-0.7, -0.9]), // đẩy hai tay
    tan = d(0, [1.1, 1.5], [0.8, 1.3], [1.15, -0.55], [0.1, -1.35]), // đứng tấn hạ tay
    hit = d(-0.15, [2.1, 2.6], [1.8, 2.4], [0.7, -0.3], [-0.5, -0.9]), // nâng tay hít vào
    chi = d(0.3, [1.6, 1.6], [-1.3, -2.2], [1.1, -0.1], [-0.8, -0.95]), // điểm một ngón, tay kia vuốt ra sau
    thu = d(-0.1, [0.4, 2.2], [1.2, 2.5], [0.3, -0.2], [-0.3, -0.7]),
    hac = d(-0.2, [2.5, 2.7], [-2.2, -2.5], [1.7, -0.9], [-0.2, -0.3]), // hạc trắng giang cánh
    ngua = d(0.35, [1.8, 1.9], [-1.7, -1.8], [1.3, -0.5], [-0.9, -1.1]), // ngựa hoang chia bờm
    roi = d(0.3, [1.6, 1.7], [2.8, 3], [0.9, -0.2], [-0.7, -0.9]), // đơn tiên
    ga = d(-0.1, [2.7, 3], [0.2, 0.6], [1.9, 0.1], [-0.05, -0.1]), // gà vàng đứng một chân
    quet = d(0.5, [0.7, 0.9], [-1.4, -1.5], [1.45, 0.9], [0.2, -1.5]),
    mo = d(0, [1.57, 2], [-1.57, -2], [0.9, -0.4], [-0.9, -0.5]);

  DIEN['batu-sp'] = [
    [0, { p: om, k: 0.35 }],
    [9, { p: thu, k: 0.45 }],
    [12, { p: day, k: 0.75 }],
    [26, { p: P.idle, k: 0.2 }]
  ];
  // nhịp thở: phồng lên xẹp xuống, lặp theo thời gian giữ phím
  DIEN['batu-un'] = [
    [0, { p: tan, k: 0.3 }],
    [10, { p: tan, k: 0.2, to: t => [1 + Math.sin(t * 0.22) * 0.06, 1 - Math.sin(t * 0.22) * 0.03], cao: t => Math.max(0, Math.sin(t * 0.22)) * 0.05 }],
    [38, { p: P.idle, k: 0.25 }]
  ];
  DIEN['batu-ti'] = [
    [0, { p: thu, k: 0.45 }],
    [10, { p: chi, k: 0.85, to: [1.04, 0.97] }],
    [28, { p: thu, k: 0.2 }]
  ];
  DIEN['batu-kh'] = [
    [0, { p: ngua, k: 0.7 }],
    [10, { p: hac, k: 0.6 }],
    [30, { p: 'jump', k: 0.3 }]
  ];
  // sáu thế quyền, mỗi thế một nhịp đánh
  DIEN['batu-su'] = [
    [0, { p: tan, k: 0.4 }],
    [9, { p: ngua, k: 0.6 }],
    [17, { p: hac, k: 0.6 }],
    [25, { p: roi, k: 0.6, quay: t => Math.min(2 * PI, t * 0.8) }],
    [33, { p: ga, k: 0.6 }],
    [41, { p: quet, k: 0.6, quay: t => -Math.min(2 * PI, t * 0.8) }],
    [49, { p: day, k: 0.8 }],
    [66, { p: tan, k: 0.25 }]
  ];
  DIEN['batu-s2'] = [
    [0, { p: hit, k: 0.3 }],
    [12, { p: mo, k: 0.35, quay: t => Math.sin(t * 0.22) * 0.9 }],
    [60, { p: day, k: 0.85 }],
    [80, { p: tan, k: 0.2 }]
  ];
})(window);
// Đòn nối riêng
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b) => ({ t, F, B, f, b, rot: 0 });
  const om = d(0, [0.9, 1.9], [0.5, 1.6], [0.8, -0.4], [-0.5, -0.9]), // ôm khí trước bụng
    van = d(0.2, [1.7, 2.1], [0.9, 0.6], [1.1, -0.4], [-0.4, -1.1]), // vân thủ
    day = d(0.25, [1.55, 1.6], [1.45, 1.55], [1, -0.1], [-0.7, -0.9]), // đẩy hai tay
    xoe = d(-0.2, [2.3, 2.6], [-1.6, -1.4], [0.9, -0.3], [-0.7, -0.8]);
  DIEN['batu-n1'] = [[0, { p: om, k: 0.3 }], [8, { p: van, k: 0.4 }], [14, { p: day, k: 0.4 }], [26, { p: om, k: 0.25 }]];
  DIEN['batu-n2'] = [
    [0, { p: om, k: 0.3 }],
    [8, { p: xoe, k: 0.45, quay: t => Math.min(1, t / 14) * Math.PI * 2 }],
    [22, { p: day, k: 0.35 }],
    [32, { p: om, k: 0.25 }]
  ];
})(window);
