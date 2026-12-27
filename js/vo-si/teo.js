// Tèo: Shipper – tốc độ, áp sát. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'teo', name: 'Tèo', tag: 'Shipper – tốc độ, áp sát', hp: 1160, walk: 4.9, jump: 17.6, pow: 1.04, reach: 0.98,
      sp: {
        name: 'Còi Hơi Xin Đường', s: 12, a: 6, r: 19, pose: 'point', lv: 3, dien: 'teo-sp',
        box: [10, 30, 225, 230], dmg: 82, stun: 22, bl: 14, push: 16, rng: [80, 240]
      },
      un: {
        name: 'Nổ Máy Bốc Đầu', s: 10, a: 16, r: 14, cd: 420, pose: 'dash', lv: 3, dien: 'teo-un', xe: 300, vx: 9,
        box: [0, 0, 140, 200], dmg: 52, stun: 22, bl: 16, push: 12, rng: [170, 600]
      },
      su: {
        name: 'BOM HÀNG', s: 8, a: 42, r: 20, pose: 'point', lv: 4, dien: 'teo-su',
        spawn: [
          {
            at: 8, k: 'bom', aim: 1, x: 0, y: 120, vx: 0, w: 220, h: 240, dmg: 70, stun: 30, bl: 16, push: 2,
            n: 4, gap: 10, wait: 8, life: 80, kd: 1, big: 1, cham: 150
          }
        ]
      },
      ti: {
        name: 'Drift Ôm Cua', s: 10, a: 18, r: 18, cd: 90, pose: 'dash', lv: 3, dien: 'teo-ti', cr: 1, low: 1, vx: 13,
        box: [-20, 0, 195, 75], dmg: 92, stun: 22, bl: 18, push: 14, kd: 1, rng: [90, 250]
      },
      kh: {
        name: 'Lộn Vòng Ổ Gà', s: 8, a: 24, r: 16, cd: 60, pose: 'dash', lv: 3, dien: 'teo-kh', air: 1, high: 1, hop: 9,
        tre: 14, box: [-100, -30, 210, 200], n: 2, gap: 10, dmg: 52, stun: 23, bl: 16, push: 9, kd: 1, rng: [0, 150]
      },
      s2: {
        name: 'NĂM SAO ĐI ANH', s: 10, a: 36, r: 22, pose: 'point', lv: 4, dien: 'teo-s2', rng: [0, 700],
        // năm bạn shipper phóng xe từ sau lưng Tèo cán qua, mỗi xe một sao
        spawn: [0, 1, 2, 3, 4].map(i => ({
          at: 12 + i * 8,
          k: 'xeship', x: -150, y: 80, vx: 17, w: 60, h: 150, dmg: 58, stun: 30, bl: 14, push: 2,
          kd: i === 4 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      // xe ủi: đòn nào cũng lấn tới (vx), đẩy cả hai đi một quãng dài; muốn hất tung phải đến nút thứ tư
      a2: st('hook', 5, 5, 11, [10, 100, 115, 80], 32, 20, 9, { vx: 7, nx: { P: 'a3', K: 'k3' } }),
      a3: st('elbow', 6, 5, 12, [10, 90, 120, 100], 34, 21, 10, { vx: 7, dien: 'teo-n1', nx: { P: 'a4', K: 'u1' } }),
      a4: st('head', 8, 6, 22, [10, 70, 130, 140], 56, 23, 18, Object.assign({ vx: 9, dien: 'teo-n2' }, END)),
      k3: st('knee', 7, 5, 14, [10, 70, 125, 125], 40, 23, 8, { vx: 7, lv: 2, dien: 'teo-n1', nx: { P: 'a4' } }),
      b2: st('elbow', 6, 5, 13, [10, 90, 130, 100], 38, 22, 9, { vx: 7, dien: 'teo-n1', nx: { P: 'b3' } }),
      b3: st('head', 7, 5, 16, [10, 70, 130, 140], 40, 23, 10, { vx: 8, lv: 2, dien: 'teo-n2' }),
      u1: st('high', 7, 4, 20, [10, 70, 130, 160], 40, 22, 4, Object.assign({ vx: 4 }, UP({ P: 'j1' }))),
      j1: air('cross', 6, { P: 'j2' }),
      j2: air('elbow', 6, { K: 'je' }),
      je: st('slam', 8, 4, 22, [0, 0, 165, 260], 54, 24, 20, Object.assign({ vx: 6 }, END))
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Xe Ủi Vỉa Hè', 'PPPP', 'a4', 'Bốn cú đấm vừa đánh vừa lấn tới, cú cuối húc văng ra xa.'],
      ['Bốc Đầu Giao Gấp', 'PPKP', 'a4', 'Ủi hai nhịp, lên gối bốc đầu rồi húc đầu văng ra xa.'],
      ['Bấm Còi Ủi Tới', 'KPPS', 'b3', 'Đá mở đường, hai cú ủi vai rồi bóp còi thổi bay.'],
      ['Chở Đi Khắp Phố', 'PPPKPPK', 'je', 'Ủi ba nhịp qua cả sân, tới nút thứ tư mới hất lên, đánh tiếp ba nhịp trên không.'],
      ['Giao Tận Nóc Nhà', 'PPPKPPS', undefined, 'Ủi ba nhịp, hất lên muộn rồi kết bằng còi hơi.'],
      ['Khách Không Nghe Máy', 'PPPKPPX', undefined, 'Ủi ba nhịp, hất lên rồi đổ hàng bom. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Ngồi + Chiêu để lên xe: chạy gần gấp đôi, lao vào ai là húc ngã, trúng đòn thì văng xe. Còi đẩy ra, drift đánh chân. Đòn nối là kiểu xe ủi: cú nào cũng lấn tới đẩy đối thủ đi xa, tới nút thứ tư mới hất tung.',
      gap: { sp: 170, un: 180, su: 330, ti: 180, kh: 90, s2: 320 },
      sp: 'Bóp còi hơi thổi bay đối thủ đứng trước mặt. Không phải đạn nên không bị đánh bật.',
      un: 'Đạp nổ máy, bốc đầu chồm tới rồi ngồi xe 5 giây: chạy rất nhanh, lao vào đối thủ là húc ngã. Trúng đòn thì mất xe.',
      su: 'Gọi khách không nghe máy, cả chồng hàng bom đổ xuống đầu đối thủ. Trúng thì ôm hàng đi chậm một lúc.',
      ti: 'Lên xe quét đuôi sát đất, đánh ngã. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì lộn cả người lẫn xe một vòng, trúng cả trước lẫn sau. Phải đứng mới đỡ được.',
      s2: 'Huýt còi gọi năm bạn shipper phóng từ sau lưng cán qua, bạn cuối đánh ngã. Nhảy cao thì né được.'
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
          col: '#6a8cff', mau: ['#6a8cff', '#c0262e', '#e8eef6'],
          ten: {
            sp: 'Còi Tuần Lộc', un: 'Giục Xe Trượt Tuyết', su: 'QUÀ BỊ TỪ CHỐI',
            ti: 'Trượt Băng Ôm Cua', kh: 'Lộn Qua Ống Khói', s2: 'NĂM SAO GIÁNG SINH'
          },
          anMung: { say: 'Quà tới rồi, cho em năm sao!', k: 'thiep', go: 'fount', cs: ['#6a8cff', '#c0262e', '#e8eef6'] }
        }
      }),
      // Trang phục đặc biệt: đồ đua đỏ đen, mũ vàng kim, xe bốc lửa và đạn lửa
      wearing('🔥 Shipper Hoả Tốc', '#d3202e', '#1b1822', {
        sl: '#d3202e', fore: '#1b1822', nk: 'turtle', nkc: '#1b1822', shoe: '#ffc81e', non: '#ffc81e',
        thung: '#1b1822', coDua: 1, xe: '#ffb01e', lua: 1,
        chieu: {
          col: '#ff7a1e', mau: ['#ffe04a', '#ff7a1e', '#ff3b2e'],
          ten: {
            sp: 'Còi Hú Cháy Máy', un: 'Đốt Lốp Bốc Đầu', su: 'BOM HÀNG HOẢ TỐC',
            ti: 'Drift Toé Lửa', kh: 'Lộn Vòng Lửa', s2: 'BINH ĐOÀN HOẢ TỐC'
          },
          moTa: {
            sp: 'Bóp còi hú thổi bay đối thủ đứng trước mặt.',
            un: 'Đốt lốp bốc đầu chồm tới rồi ngồi xe lửa 5 giây: chạy rất nhanh, lao vào là húc ngã.',
            su: 'Khách không nghe máy, chồng hàng đổ xuống đầu đối thủ. Trúng thì đi chậm một lúc.',
            ti: 'Quét đuôi xe lửa sát đất, đánh ngã. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì lộn cả xe lửa một vòng. Phải đứng mới đỡ được.',
            s2: 'Gọi năm shipper hoả tốc phóng từ sau lưng cán qua, người cuối đánh ngã.'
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
         
          ten: { sp: 'Còi Xin Đường Về Quê', un: 'Nổ Máy Về Tết', su: 'ĐƠN TẾT BỊ BOM', ti: 'Ôm Cua Chợ Hoa', kh: 'Lộn Qua Cành Đào', s2: 'ĐOÀN XE CUỐI NĂM' },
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
         
          ten: { sp: 'Còi Phao Cứu Hộ', un: 'Phóng Xe Trên Cát', su: 'NGỒI CHỜ GIỮA NẮNG', ti: 'Drift Cát Văng', kh: 'Lộn Sóng', s2: 'NĂM SAO BÃI BIỂN' },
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
