// Linh Đậu: Áp sát – combo dồn dập. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, deer } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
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
      gap: { sp: 180, un: 120, su: 180 }, sp: 'Chồm tới vồ, đánh ngã đối thủ.',
      un: 'Cào 3 nhát, nhát cuối hất tung để đánh tiếp trên không.',
      su: 'Xoay như lốc và lao tới, đánh 7 lần.'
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
      deer('#b07a48')
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Meo! Dễ như vờn chuột.', k: 'paw', go: 'orbit', p: ['claw', 'claw2', 14], hop: 0.3,
      cs: ['#c98a4e', '#ff9a3c', '#fff0c8']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
