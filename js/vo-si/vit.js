// Vịt: Bí ẩn – lướt xuyên người. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'vit', name: 'Vịt', tag: 'Bí ẩn – lướt xuyên người', hp: 940, walk: 4.2, jump: 17, pow: 1,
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
      },
      ti: {
        name: 'Ba Bước Bóng Đêm', s: 10, a: 21, r: 17, cd: 60, pose: 'slash', lv: 3, vx: 9, box: [0, 50, 140, 140], n: 3,
        gap: 7, dmg: 38, stun: 21, bl: 14, push: 6, kd: 1, rng: [100, 280]
      },
      kh: {
        name: 'Bóng Ma Bổ Nhào', s: 9, a: 40, r: 16, cd: 60, pose: 'dash', lv: 3, air: 1, high: 1,
        lao: { at: 9, vx: 13, vy: -13 }, tre: 13, box: [-20, 0, 120, 140], dmg: 80, stun: 22, bl: 14, push: 7,
        kd: 1, rng: [120, 330]
      },
      s2: {
        name: 'TRĂM HỒN DẠO CHƠI', s: 9, a: 58, r: 22, pose: 'cast', lv: 4, rng: [0, 600],
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 8,
          k: 'ghost', x: 60,
          y: [120, 180, 80, 150, 100, 190, 130][i],
          vx: 12, w: 78, h: 90, dmg: 58, stun: 27, bl: 15, push: 3,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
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
      gap: { sp: 200, un: 400, su: 300, ti: 220, kh: 230, s2: 380 },
      sp: 'Hoá bóng ma lướt xuyên qua đối thủ, lúc lướt không bị trúng đòn.',
      un: 'Tan biến rồi hiện ra sau lưng đối thủ và chém. Đối thủ phải đổi hướng đỡ.',
      su: 'Bóng tối tràn ra trước mặt, đánh 5 lần liên tiếp.',
      ti: 'Lướt tới chém liền ba nhát, nhát cuối đánh ngã.',
      kh: 'Từ trên không hoá bóng lao chéo xuống đầu đối thủ. Phải đứng mới đỡ được.',
      s2: 'Thả 7 hồn ma bay ra ở nhiều độ cao, hồn cuối đánh ngã.'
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
      // Noel: Người Tuyết. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#f4f8ff', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 1, santa: 0, hat: 'xo', khan: '#2f6fd8', muiCaRot: 1, beo: 1.18, shoe: '#3a3644',
        chieu: {
          col: '#8fd8ff', mau: ['#f4f8ff', '#2f6fd8', '#ff8a24'], dan: { ghost: 'nguoituyet' },
          ten: {
            sp: 'Hơi Lạnh Lướt', un: 'Tan Chảy Đổi Chỗ', su: 'NUỐT VÀO BÃO TUYẾT',
            ti: 'Ba Bước Trên Tuyết', kh: 'Cục Tuyết Bổ Nhào', s2: 'TRĂM BÔNG TUYẾT RƠI'
          },
          anMung: { say: '… … … (tan một nửa)', k: 'nguoituyet', go: 'orbit', cs: ['#f4f8ff', '#2f6fd8', '#ff8a24'] }
        }
      }),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Tử Thần', '#1c1726', '#15111d', {
        sl: '#2a2136', fore: '#15111d', nk: 'turtle', nkc: '#0f0c16', shoe: '#5c1020', skin: '#d9d3e2', pr: '#ff2b4e',
        choang: '#120e1a', coChoang: '#5c1020', chum: '#120e1a', matNa: ['#efeaf6', '#ff2b4e'],
        canh: ['#241a33', '#ff2b4e'], luoiHai: '#e8e4f2',
        chieu: {
          col: '#ff2b4e', mau: ['#ff2b4e', '#7a0f2a', '#1b1020'],
          ten: { sp: 'Lướt Qua Cõi Chết', un: 'Lưỡi Hái Đoạt Hồn', su: 'CỬA ĐỊA NGỤC',
            ti: 'Ba Nhát Đoạt Mệnh', kh: 'Tử Thần Hạ Cánh', s2: 'BÁCH QUỶ DẠ HÀNH'
          },
          moTa: {
            sp: 'Hoá bóng đỏ lướt xuyên qua đối thủ, lúc lướt không bị trúng đòn.',
            un: 'Tan biến rồi hiện ra sau lưng, vung lưỡi hái. Đối thủ phải đổi hướng đỡ.',
            su: 'Mở cửa địa ngục, biển lửa đỏ tràn ra trước mặt đánh 5 lần liên tiếp.',
            ti: 'Lướt tới vung lưỡi hái ba nhát, nhát cuối đánh ngã.',
            kh: 'Từ trên không lao chéo xuống đầu đối thủ. Phải đứng mới đỡ được.',
            s2: 'Thả 7 hồn ma từ địa ngục bay ra ở nhiều độ cao, hồn cuối đánh ngã.'
          },
          anMung: { p: ['cast', 'point', 40], hop: 0, spin: 0, bay: 1.1, fx: 'tuthan', say: 'Đến giờ rồi…', k: 'ghost', go: 'orbit', cs: ['#ff2b4e', '#7a0f2a', '#efeaf6'] }
        }
      }),
      wearing('👑 Vịt Vàng', '#ffd21f', '#ffd21f', {
        nk: 'turtle', nkc: '#ff8a1c', shoe: '#ff8a1c', vit: ['#ffd21f', '#ff8a1c', '#fff3b8'],
        chieu: {
          col: '#ffc400', mau: ['#ffe04a', '#ffffff', '#ff8a1c'], toi: 'vitcon', dan: { ghost: 'vitcon' },
          ten: { sp: 'Lướt Sóng Ao Làng', un: 'Úm Ba La Vịt', su: 'ĐẠI NÁO ĐÀN VỊT',
            ti: 'Lạch Bạch Ba Bước', kh: 'Vịt Trời Đáp Đất', s2: 'VỊT CON XUẤT CHUỒNG'
          },
          moTa: {
            sp: 'Trượt như trên mặt ao, xuyên qua đối thủ. Lúc lướt không bị trúng đòn.',
            un: 'Biến mất trong đám lông vàng rồi hiện ra sau lưng quạt cánh. Đối thủ phải đổi hướng đỡ.',
            su: 'Cạc cạc cạc! Cả đàn vịt con tràn ra trước mặt, đánh 5 lần liên tiếp.',
            ti: 'Lạch bạch lướt tới quạt cánh ba cái, cái cuối đánh ngã.',
            kh: 'Từ trên không lao chéo xuống đầu đối thủ. Phải đứng mới đỡ được.',
            s2: 'Bảy chú vịt con bay ra ở nhiều độ cao, chú cuối đánh ngã. Cạc!'
          },
          anMung: { p: ['cheer', 'crouch', 12], hop: 0.9, spin: 0, bay: 0, fx: 'vitvang', say: "I'm Vịt! Cạc cạc!", k: 'vitcon', go: 'orbit', cs: ['#ffe04a', '#ff8a1c', '#ffffff'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Brook', '#1b1822', '#1b1822', {
        shoe: '#0f0d14', skin: '#f6f2e6', hair: '#141218', toc: 'afro', hat: 'chop', dai: '#4fa8f0', deoMatNa: 0, soNguoi: 1,
        soMi: ['#ff9a2e', '#4fa8f0'], choang: '#1b1822', coChoang: '#1b1822', nk: 'ko', kiem: 1, beo: 0.82,
        chieu: {
          col: '#7fe8c8', mau: ['#7fe8c8', '#ffffff', '#2a8f7a'],
          ten: {
            sp: 'Hồn Lìa Khỏi Xác', un: 'Hanauta Sancho: Yahazu Giri', su: 'SOUL KING LÊN SÂN KHẤU',
            ti: 'Aubade Coup Droit', kh: 'Swallow Bandit', s2: 'SOUL PARADE'
          },
          moTa: {
            sp: 'Xuất hồn lướt xuyên qua đối thủ, lúc lướt không bị trúng đòn.',
            un: 'Vừa ngân nga vừa biến mất, hiện ra sau lưng thì đã chém xong. Đối thủ phải đổi hướng đỡ.',
            su: 'Tiếng nhạc linh hồn tràn ra trước mặt, đánh 5 lần liên tiếp.',
            ti: 'Lướt tới đâm ba nhát, nhát cuối đánh ngã.',
            kh: 'Từ trên không lao chéo xuống đầu đối thủ. Phải đứng mới đỡ được.',
            s2: 'Thả 7 linh hồn bay ra ở nhiều độ cao, hồn cuối đánh ngã.'
          },
          anMung: { say: 'Yohohoho! Cho tôi xem… à mà thôi!', k: 'ghost', go: 'orbit', cs: ['#7fe8c8', '#ffffff', '#2a8f7a'] }
        }
      }),
      // 🧧 Tết: Thầy Đồ: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Thầy Đồ', '#1f2f5a', '#f4f6fb', {
        sl: '#1f2f5a', fore: '#1f2f5a', nk: 'turtle', nkc: '#14203f', hat: 'chop', dai: '#c81f2e', choang: '#1f2f5a', coChoang: '#c81f2e', deoMatNa: 0, kinh: ['tron', '#1b1020'], shoe: '#1b1822',
        chieu: {
          col: '#e8452e', mau: ['#c81f2e', '#ffd23c', '#1b1020'], dan: { ghost: 'thiep' },
          ten: { sp: 'Lướt Bút Qua Giấy', un: 'Chấm Mực Sau Lưng', su: 'MƯA CÂU ĐỐI', ti: 'Ba Nét Khai Bút', kh: 'Nghiên Mực Úp Đầu', s2: 'TRĂM CHỮ NHƯ Ý' },
          anMung: { say: '… … … (viết chữ \"Thắng\")', k: 'thiep', go: 'orbit', cs: ['#c81f2e', '#ffd23c', '#ffffff'] }
        }
      }),
      // 🏖️ Phao vịt đi tắm: chỉ đổi hình và tên chiêu
      wearing('🏖️ Phao vịt đi tắm', '#2fb8e8', '#2f6fd8', {
        sl: '#eec19d', fore: '#eec19d', cang: '#eec19d', deoMatNa: 0, kinhTran: '#1b1822', duoi: '#ffd21f', that: '#ffd21f', shoe: '#ff8a1c', hoNguc: 1,
        chieu: {
          col: '#4fd0ff', mau: ['#8fdcff', '#ffffff', '#ffd21f'], dan: { ghost: 'vitcon' },
          ten: { sp: 'Lướt Ván', un: 'Lặn Một Hơi', su: 'SÓNG VỊT TRÀN BỜ', ti: 'Đạp Nước Ba Cái', kh: 'Nhảy Cầu', s2: 'ĐÀN VỊT RA KHƠI' },
          anMung: { say: '… … … (thả phao)', k: 'vitcon', go: 'orbit', cs: ['#4fd0ff', '#ffffff', '#ffd21f'] }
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
