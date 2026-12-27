// Bác Gang: Đầu bếp – chậm mà chắc, đánh bật đạn. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'bacgang', name: 'Bác Gang', tag: 'Đầu bếp – chậm mà chắc', hp: 1115, walk: 3.6, jump: 16, pow: 1.02,
      reach: 1.02,
      sp: {
        name: 'Xóc Chảo Hất Tung', dien: 'bacgang-sp', s: 13, a: 5, r: 20, pose: 'upper', lv: 3, vx: 3,
        box: [0, 50, 170, 230], dmg: 80, stun: 24, bl: 16, push: 5, lift: 1
      },
      un: {
        name: 'Đổ Dầu Ra Sàn', dien: 'bacgang-un', s: 11, a: 5, r: 17, cd: 110, pose: 'toss', lv: 3,
        box: [0, 0, 185, 200], dmg: 42, stun: 24, bl: 14, push: 2, rng: [0, 400],
        spawn: [
          {
            at: 11, k: 'dau', x: 205, y: 22, vx: 0, w: 180, h: 40, dmg: 0, stun: 0, bl: 0, push: 0, vo: 1, tron: 1,
            toiDa: 2, life: 420,
            // viên con khi bị châm lửa
            con: {
              k: 'luadau', y: 70, w: 190, h: 140, dmg: 36, n: 3, gap: 20, life: 70, stun: 24, bl: 14, push: 3, kd: 1,
              big: 1
            }
          }
        ]
      },
      su: {
        name: 'NỒI ÁP SUẤT NỔ TUNG', dien: 'bacgang-su', s: 9, a: 16, r: 34, pose: 'slam', lv: 4, kich: 'dau',
        box: [-160, 0, 420, 300], n: 3, gap: 5, dmg: 74, stun: 28, bl: 18, push: 10, kd: 1,
        spawn: [1, -1].map(h => ({
          at: 14, k: 'hoinong', x: 150 * h, y: 90, vx: 14 * h, w: 110, h: 150, dmg: 70, stun: 26, bl: 16, push: 9,
          kd: 1, big: 1, life: 26
        }))
      },
      ti: {
        name: 'Khò Lửa Xông Bếp', dien: 'bacgang-ti', s: 13, a: 15, r: 20, cd: 70, pose: 'point', lv: 3, vx: 4,
        box: [30, 50, 220, 110], n: 3, gap: 5, dmg: 34, stun: 22, bl: 14, push: 5, kd: 1, kich: 'dau', rng: [110, 300]
      },
      kh: {
        name: 'Rắc Tiêu Mù Trời', dien: 'bacgang-kh', s: 9, a: 14, r: 18, cd: 60, pose: 'toss', lv: 3, air: 1, high: 1,
        lao: { at: 8, vx: 2, vy: 5 }, box: [-30, -40, 190, 190], n: 2, gap: 7, dmg: 40, stun: 24, bl: 14, push: 4,
        cham: 80, rng: [0, 190],
        spawn: [3, 7].map(vx => ({
          at: 10, k: 'tieu', theo: 1, x: 50, y: 70, vx, vy: -6, g: 0.25, w: 70, h: 60, dmg: 24, stun: 20, bl: 12,
          push: 3, cham: 80, life: 45
        }))
      },
      s2: {
        name: 'BĂM THỚT NGÀN NHÁT', dien: 'bacgang-s2', s: 12, a: 50, r: 26, pose: 'slash', lv: 4, vx: 3.5,
        box: [0, 0, 220, 230], n: 10, gap: 5, dmg: 36, stun: 26, bl: 15, push: 2, kd: 1, rng: [0, 290]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      // băm thớt: ba nhát chặt cực nhanh, đẩy rất ít, rồi một cú chảo thật nặng
      a2: st('cross', 4, 3, 11, [10, 90, 135, 95], 26, 19, 2, { dien: 'bacgang-n1', nx: { P: 'a3' } }),
      a3: st('hook', 4, 3, 13, [10, 90, 135, 95], 28, 22, 2, { dien: 'bacgang-n2', nx: { K: 'k4' } }),
      k4: st('slam', 10, 4, 20, [0, 0, 165, 220], 62, 26, 4, Object.assign({ cho: 14, dien: 'bacgang-n3' }, UP({ P: 'j1', K: 'k5' }))),
      k5: st('upper', 9, 4, 22, [0, 30, 165, 240], 66, 24, 16, Object.assign({ dien: 'bacgang-n3' }, END)),
      b2: st('elbow', 7, 3, 13, [10, 100, 135, 85], 36, 21, 3, { nx: { P: 'b3' } }),
      b3: st('slam', 9, 4, 18, [0, 0, 160, 200], 46, 23, 6, { lv: 2, dien: 'bacgang-n3' }),
      j1: air('hook', 6, { P: 'j2' }),
      j2: air('cross', 6, { P: 'je' }),
      je: st('slam', 9, 4, 22, [0, 0, 165, 260], 66, 24, 14, Object.assign({ dien: 'bacgang-n3' }, END))
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Băm Rồi Đổ Dầu', 'PPPD', 'a3', 'Ba nhát chặt cực nhanh rồi tạt dầu ngay dưới chân.'],
      ['Ba Chặt Hai Chảo', 'PPPKK', 'k5', 'Chặt chặt chặt, rồi hai cú chảo thật nặng, nghe rõ từng tiếng.'],
      ['Dọn Cả Mâm', 'KPPX', 'b3', 'Đá, thúc, nện chảo rồi dọn mâm bằng siêu chiêu. Cần đầy NỘ.'],
      ['Cỗ Bảy Món', 'PPPKPPP', 'je', 'Ba nhát băm, một cú chảo hất lên, ba cú trên không.'],
      ['Xào Trên Không', 'PPPKPPS', undefined, 'Băm, hất lên, đảo hai cái rồi xóc chảo.'],
      ['Cỗ Lớn Ra Lò', 'PPPKPPX', undefined, 'Băm, hất lên, đảo hai cái rồi ra siêu chiêu. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đi chậm, đòn chắc. Đổ dầu ra sàn cho đối thủ đi chậm, rồi khò lửa hoặc cho nổ nồi để vũng dầu bùng cháy. Đòn nối là băm thớt: ba nhát chặt liền tay cực nhanh, khựng một nhịp rồi giáng cú chảo nặng.',
      gap: { sp: 140, un: 200, su: 230, ti: 230, kh: 60, s2: 200 },
      sp: 'Xóc chảo từ dưới lên, hất đối thủ lên không để đánh tiếp.',
      un: 'Tạt dầu nóng ra trước mặt, đọng thành vũng làm đối thủ đứng trong đó đi chậm. Tối đa 2 vũng.',
      su: 'Nồi áp suất rít lên rồi nổ quanh người, toả hơi nóng ra hai bên. Châm lửa mọi vũng dầu.',
      ti: 'Xách đèn khò xông tới phun lửa 3 nhịp. Lửa châm mọi vũng dầu trên sân, dù ở xa.',
      kh: 'Trên không lắc hũ tiêu, đám tiêu rơi xuống làm đối thủ cay mắt đi chậm. Phải đứng mới đỡ được.',
      s2: 'Kê thớt, vung hai dao phay băm 10 nhát vừa băm vừa lấn tới, nhát cuối đánh ngã.'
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
          col: '#e08a3c', mau: ['#e08a3c', '#ffffff', '#d3222e'], ten: {
            sp: 'Xóc Khay Bánh Gừng', un: 'Đổ Si-rô Ra Sàn', su: 'NỒI PUDDING NỔ TUNG',
            ti: 'Khò Đường Giáng Sinh', kh: 'Rắc Bột Quế', s2: 'BĂM GÀ QUAY NGÀN NHÁT'
          },
          anMung: { say: 'Bánh chín rồi, ai thua thì rửa khay!', k: 'banhgung', go: 'rain', cs: ['#e08a3c', '#ffffff', '#d3222e'] }
        }
      }),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Vua Bếp Lửa', '#1d1a22', '#2a2430', {
        sl: '#1d1a22', fore: '#e9b48a', nk: 'turtle', nkc: '#ff7a1e', shoe: '#ff7a1e', bang: '#ff3b1e',
        choang: '#a81c14', that: '#ffc02e', ngon: '#ff7a1e', haoQuang: '#ffb020',
        chieu: {
          col: '#ff7a1e', mau: ['#ffe04a', '#ff7a1e', '#e0261f'], ten: {
            sp: 'Chảo Lửa Thăng Thiên', un: 'Biển Dầu Sôi', su: 'HOẢ DIỆM SƠN PHÁT NỔ',
            ti: 'Hơi Thở Vua Bếp', kh: 'Mưa Ớt Hiểm', s2: 'SONG ĐAO NGỰ TRÙ'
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
