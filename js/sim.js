// Lõi trận đấu: tất định (chỉ + - * /), không đụng DOM, không Math.random => chạy giống hệt trên mọi máy.
(function (G) {
  // ================ BẢNG CHÚ GIẢI TÊN VIẾT TẮT ================
  // IN  phím bấm: L trái, R phải, U nhảy, D ngồi, P đấm, K đá, S chiêu, X siêu (mỗi phím 1 bit)

  // Đòn đánh (BASE, STR, sp, un, su). Thời gian tính bằng khung hình, 60 khung = 1 giây
  //   s / a / r     khởi động / hiệu lực / hồi
  //   box           vùng đánh trúng
  //   dmg, push     sát thương, lực đẩy lùi
  //   stun / bl     thời gian choáng khi trúng / khi đỡ
  //   lv            cấp đòn: chỉ được huỷ sang đòn cấp cao hơn (1 đấm, 2 đá, 3 chiêu, 4 siêu)
  //   pose          tên dáng, khai báo ở P trong render.js
  //   cr, air       đòn khi ngồi, đòn khi nhảy
  //   low, high     phải ngồi đỡ, phải đứng đỡ
  //   kd, thr       đánh ngã, đòn quật (không đỡ được)
  //   n, gap        số lần trúng, khoảng cách giữa hai lần
  //   nx, end, str  đòn kế tiếp theo nút bấm, đòn kết, đánh dấu đòn nối riêng
  //   lift, jug     hất tung, độ nảy khi đánh người đang bay
  //   spawn         đạn được tạo ra; at = khung hình tạo, k = loại đạn, aim = canh theo vị trí đối thủ

  // Võ sĩ (CH): sp chiêu thường, un chiêu độc nhất, su siêu, pow hệ số sát thương, reach hệ số tầm đánh
  //             mv toàn bộ đòn theo tên, cb danh sách combo (cả hai được ghép ở vòng lặp sau COMBO)
  // Người chơi: xem player(). Trận đấu: xem create()
  // ============================================================
  const IN = { L: 1, R: 2, U: 4, D: 8, P: 16, K: 32, S: 64, X: 128 };
  const WORLD = 1700,
    VIEW = 1280,
    GRAV = 0.9,
    MAXHP = 1000;
  // box = [x trước mặt, y thấp nhất, rộng, cao], gốc ở bàn chân, y hướng lên
  // Đòn cơ bản ai cũng có; pow và reach của từng võ sĩ được nhân vào sau
  const BASE = {
    punch: {
      s: 5, a: 3, r: 9, box: [20, 145, 95, 45], dmg: 45, stun: 17, bl: 12, push: 6, lv: 1, pose: 'punch'
    },
    kick: {
      s: 8, a: 4, r: 14, box: [20, 85, 125, 65], dmg: 70, stun: 20, bl: 14, push: 9, lv: 2, pose: 'kick'
    },
    cpunch: {
      s: 5, a: 3, r: 8, box: [20, 75, 95, 45], dmg: 40, stun: 16, bl: 11, push: 6, lv: 1, pose: 'cpunch',
      cr: 1
    },
    ckick: {
      s: 8, a: 4, r: 18, box: [20, 0, 130, 45], dmg: 60, stun: 20, bl: 13, push: 7, lv: 2, pose: 'ckick',
      cr: 1, low: 1, kd: 1
    },
    jpunch: {
      s: 5, a: 9, r: 20, box: [5, 40, 90, 90], dmg: 60, stun: 19, bl: 13, push: 6, lv: 1, pose: 'jpunch',
      air: 1, high: 1
    },
    jkick: {
      s: 6, a: 11, r: 20, box: [5, 5, 105, 85], dmg: 75, stun: 21, bl: 14, push: 7, lv: 2, pose: 'jkick',
      air: 1, high: 1
    },
    throw: {
      s: 4, a: 2, r: 24, box: [0, 60, 95, 120], dmg: 115, stun: 20, bl: 0, push: 10, lv: 2, pose: 'throw',
      thr: 1, kd: 1
    }
  };
  // Mười võ sĩ: chỉ số và ba chiêu
  const CH = [
    {
      id: 'daxay', name: 'Đá Xay', tag: 'Đô vật – chậm mà trâu', hp: 1030, walk: 3.5, jump: 16.5, pow: 1.02,
      reach: 1.02,
      sp: {
        name: 'Bong bóng chat', s: 14, a: 1, r: 20, pose: 'cast', lv: 3,
        spawn: [{ at: 14, k: 'chat', x: 80, y: 130, vx: 7, w: 74, h: 60, dmg: 72, stun: 22, bl: 16, push: 9 }]
      },
      un: {
        name: 'Cối Đá Nghiền', s: 22, a: 5, r: 15, cd: 110, pose: 'slam', lv: 3,
        leap: { at: 4, vy: 8.5, vx: 5 }, box: [-40, 0, 170, 150], dmg: 56, stun: 22, bl: 17, push: 4,
        rng: [120, 420],
        spawn: [
          {
            at: 23, k: 'quake', x: 110, y: 27, vx: 10, w: 90, h: 50, dmg: 66, stun: 24, bl: 18, push: 7,
            low: 1, kd: 1, life: 48
          }
        ]
      },
      su: {
        name: 'BÃO THÔNG BÁO', s: 8, a: 60, r: 22, pose: 'cast', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5].map(i => ({
          at: 10 + i * 9,
          k: 'noti', x: 70,
          y: [150, 95, 180, 70, 160, 110][i],
          vx: 13, w: 56, h: 50, dmg: 55, stun: 26, bl: 16, push: 4,
          kd: i === 5 ? 1 : 0,
          big: 1
        }))
      }
    },
    {
      id: 'vit', name: 'Vịt', tag: 'Bí ẩn – lướt xuyên người', hp: 910, walk: 4.2, jump: 17, pow: 1,
      reach: 1.05,
      sp: {
        name: 'Bóng ma lướt', s: 10, a: 16, r: 15, pose: 'dash', lv: 3, vx: 17, ghost: 1,
        box: [-30, 40, 110, 150], dmg: 90, stun: 22, bl: 14, push: 6, kd: 1
      },
      un: {
        name: 'Hoán Ảnh', s: 26, a: 4, r: 24, cd: 130, pose: 'slash', lv: 3, van: [6, 18], tele: 16,
        box: [0, 50, 135, 140], dmg: 86, stun: 22, bl: 13, push: 8, kd: 1, rng: [180, 900]
      },
      su: {
        name: 'NUỐT VÀO BÓNG TỐI', s: 12, a: 40, r: 28, pose: 'cast', lv: 4, box: [0, 0, 400, 260], n: 5,
        gap: 8, dmg: 72, stun: 24, bl: 16, push: 1, kd: 1, fx: 'dark'
      }
    },
    {
      id: 'nhatminh', name: 'Nhật Minh', tag: 'Tốc độ – nhảy cao', hp: 1090, walk: 5.3, jump: 18.5, pow: 1.08,
      reach: 1.03,
      sp: {
        name: 'Thỏ đá liên hoàn', s: 8, a: 24, r: 11, pose: 'flurry', lv: 3, vx: 8, box: [10, 60, 130, 110],
        n: 4, gap: 6, dmg: 34, stun: 20, bl: 14, push: 5, kd: 1
      },
      un: {
        name: 'Thỏ Đạp Trăng', s: 6, a: 14, r: 24, cd: 80, pose: 'moonkick', lv: 3,
        leap: { at: 6, vy: 14, vx: 4 }, box: [-10, 70, 125, 170], dmg: 88, stun: 22, bl: 13, push: 7, kd: 1,
        rng: [0, 120]
      },
      su: {
        name: 'MƯA CÀ RỐT', s: 10, a: 50, r: 16, pose: 'cheer', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 7,
          k: 'carrot', aim: 1,
          x: [0, -70, 70, 0, -40, 40, 0][i],
          y: 560, vx: 0, vy: -17, w: 70, h: 90, dmg: 66, stun: 30, bl: 14, push: 1,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      }
    },
    {
      id: 'namtuan', name: 'Nam Tuấn', tag: 'Đánh xa – khoa học', hp: 1000, walk: 4.1, jump: 16.5, pow: 1.02,
      reach: 1.03,
      sp: {
        name: 'Tia sáng', s: 12, a: 1, r: 19, pose: 'point', lv: 3,
        spawn: [
          { at: 13, k: 'beam', x: 90, y: 160, vx: 15, w: 96, h: 24, dmg: 82, stun: 20, bl: 14, push: 8 }
        ]
      },
      un: {
        name: 'Bình Phản Ứng', s: 14, a: 1, r: 20, cd: 150, pose: 'toss', lv: 3, rng: [260, 600],
        spawn: [
          {
            at: 14, k: 'flask', x: 60, y: 190, vx: 8, vy: 10, g: 0.6, w: 44, h: 50, dmg: 48, stun: 20, bl: 13,
            push: 6
          }
        ]
      },
      su: {
        name: 'THÍ NGHIỆM NỔ', s: 10, a: 46, r: 22, pose: 'cast', lv: 4,
        spawn: [0, 1, 2, 3].map(i => ({
          at: 12 + i * 11,
          k: 'boom',
          x: 130 + i * 150,
          y: 100, vx: 0, w: 180, h: 200, dmg: 58, stun: 30, bl: 16, push: 9, n: 2, gap: 6, life: 16,
          kd: i === 3 ? 1 : 0,
          big: 1
        }))
      }
    },
    {
      id: 'moon', name: 'Moon', tag: 'Cân bằng – dễ chơi', hp: 1000, walk: 4.4, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Sóng chữ V', s: 13, a: 1, r: 23, pose: 'vsign', lv: 3,
        spawn: [{ at: 12, k: 'vee', x: 80, y: 150, vx: 10, w: 62, h: 70, dmg: 70, stun: 21, bl: 15, push: 9 }]
      },
      un: { name: 'Khiên Nguyệt', s: 4, a: 20, r: 26, cd: 150, pose: 'guard', lv: 3, ctr: 1, rng: [0, 0] },
      su: {
        name: 'DOUBLE PEACE', s: 10, a: 34, r: 24, pose: 'vsign', lv: 4,
        spawn: [0, 1].map(i => ({
          at: 12 + i * 18,
          k: 'bigvee', x: 90, y: 130, vx: 12, w: 130, h: 180, dmg: 58, stun: 28, bl: 16, push: 5, n: 3,
          gap: 6, kd: i, big: 1
        }))
      }
    },
    {
      id: 'tiendao', name: 'Tiến Đào', tag: 'Tầm xa – đánh bật đạn', hp: 1000, walk: 4, jump: 16.5, pow: 1,
      reach: 1.05,
      sp: {
        name: 'Vung gậy', s: 15, a: 6, r: 23, pose: 'swing', lv: 3, vx: 3, box: [0, 50, 195, 160], dmg: 90,
        stun: 23, bl: 15, push: 13, kd: 1, reflect: 1
      },
      un: {
        name: 'Bóng Xoáy', s: 15, a: 4, r: 22, cd: 90, pose: 'swing', lv: 3, rng: [240, 900],
        spawn: [
          {
            at: 16, k: 'ball', x: 90, y: 140, vx: 11, vy: 2, g: 0.7, bn: 2, w: 46, h: 46, dmg: 68, stun: 21,
            bl: 14, push: 8
          }
        ]
      },
      su: {
        name: 'HOME RUN', s: 14, a: 9, r: 28, pose: 'swing', lv: 4, vx: 15, box: [0, 20, 230, 230], dmg: 290,
        stun: 30, bl: 20, push: 22, kd: 1, reflect: 1
      }
    },
    {
      id: 'linhdau', name: 'Linh Đậu', tag: 'Áp sát – combo dồn dập', hp: 1130, walk: 5, jump: 17.5, pow: 1,
      reach: 0.98,
      sp: {
        name: 'Vồ mồi', s: 8, a: 18, r: 11, pose: 'pounce', lv: 3, vx: 13, hop: 8, box: [0, 20, 100, 150],
        dmg: 96, stun: 22, bl: 12, push: 8, kd: 1
      },
      un: {
        name: 'Vuốt Bão', s: 8, a: 24, r: 8, cd: 110, pose: 'claw', lv: 3, vx: 4, box: [0, 40, 140, 140],
        n: 3, gap: 8, dmg: 38, stun: 22, bl: 18, push: 3, lift: 1, rng: [0, 170]
      },
      su: {
        name: 'CUỒNG PHONG', s: 9, a: 48, r: 24, pose: 'spin', lv: 4, vx: 7.5, box: [-70, 20, 180, 200], n: 7,
        gap: 7, dmg: 60, stun: 24, bl: 14, push: 5, kd: 1, fx: 'wind'
      }
    },
    {
      id: 'pe', name: 'Pe', tag: 'Kiểm soát khoảng cách', hp: 1020, walk: 4.4, jump: 17, pow: 0.97,
      reach: 1.03,
      sp: {
        name: 'Quất nơ lụa', s: 11, a: 8, r: 17, pose: 'whip', lv: 3, box: [0, 90, 330, 70], dmg: 92,
        stun: 22, bl: 14, push: 9, fx: 'ribbon'
      },
      un: {
        name: 'Nơ Trói', s: 15, a: 6, r: 22, cd: 150, pose: 'whip', lv: 3, box: [0, 90, 420, 60], dmg: 40,
        stun: 34, bl: 13, push: 5, pull: 1, fx: 'ribbon', len: 4.2, rng: [170, 430]
      },
      su: {
        name: 'LỐC XOÁY RUY BĂNG', s: 12, a: 6, r: 26, pose: 'cheer', lv: 4,
        spawn: [
          {
            at: 12, k: 'tornado', x: 110, y: 130, vx: 7, w: 140, h: 260, dmg: 60, stun: 28, bl: 14, push: 5,
            n: 6, gap: 8, life: 130, kd: 1, big: 1
          }
        ]
      }
    },
    {
      id: 'urin', name: 'Urin', tag: 'Ném quà – gài bẫy', hp: 1000, walk: 4.2, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Quà Nảy', s: 13, a: 1, r: 21, pose: 'toss', lv: 3,
        spawn: [
          {
            at: 13, k: 'gift', x: 80, y: 150, vx: 10, vy: 3, g: 0.5, bn: 1, w: 62, h: 62, dmg: 74, stun: 21,
            bl: 15, push: 8
          }
        ]
      },
      un: {
        name: 'Hộp Quà Lò Xo', s: 12, a: 1, r: 17, cd: 170, pose: 'slam', lv: 3, rng: [170, 520],
        spawn: [
          {
            at: 12, k: 'trap', x: 120, y: 30, vx: 0, w: 74, h: 60, dmg: 52, stun: 30, bl: 14, push: 3,
            lift: 1, wait: 14, life: 200
          }
        ]
      },
      su: {
        name: 'QUÀ KHỔNG LỒ', s: 8, a: 42, r: 20, pose: 'cheer', lv: 4,
        spawn: [
          {
            at: 8, k: 'bigbox', aim: 1, x: 0, y: 430, vx: 0, vy: -24, land: 1, w: 250, h: 230, dmg: 64,
            stun: 30, bl: 16, push: 2, n: 5, gap: 6, life: 75, kd: 1, big: 1
          }
        ]
      }
    },
    {
      id: 'den', name: 'Dền', tag: 'Ngái ngủ – phá thế thủ', hp: 1040, walk: 4.5, jump: 17.2, pow: 1,
      reach: 1.03,
      sp: {
        name: 'Gối Bay Vòng', s: 12, a: 1, r: 20, pose: 'toss', lv: 3, rng: 470,
        spawn: [
          {
            at: 12, k: 'pillow', x: 80, y: 130, vx: 15, ret: 0.3, w: 78, h: 60, dmg: 76, stun: 21, bl: 14,
            push: 8
          }
        ]
      },
      un: {
        name: 'Trùm Chăn', s: 17, a: 4, r: 27, cd: 140, pose: 'throw', lv: 3, vx: 9, thr: 1, wrap: 1,
        box: [0, 40, 125, 170], dmg: 108, stun: 20, bl: 0, push: 9, kd: 1, rng: [60, 150]
      },
      su: {
        name: 'ĐẠI CHIẾN GỐI', s: 9, a: 60, r: 20, pose: 'toss', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 8,
          k: 'pil', x: 60,
          y: [130, 170, 90, 150, 110, 185, 125][i],
          vx: 14, w: 84, h: 66, dmg: 54, stun: 27, bl: 15, push: 3,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      }
    }
  ];
  // ret: đạn quay về như boomerang; land: rơi tới sàn thì nằm lại; wait: khung hình chờ trước khi có tác dụng; wrap: hiệu ứng trùm chăn
  const still = q => q.k === 'pool' || q.k === 'trap'; // vật nằm trên sàn: không va đạn, không bị đánh bật, không khoá Chiêu
  // un = chiêu độc nhất (Ngồi + Chiêu). leap: bật nhảy; van: khung tàng hình; tele: dịch chuyển; ctr: phản đòn; lift: hất tung; pull: kéo lại gần; rng: tầm máy dùng chiêu
  const RIPOSTE = {
    s: 5, a: 6, r: 18, pose: 'punch', lv: 3, van: [0, 8], vx: 20, box: [0, 10, 200, 230], dmg: 95, stun: 24,
    bl: 14, push: 14, kd: 1, fx: 'riposte'
  };
  const POOL = {
    k: 'pool', y: 26, vx: 0, vy: 0, g: 0, w: 200, h: 48, life: 120, n: 3, gap: 34, wait: 0, dmg: 24, stun: 15,
    bl: 10, push: 2, age: 0
  };
  // ---- chuỗi đòn riêng: nx = nút bấm tiếp -> đòn kế; end = đòn kết, không huỷ được nữa ----
  // st(dáng, khởi động, hiệu lực, hồi, hộp đánh, sát thương, choáng, đẩy, thêm)
  const st = (pose, s, a, r, box, dmg, stun, push, o) =>
    Object.assign({ pose, s, a, r, box, dmg, stun, bl: stun - 6, push, lv: 1, str: 1 }, o);
  const END = { lv: 2, kd: 1, end: 1 },
    UP = nx => ({ lv: 2, lift: 1, nx });
  // air: đòn giữ người đang bị hất tung (jug = độ nảy); fin: đòn kết trên không
  const air = (pose, s, nx) =>
    st(pose, s, 4, 16, [0, 50, 145, 190], 30, 26, 3, { lv: 2, jug: 5, nx, gap: 99 });
  const fin = pose => st(pose, 8, 4, 22, [0, 0, 155, 260], 56, 24, 12, END);
  // Đòn nối riêng của từng võ sĩ. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
  const STR = {
    daxay: {
      punch: { P: 'a2' }, kick: { K: 'b2', P: 'u1' },
      a2: st('elbow', 7, 3, 13, [10, 100, 115, 80], 44, 20, 5, { nx: { K: 'a3' } }),
      a3: st('slam', 10, 4, 22, [0, 0, 140, 200], 72, 24, 9, END),
      b2: st('head', 9, 4, 22, [10, 80, 125, 100], 66, 24, 14, END),
      u1: st('upper', 8, 4, 21, [5, 60, 125, 170], 40, 22, 3, UP({ P: 'j1' })),
      j1: air('elbow', 7, { P: 'j2' }),
      j2: air('head', 7, { P: 'j3' }),
      j3: air('elbow', 7, { K: 'je' }),
      je: fin('slam')
    },
    vit: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('cross', 5, 3, 12, [15, 100, 120, 80], 34, 18, 5, { nx: { P: 'a3' } }),
      a3: st('slash', 7, 4, 20, [0, 60, 145, 130], 50, 22, 10, END),
      b2: st('high', 8, 4, 20, [10, 80, 130, 130], 34, 21, 3, UP({ P: 'j1' })),
      j1: air('cross', 6, { P: 'j2' }),
      j2: air('slash', 7, { K: 'j3' }),
      j3: air('high', 7, { P: 'je' }),
      je: fin('slash')
    },
    nhatminh: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('cross', 5, 3, 12, [15, 100, 115, 80], 37, 18, 4, { nx: { K: 'a3' } }),
      a3: st('high', 7, 4, 20, [10, 70, 125, 140], 45, 21, 3, UP({ K: 'j1' })),
      b2: st('knee', 5, 3, 13, [10, 70, 110, 90], 40, 19, 4, { lv: 2, nx: { K: 'b3' } }),
      b3: st('axe', 8, 4, 21, [0, 0, 135, 210], 64, 22, 9, END),
      j1: air('knee', 6, { K: 'j2' }),
      j2: air('high', 6, { K: 'j3' }),
      j3: Object.assign(air('knee', 6, { K: 'je' }), { stun: 44 }),
      je: fin('axe')
    },
    namtuan: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('hook', 6, 3, 12, [10, 100, 115, 80], 38, 19, 4, { nx: { P: 'a3' } }),
      a3: st('cast', 8, 4, 21, [10, 70, 140, 110], 64, 22, 20, END),
      b2: st('knee', 7, 4, 19, [10, 70, 115, 120], 44, 21, 3, UP({ P: 'j1' })),
      j1: air('hook', 6, { K: 'j2' }),
      j2: air('knee', 7, { P: 'j3' }),
      j3: air('cross', 6, { P: 'je' }),
      je: fin('cast')
    },
    moon: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('cross', 6, 3, 12, [15, 100, 118, 80], 36, 19, 5, { nx: { K: 'a3' } }),
      a3: st('high', 8, 4, 20, [10, 80, 135, 110], 60, 22, 11, END),
      b2: st('upper', 7, 4, 20, [5, 80, 115, 150], 40, 21, 3, UP({ K: 'j1' })),
      j1: air('high', 7, { P: 'j2' }),
      j2: air('cross', 6, { K: 'j3' }),
      j3: air('knee', 6, { K: 'je' }),
      je: fin('high')
    },
    tiendao: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('hook', 7, 3, 13, [10, 95, 140, 85], 36, 20, 4, { nx: { P: 'a3' } }),
      a3: st('swing', 9, 5, 22, [0, 60, 175, 130], 62, 24, 17, END),
      b2: st('upper', 8, 4, 21, [5, 60, 140, 170], 42, 22, 3, UP({ P: 'j1' })),
      j1: air('hook', 7, { P: 'j2' }),
      j2: air('upper', 7, { P: 'j3' }),
      j3: air('hook', 7, { K: 'je' }),
      je: fin('swing')
    },
    linhdau: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('claw2', 4, 3, 11, [5, 90, 115, 90], 40, 17, 3, { nx: { P: 'a3' } }),
      a3: st('claw', 5, 3, 12, [5, 90, 115, 90], 40, 18, 3, { gap: 99, nx: { P: 'a4', K: 'a5' } }),
      a4: st('claw2', 5, 3, 13, [5, 90, 115, 90], 36, 19, 3, { nx: { K: 'a5' } }),
      a5: st('axe', 8, 4, 20, [0, 0, 130, 210], 72, 22, 9, END),
      b2: st('knee', 6, 4, 18, [5, 70, 110, 130], 54, 21, 3, UP({ P: 'j1' })),
      j1: air('claw2', 5, { P: 'j2' }),
      j2: air('claw', 5, { P: 'j3' }),
      j3: air('claw2', 5, { P: 'j4' }),
      j4: air('claw', 5, { K: 'je' }),
      je: fin('axe')
    },
    pe: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('whip', 7, 4, 13, [0, 90, 190, 80], 26, 20, 2, { fx: 'ribbon', len: 1.9, nx: { P: 'a3' } }),
      a3: st('upper', 8, 4, 20, [0, 70, 150, 160], 34, 22, 3, UP({ K: 'j1' })),
      b2: st('axe', 9, 4, 21, [0, 0, 140, 210], 48, 22, 11, END),
      j1: air('knee', 7, { P: 'j2' }),
      j2: air('whip', 7, { K: 'j3' }),
      j3: air('high', 7, { K: 'je' }),
      je: fin('axe')
    },
    urin: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('hook', 6, 3, 12, [10, 100, 118, 80], 37, 19, 4, { nx: { K: 'a3' } }),
      a3: st('knee', 8, 4, 21, [10, 70, 125, 120], 62, 22, 13, END),
      b2: st('upper', 7, 4, 20, [5, 80, 118, 150], 41, 21, 3, UP({ K: 'j1' })),
      j1: air('knee', 6, { P: 'j2' }),
      j2: air('hook', 6, { P: 'j3' }),
      j3: air('cross', 6, { K: 'je' }),
      je: fin('slam')
    },
    den: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('elbow', 6, 3, 13, [10, 95, 120, 85], 37, 19, 4, { nx: { P: 'a3' } }),
      a3: st('swing', 9, 4, 22, [0, 60, 155, 130], 62, 23, 14, END),
      b2: st('high', 7, 4, 20, [10, 75, 125, 135], 42, 21, 3, UP({ K: 'j1' })),
      j1: air('high', 6, { P: 'j2' }),
      j2: air('elbow', 6, { K: 'j3' }),
      j3: air('knee', 6, { P: 'je' }),
      je: fin('swing')
    }
  };
  // combo mẫu cho hồ sơ võ sĩ, menu tạm dừng: P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
  const COMBO = {
    daxay: [
      ['Chày Giã Cối', 'PPK', 'a3'],
      ['Húc Đổ Tường', 'PKK', 'b2'],
      ['Xay Nhuyễn', 'PPX'],
      ['Cối Xay Gió', 'PKPPPPK', 'je'],
      ['Xay Trên Không', 'PKPPPS'],
      ['Nghiền Thành Bột', 'PKPPPPX']
    ],
    vit: [
      ['Ba Nhát Bóng Đêm', 'PPP', 'a3'],
      ['Bóng Hất Bóng Lướt', 'PKKS', 'b2'],
      ['Màn Đêm Khép Lại', 'PKX'],
      ['Bảy Bóng Ma', 'PKKPPKP', 'je'],
      ['Bóng Đuổi Bóng', 'PKKPPKS'],
      ['Đêm Không Lối Thoát', 'PKKPPKX']
    ],
    nhatminh: [
      ['Thỏ Giã Bánh', 'PKKK', 'b3'],
      ['Thỏ Lên Cung Trăng', 'PPKD', 'a3'],
      ['Bão Chân Thỏ', 'PKKS'],
      ['Thỏ Bay Bảy Bước', 'PPKKKKK', 'je'],
      ['Thỏ Nhảy Dây', 'PPKKKKS'],
      ['Mùa Cà Rốt', 'PPKKKKX']
    ],
    namtuan: [
      ['Phản Ứng Đẩy', 'PPP', 'a3'],
      ['Thăng Hoa', 'PKKS', 'b2'],
      ['Phản Ứng Dây Chuyền', 'PPX'],
      ['Bảy Bước Thí Nghiệm', 'PKKPKPP', 'je'],
      ['Kết Tủa Ánh Sáng', 'PKKPKPS'],
      ['Nổ Dây Chuyền', 'PKKPKPX']
    ],
    moon: [
      ['Trăng Lưỡi Liềm', 'PPK', 'a3'],
      ['Trăng Lên', 'PKPS', 'b2'],
      ['Hai Lần Hoà Bình', 'PKX'],
      ['Bảy Tuần Trăng', 'PKPKPKK', 'je'],
      ['Trăng Tròn', 'PKPKPKS'],
      ['Nguyệt Thực', 'PKPKPKX']
    ],
    tiendao: [
      ['Ba Lần Vung', 'PPP', 'a3'],
      ['Bóng Bổng', 'PKPS', 'b2'],
      ['Ăn Điểm Trực Tiếp', 'PPX'],
      ['Tâng Bóng Bảy Nhịp', 'PKPPPPK', 'je'],
      ['Bóng Không Chạm Đất', 'PKPPPPS'],
      ['Ghi Điểm Quyết Định', 'PKPPPPX']
    ],
    linhdau: [
      ['Mưa Vuốt', 'PPPPK', 'a5'],
      ['Mèo Vờn Chuột', 'PKKS', 'b2'],
      ['Vuốt Cuồng Phong', 'PPPX'],
      ['Tám Vuốt Liên Hoàn', 'PKKPPPPK', 'je'],
      ['Mèo Vồ Trên Không', 'PKKPPPPS'],
      ['Cuồng Miêu', 'PKKPPPPX']
    ],
    pe: [
      ['Múa Lụa', 'PPPS', 'a3'],
      ['Gót Giày Vàng', 'PKK', 'b2'],
      ['Vũ Điệu Lốc', 'PKX'],
      ['Bảy Nhịp Ruy Băng', 'PPPKPKK', 'je'],
      ['Lụa Bay', 'PPPKPKS'],
      ['Vòng Xoáy Dạ Hội', 'PPPKPKX']
    ],
    urin: [
      ['Gói Quà Vội', 'PPK', 'a3'],
      ['Thắt Nơ', 'PKPS', 'b2'],
      ['Bóc Quà Sớm', 'PPX'],
      ['Bảy Lớp Giấy Gói', 'PKPKPPK', 'je'],
      ['Quà Chuyển Phát', 'PKPKPPS'],
      ['Đêm Mở Quà', 'PKPKPPX']
    ],
    den: [
      ['Đập Báo Thức', 'PPP', 'a3'],
      ['Tung Chăn', 'PKKS', 'b2'],
      ['Ngủ Nướng', 'PPX'],
      ['Bảy Giấc Mơ', 'PKKKPKP', 'je'],
      ['Mơ Thấy Gối', 'PKKKPKS'],
      ['Mất Ngủ', 'PKKKPKX']
    ]
  };
  // Ghép BASE + STR + ba chiêu thành c.mv, và COMBO thành c.cb
  for (const c of CH) {
    c.mv = { special: c.sp, super: c.su, unique: c.un, riposte: RIPOSTE };
    for (const k in BASE) {
      const b = BASE[k];
      c.mv[k] = Object.assign({}, b, {
        dmg: Math.round(b.dmg * c.pow),
        box: [b.box[0], b.box[1], b.thr ? b.box[2] : Math.round(b.box[2] * c.reach), b.box[3]]
      });
    }
    const S = STR[c.id];
    for (const k in S)
      if (S[k].pose) c.mv[k] = Object.assign({}, S[k], { dmg: Math.round(S[k].dmg * c.pow) });
      else c.mv[k].nx = S[k];
    c.mv.cpunch.nx = S.punch;
    c.cb = COMBO[c.id].map(([name, keys, last]) => {
      if (last) c.mv[last].name = name;
      return { name, keys };
    });
  }

  // Trạng thái một người chơi. c = số thứ tự võ sĩ trong CH, i = 0 bên trái, 1 bên phải
  //   st / sf      đang làm gì (idle, crouch, jump, atk, hit, block, knock, down, getup, win) / đã bao nhiêu khung hình
  //   mv, ch       đòn đang ra, có phải nối từ đòn trước không
  //   nh, hit      số lần đòn này đã trúng, khung hình trúng đầu tiên
  //   stun, combo  thời gian choáng còn lại, số đòn liên tiếp đang phải chịu
  //   cd / uc      hồi chiêu thường / chiêu độc nhất
  //   inv, crb     khung hình bất tử còn lại, đang ngồi đỡ
  //   jg           đã bị hất tung trong combo này (mỗi combo chỉ một lần)
  //   pi           phím đang giữ
  //   b, bt        phím vừa bấm chờ xử lý, thời gian còn nhớ
  //   b2, bm       hàng đợi phím bấm sớm, khoảng thời gian gộp hai phím bấm cùng lúc
  const player = (c, i) => ({
    c,
    x: i ? 1100 : 600,
    y: 0, vx: 0, vy: 0,
    dir: i ? -1 : 1,
    hp: CH[c].hp,
    meter: 0, st: 'idle', sf: 0, mv: '', nh: 0, hit: 0, stun: 0, pi: 0, b: 0, bt: 0, combo: 0, cd: 0, uc: 0,
    inv: 0, crb: 0, b2: 0, bm: 0, ch: 0, jg: 0
  });
  // Trạng thái cả trận
  //   f, t         tổng số khung hình, số khung hình trong giai đoạn hiện tại
  //   ph           giai đoạn: intro -> fight -> ko -> (intro hiệp sau | over)
  //   time         thời gian còn lại của hiệp, tính bằng khung hình
  //   p, pr        hai người chơi, các viên đạn đang bay
  //   stop, flash  khung hình đứng hình khi trúng đòn, ai đang tung siêu
  //   win, wins    người thắng (-1 là hoà), số hiệp thắng
  //   tr, ev       chế độ luyện tập, sự kiện của khung hình này (cho hình và tiếng)
  function create(c0, c1, opt) {
    return {
      f: 0, ph: 'intro', t: 0,
      time: 60 * 60,
      round: 1, wins: [0, 0],
      p: [player(c0, 0), player(c1, 1)],
      pr: [], stop: 0, flash: -1, win: -1,
      tr: opt && opt.training ? 1 : 0,
      ev: []
    };
  }
  // Chép trạng thái, để online quay lui được
  const clone = s => {
    const r = Object.assign({}, s);
    r.wins = s.wins.slice();
    r.p = [Object.assign({}, s.p[0]), Object.assign({}, s.p[1])];
    r.pr = s.pr.map(q => Object.assign({}, q));
    r.ev = [];
    return r;
  };
  // Mã kiểm trạng thái, để hai máy so xem có lệch nhau không
  function hash(s) {
    let h = 7;
    const a = v => {
      h = (Math.imul(h, 31) + Math.round(v * 64)) | 0;
    };
    a(s.f);
    a(s.time);
    a(s.round);
    a(s.wins[0]);
    a(s.wins[1]);
    a(s.stop);
    a(s.pr.length);
    for (const p of s.p) {
      a(p.x);
      a(p.y);
      a(p.vx);
      a(p.vy);
      a(p.hp);
      a(p.meter);
      a(p.sf);
      a(p.stun);
      a(p.b);
      a(p.b2);
      a(p.bt);
      a(p.uc);
      a(p.dir);
      a(p.st.length);
    }
    for (const q of s.pr) {
      a(q.x);
      a(q.y);
      a(q.o);
      a(q.life);
      a(q.n);
    }
    return h;
  }
  // Đổi trạng thái / đang rảnh / đang tàng hình
  const set = (p, st) => {
    p.st = st;
    p.sf = 0;
  };
  const free = p => p.st === 'idle' || p.st === 'crouch';
  const gone = p => {
    const m = p.st === 'atk' && CH[p.c].mv[p.mv];
    return !!(m && m.van && p.sf >= m.van[0] && p.sf < m.van[1]);
  };
  // Vùng có thể bị đánh trúng [x, y, rộng, cao]; null là đang bất khả xâm phạm
  function hurt(p) {
    if (p.inv > 0 || p.st === 'knock' || p.st === 'down' || p.st === 'getup' || gone(p)) return null;
    if (p.st === 'atk') {
      const m = CH[p.c].mv[p.mv];
      if (m.ghost && p.sf >= m.s && p.sf < m.s + m.a) return null;
      if (p.mv === 'super' && p.sf <= m.s) return null;
    }
    const cr = p.st === 'crouch' || (p.st === 'atk' && CH[p.c].mv[p.mv].cr) || (p.st === 'block' && p.crb);
    return p.y > 0 ? [p.x - 34, p.y + 20, 68, 190] : [p.x - 36, 0, 72, cr ? 165 : 250];
  }
  // Hai hình chữ nhật có chạm nhau không
  const hits = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  function atkBox(p, m) {
    const b = m.box;
    return [p.dir > 0 ? p.x + b[0] : p.x - b[0] - b[2], p.y + b[1], b[2], b[3]];
  }
  const qBox = q => [q.x - q.w / 2, q.y - q.h / 2, q.w, q.h];
  const gain = (p, n) => {
    p.meter = Math.min(100, p.meter + n);
  };

  // hàng đợi phím: mỗi nút 5 bit trong b2, nhớ tối đa 5 nút để bấm nhanh chuỗi dài không bị rơi
  const queue = (p, e) => {
    let n = 0;
    while (p.b2 >> n) n += 5;
    if (n < 25) p.b2 |= ((e >> 4) | (e & IN.D ? 16 : 0)) << n;
  };
  const next = p => {
    const q = p.b2 & 31;
    p.b2 >>= 5;
    return ((q & 15) << 4) | (q & 16 ? IN.D : 0);
  };
  const BUF = 12; // số khung hình nhớ phím bấm sớm
  // Bắt đầu ra đòn mv
  function start(s, i, mv, ch) {
    // ch = nối từ đòn trước
    const p = s.p[i],
      m = CH[p.c].mv[mv];
    p.st = 'atk';
    p.sf = 0;
    p.mv = mv;
    p.nh = 0;
    p.hit = 0;
    p.b = next(p);
    p.bt = p.b ? BUF : 0;
    p.ch = ch ? 1 : 0;
    if (m.name && m.str) s.ev.push(['chain', i, mv]);
    if (!m.air) p.vx = 0;
    if (mv === 'super') {
      p.meter = 0;
      s.stop = 42;
      s.flash = i;
      s.ev.push(['super', i]);
    } else s.ev.push([mv === 'special' || mv === 'unique' ? mv : 'whoosh', i]);
  }
  // Chọn đòn theo phím đang chờ, xét theo thứ tự: siêu, độc nhất, chiêu, đòn nối, quật, đá, đấm
  function pick(s, i, lv) {
    // lv = cấp chiêu hiện tại; chỉ được huỷ sang cấp cao hơn
    const p = s.p[i],
      b = p.b,
      air = p.y > 0,
      cr = p.pi & IN.D,
      m = p.st === 'atk' ? CH[p.c].mv[p.mv] : 0;
    if (!b || (m && m.end)) return false;
    if (!air && b & IN.X && p.meter >= 100 && lv < 4) {
      start(s, i, 'super');
      return true;
    }
    if (!air && (cr || b & IN.D) && b & IN.S && lv < 3) {
      if (p.uc === 0 && !(CH[p.c].un.spawn && s.pr.some(q => q.o === i))) {
        start(s, i, 'unique');
        p.uc = CH[p.c].un.cd;
        return true;
      }
    } else if (
      !air &&
      b & IN.S &&
      lv < 3 &&
      p.cd === 0 &&
      !(CH[p.c].sp.spawn && s.pr.some(q => q.o === i && !still(q)))
    ) {
      start(s, i, 'special');
      p.cd = 50;
      return true;
    }
    if (m && m.nx && !air) {
      const n = b & IN.K ? !cr && m.nx.K : b & IN.P && m.nx.P;
      if (n) {
        start(s, i, n, 1);
        return true;
      }
    }
    if (!air && lv === 0 && b & IN.P && b & IN.K) {
      start(s, i, 'throw');
      return true;
    }
    if (b & IN.K && lv < 2) {
      start(s, i, air ? 'jkick' : cr ? 'ckick' : 'kick', lv);
      return true;
    }
    if (b & IN.P && lv < 1) {
      start(s, i, air ? 'jpunch' : cr ? 'cpunch' : 'punch', lv);
      return true;
    }
    return false;
  }
  // Cập nhật một người chơi: đi lại, ra đòn, choáng, rồi trọng lực
  function move(s, i) {
    const p = s.p[i],
      o = s.p[1 - i],
      c = CH[p.c],
      inp = p.pi;
    p.sf++;
    if (p.cd > 0) p.cd--;
    if (p.uc > 0) p.uc--;
    if (p.inv > 0) p.inv--;
    if (p.bt > 0 && --p.bt === 0) p.b = p.b2 = 0;
    const R = inp & IN.R ? 1 : 0,
      L = inp & IN.L ? 1 : 0,
      dx = R - L;
    if (free(p)) {
      p.combo = 0;
      p.jg = 0;
      if (o.x !== p.x) p.dir = o.x > p.x ? 1 : -1;
      if (!pick(s, i, 0)) {
        if (inp & IN.U) {
          set(p, 'jump');
          p.vy = c.jump;
          p.vx = dx * (c.walk + 1.6);
          p.y = 0.01;
          s.ev.push(['jump', i]);
        } else if (inp & IN.D) {
          if (p.st !== 'crouch') set(p, 'crouch');
          p.vx = 0;
        } else {
          if (p.st !== 'idle') set(p, 'idle');
          p.vx = dx * (dx === p.dir ? c.walk : c.walk * 0.8);
        }
      }
    } else if (p.st === 'jump') pick(s, i, 0);
    else if (p.st === 'atk') {
      const m = c.mv[p.mv];
      if (
        p.sf <= 3 &&
        !p.ch &&
        !m.air &&
        m.lv <= 2 &&
        !m.thr &&
        p.b & (p.mv === 'punch' || p.mv === 'cpunch' ? IN.K : IN.P)
      )
        start(s, i, 'throw');
      else if (!(p.hit && p.sf > p.hit + 1 && pick(s, i, m.lv))) {
        const on = p.sf >= m.s && p.sf < m.s + m.a;
        if (!m.air) p.vx = m.vx && on ? m.vx * p.dir : m.leap && p.y > 0 ? m.leap.vx * p.dir : p.vx * 0.7;
        if (p.ch && p.sf < m.s && p.y === 0)
          p.vx = p.dir * Math.min(13, Math.max(0, (o.x - p.x) * p.dir - 122) / (m.s - p.sf)); // bước theo để đòn nối không hụt
        if (m.hop && p.sf === m.s) {
          p.vy = m.hop;
          p.y = 0.01;
        }
        if (m.leap && p.sf === m.leap.at) {
          p.vy = m.leap.vy;
          p.y = 0.01;
          if (m.pose === 'moonkick') s.ev.push(['moonkick', i, p.x, p.dir]);
        }
        if (m.van && m.tele && p.sf === m.van[0]) s.ev.push(['vanish', i, p.x, p.dir]);
        if (m.tele === p.sf) {
          // hiện ra sau lưng; sát tường thì hiện ngay trước mặt
          const x = o.x + p.dir * 95;
          if (x < 45 || x > WORLD - 45) p.x = o.x - p.dir * 95;
          else {
            p.x = x;
            p.dir = -p.dir;
          }
          s.ev.push(['appear', i, p.x, p.dir]);
        }
        if (m.pose === 'claw2' && p.sf === m.s) s.ev.push(['claw', i, p.x, p.dir, 1]);
        if (m.pose === 'claw' && on && (p.sf - m.s) % m.gap === 0)
          s.ev.push(['claw', i, p.x, p.dir, (p.sf - m.s) / m.gap]);
        if (m.spawn)
          for (const q of m.spawn)
            if (q.at === p.sf) {
              s.pr.push({
                o: i,
                x: q.aim ? o.x + q.x : p.x + p.dir * q.x,
                y: q.y,
                vx: q.vx * p.dir,
                vy: q.vy || 0,
                w: q.w,
                h: q.h,
                k: q.k,
                dmg: q.dmg,
                stun: q.stun,
                bl: q.bl,
                push: q.push,
                kd: q.kd || 0,
                n: q.n || 1,
                gap: q.gap || 1,
                wait: q.wait || 0,
                life: q.life || 170,
                big: q.big || 0,
                d: p.dir,
                age: 0,
                low: q.low || 0,
                g: q.g || 0,
                bn: q.bn || 0,
                ret: q.ret || 0,
                lift: q.lift || 0,
                land: q.land || 0
              });
              s.ev.push([q.k === 'boom' || q.k === 'quake' ? q.k : 'shoot', i, p.x, p.dir]);
            }
        if (p.sf >= m.s + m.a + m.r) set(p, p.y > 0 ? 'jump' : 'idle');
      }
    } else if (p.st === 'hit' || p.st === 'block') {
      p.vx *= 0.86;
      if (--p.stun <= 0) set(p, p.y > 0 ? 'jump' : 'idle');
    } else if (p.st === 'down') {
      p.vx *= 0.8;
      if (p.sf > 28 && p.hp > 0) set(p, 'getup');
    } else if (p.st === 'getup') {
      p.vx = 0;
      if (p.sf > 16) {
        set(p, 'idle');
        p.inv = 10;
      }
    }
    // vật lý
    p.x += p.vx;
    if (p.y > 0 || p.vy > 0) {
      p.y += p.vy;
      p.vy -= GRAV;
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        if (p.st === 'knock') {
          set(p, 'down');
          s.ev.push(['thud', i]);
        } else if (p.st === 'jump' || (p.st === 'atk' && c.mv[p.mv].air)) {
          set(p, 'idle');
          p.vx = 0;
          s.ev.push(['land', i]);
        }
      }
    }
  }
  // Xử lý một cú trúng: phản đòn, đỡ, hoặc ăn đòn. ai = người đánh, h = thông số đòn, last = lần trúng cuối của đòn
  function strike(s, ai, h, hx, hy, last, dir) {
    const a = s.p[ai],
      di = 1 - ai,
      d = s.p[di],
      inp = d.pi;
    const dm = d.st === 'atk' && CH[d.c].mv[d.mv];
    if (dm && dm.ctr && !h.thr && d.sf >= dm.s && d.sf < dm.s + dm.a) {
      // Khiên Nguyệt: nuốt đạn, phản đòn cận chiến
      if (h.proj) {
        gain(d, 6);
        s.stop = Math.max(s.stop, 4);
        s.ev.push(['shield', di, hx, hy]);
        return;
      }
      set(a, 'hit');
      a.stun = 28;
      a.vx = 0;
      d.dir = a.x > d.x ? 1 : -1;
      d.sf = 0;
      d.mv = 'riposte';
      d.nh = 0;
      d.hit = 0;
      d.b = 0;
      s.stop = 18;
      s.ev.push(['counter', di, d.x, 140]);
      return;
    }
    const back = d.dir > 0 ? inp & IN.L : inp & IN.R,
      cr = inp & IN.D;
    if (
      !h.thr &&
      d.y === 0 &&
      (d.st === 'block' || (free(d) && back)) &&
      !(h.low && !cr) &&
      !(h.high && cr)
    ) {
      set(d, 'block');
      d.stun = h.bl;
      d.crb = cr ? 1 : 0;
      d.vx = dir * h.push * 0.9;
      if (h.chip) d.hp = Math.max(1, d.hp - Math.round(h.dmg * 0.12));
      gain(d, 3);
      gain(a, h.sup ? 0 : 3);
      s.stop = Math.max(s.stop, 4);
      s.ev.push(['block', di, hx, hy]);
    } else {
      const dmg = Math.max(
        1,
        Math.round(h.dmg * (d.combo < 7 ? 1 - d.combo * 0.09 : Math.max(0.25, 0.4 - (d.combo - 7) * 0.02)))
      );
      d.combo++;
      d.hp = Math.max(0, d.hp - dmg);
      gain(d, 5);
      if (!h.sup) gain(a, 8);
      const jug = (h.sup || h.jug || !last) && d.st === 'hit' && d.y > 0; // giữ được người đang bị hất tung
      const kd =
        (h.kd && last) ||
        (d.y > 0 && !jug) ||
        (d.jg && last && !h.jug && !h.sup) ||
        d.hp === 0 ||
        d.combo >= 20; // mỗi combo chỉ được hất tung một lần
      if (h.lift && last && !kd) {
        set(d, 'hit');
        d.jg = 1;
        d.stun = 32;
        d.vy = 13;
        d.y = 0.01;
        d.vx = dir * 3;
      } // hất tung: còn đánh tiếp được
      else if (kd) {
        set(d, 'knock');
        d.vy = h.push > 18 ? 15 : 10;
        d.y = Math.max(d.y, 0.01);
        d.vx = dir * (4 + h.push * 0.4);
      } else {
        set(d, 'hit');
        d.stun = Math.max(9, h.stun - Math.floor(d.combo / 2));
        d.vx = dir * h.push;
        if (jug) d.vy = h.jug || 4;
      }
      if (h.pull) {
        const g = Math.abs(d.x - a.x) - 105;
        d.vx = (-dir * Math.max(0, g)) / (kd ? 24 : 6.1);
        s.ev.push(['bind', di, d.x, hy]);
      }
      if (h.wrap) s.ev.push(['blanket', di, d.x, hy]);
      s.stop = Math.max(s.stop, h.end ? 11 : h.dmg > 65 ? 9 : 6);
      s.ev.push([h.thr ? 'throw' : h.dmg > 65 || kd ? 'heavy' : 'light', di, hx, hy, dmg, d.combo]);
    }
    if ((d.x < 60 || d.x > WORLD - 60) && !h.proj && !h.pull && a.y === 0) a.vx = -dir * h.push;
  }
  // Tìm mọi cú trúng: đòn tay chân trước, rồi di chuyển đạn, đạn chạm đạn, đạn trúng người
  function combat(s) {
    const todo = [];
    for (let i = 0; i < 2; i++) {
      const p = s.p[i],
        o = s.p[1 - i];
      if (p.st !== 'atk') continue;
      const m = CH[p.c].mv[p.mv];
      if (!m.box || p.sf < m.s || p.sf >= m.s + m.a) continue;
      const box = atkBox(p, m);
      if (m.reflect)
        for (const q of s.pr)
          if (q.o !== i && !still(q) && hits(box, qBox(q))) {
            q.o = i;
            q.vx = q.vx ? -q.vx * 1.25 : 0;
            q.d = -q.d;
            q.vy = 0;
            q.life = 100;
            s.ev.push(['reflect', i, q.x, q.y]);
          }
      const n = m.n || 1,
        w = n === 1 ? 0 : Math.min(n - 1, Math.floor((p.sf - m.s) / m.gap));
      if (p.nh > w) continue;
      const hb = hurt(o);
      if (!hb || !hits(box, hb)) continue;
      if (m.thr && (o.y > 0 || o.st === 'hit' || o.st === 'block')) continue;
      p.nh = w + 1;
      p.hit = p.hit || p.sf;
      const y = Math.min(Math.max(p.y + m.box[1] + m.box[3] / 2, hb[1] + 25), hb[1] + hb[3] - 25);
      todo.push([
        i,
        {
          dmg: m.dmg,
          stun: m.stun,
          bl: m.bl,
          push: m.push,
          kd: m.kd,
          low: m.low,
          high: m.high,
          thr: m.thr,
          chip: m.lv > 2,
          sup: m.lv > 3,
          lift: m.lift,
          pull: m.pull,
          end: m.end,
          jug: m.jug,
          wrap: m.wrap
        },
        o.x - p.dir * 20,
        y,
        w === n - 1,
        p.dir
      ]);
    }
    for (const t of todo) strike(s, t[0], t[1], t[2], t[3], t[4], t[5]);
    for (const q of s.pr) {
      if (q.ret) {
        q.vx -= q.ret * q.d;
        if (q.vx * q.d < 0 && (s.p[q.o].x - q.x) * q.d > -40) q.life = 0;
      } // gối bay về tay chủ
      q.vy -= q.g;
      q.x += q.vx;
      q.y += q.vy;
      q.life--;
      if (q.land && q.y < q.h / 2) {
        q.y = q.h / 2;
        q.vy = 0;
        q.land = 0;
        s.ev.push(['boxland', q.o, q.x, 10]);
      }
      if (q.g && q.y < 24) {
        if (q.k === 'flask') {
          Object.assign(q, POOL);
          s.ev.push(['splash', q.o, q.x, 10]);
        } else if (q.bn > 0) {
          q.bn--;
          q.y = 24;
          q.vy = 12;
          s.ev.push(['bounce', q.o, q.x, 10]);
        }
      }
      q.age++;
      if (q.wait > 0) q.wait--;
      if (q.y < 20 || q.x < -120 || q.x > WORLD + 120) q.life = 0;
    }
    for (const q of s.pr)
      for (const r of s.pr)
        if (
          q.o === 0 &&
          r.o === 1 &&
          q.life > 0 &&
          r.life > 0 &&
          q.k !== 'boom' &&
          r.k !== 'boom' &&
          !still(q) &&
          !still(r) &&
          hits(qBox(q), qBox(r))
        ) {
          if (q.big <= r.big) q.life = 0;
          if (r.big <= q.big) r.life = 0;
          s.ev.push(['clash', 0, (q.x + r.x) / 2, (q.y + r.y) / 2]);
        }
    for (const q of s.pr) {
      if (q.life <= 0 || q.wait > 0) continue;
      const o = s.p[1 - q.o],
        hb = hurt(o);
      if (!hb || !hits(qBox(q), hb)) continue;
      q.n--;
      q.wait = q.gap;
      strike(
        s,
        q.o,
        {
          dmg: q.dmg,
          stun: q.stun,
          bl: q.bl,
          push: q.push,
          kd: q.kd,
          low: q.low,
          chip: 1,
          sup: q.big,
          proj: 1,
          lift: q.lift
        },
        o.x - q.d * 15,
        Math.min(Math.max(q.y, hb[1] + 25), hb[1] + hb[3] - 25),
        q.n <= 0,
        q.vx ? (q.vx > 0 ? 1 : -1) : q.d
      );
      if (q.n <= 0) {
        q.life = 0;
        if (q.k === 'trap' || q.k === 'gift' || q.k === 'bigbox') s.ev.push(['giftpop', q.o, q.x, q.y]);
      }
    }
    s.pr = s.pr.filter(q => q.life > 0);
  }
  // Không cho hai người chồng lên nhau, ra khỏi sân hoặc cách quá xa
  function bodies(s) {
    const [a, b] = s.p,
      gh = p => {
        const m = p.st === 'atk' && CH[p.c].mv[p.mv];
        return p.st === 'knock' || p.st === 'down' || (m && m.ghost) || gone(p);
      };
    const cl = p => {
      p.x = Math.min(WORLD - 45, Math.max(45, p.x));
    };
    cl(a);
    cl(b);
    if (!gh(a) && !gh(b) && Math.abs(a.y - b.y) < 150) {
      const d = b.x - a.x,
        g = 88 - Math.abs(d);
      if (g > 0) {
        const k = ((d > 0 || (d === 0 && a.dir > 0) ? 1 : -1) * g) / 2;
        a.x -= k;
        b.x += k;
        cl(a);
        cl(b);
        const e = 88 - Math.abs(b.x - a.x);
        if (e > 0) {
          if (a.x <= 45 || a.x >= WORLD - 45) b.x += (k > 0 ? 1 : -1) * e;
          else a.x -= (k > 0 ? 1 : -1) * e;
        }
      }
    }
    const far = Math.abs(a.x - b.x) - (VIEW - 130);
    if (far > 0) {
      const k = a.x < b.x ? 1 : -1;
      a.x += (k * far) / 2;
      b.x -= (k * far) / 2;
    }
  }
  // Hết hiệp: ai còn tỉ lệ máu cao hơn thì thắng
  function endRound(s) {
    const [a, b] = s.p;
    let w = a.hp / CH[a.c].hp === b.hp / CH[b.c].hp ? -1 : a.hp / CH[a.c].hp > b.hp / CH[b.c].hp ? 0 : 1;
    if (w >= 0) s.wins[w]++;
    else {
      s.wins[0]++;
      s.wins[1]++;
    }
    s.win = w;
    s.ph = 'ko';
    s.t = 0;
    s.ev.push([a.hp && b.hp ? 'timeup' : 'ko', w]);
  }
  // HÀM CHÍNH: tính một khung hình. i0, i1 = phím của hai người. Thứ tự: nhận phím -> di chuyển -> va chạm -> chuyển giai đoạn
  function step(s, i0, i1) {
    s.f++;
    s.t++;
    s.ev = [];
    const fight = s.ph === 'fight';
    for (let i = 0; i < 2; i++) {
      const p = s.p[i],
        n = fight ? (i ? i1 : i0) : 0,
        d = n & ~p.pi & 240,
        e = d & IN.S ? d | (n & IN.D) : d; // nhớ luôn việc đang ngồi khi bấm Chiêu
      if (p.bm > 0) p.bm--;
      if (e) {
        // bấm gần như cùng lúc thì gộp (Quật), bấm nối tiếp thì xếp hàng
        if (p.b && p.bm === 0) queue(p, e);
        else {
          p.b |= e;
          if (p.bm === 0) p.bm = 3;
        }
        p.bt = BUF;
      }
      p.pi = n;
    }
    if (s.stop > 0) {
      s.stop--;
      if (s.stop === 0) s.flash = -1;
    } else if (!(s.ph === 'ko' && s.t < 70 && s.t % 3)) {
      move(s, 0);
      move(s, 1);
      bodies(s);
      if (fight) {
        combat(s);
        if (!s.tr && s.time > 0) s.time--;
      } else s.pr = [];
      if (s.tr)
        for (const p of s.p) {
          p.meter = 100;
          if (free(p) && p.sf > 40 && p.hp < CH[p.c].hp) p.hp = CH[p.c].hp;
        }
    }
    if (s.ph === 'intro' && s.t >= 110) {
      s.ph = 'fight';
      s.t = 0;
      s.ev.push(['fight', 0]);
    } else if (fight) {
      if (s.tr) {
        for (const p of s.p) if (p.hp <= 0) p.hp = 1;
      } else if (s.p[0].hp <= 0 || s.p[1].hp <= 0 || s.time <= 0) endRound(s);
    } else if (s.ph === 'ko') {
      if (s.t === 100)
        for (let i = 0; i < 2; i++)
          if (s.p[i].hp > 0 && s.win === i && s.p[i].y === 0) {
            set(s.p[i], 'win');
            s.p[i].vx = 0;
            s.ev.push(['win', i]);
          }
      if (s.t >= 210) {
        const [x, y] = s.wins;
        if (x >= 2 || y >= 2) {
          s.ph = 'over';
          s.t = 0;
          s.win = x === y ? -1 : x > y ? 0 : 1;
          s.ev.push(['over', s.win]);
        } else {
          const m = [s.p[0].meter, s.p[1].meter];
          s.p = [player(s.p[0].c, 0), player(s.p[1].c, 1)];
          s.p[0].meter = m[0];
          s.p[1].meter = m[1];
          s.pr = [];
          s.time = 3600;
          s.round++;
          s.ph = 'intro';
          s.t = 0;
          s.win = -1;
          s.stop = 0;
          s.flash = -1;
        }
      }
    }
    return s;
  }
  G.Sim = { IN, CH, WORLD, VIEW, create, clone, step, hash };
})(typeof window === 'undefined' ? globalThis : window);
