// Cô Bảy: Trà đá – giữ khoảng cách. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'cobay', name: 'Cô Bảy', tag: 'Trà đá – giữ khoảng cách', hp: 1000, walk: 3.9, jump: 16.8, pow: 1,
      reach: 1.08,
      sp: {
        name: 'Hắt Trà Đá', s: 13, a: 1, r: 21, pose: 'toss', lv: 3,
        spawn: [{ at: 13, k: 'tra', x: 90, y: 130, vx: 14, w: 80, h: 56, dmg: 74, stun: 21, bl: 14, push: 9 }]
      },
      un: {
        name: 'Đổ Đá Ra Sàn', s: 12, a: 1, r: 18, cd: 180, pose: 'slam', lv: 3, rng: [170, 520],
        spawn: [
          {
            at: 12, k: 'da', x: 150, y: 26, vx: 0, w: 110, h: 46, dmg: 72, stun: 30, bl: 14, push: 6,
            kd: 1, truot: 1, wait: 14, life: 220
          }
        ]
      },
      su: {
        name: 'GHI SỔ NỢ', s: 8, a: 46, r: 20, pose: 'point', lv: 4,
        // réo tên làm đối thủ đứng hình thật lâu, rồi cuốn sổ mới rơi xuống
        spawn: [
          { at: 8, k: 'goi', aim: 1, x: 0, y: 190, vx: 0, w: 200, h: 200, dmg: 30, stun: 80, bl: 16, push: 0, n: 2, gap: 999, life: 30, big: 1 },
          {
            at: 34, k: 'sono', aim: 1, x: 0, y: 430, vx: 0, vy: -24, land: 1, w: 240, h: 230, dmg: 72,
            stun: 30, bl: 16, push: 2, n: 4, gap: 6, life: 70, kd: 1, big: 1
          }
        ]
      },
      ti: {
        name: 'Quạt Nan Vả Mặt', s: 11, a: 18, r: 22, cd: 70, pose: 'whip', lv: 3, vx: 7, n: 3, gap: 6,
        box: [0, 60, 140, 130], dmg: 36, stun: 22, bl: 14, push: 4, kd: 1, rng: [110, 240]
      },
      kh: {
        name: 'Dép Tổ Ong Giáng Trần', s: 9, a: 1, r: 25, cd: 65, pose: 'toss', lv: 3, air: 1, rng: [60, 260],
        // hai chiếc dép toè ra: một chiếc cắm gần, một chiếc bay xa
        spawn: [
          [6, -11],
          [13, -5]
        ].map(([vx, vy]) => ({ at: 10, k: 'dep', theo: 1, x: 40, y: 90, vx, vy, w: 70, h: 56, dmg: 58, stun: 22, bl: 14, push: 5 }))
      },
      s2: {
        name: 'DẸP QUÁN', s: 9, a: 56, r: 20, pose: 'toss', lv: 4, rng: [0, 650],
        // ghế bay kẹp từ hai phía vào đối thủ
        spawn: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({
          at: 10 + i * 7,
          k: 'ghe', aim: 1, kep: 1,
          x: i % 2 ? 160 : -160,
          y: [130, 175, 90, 150, 105, 185, 120, 145][i],
          vx: i % 2 ? -13 : 13, w: 86, h: 80, dmg: 48, stun: 27, bl: 15, push: 1,
          kd: i === 7 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('cross', 6, 3, 13, [10, 95, 125, 80], 37, 19, 4, { nx: { K: 'a3' } }),
      a3: st('swing', 9, 4, 22, [0, 60, 150, 130], 62, 23, 14, END),
      b2: st('upper', 7, 4, 20, [5, 80, 122, 150], 41, 21, 3, UP({ P: 'j1' })),
      j1: air('hook', 6, { K: 'j2' }),
      j2: air('high', 6, { K: 'j3' }),
      j3: air('knee', 6, { P: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Trả Tiền Đây', 'PPK', 'a3'],
      ['Khuấy Đều Tay', 'PKPS', 'b2'],
      ['Ghi Ngay Vào Sổ', 'PPX'],
      ['Bảy Cốc Liên Hoàn', 'PKPPKKP', 'je'],
      ['Thêm Ca Nữa', 'PKPPKKS'],
      ['Đòi Nợ Cuối Tháng', 'PKPPKKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Hắt trà và đổ đá giữ đối thủ ở xa. Ai dẫm trúng đá thì ngã trượt dài ra xa.',
      gap: { sp: 380, un: 150, su: 380, ti: 170, kh: 150, s2: 380 },
      sp: 'Hắt một vệt trà đá bay thẳng.',
      un: 'Đổ một bãi đá lạnh trước mặt trong khoảng 3 giây rưỡi. Ai bước vào sẽ ngã trượt dài trên sàn.',
      su: 'Réo tên đòi nợ làm đối thủ đứng hình, rồi cuốn sổ khổng lồ rơi xuống đầu.',
      ti: 'Lao tới quạt ba phát liền, phát cuối đánh ngã.',
      kh: 'Đang nhảy thì phóng cả đôi dép tổ ong toè ra, một gần một xa.',
      s2: 'Dẹp quán: tám cái ghế nhựa bay kẹp từ hai phía, cái cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#e0975a', skin: '#eec1a0', hair: '#3a2b2e', fit: 1, top: '#b95f8c', sl: '#b95f8c', fore: '#eec1a0',
      leg: '#2f2a3a', shoe: '#f0c23c', nk: 'collar', nkc: '#8f3f68', btn: 1, pt: ['plaid', '#b95f8c', '#8f3f68', '#f4d3e2'],
      ps: 1, tapDe: '#3f9c8a', quat: '#e8c46a',
      toc: 'xoan',
      mat: { iris: '#5a3a2a', to: 0.95, mi: 1, may: 0.85, xech: 0.2, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo bà ba', '#7a4fa0', '#23202c', { fore: '#7a4fa0', btn: 1, pt: null, ps: 0 }),
      // Noel: Bà Noel Cacao. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#8e2450', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, vongLa: 1, tapDe: '#f4ead8', quat: 0, tach: '#d3222e',
        chieu: {
          col: '#ff8fb4', mau: ['#ff8fb4', '#8e2450', '#f4ead8'], dan: { tra: 'cacao', dep: 'ungtuyet', sono: 'cacao', ghe: 'muffin' },
          ten: {
            sp: 'Hắt Cầu Tuyết', un: 'Đổ Đá Đêm Đông', su: 'GHI SỔ NGOAN HƯ',
            ti: 'Quạt Lò Sưởi', kh: 'Bánh Gừng Giáng Trần', s2: 'DẸP TIỆC NOEL'
          },
          anMung: { say: 'Đứa nào hư là cô ghi sổ nhé!', k: 'muffin', go: 'rain', cs: ['#ff8fb4', '#8e2450', '#f4ead8'] }
        }
      }),
      // Trang phục đặc biệt: vương miện, áo choàng, đạn trân châu và ly trà sữa khổng lồ
      wearing('👑 Nữ Hoàng Trà Sữa', '#6a3fa0', '#3a2558', {
        sl: '#6a3fa0', fore: '#eec1a0', nk: 'collar', nkc: '#ffd23c', btn: 1, pt: null, ps: 0, shoe: '#ffd23c',
        tapDe: 0, vuongChau: '#ffd23c', choang: '#5a1e8c', quat: '#ff9ac8',
        chieu: {
          col: '#e0a0ff', mau: ['#ffffff', '#e0a0ff', '#d8a070'],
          dan: { tra: 'tranchau', da: 'tranchau', dep: 'tranchau', sono: 'lytra', ghe: 'lytra' },
          ten: {
            sp: 'Bắn Trân Châu', un: 'Vãi Trân Châu Ra Sàn', su: 'ĐẠI TIỆC FULL TOPPING',
            ti: 'Quạt Hoàng Gia', kh: 'Song Châu Giáng Thế', s2: 'BÃO TRÀ SỮA'
          },
          moTa: {
            sp: 'Bắn một viên trân châu đường đen bay thẳng.',
            un: 'Vãi trân châu ra sàn. Ai bước vào sẽ ngã trượt dài.',
            su: 'Réo tên cho đối thủ đứng hình, rồi ly trà sữa khổng lồ úp xuống đầu.',
            ti: 'Lao tới quạt ba phát liền, phát cuối đánh ngã.',
            kh: 'Đang nhảy thì búng hai viên trân châu toè ra.',
            s2: 'Tám ly trà sữa bay kẹp từ hai phía, ly cuối đánh ngã.'
          },
          anMung: { p: ['point', 'guard', 50], hop: 0, spin: 0, bay: 0.9, fx: 'trasua', say: 'Trẫm mời cả xóm trà sữa!', k: 'lytra', go: 'orbit', cs: ['#e0a0ff', '#ffd23c', '#d8a070'] }
        }
      }),
      // Tết: áo dài đỏ, gánh hàng hoa. Chỉ đổi hình và tên chiêu
      wearing('Gánh Hoa Ngày Tết', '#c9202f', '#f4ead8', {
        sl: '#c9202f',
        fore: '#c9202f',
        nk: 'turtle',
        nkc: '#ffd23c',
        btn: 1,
        pt: null,
        ps: 0,
        pl: 0,
        tapDe: 0,
        shoe: '#ffd23c',
        vayN: ['#c9202f', 0.66, '#ffd23c'],
        vongChau: 0,
        vuongChau: 0,
        tiara: '#ffd23c',
        quat: '#ffd23c',
        chieu: {
          col: '#ffd23c',
          mau: ['#ffd23c', '#c9202f', '#ff9ac8'],
          dan: { tra: 'vonghoa', dep: 'thiep', sono: 'hopbatngo' },
          ten: { sp: 'Tung Vòng Hoa', un: 'Đổ Nước Đá Ngày Xuân', su: 'ĐÒI NỢ TRƯỚC GIAO THỪA', ti: 'Quạt Hoa Đào', kh: 'Phát Lộc Từ Trời', s2: 'DỌN NHÀ ĐÓN TẾT' },
          anMung: { say: 'Nợ năm cũ trả hết mới được ăn Tết!', k: 'thiep', go: 'rain', cs: ['#ffd23c', '#c9202f', '#ff9ac8'] }
        }
      }),
      // Đi biển: bán nước dừa. Chỉ đổi hình và tên chiêu
      wearing('Nước Dừa Bãi Biển', '#3fa86a', '#e8d9b0', {
        sl: '#eec1a0',
        fore: '#eec1a0',
        cang: '#eec1a0',
        nk: 'crew',
        btn: 0,
        pt: ['stripe', '#3fa86a', '#ffffff', '#ffd23c'],
        ps: 0,
        pl: 0,
        tapDe: '#e8d9b0',
        shoe: '#ff9a3c',
        hat: 'rom',
        tach: '#3fa86a',
        quat: 0,
        chieu: {
          col: '#7fd88a',
          mau: ['#7fd88a', '#ffffff', '#ffd23c'],
          dan: { tra: 'nuoc', sono: 'ball', dep: 'dep' },
          ten: { sp: 'Hắt Nước Dừa', un: 'Đổ Đá Bãi Cát', su: 'GHI SỔ TIỀN GHẾ BỐ', ti: 'Phang Tàu Dừa', kh: 'Dép Lào Giáng Thế', s2: 'DẸP GHẾ BỐ' },
          anMung: { say: 'Ghế bố tính theo giờ nha cưng!', k: 'dep', go: 'orbit', cs: ['#7fd88a', '#ffffff', '#ffd23c'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Hết bao nhiêu cô ghi sổ nhé!', k: 'dep', go: 'rain', p: ['cheer', 'point', 26], hop: 0.2,
      cs: ['#e0975a', '#3f9c8a', '#fff0c8']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
