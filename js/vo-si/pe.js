// Pe: Kiểm soát khoảng cách. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'pe', name: 'Pe', tag: 'Kiểm soát khoảng cách', hp: 970, walk: 4.4, jump: 17, pow: 0.94,
      reach: 1.03,
      sp: {
        name: 'Quất nơ lụa', s: 11, a: 8, r: 17, pose: 'whip', lv: 3, box: [0, 90, 330, 70], dmg: 92,
        stun: 22, bl: 14, push: 9, fx: 'ribbon'
      },
      un: {
        name: 'Nơ Trói', s: 15, a: 6, r: 22, cd: 150, pose: 'whip', lv: 3, box: [0, 90, 420, 60], dmg: 40,
        stun: 34, bl: 13, push: 5, pull: 1, fx: 'ribbon', len: 4.2, rng: [170, 430]
      },
      su: {
        name: 'LỐC XOÁY RUY BĂNG', s: 12, a: 6, r: 26, pose: 'cheer', lv: 4,
        spawn: [
          {
            at: 12, k: 'tornado', x: 110, y: 130, vx: 7, w: 140, h: 260, dmg: 60, stun: 28, bl: 14, push: 5,
            n: 6, gap: 8, life: 130, kd: 1, big: 1
          }
        ]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('whip', 7, 4, 13, [0, 90, 190, 80], 26, 20, 2, { fx: 'ribbon', len: 1.9, nx: { P: 'a3' } }),
      a3: st('upper', 8, 4, 20, [0, 70, 150, 160], 34, 22, 3, UP({ K: 'j1' })),
      b2: st('axe', 9, 4, 21, [0, 0, 140, 210], 48, 22, 11, END),
      j1: air('knee', 7, { P: 'j2' }),
      j2: air('whip', 7, { K: 'j3' }),
      j3: air('high', 7, { K: 'je' }),
      je: fin('axe')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Múa Lụa', 'PPPS', 'a3'],
      ['Gót Giày Vàng', 'PKK', 'b2'],
      ['Vũ Điệu Lốc', 'PKX'],
      ['Bảy Nhịp Ruy Băng', 'PPPKPKK', 'je'],
      ['Lụa Bay', 'PPPKPKS'],
      ['Vòng Xoáy Dạ Hội', 'PPPKPKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Giữ đối thủ ở tầm ruy băng. Muốn áp sát thì kéo họ lại rồi đánh Đấm → Đá → Chiêu.',
      gap: { sp: 260, un: 380, su: 350 }, sp: 'Quất dải lụa thật xa về phía trước.',
      un: 'Phóng ruy băng trói và kéo đối thủ lại sát mình để đánh tiếp.',
      su: 'Thả lốc xoáy ruy băng chạy tới, đánh 6 lần.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ffd05c', skin: '#f3c6a6', hair: '#f0b95e', top: '#1f2440', sl: '#f7f1ea', fore: '#f7f1ea',
      leg: '#20202e', shoe: '#8c1f2b', skirt: '#b8242f',
      toc: 'xoan', ao: 'no', coTay: '#fff',
      mat: { iris: '#3f7fdc', to: 1.04, mi: 0.6, may: 0.9, xech: 0.14, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [wearing('Áo len xanh lá', '#24503c', '#4a4a56', { nk: 'crew', nkc: '#1a3c2d' }), noel('#c9971f')],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Cảm ơn khán giả!', k: 'bow', go: 'rain', p: ['cheer', 'vsign', 36], hop: 0, spin: 0.13, up: 1,
      cs: ['#b8242f', '#ffd05c', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
