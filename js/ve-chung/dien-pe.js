// Dáng riêng cho từng chiêu của võ sĩ pe (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b, rot) => ({ t, F, B, f, b, rot: rot || 0 });
  const thuRoi = d(-0.35, [-2, -2.5], [0.8, 2], [0.45, 0], [-0.45, -0.5]), // kéo roi ra sau đầu
    vutRoi = d(0.4, [1.6, 1.55], [-1.1, -0.7], [0.75, 0], [-0.7, -0.8]),
    nghieng = d(-0.2, [2.3, 2.4], [-0.9, -1.4], [0.5, 0], [-0.5, -0.5]), // giữ lụa, nhún chân
    giat = d(-0.55, [0.5, 2.5], [0.2, 2.3], [0.9, 0.2], [-0.4, -0.7]), // ngả người giật về
    nam = d(0.2, [2.8, 2.95], [2.5, 2.8], [0.8, -0.6], [0.2, -1.2]), // hai tay nắm lụa trên đầu
    gotRa = d(-0.15, [2.9, 3], [2.6, 2.8], [1.55, 1.5], [0.9, -0.6], -0.35), // đu người, duỗi gót
    lonDau = d(0.5, [2.9, 3], [2.7, 2.9], [2.2, 0.6], [1.8, 0.2], 0.6), // gập người vượt qua đầu
    quy = d(0.55, [-1.4, -1.2], [0.5, 1.9], [1.5, -0.45], [0.2, -1.5]), // quỳ lấy đà sát đất
    quetDat = d(0.75, [0.75, 0.6], [-1.6, -1.8], [1.4, -0.4], [-0.5, -1.45]),
    giatDat = d(0.1, [-0.5, 0.4], [-1, -0.2], [1.2, -0.2], [0.2, -1.4]),
    xoe = d(-0.2, [2.2, 2.6], [-2.2, -2.6], [0.3, 0], [-0.3, -0.1]),
    siet = d(0.35, [1.2, 2.7], [1.1, 2.6], [0.7, -0.1], [-0.7, -0.8]), // hai tay thu vào ngực siết
    bung = d(0.1, [1.7, 1.6], [1.6, 1.5], [0.7, 0], [-0.7, -0.7]),
    cui = d(0.5, [0.3, -0.1], [-0.3, 0.1], [0.3, -0.2], [-0.5, -0.8]); // cúi chào

  DIEN['pe-sp'] = [[0, { p: thuRoi, k: 0.45 }], [9, { p: vutRoi, k: 0.9 }], [19, { p: nghieng, k: 0.35 }]];
  DIEN['pe-keo'] = [[0, { p: vutRoi, k: 0.8 }], [6, { p: giat, k: 0.75 }], [20, { p: 'idle', k: 0.3 }]];
  DIEN['pe-duk'] = [[0, { p: thuRoi, k: 0.5 }], [3, { p: nam, k: 0.7 }], [13, { p: gotRa, k: 0.9 }], [27, { p: quy, k: 0.5 }]];
  DIEN['pe-un'] = [
    [0, { p: thuRoi, k: 0.6 }],
    [6, { p: nam, k: 0.7 }],
    [13, { p: lonDau, k: 0.6, quay: t => Math.min(Math.PI * 2, t * 0.52) }],
    [26, { p: gotRa, k: 0.8 }],
    [38, { p: quy, k: 0.55 }]
  ];
  DIEN['pe-ti'] = [[0, { p: quy, k: 0.55 }], [11, { p: quetDat, k: 0.9 }], [21, { p: giatDat, k: 0.5 }], [33, { p: 'idle', k: 0.3 }]];
  DIEN['pe-kh'] = [
    [0, { p: nam, k: 0.7 }],
    [8, { p: gotRa, k: 0.8, quay: t => t * 0.55 }],
    [30, { p: quy, k: 0.6 }]
  ];
  DIEN['pe-su'] = [
    [0, { p: xoe, k: 0.5, quay: t => t * 0.52 }],
    [12, { p: bung, k: 0.9 }],
    [19, { p: siet, k: 0.6 }],
    [22, { p: bung, k: 0.8 }],
    [29, { p: siet, k: 0.6 }],
    [32, { p: bung, k: 0.8 }],
    [39, { p: siet, k: 0.6 }],
    [42, { p: giat, k: 0.8 }],
    [58, { p: cui, k: 0.3 }]
  ];
  DIEN['pe-s2'] = [
    [0, { p: xoe, k: 0.5, cao: t => t * 0.05, quay: t => t * 0.52 }],
    [12, { p: quetDat, k: 0.9 }],
    [24, { p: cui, k: 0.35 }]
  ];

  // đòn nối có nhịp riêng
  DIEN['pe-n1'] = [[0, { p: 'kickw', k: 0.6 }], [5, { p: 'high', k: 1, quay: t => t * 0.63 }], [15, { p: 'idle', k: 0.4 }]];
  DIEN['pe-n2'] = [[0, { p: 'swingw', k: 0.6, quay: t => -t * 0.07 }], [6, { p: 'whip', k: 0.9 }]];
  DIEN['pe-n3'] = [[0, { p: 'kickw', k: 0.6, cao: t => t * 0.04 }], [6, { p: 'high', k: 1, quay: t => t * 0.63, cao: t => Math.max(0, 0.28 - t * 0.02) }], [21, { p: 'crouch', k: 0.4 }]];
})(window);
