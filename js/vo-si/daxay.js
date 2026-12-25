// Đá Xay: Đô vật – chậm mà trâu. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'daxay', name: 'Đá Xay', tag: 'Đô vật – chậm mà trâu', hp: 1060, walk: 3.5, jump: 16.5, pow: 1.05,
      reach: 1.02,
      sp: {
        name: 'Bong bóng chat', s: 14, a: 1, r: 20, pose: 'cast', lv: 3,
        spawn: [{ at: 14, k: 'chat', x: 80, y: 130, vx: 7, w: 74, h: 60, dmg: 72, stun: 22, bl: 16, push: 9 }]
      },
      un: {
        name: 'Cối Đá Nghiền', s: 22, a: 5, r: 15, cd: 110, pose: 'slam', lv: 3,
        leap: { at: 4, vy: 8.5, vx: 5 }, box: [-40, 0, 170, 150], dmg: 56, stun: 22, bl: 17, push: 4,
        rng: [120, 420],
        spawn: [
          {
            at: 23, k: 'quake', x: 110, y: 27, vx: 10, w: 90, h: 50, dmg: 66, stun: 24, bl: 18, push: 7,
            low: 1, kd: 1, life: 48
          }
        ]
      },
      su: {
        name: 'BÃO THÔNG BÁO', s: 8, a: 60, r: 22, pose: 'cast', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5].map(i => ({
          at: 10 + i * 9,
          k: 'noti', x: 70,
          y: [150, 95, 180, 70, 160, 110][i],
          vx: 13, w: 56, h: 50, dmg: 55, stun: 26, bl: 16, push: 4,
          kd: i === 5 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2', P: 'u1' },
      a2: st('elbow', 7, 3, 13, [10, 100, 115, 80], 44, 20, 5, { nx: { K: 'a3' } }),
      a3: st('slam', 10, 4, 22, [0, 0, 140, 200], 72, 24, 9, END),
      b2: st('head', 9, 4, 22, [10, 80, 125, 100], 66, 24, 14, END),
      u1: st('upper', 8, 4, 21, [5, 60, 125, 170], 40, 22, 3, UP({ P: 'j1' })),
      j1: air('elbow', 7, { P: 'j2' }),
      j2: air('head', 7, { P: 'j3' }),
      j3: air('elbow', 7, { K: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Chày Giã Cối', 'PPK', 'a3'],
      ['Húc Đổ Tường', 'PKK', 'b2'],
      ['Xay Nhuyễn', 'PPX'],
      ['Cối Xay Gió', 'PKPPPPK', 'je'],
      ['Xay Trên Không', 'PKPPPS'],
      ['Nghiền Thành Bột', 'PKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đi chậm nhưng đòn nặng. Thả bong bóng chat để ép đối thủ, rồi nhảy dập khi họ đứng đỡ.',
      gap: { sp: 380, un: 230, su: 380 }, sp: 'Thả một bong bóng chat bay chậm về phía trước.',
      un: 'Nhảy lên dập xuống, tạo sóng đất chạy tới. Sóng đất phải ngồi mới đỡ được.',
      su: 'Bắn liên tiếp 6 thông báo ở nhiều độ cao, phát cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#2f8fe8', skin: '#f0c09a', hair: '#2a1a1c', top: '#2f8fe8', sl: '#f4f6fb', fore: '#f0c09a',
      leg: '#34405e', shoe: '#f4f6fb', kinh: ['vuong', '#141018'],
      toc: 'ngang', ao: 'zola', vaiRong: 1, tayNgan: 1,
      mat: { iris: '#7a4a28', to: 0.92, may: 1.2, xech: 0.2, meu: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [wearing('Hoodie đua xe', '#b9bcc4', '#25232b', { nk: 'hood', nkc: '#a4a7b0' }), noel('#2467c4')],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Đã xem, không trả lời!', k: 'chat', go: 'orbit', p: ['cheer', 'slam', 26], hop: 0.12,
      cs: ['#2f8fe8', '#ffffff', '#8fd0ff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
