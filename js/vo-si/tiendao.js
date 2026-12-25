// Tiến Đào: Tầm xa – đánh bật đạn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, deer } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'tiendao', name: 'Tiến Đào', tag: 'Tầm xa – đánh bật đạn', hp: 930, walk: 4, jump: 16.5, pow: 0.96,
      reach: 1.05,
      sp: {
        name: 'Vung gậy', s: 15, a: 6, r: 23, pose: 'swing', lv: 3, vx: 3, box: [0, 50, 195, 160], dmg: 98,
        stun: 23, bl: 15, push: 13, kd: 1, reflect: 1
      },
      un: {
        name: 'Bóng Lửa', s: 15, a: 4, r: 22, cd: 110, pose: 'swing', lv: 3, rng: [240, 900],
        spawn: [
          {
            at: 16, k: 'lua', x: 90, y: 140, vx: 13, vy: 2, g: 0.7, bn: 2, w: 60, h: 60, dmg: 80, stun: 22,
            bl: 15, push: 8, lift: 1
          }
        ]
      },
      su: {
        name: 'HOME RUN', s: 14, a: 9, r: 28, pose: 'swing', lv: 4, vx: 15, box: [0, 20, 230, 230], dmg: 290,
        stun: 30, bl: 20, push: 22, kd: 1, reflect: 1,
        spawn: [
          {
            at: 18, k: 'saochoi', x: 120, y: 120, vx: 22, w: 110, h: 110, dmg: 160, stun: 28, bl: 20,
            push: 20, kd: 1, big: 1
          }
        ]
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
      ['Bóng Lửa Lên Trời', 'PKPD', 'b2'],
      ['Ăn Điểm Trực Tiếp', 'PPX'],
      ['Tâng Bóng Bảy Nhịp', 'PKPPPPK', 'je'],
      ['Bóng Không Chạm Đất', 'PKPPPPS'],
      ['Ghi Điểm Quyết Định', 'PKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Gậy dài nên đánh trúng từ xa. Gặp người hay bắn đạn thì vung gậy đánh bật lại.',
      gap: { sp: 150, un: 380, su: 250 }, sp: 'Vung gậy tầm rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
      un: 'Đánh quả bóng bốc cháy nảy đất hai lần. Trúng thì hất tung đối thủ, đứng gần có thể đánh tiếp.',
      su: 'Lao tới vung một cú cực mạnh, rồi đánh quả bóng thành sao chổi bay hết sân. Đứng xa vẫn trúng.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#e2a33c', skin: '#efc09a', hair: '#141218', top: '#6d5a3c', sl: '#6d5a3c', fore: '#efc09a',
      leg: '#2d2a30', shoe: '#8a4b2a', bat: 1, kinh: ['tron', '#141018'], bang: '#f4f6fb', ngon: '#d9822b',
      toc: 'gai', ao: 'khoac', tayNgan: 1,
      mat: { iris: '#d98a18', to: 0.97, may: 1.3, xech: 0.28 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Hoodie xanh', '#27365e', '#7d9cc4', { nk: 'hood', nkc: '#1e2b4d' }),
      deer('#8a5a34'),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Long Thần', '#1f1c28', '#2a2030', {
        sl: '#8e1420', fore: '#ffc02e', nk: 'turtle', nkc: '#ffc02e', shoe: '#ffc02e', pr: '#ffc02e',
        choang: '#b8161f', bat: '#f0a81c', sungrong: '#ffc02e', bang: '#d3202e', ngon: '#ff4a1e',
        kinh: ['tron', '#ffc02e'],
        chieu: {
          col: '#ff6a24', mau: ['#ffe04a', '#ff6a24', '#e01f1f'], dan: { lua: 'ngocrong', saochoi: 'rong' },
          ten: { sp: 'Đuôi Rồng Quét', un: 'Ngọc Rồng Lửa', su: 'RỒNG LỬA XUẤT KÍCH' },
          moTa: {
            sp: 'Vung gậy vàng thành vệt lửa rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
            un: 'Đánh viên ngọc rồng bốc cháy nảy đất hai lần. Trúng thì hất tung đối thủ.',
            su: 'Lao tới vung gậy cực mạnh, rồi gọi rồng lửa bay hết sân. Đứng xa vẫn trúng.'
          },
          anMung: {
            say: 'Rồng thiêng đã thức giấc!', k: 'ngocrong', go: 'orbit', p: ['swingw', 'swing', 20],
            cs: ['#ffe04a', '#ff6a24', '#e01f1f']
          }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Bóng ra khỏi sân rồi!', k: 'ball', go: 'fount', p: ['swingw', 'swing', 20], hop: 0,
      cs: ['#ffd84a', '#ff7b2e', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
