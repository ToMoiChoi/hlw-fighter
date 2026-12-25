// Dền: Ngái ngủ – phá thế thủ. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'den', name: 'Dền', tag: 'Ngái ngủ – phá thế thủ', hp: 1040, walk: 4.5, jump: 17.2, pow: 1,
      reach: 1.03,
      sp: {
        name: 'Gối Bay Vòng', s: 12, a: 1, r: 20, pose: 'toss', lv: 3, rng: 470,
        spawn: [
          {
            at: 12, k: 'pillow', x: 80, y: 130, vx: 15, ret: 0.3, w: 78, h: 60, dmg: 76, stun: 21, bl: 14,
            push: 8
          }
        ]
      },
      un: {
        name: 'Trùm Chăn', s: 17, a: 4, r: 27, cd: 140, pose: 'throw', lv: 3, vx: 9, thr: 1, wrap: 1,
        box: [0, 40, 125, 170], dmg: 108, stun: 20, bl: 0, push: 9, kd: 1, rng: [60, 150]
      },
      su: {
        name: 'ĐẠI CHIẾN GỐI', s: 9, a: 60, r: 20, pose: 'toss', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 8,
          k: 'pil', x: 60,
          y: [130, 170, 90, 150, 110, 185, 125][i],
          vx: 14, w: 84, h: 66, dmg: 54, stun: 27, bl: 15, push: 3,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('elbow', 6, 3, 13, [10, 95, 120, 85], 37, 19, 4, { nx: { P: 'a3' } }),
      a3: st('swing', 9, 4, 22, [0, 60, 155, 130], 62, 23, 14, END),
      b2: st('high', 7, 4, 20, [10, 75, 125, 135], 42, 21, 3, UP({ K: 'j1' })),
      j1: air('high', 6, { P: 'j2' }),
      j2: air('elbow', 6, { K: 'j3' }),
      j3: air('knee', 6, { P: 'je' }),
      je: fin('swing')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Đập Báo Thức', 'PPP', 'a3'],
      ['Tung Chăn', 'PKKS', 'b2'],
      ['Ngủ Nướng', 'PPX'],
      ['Bảy Giấc Mơ', 'PKKKPKP', 'je'],
      ['Mơ Thấy Gối', 'PKKKPKS'],
      ['Mất Ngủ', 'PKKKPKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Ném gối giữ khoảng cách. Đối thủ cứ đứng đỡ thì bước tới trùm chăn, vì chăn không đỡ được.',
      gap: { sp: 330, un: 130, su: 380 },
      sp: 'Ném gối bay ra rồi vòng về tay, nhảy qua vẫn có thể dính từ phía sau.',
      un: 'Bước tới trùm chăn quật ngã. Không đỡ được, nhưng ra chậm và nhảy lên là né được.',
      su: 'Ném liền 7 chiếc gối ở nhiều độ cao, chiếc cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#8fa8d8', skin: '#f5ccb2', hair: '#a04e34', fit: 1, top: '#c99aa8', sl: '#c99aa8',
      fore: '#c99aa8', leg: '#c99aa8', shoe: '#55525e', nk: 'collar', nkc: '#8094b8', btn: 1,
      pt: ['plaid', '#d3a3b0', '#7f93b8', '#f1e4e6'], ps: 1, pl: 1, pillow: 1, mask: '#5b6fa8', ngan: 1,
      toc: 'song',
      mat: { iris: '#4f7cc4', to: 1.08, mi: 1, may: 0.75, xech: 0.08, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Đồ ngủ sao đêm', '#33407a', '#33407a', {
        nk: 'collar', nkc: '#f0c65a', btn: 1, pt: null, ps: 0, pl: 0, pr: '#ffd84a'
      }),
      noel('#2f8a4c', { pt: null, ps: 0, pl: 0, btn: 0 })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Xong rồi, ngủ tiếp đây… Zzz', k: 'pillow', go: 'rain', p: ['cheer', 'lose', 55], hop: 0, slow: 1,
      cs: ['#9db4e6', '#f6f3ff', '#d3a3b0']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
