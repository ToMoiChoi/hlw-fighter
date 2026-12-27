// Tèo: Shipper – tốc độ, áp sát. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'teo', name: 'Tèo', tag: 'Shipper – tốc độ, áp sát', hp: 1060, walk: 4.9, jump: 17.6, pow: 1.04, reach: 0.98,
      sp: {
        name: 'Ném Đơn Hàng', s: 12, a: 1, r: 21, pose: 'toss', lv: 3,
        spawn: [{ at: 12, k: 'goihang', x: 80, y: 140, vx: 17, w: 70, h: 56, dmg: 70, stun: 20, bl: 14, push: 8 }]
      },
      un: {
        name: 'Quét Chân Chống', s: 8, a: 5, r: 13, cd: 90, pose: 'ckick', lv: 3, cr: 1, low: 1, vx: 9,
        box: [0, 0, 180, 55], dmg: 80, stun: 22, bl: 18, push: 14, kd: 1, rng: [60, 160]
      },
      su: {
        name: 'BOM HÀNG', s: 8, a: 42, r: 20, pose: 'point', lv: 4,
        spawn: [
          {
            at: 8, k: 'bom', aim: 1, x: 0, y: 100, vx: 0, w: 230, h: 200, dmg: 64, stun: 30, bl: 16, push: 2,
            n: 5, gap: 6, wait: 6, life: 70, kd: 1, big: 1
          }
        ]
      },
      ti: {
        name: 'Vượt Đèn Vàng', s: 12, a: 18, r: 14, cd: 100, pose: 'dash', lv: 3, vx: 17,
        box: [0, 0, 150, 170], dmg: 98, stun: 24, bl: 22, push: 20, kd: 1, rng: [200, 330]
      },
      kh: {
        name: 'Bay Ổ Gà', s: 10, a: 40, r: 19, cd: 60, pose: 'dash', lv: 3, air: 1, high: 1,
        lao: { at: 10, vx: 14, vy: -9 }, tre: 18, box: [-30, 0, 170, 130], dmg: 84, stun: 23, bl: 18, push: 14,
        kd: 1, rng: [120, 300]
      },
      s2: {
        name: 'NĂM SAO ĐI ANH', s: 10, a: 36, r: 22, pose: 'dash', lv: 4, vx: 14, n: 6, gap: 6,
        box: [-20, 0, 190, 200], dmg: 56, stun: 30, bl: 16, push: 3, kd: 1, rng: [0, 420]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('hook', 5, 3, 12, [10, 100, 115, 80], 36, 19, 4, { nx: { P: 'a3' } }),
      a3: st('knee', 8, 4, 21, [10, 70, 122, 120], 60, 22, 13, END),
      b2: st('high', 7, 4, 20, [10, 75, 120, 135], 41, 21, 3, UP({ P: 'j1' })),
      j1: air('cross', 6, { K: 'j2' }),
      j2: air('high', 6, { P: 'j3' }),
      j3: air('elbow', 6, { K: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Giao Hàng Nhanh', 'PPP', 'a3'],
      ['Bấm Còi Inh Ỏi', 'PKKS', 'b2'],
      ['Đơn Gấp', 'PPX'],
      ['Bảy Đơn Một Chuyến', 'PKKPKPK', 'je'],
      ['Ship Tận Mặt', 'PKKPKPS'],
      ['Khách Không Nghe Máy', 'PKKPKPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Chạy nhanh, phóng xe vào áp sát rồi quét chân. Đòn hơi ngắn, phải chịu khó áp sát.',
      gap: { sp: 380, un: 170, su: 380, ti: 300, kh: 80, s2: 360 },
      sp: 'Phóng gói bưu kiện bay thẳng, rất nhanh.',
      un: 'Trượt người quét chân chống. Phải ngồi mới đỡ được.',
      su: 'Giao một kiện hàng tới chân đối thủ, chớp mắt là nổ, đánh 5 lần.',
      ti: 'Lên xe máy húc thẳng tới, đánh ngã.',
      kh: 'Đang nhảy thì phóng xe bay chéo xuống. Phải đứng mới đỡ được.',
      s2: 'Rồ ga cán qua đối thủ, đánh 6 lần, phát cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#4fbf6a', skin: '#e9b896', hair: '#2a1c18', fit: 1, top: '#22a34a', sl: '#22a34a', fore: '#22a34a',
      leg: '#2c3340', shoe: '#e8e8ee', nk: 'collar', nkc: '#ffffff', btn: 1,
      hat: 'baohiem', non: '#ffc428', thung: '#1f8a3e', dienThoai: 1, xe: '#e0303c',
      toc: 'vuotCao',
      mat: { iris: '#4a2a18', to: 1, may: 1.1, xech: 0.1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Đồ ở nhà', '#f4f6fb', '#3a6ea8', { fore: '#e9b896', shoe: '#55525e' }),
      // Noel: Shipper Xe Trượt Tuyết. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#23408e', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 'baohiem', non: '#e8eef6', cayNon: 1, xeTruot: 1, xe: '#c0262e',
        chieu: {
          col: '#6a8cff', mau: ['#6a8cff', '#c0262e', '#e8eef6'], dan: { goihang: 'thiep' },
          ten: {
            sp: 'Giao Quà Tận Tay', un: 'Quét Tuyết', su: 'QUÀ NỔ GIỜ CHÓT',
            ti: 'Xe Trượt Vượt Tuyết', kh: 'Bay Qua Ống Khói', s2: 'NĂM SAO GIÁNG SINH'
          },
          anMung: { say: 'Quà tới rồi, cho em năm sao!', k: 'thiep', go: 'fount', cs: ['#6a8cff', '#c0262e', '#e8eef6'] }
        }
      }),
      // Trang phục đặc biệt: đồ đua đỏ đen, mũ vàng kim, xe bốc lửa và đạn lửa
      wearing('🔥 Shipper Hoả Tốc', '#d3202e', '#1b1822', {
        sl: '#d3202e', fore: '#1b1822', nk: 'turtle', nkc: '#1b1822', shoe: '#ffc81e', non: '#ffc81e',
        thung: '#1b1822', coDua: 1, xe: '#ffb01e', lua: 1,
        chieu: {
          col: '#ff7a1e', mau: ['#ffe04a', '#ff7a1e', '#ff3b2e'], dan: { goihang: 'hopchay' },
          ten: {
            sp: 'Đơn Cháy Máy', un: 'Đốt Lốp', su: 'BOM HÀNG HOẢ TỐC',
            ti: 'Vượt Đèn Đỏ', kh: 'Phi Xe Lửa', s2: 'CUỐC XE ĐỊA NGỤC'
          },
          moTa: {
            sp: 'Phóng một kiện hàng bốc cháy bay thẳng, rất nhanh.',
            un: 'Trượt người quét chân. Phải ngồi mới đỡ được.',
            su: 'Giao một kiện hàng tới chân đối thủ, chớp mắt là nổ, đánh 5 lần.',
            ti: 'Lên xe lửa húc thẳng tới, đánh ngã.',
            kh: 'Đang nhảy thì phóng xe lửa bay chéo xuống. Phải đứng mới đỡ được.',
            s2: 'Rồ ga bốc lửa cán qua đối thủ, đánh 6 lần, phát cuối đánh ngã.'
          },
          anMung: { p: ['dash', 'vsign', 34], hop: 0.5, spin: 0, bay: 0, fx: 'hoatoc', say: 'Giao trong một nốt nhạc!', k: 'hopchay', go: 'orbit', cs: ['#ffe04a', '#ff7a1e', '#ff3b2e'] }
        }
      }),
      // Tết: áo đỏ, giao đơn cuối năm. Chỉ đổi hình và tên chiêu
      wearing('Đơn Tết 29', '#d3222e', '#2a2028', {
        sl: '#d3222e',
        fore: '#d3222e',
        nk: 'turtle',
        nkc: '#ffd23c',
        btn: 1,
        shoe: '#ffd23c',
        non: '#d3222e',
        xe: '#ffd23c',
        thung: '#ffd23c',
        chieu: {
          col: '#ffd23c',
          mau: ['#ffd23c', '#d3222e', '#ffffff'],
          dan: { goihang: 'hopbatngo' },
          ten: { sp: 'Giao Giỏ Quà Tết', un: 'Quét Sân Đón Xuân', su: 'PHÁO NỔ GIỜ CHÓT', ti: 'Phóng Xe Về Quê', kh: 'Bay Qua Chợ Hoa', s2: 'CHUYẾN CUỐI NĂM' },
          anMung: { say: 'Đơn cuối rồi, em về quê ăn Tết!', k: 'thiep', go: 'fount', cs: ['#ffd23c', '#d3222e', '#ffffff'] }
        }
      }),
      // Đi biển: quần đùi, áo hoa. Chỉ đổi hình và tên chiêu
      wearing('Giao Hàng Bãi Biển', '#2f9fd8', '#ff9a3c', {
        sl: '#e9b896',
        fore: '#e9b896',
        cang: '#e9b896',
        nk: 'collar',
        nkc: '#ffffff',
        btn: 1,
        pt: ['plaid', '#2f9fd8', '#ffffff', '#ffd23c'],
        shoe: '#3a2a28',
        hat: 'rom',
        thung: '#ffffff',
        xe: '#2fb5c4',
        chieu: {
          col: '#4fd0e0',
          mau: ['#4fd0e0', '#ff9a3c', '#ffffff'],
          dan: { goihang: 'ball' },
          ten: { sp: 'Ném Bóng Tận Lều', un: 'Quét Cát', su: 'QUẢ DỪA HẸN GIỜ', ti: 'Lướt Xe Trên Sóng', kh: 'Nhảy Cầu Cảng', s2: 'NĂM SAO BÃI BIỂN' },
          anMung: { say: 'Ship ra tận phao số không luôn!', k: 'ball', go: 'orbit', cs: ['#4fd0e0', '#ff9a3c', '#ffffff'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Cho em xin năm sao nha!', k: 'saovang', go: 'orbit', p: ['cheer', 'vsign', 22], hop: 0.35,
      cs: ['#ffd23c', '#22a34a', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
