// Dáng riêng cho từng chiêu của võ sĩ teo (xem DIEN trong dang.js), 2D và 3D dùng chung
(function (G) {
  const { P, DIEN } = G.Ve2;
  // dáng [thân, tay trước, tay sau, chân trước, chân sau]
  const d = (t, F, B, f = [0.4, -0.05], b = [-0.4, -0.65]) => ({ t, F, B, f, b });
  const lai = d(0.35, [0.95, 1.55], [0.85, 1.5]), // ghì tay lái
    nga = d(-0.45, [1.55, 1.75], [1.45, 1.7]), // ngả người ra sau, tay vẫn giữ lái
    cuon = d(0.7, [1.2, 2.1], [1.1, 2], [1.9, -0.3], [1.6, -0.8]), // co người lộn vòng
    nghe = d(-0.05, [0.9, 3.05], [0.15, 0.5]), // áp điện thoại vào tai
    nhun = d(-0.2, [1.1, 1.9], [-1.1, -1.9]); // nhún vai, hết nói nổi

  // Còi hơi: rút còi, ngửa lấy hơi, chúi người bóp
  DIEN['teo-sp'] = [
    [0, { p: d(0.1, [0.3, 1.2], [0.5, 2]), k: 0.5 }],
    [5, { p: d(-0.35, [1.2, 2.6], [1.1, 2.5]), to: [0.94, 1.07], k: 0.5 }],
    [12, { p: d(0.45, [1.55, 1.6], [1.4, 1.65], [0.7, 0], [-0.7, -0.8]), to: t => (t < 8 ? [1.1, 0.93] : [1, 1]), k: 0.8 }],
    [27, { p: P.idle, k: 0.3 }]
  ];
  // Nổ máy: co chân đạp cần, giậm xuống, rồi bốc đầu (xe nghiêng ở chieu-teo.js)
  DIEN['teo-un'] = [
    [0, { p: d(0.1, [0.9, 1.6], [0.8, 1.6], [1.7, -0.4]), k: 0.6 }],
    [5, { p: d(0.45, [0.9, 1.5], [0.8, 1.5]), to: [1.08, 0.92], k: 0.9 }],
    [10, { p: nga, k: 0.5 }],
    [28, { p: lai, k: 0.35 }]
  ];
  // Drift: chúi tới, bẻ lái quăng đuôi xe
  DIEN['teo-ti'] = [
    [0, { p: d(0.65, [0.9, 1.4], [0.8, 1.4]), quay: t => -t * 0.035, k: 0.6 }],
    [10, { p: nga, quay: t => -0.35 + Math.min(1.45, t * 0.24), k: 0.6 }],
    [28, { p: lai, quay: t => Math.max(0, 1.1 - t * 0.1), k: 0.4 }]
  ];
  DIEN['teo-kh'] = [
    [0, { p: d(0.2, [2.2, 2.4], [2, 2.3], [1.4, -0.3], [0.9, -0.7]), k: 0.6 }],
    [8, { p: cuon, k: 0.7 }],
    [30, { p: lai, k: 0.5 }]
  ];
  // Bom hàng: bấm số, nghe, nghe mãi không ai bắt máy, nhún vai
  DIEN['teo-su'] = [
    [0, { p: d(0.25, [0.9, 2.2], [0.7, 1.9]), k: 0.6 }],
    [6, { p: nghe, k: 0.5 }],
    [22, { p: nghe, quay: t => Math.sin(t * 0.5) * 0.25 }],
    [34, { p: nhun, to: [1.06, 0.95], k: 0.5 }],
    [56, { p: d(0.4, [0.2, 0.5], [0.3, 0.6]), k: 0.25 }]
  ];
  // Năm sao: huýt còi, phất tay ra hiệu cho đoàn xe tiến lên
  DIEN['teo-s2'] = [
    [0, { p: d(-0.2, [1.2, 2.9], [-0.4, 0.3]), k: 0.5 }],
    [10, { p: d(-0.15, [2.9, 2.9], [-0.3, 0.3]), k: 0.5 }],
    [18, { p: d(0.25, [1.55, 1.6], [-0.5, 0.1]), k: 0.8 }],
    [46, { p: d(-0.1, [2.7, 2.95], [1.9, 2.5]), k: 0.3 }]
  ];
})(window);
// Đòn nối riêng
(function (G) {
  const { DIEN } = G.Ve2;
  const d = (t, F, B, f, b) => ({ t, F, B, f, b, rot: 0 });
  const thu = d(0.5, [-0.4, 1.2], [0.6, 1.8], [1.1, -0.6], [-0.7, -1.2]), // thủ vai lấy đà
    ui = d(0.75, [0.5, 1.9], [-1, -1.4], [1.3, -0.1], [-0.9, -1]), // hạ vai ủi tới
    cui = d(0.95, [-1.3, -1.6], [-1.4, -1.7], [1.5, -0.3], [-1, -1.1]); // chúi đầu húc
  DIEN['teo-n1'] = [[0, { p: thu, k: 0.55 }], [5, { p: ui, k: 0.9 }], [15, { p: 'idle', k: 0.3 }]];
  DIEN['teo-n2'] = [[0, { p: thu, k: 0.55 }], [6, { p: cui, k: 0.9 }], [20, { p: 'idle', k: 0.3 }]];
})(window);
