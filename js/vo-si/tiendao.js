// Tiến Đào: Tầm xa – đánh bật đạn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'tiendao', name: 'Tiến Đào', tag: 'Tầm xa – đánh bật đạn', hp: 950, walk: 4, jump: 16.5, pow: 0.96,
      reach: 1.05,
      // tung bóng lên rồi bấm Đấm (vụt thẳng) hoặc Đá (vụt nảy), không bấm thì bóng rơi
      sp: {
        name: 'Tung Bóng', s: 5, a: 1, r: 27, pose: 'toss', lv: 3, tung: 8, nx: { P: 'vutthang', K: 'vutnay' },
        dien: 'tiendao-sp',
        spawn: [{ at: 5, k: 'bongtung', x: 62, y: 165, vx: 0.5, vy: 9, g: 0.6, w: 40, h: 40, vo: 1 }]
      },
      un: {
        name: 'Xúc Đất Lên Trời', s: 7, a: 6, r: 18, cd: 80, pose: 'upper', lv: 3, box: [0, 0, 175, 300], dmg: 74,
        stun: 24, bl: 17, push: 4, lift: 1, reflect: 1, dien: 'tiendao-un', rng: [0, 185]
      },
      su: {
        name: 'HOME RUN', s: 14, a: 10, r: 30, pose: 'swing', lv: 4, vx: 20, box: [0, 0, 240, 300], dmg: 350,
        stun: 30, bl: 20, push: 36, kd: 1, reflect: 1, dien: 'tiendao-su'
      },
      ti: {
        name: 'Trượt Về Gôn', s: 8, a: 18, r: 17, cd: 60, pose: 'ckick', cr: 1, low: 1, lv: 3, vx: 14,
        box: [0, 0, 150, 80], dmg: 82, stun: 22, bl: 15, push: 10, kd: 1, dien: 'tiendao-ti', rng: [130, 300]
      },
      kh: {
        name: 'Gậy Xoay Khứ Hồi', s: 9, a: 1, r: 23, cd: 60, pose: 'toss', lv: 3, air: 1, dien: 'tiendao-kh',
        rng: [90, 300],
        spawn: [
          {
            at: 9, k: 'gayxoay', theo: 1, x: 60, y: 100, vx: 17, vy: -6, ret: 0.8, w: 100, h: 90, dmg: 58,
            stun: 24, bl: 14, push: 6, n: 2, gap: 14, life: 70
          }
        ]
      },
      s2: {
        name: 'ĐẠI CẦU LĂN SÂN', s: 24, a: 6, r: 30, pose: 'swing', lv: 4, dien: 'tiendao-s2', rng: [0, 600],
        spawn: [
          {
            at: 24, k: 'quacau', x: 130, y: 115, vx: 9, w: 210, h: 210, dmg: 66, stun: 32, bl: 16, push: 9, n: 5,
            gap: 8, kd: 1, life: 190, big: 1
          }
        ]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    // Đòn nối: thưa và rộng. Ít nút, gậy với xa, phải chờ hết đà vung (cho) mới vung tiếp
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'u1', K: 'b2' },
      a2: st('swing', 9, 4, 20, [0, 60, 190, 110], 48, 24, 7, { dien: 'tiendao-n1', nx: { K: 'u1' } }),
      b2: st('swing', 10, 5, 22, [0, 30, 200, 150], 74, 25, 19, Object.assign({ dien: 'tiendao-n2' }, END)),
      u1: st('upper', 9, 4, 21, [0, 60, 170, 180], 50, 24, 3, Object.assign({ dien: 'tiendao-n3' }, UP({ P: 'j1' }))),
      j1: air('swing', 9, { K: 'je' }),
      je: fin('swing'),
      // hai cú vụt sau khi tung bóng
      vutthang: st('swing', 6, 3, 15, undefined, 0, 22, 0, {
        name: 'Vụt Thẳng', lv: 3, an: 'bongtung', dien: 'tiendao-vutthang',
        spawn: [{ at: 6, k: 'bongthang', x: 95, y: 150, vx: 21, w: 60, h: 44, dmg: 76, stun: 22, bl: 15, push: 12 }]
      }),
      vutnay: st('swing', 8, 3, 16, undefined, 0, 22, 0, {
        name: 'Vụt Nảy', lv: 3, an: 'bongtung', dien: 'tiendao-vutnay',
        spawn: [
          {
            at: 8, k: 'bongnay', x: 90, y: 60, vx: 11, vy: -5, g: 0.8, bn: 4, w: 56, h: 56, dmg: 72, stun: 22,
            bl: 15, push: 8, low: 1, kd: 1
          }
        ]
      })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Hai Gậy Quét Sân', 'KK', 'b2', 'Hai nhát thật rộng: đá rồi quét gậy, đánh văng ra xa.'],
      ['Xúc Bóng Lên Trời', 'KPD', 'u1', 'Đá, xúc gậy hất lên, rồi Ngồi + Chiêu xúc thêm một lần nữa.'],
      ['Ăn Điểm Trực Tiếp', 'PPX', undefined, 'Một đấm, một nhát gậy dài, cần đầy NỘ để HOME RUN.'],
      ['Năm Nhịp Dài Tay', 'PPKPK', 'je', 'Năm nhịp thong thả, gậy với rất xa: hất lên, vụt trên không rồi đập xuống.'],
      ['Bóng Không Chạm Đất', 'PPKPD', undefined, 'Năm nhịp, nhịp cuối xúc đất giữ người trên không thêm một lần.'],
      ['Ghi Điểm Quyết Định', 'PPKPX', undefined, 'Bốn nhịp dài tay rồi kết bằng HOME RUN.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Bấm CHIÊU để tung bóng rồi chọn: ĐẤM vụt thẳng nhanh như tên bắn, ĐÁ vụt nảy sát đất phải ngồi đỡ. Không bấm gì thì bóng rơi, dùng để nhử. Áp sát thì xúc gậy hất tung. Đòn nối thưa mà rộng: ít nút, mỗi nhát gậy vung chậm nhưng với rất xa.',
      gap: { sp: 380, un: 140, su: 250, ti: 240, kh: 190, s2: 380 },
      sp: 'Tung bóng lên rồi bấm ĐẤM để vụt thẳng thật nhanh, hoặc ĐÁ để vụt bóng nảy sát đất phải ngồi đỡ.',
      un: 'Quét gậy từ đất lên trời, hất tung đối thủ để đánh tiếp và dội đạn bay ngược.',
      su: 'Chỉ gậy lên khán đài rồi lao tới vụt một cú duy nhất, đối thủ bay như quả bóng. Đau nhất nhưng phải ở gần.',
      ti: 'Trượt chân về gôn sát đất, chui dưới đạn bay. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì phóng cây gậy xoay tít chéo xuống, gậy bay về tay, trúng được hai lần.',
      s2: 'Vụt ra quả bóng khổng lồ lăn hết sân, cuốn đối thủ theo và đánh nhiều lần.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#e2a33c', skin: '#efc09a', hair: '#141218', top: '#6d5a3c', sl: '#6d5a3c', fore: '#efc09a',
      leg: '#2d2a30', shoe: '#8a4b2a', bat: 1, kinh: ['tron', '#141018'], bang: '#f4f6fb', ngon: '#d9822b',
      toc: 'gai', ao: 'khoac', tayNgan: 1,
      mat: { iris: '#d98a18', to: 0.97, may: 1.3, xech: 0.28 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Hoodie xanh', '#27365e', '#7d9cc4', { nk: 'hood', nkc: '#1e2b4d' }),
      // Noel: Vua Kẹo Gậy. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#12a594', {
        nk: 'crew', pt: ['stripe', '#12a594', '#ffffff', '#9fe8dd'], ps: 1, pl: 1, btn: 0, santa: 0, hat: 0, chupTai: '#d3222e', keoGay: 1, bat: 0,
        chieu: {
          col: '#20d5c0', mau: ['#20d5c0', '#ffffff', '#d3222e'], 
          ten: {
            sp: 'Tung Cầu Tuyết', un: 'Xúc Tuyết Lên Trời', su: 'HOME RUN CÂY THÔNG',
            ti: 'Trượt Về Lò Sưởi', kh: 'Kẹo Gậy Xoay', s2: 'CẦU TUYẾT KHỔNG LỒ'
          },
          anMung: { say: 'Cú này bay qua tận Bắc Cực!', k: 'keomut', go: 'fount', cs: ['#20d5c0', '#ffffff', '#d3222e'] }
        }
      }),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Long Thần', '#1f1c28', '#2a2030', {
        sl: '#8e1420', fore: '#ffc02e', nk: 'turtle', nkc: '#ffc02e', shoe: '#ffc02e', pr: '#ffc02e',
        choang: '#b8161f', bat: '#f0a81c', sungrong: '#ffc02e', bang: '#d3202e', ngon: '#ff4a1e',
        kinh: ['tron', '#ffc02e'],
        chieu: {
          col: '#ff6a24', mau: ['#ffe04a', '#ff6a24', '#e01f1f'], dan: { bongtung: 'ngocrong', bongthang: 'ngocrong', bongnay: 'ngocrong' },
          ten: { sp: 'Tung Ngọc Rồng', un: 'Rồng Ngẩng Đầu', su: 'RỒNG LỬA XUẤT KÍCH',
            ti: 'Rồng Trườn Sát Đất', kh: 'Gậy Vàng Xoay', s2: 'ĐẠI NGỌC LĂN SÂN'
          },
          moTa: {
            sp: 'Tung viên ngọc rồng rồi bấm ĐẤM để vụt thẳng, hoặc ĐÁ để vụt ngọc nảy sát đất phải ngồi đỡ.',
            un: 'Quét gậy vàng từ đất lên trời, hất tung đối thủ và dội đạn bay ngược.',
            su: 'Chỉ gậy vàng lên trời rồi lao tới vụt một cú duy nhất, đối thủ bay như ngọc rồng.',
            ti: 'Trườn sát đất như rồng, chui dưới đạn bay. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì phóng gậy vàng xoay tít, gậy bay về tay, trúng được hai lần.',
            s2: 'Vụt ra viên đại ngọc lăn hết sân, cuốn đối thủ theo và đánh nhiều lần.'
          },
          anMung: { p: ['swingw', 'upper', 20], hop: 0, spin: 0, bay: 0.55, fx: 'longthan',
            say: 'Rồng thiêng đã thức giấc!', k: 'ngocrong', go: 'orbit', p: ['swingw', 'swing', 20],
            cs: ['#ffe04a', '#ff6a24', '#e01f1f']
          }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Kaido', '#e8b48c', '#d9cfe8', {
        skin: '#e8b48c', sl: '#e8b48c', fore: '#e8b48c', shoe: '#2a2430', hair: '#1b1722', kinh: 0, bang: 0, ngon: 0, bat: 0,
        toc: 'bom', nk: 'ko', hoNguc: 1, seoX: 1, that: '#7a4fb0', choang: '#5a4a9a', coChoang: '#8d7bd0', xamTrai: '#a83a3a',
        sungTo: '#e6dfd0', rau: 'rong', chuy: '#34303c', beo: 1.35,
        mat: { kieu: 'sac', iris: '#d9a01e', may: 1.9, xech: 0.42, meu: 1 },
        chieu: {
          col: '#a06bff', mau: ['#ffe04a', '#ff6a24', '#a06bff'], dan: { bongtung: 'boro', bongthang: 'boro', bongnay: 'boro' },
          ten: {
            sp: 'Bolo Breath', un: 'Kim Cang Chuỳ', su: 'RAIMEI HAKKE',
            ti: 'Kundari Ryusei', kh: 'Gundari Ryuseigun', s2: 'HỎA LONG ĐẠI CỰ'
          },
          moTa: {
            sp: 'Tung cầu lửa rồi bấm ĐẤM để quật bay thẳng, hoặc ĐÁ để quật nảy sát đất phải ngồi đỡ.',
            un: 'Quét chuỳ gai từ đất lên trời, hất tung đối thủ và dội đạn bay ngược.',
            su: 'Giơ chuỳ lên trời gọi sấm rồi lao tới nện một cú duy nhất, đối thủ bay mất hút.',
            ti: 'Trượt người sát đất, chui dưới đạn bay. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì phóng chuỳ xoay tít, chuỳ bay về tay, trúng được hai lần.',
            s2: 'Quật ra quả cầu lửa khổng lồ lăn hết sân, cuốn đối thủ theo và đánh nhiều lần.'
          },
          anMung: { say: 'Worororo! Còn ai nữa không?', k: 'boro', go: 'orbit', cs: ['#ffe04a', '#ff6a24', '#a06bff'] }
        }
      }),
      wearing('Tết: Ông Đồ Gậy Vàng', '#1d2a5a', '#f4f0e4', {
        nk: 'turtle', nkc: '#ffd23c', btn: 1, shoe: '#17131a', hat: 'chop', bang: 0, that: '#c8161d', bat: '#f0a81c',
        chieu: {
          col: '#ffb02e', mau: ['#ffd23c', '#ff6a24', '#c8161d'], 
          ten: {
            sp: 'Tung Quất Đầu Xuân', un: 'Pháo Thăng Thiên', su: 'HOME RUN GIAO THỪA',
            ti: 'Trượt Đón Lộc', kh: 'Gậy Vàng Hái Lộc', s2: 'QUẢ CẦU MAY LĂN XÓM'
          },
          anMung: { say: 'Chữ Phúc bay ra khỏi sân luôn!', k: 'quachau', go: 'fount', cs: ['#ffd23c', '#ff6a24', '#c8161d'] }
        }
      }),
      wearing('Đi Biển: Bóng Chày Bãi Cát', '#1f9fd0', '#f2d9a0', {
        sl: '#1f9fd0', fore: '#efc09a', cang: '#efc09a', shoe: '#e0782a', nk: 'ko', hoNguc: 1, pt: ['stripe', '#1f9fd0', '#ffffff', '#ffd23c'], kinhTran: '#ffb02e', bat: '#c98a4e',
        chieu: {
          col: '#3fd0e0', mau: ['#3fd0e0', '#ffffff', '#ffd23c'], 
          ten: {
            sp: 'Tung Bóng Biển', un: 'Xúc Cát Lên Trời', su: 'HOME RUN RA KHƠI',
            ti: 'Trượt Bãi Cát', kh: 'Mái Chèo Xoay', s2: 'BÓNG BIỂN KHỔNG LỒ'
          },
          anMung: { say: 'Bóng rơi ngoài đảo rồi, khỏi nhặt!', k: 'ball', go: 'fount', cs: ['#3fd0e0', '#ffffff', '#ffd23c'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Bóng ra khỏi sân rồi!', k: 'ball', go: 'fount', p: ['swingw', 'swing', 20], hop: 0,
      cs: ['#ffd84a', '#ff7b2e', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
