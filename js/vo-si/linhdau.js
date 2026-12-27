// Linh Đậu: Áp sát – combo dồn dập. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'linhdau', name: 'Linh Đậu', tag: 'Áp sát – combo dồn dập', hp: 960, walk: 5, jump: 17.5, pow: 1,
      reach: 0.98,
      batTuong: 1, // đang trên không mà sát mép sân, bấm nhảy là đạp tường bật ra
      sp: {
        name: 'Vồ Đạp Mặt', s: 8, a: 18, r: 11, pose: 'pounce', lv: 3, vx: 13, hop: 8, box: [0, 20, 100, 150],
        dmg: 72, stun: 24, bl: 12, push: 1, nay: { vx: 1, vy: 12 }, dien: 'linhdau-sp'
      },
      un: {
        name: 'Cuộn Len Dội Tường', s: 12, a: 1, r: 16, cd: 120, pose: 'toss', lv: 3, rng: [200, 700],
        dien: 'linhdau-un',
        spawn: [{
          at: 12, k: 'lencuon', x: 70, y: 110, vx: 9, vy: 6, g: 0.6, bn: 8, tuong: 2, w: 66, h: 66, dmg: 50,
          stun: 30, bl: 14, push: 3, life: 200
        }]
      },
      su: {
        name: 'LỒNG VUỐT MÈO HOANG', s: 9, a: 48, r: 24, pose: 'spin', lv: 4, vx: 7.5, box: [-70, 20, 180, 200], n: 7,
        gap: 7, dmg: 52, stun: 24, bl: 14, push: 5, kd: 1, dien: 'linhdau-su'
      },
      ti: {
        name: 'Trượt Bụng Luồn Chân', s: 9, a: 14, r: 20, cd: 60, pose: 'ckick', cr: 1, low: 1, lift: 1, lv: 3, vx: 14,
        box: [0, 0, 125, 60], dmg: 72, stun: 24, bl: 13, push: 3, rng: [110, 270], dien: 'linhdau-ti'
      },
      kh: {
        name: 'Đạp Đầu Nảy Lên', s: 7, a: 40, r: 15, cd: 60, pose: 'pounce', lv: 3, air: 1, high: 1,
        lao: { at: 7, vx: 11, vy: -17 }, tre: 13, box: [-20, -10, 120, 120], dmg: 68, stun: 22, bl: 14, push: 5, kd: 1,
        nay: { vx: 4, vy: 13 }, rng: [60, 260], dien: 'linhdau-kh'
      },
      s2: {
        name: 'BÃO CUỘN LEN', s: 10, a: 54, r: 20, pose: 'cheer', lv: 4, rng: [150, 700], dien: 'linhdau-s2',
        spawn: [
          [200, 11, 7], [80, 15, 0], [270, 8, 9], [160, 12, -5], [110, 17, 4]
        ].map(([y, vx, vy], i) => ({
          at: 12 + i * 9, k: 'lencuon', x: 60, y, vx, vy, g: 0.6, bn: 6, tuong: 2, w: 90, h: 90, dmg: 72,
          stun: 32, bl: 15, push: 1, kd: i === 4 ? 1 : 0, big: 1, life: 150
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    // Đòn nối: nhanh và dài nhất. Cào liên tục, nhiều nhát trúng hai lần, bấm đấm một mạch tám nút
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('claw2', 4, 3, 11, [5, 80, 125, 100], 30, 18, 2, { dien: 'linhdau-n1', nx: { P: 'a3' } }),
      a3: st('claw', 4, 6, 11, [5, 80, 130, 100], 20, 20, 1.5, { n: 2, gap: 3, dien: 'linhdau-n2', nx: { P: 'a4' } }),
      a4: st('claw2', 4, 3, 12, [5, 80, 125, 100], 30, 19, 2, { dien: 'linhdau-n1', nx: { P: 'u1', K: 'a5' } }),
      a5: st('axe', 7, 4, 19, [0, 0, 140, 210], 66, 22, 9, Object.assign({ dien: 'linhdau-n4' }, END)),
      u1: st('upper', 5, 4, 17, [5, 60, 125, 170], 34, 21, 2, Object.assign({ dien: 'linhdau-n3' }, UP({ P: 'j1' }))),
      b2: st('knee', 5, 4, 16, [5, 60, 125, 130], 38, 20, 3, { nx: { K: 'b3' } }),
      b3: st('high', 5, 4, 17, [5, 60, 135, 160], 52, 23, 5, { lv: 2, dien: 'linhdau-n4' }),
      j1: Object.assign(air('claw', 4, { P: 'j2' }), { a: 6, n: 2, gap: 3, dmg: 18 }),
      j2: Object.assign(air('claw2', 4, { P: 'je' }), { a: 6, n: 2, gap: 3, dmg: 18 }),
      je: fin('axe')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Mưa Vuốt', 'PPPPK', 'a5', 'Cào bốn phát liền tay rồi bổ chân xuống. Bấm nhanh cỡ nào cũng theo kịp.'],
      ['Mèo Vờn Chuột', 'KKKS', 'b3', 'Ba cú chân dồn dập rồi vồ đạp mặt, bật ngược lên đánh tiếp.'],
      ['Vuốt Cuồng Phong', 'PPPX', undefined, 'Ba nhịp cào rồi bung siêu, cần đầy NỘ.'],
      ['Tám Vuốt Liên Hoàn', 'PPPPPPPP', 'je', 'Chỉ việc bấm ĐẤM tám lần thật nhanh: cào dưới đất, hất lên, cào tiếp trên không. Chuỗi dài nhất game.'],
      ['Mèo Vồ Trên Không', 'PPPPPPPS', undefined, 'Bảy nhát cào rồi vồ đạp mặt.'],
      ['Cuồng Miêu', 'PPPPPPPX', undefined, 'Bảy nhát cào rồi kết bằng siêu.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Mèo không đứng yên: vồ trúng là bật lên không, bấm Chiêu lần nữa để đạp đầu. Đang nhảy mà sát tường thì bấm nhảy để đạp tường bật ra. Đòn nối nhanh và dài nhất game: cứ bấm ĐẤM dồn dập, tới tám nút.',
      gap: { sp: 190, un: 330, su: 190, ti: 210, kh: 170, s2: 380 },
      sp: 'Chồm tới đạp vào mặt rồi bật ngược lên không, còn đang bay thì ra được chiêu trên không.',
      un: 'Hất cuộn len nảy trên sàn và dội lại khi đụng tường. Mỗi lúc chỉ có một cuộn.',
      su: 'Hoá thành ba bóng mèo nhảy loạn quanh đối thủ, cào 7 lần, lần cuối đánh ngã.',
      ti: 'Nằm trượt bụng luồn dưới đòn cao, gạt chân hất tung. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì đạp xuống đầu đối thủ rồi nảy lên lại, bị đỡ vẫn đạp tiếp được. Phải đứng mới đỡ được.',
      s2: 'Gọi hồn mèo khổng lồ, ném năm cuộn len nảy loạn khắp sân, cuộn cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#c98a4e', skin: '#f5ccb0', hair: '#7a4a2a', top: '#7c5836', sl: '#573a28', fore: '#573a28',
      leg: '#3b2f33', shoe: '#cdb193', skirt: '#4a3a3c', tai: '#ffb0a0',
      toc: 'song', ao: 'long', coTay: '#e2cbb0',
      mat: { iris: '#6f9a34', to: 1.1, mi: 1, may: 0.8, xech: 0.14, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo khoác sọc', '#f1ece2', '#efeae4', {
        nk: 'crew', nkc: '#5b6470', btn: 1, pt: ['stripe', '#f1ece2', '#5b6470', '#c9cdd2'], ps: 1
      }),
      // Noel: Mèo Chuông Vàng. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#c2306b', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, chuong: 1, noTo: '#ff5fa2',
        chieu: {
          col: '#ffc83c', mau: ['#ffc83c', '#ff5fa2', '#c2306b'], dan: { lencuon: 'chuongvang' },
          moTa: {
            sp: 'Chồm tới đạp mặt giật quà rồi bật ngược lên không, còn đang bay thì ra được chiêu trên không.',
            un: 'Hất quả chuông vàng nảy trên sàn và dội lại khi đụng tường.',
            su: 'Hoá ba bóng mèo nhảy loạn quanh đối thủ, cào 7 lần, lần cuối đánh ngã.',
            ti: 'Nằm trượt bụng luồn dưới đòn cao, gạt chân hất tung. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì đạp xuống đầu đối thủ rồi nảy lên lại. Phải đứng mới đỡ được.',
            s2: 'Ném năm quả chuông vàng nảy loạn khắp sân, quả cuối đánh ngã.'
          },
          ten: {
            sp: 'Vồ Quà Đạp Mặt', un: 'Chuông Vàng Dội Tường', su: 'LỒNG VUỐT TUYẾT TRẮNG',
            ti: 'Trượt Dưới Gầm Thông', kh: 'Đạp Đầu Nảy Vào Tất', s2: 'BÃO CHUÔNG VÀNG'
          },
          anMung: { say: 'Meo ri cờ rít mớt!', k: 'chuongvang', go: 'orbit', cs: ['#ffc83c', '#ff5fa2', '#c2306b'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Nami', '#ffffff', '#f7d0ae', {
        skin: '#f7d0ae', sl: '#ffffff', fore: '#f7d0ae', cang: '#f7d0ae', shoe: '#e0782a', hair: '#ff8a2e', tai: 0,
        toc: 'song', ngan: 1, nk: 'crew', nkc: '#2f6fd8', pt: ['stripe', '#ffffff', '#4f8fe8', '#ffffff'], ps: 0,
        vayN: ['#ff8a2e', 0.4, '#ffffff'], gay: '#4fa8f0', hinhXam: '#2f6fd8', logPose: 1,
        mat: { iris: '#8a4a24', to: 1.08, mi: 1, may: 0.7, xech: 0.12 },
        chieu: {
          col: '#ff9a3c', mau: ['#ffe04a', '#4fa8f0', '#ffffff'], dan: { lencuon: 'maydien' },
          ten: {
            sp: 'Mèo Trộm Đạp Mặt', un: 'Thunder Ball Dội Tường', su: 'MIRAGE TEMPO',
            ti: 'Swing Arm Luồn Chân', kh: 'Heat Egg Đạp Đầu', s2: 'THUNDERBOLT TEMPO'
          },
          moTa: {
            sp: 'Chồm tới đạp mặt giật đồ rồi bật ngược lên không, còn đang bay thì ra được chiêu trên không.',
            un: 'Hất quả cầu sét nảy trên sàn và dội lại khi đụng tường.',
            su: 'Hoá ảo ảnh thành ba bóng mèo nhảy loạn quanh đối thủ, đánh 7 lần, lần cuối đánh ngã.',
            ti: 'Nằm trượt bụng luồn dưới đòn cao, quét gậy hất tung. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì đạp xuống đầu đối thủ rồi nảy lên lại. Phải đứng mới đỡ được.',
            s2: 'Ném năm quả cầu sét nảy loạn khắp sân, quả cuối đánh ngã.'
          },
          anMung: { say: 'Kho báu là của tôi hết!', k: 'maydien', go: 'orbit', cs: ['#ffe04a', '#4fa8f0', '#ffffff'] }
        }
      }),
      wearing('Tết: Mèo Thần Tài', '#f6b81e', '#c8161d', {
        nk: 'crew', nkc: '#c8161d', btn: 1, shoe: '#c8161d', chuong: 1, noTo: '#e0362e', tuiQua: '#c8161d',
        chieu: {
          col: '#ffc83c', mau: ['#ffc83c', '#ff4a4f', '#ffffff'], dan: { lencuon: 'chuongvang' },
          ten: {
            sp: 'Vồ Lì Xì Đạp Mặt', un: 'Chuông Lộc Dội Tường', su: 'LỒNG VUỐT TÀI LỘC',
            ti: 'Trượt Bụng Xông Nhà', kh: 'Đạp Đầu Nảy Lộc', s2: 'BÃO CHUÔNG THẦN TÀI'
          },
          anMung: { say: 'Meo! Lì xì của mèo đâu?', k: 'chuongvang', go: 'rain', cs: ['#ffc83c', '#ff4a4f', '#ffffff'] }
        }
      }),
      wearing('Đi Biển: Mèo Sợ Nước', '#ff7aa8', '#2fb8c8', {
        sl: '#f5ccb0', fore: '#f5ccb0', cang: '#f5ccb0', shoe: '#ffd23c', nk: 'crew', nkc: '#ffffff', pt: ['stripe', '#ff7aa8', '#ffffff', '#ffd23c'], vayN: ['#2fb8c8', 0.4, '#ffffff'], kinhTran: '#ff5fa2', duoi: '#7a4a2a',
        chieu: {
          col: '#2fd0d8', mau: ['#2fd0d8', '#ffffff', '#ff7aa8'], dan: { lencuon: 'nuoc' },
          ten: {
            sp: 'Đạp Mặt Né Nước', un: 'Bóng Nước Dội Tường', su: 'LỒNG MÈO ƯỚT',
            ti: 'Trượt Bụng Bãi Cát', kh: 'Đạp Đầu Nảy Phao', s2: 'BÃO BÓNG NƯỚC'
          },
          anMung: { say: 'Meo! Ai té nước, mèo nhớ mặt đó!', k: 'nuoc', go: 'orbit', cs: ['#2fd0d8', '#ffffff', '#ff7aa8'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Meo! Dễ như vờn chuột.', k: 'paw', go: 'orbit', p: ['claw', 'claw2', 14], hop: 0.3,
      cs: ['#c98a4e', '#ff9a3c', '#fff0c8']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
