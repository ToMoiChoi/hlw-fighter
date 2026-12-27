// Bác Gang: Đầu bếp – chậm mà chắc, đánh bật đạn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'bacgang', name: 'Bác Gang', tag: 'Đầu bếp – chậm mà chắc', hp: 1040, walk: 3.4, jump: 16, pow: 1.02,
      reach: 1.02,
      sp: {
        name: 'Đảo Chảo', s: 14, a: 6, r: 22, pose: 'swing', lv: 3, vx: 2, box: [0, 50, 175, 165], dmg: 92,
        stun: 23, bl: 16, push: 14, kd: 1, reflect: 1
      },
      un: {
        name: 'Hất Dầu Sôi', s: 16, a: 1, r: 22, cd: 150, pose: 'toss', lv: 3, rng: [250, 580],
        spawn: [
          { at: 16, k: 'flask', x: 60, y: 185, vx: 8, vy: 10, g: 0.6, w: 44, h: 50, dmg: 48, stun: 20, bl: 13, push: 6 }
        ]
      },
      su: {
        name: 'ĐẠI TIỆC BAY', s: 10, a: 46, r: 24, pose: 'cast', lv: 4,
        spawn: [0, 1, 2, 3, 4].map(i => ({
          at: 12 + i * 10,
          k: 'banhrang', x: 75,
          y: [140, 90, 170, 75, 130][i],
          vx: 12, w: 70, h: 60, dmg: 66, stun: 26, bl: 16, push: 4,
          kd: i === 4 ? 1 : 0,
          big: 1
        }))
      },
      ti: {
        name: 'Bưng Nồi Xông Tới', s: 14, a: 12, r: 21, cd: 60, pose: 'head', lv: 3, vx: 12, box: [0, 60, 120, 135],
        dmg: 88, stun: 22, bl: 15, push: 15, kd: 1, rng: [120, 250]
      },
      kh: {
        name: 'Úp Chảo', s: 10, a: 40, r: 21, cd: 60, pose: 'slam', lv: 3, air: 1, high: 1,
        lao: { at: 10, vx: 4, vy: -19 }, tre: 19, box: [-60, -10, 140, 130], dmg: 76, stun: 22, bl: 15, push: 9,
        kd: 1, rng: [0, 170],
        dap: [1, -1].map(h => ({
          k: 'quake', x: 70 * h, y: 27, vx: 9 * h, w: 80, h: 50, dmg: 38, stun: 20, bl: 13, push: 6, low: 1,
          kd: 1, life: 22
        }))
      },
      s2: {
        name: 'LỬA LỚN ĐẢO ĐỀU', s: 11, a: 56, r: 26, pose: 'spin', lv: 4, vx: 6, box: [-90, 20, 215, 215], n: 7,
        gap: 8, dmg: 60, stun: 26, bl: 15, push: 4, kd: 1, fx: 'wind', rng: [0, 330]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('elbow', 7, 3, 13, [10, 100, 130, 85], 40, 20, 4, { nx: { P: 'a3' } }),
      a3: st('slam', 10, 4, 22, [0, 0, 160, 200], 68, 24, 14, END),
      b2: st('upper', 8, 4, 21, [5, 60, 135, 170], 42, 22, 3, UP({ P: 'j1' })),
      j1: air('hook', 7, { P: 'j2' }),
      j2: air('slam', 7, { P: 'j3' }),
      j3: air('hook', 7, { K: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Ba Lần Gõ Chảo', 'PPP', 'a3'],
      ['Dầu Bắn Lên Trời', 'PKPD', 'b2'],
      ['Dọn Cả Mâm', 'PPX'],
      ['Tung Chảo Bảy Lượt', 'PKPPPPK', 'je'],
      ['Xào Trên Không', 'PKPPPPS'],
      ['Cỗ Lớn Ra Lò', 'PKPPPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đi chậm, đòn chắc. Gặp đạn thì đảo chảo đánh bật lại, rồi hất dầu chặn đường đối thủ.',
      gap: { sp: 150, un: 380, su: 380, ti: 230, kh: 60, s2: 220 },
      sp: 'Đảo chảo quét rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
      un: 'Hất chai dầu sôi, rơi xuống đọng thành vũng làm đau người đứng trong.',
      su: 'Tung liên tiếp 5 cái vung nồi ở nhiều độ cao, cái cuối đánh ngã.',
      ti: 'Ôm nồi cúi đầu xông tới, húc văng đối thủ. Bị đỡ thì dễ ăn đòn trả.',
      kh: 'Từ trên không úp chảo xuống, chạm đất toả sóng ra hai bên.',
      s2: 'Quay tít như đảo thức ăn lửa lớn và lấn tới, đánh 7 lần, lần cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#d9632a', skin: '#e9b48a', hair: '#3a3336', top: '#f4f1ea', sl: '#f4f1ea', fore: '#e9b48a',
      leg: '#3b3a44', shoe: '#2a2028', canBot: 1, bang: '#d9632a',
      toc: 'ngang', ao: 'blouse', vaiRong: 1, tayNgan: 1,
      mat: { iris: '#5a3820', to: 0.9, may: 1.8, xech: 0.15, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo thun đi chợ', '#4f7a52', '#6b6a74', { nk: 'crew', kinh: ['tron', '#141018'] }),
      // Noel: Bếp Trưởng Bánh Gừng. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#8a4b2a', {
        nk: 'collar', nkc: '#ffffff', that: '#d3222e', santa: 1,
        chieu: {
          col: '#e08a3c', mau: ['#e08a3c', '#ffffff', '#d3222e'], dan: { flask: 'flask', banhrang: 'banhgung', quake: 'quake' },
          ten: {
            sp: 'Đảo Mẻ Bánh Gừng', un: 'Hất Si-rô Nóng', su: 'MƯA BÁNH GỪNG',
            ti: 'Bưng Gà Quay Xông Tới', kh: 'Úp Khay Bánh', s2: 'LÒ NƯỚNG ĐÊM GIÁNG SINH'
          },
          anMung: { say: 'Bánh chín rồi, ai thua thì rửa khay!', k: 'banhgung', go: 'rain', cs: ['#e08a3c', '#ffffff', '#d3222e'] }
        }
      }),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Vua Bếp Lửa', '#1d1a22', '#2a2430', {
        sl: '#1d1a22', fore: '#e9b48a', nk: 'turtle', nkc: '#ff7a1e', shoe: '#ff7a1e', bang: '#ff3b1e',
        choang: '#a81c14', that: '#ffc02e', ngon: '#ff7a1e', haoQuang: '#ffb020',
        chieu: {
          col: '#ff7a1e', mau: ['#ffe04a', '#ff7a1e', '#e0261f'], dan: { banhrang: 'saochoi', flask: 'flask' },
          ten: {
            sp: 'Chảo Lửa Phản Đòn', un: 'Biển Dầu Sôi', su: 'YẾN TIỆC HOẢ DIỆM',
            ti: 'Nồi Lẩu Phi Thân', kh: 'Chảo Trời Giáng Lửa', s2: 'VŨ ĐIỆU LỬA LỚN'
          },
          anMung: { say: 'Lửa lớn mới ra món ngon!', k: 'lua', go: 'orbit', cs: ['#ffe04a', '#ff7a1e', '#e0261f'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Ăn cơm thôi, đánh đấm gì nữa!', k: 'banhrang', go: 'orbit', p: ['swingw', 'swing', 20], hop: 0.1,
      cs: ['#d9632a', '#ffffff', '#ffd84a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
