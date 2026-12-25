// Mon: Cân bằng – dễ chơi. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'moon', name: 'Mon', tag: 'Cân bằng – dễ chơi', hp: 1000, walk: 4.4, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Sóng chữ V', s: 13, a: 1, r: 23, pose: 'vsign', lv: 3,
        spawn: [{ at: 12, k: 'vee', x: 80, y: 150, vx: 10, w: 62, h: 70, dmg: 70, stun: 21, bl: 15, push: 9 }]
      },
      un: { name: 'Khiên Nguyệt', s: 4, a: 20, r: 26, cd: 150, pose: 'guard', lv: 3, ctr: 1, rng: [0, 0] },
      su: {
        name: 'DOUBLE PEACE', s: 10, a: 34, r: 24, pose: 'vsign', lv: 4,
        spawn: [0, 1].map(i => ({
          at: 12 + i * 18,
          k: 'bigvee', x: 90, y: 130, vx: 12, w: 130, h: 180, dmg: 58, stun: 28, bl: 16, push: 5, n: 3,
          gap: 6, kd: i, big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('cross', 6, 3, 12, [15, 100, 118, 80], 36, 19, 5, { nx: { K: 'a3' } }),
      a3: st('high', 8, 4, 20, [10, 80, 135, 110], 60, 22, 11, END),
      b2: st('upper', 7, 4, 20, [5, 80, 115, 150], 40, 21, 3, UP({ K: 'j1' })),
      j1: air('high', 7, { P: 'j2' }),
      j2: air('cross', 6, { K: 'j3' }),
      j3: air('knee', 6, { K: 'je' }),
      je: fin('high')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Trăng Lưỡi Liềm', 'PPK', 'a3'],
      ['Trăng Lên', 'PKPS', 'b2'],
      ['Hai Lần Hoà Bình', 'PKX'],
      ['Bảy Tuần Trăng', 'PKPKPKK', 'je'],
      ['Trăng Tròn', 'PKPKPKS'],
      ['Nguyệt Thực', 'PKPKPKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Không quá mạnh hay yếu ở điểm nào, hợp người mới. Đoán đúng lúc đối thủ đánh để phản đòn.',
      gap: { sp: 380, un: 120, su: 380 }, sp: 'Bắn sóng hình chữ V về phía trước.',
      un: 'Thủ thế: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
      su: 'Bắn hai chữ V khổng lồ, mỗi chữ trúng tối đa 3 lần.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ff4a4f', skin: '#ecba92', hair: '#5a3422', top: '#d3222e', sl: '#d3222e', fore: '#ecba92',
      leg: '#2b3350', shoe: '#f4f6fb', kinh: ['vuong', '#c42a36'],
      toc: 'bong', ao: 'trang', tayNgan: 1, tayV: 1,
      mat: { iris: '#b8482c', to: 1, may: 1.2, xech: 0.16 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Quần kẻ ở nhà', '#1f2a44', '#8f2432', {
        nk: 'crew', nkc: '#162036', pl: ['plaid', '#8f2432', '#1b2748', '#f0e6e0']
      }),
      noel('#d3222e'),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Băng Thần', '#dcefff', '#2a4674', {
        sl: '#ffffff', nk: 'turtle', nkc: '#8fc7f0', shoe: '#c4dcf2', hair: '#dfe9f7',
        kinh: ['vuong', '#5a9fd6'], pr: '#4fb0ee', mien: '#8fe0ff', choang: '#2f62ab', truong: '#8fe0ff',
        chieu: {
          col: '#8fdcff', manh: 'bangvo', mau: ['#ffffff', '#8fdcff', '#4fa8f0'],
          dan: { vee: 'saobang', bigvee: 'vuongmien' },
          ten: { sp: 'Sao Băng Giá', un: 'Khiên Hoa Tuyết', su: 'VƯƠNG MIỆN ĐÊM ĐÔNG' },
          moTa: {
            sp: 'Phóng một ngôi sao băng xoay tròn về phía trước.',
            un: 'Dựng khiên hoa tuyết: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
            su: 'Gọi hai vương miện băng khổng lồ, mỗi cái trúng tối đa 3 lần.'
          },
          anMung: {
            say: 'Mùa đông đã đến!', k: 'saobang', go: 'orbit', cs: ['#8fdcff', '#ffffff', '#4fa8f0']
          }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Hoà bình nhé!', k: 'vee', go: 'fount', p: ['vsign', 'cheer', 30], hop: 0.15, up: 1,
      cs: ['#ff4a4f', '#ffe2c8', '#ffd84a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
