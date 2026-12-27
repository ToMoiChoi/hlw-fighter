// Dáng riêng cho từng chiêu của võ sĩ den (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { P, DIEN } = G.Ve2;
  const PI = Math.PI,
    dang = (t, F, B, f, b, rot = 0) => ({ t, F, B, f, b, rot });
  // ngáp dài, vươn hai tay
  const ngap = dang(-0.4, [2.5, 3.2], [-2.3, -3], [0.3, 0], [-0.3, -0.2]);
  // nằm ngửa, tay để trên bụng
  const namNgua = dang(0, [0.7, 2.4], [0.3, 0.9], [0.3, -0.25], [0, -0.1], -1.5);
  const ngoiDay = dang(-0.15, [2.3, 3], [0.4, 1.2], [1.45, 1.4], [1.3, 1.2], -0.35);
  // ngồi bệt ngủ gật, đầu ngả ra sau
  const ngoiNgu = dang(-0.35, [0.15, 0.5], [-0.5, -0.2], [1.55, 1.45], [1.4, 1.3], -0.15);
  // giơ chăn quá đầu rồi chụp xuống
  const giangChan = dang(-0.25, [2.6, 3], [2.4, 2.9], [0.9, -0.5], [-0.2, -1]);
  const chupChan = dang(0.85, [1.5, 1.2], [1.3, 1.1], [1.1, -0.2], [-0.7, -1.1]);
  const vacGoi = dang(-0.45, [2.9, 3.2], [2.8, 3.1], [0.6, -0.1], [-0.5, -0.6]);
  const dapGoi = dang(0.7, [1.3, 1], [1.2, 0.9], [1.1, -0.5], [-0.4, -1.2]);
  const upMat = dang(0.2, [2.2, 2.4], [1.9, 2.1], [0.1, -0.1], [-0.2, -0.5], 0.9);
  // nằm sấp giữa trời, dang tay chân
  const namSap = dang(0, [2.5, 2.7], [2, 2.3], [0.35, 0.1], [-0.35, -0.6], 1.45);
  const tho = (bien, nhip) => t => [1 + Math.sin(t * nhip) * bien, 1 - Math.sin(t * nhip) * bien];

  DIEN['den-sp'] = [
    [0, { p: 'swingw', quay: t => (t / 11) * 2 * PI, k: 0.7 }], // xoay cả người lấy đà
    [11, { p: 'toss', k: 0.8 }],
    [21, { p: dang(0.05, [1.6, 2.2], [0.3, 0.8], [0.45, 0], [-0.4, -0.5]), k: 0.25 }] // chìa tay chờ gối về
  ];
  DIEN['den-un'] = [
    [0, { p: ngap, to: [0.95, 1.07], k: 0.4 }],
    [12, { p: namNgua, to: tho(0.035, 0.11), k: 0.3 }],
    [106, { p: ngoiDay, k: 0.3 }],
    [118, { p: 'idle', k: 0.4 }]
  ];
  DIEN['den-ti'] = [
    [0, { p: giangChan, k: 0.35 }],
    [18, { p: chupChan, k: 0.75 }],
    [32, { p: 'crouch', k: 0.25 }]
  ];
  DIEN['den-su'] = [
    [0, { p: vacGoi, cao: t => Math.min(1, t / 16) * 0.35, to: [0.94, 1.08], k: 0.4 }],
    [16, { p: dapGoi, to: t => (t % 10 < 4 ? [1.14, 0.86] : [1, 1]), k: 0.8 }],
    [46, { p: upMat, k: 0.3 }], // úp mặt vào gối
    [60, { p: 'idle', k: 0.3 }]
  ];
  DIEN['den-kh'] = [
    [0, { p: ngap, k: 0.5 }],
    [10, { p: namSap, k: 0.45 }],
    [52, { p: namSap, to: t => (t < 5 ? [1.18, 0.8] : [1, 1]), k: 0.8 }], // chạm đất thì bẹp một nhịp
    [61, { p: 'crouch', k: 0.3 }]
  ];
  DIEN['den-s2'] = [
    [0, { p: ngap, to: [0.94, 1.09], k: 0.4 }],
    [12, { p: ngoiNgu, to: tho(0.07, (2 * PI) / 14), k: 0.4 }],
    [70, { p: ngap, k: 0.25 }],
    [82, { p: 'idle', k: 0.35 }]
  ];

  // đòn nối có nhịp riêng
  DIEN['den-n1'] = [[0, { p: 'idle', k: 0.15 }], [5, { p: 'wind', k: 0.2 }], [10, { p: 'elbow', k: 0.6 }], [20, { p: 'idle', k: 0.12 }]];
  DIEN['den-n2'] = [[0, { p: 'crouch', k: 0.2 }], [10, { p: 'high', k: 0.5, cao: t => Math.max(0, 0.15 - t * 0.012) }], [22, { p: 'idle', k: 0.15 }]];
  DIEN['den-n3'] = [[0, { p: 'headw', k: 1, cao: () => 0.2 }], [4, { p: 'head', k: 1 }], [16, { p: 'head', k: 0.3 }]];
})(window);
