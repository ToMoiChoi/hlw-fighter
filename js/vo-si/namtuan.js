// Nam Tuấn: Đánh xa – khoa học. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'namtuan', name: 'Nam Tuấn', tag: 'Đánh xa – khoa học', hp: 1080, walk: 4.1, jump: 16.5, pow: 1.08,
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
      },
      ti: {
        name: 'Găng Tay Điện', s: 14, a: 6, r: 24, cd: 90, pose: 'cast', lv: 3, vx: 16, box: [0, 60, 135, 130],
        dmg: 48, stun: 22, bl: 13, push: 5, lift: 1, rng: [90, 200]
      },
      kh: {
        name: 'Mưa Hoá Chất', s: 10, a: 1, r: 28, cd: 110, pose: 'toss', lv: 3, air: 1, rng: [60, 260],
        spawn: [
          {
            at: 10, k: 'flask', theo: 1, x: 40, y: 70, vx: 5, vy: -2, g: 0.7, w: 50, h: 54, dmg: 40, stun: 21,
            bl: 13, push: 6
          }
        ]
      },
      s2: {
        name: 'TIA HUỶ DIỆT', s: 14, a: 56, r: 24, pose: 'point', lv: 4, rng: [0, 700],
        spawn: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({
          at: 15 + i * 7,
          k: 'beam', x: 110,
          y: 158 + (i % 3) * 9 - 9,
          vx: 24, w: 110, h: 40, dmg: 38, stun: 27, bl: 14, push: 3,
          kd: i === 7 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('hook', 6, 3, 12, [10, 100, 115, 80], 38, 19, 4, { nx: { P: 'a3' } }),
      a3: st('cast', 8, 4, 21, [10, 70, 140, 110], 64, 22, 20, END),
      b2: st('knee', 7, 4, 19, [10, 70, 115, 120], 44, 21, 3, UP({ P: 'j1' })),
      j1: air('hook', 6, { K: 'j2' }),
      j2: air('knee', 7, { P: 'j3' }),
      j3: air('cross', 6, { P: 'je' }),
      je: fin('cast')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Phản Ứng Đẩy', 'PPP', 'a3'],
      ['Thăng Hoa', 'PKKS', 'b2'],
      ['Phản Ứng Dây Chuyền', 'PPX'],
      ['Bảy Bước Thí Nghiệm', 'PKKPKPP', 'je'],
      ['Kết Tủa Ánh Sáng', 'PKKPKPS'],
      ['Nổ Dây Chuyền', 'PKKPKPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Mạnh ở tầm xa. Dùng vũng hoá chất chặn đường rồi bắn tia sáng từ sau vũng.',
      gap: { sp: 380, un: 600, su: 350, ti: 180, kh: 200, s2: 420 }, sp: 'Bắn tia sáng bay nhanh nhất trong các loại đạn thường.',
      un: 'Ném bình theo đường cong. Rơi xuống đất thì thành vũng hoá chất trong 2 giây.',
      su: 'Bốn vụ nổ nối nhau từ gần ra xa.',
      ti: 'Lướt tới áp găng tay điện vào đối thủ. Trúng thì hất tung, đứng gần có thể đánh tiếp.',
      kh: 'Đang nhảy thì thả bình hoá chất xuống, vỡ ra thành vũng trên sàn.',
      s2: 'Bắn liên tục 8 tia sáng cực nhanh ngang tầm ngực, tia cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#4fe0d0', skin: '#e9b78f', hair: '#2c3a5c', top: '#f3f5fa', sl: '#f3f5fa', fore: '#f3f5fa',
      leg: '#39425a', shoe: '#1f2230', coat: 1, kinh: ['nua', '#4a6a94'],
      toc: 'vuotCao', ao: 'blouse', mayDo: 1,
      mat: { iris: '#1f9a92', to: 0.95, may: 1.15, xech: 0.24 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo len sinh viên', '#c9ccd2', '#7a2733', {
        nk: 'collar', nkc: '#24406e', pt: ['stripe', '#c9ccd2', '#24406e', '#f4f6fb']
      }),
      // Noel: Cây Thông Đèn Nháy. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#14532d', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, denNhay: 1, saoDinh: 1,
        chieu: {
          col: '#5dff8a', mau: ['#5dff8a', '#ff3b4e', '#4fd0ff'], dan: { beam: 'denbong', flask: 'cauthuy' },
          ten: {
            sp: 'Tia Băng Đèn Nháy', un: 'Bom Tuyết Phản Ứng', su: 'CHẬP ĐIỆN CÂY THÔNG',
            ti: 'Găng Tay Đèn Nháy', kh: 'Mưa Tuyết Nhân Tạo', s2: 'TIA SÁNG ĐÊM THÁNH'
          },
          anMung: { say: 'Đấu nối đúng sơ đồ. Đèn sáng!', k: 'denbong', go: 'orbit', cs: ['#5dff8a', '#ff3b4e', '#4fd0ff'] }
        }
      }),
      wearing('Hoodie Bách Khoa', '#c8202f', '#2f4470', {
        nk: 'hood', nkc: '#9c1522', chu: ['BÁCH', 'KHOA', '#ffe04a'], fore: '#ffd23c', shoe: '#ffd23c',
        hat: 'cunhan', rang: '#ffc02e', kinh: ['nua', '#ffd23c'],
        // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
        chieu: {
          col: '#ffd23c', mau: ['#ffe04a', '#ff3b4e', '#ffffff'],
          dan: { beam: 'setdien', flask: 'banhrang', pool: 'machdien', boom: 'nodien' },
          ten: { sp: 'Tia Sét Bách Khoa', un: 'Bánh Răng Cơ Khí', su: 'BẢO VỆ ĐỒ ÁN',
            ti: 'Dí Điện Hội Đồng', kh: 'Bánh Răng Rơi', s2: 'DÒNG ĐIỆN CAO THẾ'
          },
          moTa: {
            sp: 'Phóng tia sét vàng bay rất nhanh.',
            un: 'Ném bánh răng theo đường cong. Rơi xuống đất thì thành bảng mạch rò điện trong 2 giây.',
            su: 'Bốn cột sét bánh răng nổ nối nhau từ gần ra xa.',
            ti: 'Lướt tới dí điện vào đối thủ. Trúng thì hất tung, đứng gần có thể đánh tiếp.',
            kh: 'Đang nhảy thì thả bánh răng xuống, chạm đất thành bảng mạch rò điện.',
            s2: 'Phóng liên tục 8 tia sét cực nhanh ngang tầm ngực, tia cuối đánh ngã.'
          },
          anMung: { p: ['vsign', 'castw', 30], hop: 0.15, spin: 0, bay: 0.35, fx: 'bachkhoa', say: 'Đồ án 10 điểm!', k: 'banhrang', go: 'orbit', cs: ['#ffd23c', '#c8202f', '#ffffff'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Franky', '#d8332e', '#1f2f6a', {
        sl: '#d8332e', fore: '#e9b78f', cang: '#e9b78f', shoe: '#2b2b34', hair: '#4fc3ea', kinh: 0, nk: 'ko', nkc: '#ffd23c',
        hoNguc: 1, dayXich: '#ffd23c', mayDo: 0, tayTo: '#d8433a', kinhTran: '#23202c', beo: 1.22,
        mat: { kieu: 'tron', may: 1.7, xech: 0.3, cuoi: 1, mauMay: '#2f9fcc' },
        chieu: {
          col: '#3fb8e8', mau: ['#4fe0ff', '#ffe04a', '#ffffff'], dan: { flask: 'coca' },
          ten: {
            sp: 'Franky Laser', un: 'Cola Phản Lực', su: 'COUP DE VENT',
            ti: 'Strong Right', kh: 'Thả Cola', s2: 'FRANKY RADICAL BEAM'
          },
          moTa: {
            sp: 'Bắn tia laser bay nhanh nhất trong các loại đạn thường.',
            un: 'Ném chai cola theo đường cong. Rơi xuống đất thì sủi thành vũng trong 2 giây.',
            su: 'Bốn luồng khí nén nổ nối nhau từ gần ra xa.',
            ti: 'Phóng nắm đấm thép ở cự ly gần. Trúng thì hất tung, đứng gần có thể đánh tiếp.',
            kh: 'Đang nhảy thì thả chai cola xuống, vỡ ra thành vũng trên sàn.',
            s2: 'Bắn liên tục 8 tia cực nhanh ngang tầm ngực, tia cuối đánh ngã.'
          },
          anMung: { say: 'Tuần này tôi cũng SUPERRR!', k: 'coca', go: 'orbit', cs: ['#4fe0ff', '#ffe04a', '#ffffff'] }
        }
      }),
      // 🧧 Tết: Kỹ Sư Pháo Hoa: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Kỹ Sư Pháo Hoa', '#c81f2e', '#1b1822', {
        nk: 'collar', nkc: '#ffd23c', coat: 1, chu: ['CHÚC', 'MỪNG', '#ffd23c'], khan: '#ffd23c', shoe: '#ffd23c',
        chieu: {
          col: '#ffd23c', mau: ['#ff3b4e', '#ffd23c', '#5dff8a'], dan: { beam: 'denbong', flask: 'quachau' },
          ten: { sp: 'Tia Pháo Sáng', un: 'Pháo Dây Thử Nghiệm', su: 'BẮN PHÁO HOA GIAO THỪA', ti: 'Châm Ngòi', kh: 'Pháo Rơi Từ Trời', s2: 'PHÁO HOA TẦM THẤP' },
          anMung: { say: 'Pháo nổ đúng không giờ!', k: 'quachau', go: 'fount', cs: ['#ff3b4e', '#ffd23c', '#5dff8a'] }
        }
      }),
      // 🏖️ Du lịch biển: chỉ đổi hình và tên chiêu
      wearing('🏖️ Du lịch biển', '#3fb8a8', '#e8d8b0', {
        pt: ['plaid', '#3fb8a8', '#f4f6fb', '#ff8a5a'], sl: '#3fb8a8', fore: '#e9b78f', cang: '#e9b78f', hoNguc: 1, hat: 'rom', mayDo: 0, coat: 0, shoe: '#8a5a34',
        chieu: {
          col: '#4fd0ff', mau: ['#4fe0ff', '#ffffff', '#ffe04a'], dan: { beam: 'denbong', flask: 'coca', pool: 'pool' },
          ten: { sp: 'Súng Nước Áp Lực', un: 'Lon Nước Lắc Mạnh', su: 'THỬ NGHIỆM SÓNG LỚN', ti: 'Vỗ Lưng Cháy Nắng', kh: 'Đổ Nước Từ Trên', s2: 'VÒI RỒNG BÃI BIỂN' },
          anMung: { say: 'Đã tính giờ thuỷ triều!', k: 'coca', go: 'orbit', cs: ['#4fe0ff', '#ffffff', '#ffe04a'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Đúng như tính toán!', k: 'flask', go: 'fount', p: ['point', 'toss', 32], hop: 0,
      cs: ['#7dff5a', '#4fe0d0', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
