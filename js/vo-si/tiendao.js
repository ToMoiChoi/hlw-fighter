// Tiến Đào: Tầm xa – đánh bật đạn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'tiendao', name: 'Tiến Đào', tag: 'Tầm xa – đánh bật đạn', hp: 930, walk: 4, jump: 16.5, pow: 0.96,
      reach: 1.05,
      sp: {
        name: 'Vung gậy', s: 15, a: 6, r: 23, pose: 'swing', lv: 3, vx: 3, box: [0, 50, 195, 160], dmg: 98,
        stun: 23, bl: 15, push: 13, kd: 1, reflect: 1
      },
      un: {
        name: 'Bóng Lửa', s: 15, a: 4, r: 22, cd: 110, pose: 'swing', lv: 3, rng: [240, 900],
        spawn: [
          {
            at: 16, k: 'lua', x: 90, y: 140, vx: 13, vy: 2, g: 0.7, bn: 2, w: 60, h: 60, dmg: 80, stun: 22,
            bl: 15, push: 8, lift: 1
          }
        ]
      },
      su: {
        name: 'HOME RUN', s: 14, a: 9, r: 28, pose: 'swing', lv: 4, vx: 15, box: [0, 20, 230, 230], dmg: 290,
        stun: 30, bl: 20, push: 22, kd: 1, reflect: 1,
        spawn: [
          {
            at: 18, k: 'saochoi', x: 120, y: 120, vx: 22, w: 110, h: 110, dmg: 160, stun: 28, bl: 20,
            push: 20, kd: 1, big: 1
          }
        ]
      },
      ti: {
        name: 'Chạy Về Gôn', s: 10, a: 16, r: 18, cd: 60, pose: 'swing', lv: 3, vx: 11, box: [0, 40, 170, 150], n: 2,
        gap: 8, dmg: 54, stun: 22, bl: 15, push: 11, kd: 1, rng: [140, 310]
      },
      kh: {
        name: 'Đập Bóng Từ Mây', s: 9, a: 1, r: 23, cd: 60, pose: 'swing', lv: 3, air: 1, rng: [150, 420],
        spawn: [
          {
            at: 10, k: 'ball', theo: 1, x: 70, y: 100, vx: 13, vy: -8, w: 56, h: 56, dmg: 82, stun: 21, bl: 13,
            push: 8
          }
        ]
      },
      s2: {
        name: 'MƯA BÓNG LỬA', s: 11, a: 56, r: 24, pose: 'swing', lv: 4, rng: [420, 800],
        spawn: [0, 1, 2, 3, 4, 5].map(i => ({
          at: 12 + i * 9,
          k: 'lua', aim: 1,
          x: [-60, 60, 0, -30, 30, 0][i],
          y: 560, vx: 0, vy: -17, w: 84, h: 84, dmg: 74, stun: 30, bl: 14, push: 1,
          kd: i === 5 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('hook', 7, 3, 13, [10, 95, 140, 85], 36, 20, 4, { nx: { P: 'a3' } }),
      a3: st('swing', 9, 5, 22, [0, 60, 175, 130], 62, 24, 17, END),
      b2: st('upper', 8, 4, 21, [5, 60, 140, 170], 42, 22, 3, UP({ P: 'j1' })),
      j1: air('hook', 7, { P: 'j2' }),
      j2: air('upper', 7, { P: 'j3' }),
      j3: air('hook', 7, { K: 'je' }),
      je: fin('swing')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Ba Lần Vung', 'PPP', 'a3'],
      ['Bóng Lửa Lên Trời', 'PKPD', 'b2'],
      ['Ăn Điểm Trực Tiếp', 'PPX'],
      ['Tâng Bóng Bảy Nhịp', 'PKPPPPK', 'je'],
      ['Bóng Không Chạm Đất', 'PKPPPPS'],
      ['Ghi Điểm Quyết Định', 'PKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Gậy dài nên đánh trúng từ xa. Gặp người hay bắn đạn thì vung gậy đánh bật lại.',
      gap: { sp: 150, un: 380, su: 250, ti: 250, kh: 270, s2: 380 }, sp: 'Vung gậy tầm rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
      un: 'Đánh quả bóng bốc cháy nảy đất hai lần. Trúng thì hất tung đối thủ, đứng gần có thể đánh tiếp.',
      su: 'Lao tới vung một cú cực mạnh, rồi đánh quả bóng thành sao chổi bay hết sân. Đứng xa vẫn trúng.',
      ti: 'Vừa chạy vừa vung gậy hai lần, lần sau đánh ngã.',
      kh: 'Đang nhảy thì đập quả bóng bay chéo xuống rất nhanh.',
      s2: 'Sáu quả bóng lửa từ trên trời rơi xuống chỗ đối thủ, quả cuối đánh ngã.'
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
          col: '#20d5c0', mau: ['#20d5c0', '#ffffff', '#d3222e'], dan: { lua: 'keogay', saochoi: 'khucgo', ball: 'keomut' },
          ten: {
            sp: 'Vụt Kẹo Gậy', un: 'Cầu Tuyết Nảy', su: 'HOME RUN CÂY THÔNG',
            ti: 'Chạy Về Lò Sưởi', kh: 'Đập Chuông Từ Mây', s2: 'MƯA CẦU TUYẾT'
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
          col: '#ff6a24', mau: ['#ffe04a', '#ff6a24', '#e01f1f'], dan: { lua: 'ngocrong', ball: 'ngocrong', saochoi: 'rong' },
          ten: { sp: 'Đuôi Rồng Quét', un: 'Ngọc Rồng Lửa', su: 'RỒNG LỬA XUẤT KÍCH',
            ti: 'Rồng Lượn Hai Vòng', kh: 'Ngọc Rồng Giáng Thế', s2: 'MƯA NGỌC RỒNG'
          },
          moTa: {
            sp: 'Vung gậy vàng thành vệt lửa rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
            un: 'Đánh viên ngọc rồng bốc cháy nảy đất hai lần. Trúng thì hất tung đối thủ.',
            su: 'Lao tới vung gậy cực mạnh, rồi gọi rồng lửa bay hết sân. Đứng xa vẫn trúng.',
            ti: 'Vừa lướt vừa vung gậy vàng hai lần, lần sau đánh ngã.',
            kh: 'Đang nhảy thì đập viên ngọc rồng bay chéo xuống rất nhanh.',
            s2: 'Sáu viên ngọc rồng bốc cháy rơi xuống chỗ đối thủ, viên cuối đánh ngã.'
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
          col: '#a06bff', mau: ['#ffe04a', '#ff6a24', '#a06bff'], dan: { lua: 'boro', ball: 'boro', saochoi: 'rong' },
          ten: {
            sp: 'Kim Cang Chuỳ', un: 'Bolo Breath', su: 'RAIMEI HAKKE',
            ti: 'Kundari Ryusei', kh: 'Bolo Breath Giáng Thiên', s2: 'HỎA LONG ĐẠI CỰ'
          },
          moTa: {
            sp: 'Vung chuỳ gai quét rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
            un: 'Phun cầu lửa nảy đất hai lần. Trúng thì hất tung đối thủ.',
            su: 'Lao tới nện một chuỳ sấm sét, rồi rồng lửa bay hết sân. Đứng xa vẫn trúng.',
            ti: 'Vừa lướt vừa quật chuỳ hai lần, lần sau đánh ngã.',
            kh: 'Đang nhảy thì phun cầu lửa bay chéo xuống rất nhanh.',
            s2: 'Sáu quả cầu lửa trút xuống chỗ đối thủ, quả cuối đánh ngã.'
          },
          anMung: { say: 'Worororo! Còn ai nữa không?', k: 'boro', go: 'orbit', cs: ['#ffe04a', '#ff6a24', '#a06bff'] }
        }
      }),
      wearing('Tết: Ông Đồ Gậy Vàng', '#1d2a5a', '#f4f0e4', {
        nk: 'turtle', nkc: '#ffd23c', btn: 1, shoe: '#17131a', hat: 'chop', bang: 0, that: '#c8161d', bat: '#f0a81c',
        chieu: {
          col: '#ffb02e', mau: ['#ffd23c', '#ff6a24', '#c8161d'], dan: { lua: 'keogay', saochoi: 'khucgo', ball: 'quachau' },
          ten: {
            sp: 'Khai Bút Đầu Xuân', un: 'Pháo Nảy Sân Đình', su: 'HOME RUN GIAO THỪA',
            ti: 'Du Xuân Hai Vòng', kh: 'Quất Vàng Rơi', s2: 'PHÁO HOA KHẮP XÓM'
          },
          anMung: { say: 'Chữ Phúc bay ra khỏi sân luôn!', k: 'quachau', go: 'fount', cs: ['#ffd23c', '#ff6a24', '#c8161d'] }
        }
      }),
      wearing('Đi Biển: Bóng Chày Bãi Cát', '#1f9fd0', '#f2d9a0', {
        sl: '#1f9fd0', fore: '#efc09a', cang: '#efc09a', shoe: '#e0782a', nk: 'ko', hoNguc: 1, pt: ['stripe', '#1f9fd0', '#ffffff', '#ffd23c'], kinhTran: '#ffb02e', bat: '#c98a4e',
        chieu: {
          col: '#3fd0e0', mau: ['#3fd0e0', '#ffffff', '#ffd23c'], dan: { lua: 'nuoc', saochoi: 'caythong', ball: 'ball' },
          ten: {
            sp: 'Vụt Sóng Biển', un: 'Bóng Chuyền Nảy Cát', su: 'HOME RUN RA KHƠI',
            ti: 'Trượt Bãi Cát', kh: 'Đập Bóng Chuyền', s2: 'MƯA BÓNG BIỂN'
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
