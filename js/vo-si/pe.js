// Pe: Kiểm soát khoảng cách. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'pe', name: 'Pe', tag: 'Kiểm soát khoảng cách', hp: 960, walk: 4.4, jump: 17, pow: 0.94,
      reach: 1.03,
      sp: {
        name: 'Quất Lụa Hoa', dien: 'pe-sp', s: 11, a: 6, r: 24, pose: 'whip', lv: 3, box: [0, 90, 330, 70], dmg: 72,
        stun: 22, bl: 14, push: 9, tung: 14, nx: { P: 'keo', K: 'duk' }
      },
      un: {
        name: 'Đu Lụa Qua Đầu', dien: 'pe-un', s: 10, a: 24, r: 12, cd: 120, pose: 'jkick', lv: 3, high: 1,
        leap: { at: 6, vy: 15, vx: 0 }, du: [6, 30, -170], box: [-90, -50, 180, 150], dmg: 78, stun: 22, bl: 14,
        push: 6, kd: 1, rng: [100, 320]
      },
      su: {
        name: 'KÉN LỤA SIẾT CHẶT', dien: 'pe-su', s: 12, a: 36, r: 26, pose: 'cheer', lv: 4, box: [0, 0, 620, 260], n: 4,
        gap: 10, dmg: 66, stun: 30, bl: 15, push: 4, pull: 1, kd: 1, rng: [0, 600]
      },
      ti: {
        name: 'Quét Lụa Giật Chân', dien: 'pe-ti', s: 14, a: 5, r: 20, cd: 70, pose: 'ckick', lv: 3, cr: 1, low: 1,
        box: [0, 0, 330, 55], dmg: 80, stun: 22, bl: 14, push: 6, pull: 1, kd: 1, rng: [120, 320]
      },
      kh: {
        name: 'Lụa Trời Buông', dien: 'pe-kh', s: 8, a: 30, r: 6, cd: 60, pose: 'jkick', lv: 3, air: 1, high: 1,
        lao: { at: 8, vx: 3, vy: -6 }, du: [8, 24, 50], tre: 14, box: [-30, -20, 140, 130], dmg: 84, stun: 22, bl: 13,
        push: 8, kd: 1, rng: [100, 360]
      },
      s2: {
        name: 'LƯỚI LỤA DẠ HỘI', dien: 'pe-s2', s: 12, a: 1, r: 30, pose: 'vsign', lv: 4, rng: [0, 700],
        spawn: [
          {
            at: 12, k: 'luoilua', aim: 1, x: 0, y: 40, vx: 0, w: 420, h: 80, dmg: 62, stun: 30, bl: 14, push: 1, n: 5,
            gap: 24, life: 170, big: 1, tron: 1, low: 1, kd: 1
          }
        ]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    // Đòn nối: múa xoay. Đấm đá xen kẽ, mỗi cú đá xoay quét trúng hai ba lần, trúng đủ mới nối tiếp
    donNoi: {
      punch: { K: 'a2' }, kick: { K: 'b2', P: 'c2' },
      a2: st('high', 6, 9, 14, [-20, 60, 180, 130], 20, 21, 1, { n: 2, gap: 5, dien: 'pe-n1', nx: { P: 'a3' } }),
      a3: st('whip', 7, 4, 19, [0, 60, 170, 170], 32, 23, 2, Object.assign({ fx: 'ribbon', len: 1.7, dien: 'pe-n2' }, UP({ K: 'j1' }))),
      b2: st('high', 6, 9, 14, [-20, 60, 180, 130], 22, 21, 1, { n: 2, gap: 5, dien: 'pe-n1', nx: { K: 'b3' } }),
      b3: st('high', 7, 14, 18, [-40, 40, 200, 160], 18, 23, 1.5, Object.assign({ n: 3, gap: 5, dien: 'pe-n3' }, END)),
      c2: st('whip', 7, 4, 16, [0, 70, 200, 100], 36, 22, 3, { fx: 'ribbon', len: 2, dien: 'pe-n2' }),
      // hai cú nối sau Quất Lụa Hoa: ĐẤM giật họ về, ĐÁ đu mình tới
      keo: st('whip', 6, 5, 18, [0, 60, 420, 130], 32, 34, 3, {
        lv: 3, bl: 18, pull: 1, name: 'Giật Lụa Về', dien: 'pe-keo'
      }),
      duk: st('jkick', 16, 7, 14, [-20, 0, 170, 180], 68, 22, 10, {
        lv: 3, kd: 1, du: [3, 16, 70], leap: { at: 3, vy: 8, vx: 0 }, name: 'Đu Lụa Đạp Gót', dien: 'pe-duk'
      }),
      j1: Object.assign(air('high', 5, { K: 'j2' }), { a: 8, n: 2, gap: 4, dmg: 17, dien: 'pe-n1' }),
      j2: air('knee', 6, { P: 'j3' }),
      j3: air('whip', 6, { K: 'je' }),
      je: Object.assign(fin('axe'), { dien: 'pe-n3' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Múa Lụa', 'PKPS', 'a3', 'Đấm, đá xoay hai nhát, quất lụa hất lên rồi tung chiêu.'],
      ['Gót Giày Xoay Tròn', 'KKK', 'b3', 'Ba vòng đá, càng xoay càng nhiều nhát, vòng cuối đánh ngã. Đợi quét xong mới sang vòng kế.'],
      ['Vũ Điệu Lốc', 'KPX', undefined, 'Đá, quất lụa rồi bung siêu, cần đầy NỘ.'],
      ['Bảy Nhịp Ruy Băng', 'PKPKKPK', 'je', 'Điệu múa xen kẽ tay chân: hất lên rồi xoay tiếp trên không.'],
      ['Lụa Bay', 'PKPKKPS', undefined, 'Sáu nhịp múa rồi quất lụa kết màn.'],
      ['Vòng Xoáy Dạ Hội', 'PKPKKPX', undefined, 'Sáu nhịp múa rồi kết bằng siêu.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Quất lụa rồi chọn: bấm ĐẤM để giật đối thủ về, bấm ĐÁ để đu mình tới. Ở xa thì quét chân, bị ép thì đu qua đầu. Đòn nối là một điệu múa: đấm đá xen kẽ, mỗi cú đá xoay trúng nhiều nhát rồi mới nối tiếp được.',
      gap: { sp: 270, un: 200, su: 400, ti: 250, kh: 220, s2: 320 },
      sp: 'Quất dải lụa thật xa. Ngay sau đó (trúng hay hụt đều được) bấm ĐẤM để giật đối thủ về sát mình, hoặc ĐÁ để đu lụa bay tới đạp gót.',
      un: 'Móc lụa lên trần, đu vòng qua đầu đối thủ, đá trên đường bay rồi đáp xuống sau lưng. Phải đứng đỡ.',
      su: 'Phóng lụa nửa sân quấn đối thủ thành kén, kéo lại và siết 4 nhịp, nhịp cuối đánh ngã.',
      ti: 'Quất lụa sát đất móc chân từ xa, giật ngã đối thủ về phía mình. Phải ngồi đỡ.',
      kh: 'Đang nhảy thì móc lụa vào đối thủ rồi đu thẳng tới chỗ họ.',
      s2: 'Giăng lưới lụa dưới chân đối thủ. Đứng trong lưới bị chậm và bị siết nhiều lần, phải ngồi đỡ hoặc nhảy ra.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ffd05c', skin: '#f3c6a6', hair: '#f0b95e', top: '#1f2440', sl: '#f7f1ea', fore: '#f7f1ea',
      leg: '#20202e', shoe: '#8c1f2b', skirt: '#b8242f',
      toc: 'xoan', ao: 'no', coTay: '#fff',
      mat: { iris: '#3f7fdc', to: 1.04, mi: 0.6, may: 0.9, xech: 0.14, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo len xanh lá', '#24503c', '#4a4a56', { nk: 'crew', nkc: '#1a3c2d' }),
      // Noel: Công Chúa Băng Đăng. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#f2d675', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, tiara: '#8fe8ff', vayN: ['#fff2c8', 0.7, '#8fe8ff'],
        chieu: {
          col: '#ffe27a', mau: ['#ffe27a', '#8fe8ff', '#fff2c8'],
          ten: {
            sp: 'Quất Dây Kim Tuyến', un: 'Đu Dây Đèn Qua Nóc', su: 'KÉN KIM TUYẾN',
            ti: 'Dây Đèn Giật Chân', kh: 'Lụa Tuyết Buông', s2: 'LƯỚI ĐÈN ĐÊM ĐÔNG'
          },
          anMung: { say: 'Vở diễn Giáng sinh hạ màn!', k: 'vonghoa', go: 'rain', cs: ['#ffe27a', '#8fe8ff', '#fff2c8'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Kalifa', '#1d1b24', '#3a3446', {
        skin: '#f7d6bc', sl: '#1d1b24', fore: '#1d1b24', shoe: '#0f0d14', hair: '#f5d878', kinh: ['vuong', '#2a2430'],
        toc: 're', nk: 'turtle', nkc: '#f4f4f8', vayN: ['#1d1b24', 0.4], btn: 1,
        mat: { iris: '#3f8fdc', to: 0.96, mi: 1, may: 0.7, xech: 0.2 },
        chieu: {
          col: '#ff9ac8', mau: ['#ffd9ee', '#ffffff', '#bfe9ff'], day: ['#5a3a28', '#7a4a30'],
          ten: {
            sp: 'Roi Gai Quất', un: 'Geppo Đu Roi', su: 'KÉN BỌT XÀ PHÒNG',
            ti: 'Roi Gai Móc Chân', kh: 'Roi Gai Từ Trời', s2: 'SOAP HOUR: LƯỚI GAI'
          },
          moTa: {
            sp: 'Quất roi gai thật xa. Bấm tiếp ĐẤM để giật đối thủ về, ĐÁ để đu roi tới đạp gót.',
            un: 'Móc roi lên trần, đu vòng qua đầu đối thủ rồi đáp xuống sau lưng.',
            su: 'Roi quấn đối thủ trong bọt xà phòng, kéo lại và siết 4 nhịp.',
            ti: 'Quất roi sát đất móc chân, giật ngã đối thủ về phía mình. Phải ngồi đỡ.',
            kh: 'Đang nhảy thì móc roi rồi đu thẳng tới đối thủ.',
            s2: 'Giăng lưới roi gai dưới chân đối thủ, đứng trong lưới bị chậm và trúng nhiều lần.'
          },
          anMung: { say: 'Thế này là quấy rối đấy nhé!', k: 'bot', go: 'orbit', cs: ['#ffd9ee', '#ffffff', '#bfe9ff'] }
        }
      }),
      wearing('Tết: Múa Lụa Hoa Đào', '#ff8fb4', '#fff0e0', {
        nk: 'turtle', nkc: '#c8161d', btn: 1, shoe: '#c8161d', vongLa: 1, vayN: ['#ff8fb4', 0.7, '#ffd23c'],
        chieu: {
          col: '#ff8fb4', mau: ['#ff8fb4', '#ffd23c', '#ffffff'],
          ten: {
            sp: 'Quất Lụa Đào', un: 'Đu Đào Ngày Xuân', su: 'LỤA ĐỎ BUỘC DUYÊN',
            ti: 'Lụa Đào Vướng Chân', kh: 'Lụa Đào Buông', s2: 'LƯỚI HOA GIAO THỪA'
          },
          anMung: { say: 'Chúc khán giả năm mới rực rỡ!', k: 'vonghoa', go: 'rain', cs: ['#ff8fb4', '#ffd23c', '#ffffff'] }
        }
      }),
      wearing('Đi Biển: Nàng Tiên Sóng', '#35c8c0', '#1f6f9f', {
        sl: '#f3c6a6', fore: '#f3c6a6', cang: '#f3c6a6', shoe: '#ffe27a', nk: 'crew', nkc: '#ffffff', vayN: ['#1f6f9f', 0.55, '#bfe9ff'], tiara: '#8fe8ff',
        chieu: {
          col: '#5ad8e8', mau: ['#bfe9ff', '#ffffff', '#35c8c0'],
          ten: {
            sp: 'Quất Dải Rong Biển', un: 'Đu Dây Phao', su: 'RONG BIỂN CUỐN CHẶT',
            ti: 'Rong Quấn Chân', kh: 'Lụa Biển Buông', s2: 'LƯỚI CÁ BÃI TẮM'
          },
          anMung: { say: 'Màn diễn mát rượi, hạ màn!', k: 'bot', go: 'orbit', cs: ['#bfe9ff', '#ffffff', '#35c8c0'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Cảm ơn khán giả!', k: 'bow', go: 'rain', p: ['cheer', 'vsign', 36], hop: 0, spin: 0.13, up: 1,
      cs: ['#b8242f', '#ffd05c', '#ffffff']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
