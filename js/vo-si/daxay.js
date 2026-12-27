// Đá Xay: Đô vật – chậm mà trâu. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'daxay', name: 'Đá Xay', tag: 'Đô vật – chậm mà trâu', hp: 1005, walk: 3.5, jump: 16.5, pow: 1.02,
      reach: 1.02,
      // Đô vật: các chiêu lao vào đều có giáp (ăn đòn không khựng), Ngồi + Chiêu là đòn túm không đỡ được
      sp: {
        name: 'Chưởng Sumo', s: 9, a: 5, r: 22, giap: 1, pose: 'cast', lv: 3, vx: 6, box: [0, 50, 175, 190],
        dmg: 68, stun: 22, bl: 16, push: 17, dien: 'daxay-sp'
      },
      un: {
        name: 'Bế Bổng Ném Cối', s: 11, a: 7, r: 24, cd: 160, giap: 1, thr: 1, kd: 1, pose: 'throw', lv: 3, vx: 9,
        box: [0, 40, 125, 150], dmg: 112, stun: 20, bl: 0, push: 20, rng: [60, 190], dien: 'daxay-un'
      },
      su: {
        name: 'BÃO SUPLEX', s: 8, a: 40, r: 24, giap: 1, pose: 'throw', lv: 4, vx: 7, box: [0, 0, 175, 330],
        n: 4, gap: 10, dmg: 70, stun: 30, bl: 15, push: 2, kd: 1, dien: 'daxay-su'
      },
      ti: {
        name: 'Tàu Hoả Húc Tường', s: 13, a: 12, r: 21, cd: 60, giap: 1, pose: 'head', lv: 3, vx: 13,
        box: [0, 60, 120, 130], dmg: 76, stun: 22, bl: 15, push: 15, kd: 1, rng: [120, 260], dien: 'daxay-ti'
      },
      kh: {
        name: 'Đè Bụng Bự', s: 9, a: 40, r: 22, cd: 60, giap: 1, pose: 'slam', lv: 3, air: 1, high: 1,
        lao: { at: 9, vx: 6, vy: -18 }, tre: 20, box: [-80, -20, 170, 130], dmg: 80, stun: 22, bl: 15, push: 9,
        kd: 1, rng: [0, 190], dien: 'daxay-kh'
      },
      s2: {
        name: 'ĐỊA CHẤN NGÀN CÂN', s: 8, a: 50, r: 30, giap: 1, pose: 'slam', lv: 4,
        leap: { at: 8, vy: 16, vx: 5 }, tre: 28, box: [-70, -10, 160, 150], dmg: 115, stun: 26, bl: 15, push: 10,
        kd: 1, rng: [0, 430], dien: 'daxay-s2',
        // chạm đất thì cột đá trồi lần lượt ra hai bên
        dap: [0, 1, 2, 3, 4].flatMap(k =>
          [1, -1].map(h => ({
            k: 'cotda', x: h * (90 + k * 130), y: 90, vx: 0, w: 100, h: 180, dmg: 85, stun: 28, bl: 16, push: 6,
            kd: 1, wait: 2 + k * 6, life: 26 + k * 6, big: 1
          }))
        )
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      // Nhịp đô vật: ít đòn, ra chậm, đòn nào cũng nặng
      punch: { P: 'a2', K: 'u1' }, kick: { K: 'b2' },
      a2: st('elbow', 9, 4, 19, [10, 90, 125, 100], 78, 26, 6, { lv: 2, dien: 'daxay-n1' }),
      b2: st('head', 10, 4, 22, [10, 80, 135, 115], 100, 26, 20, Object.assign({ dien: 'daxay-n2' }, END)),
      u1: st('upper', 10, 4, 20, [5, 60, 130, 175], 72, 24, 3, UP({ P: 'j1' })),
      j1: Object.assign(air('head', 9, { K: 'je' }), { dmg: 66 }),
      je: Object.assign(fin('slam'), { s: 10, dmg: 96, push: 18, dien: 'daxay-n3' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Chày Giã', 'PP', 'a2', 'Hai cú thôi: đấm rồi nện chỏ thật nặng.'],
      ['Húc Đổ Tường', 'KK', 'b2', 'Đá rồi húc đầu, đẩy văng đối thủ ra xa.'],
      ['Xay Nhuyễn', 'PPX', undefined, 'Đấm, nện chỏ rồi gọi luôn SIÊU. Cần đầy NỘ.'],
      ['Cối Xay Gió', 'PKPK', 'je', 'Bốn đòn chậm và nặng: hất lên, húc trên không rồi đập xuống.'],
      ['Xay Trên Không', 'PKPS', undefined, 'Hất lên, húc một cú rồi bồi CHIÊU.'],
      ['Nghiền Thành Bột', 'PKPX', undefined, 'Hất lên, húc một cú rồi SIÊU. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đô vật: đi chậm nhưng các chiêu lao vào không bị khựng khi ăn đòn. Đối thủ đứng thủ thì bế bổng mà ném. Đòn nối ít mà nặng: chỉ hai tới bốn nút, ra chậm, mỗi cú đau và đẩy rất mạnh.',
      gap: { sp: 150, un: 170, su: 150, ti: 230, kh: 60, s2: 220 },
      sp: 'Bước tới vỗ hai lòng bàn tay, đẩy đối thủ lùi xa. Đang vận chưởng ăn đòn không bị khựng.',
      un: 'Lao tới túm lấy, xoay một vòng rồi ném văng. Không đỡ được, nhưng hụt nếu đối thủ đang nhảy hoặc đang choáng.',
      su: 'Lao vào quật liên tiếp 4 lần giữa võ đài, lần cuối đánh ngã. Ăn đòn không khựng.',
      ti: 'Cúi đầu chạy như tàu hoả, ăn đòn vẫn chạy tiếp, húc văng đối thủ. Bị đỡ thì dễ ăn đòn trả.',
      kh: 'Từ trên không giang tay đè cả bụng xuống, đỡ phải đứng. Ăn đòn giữa đường vẫn rơi tiếp.',
      s2: 'Nhảy lên giậm một cú long trời, cột đá trồi lần lượt ra hai bên.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#2f8fe8', skin: '#f0c09a', hair: '#2a1a1c', top: '#2f8fe8', sl: '#f4f6fb', fore: '#f0c09a',
      leg: '#34405e', shoe: '#f4f6fb', kinh: ['vuong', '#141018'],
      toc: 'ngang', ao: 'zola', vaiRong: 1, tayNgan: 1,
      mat: { iris: '#7a4a28', to: 0.92, may: 1.2, xech: 0.2, meu: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Hoodie đua xe', '#b9bcc4', '#25232b', { nk: 'hood', nkc: '#a4a7b0' }),
      // Noel: Ông Già Noel. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#c81f2e', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, rauNoel: 1, tuiQua: '#8a5a34', that: '#1b1822',
        chieu: {
          col: '#ff4438', mau: ['#c81f2e', '#ffffff', '#8a5a34'], ten: {
            sp: 'Chưởng Găng Đỏ', un: 'Vác Bao Quà', su: 'VẬT LỘN ĐÊM NOEL',
            ti: 'Xe Trượt Húc Tường', kh: 'Ông Già Rơi Ống Khói', s2: 'ĐỊA CHẤN GIÁNG SINH'
          },
          anMung: { say: 'Hô hô hô! Cối đá phát quà đây!', k: 'tatnoel', go: 'rain', cs: ['#c81f2e', '#ffffff', '#8a5a34'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Jinbe', '#d8664a', '#2a2836', {
        fore: '#4f86c0', skin: '#4f86c0', cang: '#4f86c0', shoe: '#8a5a34', hair: '#15131c', kinh: 0, toc: 'bu',
        pt: ['plaid', '#d8664a', '#1b1822', '#f4f6fb'], nk: 'collar', nkc: '#1b1822', that: '#6a3fa0', beo: 1.45,
        nanh: 1, rau: 'jinbe', muiTo: 1, seo: 'set', choang: '#1b1822', coChoang: '#1b1822',
        mat: { kieu: 'sac', iris: '#1b1020', may: 2.4, xech: 0.35, mauMay: '#ffc83c', meu: 1 },
        chieu: {
          col: '#3fa0ff', mau: ['#8fdcff', '#3fa0ff', '#ffffff'], ten: {
            sp: 'Samehada Shotei', un: 'Ippon Seoi', su: 'MURASAME',
            ti: 'Tàu Cá Mập', kh: 'Soshark', s2: 'BURAIKAN'
          },
          moTa: {
            sp: 'Bước tới tung hai chưởng da cá mập, đẩy đối thủ lùi xa. Đang vận chưởng ăn đòn không khựng.',
            un: 'Lao tới túm lấy rồi quật qua vai. Không đỡ được, nhưng hụt nếu đối thủ đang nhảy hoặc đang choáng.',
            su: 'Lao vào quật liên tiếp 4 lần như sóng dồn, lần cuối đánh ngã.',
            ti: 'Cúi người lao tới như cá mập, ăn đòn vẫn lao tiếp, húc văng đối thủ. Bị đỡ thì dễ ăn đòn trả.',
            kh: 'Từ trên không giang tay đè xuống, đỡ phải đứng.',
            s2: 'Nhảy lên giậm một cú, cột đá đáy biển trồi lần lượt ra hai bên.'
          },
          anMung: { say: 'Biển cả đang gọi tên chúng ta!', k: 'nuoc', go: 'orbit', cs: ['#8fdcff', '#3fa0ff', '#ffffff'] }
        }
      }),
      // 🧧 Tết: Ông Địa: chỉ đổi hình và tên chiêu
      wearing('🧧 Tết: Ông Địa', '#c81f2e', '#ffd23c', {
        hoNguc: 1, beo: 1.4, that: '#ffd23c', cang: '#f0c09a', shoe: '#1b1822',
        chieu: {
          col: '#ffc22e', mau: ['#c81f2e', '#ffd23c', '#ffffff'], ten: { sp: 'Vỗ Bụng Đón Xuân', un: 'Ông Địa Bế Lộc', su: 'VẬT CẦU MAY', ti: 'Bụng Bự Húc Xuân', kh: 'Bánh Chưng Giáng Thế', s2: 'ĐỊA CHẤN GIAO THỪA' },
          anMung: { say: 'Năm mới phát tài, phát luôn cú đấm!', k: 'thiep', go: 'rain', cs: ['#c81f2e', '#ffd23c', '#ffffff'] }
        }
      }),
      // 🏖️ Cứu hộ biển: chỉ đổi hình và tên chiêu
      wearing('🏖️ Cứu hộ biển', '#e8452e', '#e8452e', {
        sl: '#f0c09a', fore: '#f0c09a', cang: '#f0c09a', hoNguc: 1, kinhTran: '#1b1822', beo: 1.2, shoe: '#2f8fe8',
        chieu: {
          col: '#2fb8e8', mau: ['#8fdcff', '#ffffff', '#e8452e'], ten: { sp: 'Đẩy Sóng', un: 'Vớt Người Lên Bờ', su: 'VẬT LỘN VỚI SÓNG', ti: 'Lao Ra Cứu Người', kh: 'Đè Sóng Bãi Tắm', s2: 'ĐỊA CHẤN BÃI CÁT' },
          anMung: { say: 'Cấm bơi quá vạch phao!', k: 'nuoc', go: 'fount', cs: ['#8fdcff', '#ffffff', '#e8452e'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Đã xem, không trả lời!', k: 'chat', go: 'orbit', p: ['cheer', 'slam', 26], hop: 0.12,
      cs: ['#2f8fe8', '#ffffff', '#8fd0ff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
