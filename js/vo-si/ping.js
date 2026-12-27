// Ping: Game thủ – gài bẫy. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'ping', name: 'Ping', tag: 'Game thủ – gài bẫy', hp: 1020, walk: 4.9, jump: 17.6, pow: 1.08, reach: 1.04,
      sp: {
        name: 'Spam Tin Nhắn', s: 11, a: 1, r: 20, pose: 'point', lv: 3,
        spawn: [{ at: 11, k: 'noti', x: 80, y: 145, vx: 15, w: 62, h: 60, dmg: 74, stun: 20, bl: 14, push: 7 }]
      },
      un: {
        name: 'Đặt Mìn Lag', s: 11, a: 1, r: 15, cd: 160, pose: 'slam', lv: 3, rng: [160, 500],
        spawn: [
          {
            at: 11, k: 'trap', x: 130, y: 30, vx: 0, w: 90, h: 56, dmg: 50, stun: 32, bl: 14, push: 2,
            lift: 1, wait: 16, life: 220
          }
        ]
      },
      su: {
        name: 'RỚT MẠNG TOÀN SERVER', s: 8, a: 40, r: 20, pose: 'cheer', lv: 4,
        spawn: [
          {
            at: 8, k: 'nodien', aim: 1, x: 0, y: 120, vx: 0, w: 230, h: 220, dmg: 70, stun: 30, bl: 16, push: 2,
            n: 5, gap: 6, wait: 8, life: 70, kd: 1, big: 1
          }
        ]
      },
      ti: {
        name: 'Lướt Né Kỹ Năng', s: 9, a: 14, r: 15, cd: 85, pose: 'dash', lv: 3, vx: 18,
        box: [0, 0, 135, 165], dmg: 100, stun: 24, bl: 20, push: 18, kd: 1, rng: [190, 320]
      },
      kh: {
        name: 'Ném Tay Cầm', s: 9, a: 1, r: 24, cd: 65, pose: 'toss', lv: 3, air: 1, rng: [60, 260],
        spawn: [{ at: 10, k: 'banhrang', theo: 1, x: 50, y: 70, vx: 11, vy: -7, w: 72, h: 72, dmg: 82, stun: 22, bl: 14, push: 7 }]
      },
      s2: {
        name: 'BÃO THÔNG BÁO 99+', s: 9, a: 52, r: 20, pose: 'cheer', lv: 4, rng: [0, 650],
        spawn: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({
          at: 10 + i * 6,
          k: 'noti', aim: 1,
          x: [0, 90, -90, 45, -45, 70, -70, 0][i],
          y: 540, vx: 0, vy: -18, w: 90, h: 86, dmg: 50, stun: 30, bl: 14, push: 1,
          kd: i === 7 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('cross', 5, 3, 12, [10, 100, 118, 80], 36, 19, 4, { nx: { K: 'a3' } }),
      a3: st('knee', 8, 4, 21, [10, 70, 125, 120], 60, 22, 13, END),
      b2: st('upper', 7, 4, 20, [5, 80, 118, 150], 40, 21, 3, UP({ K: 'j1' })),
      j1: air('knee', 6, { P: 'j2' }),
      j2: air('cross', 6, { P: 'j3' }),
      j3: air('elbow', 6, { K: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Bấm Nhanh Tay', 'PPK', 'a3'],
      ['Mở Giao Tranh', 'PKPS', 'b2'],
      ['Tất Tay', 'PPX'],
      ['Chuỗi Hạ Gục', 'PKPKPPK', 'je'],
      ['Khoá Mõm Bằng Meme', 'PKPKPPS'],
      ['Pha Lật Kèo', 'PKPKPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Máu ít nhưng chạy nhanh. Đặt mìn lag giữ đất, nhắn tin ép đối thủ bước vào, mìn nổ thì lao tới đánh tiếp.',
      gap: { sp: 380, un: 130, su: 380, ti: 280, kh: 170, s2: 360 }, sp: 'Phóng một tin nhắn bay thẳng.',
      un: 'Đặt mìn lag trước mặt trong khoảng 3 giây. Ai giẫm vào sẽ giật cục và bị hất tung.',
      su: 'Cả vùng quanh đối thủ rớt mạng, giật điện 5 lần.',
      ti: 'Lướt thật nhanh tới trước, đánh ngã.',
      kh: 'Đang nhảy thì ném tay cầm chéo xuống.',
      s2: 'Tám thông báo rơi dồn dập quanh đối thủ, cái cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#35d0c8', skin: '#f1c7a6', hair: '#2b2438', fit: 1, top: '#2e2a44', sl: '#2e2a44', fore: '#2e2a44',
      leg: '#4a4f63', shoe: '#35d0c8', nk: 'hood', nkc: '#35d0c8', pr: '#35d0c8',
      chupTai: '#35d0c8', kinh: ['vuong', '#2b2438'],
      toc: 're',
      mat: { iris: '#2a9d96', to: 1.05, may: 0.9, xech: 0.08 },
      chieu: { col: '#35d0c8', mau: ['#35d0c8', '#b36bff', '#ffffff'], dan: { trap: 'machdien', banhrang: 'banhrang' } }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Đồ ngủ cày đêm', '#8fb7e8', '#5d7fb3', { nk: 'crew', nkc: '#ffffff', shoe: '#f4a6c0' }),
      // Noel: Đêm Sự Kiện. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#b0243a', {
        nk: 'hood', nkc: '#f4f6fb', pt: null, ps: 0, pl: 0, btn: 0, shoe: '#1f7a4a',
        chieu: {
          col: '#ffd84a', mau: ['#ffd84a', '#d3222e', '#1f9a5a'], dan: { noti: 'thiep', trap: 'hopbatngo', banhrang: 'bongtuyet' },
          ten: {
            sp: 'Gửi Thiệp Hàng Loạt', un: 'Hộp Quà Lag', su: 'SỰ KIỆN QUÁ TẢI',
            ti: 'Lướt Tuyết', kh: 'Ném Bông Tuyết', s2: 'MƯA THIỆP 99+'
          },
          anMung: { say: 'Nhận quà sự kiện đi nè!', k: 'thiep', go: 'fount', cs: ['#ffd84a', '#d3222e', '#1f9a5a'] }
        }
      }),
      wearing('Tuyển thủ chung kết', '#14121c', '#14121c', {
        sl: '#ffc81e', fore: '#14121c', nk: 'collar', nkc: '#ffc81e', shoe: '#ffc81e', chu: ['PING', '01', '#ffc81e'],
        chupTai: '#ffc81e'
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'GG, dễ ẹc!', k: 'noti', go: 'rain', p: ['cheer', 'vsign', 22], hop: 0.35,
      cs: ['#35d0c8', '#b36bff', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
