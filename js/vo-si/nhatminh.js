// Nhật Minh: Tốc độ – nhảy cao. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'nhatminh', name: 'Nhật Minh', tag: 'Tốc độ – nhảy cao', hp: 1080, walk: 5.3, jump: 18.5, pow: 1.08,
      reach: 1.03,
      sp: {
        name: 'Thỏ đá liên hoàn', s: 8, a: 24, r: 11, pose: 'flurry', lv: 3, vx: 8, box: [10, 60, 130, 110],
        n: 4, gap: 6, dmg: 34, stun: 20, bl: 14, push: 5, kd: 1
      },
      un: {
        name: 'Thỏ Đạp Trăng', s: 6, a: 14, r: 24, cd: 80, pose: 'moonkick', lv: 3,
        leap: { at: 6, vy: 14, vx: 4 }, box: [-10, 70, 125, 170], dmg: 88, stun: 22, bl: 13, push: 7, kd: 1,
        rng: [0, 120]
      },
      su: {
        name: 'MƯA CÀ RỐT', s: 10, a: 50, r: 16, pose: 'cheer', lv: 4,
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 7,
          k: 'carrot', aim: 1,
          x: [0, -70, 70, 0, -40, 40, 0][i],
          y: 560, vx: 0, vy: -17, w: 70, h: 90, dmg: 66, stun: 30, bl: 14, push: 1,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      },
      ti: {
        name: 'Thỏ Trượt Cỏ', s: 9, a: 14, r: 21, cd: 60, pose: 'ckick', lv: 3, cr: 1, low: 1, vx: 14,
        box: [0, 0, 130, 60], dmg: 78, stun: 22, bl: 13, push: 7, kd: 1, rng: [130, 290]
      },
      kh: {
        name: 'Thỏ Đạp Mây', s: 7, a: 40, r: 15, cd: 60, pose: 'jkick', lv: 3, air: 1, high: 1,
        lao: { at: 7, vx: 12, vy: -15 }, tre: 13, box: [0, -10, 110, 110], dmg: 76, stun: 22, bl: 14, push: 7, kd: 1,
        rng: [110, 320]
      },
      s2: {
        name: 'VẠN CƯỚC NGỌC THỐ', s: 8, a: 54, r: 24, pose: 'flurry', lv: 4, vx: 6, box: [0, 50, 145, 160], n: 9,
        gap: 6, dmg: 48, stun: 25, bl: 14, push: 6, kd: 1, rng: [0, 330]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('cross', 5, 3, 12, [15, 100, 115, 80], 37, 18, 4, { nx: { K: 'a3' } }),
      a3: st('high', 7, 4, 20, [10, 70, 125, 140], 45, 21, 3, UP({ K: 'j1' })),
      b2: st('knee', 5, 3, 13, [10, 70, 110, 90], 40, 19, 4, { lv: 2, nx: { K: 'b3' } }),
      b3: st('axe', 8, 4, 21, [0, 0, 135, 210], 64, 22, 9, END),
      j1: air('knee', 6, { K: 'j2' }),
      j2: air('high', 6, { K: 'j3' }),
      j3: Object.assign(air('knee', 6, { K: 'je' }), { stun: 44 }),
      je: fin('axe')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Thỏ Giã Bánh', 'PKKK', 'b3'],
      ['Thỏ Lên Cung Trăng', 'PPKD', 'a3'],
      ['Bão Chân Thỏ', 'PKKS'],
      ['Thỏ Bay Bảy Bước', 'PPKKKKK', 'je'],
      ['Thỏ Nhảy Dây', 'PPKKKKS'],
      ['Mùa Cà Rốt', 'PPKKKKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Nhanh nhất và nhảy cao nhất. Áp sát ra đòn rồi rút, thấy ai nhảy vào thì đá móc lên.',
      gap: { sp: 150, un: 90, su: 350, ti: 230, kh: 220, s2: 200 }, sp: 'Lao tới đá liền 4 cú, cú cuối đánh ngã.',
      un: 'Đá móc bay lên rất nhanh, chuyên chặn người đang nhảy. Đá hụt thì dễ bị đánh trả.',
      su: 'Gọi 7 củ cà rốt rơi xuống đúng chỗ đối thủ.',
      ti: 'Trượt dài sát đất rồi quét ngã đối thủ. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì đạp mây lao chéo xuống. Phải đứng mới đỡ được.',
      s2: 'Vừa lao tới vừa đá liền 9 cú, cú cuối đánh ngã.'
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
          col: '#ff7a2e', mau: ['#a0592d', '#ff2a3a', '#f4ead8'], dan: { carrot: 'quachau' },
          ten: {
            sp: 'Vó Lộc Liên Hoàn', un: 'Lộc Đạp Trăng', su: 'MƯA KẸO GẬY',
            ti: 'Lộc Trượt Tuyết', kh: 'Lộc Đạp Mây', s2: 'VẠN VÓ KÉO XE'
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
            sp: 'Electro Liên Cước', un: 'Thỏ Đạp Trăng: Electro', su: 'MƯA CÀ RỐT ZOU',
            ti: 'Thỏ Trượt Cỏ', kh: 'Vuốt Thỏ Bổ Nhào', s2: 'SULONG: TRĂNG TRÒN'
          },
          moTa: {
            sp: 'Lao tới đá liền 4 cú toé điện, cú cuối đánh ngã.',
            un: 'Đá móc thẳng lên trời, chuyên chặn người đang nhảy. Đá hụt thì dễ bị đánh trả.',
            su: 'Bảy củ cà rốt từ đảo voi Zou cắm xuống đúng chỗ đối thủ.',
            ti: 'Trượt dài sát đất rồi quét ngã đối thủ. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì lao chéo xuống. Phải đứng mới đỡ được.',
            s2: 'Nhìn trăng tròn, vừa lao tới vừa đánh liền 9 cú, cú cuối đánh ngã.'
          },
          anMung: { say: 'Garchu! Cà rốt của tớ đâu?', k: 'carrot', go: 'orbit', cs: ['#ffe04a', '#ffffff', '#ff8a24'] }
        }
      }),
      // 🧧 Tết: Áo Dài Hoa Đào: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Áo Dài Hoa Đào', '#e8456a', '#fff3e2', {
        vayN: ['#e8456a'], nk: 'turtle', nkc: '#c81f2e', that: '#ffd23c', tiara: '#ffd23c', taiTho: ['#fff3e2', '#ffb0b8'], shoe: '#c81f2e',
        chieu: {
          col: '#ff6f91', mau: ['#ff8fb4', '#ffd23c', '#ffffff'], dan: { carrot: 'keomut' },
          ten: { sp: 'Liên Cước Du Xuân', un: 'Thỏ Đạp Cành Đào', su: 'MƯA KẸO ĐẦU NĂM', ti: 'Trượt Chân Chúc Tết', kh: 'Én Liệng Đầu Xuân', s2: 'VẠN CÁNH ĐÀO BAY' },
          anMung: { say: 'Chúc mừng năm mới, lì xì đâu?', k: 'keomut', go: 'rain', cs: ['#ff8fb4', '#ffd23c', '#ffffff'] }
        }
      }),
      // 🏖️ Thỏ đi biển: chỉ đổi hình và tên chiêu
      wearing('🏖️ Thỏ đi biển', '#ffd95c', '#2fb8e8', {
        sl: '#f6cdb0', fore: '#f6cdb0', cang: '#f6cdb0', hat: 'rom', vayN: ['#2fb8e8'], duoi: '#ffffff', shoe: '#ff8a5a',
        chieu: {
          col: '#ffb02e', mau: ['#ffe04a', '#ffffff', '#4fd0ff'], dan: { carrot: 'nuoc' },
          ten: { sp: 'Đá Cát Liên Hoàn', un: 'Đạp Sóng Lên Trời', su: 'MƯA NƯỚC BIỂN', ti: 'Trượt Cát', kh: 'Hải Âu Bổ Nhào', s2: 'SÓNG THẦN THỎ CON' },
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
