// Cô Bảy: Trà đá – giữ khoảng cách. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'cobay', name: 'Cô Bảy', tag: 'Trà đá – giữ khoảng cách', hp: 1000, walk: 3.9, jump: 16.8, pow: 1,
      reach: 1.08,
      // Cô Bảy ghi nợ: nhiều chiêu đau ít nhưng ghi tiền vào sổ (ghi), chiêu đòi (doiNo) thì tính cả sổ một lượt
      sp: {
        name: 'Rót Trà Tính Tiền', s: 12, a: 5, r: 20, pose: 'toss', lv: 3, box: [20, 50, 300, 160], dmg: 56,
        stun: 23, bl: 15, push: 9, ghi: 35, dien: 'cobay-sp'
      },
      un: {
        name: 'Đổ Đá Ra Sàn', s: 12, a: 1, r: 18, cd: 180, pose: 'slam', lv: 3, rng: [170, 520], dien: 'cobay-un',
        spawn: [
          {
            at: 12, k: 'da', x: 150, y: 26, vx: 0, w: 110, h: 46, dmg: 50, stun: 30, bl: 14, push: 6,
            kd: 1, truot: 1, wait: 14, life: 220, ghi: 40
          }
        ]
      },
      su: {
        name: 'HOÁ ĐƠN DÀI BA MÉT', s: 9, a: 40, r: 22, pose: 'point', lv: 4, box: [0, 0, 480, 270], n: 5, gap: 8,
        dmg: 36, stun: 30, bl: 14, push: 1, kd: 1, ghi: 36, dien: 'cobay-su'
      },
      ti: {
        name: 'Tính Tiền Đây!', s: 12, a: 7, r: 22, cd: 70, pose: 'swing', lv: 3, vx: 11, box: [0, 40, 140, 170],
        dmg: 62, stun: 22, bl: 14, push: 13, kd: 1, doiNo: 1, rng: [90, 230], dien: 'cobay-ti'
      },
      kh: {
        name: 'Vỗ Đôi Dép Tổ Ong', s: 9, a: 30, r: 18, cd: 65, pose: 'slam', lv: 3, air: 1, high: 1,
        lao: { at: 9, vx: 7, vy: -12 }, tre: 14, box: [-20, -20, 150, 170], dmg: 66, stun: 23, bl: 14, push: 7,
        ghi: 35, rng: [60, 230], dien: 'cobay-kh'
      },
      s2: {
        name: 'DẸP QUÁN TỔNG KẾT', s: 16, a: 6, r: 30, pose: 'slam', lv: 4, vx: 8, box: [-50, 0, 340, 300],
        dmg: 235, stun: 30, bl: 20, push: 24, kd: 1, doiNo: 1, rng: [0, 290], dien: 'cobay-s2'
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { K: 'b2', P: 'c2' },
      // gõ bàn tính: mỗi nhịp đau ít, ghi nợ (ghi), và phải hết nhịp (cho) mới gõ tiếp
      a2: st('cross', 6, 3, 13, [10, 95, 125, 80], 30, 22, 4, { cho: 11, ghi: 14, dien: 'cobay-n1' }),
      b2: st('knee', 7, 4, 17, [10, 75, 125, 115], 38, 22, 6, { lv: 2, cho: 12, ghi: 18 }),
      c2: st('hook', 6, 3, 14, [10, 95, 135, 85], 28, 23, 3, { cho: 11, ghi: 12, dien: 'cobay-n1', nx: { P: 'c3', K: 'u1' } }),
      c3: st('cross', 6, 3, 14, [10, 95, 140, 85], 28, 23, 3, { cho: 11, ghi: 12, dien: 'cobay-n2', nx: { K: 'c4' } }),
      c4: st('slam', 9, 4, 22, [0, 0, 160, 200], 50, 24, 12, Object.assign({ ghi: 26, dien: 'cobay-n3' }, END)),
      u1: st('upper', 7, 4, 20, [5, 70, 135, 170], 30, 24, 3, Object.assign({ cho: 11, ghi: 12 }, UP({ P: 'j1' }))),
      j1: air('hook', 6, { K: 'j2' }),
      j2: air('high', 6, { K: 'je' }),
      je: st('slam', 8, 4, 22, [0, 0, 160, 260], 48, 24, 12, Object.assign({ ghi: 24, dien: 'cobay-n3' }, END))
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Ghi Sổ Hai Dòng', 'PPS', undefined, 'Hai nhịp gõ chậm đều rồi rót trà. Nhịp nào cũng ghi thêm nợ.'],
      ['Thiếu Hai Cốc', 'KKS', undefined, 'Mở bằng chân: đá, lên gối, rồi rót trà. Ba dòng nợ liền nhau.'],
      ['Cộng Sổ Bốn Nhịp', 'KPPK', 'c4', 'Đá rồi gõ bàn tính từng nhịp một, nhịp thứ tư đập sổ đánh ngã. Đau ít nhưng nợ dày.'],
      ['Sáu Dòng Sổ Nợ', 'KPKPKK', 'je', 'Đếm đều sáu nhịp: nhịp ba hất lên, ba nhịp sau cộng sổ trên không.'],
      ['Tính Luôn Lãi', 'KPKPKS', undefined, 'Đếm đều năm nhịp rồi rót trà lên người đang lơ lửng.'],
      ['Đòi Nợ Cuối Tháng', 'KPKPKX', undefined, 'Đếm đều năm nhịp ghi nợ rồi tung siêu chiêu. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Bán trà đá, giữ khoảng cách và ghi nợ: chiêu trúng thì sổ nợ hiện trên đầu đối thủ (tối đa 300K). Đòi bằng Tiến + Chiêu hoặc Ngồi + Siêu, trúng là mất luôn cả số nợ. Bị đỡ thì không ghi, không đòi được. Đòn nối gõ từng nhịp đều như bàn tính, mở mạnh nhất bằng ĐÁ, nhịp nào trúng cũng ghi thêm nợ.',
      gap: { sp: 270, un: 150, su: 300, ti: 190, kh: 150, s2: 220 },
      sp: 'Giơ ấm thật cao rót một vòi trà vòng cung dài. Trúng thì ghi thêm 35K vào sổ.',
      un: 'Đổ một bãi đá lạnh trước mặt trong khoảng 3 giây rưỡi. Ai bước vào sẽ ngã trượt dài và bị ghi 40K.',
      su: 'Quăng tờ hoá đơn dài quét sàn rồi quấn quanh đối thủ, đánh 5 lần, mỗi lần ghi thêm 36K.',
      ti: 'Xông tới đập cuốn sổ vào mặt đòi tiền: cả số nợ biến thành sát thương.',
      kh: 'Đang nhảy thì bay xuống, vỗ hai chiếc dép tổ ong kẹp đầu. Phải đứng mới đỡ được, trúng ghi 35K.',
      s2: 'Dẹp quán: hất tung bàn ghế rồi giáng bàn tính khổng lồ, đòi sạch sổ nợ trong một cú.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#e0975a', skin: '#eec1a0', hair: '#3a2b2e', fit: 1, top: '#b95f8c', sl: '#b95f8c', fore: '#eec1a0',
      leg: '#2f2a3a', shoe: '#f0c23c', nk: 'collar', nkc: '#8f3f68', btn: 1, pt: ['plaid', '#b95f8c', '#8f3f68', '#f4d3e2'],
      ps: 1, tapDe: '#3f9c8a', quat: '#e8c46a',
      toc: 'xoan',
      mat: { iris: '#5a3a2a', to: 0.95, mi: 1, may: 0.85, xech: 0.2, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Áo bà ba', '#7a4fa0', '#23202c', { fore: '#7a4fa0', btn: 1, pt: null, ps: 0 }),
      // Noel: Bà Noel Cacao. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#8e2450', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, vongLa: 1, tapDe: '#f4ead8', quat: 0, tach: '#d3222e',
        chieu: {
          col: '#ff8fb4', mau: ['#ff8fb4', '#8e2450', '#f4ead8'], 
          ten: {
            sp: 'Rót Cacao Ghi Công', un: 'Đổ Đá Đêm Đông', su: 'DANH SÁCH NGOAN HƯ',
            ti: 'Đòi Tiền Cacao!', kh: 'Vỗ Dép Giáng Sinh', s2: 'DẸP TIỆC NOEL'
          },
          anMung: { say: 'Đứa nào hư là cô ghi sổ nhé!', k: 'muffin', go: 'rain', cs: ['#ff8fb4', '#8e2450', '#f4ead8'] }
        }
      }),
      // Trang phục đặc biệt: vương miện, áo choàng, đạn trân châu và ly trà sữa khổng lồ
      wearing('👑 Nữ Hoàng Trà Sữa', '#6a3fa0', '#3a2558', {
        sl: '#6a3fa0', fore: '#eec1a0', nk: 'collar', nkc: '#ffd23c', btn: 1, pt: null, ps: 0, shoe: '#ffd23c',
        tapDe: 0, vuongChau: '#ffd23c', choang: '#5a1e8c', quat: '#ff9ac8',
        chieu: {
          col: '#e0a0ff', mau: ['#ffffff', '#e0a0ff', '#d8a070'],
          dan: { da: 'tranchau' },
          ten: {
            sp: 'Ngự Rót Trà Sữa', un: 'Vãi Trân Châu Ra Sàn', su: 'SỚ NỢ HOÀNG GIA',
            ti: 'Nộp Thuế Đây!', kh: 'Song Hài Giáng Thế', s2: 'TỔNG THU QUỐC KHỐ'
          },
          moTa: {
            sp: 'Giơ ấm rót một vòi trà sữa vòng cung dài, trúng thì ghi thêm 35K.',
            un: 'Vãi trân châu ra sàn. Ai bước vào sẽ ngã trượt dài và bị ghi 40K.',
            su: 'Quăng tờ sớ dài quấn quanh đối thủ, đánh 5 lần, mỗi lần ghi thêm 36K.',
            ti: 'Xông tới đập sổ thu thuế: cả số nợ biến thành sát thương.',
            kh: 'Đang nhảy thì bay xuống, vỗ đôi hài kẹp đầu. Trúng ghi 35K.',
            s2: 'Hất tung cả sân chầu rồi giáng bàn tính khổng lồ, đòi sạch sổ nợ.'
          },
          anMung: { p: ['point', 'guard', 50], hop: 0, spin: 0, bay: 0.9, fx: 'trasua', say: 'Trẫm mời cả xóm trà sữa!', k: 'lytra', go: 'orbit', cs: ['#e0a0ff', '#ffd23c', '#d8a070'] }
        }
      }),
      // Tết: áo dài đỏ, gánh hàng hoa. Chỉ đổi hình và tên chiêu
      wearing('Gánh Hoa Ngày Tết', '#c9202f', '#f4ead8', {
        sl: '#c9202f',
        fore: '#c9202f',
        nk: 'turtle',
        nkc: '#ffd23c',
        btn: 1,
        pt: null,
        ps: 0,
        pl: 0,
        tapDe: 0,
        shoe: '#ffd23c',
        vayN: ['#c9202f', 0.66, '#ffd23c'],
        vongChau: 0,
        vuongChau: 0,
        tiara: '#ffd23c',
        quat: '#ffd23c',
        chieu: {
          col: '#ffd23c',
          mau: ['#ffd23c', '#c9202f', '#ff9ac8'],
                    ten: { sp: 'Rót Trà Đầu Năm', un: 'Đổ Nước Đá Ngày Xuân', su: 'SỔ NỢ TRƯỚC GIAO THỪA', ti: 'Đòi Nợ Trước Tết!', kh: 'Vỗ Dép Đón Lộc', s2: 'DỌN NHÀ TẤT NIÊN' },
          anMung: { say: 'Nợ năm cũ trả hết mới được ăn Tết!', k: 'thiep', go: 'rain', cs: ['#ffd23c', '#c9202f', '#ff9ac8'] }
        }
      }),
      // Đi biển: bán nước dừa. Chỉ đổi hình và tên chiêu
      wearing('Nước Dừa Bãi Biển', '#3fa86a', '#e8d9b0', {
        sl: '#eec1a0',
        fore: '#eec1a0',
        cang: '#eec1a0',
        nk: 'crew',
        btn: 0,
        pt: ['stripe', '#3fa86a', '#ffffff', '#ffd23c'],
        ps: 0,
        pl: 0,
        tapDe: '#e8d9b0',
        shoe: '#ff9a3c',
        hat: 'rom',
        tach: '#3fa86a',
        quat: 0,
        chieu: {
          col: '#7fd88a',
          mau: ['#7fd88a', '#ffffff', '#ffd23c'],
                    ten: { sp: 'Rót Nước Dừa', un: 'Đổ Đá Bãi Cát', su: 'HOÁ ĐƠN TIỀN GHẾ BỐ', ti: 'Trả Tiền Dừa Đây!', kh: 'Vỗ Dép Lào', s2: 'DẸP GHẾ BỐ' },
          anMung: { say: 'Ghế bố tính theo giờ nha cưng!', k: 'dep', go: 'orbit', cs: ['#7fd88a', '#ffffff', '#ffd23c'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Hết bao nhiêu cô ghi sổ nhé!', k: 'dep', go: 'rain', p: ['cheer', 'point', 26], hop: 0.2,
      cs: ['#e0975a', '#3f9c8a', '#fff0c8']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
