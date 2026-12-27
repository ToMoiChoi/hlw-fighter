// Nam Tuấn: Đánh xa – khoa học. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'namtuan', name: 'Nam Tuấn', tag: 'Đánh xa – khoa học', hp: 1045, walk: 4.1, jump: 16.5, pow: 1.08,
      reach: 1.03,
      sp: {
        name: 'Định Vị Sét', s: 10, a: 1, r: 36, pose: 'point', dien: 'namtuan-sp', lv: 3,
        // đánh dấu chỗ đối thủ đứng, một nhịp sau sét giáng xuống đó
        spawn: [
          {
            at: 8, k: 'sam', aim: 1, x: 0, y: 230, vx: 0, w: 70, h: 460, dmg: 50, stun: 22, bl: 14, push: 6,
            wait: 14, life: 24
          }
        ]
      },
      un: {
        name: 'Trụ Điện Thử Nghiệm', s: 14, a: 1, r: 18, cd: 600, pose: 'slam', dien: 'namtuan-un', lv: 3,
        rng: [200, 700],
        // trụ không đụng ai, cứ 90 khung bắn một tia về phía đối thủ
        spawn: [
          {
            at: 14, k: 'tru', x: 120, y: 60, vx: 0, w: 60, h: 120, dmg: 0, stun: 0, bl: 0, push: 0, life: 200,
            vo: 1, nhip: 90,
            con: { k: 'tiadien', x: 30, y: 135, vx: 15, w: 70, h: 30, dmg: 18, stun: 10, bl: 8, push: 2, life: 70 }
          }
        ]
      },
      su: {
        name: 'KHÉP KÍN MẠCH ĐIỆN', s: 10, a: 46, r: 22, pose: 'cast', dien: 'namtuan-su', lv: 4,
        // các cột điện đánh từ hai phía khép dần vào đối thủ
        spawn: [[0, 10, 200], [-240, 20, 190], [240, 20, 190], [-110, 30, 180], [110, 30, 180], [0, 46, 230]].map(
          ([x, at, w], i) => ({
            at, k: 'khep', aim: 1, x, y: 200, vx: 0, w, h: 400, dmg: i === 5 ? 68 : 46, stun: 30, bl: 16, push: 2,
            n: i === 5 ? 2 : 1, gap: 6, life: 16,
            kd: i === 5 ? 1 : 0,
            big: 1
          })
        )
      },
      ti: {
        name: 'Sốc Điện Hồi Sức', s: 10, a: 12, r: 20, cd: 90, pose: 'cast', dien: 'namtuan-ti', lv: 3,
        leap: { at: 6, vy: 6.5, vx: 9 }, box: [0, 40, 125, 150], n: 2, gap: 6, dmg: 34, stun: 22, bl: 13, push: 5,
        lift: 1, rng: [90, 220]
      },
      kh: {
        name: 'Lồng Faraday', s: 8, a: 16, r: 14, cd: 80, pose: 'cheer', dien: 'namtuan-kh', lv: 3, air: 1,
        high: 1, lao: { at: 6, vx: -3, vy: 6 }, box: [-135, -50, 270, 260], dmg: 70, stun: 22, bl: 15, push: 17,
        kd: 1, rng: [0, 190]
      },
      s2: {
        name: 'PHÁO ĐIỆN TỪ', s: 20, a: 48, r: 26, pose: 'cast', dien: 'namtuan-s2', lv: 4, rng: [0, 700],
        // một tia khổng lồ xuyên nửa sân, giật lùi người bắn
        vx: -1.2, box: [60, 90, 1100, 120], n: 8, gap: 6, dmg: 34, stun: 27, bl: 14, push: 3, kd: 1
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      // Nhịp nạp - xả: hai cú nhanh gọn rồi một tràng giật điện nhiều hit
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('hook', 5, 3, 12, [10, 100, 120, 80], 34, 19, 3, { nx: { P: 'a3', K: 'k3' } }),
      a3: st('cast', 6, 12, 14, [10, 60, 160, 130], 15, 22, 1, { lv: 2, n: 4, gap: 3, nx: { K: 'u1' }, dien: 'namtuan-n1' }),
      k3: st('knee', 6, 4, 18, [10, 70, 125, 120], 46, 46, 1, { lv: 2, bl: 15 }),
      b2: st('knee', 7, 4, 19, [10, 70, 115, 120], 60, 22, 20, END),
      u1: st('upper', 7, 4, 19, [5, 60, 140, 175], 34, 22, 2, UP({ P: 'j1' })),
      j1: Object.assign(air('hook', 6, { P: 'je' }), { stun: 52, jug: 7 }),
      je: Object.assign(fin('cast'), { a: 8, n: 3, gap: 3, dmg: 24, dien: 'namtuan-n2' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Phản Ứng Đẩy', 'PPP', 'a3', 'Hai cú nhanh rồi xả điện giật liền bốn nhịp.'],
      ['Thăng Hoa', 'PPKS', 'k3', 'Hai cú đấm, lên gối rồi gọi CHIÊU.'],
      ['Phản Ứng Dây Chuyền', 'PPX', undefined, 'Hai cú nhanh rồi SIÊU. Cần đầy NỘ.'],
      ['Sáu Bước Thí Nghiệm', 'PPPKPP', 'je', 'Nạp hai cú, giật bốn nhịp, hất lên rồi kết bằng ba tia điện trên không.'],
      ['Kết Tủa Ánh Sáng', 'PPPKPS', undefined, 'Giật bốn nhịp, hất lên, đấm một cú rồi bồi CHIÊU.'],
      ['Nổ Dây Chuyền', 'PPPKPX', undefined, 'Giật bốn nhịp, hất lên rồi SIÊU. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Mạnh ở tầm xa. Dựng trụ điện cho nó tự bắn, rồi đứng sau đánh dấu sét để đối thủ không đứng yên được. Đòn nối nạp rồi xả: hai cú đấm gọn, cú thứ ba giật điện nhiều nhịp, giật đủ mới nối tiếp được.',
      gap: { sp: 380, un: 520, su: 350, ti: 190, kh: 90, s2: 420 },
      sp: 'Đánh dấu chỗ đối thủ đang đứng, một nhịp sau sét giáng thẳng xuống đó. Bước đi chỗ khác thì né được.',
      un: 'Dựng trụ điện trước mặt. Trụ cứ 1 giây rưỡi phóng một tia nhỏ về phía đối thủ, sống hơn 3 giây, dựng lại phải chờ lâu.',
      su: 'Cột điện đánh từ hai phía khép dần vào giữa, cột cuối đánh ngã.',
      ti: 'Bật tới áp hai tấm sốc điện, giật hai nhịp. Trúng thì hất tung, có thể đánh tiếp.',
      kh: 'Trên không bung lồng điện tròn quanh người, giật văng mọi thứ ở gần, kể cả từ sau lưng.',
      s2: 'Nạp điện rồi bắn một luồng khổng lồ xuyên nửa sân, giật tám nhịp, nhịp cuối đánh ngã.'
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
          col: '#5dff8a', mau: ['#5dff8a', '#ff3b4e', '#4fd0ff'],
          ten: {
            sp: 'Sét Đèn Nháy', un: 'Cây Thông Phát Điện', su: 'DÂY ĐÈN KHÉP VÒNG',
            ti: 'Sốc Đèn Nháy', kh: 'Quả Châu Tích Điện', s2: 'PHÁO SÁNG ĐÊM THÁNH'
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
          ten: { sp: 'Sét Bách Khoa', un: 'Cột Điện Đồ Án', su: 'BẢO VỆ ĐỒ ÁN',
            ti: 'Dí Điện Hội Đồng', kh: 'Lồng Bánh Răng', s2: 'DÒNG ĐIỆN CAO THẾ'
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
          col: '#3fb8e8', mau: ['#4fe0ff', '#ffe04a', '#ffffff'],
          ten: {
            sp: 'Franky Thunder', un: 'Trạm Nạp Cola', su: 'COUP DE VENT',
            ti: 'Franky Shock', kh: 'Franky Shield', s2: 'FRANKY RADICAL BEAM'
          },
          anMung: { say: 'Tuần này tôi cũng SUPERRR!', k: 'coca', go: 'orbit', cs: ['#4fe0ff', '#ffe04a', '#ffffff'] }
        }
      }),
      // 🧧 Tết: Kỹ Sư Pháo Hoa: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Kỹ Sư Pháo Hoa', '#c81f2e', '#1b1822', {
        nk: 'collar', nkc: '#ffd23c', coat: 1, chu: ['CHÚC', 'MỪNG', '#ffd23c'], khan: '#ffd23c', shoe: '#ffd23c',
        chieu: {
          col: '#ff5a3c', mau: ['#ff3b4e', '#ffd23c', '#5dff8a'],
          ten: { sp: 'Pháo Thăng Thiên', un: 'Trụ Pháo Hoa', su: 'PHÁO HOA KHÉP VÒNG', ti: 'Châm Ngòi Đôi', kh: 'Vòng Pháo Chuột', s2: 'PHÁO HOA TẦM THẤP' },
          anMung: { say: 'Pháo nổ đúng không giờ!', k: 'quachau', go: 'fount', cs: ['#ff3b4e', '#ffd23c', '#5dff8a'] }
        }
      }),
      // 🏖️ Du lịch biển: chỉ đổi hình và tên chiêu
      wearing('🏖️ Du lịch biển', '#3fb8a8', '#e8d8b0', {
        pt: ['plaid', '#3fb8a8', '#f4f6fb', '#ff8a5a'], sl: '#3fb8a8', fore: '#e9b78f', cang: '#e9b78f', hoNguc: 1, hat: 'rom', mayDo: 0, coat: 0, shoe: '#8a5a34',
        chieu: {
          col: '#4fd0ff', mau: ['#4fe0ff', '#ffffff', '#ffe04a'],
          ten: { sp: 'Sét Ngoài Khơi', un: 'Cọc Điện Bãi Tắm', su: 'BÃO ĐIỆN SÓNG LỚN', ti: 'Vỗ Lưng Tê Tái', kh: 'Phao Cách Điện', s2: 'VÒI RỒNG BÃI BIỂN' },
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
