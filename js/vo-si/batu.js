// Bà Tư: Dưỡng sinh – hít thở nạp khí, thái cực. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'batu', name: 'Bà Tư', tag: 'Dưỡng sinh – nạp khí', hp: 1010, walk: 3.7, jump: 16.6, pow: 1.05, reach: 1.04,
      sp: {
        name: 'Cầu Khí Lững Lờ', s: 13, a: 1, r: 20, pose: 'toss', lv: 3, dien: 'batu-sp',
        spawn: [
          { at: 13, k: 'khicau', x: 85, y: 130, vx: 6, w: 84, h: 110, dmg: 46, stun: 22, bl: 16, push: 5, n: 2, gap: 14, life: 100 }
        ]
      },
      // giữ Chiêu thì nạp tiếp; khí làm cú trúng kế tiếp mạnh thêm
      un: {
        name: 'Hít Vào Thở Ra', s: 10, a: 28, r: 12, cd: 70, pose: 'guard', lv: 3, nap: 2, giu: 1, rng: [330, 900],
        dien: 'batu-un'
      },
      su: {
        name: 'BÀI QUYỀN BUỔI SÁNG', s: 9, a: 48, r: 22, pose: 'spin', lv: 4, dien: 'batu-su', vx: 3.5,
        box: [-70, 0, 250, 230], n: 6, gap: 8, dmg: 56, stun: 24, bl: 15, push: 3, kd: 1
      },
      // điểm huyệt: đau ít nhưng đối thủ đứng cứng rất lâu
      ti: {
        name: 'Điểm Huyệt', s: 11, a: 8, r: 24, cd: 170, pose: 'whip', lv: 3, dien: 'batu-ti', vx: 12,
        box: [0, 90, 120, 110], dmg: 55, stun: 46, bl: 13, push: 1, rng: [110, 230]
      },
      // vừa quạt vừa bật lùi ra, thả luồng gió quét sát sàn
      kh: {
        name: 'Hạc Trắng Lui Bước', s: 7, a: 9, r: 18, cd: 65, pose: 'slash', lv: 3, air: 1, rng: [0, 200],
        dien: 'batu-kh', lao: { at: 10, vx: -7, vy: 9 }, box: [0, -20, 165, 210], dmg: 72, stun: 24, bl: 14,
        push: 8, kd: 1,
        spawn: [{ at: 11, k: 'gioquet', x: 70, y: 34, vx: 11, w: 90, h: 60, dmg: 40, stun: 20, bl: 13, push: 12, low: 1, kd: 1, life: 40 }]
      },
      s2: {
        name: 'THÁI CỰC ĐỒ', s: 12, a: 56, r: 24, pose: 'spin', lv: 4, rng: [0, 450], dien: 'batu-s2',
        // vòng âm dương hút đối thủ vào giữa rồi hất tung ra
        box: [-40, 0, 520, 250], n: 7, gap: 8, dmg: 52, stun: 26, bl: 15, push: 4, pull: 1, kd: 1
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2', K: 'c2' },
      // thái cực: ít nút, mỗi đòn chậm mà trúng nhiều lần (n, gap), trúng đủ mới nối được
      a2: st('cross', 8, 13, 13, [0, 70, 135, 120], 22, 22, 2, { n: 3, gap: 6, lv: 2, dien: 'batu-n1' }),
      b2: st('swing', 9, 15, 15, [-20, 50, 170, 150], 20, 22, 3, Object.assign({ n: 3, gap: 7, dien: 'batu-n2' }, END)),
      c2: st('hook', 8, 8, 14, [0, 70, 140, 120], 24, 23, 2, { n: 2, gap: 7, dien: 'batu-n1', nx: { P: 'c3' } }),
      c3: st('upper', 8, 7, 18, [0, 50, 145, 180], 24, 24, 2, Object.assign({ n: 2, gap: 6, dien: 'batu-n2' }, UP({ P: 'je' }))),
      je: st('swing', 8, 13, 20, [0, 30, 165, 260], 22, 26, 3, Object.assign({ n: 3, gap: 6, jug: 5, dien: 'batu-n2' }, END))
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Vân Thủ', 'PP', 'a2', 'Hai nút là đủ: đấm rồi xoay tay đẩy ba nhịp êm.'],
      ['Quét Lá Đa', 'KP', 'b2', 'Đá rồi múa quạt một vòng ba nhịp, nhịp cuối đánh ngã.'],
      ['Đủ Một Hiệp Tập', 'PPX', undefined, 'Vân thủ ba nhịp, trúng đủ thì tung bài quyền. Cần đầy NỘ.'],
      ['Bát Đoạn Cẩm', 'KKPP', 'je', 'Bốn nút thong thả, mỗi nút hai ba nhịp: đẩy, nâng lên trời rồi múa tiếp.'],
      ['Gió Sớm Công Viên', 'KKPS', undefined, 'Nâng đối thủ lên bằng hai nhịp rồi đẩy cầu khí vào.'],
      ['Sống Khoẻ Trăm Tuổi', 'KKPX', undefined, 'Nâng đối thủ lên rồi mở siêu chiêu. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đi chậm. Đứng xa thì ngồi hít thở nạp khí, khí đầy thì cú trúng kế tiếp đau hơn hẳn. Thả cầu khí rồi đi theo sau, điểm huyệt để mở combo. Đòn nối là thái cực quyền: chỉ vài nút, mỗi nút đánh hai ba nhịp chậm, đợi trúng đủ nhịp rồi mới ra đòn kế.',
      gap: { sp: 260, un: 380, su: 170, ti: 190, kh: 140, s2: 380 },
      sp: 'Đẩy ra một quả cầu khí trôi rất chậm, trúng hai lần. Bà Tư đi theo sau nó để ép đối thủ.',
      un: 'Đứng tấn hít thở, giữ phím Chiêu để nạp tiếp. Cú trúng kế tiếp mạnh thêm, khí đầy thì hơn gấp rưỡi.',
      su: 'Múa trọn bài quyền, vừa tiến vừa đánh sáu thế quanh người, thế cuối đánh ngã.',
      ti: 'Bước tới điểm một ngón tay. Đau ít nhưng đối thủ đứng cứng rất lâu, đánh tiếp thoải mái.',
      kh: 'Đang nhảy thì quạt một cái rồi bật lùi ra, để lại luồng gió quét sát sàn phải ngồi đỡ.',
      s2: 'Mở vòng âm dương trước mặt, hút đối thủ vào và xoay bảy vòng rồi hất văng.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#6fc3a8', skin: '#e8b996', hair: '#e8e6ee', fit: 1, top: '#5fae96', sl: '#5fae96', fore: '#5fae96',
      leg: '#2f4a46', shoe: '#f4f6fb', nk: 'collar', nkc: '#f4ead8', btn: 1, quat: '#f4ead8',
      toc: 'xoan', kinh: ['tron', '#8a6a3a'],
      mat: { iris: '#4a3a2a', to: 0.85, may: 0.7, xech: -0.05, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Đồ lụa đỏ đồng diễn', '#c8323a', '#a8242e', {
        sl: '#c8323a', fore: '#c8323a', nkc: '#ffd23c', btn: 1, that: '#ffd23c', shoe: '#ffd23c', quat: '#ff5a5f'
      }),
      // Đồ ở nhà: áo hoa đi chợ
      wearing('Đồ bộ đi chợ', '#d985a8', '#d985a8', {
        sl: '#d985a8', fore: '#e8b996', nk: 'crew', pt: ['plaid', '#d985a8', '#b85c86', '#fff0f6'], ps: 1,
        pl: 1, shoe: '#4f9fd8', quat: '#c9a05c'
      }),
      // Noel: Bà Già Tuyết. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#2f7a52', {
        nk: 'turtle', nkc: '#f4f6fb', santa: 1, khan: '#d3222e', quat: '#d3222e',
        chieu: {
          col: '#9fe0c0', mau: ['#ffffff', '#9fe0c0', '#d3222e'], 
          ten: {
            sp: 'Cầu Tuyết Lững Lờ', un: 'Thở Ra Khói Lạnh', su: 'BÀI TẬP ĐÊM GIÁNG SINH',
            ti: 'Ngón Tay Băng Giá', kh: 'Hạc Tuyết Lui Bước', s2: 'VÒNG XOÁY ĐÊM ĐÔNG'
          },
          anMung: { say: 'Noel lạnh cũng phải tập nghe chưa!', k: 'bongtuyet', go: 'rain', cs: ['#ffffff', '#9fe0c0', '#d3222e'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Trẻ mà yếu thế con? Mai ra công viên!', k: 'trang', go: 'orbit', p: ['guard', 'vsign', 36], hop: 0,
      cs: ['#6fc3a8', '#f4ead8', '#ffd84a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
