// Luật đánh (1/6): số liệu chung, đòn cơ bản, bảng chú giải. Cả thư mục luat/ phải tất định
// (chỉ + - * /), không đụng DOM, không Math.random => chạy giống hệt trên mọi máy.
(function (G) {
  G.Luat = {};

  // ================ BẢNG CHÚ GIẢI TÊN VIẾT TẮT ================
  // IN  phím bấm: L trái, R phải, U nhảy, D ngồi, P đấm, K đá, S chiêu, X siêu (mỗi phím 1 bit)

  // Đòn đánh (BASE ở đây; donNoi, sp, un, su ở js/vo-si/). Thời gian tính bằng khung hình, 60 khung = 1 giây
  //   s / a / r     khởi động / hiệu lực / hồi
  //   box           vùng đánh trúng
  //   dmg, push     sát thương, lực đẩy lùi
  //   stun / bl     thời gian choáng khi trúng / khi đỡ
  //   lv            cấp đòn: chỉ được huỷ sang đòn cấp cao hơn (1 đấm, 2 đá, 3 chiêu, 4 siêu)
  //   pose          tên dáng, khai báo ở P trong ve-chung/dang.js
  //   cr, air       đòn khi ngồi, đòn khi nhảy
  //   low, high     phải ngồi đỡ, phải đứng đỡ
  //   kd, thr       đánh ngã, đòn quật (không đỡ được)
  //   n, gap        số lần trúng, khoảng cách giữa hai lần
  //   nx, end, str  đòn kế tiếp theo nút bấm, đòn kết, đánh dấu đòn nối riêng
  //   lift, jug     hất tung, độ nảy khi đánh người đang bay
  //   lao           chiêu trên không: tới khung at thì bay theo hướng vx, vy
  //   dap, tre      đạn tạo ra lúc chạm đất, số khung hình khựng lại sau khi chạm đất
  //   cd            thời gian hồi (ti và kh dùng chung đồng hồ với chiêu thường)
  //   truot         trúng thì ngã trượt dài; kep: độ lệch x của đạn aim lật theo hướng người đánh (đạn kẹp hai bên)
  //   spawn         đạn được tạo ra; theo = độ cao tính từ người đánh; at = khung hình tạo, k = loại đạn, aim = canh theo vị trí đối thủ

  // Cơ chế riêng:  nhayDoi (chỉ số võ sĩ) nhảy được lần hai trên không
  //   moc           chiêu cắm bóng, giữ ngần này khung; bấm lại chiêu đó thì ra đòn c.doi, tới khung ve thì về chỗ bóng
  //   xe            chiêu cho leo lên xe ngần này khung: chạy nhanh, đụng là húc ngã; trúng đòn thì văng xe
  //   hoi           máu hồi mỗi khung trong lúc chiêu có hiệu lực
  //   cham, lag     trúng đòn (không đỡ được) thì đi chậm / phím bị trễ ngần này khung
  //   giap          đang khởi động và ra đòn thì ăn đòn không khựng (vẫn mất máu; quật và siêu thì vẫn đổ)
  //   tung          từ khung này bấm đấm / đá là ra đòn nx dù chưa trúng ai; đòn nx có an: '<loại đạn>' thì xoá đạn đó
  //   nay           {vx, vy}: chạm người (kể cả bị đỡ) thì bật ngược lên không, hồi lại chiêu trên không
  //   batTuong      (chỉ số võ sĩ) đang trên không mà sát tường, bấm nhảy là đạp tường bật ra
  //   du            [từ, tới, cách]: trong khoảng khung đó bay theo đối thủ, dừng cách họ ngần này (đu lụa)
  //   kich          '<loại đạn>': tới khung s thì mọi đạn loại đó của mình biến thành viên con (con) - kích nổ, châm lửa
  //   nap, giu      mỗi khung hiệu lực cộng nap vào khí; giu: 1 thì giữ phím Chiêu là nạp tiếp. Khí đầy 100, cú trúng
  //                 kế tiếp của mình mạnh thêm khí/150 rồi mất khí
  //   ghi, doiNo    trúng (không đỡ) thì ghi ngần này vào sổ nợ của đối thủ (tối đa 300); doiNo: cộng cả sổ vào sát thương
  // Đạn thêm:     toiDa: số viên cùng loại được có trên sân (quá thì bỏ viên cũ nhất); tron: 1 đối thủ đứng lên thì đi chậm
  // Đạn riêng:    vo: 1 vật dựng tại chỗ, không đụng ai; nhip + con: cứ nhip khung bắn một viên con về phía đối thủ;
  //               tuong: số lần dội lại khi chạm tường
  //   cho           đòn nối: tới khung này mới huỷ sang đòn kế được (tạo nhịp chậm); đòn nối có n thì phải trúng đủ n
  //   dien          tên dáng và hiệu ứng riêng của chiêu (chỉ là hình, không đụng luật)
  // Võ sĩ (CH): sp chiêu thường, un chiêu độc nhất, su siêu, ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 Ngồi + Siêu, pow hệ số sát thương, reach hệ số tầm đánh
  //             mv toàn bộ đòn theo tên, cb danh sách combo (cả hai được ghép ở vòng lặp sau COMBO)
  // Người chơi: xem player(). Trận đấu: xem create() (cả hai ở trang-thai.js)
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
      s: 7, a: 2, r: 24, box: [0, 60, 95, 120], dmg: 115, stun: 20, bl: 0, push: 10, lv: 2, pose: 'throw',
      thr: 1, kd: 1
    }
  };
  // Dữ liệu từng võ sĩ nằm ở js/vo-si/<tên>.js. Thứ tự trong index.html là số thứ tự võ sĩ
  const CH = G.VoSi.ds.map(v => v.chiSo),
    STR = G.VoSi.lay('donNoi'),
    COMBO = G.VoSi.lay('combo');
  // ret: đạn quay về như boomerang; land: rơi tới sàn thì nằm lại; wait: khung hình chờ trước khi có tác dụng; wrap: hiệu ứng trùm chăn
  const still = q => q.k === 'pool' || q.k === 'trap' || q.k === 'da' || !!q.vo; // vật nằm trên sàn: không va đạn, không bị đánh bật, không khoá Chiêu
  // un = chiêu độc nhất (Ngồi + Chiêu). leap: bật nhảy; van: khung tàng hình; tele: dịch chuyển; ctr: phản đòn; lift: hất tung; pull: kéo lại gần; rng: tầm máy dùng chiêu
  const RIPOSTE = {
    s: 5, a: 6, r: 18, pose: 'punch', lv: 3, van: [0, 8], vx: 20, box: [0, 10, 200, 230], dmg: 95, stun: 24,
    bl: 14, push: 14, kd: 1, fx: 'riposte'
  };
  const POOL = {
    k: 'pool', y: 26, vx: 0, vy: 0, g: 0, w: 200, h: 48, life: 120, n: 3, gap: 34, wait: 0, dmg: 24, stun: 15,
    bl: 10, push: 2, age: 0
  };
  // Ghép BASE + STR (đòn nối) + sáu chiêu thành c.mv, và COMBO thành c.cb
  for (const c of CH) {
    c.mv = { special: c.sp, super: c.su, unique: c.un, ti: c.ti, kh: c.kh, s2: c.s2, riposte: RIPOSTE };
    if (c.doi) c.mv.doi = c.doi;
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
    c.cb = COMBO[c.id].map(([name, keys, last, text]) => {
      if (last) c.mv[last].name = name;
      return { name, keys, text };
    });
  }
  const BUF = 12; // số khung hình nhớ phím bấm sớm
  const CAO_KH = 70; // phải lên cao ngần này mới ra được chiêu trên không (đang thấp thì phím được nhớ lại chờ)
  const NHO_NHAY = 10; // như trên, cho phím nhảy (bấm lúc sắp đáp đất hoặc sắp xong đòn)
  const CHUAN = 8, // bấm lùi trong ngần này khung trước lúc đòn chạm là đỡ chuẩn
    CHO_CHUAN = 24, // bấm lùi hụt thì phải chờ ngần này khung mới đỡ chuẩn lại được
    KHUNG = 24, // người đánh bị khựng khi gặp đỡ chuẩn
    GO_QUAT = 18, // khung hình để bấm đấm + đá gỡ quật
    HOI_DO = 4, // đỡ thường được hồi sớm hơn bl ngần này khung
    BAO = 0.05, // phần sát thương chiêu còn bào qua khi đỡ
    KO_CHUAN = 256;
  const TRE_LAG = 10, // bị gây lag thì phím trễ ngần này khung (tối đa 11)
    XE_NHANH = 1.9, // hệ số tốc độ khi đi xe
    HUC = { dmg: 45, stun: 20, bl: 14, push: 14, kd: 1 }; // cú húc bằng xe // chỉ máy chơi dùng: bấm lùi nhưng không tính đỡ chuẩn

  Object.assign(G.Luat, {
    IN, WORLD, VIEW, GRAV, CH, still, POOL, BUF, CAO_KH, NHO_NHAY, CHUAN, CHO_CHUAN, KHUNG, GO_QUAT, HOI_DO,
    BAO, KO_CHUAN, TRE_LAG, XE_NHANH, HUC
  });
})(typeof window === 'undefined' ? globalThis : window);
