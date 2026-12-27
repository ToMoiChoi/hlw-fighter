// Urin: Gài hộp quà – bấm nổ từ xa. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'urin', name: 'Urin', tag: 'Gài quà – bấm nổ', hp: 1085, walk: 4.6, jump: 17, pow: 1.13, reach: 1.02,
      sp: {
        // bấm nút: mọi hộp đã gài nổ cùng lúc, tay kia bắn pháo giấy đuổi người đứng gần
        name: 'Bấm Nút Nổ', s: 9, a: 5, r: 13, pose: 'point', lv: 3, kich: 'hopqua', box: [10, 40, 290, 210],
        dmg: 72, stun: 22, bl: 15, push: 10, dien: 'urin-sp', rng: [0, 290]
      },
      un: {
        // gài tối đa 3 hộp, hộp nằm im tới khi bấm nút
        name: 'Gài Hộp Quà', s: 14, a: 1, r: 14, cd: 55, pose: 'slam', lv: 3, dien: 'urin-un', rng: [150, 600],
        spawn: [
          {
            at: 14, k: 'hopqua', x: 130, y: 32, vx: 0, w: 66, h: 60, dmg: 0, stun: 0, bl: 0, push: 0, vo: 1,
            toiDa: 3, life: 480,
            con: { k: 'phaohoa', y: 105, w: 230, h: 230, dmg: 84, stun: 28, bl: 16, push: 8, life: 10 }
          }
        ]
      },
      su: {
        name: 'HỘP HỀ BẬT NẮP', s: 9, a: 30, r: 22, pose: 'cheer', lv: 4, box: [0, 0, 265, 300], n: 4, gap: 8,
        dmg: 86, stun: 28, bl: 15, push: 5, kd: 1, dien: 'urin-su'
      },
      ti: {
        // chui vào thùng các tông chạy tới (né đạn bay cao), hết đà thì bật nắp hất lên
        name: 'Thùng Hàng Biết Đi', s: 9, a: 20, r: 18, cd: 65, pose: 'dash', lv: 3, cr: 1, vx: 9.5,
        box: [0, 0, 95, 170], dmg: 82, stun: 24, bl: 14, push: 5, lift: 1, dien: 'urin-ti', rng: [110, 280]
      },
      kh: {
        name: 'Găng Lò Xo', s: 8, a: 9, r: 18, cd: 55, pose: 'toss', lv: 3, air: 1, high: 1, box: [0, -50, 205, 240],
        dmg: 88, stun: 24, bl: 14, push: 9, kd: 1, dien: 'urin-kh', rng: [40, 210]
      },
      s2: {
        // kích hết hộp đã gài rồi pháo nổ dây chuyền chạy về phía trước
        name: 'TIỆC NỔ DÂY CHUYỀN', s: 14, a: 44, r: 24, pose: 'slam', lv: 4, kich: 'hopqua', dien: 'urin-s2',
        rng: [0, 640],
        spawn: [0, 1, 2, 3, 4, 5].map(i => ({
          at: 16 + i * 7,
          k: 'phaohoa', x: 115 + i * 115, y: 120, vx: 0, w: 150, h: 240, dmg: 72, stun: 30, bl: 14, push: 2,
          kd: i === 5 ? 1 : 0, life: 10, big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    // Đòn nối: mở bằng ĐÁ. Đá rồi mới tới tay, mỗi bước lấn tới một đoạn
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2', P: 'c2' },
      a2: st('hook', 6, 3, 14, [10, 90, 118, 90], 52, 21, 8, END),
      b2: st('knee', 9, 4, 18, [5, 50, 140, 140], 42, 22, 3, { vx: 4, dien: 'urin-n1', nx: { P: 'b3' } }),
      b3: st('toss', 7, 4, 17, [5, 70, 150, 130], 42, 22, 3, { dien: 'urin-n2', nx: { P: 'u1' } }),
      c2: st('upper', 8, 4, 20, [5, 60, 135, 180], 46, 23, 3, Object.assign({ dien: 'urin-n3' }, UP({}))),
      u1: st('upper', 7, 4, 20, [5, 60, 135, 180], 36, 22, 2, Object.assign({ dien: 'urin-n3' }, UP({ K: 'j1' }))),
      j1: air('high', 7, { K: 'j2' }),
      j2: air('knee', 7, { P: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Đá Thùng Hàng', 'KKP', 'b3', 'Hai cú chân rồi nện hộp quà vào mặt. Mở bằng ĐÁ chứ không phải đấm.'],
      ['Thắt Nơ', 'KPS', 'c2', 'Đá, móc hất lên rồi bấm nút cho nổ.'],
      ['Bóc Quà Sớm', 'KPX', undefined, 'Đá, móc rồi bung siêu, cần đầy NỘ.'],
      ['Bảy Lớp Giấy Gói', 'KKPPKKP', 'je', 'Đá đôi, tay đôi, lại đá đôi rồi đập xuống. Đi từng cặp hai nút.'],
      ['Quà Chuyển Phát', 'KKPPKKS', undefined, 'Ba cặp đòn rồi bấm nút: hộp gài sẵn dưới chân đối thủ sẽ nổ theo.'],
      ['Đêm Mở Quà', 'KKPPKKX', undefined, 'Ba cặp đòn rồi kết bằng siêu.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Gài tối đa 3 hộp quà quanh sân, dụ đối thủ bước tới gần rồi bấm Chiêu cho nổ. Hộp không tự nổ, đỡ được nhưng phải đoán đúng lúc. Đòn nối mở bằng ĐÁ và đi theo cặp: đá đá, đấm đấm, đá đá.',
      gap: { sp: 400, un: 150, su: 190, ti: 230, kh: 120, s2: 420 },
      sp: 'Bấm nút: mọi hộp đã gài nổ cùng lúc, đồng thời bắn một loạt pháo giấy trước mặt. Chưa gài hộp nào thì chỉ có pháo giấy.',
      un: 'Quỳ xuống gài một hộp quà ở phía trước. Hộp nằm im chờ bấm nút, trên sân nhiều nhất 3 hộp, gài thêm thì hộp cũ nhất biến mất.',
      su: 'Hộp quà khổng lồ mọc trước mặt, chú hề lò xo bật ra đập liên tiếp 4 cái, cái cuối đánh ngã.',
      ti: 'Chui vào thùng các tông chạy tới, né được đạn bay cao, rồi bật nắp hất đối thủ lên.',
      kh: 'Đang nhảy thì mở hộp, găng đấm lò xo vọt chéo xuống. Phải đứng mới đỡ được, trúng thì đánh ngã.',
      s2: 'Đập cần kích: mọi hộp đã gài nổ, rồi pháo nổ dây chuyền chạy từ chân mình ra xa.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#7fd06a', skin: '#f3c9ab', hair: '#1d161c', fit: 1, top: '#f7b8cb', sl: '#f7b8cb',
      fore: '#f7b8cb', leg: '#8d8a96', shoe: '#f4f6fb', nk: 'crew', nkc: '#e58fab', pr: '#f08a2c',
      kinh: ['tron', '#8a5a4a'], bui: '#e2475f',
      toc: 'reDai',
      mat: { iris: '#7a52c0', to: 1.12, mi: 1, may: 0.75, xech: 0.06, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Hoodie oải hương', '#8f7fd0', '#4a4658', { nk: 'hood', nkc: '#7a6abb' }),
      // Noel: Yêu Tinh Gói Quà. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#7ac143', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 'yeutinh', hopLung: '#8a4fd0', shoe: '#d3222e',
        chieu: {
          col: '#9be04a', mau: ['#9be04a', '#8a4fd0', '#d3222e'], dan: { hopqua: 'hopbatngo' },
          ten: {
            sp: 'Rung Chuông Nổ Quà', un: 'Gài Quà Dưới Cây Thông', su: 'CHÚ HỀ ĐÊM THÁNH',
            ti: 'Thùng Quà Biết Đi', kh: 'Găng Len Lò Xo', s2: 'PHÁO ĐÊM GIÁNG SINH'
          },
          anMung: { say: 'Đứa nào ngoan mới có bánh!', k: 'hopbatngo', go: 'fount', cs: ['#9be04a', '#8a4fd0', '#d3222e'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Nico Robin', '#5a4fc0', '#f0c4a4', {
        skin: '#f0c4a4', sl: '#f0c4a4', fore: '#f0c4a4', cang: '#f0c4a4', shoe: '#4a3a8a', hair: '#1b1826', kinh: 0, bui: 0,
        nk: 'collar', nkc: '#ffd23c', that: '#ffd23c', vayN: ['#ff9ac0', 0.66], kinhTran: '#ff9a3c',
        mat: { iris: '#3f7fd0', to: 1, mi: 1, may: 0.7, xech: 0.18 },
        chieu: {
          col: '#d48bff', mau: ['#ff8fb4', '#d48bff', '#ffffff'], dan: { hopqua: 'bantay' },
          ten: {
            sp: 'Seis Fleur: Clutch', un: 'Hana Hana: Gài Tay', su: 'GIGANTESCO FLEUR',
            ti: 'Ocho Fleur: Luồn Thùng', kh: 'Veinte Fleur: Vươn Tay', s2: 'CIEN FLEUR: NỞ HOA'
          },
          moTa: {
            sp: 'Búng tay: mọi bàn tay đã cài bung ra cùng lúc, đồng thời tung một loạt cánh hoa trước mặt.',
            un: 'Cài một bàn tay xuống sàn phía trước, nằm im chờ lệnh, nhiều nhất 3 bàn.',
            su: 'Vật khổng lồ mọc trước mặt bật ra đập liên tiếp 4 cái, cái cuối đánh ngã.',
            ti: 'Nấp trong thùng chạy tới, né được đạn bay cao, rồi bật nắp hất đối thủ lên.',
            kh: 'Đang nhảy thì vươn cú đấm chéo xuống. Phải đứng mới đỡ được, trúng thì đánh ngã.',
            s2: 'Mọi bàn tay đã cài bung ra, rồi hoa nổ dây chuyền chạy từ chân mình ra xa.'
          },
          anMung: { say: 'Fufufu. Lịch sử sẽ nhớ trận này.', k: 'bantay', go: 'orbit', cs: ['#ff8fb4', '#d48bff', '#ffffff'] }
        }
      }),
      // Tết: áo dài đỏ, bao lì xì. Chỉ đổi hình và tên chiêu
      wearing('Tết Lì Xì', '#d3222e', '#f4ead8', {
        sl: '#d3222e',
        fore: '#d3222e',
        nk: 'turtle',
        nkc: '#ffd23c',
        shoe: '#ffd23c',
        pt: null,
        ps: 0,
        pl: 0,
        vayN: ['#d3222e', 0.66, '#ffd23c'],
        tiara: '#ffd23c',
        chieu: {
          col: '#ffd23c',
          mau: ['#ffd23c', '#d3222e', '#ffffff'],
          dan: { hopqua: 'hopbatngo' },
          ten: { sp: 'Châm Ngòi Pháo', un: 'Gài Hộp Mứt', su: 'ÔNG ĐỊA BẬT NẮP', ti: 'Thùng Mứt Biết Đi', kh: 'Đấm Lộc Lò Xo', s2: 'PHÁO DÂY GIAO THỪA' },
          anMung: { say: 'Mừng tuổi nè, mở ra đi!', k: 'thiep', go: 'rain', cs: ['#ffd23c', '#d3222e', '#ffffff'] }
        }
      }),
      // Đi biển: mũ rơm, áo phao. Chỉ đổi hình và tên chiêu
      wearing('Tiệc Bãi Biển', '#2fb5c4', '#f2c9a8', {
        sl: '#f2c9a8',
        fore: '#f2c9a8',
        cang: '#f2c9a8',
        shoe: '#ff9a3c',
        hat: 'rom',
        bui: 0,
        pt: ['stripe', '#2fb5c4', '#ffffff', '#ff8fb4'],
        ps: 0,
        pl: 0,
        vayN: ['#ff8fb4', 0.4, '#ffffff'],
        vongLa: 1,
        chieu: {
          col: '#4fd0e0',
          mau: ['#4fd0e0', '#ff8fb4', '#ffffff'],
          ten: { sp: 'Thổi Còi Nổ Cát', un: 'Chôn Hộp Dưới Cát', su: 'RƯƠNG HỀ BÃI BIỂN', ti: 'Thùng Đá Biết Đi', kh: 'Găng Phao Lò Xo', s2: 'PHÁO HOA BÃI BIỂN' },
          anMung: { say: 'Ai thua đi lấy nước dừa!', k: 'ball', go: 'fount', cs: ['#4fd0e0', '#ff8fb4', '#ffffff'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Ai cũng có quà!', k: 'gift', go: 'rain', p: ['cheer', 'toss', 24], hop: 0.3,
      cs: ['#e2475f', '#ffd84a', '#3f9c5a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
