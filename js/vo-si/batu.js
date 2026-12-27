// Bà Tư: Dưỡng sinh – quạt giấy, phản đòn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'batu', name: 'Bà Tư', tag: 'Dưỡng sinh – phản đòn', hp: 1000, walk: 3.7, jump: 16.6, pow: 1, reach: 1.04,
      sp: {
        name: 'Quạt Gió Đẩy Mây', s: 14, a: 1, r: 22, pose: 'toss', lv: 3,
        spawn: [{ at: 13, k: 'tornado', x: 90, y: 115, vx: 9, w: 70, h: 190, dmg: 66, stun: 21, bl: 15, push: 13 }]
      },
      un: { name: 'Lấy Nhu Thắng Cương', s: 3, a: 24, r: 24, cd: 135, pose: 'guard', lv: 3, ctr: 1, rng: [0, 0] },
      su: {
        name: 'BÀI QUYỀN BUỔI SÁNG', s: 9, a: 48, r: 22, pose: 'spin', lv: 4,
        spawn: [0, 1, 2].map(i => ({
          at: 11 + i * 13,
          k: 'tornado', x: 80, y: 115, vx: 11, w: 100, h: 210, dmg: 40, stun: 28, bl: 16, push: 3, n: 2,
          gap: 6, kd: i === 2 ? 1 : 0, big: 1
        }))
      },
      ti: {
        name: 'Bước Mây Xoè Quạt', s: 10, a: 16, r: 21, cd: 65, pose: 'whip', lv: 3, vx: 8, n: 2, gap: 8,
        box: [0, 60, 135, 130], dmg: 46, stun: 23, bl: 14, push: 5, kd: 1, rng: [110, 240]
      },
      kh: {
        name: 'Hạc Trắng Buông Quạt', s: 9, a: 1, r: 24, cd: 65, pose: 'slash', lv: 3, air: 1, rng: [130, 360],
        spawn: [
          {
            at: 10, k: 'trang', theo: 1, x: 60, y: 110, vx: 10, vy: -7, w: 80, h: 80, dmg: 70, stun: 21, bl: 14,
            push: 8
          }
        ]
      },
      s2: {
        name: 'THÁI CỰC XOAY VẦN', s: 9, a: 54, r: 20, pose: 'spin', lv: 4, rng: [0, 650],
        // gió xoáy ép từ hai phía vào giữa
        spawn: [0, 1, 2, 3, 4, 5].map(i => ({
          at: 10 + i * 8,
          k: 'tornado', aim: 1, kep: 1,
          x: i % 2 ? 170 : -170,
          y: 115, vx: i % 2 ? -12 : 12, w: 90, h: 200, dmg: 60, stun: 29, bl: 15, push: 1,
          kd: i === 5 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('cross', 6, 3, 12, [10, 95, 122, 80], 36, 19, 4, { nx: { K: 'a3' } }),
      a3: st('swing', 9, 4, 21, [0, 60, 145, 130], 60, 22, 13, END),
      b2: st('upper', 7, 4, 20, [5, 80, 118, 150], 40, 21, 3, UP({ P: 'j1' })),
      j1: air('slash', 7, { P: 'j2' }),
      j2: air('hook', 6, { K: 'j3' }),
      j3: air('high', 6, { K: 'je' }),
      je: fin('swing')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Vươn Vai', 'PPK', 'a3'],
      ['Hít Vào Thở Ra', 'PKPS', 'b2'],
      ['Đủ Một Hiệp Tập', 'PPX'],
      ['Bát Đoạn Cẩm', 'PKPPPKK', 'je'],
      ['Gió Sớm Công Viên', 'PKPPPKS'],
      ['Sống Khoẻ Trăm Tuổi', 'PKPPPKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đi chậm, chờ đối thủ ra đòn rồi phản lại. Quạt gió đẩy người ta ra xa để thở.',
      gap: { sp: 380, un: 120, su: 380, ti: 170, kh: 250, s2: 380 },
      sp: 'Quạt ra một cột gió xoáy đi chậm, đẩy đối thủ ra xa.',
      un: 'Khép quạt chờ: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
      su: 'Múa trọn bài quyền, tung ba cột gió liền nhau, cột cuối đánh ngã.',
      ti: 'Lướt tới xoè quạt hai phát, phát cuối đánh ngã.',
      kh: 'Đang nhảy thì phóng một vầng gió quạt bay chéo xuống.',
      s2: 'Sáu cột gió ép từ hai phía vào giữa, cột cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#6fc3a8', skin: '#e8b996', hair: '#e8e6ee', fit: 1, top: '#5fae96', sl: '#5fae96', fore: '#5fae96',
      leg: '#2f4a46', shoe: '#f4f6fb', nk: 'collar', nkc: '#f4ead8', btn: 1, quat: '#f4ead8',
      toc: 'xoan', kinh: ['tron', '#8a6a3a'],
      mat: { iris: '#4a3a2a', to: 0.85, may: 0.7, xech: -0.05, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Đồ lụa đỏ đồng diễn', '#c8323a', '#a8242e', {
        sl: '#c8323a', fore: '#c8323a', nkc: '#ffd23c', btn: 1, that: '#ffd23c', shoe: '#ffd23c', quat: '#ff5a5f'
      }),
      // Đồ ở nhà: áo hoa đi chợ
      wearing('Đồ bộ đi chợ', '#d985a8', '#d985a8', {
        sl: '#d985a8', fore: '#e8b996', nk: 'crew', pt: ['plaid', '#d985a8', '#b85c86', '#fff0f6'], ps: 1,
        pl: 1, shoe: '#4f9fd8', quat: '#c9a05c'
      }),
      // Noel: Bà Già Tuyết. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#2f7a52', {
        nk: 'turtle', nkc: '#f4f6fb', santa: 1, khan: '#d3222e', quat: '#d3222e',
        chieu: {
          col: '#9fe0c0', mau: ['#ffffff', '#9fe0c0', '#d3222e'], dan: { tornado: 'bongtuyet', trang: 'keogay' },
          ten: {
            sp: 'Quạt Tuyết Đầu Mùa', un: 'Ủ Ấm Thắng Lạnh', su: 'BÀI TẬP ĐÊM GIÁNG SINH',
            ti: 'Bước Tuyết Xoè Quạt', kh: 'Kẹo Gậy Buông Rơi', s2: 'BÔNG TUYẾT XOAY VẦN'
          },
          anMung: { say: 'Noel lạnh cũng phải tập nghe chưa!', k: 'bongtuyet', go: 'rain', cs: ['#ffffff', '#9fe0c0', '#d3222e'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Trẻ mà yếu thế con? Mai ra công viên!', k: 'trang', go: 'orbit', p: ['guard', 'vsign', 36], hop: 0,
      cs: ['#6fc3a8', '#f4ead8', '#ffd84a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
