// Vịt: Bí ẩn – lướt xuyên người. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'vit', name: 'Vịt', tag: 'Bí ẩn – cắm bóng, đổi chỗ', hp: 1000, walk: 4.2, jump: 17, pow: 1,
      reach: 1.05,
      sp: {
        name: 'Lướt Xuyên Hồn', s: 10, a: 16, r: 15, pose: 'dash', lv: 3, vx: 17, ghost: 1, dien: 'vit-sp',
        box: [-30, 40, 110, 150], dmg: 90, stun: 22, bl: 14, push: 6, kd: 1
      },
      // cắm bóng tại chỗ; còn bóng mà bấm lại thì ra đòn doi bên dưới
      un: {
        name: 'Cắm Bóng', s: 6, a: 2, r: 10, cd: 300, pose: 'guard', lv: 3, moc: 240, dien: 'vit-un',
        box: [-30, 0, 160, 80], dmg: 30, stun: 18, bl: 12, push: 9, rng: [260, 520]
      },
      su: {
        name: 'NUỐT VÀO BÓNG TỐI', s: 12, a: 40, r: 28, pose: 'punch', lv: 4, box: [0, 0, 400, 260], n: 5,
        gap: 8, dmg: 72, stun: 24, bl: 16, push: 1, kd: 1, fx: 'bong', dien: 'vit-su'
      },
      // ba gai bóng trồi dần về phía trước, phải ngồi đỡ
      ti: {
        name: 'Gai Bóng Trồi', s: 10, a: 22, r: 16, cd: 60, pose: 'ckick', lv: 3, fx: 'bong', dien: 'vit-ti',
        rng: [100, 300],
        spawn: [0, 1, 2].map(i => ({
          at: 11 + i * 7,
          k: 'gaibong', x: 95 + i * 85, y: 70, vx: 0, w: 100, h: 140, dmg: 40, stun: 24, bl: 14, push: 3,
          low: 1, life: 16,
          kd: i === 2 ? 1 : 0
        }))
      },
      // tan giữa không trung, hiện ra sau lưng đối thủ rồi cắm thẳng xuống
      kh: {
        name: 'Rơi Từ Hư Không', s: 12, a: 40, r: 16, cd: 60, pose: 'punch', lv: 3, air: 1, high: 1, fx: 'bong',
        dien: 'vit-kh', tele: 9, van: [3, 11], lao: { at: 12, vx: 2, vy: -16 }, tre: 7,
        box: [-30, 0, 150, 150], dmg: 92, stun: 22, bl: 14, push: 7, kd: 1, rng: [120, 330]
      },
      // biến mất, bảy vệt chém hiện ra ngay trên người đối thủ
      s2: {
        name: 'VẠN NHÁT ĐÊM', s: 9, a: 58, r: 22, pose: 'punch', lv: 4, fx: 'bong', dien: 'vit-s2', van: [10, 62],
        rng: [0, 600],
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 14 + i * 7,
          k: 'vetchem', aim: 1,
          x: [0, 30, -30, 20, -20, 10, 0][i],
          y: [130, 175, 85, 150, 100, 190, 125][i],
          vx: 0, w: 150, h: 150, dmg: 46, stun: 30, bl: 14, push: 1, life: 14,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      },
      // đổi chỗ: tan ra, về chỗ cắm bóng rồi xoay người chém một vòng
      doi: {
        name: 'Đổi Chỗ', s: 11, a: 8, r: 14, ve: 5, van: [1, 8], vx: 16, pose: 'punch', lv: 3, fx: 'bong', dien: 'vit-doi',
        box: [-50, 0, 200, 220], dmg: 96, stun: 22, bl: 13, push: 8, kd: 1
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      // Nhịp zigzag: đổi đấm, đá liên tục, đòn nào cũng lướt tới
      punch: { K: 'z2' }, kick: { P: 'y2' },
      z2: st('high', 5, 3, 12, [10, 80, 130, 130], 40, 19, 4, { lv: 1, vx: 7, nx: { P: 'z3' }, dien: 'vit-n1' }),
      y2: st('cross', 5, 3, 12, [15, 100, 125, 80], 42, 19, 4, { vx: 7, nx: { K: 'y3' }, dien: 'vit-n2' }),
      y3: st('high', 6, 4, 20, [10, 70, 145, 140], 76, 22, 11, Object.assign({ vx: 6, dien: 'vit-n1' }, END)),
      z3: st('cross', 5, 3, 12, [15, 90, 130, 100], 40, 20, 4, { lv: 2, vx: 7, nx: { K: 'z4' }, dien: 'vit-n2' }),
      z4: st('upper', 6, 4, 19, [5, 70, 125, 160], 38, 21, 3, UP({ P: 'j1' })),
      j1: air('cross', 6, { K: 'je' }),
      je: Object.assign(fin('high'), { dmg: 74, dien: 'vit-n3' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Ba Nhát Bóng Đêm', 'PKP', 'z3', 'Đấm, đá, đấm: đổi tay đổi chân, lướt dần tới.'],
      ['Bóng Đảo Chiều', 'KPK', 'y3', 'Mở bằng đá, đấm chen giữa rồi đá kết. Đòn cuối đánh ngã.'],
      ['Màn Đêm Khép Lại', 'PKX', undefined, 'Đấm, đá rồi SIÊU. Cần đầy NỘ.'],
      ['Bảy Bóng Ma', 'PKPKPK', 'je', 'Sáu nút so le đấm, đá: cú đá thứ tư hất lên, rồi đánh tiếp trên không.'],
      ['Bóng Đuổi Bóng', 'PKPKPS', undefined, 'Đấm, đá so le rồi bồi CHIÊU trên đối thủ đang bay.'],
      ['Đêm Không Lối Thoát', 'PKPKPX', undefined, 'Đấm, đá so le rồi SIÊU. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Ít máu nhưng khó đoán. Cắm bóng ở một chỗ, đánh ở chỗ khác rồi bấm Ngồi + Chiêu lần nữa để về chỗ bóng mà chém. Đòn nối đi zigzag: phải đổi ĐẤM, ĐÁ liên tục, đòn nhẹ nhưng lướt tới, đuổi theo đối thủ.',
      gap: { sp: 200, un: 110, su: 300, ti: 200, kh: 230, s2: 380 },
      sp: 'Lướt xuyên qua đối thủ để lại một vệt chém, lúc lướt không bị trúng đòn.',
      un: 'Cắm bóng xuống chân trong 4 giây, hất nhẹ ai đứng sát. Bấm Ngồi + Chiêu lần nữa: về chỗ bóng và xoay người chém.',
      su: 'Miệng bóng tối há ra trước mặt, ngoạm 5 lần liên tiếp.',
      ti: 'Ba gai bóng trồi lên lần lượt về phía trước. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì tan biến, hiện ra sau lưng đối thủ rồi cắm thẳng xuống. Phải đứng và đổi hướng đỡ.',
      s2: 'Vịt biến mất, bảy nhát chém hiện ra ngay trên người đối thủ, nhát cuối đánh ngã.'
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
          col: '#8fd8ff', mau: ['#f4f8ff', '#2f6fd8', '#ff8a24'],
          ten: {
            sp: 'Hơi Lạnh Lướt', un: 'Đắp Người Tuyết', su: 'NUỐT VÀO BÃO TUYẾT',
            ti: 'Gai Băng Trồi', kh: 'Tuyết Lở Sau Lưng', s2: 'VẠN NHÁT BĂNG GIÁ'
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
          ten: {
            sp: 'Lướt Qua Cõi Chết', un: 'Gửi Hồn', su: 'CỬA ĐỊA NGỤC',
            ti: 'Gai Địa Ngục', kh: 'Tử Thần Giáng Thế', s2: 'ĐỌC TÊN ĐIỂM SỔ'
          },
          moTa: {
            sp: 'Hoá bóng đỏ lướt xuyên qua đối thủ để lại vệt lưỡi hái, lúc lướt không bị trúng đòn.',
            un: 'Gửi một mảnh hồn xuống đất trong 4 giây. Bấm Ngồi + Chiêu lần nữa: về chỗ hồn và vung lưỡi hái một vòng.',
            su: 'Cửa địa ngục há ra trước mặt, ngoạm 5 lần liên tiếp.',
            ti: 'Ba gai đỏ trồi lên lần lượt về phía trước. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì tan biến, hiện ra sau lưng đối thủ rồi giáng thẳng xuống. Phải đứng và đổi hướng đỡ.',
            s2: 'Tử Thần biến mất, bảy nhát hái hiện ra ngay trên người đối thủ, nhát cuối đánh ngã.'
          },
          anMung: { p: ['cast', 'point', 40], hop: 0, spin: 0, bay: 1.1, fx: 'tuthan', say: 'Đến giờ rồi…', k: 'ghost', go: 'orbit', cs: ['#ff2b4e', '#7a0f2a', '#efeaf6'] }
        }
      }),
      wearing('👑 Vịt Vàng', '#ffd21f', '#ffd21f', {
        nk: 'turtle', nkc: '#ff8a1c', shoe: '#ff8a1c', vit: ['#ffd21f', '#ff8a1c', '#fff3b8'],
        chieu: {
          col: '#ffc400', mau: ['#ffe04a', '#ffffff', '#ff8a1c'], toi: 'vitcon',
          ten: {
            sp: 'Lướt Sóng Ao Làng', un: 'Đẻ Trứng Giữ Chỗ', su: 'ĐẠI NÁO ĐÀN VỊT',
            ti: 'Lông Nhọn Trồi Lên', kh: 'Vịt Trời Đáp Đất', s2: 'BẢY CÚ MỔ THẦN SẦU'
          },
          moTa: {
            sp: 'Trượt như trên mặt ao, xuyên qua đối thủ. Lúc lướt không bị trúng đòn.',
            un: 'Để lại một cái bóng vịt trong 4 giây. Bấm Ngồi + Chiêu lần nữa: úm ba la về chỗ bóng và quạt cánh một vòng.',
            su: 'Cạc cạc cạc! Cái mỏ khổng lồ toàn vịt con đớp 5 lần liên tiếp.',
            ti: 'Ba chùm lông nhọn trồi lên lần lượt về phía trước. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì biến mất, hiện ra sau lưng đối thủ rồi đáp thẳng xuống. Phải đứng và đổi hướng đỡ.',
            s2: 'Vịt biến mất, bảy cú mổ hiện ra ngay trên người đối thủ, cú cuối đánh ngã. Cạc!'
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
            sp: 'Hồn Lìa Khỏi Xác', un: 'Yomi Gaeri: Gửi Hồn', su: 'SOUL KING LÊN SÂN KHẤU',
            ti: 'Prelude: Gai Băng Hồn', kh: 'Swallow Bandit', s2: 'HANAUTA SANCHO: VẠN NHÁT'
          },
          moTa: {
            sp: 'Xuất hồn lướt xuyên qua đối thủ để lại vệt kiếm, lúc lướt không bị trúng đòn.',
            un: 'Gửi linh hồn lại một chỗ trong 4 giây. Bấm Ngồi + Chiêu lần nữa: về chỗ hồn và xoay kiếm chém một vòng.',
            su: 'Tiếng nhạc linh hồn há thành cái miệng lớn, ngoạm 5 lần liên tiếp.',
            ti: 'Ba gai hồn lạnh trồi lên lần lượt về phía trước. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì tan biến, hiện ra sau lưng đối thủ rồi đâm thẳng xuống. Phải đứng và đổi hướng đỡ.',
            s2: 'Vừa ngân nga vừa biến mất, bảy đường kiếm hiện ra ngay trên người đối thủ, đường cuối đánh ngã.'
          },
          anMung: { say: 'Yohohoho! Cho tôi xem… à mà thôi!', k: 'ghost', go: 'orbit', cs: ['#7fe8c8', '#ffffff', '#2a8f7a'] }
        }
      }),
      // 🧧 Tết: Thầy Đồ: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Thầy Đồ', '#1f2f5a', '#f4f6fb', {
        sl: '#1f2f5a', fore: '#1f2f5a', nk: 'turtle', nkc: '#14203f', hat: 'chop', dai: '#c81f2e', choang: '#1f2f5a', coChoang: '#c81f2e', deoMatNa: 0, kinh: ['tron', '#1b1020'], shoe: '#1b1822',
        chieu: {
          col: '#e8452e', mau: ['#c81f2e', '#ffd23c', '#1b1020'],
          ten: {
            sp: 'Lướt Bút Qua Giấy', un: 'Chấm Mực Giữ Chỗ', su: 'NGHIÊN MỰC NUỐT CHỬNG', ti: 'Ba Nét Khai Bút', kh: 'Nghiên Mực Úp Đầu', s2: 'TRĂM CHỮ NHƯ Ý'
          },
          anMung: { say: '… … … (viết chữ \"Thắng\")', k: 'thiep', go: 'orbit', cs: ['#c81f2e', '#ffd23c', '#ffffff'] }
        }
      }),
      // 🏖️ Phao vịt đi tắm: chỉ đổi hình và tên chiêu
      wearing('🏖️ Phao vịt đi tắm', '#2fb8e8', '#2f6fd8', {
        sl: '#eec19d', fore: '#eec19d', cang: '#eec19d', deoMatNa: 0, kinhTran: '#1b1822', duoi: '#ffd21f', that: '#ffd21f', shoe: '#ff8a1c', hoNguc: 1,
        chieu: {
          col: '#4fd0ff', mau: ['#8fdcff', '#ffffff', '#ffd21f'],
          ten: {
            sp: 'Lướt Ván', un: 'Cắm Phao Giữ Chỗ', su: 'CÁ MẬP DƯỚI AO', ti: 'Đạp Nước Ba Cái', kh: 'Lặn Một Hơi Nhảy Cầu', s2: 'BẢY CON SÓNG CHÉM'
          },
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
