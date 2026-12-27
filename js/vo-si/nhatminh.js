// Nhật Minh: Tốc độ – nhảy cao. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'nhatminh', name: 'Nhật Minh', tag: 'Tốc độ – nhảy cao', hp: 1080, walk: 5.3, jump: 18.5, pow: 1.08,
      reach: 1.03, nhayDoi: 1, // thỏ đạp không khí: nhảy thêm được một lần khi đang trên không
      // Lộn một vòng tới trước như bánh xe, gót chân quét ba lần
      sp: {
        name: 'Bánh Xe Trăng', s: 8, a: 22, r: 11, pose: 'kick', lv: 3, hop: 9, vx: 8, box: [0, 10, 135, 150],
        n: 3, gap: 6, dmg: 42, stun: 20, bl: 14, push: 5, kd: 1, dien: 'nhatminh-sp'
      },
      // Lộn ngược đạp vầng trăng, chặn người đang nhảy
      un: {
        name: 'Thỏ Đạp Trăng', s: 6, a: 14, r: 24, cd: 80, pose: 'kick', lv: 3,
        leap: { at: 6, vy: 14, vx: 4 }, box: [-10, 70, 125, 170], dmg: 88, stun: 22, bl: 13, push: 7, kd: 1,
        rng: [0, 120], dien: 'nhatminh-un'
      },
      // Ba cái chày giã trăng nện xuống đầu đối thủ
      su: {
        name: 'THỎ NGỌC GIÃ BÁNH', s: 10, a: 50, r: 16, pose: 'slam', lv: 4, dien: 'nhatminh-su',
        spawn: [0, 1, 2].map(i => ({
          at: [10, 27, 44][i],
          k: 'chaytrang', aim: 1, x: 0, y: 520, vx: 0, vy: -24, w: 150, h: 170, dmg: [70, 70, 110][i],
          stun: 34, bl: 16, push: 1, kd: i === 2 ? 1 : 0, big: 1
        }))
      },
      // Chui xuống đất đào tới, chỉ còn đôi tai nhô lên; không trúng đòn khi đang ở dưới
      ti: {
        name: 'Thỏ Đào Hang', s: 8, a: 18, r: 21, cd: 60, pose: 'ckick', lv: 3, cr: 1, low: 1, ghost: 1, vx: 14,
        box: [-20, 0, 120, 90], dmg: 78, stun: 22, bl: 13, push: 7, kd: 1, rng: [130, 290], dien: 'nhatminh-ti', fx: 'rieng'
      },
      // Cắm đầu khoan xuống bằng củ cà rốt khổng lồ
      kh: {
        name: 'Mũi Khoan Cà Rốt', s: 7, a: 40, r: 15, cd: 60, pose: 'jkick', lv: 3, air: 1, high: 1,
        lao: { at: 7, vx: 12, vy: -15 }, tre: 13, box: [-10, -20, 120, 130], n: 2, gap: 3, dmg: 44, stun: 22,
        bl: 12, push: 5, kd: 1, rng: [110, 320], dien: 'nhatminh-kh', fx: 'rieng'
      },
      // Sút ba vầng trăng nảy tưng tưng khắp sân
      s2: {
        name: 'SÚT TUNG TRĂNG RẰM', s: 8, a: 46, r: 20, pose: 'kick', lv: 4, rng: [0, 500], dien: 'nhatminh-s2',
        spawn: [0, 1, 2].map(i => ({
          at: [10, 24, 40][i],
          k: 'trangbong', x: 80, y: [70, 130, 190][i], vx: [11, 10, 12][i], vy: [9, 4, 0][i], g: 0.7, bn: 3,
          w: 110, h: 140, n: 2, gap: 7, dmg: 36, stun: 32, bl: 15, push: 2, kd: i === 2 ? 1 : 0, big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      // Nhịp thỏ: gần như chỉ đá; một đấm mở đường rồi đá liền năm cú trên không
      punch: { K: 'u1' }, kick: { K: 'b2' },
      u1: st('high', 6, 4, 18, [10, 70, 125, 140], 38, 22, 3, UP({ K: 'j1' })),
      b2: st('knee', 5, 3, 13, [10, 70, 115, 95], 42, 19, 4, { lv: 2, nx: { K: 'b3' } }),
      b3: st('axe', 8, 4, 21, [0, 0, 140, 210], 72, 22, 9, END),
      j1: Object.assign(air('knee', 5, { K: 'j2' }), { dmg: 24, dien: 'nhatminh-n1' }),
      j2: Object.assign(air('high', 5, { K: 'j3' }), { dmg: 24, dien: 'nhatminh-n2' }),
      j3: Object.assign(air('knee', 5, { K: 'j4' }), { dmg: 24, dien: 'nhatminh-n1' }),
      j4: Object.assign(air('high', 5, { K: 'je' }), { dmg: 24, stun: 44, dien: 'nhatminh-n2' }),
      je: Object.assign(fin('axe'), { dmg: 52, dien: 'nhatminh-n3' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Thỏ Giã Bánh', 'KKK', 'b3', 'Ba cú đá dưới đất, cú rìu cuối đánh ngã.'],
      ['Bão Chân Thỏ', 'KKS', undefined, 'Hai cú đá rồi nối thẳng vào CHIÊU.'],
      ['Thỏ Đào Trăng', 'KKD', 'b2', 'Hai cú đá rồi nối Ngồi + CHIÊU.'],
      ['Thỏ Bay Bảy Bước', 'PKKKKKK', 'je', 'Đấm, đá hất lên ngay nút thứ hai, rồi đá liền năm cú trên không.'],
      ['Thỏ Nhảy Dây', 'PKKKKKS', undefined, 'Hất lên, đá bốn cú trên không rồi bồi CHIÊU.'],
      ['Mùa Cà Rốt', 'PKKKKKX', undefined, 'Hất lên, đá bốn cú trên không rồi SIÊU. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Nhanh nhất, nhảy cao nhất và nhảy được hai lần (bấm nhảy thêm khi đang trên không). Đổi hướng giữa trời để đối thủ không biết đỡ phía nào. Đòn nối gần như chỉ bấm ĐÁ: ĐẤM rồi ĐÁ là hất lên ngay, sau đó đá liên tiếp trên không.',
      gap: { sp: 160, un: 90, su: 350, ti: 210, kh: 220, s2: 260 },
      sp: 'Nhún một cái, lộn tròn tới trước như bánh xe, gót chân quét ba lần, lần cuối đánh ngã.',
      un: 'Lộn ngược đạp vầng trăng bay vút lên, chuyên chặn người đang nhảy. Đá hụt thì dễ bị đánh trả.',
      su: 'Thỏ ngọc giã bánh: ba cái chày khổng lồ lần lượt nện xuống đúng chỗ đối thủ đứng.',
      ti: 'Chui xuống đất đào tới, chỉ còn đôi tai nhô lên. Ở dưới không bị trúng đòn. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì hoá mũi khoan cà rốt cắm chéo xuống, khoan nhiều nhát. Phải đứng mới đỡ được.',
      s2: 'Sút liền ba vầng trăng rằm nảy tưng tưng ở ba độ cao, quả cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ff8fb4', skin: '#f6cdb0', hair: '#43271f', top: '#a9c8ec', sl: '#a9c8ec', fore: '#f6cdb0',
      leg: '#23222f', shoe: '#5a3528', skirt: '#23222f',
      toc: 're', ao: 'caVat', taiTho: 1, tayNgan: 1,
      mat: { iris: '#b04a7c', to: 1.1, mi: 1, may: 0.75, xech: 0.1, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Cổ lọ quần kẻ', '#221f26', '#6b2737', {
        nk: 'turtle', nkc: '#f3eee6', pl: ['plaid', '#6b2737', '#2a1a26', '#d9b8a0']
      }),
      // Noel: Tuần Lộc Mũi Đỏ. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#a0592d', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 'sung', muiHong: '#ff2a3a', longQuan: '#f4ead8', duoi: '#f4ead8',
        chieu: {
          col: '#ff7a2e', mau: ['#a0592d', '#ff2a3a', '#f4ead8'],
          ten: {
            sp: 'Lộc Lộn Nhào', un: 'Lộc Đạp Trăng', su: 'CHÀY KẸO NOEL',
            ti: 'Lộc Đào Tuyết', kh: 'Mũi Khoan Giáng Sinh', s2: 'SÚT TRĂNG TUYẾT'
          },
          anMung: { say: 'Thỏ đổi nghề làm tuần lộc rồi!', k: 'quachau', go: 'fount', cs: ['#a0592d', '#ff2a3a', '#f4ead8'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Carrot', '#ff9a2e', '#fff3e2', {
        sl: '#fff3e2', fore: '#fff3e2', skin: '#fff0e0', shoe: '#8a5230', hair: '#ffd95c', toc: 'song', ngan: 1,
        nk: 'ko', vayN: ['#ff9a2e'], that: '#fff8ec', choang: '#3f8f4a', coChoang: '#2f7038', taiTho: ['#fff3e2', '#ffb0b8'],
        duoi: '#ffffff', gangThu: '#ffffff', muiHong: '#ff8fa0',
        mat: { iris: '#8a4a24', to: 1.16, mi: 1, may: 0.7, xech: 0.05, ma: 1 },
        chieu: {
          col: '#ffd23c', mau: ['#ffe04a', '#ffffff', '#ff8a24'],
          ten: {
            sp: 'Electro Bánh Xe', un: 'Thỏ Đạp Trăng: Electro', su: 'CHÀY ĐIỆN ZOU',
            ti: 'Đào Hang Electro', kh: 'Mũi Khoan Electro', s2: 'SULONG: TRĂNG TRÒN'
          },
          moTa: {
            sp: 'Lộn tròn tới trước toé điện, gót chân quét ba lần, lần cuối đánh ngã.',
            un: 'Lộn ngược đá thẳng lên trời, chuyên chặn người đang nhảy. Đá hụt thì dễ bị đánh trả.',
            su: 'Ba cây chày tích điện lần lượt nện xuống đúng chỗ đối thủ.',
            ti: 'Chui xuống đất đào tới, chỉ còn đôi tai nhô lên. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì xoáy người khoan chéo xuống nhiều nhát. Phải đứng mới đỡ được.',
            s2: 'Nhìn trăng tròn, sút liền ba vầng trăng nảy khắp sân, quả cuối đánh ngã.'
          },
          anMung: { say: 'Garchu! Cà rốt của tớ đâu?', k: 'carrot', go: 'orbit', cs: ['#ffe04a', '#ffffff', '#ff8a24'] }
        }
      }),
      // 🧧 Tết: Áo Dài Hoa Đào: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Áo Dài Hoa Đào', '#e8456a', '#fff3e2', {
        vayN: ['#e8456a'], nk: 'turtle', nkc: '#c81f2e', that: '#ffd23c', tiara: '#ffd23c', taiTho: ['#fff3e2', '#ffb0b8'], shoe: '#c81f2e',
        chieu: {
          col: '#ff6f91', mau: ['#ff8fb4', '#ffd23c', '#ffffff'],
          ten: { sp: 'Lộn Vòng Du Xuân', un: 'Thỏ Đạp Cành Đào', su: 'GIÃ BÁNH GIẦY ĐẦU NĂM', ti: 'Chui Gầm Chúc Tết', kh: 'Pháo Thăng Thiên Cà Rốt', s2: 'SÚT TUNG TRĂNG XUÂN' },
          anMung: { say: 'Chúc mừng năm mới, lì xì đâu?', k: 'keomut', go: 'rain', cs: ['#ff8fb4', '#ffd23c', '#ffffff'] }
        }
      }),
      // 🏖️ Thỏ đi biển: chỉ đổi hình và tên chiêu
      wearing('🏖️ Thỏ đi biển', '#ffd95c', '#2fb8e8', {
        sl: '#f6cdb0', fore: '#f6cdb0', cang: '#f6cdb0', hat: 'rom', vayN: ['#2fb8e8'], duoi: '#ffffff', shoe: '#ff8a5a',
        chieu: {
          col: '#4fd0ff', mau: ['#ffe04a', '#ffffff', '#4fd0ff'],
          ten: { sp: 'Lộn Trên Cát', un: 'Đạp Sóng Lên Trời', su: 'CHÀY DỪA BÃI BIỂN', ti: 'Đào Cát Trốn Nắng', kh: 'Mũi Khoan Nhảy Cầu', s2: 'SÚT BÓNG BIỂN' },
          anMung: { say: 'Ai chậm chân thì đi mua kem!', k: 'nuoc', go: 'orbit', cs: ['#ffe04a', '#4fd0ff', '#ffffff'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Thỏ về đích trước nhé!', k: 'carrot', go: 'rain', p: ['cheer', 'jump', 13], hop: 0.7, up: 1,
      cs: ['#ff8fb4', '#ff8a24', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
