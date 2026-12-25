// Nhật Minh: Tốc độ – nhảy cao. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'nhatminh', name: 'Nhật Minh', tag: 'Tốc độ – nhảy cao', hp: 1080, walk: 5.3, jump: 18.5, pow: 1.08,
      reach: 1.03,
      sp: {
        name: 'Thỏ đá liên hoàn', s: 8, a: 24, r: 11, pose: 'flurry', lv: 3, vx: 8, box: [10, 60, 130, 110],
        n: 4, gap: 6, dmg: 34, stun: 20, bl: 14, push: 5, kd: 1
      },
      un: {
        name: 'Thỏ Đạp Trăng', s: 6, a: 14, r: 24, cd: 80, pose: 'moonkick', lv: 3,
        leap: { at: 6, vy: 14, vx: 4 }, box: [-10, 70, 125, 170], dmg: 88, stun: 22, bl: 13, push: 7, kd: 1,
        rng: [0, 120]
      },
      su: {
        name: 'MƯA CÀ RỐT', s: 10, a: 50, r: 16, pose: 'cheer', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 7,
          k: 'carrot', aim: 1,
          x: [0, -70, 70, 0, -40, 40, 0][i],
          y: 560, vx: 0, vy: -17, w: 70, h: 90, dmg: 66, stun: 30, bl: 14, push: 1,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('cross', 5, 3, 12, [15, 100, 115, 80], 37, 18, 4, { nx: { K: 'a3' } }),
      a3: st('high', 7, 4, 20, [10, 70, 125, 140], 45, 21, 3, UP({ K: 'j1' })),
      b2: st('knee', 5, 3, 13, [10, 70, 110, 90], 40, 19, 4, { lv: 2, nx: { K: 'b3' } }),
      b3: st('axe', 8, 4, 21, [0, 0, 135, 210], 64, 22, 9, END),
      j1: air('knee', 6, { K: 'j2' }),
      j2: air('high', 6, { K: 'j3' }),
      j3: Object.assign(air('knee', 6, { K: 'je' }), { stun: 44 }),
      je: fin('axe')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Thỏ Giã Bánh', 'PKKK', 'b3'],
      ['Thỏ Lên Cung Trăng', 'PPKD', 'a3'],
      ['Bão Chân Thỏ', 'PKKS'],
      ['Thỏ Bay Bảy Bước', 'PPKKKKK', 'je'],
      ['Thỏ Nhảy Dây', 'PPKKKKS'],
      ['Mùa Cà Rốt', 'PPKKKKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Nhanh nhất và nhảy cao nhất. Áp sát ra đòn rồi rút, thấy ai nhảy vào thì đá móc lên.',
      gap: { sp: 150, un: 90, su: 350 }, sp: 'Lao tới đá liền 4 cú, cú cuối đánh ngã.',
      un: 'Đá móc bay lên rất nhanh, chuyên chặn người đang nhảy. Đá hụt thì dễ bị đánh trả.',
      su: 'Gọi 7 củ cà rốt rơi xuống đúng chỗ đối thủ.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ff8fb4', skin: '#f6cdb0', hair: '#43271f', top: '#a9c8ec', sl: '#a9c8ec', fore: '#f6cdb0',
      leg: '#23222f', shoe: '#5a3528', skirt: '#23222f',
      toc: 're', ao: 'caVat', taiTho: 1, tayNgan: 1,
      mat: { iris: '#b04a7c', to: 1.1, mi: 1, may: 0.75, xech: 0.1, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Cổ lọ quần kẻ', '#221f26', '#6b2737', {
        nk: 'turtle', nkc: '#f3eee6', pl: ['plaid', '#6b2737', '#2a1a26', '#d9b8a0']
      }),
      noel('#ee86ac')
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Thỏ về đích trước nhé!', k: 'carrot', go: 'rain', p: ['cheer', 'jump', 13], hop: 0.7, up: 1,
      cs: ['#ff8fb4', '#ff8a24', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
