// Urin: Ném quà – gài bẫy. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'urin', name: 'Urin', tag: 'Ném quà – gài bẫy', hp: 1000, walk: 4.2, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Quà Nảy', s: 13, a: 1, r: 21, pose: 'toss', lv: 3,
        spawn: [
          {
            at: 13, k: 'gift', x: 80, y: 150, vx: 10, vy: 3, g: 0.5, bn: 1, w: 62, h: 62, dmg: 74, stun: 21,
            bl: 15, push: 8
          }
        ]
      },
      un: {
        name: 'Hộp Quà Lò Xo', s: 12, a: 1, r: 17, cd: 170, pose: 'slam', lv: 3, rng: [170, 520],
        spawn: [
          {
            at: 12, k: 'trap', x: 120, y: 30, vx: 0, w: 74, h: 60, dmg: 52, stun: 30, bl: 14, push: 3,
            lift: 1, wait: 14, life: 200
          }
        ]
      },
      su: {
        name: 'QUÀ KHỔNG LỒ', s: 8, a: 42, r: 20, pose: 'cheer', lv: 4,
        spawn: [
          {
            at: 8, k: 'bigbox', aim: 1, x: 0, y: 430, vx: 0, vy: -24, land: 1, w: 250, h: 230, dmg: 64,
            stun: 30, bl: 16, push: 2, n: 5, gap: 6, life: 75, kd: 1, big: 1
          }
        ]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('hook', 6, 3, 12, [10, 100, 118, 80], 37, 19, 4, { nx: { K: 'a3' } }),
      a3: st('knee', 8, 4, 21, [10, 70, 125, 120], 62, 22, 13, END),
      b2: st('upper', 7, 4, 20, [5, 80, 118, 150], 41, 21, 3, UP({ K: 'j1' })),
      j1: air('knee', 6, { P: 'j2' }),
      j2: air('hook', 6, { P: 'j3' }),
      j3: air('cross', 6, { K: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Gói Quà Vội', 'PPK', 'a3'],
      ['Thắt Nơ', 'PKPS', 'b2'],
      ['Bóc Quà Sớm', 'PPX'],
      ['Bảy Lớp Giấy Gói', 'PKPKPPK', 'je'],
      ['Quà Chuyển Phát', 'PKPKPPS'],
      ['Đêm Mở Quà', 'PKPKPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đặt hộp quà lò xo giữ đất, rồi ném quà ép đối thủ bước vào bẫy. Bẫy bật lên thì chạy tới đánh tiếp trên không.',
      gap: { sp: 380, un: 120, su: 380 }, sp: 'Ném hộp quà bay cong, chạm đất thì nảy lên một lần.',
      un: 'Đặt hộp quà lò xo trước mặt trong khoảng 3 giây. Ai chạm vào sẽ bị hất tung.',
      su: 'Hộp quà khổng lồ rơi xuống đầu đối thủ, đánh 5 lần.'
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
      noel('#d63a64')
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Ai cũng có quà!', k: 'gift', go: 'rain', p: ['cheer', 'toss', 24], hop: 0.3,
      cs: ['#e2475f', '#ffd84a', '#3f9c5a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
