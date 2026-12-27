// Đá Xay: Đô vật – chậm mà trâu. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'daxay', name: 'Đá Xay', tag: 'Đô vật – chậm mà trâu', hp: 1045, walk: 3.5, jump: 16.5, pow: 1.05,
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
      },
      ti: {
        name: 'Tàu Hoả Húc Tường', s: 13, a: 12, r: 21, cd: 60, pose: 'head', lv: 3, vx: 13, box: [0, 60, 120, 130],
        dmg: 88, stun: 22, bl: 15, push: 15, kd: 1, rng: [120, 260]
      },
      kh: {
        name: 'Thiên Thạch Cối Đá', s: 9, a: 40, r: 20, cd: 60, pose: 'slam', lv: 3, air: 1, high: 1,
        lao: { at: 9, vx: 4, vy: -20 }, tre: 18, box: [-60, -10, 140, 130], dmg: 74, stun: 22, bl: 15, push: 9,
        kd: 1, rng: [0, 170],
        dap: [1, -1].map(h => ({
          k: 'quake', x: 70 * h, y: 27, vx: 9 * h, w: 80, h: 50, dmg: 40, stun: 20, bl: 13, push: 6, low: 1,
          kd: 1, life: 22
        }))
      },
      s2: {
        name: 'CỐI XAY NGÀN CÂN', s: 10, a: 56, r: 26, pose: 'spin', lv: 4, vx: 6, box: [-90, 20, 210, 210], n: 7,
        gap: 8, dmg: 62, stun: 26, bl: 15, push: 4, kd: 1, fx: 'wind', rng: [0, 330]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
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

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Chày Giã Cối', 'PPK', 'a3'],
      ['Húc Đổ Tường', 'PKK', 'b2'],
      ['Xay Nhuyễn', 'PPX'],
      ['Cối Xay Gió', 'PKPPPPK', 'je'],
      ['Xay Trên Không', 'PKPPPS'],
      ['Nghiền Thành Bột', 'PKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đi chậm nhưng đòn nặng. Thả bong bóng chat để ép đối thủ, rồi nhảy dập khi họ đứng đỡ.',
      gap: { sp: 380, un: 230, su: 380, ti: 230, kh: 60, s2: 220 }, sp: 'Thả một bong bóng chat bay chậm về phía trước.',
      un: 'Nhảy lên dập xuống, tạo sóng đất chạy tới. Sóng đất phải ngồi mới đỡ được.',
      su: 'Bắn liên tiếp 6 thông báo ở nhiều độ cao, phát cuối đánh ngã.',
      ti: 'Cúi đầu chạy như tàu hoả, húc văng đối thủ ra xa. Bị đỡ thì dễ ăn đòn trả.',
      kh: 'Từ trên không rơi thẳng xuống như thiên thạch, chạm đất toả sóng đất ra hai bên.',
      s2: 'Quay cả người như cối xay và lăn tới, đánh 7 lần, lần cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#2f8fe8', skin: '#f0c09a', hair: '#2a1a1c', top: '#2f8fe8', sl: '#f4f6fb', fore: '#f0c09a',
      leg: '#34405e', shoe: '#f4f6fb', kinh: ['vuong', '#141018'],
      toc: 'ngang', ao: 'zola', vaiRong: 1, tayNgan: 1,
      mat: { iris: '#7a4a28', to: 0.92, may: 1.2, xech: 0.2, meu: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Hoodie đua xe', '#b9bcc4', '#25232b', { nk: 'hood', nkc: '#a4a7b0' }),
      // Noel: Ông Già Noel. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#c81f2e', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, rauNoel: 1, tuiQua: '#8a5a34', that: '#1b1822',
        chieu: {
          col: '#ff4438', mau: ['#c81f2e', '#ffffff', '#8a5a34'], dan: { chat: 'cautuyet', noti: 'tatnoel' },
          ten: {
            sp: 'Ném Cầu Tuyết', un: 'Ống Khói Sập', su: 'BÃO CHUÔNG NGÂN',
            ti: 'Xe Trượt Húc Tường', kh: 'Ông Già Rơi Ống Khói', s2: 'CỐI XAY ĐÊM GIÁNG SINH'
          },
          anMung: { say: 'Hô hô hô! Cối đá phát quà đây!', k: 'tatnoel', go: 'rain', cs: ['#c81f2e', '#ffffff', '#8a5a34'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Jinbe', '#d8664a', '#2a2836', {
        fore: '#4f86c0', skin: '#4f86c0', cang: '#4f86c0', shoe: '#8a5a34', hair: '#15131c', kinh: 0, toc: 'bu',
        pt: ['plaid', '#d8664a', '#1b1822', '#f4f6fb'], nk: 'collar', nkc: '#1b1822', that: '#6a3fa0', beo: 1.45,
        nanh: 1, rau: 'jinbe', muiTo: 1, seo: 'set', choang: '#1b1822', coChoang: '#1b1822',
        mat: { kieu: 'sac', iris: '#1b1020', may: 2.4, xech: 0.35, mauMay: '#ffc83c', meu: 1 },
        chieu: {
          col: '#3fa0ff', mau: ['#8fdcff', '#3fa0ff', '#ffffff'], dan: { chat: 'nuoc', noti: 'nuoc' },
          ten: {
            sp: 'Yarinami', un: 'Gosenmaigawara Seiken', su: 'MURASAME',
            ti: 'Samehada Shotei', kh: 'Soshark', s2: 'BURAIKAN'
          },
          moTa: {
            sp: 'Phóng một khối nước bay chậm về phía trước.',
            un: 'Nhảy lên đấm xuống, tạo sóng đất chạy tới. Sóng đất phải ngồi mới đỡ được.',
            su: 'Bắn liên tiếp 6 khối nước ở nhiều độ cao, khối cuối đánh ngã.',
            ti: 'Cúi người lao tới tung chưởng, đẩy văng đối thủ ra xa. Bị đỡ thì dễ ăn đòn trả.',
            kh: 'Từ trên không lao thẳng xuống như cá mập, chạm đất toả sóng đất ra hai bên.',
            s2: 'Xoáy như dòng hải lưu và lao tới, đánh 7 lần, lần cuối đánh ngã.'
          },
          anMung: { say: 'Biển cả đang gọi tên chúng ta!', k: 'nuoc', go: 'orbit', cs: ['#8fdcff', '#3fa0ff', '#ffffff'] }
        }
      }),
      // 🧧 Tết: Ông Địa: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Ông Địa', '#c81f2e', '#ffd23c', {
        hoNguc: 1, beo: 1.4, that: '#ffd23c', cang: '#f0c09a', shoe: '#1b1822',
        chieu: {
          col: '#ffc22e', mau: ['#c81f2e', '#ffd23c', '#ffffff'], dan: { chat: 'quachau', noti: 'thiep' },
          ten: { sp: 'Ném Pháo Đại', un: 'Ông Địa Ngồi Đất', su: 'MƯA LÌ XÌ', ti: 'Bụng Bự Húc Xuân', kh: 'Bánh Chưng Giáng Thế', s2: 'CỐI XAY ĐÓN GIAO THỪA' },
          anMung: { say: 'Năm mới phát tài, phát luôn cú đấm!', k: 'thiep', go: 'rain', cs: ['#c81f2e', '#ffd23c', '#ffffff'] }
        }
      }),
      // 🏖️ Cứu hộ biển: chỉ đổi hình và tên chiêu
      wearing('🏖️ Cứu hộ biển', '#e8452e', '#e8452e', {
        sl: '#f0c09a', fore: '#f0c09a', cang: '#f0c09a', hoNguc: 1, kinhTran: '#1b1822', beo: 1.2, shoe: '#2f8fe8',
        chieu: {
          col: '#2fb8e8', mau: ['#8fdcff', '#ffffff', '#e8452e'], dan: { chat: 'nuoc', noti: 'coca' },
          ten: { sp: 'Ném Phao Nước', un: 'Sóng Đập Bờ', su: 'MƯA NƯỚC NGỌT', ti: 'Lao Ra Cứu Người', kh: 'Cắm Đầu Xuống Biển', s2: 'XOÁY NƯỚC BÃI TẮM' },
          anMung: { say: 'Cấm bơi quá vạch phao!', k: 'nuoc', go: 'fount', cs: ['#8fdcff', '#ffffff', '#e8452e'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Đã xem, không trả lời!', k: 'chat', go: 'orbit', p: ['cheer', 'slam', 26], hop: 0.12,
      cs: ['#2f8fe8', '#ffffff', '#8fd0ff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
