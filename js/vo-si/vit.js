// Vịt: Bí ẩn – lướt xuyên người. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/sim.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và ba chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu
    chiSo: {
      id: 'vit', name: 'Vịt', tag: 'Bí ẩn – lướt xuyên người', hp: 910, walk: 4.2, jump: 17, pow: 1,
      reach: 1.05,
      sp: {
        name: 'Bóng ma lướt', s: 10, a: 16, r: 15, pose: 'dash', lv: 3, vx: 17, ghost: 1,
        box: [-30, 40, 110, 150], dmg: 90, stun: 22, bl: 14, push: 6, kd: 1
      },
      un: {
        name: 'Hoán Ảnh', s: 26, a: 4, r: 24, cd: 130, pose: 'slash', lv: 3, van: [6, 18], tele: 16,
        box: [0, 50, 135, 140], dmg: 86, stun: 22, bl: 13, push: 8, kd: 1, rng: [180, 900]
      },
      su: {
        name: 'NUỐT VÀO BÓNG TỐI', s: 12, a: 40, r: 28, pose: 'cast', lv: 4, box: [0, 0, 400, 260], n: 5,
        gap: 8, dmg: 72, stun: 24, bl: 16, push: 1, kd: 1, fx: 'dark'
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2' },
      a2: st('cross', 5, 3, 12, [15, 100, 120, 80], 34, 18, 5, { nx: { P: 'a3' } }),
      a3: st('slash', 7, 4, 20, [0, 60, 145, 130], 50, 22, 10, END),
      b2: st('high', 8, 4, 20, [10, 80, 130, 130], 34, 21, 3, UP({ P: 'j1' })),
      j1: air('cross', 6, { P: 'j2' }),
      j2: air('slash', 7, { K: 'j3' }),
      j3: air('high', 7, { P: 'je' }),
      je: fin('slash')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Ba Nhát Bóng Đêm', 'PPP', 'a3'],
      ['Bóng Hất Bóng Lướt', 'PKKS', 'b2'],
      ['Màn Đêm Khép Lại', 'PKX'],
      ['Bảy Bóng Ma', 'PKKPPKP', 'je'],
      ['Bóng Đuổi Bóng', 'PKKPPKS'],
      ['Đêm Không Lối Thoát', 'PKKPPKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Ít máu nhưng khó bắt. Lướt xuyên người và hiện ra sau lưng để đối thủ không kịp đỡ.',
      gap: { sp: 200, un: 400, su: 300 },
      sp: 'Hoá bóng ma lướt xuyên qua đối thủ, lúc lướt không bị trúng đòn.',
      un: 'Tan biến rồi hiện ra sau lưng đối thủ và chém. Đối thủ phải đổi hướng đỡ.',
      su: 'Bóng tối tràn ra trước mặt, đánh 5 lần liên tiếp.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#8d7bff', skin: '#eec19d', hair: '#191420', top: '#2a2536', sl: '#f0eef4', fore: '#eec19d',
      leg: '#211d2c', shoe: '#3b3450',
      toc: 'vuotSau', ao: 'choang', tayNgan: 1, deoMatNa: 1
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo len đêm', '#26304a', '#6f8fb8', { nk: 'crew', nkc: '#1b2338' }),
      noel('#4a3a8f'),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Tử Thần', '#1c1726', '#15111d', {
        sl: '#2a2136', fore: '#15111d', nk: 'turtle', nkc: '#0f0c16', shoe: '#5c1020', skin: '#d9d3e2', pr: '#ff2b4e',
        choang: '#120e1a', coChoang: '#5c1020', chum: '#120e1a', matNa: ['#efeaf6', '#ff2b4e'],
        canh: ['#241a33', '#ff2b4e'], luoiHai: '#e8e4f2',
        chieu: {
          col: '#ff2b4e', mau: ['#ff2b4e', '#7a0f2a', '#1b1020'],
          ten: { sp: 'Lướt Qua Cõi Chết', un: 'Lưỡi Hái Đoạt Hồn', su: 'CỬA ĐỊA NGỤC' },
          moTa: {
            sp: 'Hoá bóng đỏ lướt xuyên qua đối thủ, lúc lướt không bị trúng đòn.',
            un: 'Tan biến rồi hiện ra sau lưng, vung lưỡi hái. Đối thủ phải đổi hướng đỡ.',
            su: 'Mở cửa địa ngục, biển lửa đỏ tràn ra trước mặt đánh 5 lần liên tiếp.'
          },
          anMung: { say: 'Đến giờ rồi…', k: 'ghost', go: 'orbit', cs: ['#ff2b4e', '#7a0f2a', '#efeaf6'] }
        }
      }),
      wearing('👑 Vịt Vàng', '#ffd21f', '#ffd21f', {
        nk: 'turtle', nkc: '#ff8a1c', shoe: '#ff8a1c', vit: ['#ffd21f', '#ff8a1c', '#fff3b8'],
        chieu: {
          col: '#ffc400', mau: ['#ffe04a', '#ffffff', '#ff8a1c'], toi: 'vitcon',
          ten: { sp: 'Lướt Sóng Ao Làng', un: 'Úm Ba La Vịt', su: 'ĐẠI NÁO ĐÀN VỊT' },
          moTa: {
            sp: 'Trượt như trên mặt ao, xuyên qua đối thủ. Lúc lướt không bị trúng đòn.',
            un: 'Biến mất trong đám lông vàng rồi hiện ra sau lưng quạt cánh. Đối thủ phải đổi hướng đỡ.',
            su: 'Cạc cạc cạc! Cả đàn vịt con tràn ra trước mặt, đánh 5 lần liên tiếp.'
          },
          anMung: { say: "I'm Vịt! Cạc cạc!", k: 'vitcon', go: 'orbit', cs: ['#ffe04a', '#ff8a1c', '#ffffff'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: '… … …', k: 'ghost', go: 'orbit', p: ['guard', 'idle', 40], hop: 0.35, slow: 1,
      cs: ['#8d7bff', '#4a2f94', '#f0eef4']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
