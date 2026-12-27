// Dền: Ngái ngủ – phá thế thủ. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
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
      },
      ti: {
        name: 'Đập Gối Gọi Dậy', s: 18, a: 7, r: 22, cd: 60, pose: 'swing', lv: 3, high: 1, vx: 13,
        box: [0, 30, 150, 200], dmg: 92, stun: 23, bl: 15, push: 10, kd: 1, rng: [110, 230]
      },
      kh: {
        name: 'Rơi Bịch Xuống Giường', s: 10, a: 40, r: 19, cd: 60, pose: 'pounce', lv: 3, air: 1, high: 1,
        lao: { at: 10, vx: 5, vy: -18 }, tre: 17, box: [-50, -10, 150, 120], dmg: 86, stun: 23, bl: 15, push: 8, kd: 1,
        rng: [0, 190]
      },
      s2: {
        name: 'NGÁY LONG TRỜI', s: 12, a: 54, r: 24, pose: 'cast', lv: 4, rng: [0, 550],
        spawn: [0, 1, 2, 3].map(i => ({
          at: 13 + i * 14,
          k: 'zzz', x: 90, y: 130, vx: 10, w: 110, h: 170, dmg: 50, stun: 28, bl: 15, push: 4, n: 2, gap: 6,
          kd: i === 3 ? 1 : 0,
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
      gap: { sp: 330, un: 130, su: 380, ti: 190, kh: 90, s2: 380 },
      sp: 'Ném gối bay ra rồi vòng về tay, nhảy qua vẫn có thể dính từ phía sau.',
      un: 'Bước tới trùm chăn quật ngã. Không đỡ được, nhưng ra chậm và nhảy lên là né được.',
      su: 'Ném liền 7 chiếc gối ở nhiều độ cao, chiếc cuối đánh ngã.',
      ti: 'Bước tới bổ gối từ trên xuống. Ra chậm nhưng phải đứng mới đỡ được.',
      kh: 'Đang nhảy thì buồn ngủ quá, rơi cả người xuống đè đối thủ. Phải đứng mới đỡ được.',
      s2: 'Ngáy ra 4 tiếng Z khổng lồ, mỗi tiếng trúng tối đa 2 lần.'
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
      // Noel: Người Bánh Gừng. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#d99a52', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 1, santa: 0, hat: 'muNgu', pillow: 0, canBot: 1,
        chieu: {
          col: '#e8a860', mau: ['#d99a52', '#ffffff', '#7a4a24'], dan: { pillow: 'banhgung', pil: 'banhgung' },
          ten: {
            sp: 'Bánh Gừng Bay Vòng', un: 'Trùm Chăn Lò Sưởi', su: 'ĐẠI CHIẾN BÁNH GỪNG',
            ti: 'Gõ Kẹo Gậy', kh: 'Rơi Bịch Vào Tất', s2: 'NGÁY RA BÃO TUYẾT'
          },
          anMung: { say: 'Ăn bánh xong… ngủ tới Tết… Zzz', k: 'banhgung', go: 'orbit', cs: ['#d99a52', '#ffffff', '#7a4a24'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Perona', '#1b1822', '#1b1822', {
        skin: '#fbe3dc', sl: '#fbe3dc', fore: '#1b1822', shoe: '#c9202f', hair: '#ff9ac8', toc: 'haiDuoi', ngan: 0,
        nk: 'ko', btn: 0, pt: null, ps: 0, pl: ['stripe', '#1b1822', '#e9dff5', '#1b1822'], pillow: 0,
        vuongNho: '#e0303c', aoVai: ['#f7f3fa', '#1b1822'], vayN: ['#1b1822', 0.44, '#c9b0e8'], du: ['#c9202f', '#1b1822'],
        mat: { kieu: 'tron', to: 1.22, mi: 1, may: 0.6, xech: 0, ma: 1 },
        chieu: {
          col: '#ff9ac8', mau: ['#ffffff', '#ff9ac8', '#c9b0e8'], trum: 'hontrum',
          dan: { pillow: 'honam', pil: 'honam', zzz: 'honam' },
          ten: {
            sp: 'Negative Hollow', un: 'Ám Hồn Rũ Rượi', su: 'ĐẠI TIỆC HỒN MA',
            ti: 'Dù Gõ Đầu', kh: 'Công Chúa Ma Hạ Cánh', s2: 'TOKUHOLLOW'
          },
          moTa: {
            sp: 'Thả hồn ma bay ra rồi vòng về tay, nhảy qua vẫn có thể dính từ phía sau.',
            un: 'Bước tới cho ba hồn ma ám lấy đối thủ. Không đỡ được, nhưng ra chậm và nhảy lên là né được.',
            su: 'Thả liền 7 hồn ma ở nhiều độ cao, hồn cuối đánh ngã.',
            ti: 'Bước tới gõ dù từ trên xuống. Ra chậm nhưng phải đứng mới đỡ được.',
            kh: 'Đang nhảy thì buông mình rơi xuống. Phải đứng mới đỡ được.',
            s2: 'Bốn hồn ma khổng lồ lướt tới, mỗi hồn trúng tối đa 2 lần.'
          },
          anMung: { say: 'Horo horo horo! Chán đời chưa?', k: 'honam', go: 'orbit', cs: ['#ffffff', '#ff9ac8', '#c9b0e8'] }
        }
      }),
      // Tết: áo gấm vàng, thức canh bánh. Chỉ đổi hình và tên chiêu
      wearing('Canh Nồi Bánh Chưng', '#e8b02e', '#f4ead8', {
        sl: '#e8b02e',
        fore: '#e8b02e',
        nk: 'turtle',
        nkc: '#c9202f',
        shoe: '#c9202f',
        btn: 1,
        pt: null,
        ps: 0,
        pl: 0,
        khan: '#c9202f',
        saoDinh: 0,
        chieu: {
          col: '#ffcf3c',
          mau: ['#ffcf3c', '#3f9c5a', '#c9202f'],
          dan: { pillow: 'hopbatngo', pil: 'hopbatngo' },
          ten: { sp: 'Bánh Chưng Bay Vòng', un: 'Chăn Ủ Bánh', su: 'ĐẠI CHIẾN BÁNH CHƯNG', ti: 'Đũa Cả Gõ Đầu', kh: 'Ngã Vào Nồi', s2: 'NGÁY RỀN GIAO THỪA' },
          anMung: { say: 'Bánh chín chưa… gọi sau Tết nha… Zzz', k: 'hopbatngo', go: 'orbit', cs: ['#ffcf3c', '#3f9c5a', '#c9202f'] }
        }
      }),
      // Đi biển: ngủ phơi nắng. Chỉ đổi hình và tên chiêu
      wearing('Ngủ Quên Trên Cát', '#ff8a5c', '#3f7fd0', {
        sl: '#f2c9a8',
        fore: '#f2c9a8',
        cang: '#f2c9a8',
        shoe: '#ffd23c',
        nk: 'crew',
        btn: 0,
        pt: ['stripe', '#ff8a5c', '#ffe9b8', '#ffffff'],
        ps: 0,
        pl: 0,
        hat: 'rom',
        kinhTran: 0,
        du: ['#2fb5c4', '#ffffff'],
        pillow: 0,
        chieu: {
          col: '#4fd0e0',
          mau: ['#4fd0e0', '#ffe9b8', '#ff8a5c'],
          dan: { pillow: 'ball', pil: 'ball', zzz: 'locbot' },
          ten: { sp: 'Bóng Biển Bay Vòng', un: 'Đắp Khăn Tắm', su: 'SÓNG LƯỜI', ti: 'Dù Gõ Đầu', kh: 'Nằm Phịch Xuống Cát', s2: 'NGÁY RA SÓNG THẦN' },
          anMung: { say: 'Biển êm quá… cho ngủ thêm tí… Zzz', k: 'ball', go: 'rain', cs: ['#4fd0e0', '#ffe9b8', '#ff8a5c'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Xong rồi, ngủ tiếp đây… Zzz', k: 'pillow', go: 'rain', p: ['cheer', 'lose', 55], hop: 0, slow: 1,
      cs: ['#9db4e6', '#f6f3ff', '#d3a3b0']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
