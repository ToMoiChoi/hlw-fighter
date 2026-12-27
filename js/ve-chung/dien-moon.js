// Dáng riêng cho từng chiêu của võ sĩ moon (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { P, DIEN } = G.Ve2;
  const PI = Math.PI;
  // dáng [thân, tay trước, tay sau, chân trước, chân sau]
  const d = (t, F, B, f = [0.4, -0.05], b = [-0.4, -0.6]) => ({ t, F, B, f, b });
  const quang = d(-0.15, [2.6, 3], [0.6, 2]), // giơ tay quay xích trên đầu
    vut = d(0.45, [1.55, 1.6], [-0.9, -0.5], [0.8, 0], [-0.7, -0.85]),
    nap = d(0.35, [1.4, 1.9], [1.3, 2], [1.1, -0.4], [-0.5, -1.2]), // núp sau khiên, hai tay chống
    luot = d(0.25, [1.6, 1.7], [-1.5, -1.6], [1.1, -0.2], [-0.7, -0.9]), // đứng trên khiên, dang tay giữ thăng bằng
    xoay = d(0.05, [1.57, 1.6], [-1.57, -1.6], [1.2, -0.6], [0.4, -1.1]),
    nang = d(-0.3, [2.8, 3], [2.6, 2.9]), // nâng khiên qua đầu
    guong = d(-0.1, [1.7, 2.6], [1.5, 2.3], [1.3, -0.4], [0.2, -1.45]); // quỳ, giơ khiên hứng trăng

  DIEN['moon-sp'] = [
    [0, { p: quang, k: 0.5, quay: t => -Math.min(1, t / 14) * 0.6 }],
    [14, { p: vut, k: 0.75, quay: t => Math.min(0.35, t * 0.09) }],
    [27, { p: P.idle, k: 0.25 }]
  ];
  DIEN['moon-un'] = [
    [0, { p: nap, k: 0.8, to: t => (t < 8 ? [1.08, 0.94] : [1, 1]) }],
    [26, { p: P.idle, k: 0.3 }]
  ];
  DIEN['moon-ti'] = [
    [0, { p: P.crouch, k: 0.6 }],
    [8, { p: luot, k: 0.7, quay: -0.7, cao: 0.22 }],
    [28, { p: P.crouch, k: 0.4 }]
  ];
  DIEN['moon-kh'] = [
    [0, { p: nap, k: 0.6 }],
    [8, { p: xoay, k: 0.8, quay: t => t * 0.78 }],
    [24, { p: xoay, k: 0.4, quay: t => Math.min(2 * PI, 4 * PI + t * 0.5) - 2 * PI }],
    [30, { p: 'jump', k: 0.4 }]
  ];
  DIEN['moon-su'] = [
    [0, { p: nang, k: 0.5, cao: t => Math.min(0.3, t * 0.03), to: [0.95, 1.07] }],
    [10, { p: nap, k: 0.7, to: t => (t % 9 < 3 ? [1.1, 0.93] : [1, 1]) }],
    [44, { p: nang, k: 0.3 }],
    [60, { p: P.idle, k: 0.3 }]
  ];
  DIEN['moon-s2'] = [
    [0, { p: nang, k: 0.4, to: [0.95, 1.06] }],
    [18, { p: guong, k: 0.7, to: t => [1 + Math.sin(t * 0.9) * 0.025, 1 - Math.sin(t * 0.9) * 0.025] }],
    [67, { p: nang, k: 0.3 }],
    [80, { p: P.idle, k: 0.3 }]
  ];
})(window);

// Dáng cho vài đòn nối đặc trưng (nhịp đánh riêng)
(function (G) {
  const { DIEN } = G.Ve2;
  DIEN['moon-n1'] = [[0, { p: 'guard', k: 0.6, to: [0.95, 1.02] }], [9, { p: 'dash', k: 0.95, to: [1.14, 0.96] }], [13, { p: 'guard', k: 0.9, to: [1.14, 0.96] }], [28, { p: 'idle', k: 0.3 }]];
  DIEN['moon-n2'] = [[0, { p: 'guard', k: 0.7 }], [8, { p: 'cross', k: 0.95, quay: -0.25 }], [15, { p: 'guard', k: 0.6 }]];
  DIEN['moon-n3'] = [[0, { p: 'upw', k: 0.6, cao: t => Math.min(0.5, t * 0.07) }], [9, { p: 'slam', k: 1, to: [1.15, 0.9] }], [24, { p: 'guard', k: 0.4 }]];
})(window);
