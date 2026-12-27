// Linh Đậu: Áp sát – combo dồn dập. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'linhdau', name: 'Linh Đậu', tag: 'Áp sát – combo dồn dập', hp: 1130, walk: 5, jump: 17.5, pow: 1,
      reach: 0.98,
      sp: {
        name: 'Vồ mồi', s: 8, a: 18, r: 11, pose: 'pounce', lv: 3, vx: 13, hop: 8, box: [0, 20, 100, 150],
        dmg: 96, stun: 22, bl: 12, push: 8, kd: 1
      },
      un: {
        name: 'Vuốt Bão', s: 8, a: 24, r: 8, cd: 110, pose: 'claw', lv: 3, vx: 4, box: [0, 40, 140, 140],
        n: 3, gap: 8, dmg: 38, stun: 22, bl: 18, push: 3, lift: 1, rng: [0, 170]
      },
      su: {
        name: 'CUỒNG PHONG', s: 9, a: 48, r: 24, pose: 'spin', lv: 4, vx: 7.5, box: [-70, 20, 180, 200], n: 7,
        gap: 7, dmg: 60, stun: 24, bl: 14, push: 5, kd: 1, fx: 'wind'
      },
      ti: {
        name: 'Mèo Luồn Cào Lén', s: 8, a: 16, r: 18, cd: 60, pose: 'claw', lv: 3, vx: 13, box: [0, 30, 120, 140], n: 2,
        gap: 8, dmg: 46, stun: 22, bl: 13, push: 6, kd: 1, rng: [110, 280]
      },
      kh: {
        name: 'Mèo Rơi Đủ Bốn Chân', s: 7, a: 40, r: 15, cd: 60, pose: 'pounce', lv: 3, air: 1, high: 1,
        lao: { at: 7, vx: 9, vy: -17 }, tre: 13, box: [-10, -10, 110, 130], dmg: 80, stun: 22, bl: 14, push: 7, kd: 1,
        rng: [60, 260]
      },
      s2: {
        name: 'MƯA BÀN CHÂN MÈO', s: 10, a: 54, r: 20, pose: 'cheer', lv: 4, rng: [0, 600],
        spawn: [0, 1, 2, 3, 4].map(i => ({
          at: 10 + i * 11,
          k: 'paw', aim: 1,
          x: [0, -50, 50, 0, 0][i],
          y: 560, vx: 0, vy: -20, w: 150, h: 130, dmg: 72, stun: 32, bl: 15, push: 1,
          kd: i === 4 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('claw2', 4, 3, 11, [5, 90, 115, 90], 40, 17, 3, { nx: { P: 'a3' } }),
      a3: st('claw', 5, 3, 12, [5, 90, 115, 90], 40, 18, 3, { gap: 99, nx: { P: 'a4', K: 'a5' } }),
      a4: st('claw2', 5, 3, 13, [5, 90, 115, 90], 36, 19, 3, { nx: { K: 'a5' } }),
      a5: st('axe', 8, 4, 20, [0, 0, 130, 210], 72, 22, 9, END),
      b2: st('knee', 6, 4, 18, [5, 70, 110, 130], 54, 21, 3, UP({ P: 'j1' })),
      j1: air('claw2', 5, { P: 'j2' }),
      j2: air('claw', 5, { P: 'j3' }),
      j3: air('claw2', 5, { P: 'j4' }),
      j4: air('claw', 5, { K: 'je' }),
      je: fin('axe')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Mưa Vuốt', 'PPPPK', 'a5'],
      ['Mèo Vờn Chuột', 'PKKS', 'b2'],
      ['Vuốt Cuồng Phong', 'PPPX'],
      ['Tám Vuốt Liên Hoàn', 'PKKPPPPK', 'je'],
      ['Mèo Vồ Trên Không', 'PKKPPPPS'],
      ['Cuồng Miêu', 'PKKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Tay ngắn nhưng nhanh. Luôn bám sát, cào hất tung rồi đánh tiếp khi đối thủ còn trên không.',
      gap: { sp: 180, un: 120, su: 180, ti: 220, kh: 180, s2: 300 }, sp: 'Chồm tới vồ, đánh ngã đối thủ.',
      un: 'Cào 3 nhát, nhát cuối hất tung để đánh tiếp trên không.',
      su: 'Xoay như lốc và lao tới, đánh 7 lần.',
      ti: 'Luồn sát vào cào hai nhát, nhát sau đánh ngã.',
      kh: 'Đang nhảy thì chụp cả bốn chân xuống đầu đối thủ. Phải đứng mới đỡ được.',
      s2: 'Năm bàn chân mèo khổng lồ giậm xuống đầu đối thủ, cái cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#c98a4e', skin: '#f5ccb0', hair: '#7a4a2a', top: '#7c5836', sl: '#573a28', fore: '#573a28',
      leg: '#3b2f33', shoe: '#cdb193', skirt: '#4a3a3c', tai: '#ffb0a0',
      toc: 'song', ao: 'long', coTay: '#e2cbb0',
      mat: { iris: '#6f9a34', to: 1.1, mi: 1, may: 0.8, xech: 0.14, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo khoác sọc', '#f1ece2', '#efeae4', {
        nk: 'crew', nkc: '#5b6470', btn: 1, pt: ['stripe', '#f1ece2', '#5b6470', '#c9cdd2'], ps: 1
      }),
      // Noel: Mèo Chuông Vàng. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#c2306b', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, chuong: 1, noTo: '#ff5fa2',
        chieu: {
          col: '#ffc83c', mau: ['#ffc83c', '#ff5fa2', '#c2306b'], dan: { paw: 'chuongvang' },
          ten: {
            sp: 'Vồ Quà Đêm Khuya', un: 'Vuốt Bão Tuyết', su: 'CUỒNG PHONG TUYẾT TRẮNG',
            ti: 'Mèo Lẻn Dưới Cây Thông', kh: 'Mèo Rơi Vào Tất', s2: 'MƯA CHUÔNG VÀNG'
          },
          anMung: { say: 'Meo ri cờ rít mớt!', k: 'chuongvang', go: 'orbit', cs: ['#ffc83c', '#ff5fa2', '#c2306b'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Nami', '#ffffff', '#f7d0ae', {
        skin: '#f7d0ae', sl: '#ffffff', fore: '#f7d0ae', cang: '#f7d0ae', shoe: '#e0782a', hair: '#ff8a2e', tai: 0,
        toc: 'song', ngan: 1, nk: 'crew', nkc: '#2f6fd8', pt: ['stripe', '#ffffff', '#4f8fe8', '#ffffff'], ps: 0,
        vayN: ['#ff8a2e', 0.4, '#ffffff'], gay: '#4fa8f0', hinhXam: '#2f6fd8', logPose: 1,
        mat: { iris: '#8a4a24', to: 1.08, mi: 1, may: 0.7, xech: 0.12 },
        chieu: {
          col: '#ff9a3c', mau: ['#ffe04a', '#4fa8f0', '#ffffff'], dan: { paw: 'maydien' },
          ten: {
            sp: 'Mèo Trộm Đột Kích', un: 'Gust Sword', su: 'CYCLONE TEMPO',
            ti: 'Swing Arm', kh: 'Mirage Tempo', s2: 'THUNDERBOLT TEMPO'
          },
          moTa: {
            sp: 'Chồm tới giật đồ, đánh ngã đối thủ.',
            un: 'Gió xoáy chém 3 nhát, nhát cuối hất tung để đánh tiếp trên không.',
            su: 'Xoay như lốc và lao tới, đánh 7 lần.',
            ti: 'Luồn sát vào quất gậy hai nhát, nhát sau đánh ngã.',
            kh: 'Đang nhảy thì ẩn mình trong ảo ảnh rồi chụp xuống. Phải đứng mới đỡ được.',
            s2: 'Năm đám mây giông rơi xuống đầu đối thủ, đám cuối đánh ngã.'
          },
          anMung: { say: 'Kho báu là của tôi hết!', k: 'maydien', go: 'orbit', cs: ['#ffe04a', '#4fa8f0', '#ffffff'] }
        }
      }),
      wearing('Tết: Mèo Thần Tài', '#f6b81e', '#c8161d', {
        nk: 'crew', nkc: '#c8161d', btn: 1, shoe: '#c8161d', chuong: 1, noTo: '#e0362e', tuiQua: '#c8161d',
        chieu: {
          col: '#ffc83c', mau: ['#ffc83c', '#ff4a4f', '#ffffff'], dan: { paw: 'chuongvang' },
          ten: {
            sp: 'Vồ Lì Xì', un: 'Vuốt Cào Lộc', su: 'CƠN LỐC TÀI LỘC',
            ti: 'Mèo Lẻn Xông Nhà', kh: 'Mèo Rơi Trúng Lộc', s2: 'MƯA CHUÔNG THẦN TÀI'
          },
          anMung: { say: 'Meo! Lì xì của mèo đâu?', k: 'chuongvang', go: 'rain', cs: ['#ffc83c', '#ff4a4f', '#ffffff'] }
        }
      }),
      wearing('Đi Biển: Mèo Sợ Nước', '#ff7aa8', '#2fb8c8', {
        sl: '#f5ccb0', fore: '#f5ccb0', cang: '#f5ccb0', shoe: '#ffd23c', nk: 'crew', nkc: '#ffffff', pt: ['stripe', '#ff7aa8', '#ffffff', '#ffd23c'], vayN: ['#2fb8c8', 0.4, '#ffffff'], kinhTran: '#ff5fa2', duoi: '#7a4a2a',
        chieu: {
          col: '#2fd0d8', mau: ['#2fd0d8', '#ffffff', '#ff7aa8'], dan: { paw: 'nuoc' },
          ten: {
            sp: 'Tạt Nước Chạy Lẹ', un: 'Vuốt Rẽ Sóng', su: 'LỐC MÈO ƯỚT',
            ti: 'Mèo Lướt Bãi Cát', kh: 'Mèo Rơi Trúng Phao', s2: 'MƯA NƯỚC MUỐI'
          },
          anMung: { say: 'Meo! Ai té nước, mèo nhớ mặt đó!', k: 'nuoc', go: 'orbit', cs: ['#2fd0d8', '#ffffff', '#ff7aa8'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Meo! Dễ như vờn chuột.', k: 'paw', go: 'orbit', p: ['claw', 'claw2', 14], hop: 0.3,
      cs: ['#c98a4e', '#ff9a3c', '#fff0c8']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
