// Ping: Game thủ – gây lag. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'ping', name: 'Ping', tag: 'Game thủ – gây lag', hp: 1010, walk: 4.9, jump: 17.6, pow: 1.08, reach: 1.04,
      sp: {
        name: 'Gói Tin Trễ', s: 11, a: 1, r: 20, pose: 'point', lv: 3, dien: 'ping-sp',
        spawn: [{ at: 11, k: 'pinggoi', x: 80, y: 145, vx: 14, w: 66, h: 66, dmg: 62, stun: 20, bl: 14, push: 7, lag: 90 }]
      },
      // sóng quét dài sát người, không phải đạn: nhảy qua hoặc đỡ được, ra chậm nên hụt là bị đánh trả
      un: {
        name: 'Rút Dây Mạng', s: 20, a: 6, r: 22, cd: 170, pose: 'cast', lv: 3, dien: 'ping-un',
        box: [0, 0, 500, 120], dmg: 36, stun: 22, bl: 14, push: 3, lag: 110, rng: [170, 500]
      },
      su: {
        name: 'RỚT MẠNG TOÀN SERVER', s: 10, a: 40, r: 26, pose: 'point', lv: 4, dien: 'ping-su',
        // cả sân mất mạng: ở đâu cũng dính, chỉ còn cách đỡ
        box: [-1300, 0, 2600, 600], n: 5, gap: 8, dmg: 34, stun: 28, bl: 16, push: 1, kd: 1, lag: 140
      },
      ti: {
        name: 'Lướt Pixel', s: 8, a: 18, r: 15, cd: 85, pose: 'point', lv: 3, vx: 13, dien: 'ping-ti',
        fx: 'pixel', van: [8, 14], box: [-10, 0, 140, 165], dmg: 84, stun: 24, bl: 18, push: 16, kd: 1, rng: [150, 300]
      },
      kh: {
        name: 'Click Chuột Phải', s: 9, a: 1, r: 24, cd: 65, pose: 'point', lv: 3, air: 1, rng: [60, 420], dien: 'ping-kh',
        spawn: [{ at: 9, k: 'pingchuot', aim: 1, x: 0, y: 430, vx: 0, vy: -17, w: 84, h: 110, dmg: 78, stun: 22, bl: 14, push: 5 }]
      },
      s2: {
        name: 'PENTAKILL', s: 14, a: 36, r: 24, pose: 'point', lv: 4, rng: [0, 900], dien: 'ping-s2',
        van: [4, 12], tele: 11, box: [-30, 0, 190, 240], n: 5, gap: 7, dmg: 50, stun: 28, bl: 15, push: 1, kd: 1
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
      how: 'Máu ít, chạy nhanh. Làm đối thủ bị lag (bấm phím bị trễ) bằng gói tin hoặc rút dây mạng, rồi lướt pixel vào đánh.',
      gap: { sp: 380, un: 330, su: 420, ti: 240, kh: 260, s2: 400 },
      sp: 'Bắn một gói tin. Trúng thì đối thủ bị lag: phím bấm trễ một lúc. Đỡ được thì không lag.',
      un: 'Cúi xuống giật dây mạng, sóng mất kết nối quét dọc sàn rất xa. Trúng là lag lâu. Nhảy qua hoặc đỡ được.',
      su: 'Cả sân rớt mạng: đứng đâu cũng dính 5 lần và lag lâu. Chỉ còn cách đỡ.',
      ti: 'Vỡ thành pixel, lướt xuyên tới trước rồi ráp lại thúc chỏ. Lúc đang là pixel thì không bị trúng.',
      kh: 'Đang nhảy thì bấm chuột: con trỏ khổng lồ rơi đúng chỗ đối thủ đứng.',
      s2: 'Biến mất, hiện ra sau lưng rồi hạ liền 5 đòn, đòn thứ năm đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#35d0c8', skin: '#f1c7a6', hair: '#2b2438', fit: 1, top: '#2e2a44', sl: '#2e2a44', fore: '#2e2a44',
      leg: '#4a4f63', shoe: '#35d0c8', nk: 'hood', nkc: '#35d0c8', pr: '#35d0c8',
      chupTai: '#35d0c8', kinh: ['vuong', '#2b2438'],
      toc: 're',
      mat: { iris: '#2a9d96', to: 1.05, may: 0.9, xech: 0.08 },
      chieu: { col: '#35d0c8', mau: ['#35d0c8', '#b36bff', '#ffffff'] }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Đồ ngủ cày đêm', '#8fb7e8', '#5d7fb3', { nk: 'crew', nkc: '#ffffff', shoe: '#f4a6c0' }),
      // Noel: Đêm Sự Kiện. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#b0243a', {
        nk: 'hood', nkc: '#f4f6fb', pt: null, ps: 0, pl: 0, btn: 0, shoe: '#1f7a4a',
        chieu: {
          col: '#ffd84a', mau: ['#ffd84a', '#d3222e', '#1f9a5a'], dan: { pinggoi: 'thiep', pingchuot: 'bongtuyet' },
          ten: {
            sp: 'Thiệp Đến Trễ', un: 'Rút Dây Đèn Noel', su: 'SỰ KIỆN QUÁ TẢI',
            ti: 'Lướt Tuyết Pixel', kh: 'Click Bông Tuyết', s2: 'PENTAKILL ĐÊM NOEL'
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
