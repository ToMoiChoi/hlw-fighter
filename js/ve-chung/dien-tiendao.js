// Dáng riêng cho từng chiêu của võ sĩ tiendao (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const cam = d(0.2, [0.55, 0.9], [-0.9, -0.3], [0.7, -0.15], [-0.45, -0.7]), // hạ tay cầm bóng
    tung = d(-0.15, [2.55, 2.9], [-1.2, -2.1], [0.4, 0], [-0.4, -0.5]), // hất bóng lên trời
    thu = d(-0.35, [-1.7, -2.5], [-1.3, -2.2], [0.85, -0.1], [-0.35, -0.85]), // co gậy ra sau, nhấc chân
    vut = d(0.3, [1.55, 1.6], [1.35, 1.65], [0.75, 0], [-0.75, -0.85]), // vụt ngang
    theo = d(0.2, [2.3, -2.6], [2.5, -2.4], [0.6, 0], [-0.7, -0.75]), // gậy quật qua vai
    thap = d(0.75, [-1.2, -1], [-1.5, -1.3], [1.35, -0.3], [-0.5, -1.4]), // khuỵu gối, gậy sát đất
    bo = d(0.65, [0.75, 0.5], [0.6, 0.4], [1.3, -0.35], [0.1, -1.4]), // gậy quật xuống đất
    xuc = d(-0.3, [2.75, 3.1], [2.5, 2.9], [0.45, 0.05], [-0.35, -0.3]), // xúc thẳng lên trời
    truot = d(-0.55, [-1.5, -1.2], [-2.1, -2.4], [1.55, 1.5], [1.1, -0.2], -0.55), // trượt chân trước
    safe = d(0.1, [1.6, 1.6], [-1.6, -1.6], [1.35, -0.4], [0.35, -1.45]), // dang hai tay: an toàn!
    chi = d(-0.2, [2.15, 2.25], [0.5, 2.1], [0.55, 0], [-0.55, -0.4]), // chỉ gậy lên khán đài
    ngam = d(0.05, [1.57, 1.57], [-0.6, 0.8], [0.5, 0], [-0.5, -0.5]),
    cuon = d(0.5, [1.3, 2.6], [1, 2.4], [1.6, -0.5], [0.4, -1.2]),
    nem = d(0.5, [1.2, 1.25], [-1.8, -2.2], [1.3, -0.5], [-0.8, -1.3]);

  DIEN['tiendao-sp'] = [
    [0, { p: cam, k: 0.6 }],
    [4, { p: tung, k: 0.7, cao: t => Math.min(0.08, t * 0.02) }],
    [9, { p: thu, k: 0.35 }]
  ];
  DIEN['tiendao-vutthang'] = [
    [0, { p: thu, k: 0.8 }],
    [6, { p: vut, k: 1 }],
    [13, { p: theo, k: 0.6 }],
    [24, { p: 'idle', k: 0.25 }]
  ];
  DIEN['tiendao-vutnay'] = [
    [0, { p: thu, k: 0.6 }],
    [8, { p: bo, k: 1, cao: t => Math.max(0, 0.22 - t * 0.05) }],
    [17, { p: thap, k: 0.45 }],
    [27, { p: 'idle', k: 0.25 }]
  ];
  DIEN['tiendao-un'] = [
    [0, { p: thap, k: 0.65 }],
    [8, { p: xuc, k: 1, cao: t => Math.min(0.35, t * 0.09) }],
    [15, { p: xuc, k: 0.5, cao: t => Math.max(0, 0.35 - t * 0.06) }],
    [25, { p: theo, k: 0.35 }]
  ];
  DIEN['tiendao-ti'] = [
    [0, { p: cuon, k: 0.6 }],
    [5, { p: truot, k: 0.8, cao: t => -Math.min(0.2, t * 0.07) }],
    [26, { p: safe, k: 0.6 }],
    [38, { p: 'idle', k: 0.3 }]
  ];
  DIEN['tiendao-kh'] = [
    [0, { p: thu, k: 0.7, quay: t => t * 0.7 }],
    [9, { p: nem, k: 1 }],
    [22, { p: 'jump', k: 0.3 }]
  ];
  DIEN['tiendao-su'] = [
    [0, { p: ngam, k: 0.6 }],
    [2, { p: chi, k: 0.7 }],
    [9, { p: thu, k: 0.6, quay: t => -Math.min(0.5, t * 0.14) }],
    [13, { p: vut, k: 1 }],
    [18, { p: theo, k: 0.8, quay: t => Math.min(1, t / 7) * Math.PI * 2 }],
    [26, { p: theo, k: 0.3 }],
    [42, { p: chi, k: 0.2 }]
  ];
  DIEN['tiendao-s2'] = [
    [0, { p: cam, k: 0.5 }],
    [5, { p: tung, k: 0.5 }],
    [13, { p: thu, k: 0.3, cao: t => Math.min(0.55, t * 0.07), quay: t => t * 0.55 }],
    [23, { p: vut, k: 1, cao: t => Math.max(0, 0.55 - t * 0.14) }],
    [31, { p: theo, k: 0.5 }],
    [50, { p: 'idle', k: 0.2 }]
  ];

  // đòn nối có nhịp riêng
  DIEN['tiendao-n1'] = [[0, { p: 'swingw', k: 0.3 }], [9, { p: 'swing', k: 0.9 }], [20, { p: 'swing', k: 0.3 }]];
  DIEN['tiendao-n2'] = [[0, { p: 'swingw', k: 0.4, quay: t => -t * 0.08 }], [9, { p: 'swing', k: 1, quay: t => -0.7 + Math.min(0.7, t * 0.2) }]];
  DIEN['tiendao-n3'] = [[0, { p: 'crouch', k: 0.5 }], [8, { p: 'upper', k: 0.9, cao: t => Math.max(0, 0.3 - t * 0.02) }]];
})(window);
