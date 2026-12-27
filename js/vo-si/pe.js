// Pe: Kiểm soát khoảng cách. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'pe', name: 'Pe', tag: 'Kiểm soát khoảng cách', hp: 1005, walk: 4.4, jump: 17, pow: 0.94,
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
      },
      ti: {
        name: 'Xoay Váy Dạ Hội', s: 11, a: 21, r: 18, cd: 60, pose: 'spin', lv: 3, vx: 9, box: [-60, 40, 170, 160], n: 3,
        gap: 7, dmg: 37, stun: 21, bl: 14, push: 5, kd: 1, fx: 'wind', rng: [80, 260]
      },
      kh: {
        name: 'Lụa Trời Buông', s: 9, a: 9, r: 20, cd: 60, pose: 'whip', lv: 3, air: 1, box: [0, -30, 290, 190],
        dmg: 84, stun: 22, bl: 13, push: 8, kd: 1, fx: 'ribbon', rng: [100, 290]
      },
      s2: {
        name: 'DẠ TIỆC NƠ HỒNG', s: 10, a: 58, r: 22, pose: 'vsign', lv: 4, rng: [0, 600],
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 11 + i * 8,
          k: 'bow', x: 70,
          y: [140, 80, 185, 110, 165, 95, 135][i],
          vx: 13, w: 84, h: 60, dmg: 58, stun: 27, bl: 15, push: 3,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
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
      gap: { sp: 260, un: 380, su: 350, ti: 180, kh: 200, s2: 380 }, sp: 'Quất dải lụa thật xa về phía trước.',
      un: 'Phóng ruy băng trói và kéo đối thủ lại sát mình để đánh tiếp.',
      su: 'Thả lốc xoáy ruy băng chạy tới, đánh 6 lần.',
      ti: 'Xoay tròn lướt tới, tà váy đánh 3 lần, lần cuối đánh ngã.',
      kh: 'Đang nhảy thì quất dải lụa thật dài ra trước mặt.',
      s2: 'Tung 7 chiếc nơ khổng lồ bay ra ở nhiều độ cao, chiếc cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ffd05c', skin: '#f3c6a6', hair: '#f0b95e', top: '#1f2440', sl: '#f7f1ea', fore: '#f7f1ea',
      leg: '#20202e', shoe: '#8c1f2b', skirt: '#b8242f',
      toc: 'xoan', ao: 'no', coTay: '#fff',
      mat: { iris: '#3f7fdc', to: 1.04, mi: 0.6, may: 0.9, xech: 0.14, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo len xanh lá', '#24503c', '#4a4a56', { nk: 'crew', nkc: '#1a3c2d' }),
      // Noel: Công Chúa Băng Đăng. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#f2d675', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, tiara: '#8fe8ff', vayN: ['#fff2c8', 0.7, '#8fe8ff'],
        chieu: {
          col: '#ffe27a', mau: ['#ffe27a', '#8fe8ff', '#fff2c8'], dan: { bow: 'vonghoa' },
          ten: {
            sp: 'Quất Dây Kim Tuyến', un: 'Trói Dây Đèn', su: 'LỐC XOÁY KIM TUYẾN',
            ti: 'Vũ Điệu Đêm Đông', kh: 'Lụa Tuyết Buông', s2: 'DẠ TIỆC BÔNG TUYẾT'
          },
          anMung: { say: 'Vở diễn Giáng sinh hạ màn!', k: 'vonghoa', go: 'rain', cs: ['#ffe27a', '#8fe8ff', '#fff2c8'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Kalifa', '#1d1b24', '#3a3446', {
        skin: '#f7d6bc', sl: '#1d1b24', fore: '#1d1b24', shoe: '#0f0d14', hair: '#f5d878', kinh: ['vuong', '#2a2430'],
        toc: 're', nk: 'turtle', nkc: '#f4f4f8', vayN: ['#1d1b24', 0.4], btn: 1,
        mat: { iris: '#3f8fdc', to: 0.96, mi: 1, may: 0.7, xech: 0.2 },
        chieu: {
          col: '#ff9ac8', mau: ['#ffd9ee', '#ffffff', '#bfe9ff'], day: ['#5a3a28', '#7a4a30'], dan: { bow: 'bot', tornado: 'locbot' },
          ten: {
            sp: 'Roi Gai Quất', un: 'Roi Gai Trói', su: 'LỐC BỌT XÀ PHÒNG',
            ti: 'Rankyaku Xoay', kh: 'Roi Gai Từ Trời', s2: 'SOAP HOUR: BÃO BỌT'
          },
          moTa: {
            sp: 'Quất roi gai thật xa về phía trước.',
            un: 'Roi gai quấn lấy đối thủ rồi giật lại sát mình để đánh tiếp.',
            su: 'Thả lốc bọt xà phòng chạy tới, đánh 6 lần.',
            ti: 'Xoay người tung cước, lướt tới đánh 3 lần, lần cuối đánh ngã.',
            kh: 'Đang nhảy thì quất roi thật dài ra trước mặt.',
            s2: 'Bảy chùm bọt xà phòng bay ra ở nhiều độ cao, chùm cuối đánh ngã.'
          },
          anMung: { say: 'Thế này là quấy rối đấy nhé!', k: 'bot', go: 'orbit', cs: ['#ffd9ee', '#ffffff', '#bfe9ff'] }
        }
      }),
      wearing('Tết: Múa Lụa Hoa Đào', '#ff8fb4', '#fff0e0', {
        nk: 'turtle', nkc: '#c8161d', btn: 1, shoe: '#c8161d', vongLa: 1, vayN: ['#ff8fb4', 0.7, '#ffd23c'],
        chieu: {
          col: '#ff8fb4', mau: ['#ff8fb4', '#ffd23c', '#ffffff'], dan: { bow: 'vonghoa', tornado: 'tornado' },
          ten: {
            sp: 'Quất Lụa Đào', un: 'Lụa Đỏ Cầu Duyên', su: 'LỐC HOA NGÀY XUÂN',
            ti: 'Điệu Múa Khai Xuân', kh: 'Lụa Đào Buông', s2: 'DẠ HỘI GIAO THỪA'
          },
          anMung: { say: 'Chúc khán giả năm mới rực rỡ!', k: 'vonghoa', go: 'rain', cs: ['#ff8fb4', '#ffd23c', '#ffffff'] }
        }
      }),
      wearing('Đi Biển: Nàng Tiên Sóng', '#35c8c0', '#1f6f9f', {
        sl: '#f3c6a6', fore: '#f3c6a6', cang: '#f3c6a6', shoe: '#ffe27a', nk: 'crew', nkc: '#ffffff', vayN: ['#1f6f9f', 0.55, '#bfe9ff'], tiara: '#8fe8ff',
        chieu: {
          col: '#5ad8e8', mau: ['#bfe9ff', '#ffffff', '#35c8c0'], dan: { bow: 'bot', tornado: 'locbot' },
          ten: {
            sp: 'Quất Dải Rong Biển', un: 'Trói Sóng Cuốn', su: 'LỐC BỌT ĐẠI DƯƠNG',
            ti: 'Vũ Điệu Sóng Vỗ', kh: 'Lụa Biển Buông', s2: 'DẠ TIỆC BỌT BIỂN'
          },
          anMung: { say: 'Màn diễn mát rượi, hạ màn!', k: 'bot', go: 'orbit', cs: ['#bfe9ff', '#ffffff', '#35c8c0'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Cảm ơn khán giả!', k: 'bow', go: 'rain', p: ['cheer', 'vsign', 36], hop: 0, spin: 0.13, up: 1,
      cs: ['#b8242f', '#ffd05c', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
