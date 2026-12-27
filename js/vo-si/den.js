// Dền: Ngái ngủ – phá thế thủ. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'den', name: 'Dền', tag: 'Ngái ngủ – phá thế thủ', hp: 920, walk: 4.5, jump: 17.2, pow: 1,
      reach: 1.03,
      sp: {
        name: 'Gối Bay Vòng', s: 12, a: 1, r: 20, pose: 'toss', lv: 3, rng: 470, dien: 'den-sp',
        spawn: [
          {
            at: 12, k: 'pillow', x: 80, y: 130, vx: 15, ret: 0.3, w: 78, h: 60, dmg: 76, stun: 21, bl: 14,
            push: 8
          }
        ]
      },
      // nằm ngủ: hồi 1 máu mỗi khung, hở sườn suốt giấc
      un: {
        name: 'Ngủ Nướng', s: 10, a: 96, r: 22, cd: 480, pose: 'guard', lv: 3, cr: 1, hoi: 1, rng: [430, 900],
        dien: 'den-un'
      },
      su: {
        name: 'GỐI KHỔNG LỒ', s: 16, a: 30, r: 24, pose: 'slam', lv: 4, box: [0, 0, 330, 300], n: 3, gap: 10,
        dmg: 92, stun: 30, bl: 16, push: 2, kd: 1, cham: 150, dien: 'den-su'
      },
      ti: {
        name: 'Trùm Chăn', s: 18, a: 10, r: 24, cd: 130, pose: 'throw', lv: 3, vx: 11, thr: 1, wrap: 1, cham: 150,
        box: [0, 40, 125, 170], dmg: 108, stun: 20, bl: 0, push: 9, kd: 1, rng: [110, 240], dien: 'den-ti'
      },
      kh: {
        name: 'Rơi Bịch Xuống Giường', s: 10, a: 40, r: 19, cd: 60, pose: 'pounce', lv: 3, air: 1, high: 1,
        lao: { at: 10, vx: 5, vy: -18 }, tre: 17, box: [-50, -10, 150, 120], dmg: 86, stun: 23, bl: 15, push: 8, kd: 1,
        cham: 100, rng: [0, 190], dien: 'den-kh'
      },
      s2: {
        name: 'NGÁY LONG TRỜI', s: 12, a: 54, r: 24, pose: 'cast', lv: 4, rng: [0, 550], dien: 'den-s2',
        spawn: [0, 1, 2, 3].map(i => ({
          at: 13 + i * 14,
          k: 'zzz', x: 90, y: 130, vx: 10, w: 110, h: 170, dmg: 50, stun: 28, bl: 15, push: 4, n: 2, gap: 6,
          kd: i === 3 ? 1 : 0,
          cham: 180,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    // Đòn nối: ngái ngủ. Hai ba nhịp đầu lờ đờ (cho: chờ lâu mới nối được), nhịp cuối bật dậy cực nhanh và đau
    donNoi: {
      punch: { P: 'a2', K: 'b2' }, kick: { K: 'c2' },
      a2: st('elbow', 10, 4, 22, [10, 90, 125, 100], 34, 27, 3, { cho: 19, dien: 'den-n1', nx: { P: 'a3', K: 'bung' } }),
      a3: st('high', 10, 4, 22, [5, 70, 135, 160], 36, 28, 2, Object.assign({ cho: 19, dien: 'den-n2' }, UP({ K: 'j1' }))),
      b2: st('swing', 10, 4, 22, [0, 60, 155, 130], 46, 27, 4, { cho: 19, dien: 'den-n1' }),
      c2: st('swing', 10, 4, 22, [0, 60, 155, 130], 48, 27, 4, { cho: 19, dien: 'den-n1' }),
      bung: st('head', 4, 4, 20, [5, 40, 145, 170], 78, 24, 18, Object.assign({ dien: 'den-n3' }, END)),
      j1: air('knee', 4, { K: 'je' }),
      je: Object.assign(fin('head'), { s: 4, dmg: 82, dien: 'den-n3' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Đập Báo Thức', 'PPK', 'bung', 'Ngáp, huých cùi chỏ thật chậm rồi giật mình húc đầu cực nhanh.'],
      ['Tung Chăn', 'PKS', 'b2', 'Đấm, vung gối uể oải rồi ném gối theo. Đừng vội, bấm từng nhịp.'],
      ['Cáu Ngủ', 'KKX', undefined, 'Đá, vung gối chậm rãi rồi nổi cáu bung siêu, cần đầy NỘ.'],
      ['Bảy Giấc Mơ', 'PPPKK', 'je', 'Ba nhịp ngái ngủ rồi bừng tỉnh: hai cú cuối nhanh như chớp.'],
      ['Mơ Thấy Gối', 'PPPKS', undefined, 'Lờ đờ, hất lên, gối rồi ném gối.'],
      ['Mất Ngủ', 'PPPKX', undefined, 'Lờ đờ, hất lên, lên gối rồi kết bằng siêu.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Ném gối giữ khoảng cách, rảnh tay thì nằm ngủ hồi máu. Đối thủ cứ đứng đỡ thì trùm chăn. Ai dính tiếng ngáy, chăn hay gối to đều buồn ngủ, đi chậm một nửa. Đòn nối kiểu ngái ngủ: mấy nhịp đầu phải bấm thong thả, nhịp cuối bật dậy cực nhanh và rất đau.',
      gap: { sp: 330, un: 220, su: 240, ti: 190, kh: 90, s2: 380 },
      sp: 'Xoay một vòng ném gối, gối bay ra rồi vòng về tay, nhảy qua vẫn có thể dính từ phía sau.',
      un: 'Trải nệm nằm ngủ hồi máu. Ngủ say không đỡ được gì, bị đánh là tỉnh, nên chỉ ngủ khi đứng xa.',
      su: 'Vác chiếc gối to hơn người đập xuống, gối nảy ba lần. Trúng thì buồn ngủ, đi chậm.',
      ti: 'Giăng chăn xông tới trùm kín đối thủ. Không đỡ được, trúng thì ngã và đi chậm. Nhảy lên là né được.',
      kh: 'Đang nhảy thì ngủ gật, ôm cả giường rơi xuống đè đối thủ. Phải đứng mới đỡ được, trúng thì đi chậm.',
      s2: 'Ngồi bệt ngủ, ngáy ra 4 chữ Z khổng lồ. Ai trúng thì đi chậm rất lâu.'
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
            sp: 'Bánh Gừng Bay Vòng', un: 'Ngủ Bên Lò Sưởi', su: 'GỐI BÁNH GỪNG KHỔNG LỒ',
            ti: 'Trùm Chăn Giáng Sinh', kh: 'Rơi Bịch Vào Tất', s2: 'NGÁY RA BÃO TUYẾT'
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
            sp: 'Negative Hollow', un: 'Công Chúa Ma Chợp Mắt', su: 'GỐI MA KHỔNG LỒ',
            ti: 'Ám Hồn Rũ Rượi', kh: 'Công Chúa Ma Hạ Cánh', s2: 'TOKUHOLLOW'
          },
          moTa: {
            sp: 'Thả hồn ma bay ra rồi vòng về tay, nhảy qua vẫn có thể dính từ phía sau.',
            un: 'Nằm chợp mắt hồi máu. Bị đánh là tỉnh, nên chỉ ngủ khi đứng xa.',
            su: 'Vác chiếc gối khổng lồ đập xuống, gối nảy ba lần. Trúng thì đi chậm.',
            ti: 'Xông tới cho hồn ma ám lấy đối thủ. Không đỡ được, trúng thì ngã và đi chậm. Nhảy lên là né được.',
            kh: 'Đang nhảy thì buông mình rơi xuống. Phải đứng mới đỡ được, trúng thì đi chậm.',
            s2: 'Ngồi bệt ngủ, bốn hồn ma khổng lồ lướt tới. Ai trúng thì đi chậm rất lâu.'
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
          ten: { sp: 'Bánh Chưng Bay Vòng', un: 'Gục Bên Bếp Lửa', su: 'BÁNH CHƯNG KHỔNG LỒ', ti: 'Chăn Ủ Bánh', kh: 'Ngã Vào Nồi', s2: 'NGÁY RỀN GIAO THỪA' },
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
          ten: { sp: 'Bóng Biển Bay Vòng', un: 'Ngủ Phơi Nắng', su: 'PHAO GỐI KHỔNG LỒ', ti: 'Đắp Khăn Tắm', kh: 'Nằm Phịch Xuống Cát', s2: 'NGÁY RA SÓNG THẦN' },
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
