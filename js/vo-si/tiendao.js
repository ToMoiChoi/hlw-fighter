// Tiến Đào: Tầm xa – đánh bật đạn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, deer } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'tiendao', name: 'Tiến Đào', tag: 'Tầm xa – đánh bật đạn', hp: 1000, walk: 4, jump: 16.5, pow: 1,
      reach: 1.05,
      sp: {
        name: 'Vung gậy', s: 15, a: 6, r: 23, pose: 'swing', lv: 3, vx: 3, box: [0, 50, 195, 160], dmg: 90,
        stun: 23, bl: 15, push: 13, kd: 1, reflect: 1
      },
      un: {
        name: 'Bóng Xoáy', s: 15, a: 4, r: 22, cd: 90, pose: 'swing', lv: 3, rng: [240, 900],
        spawn: [
          {
            at: 16, k: 'ball', x: 90, y: 140, vx: 11, vy: 2, g: 0.7, bn: 2, w: 46, h: 46, dmg: 68, stun: 21,
            bl: 14, push: 8
          }
        ]
      },
      su: {
        name: 'HOME RUN', s: 14, a: 9, r: 28, pose: 'swing', lv: 4, vx: 15, box: [0, 20, 230, 230], dmg: 290,
        stun: 30, bl: 20, push: 22, kd: 1, reflect: 1
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('hook', 7, 3, 13, [10, 95, 140, 85], 36, 20, 4, { nx: { P: 'a3' } }),
      a3: st('swing', 9, 5, 22, [0, 60, 175, 130], 62, 24, 17, END),
      b2: st('upper', 8, 4, 21, [5, 60, 140, 170], 42, 22, 3, UP({ P: 'j1' })),
      j1: air('hook', 7, { P: 'j2' }),
      j2: air('upper', 7, { P: 'j3' }),
      j3: air('hook', 7, { K: 'je' }),
      je: fin('swing')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Ba Lần Vung', 'PPP', 'a3'],
      ['Bóng Bổng', 'PKPS', 'b2'],
      ['Ăn Điểm Trực Tiếp', 'PPX'],
      ['Tâng Bóng Bảy Nhịp', 'PKPPPPK', 'je'],
      ['Bóng Không Chạm Đất', 'PKPPPPS'],
      ['Ghi Điểm Quyết Định', 'PKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Gậy dài nên đánh trúng từ xa. Gặp người hay bắn đạn thì vung gậy đánh bật lại.',
      gap: { sp: 150, un: 380, su: 250 }, sp: 'Vung gậy tầm rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
      un: 'Đánh quả bóng nảy đất hai lần, phủ gần hết sân.',
      su: 'Lao tới tung một cú vung cực mạnh, cũng đánh bật được đạn.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#e2a33c', skin: '#efc09a', hair: '#141218', top: '#6d5a3c', sl: '#6d5a3c', fore: '#efc09a',
      leg: '#2d2a30', shoe: '#8a4b2a', bat: 1, kinh: ['tron', '#141018'], bang: '#f4f6fb', ngon: '#d9822b'
    },

    // Trang phục chọn thêm
    trangPhuc: [wearing('Hoodie xanh', '#27365e', '#7d9cc4', { nk: 'hood', nkc: '#1e2b4d' }), deer('#8a5a34')],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Bóng ra khỏi sân rồi!', k: 'ball', go: 'fount', p: ['swingw', 'swing', 20], hop: 0,
      cs: ['#ffd84a', '#ff7b2e', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
