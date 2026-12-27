// Mon: Cân bằng – dễ chơi. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'moon', name: 'Mon', tag: 'Cân bằng – dễ chơi', hp: 1055, walk: 4.4, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Khiên Xích Nguyệt', dien: 'moon-sp', s: 14, a: 8, r: 19, pose: 'whip', lv: 3,
        box: [-150, 60, 380, 190], dmg: 80, stun: 22, bl: 15, push: 12
      },
      // dội đạn: hộp cao hơn người để đạn rơi từ trên cũng không lọt. rng [0,0]: máy chỉ bật khi thấy đạn
      un: {
        name: 'Khiên Nguyệt', dien: 'moon-un', s: 4, a: 22, r: 16, cd: 100, pose: 'guard', lv: 3, reflect: 1,
        box: [-40, 0, 185, 310], dmg: 50, stun: 22, bl: 14, push: 16, rng: [0, 0]
      },
      su: {
        name: 'ĐẠI KHIÊN NGUYỆT', dien: 'moon-su', s: 10, a: 34, r: 24, pose: 'guard', lv: 4, reflect: 1, vx: 6,
        box: [-200, 0, 470, 310], n: 4, gap: 9, dmg: 66, stun: 28, bl: 16, push: 5, kd: 1
      },
      ti: {
        name: 'Lướt Khiên', dien: 'moon-ti', s: 10, a: 16, r: 20, cd: 60, pose: 'ckick', lv: 3, low: 1, vx: 14,
        box: [0, 0, 135, 70], dmg: 70, stun: 22, bl: 14, push: 6, lift: 1, rng: [110, 280]
      },
      kh: {
        name: 'Vòng Khiên Bay', dien: 'moon-kh', s: 8, a: 16, r: 20, cd: 65, pose: 'spin', lv: 3, air: 1, high: 1,
        reflect: 1, lao: { at: 8, vx: 5, vy: 9 }, box: [-125, 10, 250, 190], n: 2, gap: 8, dmg: 48, stun: 22,
        bl: 14, push: 8, kd: 1, rng: [0, 180]
      },
      s2: {
        name: 'GƯƠNG TRĂNG PHẢN CHIẾU', dien: 'moon-s2', s: 18, a: 49, r: 24, pose: 'guard', lv: 4, reflect: 1,
        box: [20, 40, 680, 200], n: 7, gap: 7, dmg: 47, stun: 26, bl: 14, push: 3, kd: 1, rng: [0, 650]
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      // Nhịp khiên: cú nào cũng phải qua đủ một nhịp (cho) rồi mới nối, đập khiên rất nặng
      punch: { P: 'a2', K: 'q2' }, kick: { P: 'k2' },
      a2: st('cross', 8, 4, 18, [15, 100, 122, 85], 38, 22, 4, { cho: 15, nx: { K: 'a3' } }),
      q2: st('high', 8, 4, 18, [10, 80, 132, 115], 46, 22, 4, { lv: 2, cho: 15 }),
      a3: st('guard', 10, 4, 22, [10, 30, 145, 170], 86, 24, 21, Object.assign({ vx: 8, dien: 'moon-n1' }, END)),
      k2: st('cross', 8, 4, 18, [15, 100, 125, 85], 30, 22, 3, { cho: 15, nx: { P: 'k3' }, dien: 'moon-n2' }),
      k3: st('guard', 8, 4, 18, [10, 60, 130, 140], 32, 22, 3, { lv: 2, cho: 15, nx: { K: 'u1' }, dien: 'moon-n2' }),
      u1: st('upper', 8, 4, 19, [5, 60, 125, 175], 36, 22, 3, UP({ P: 'j1' })),
      j1: air('high', 7, { K: 'je' }),
      je: Object.assign(fin('guard'), { s: 9, dmg: 68, push: 18, dien: 'moon-n3' })
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Trăng Lưỡi Liềm', 'PPK', 'a3', 'Hai nhịp đều rồi đập khiên, hất đối thủ văng xa.'],
      ['Trăng Lên', 'KPS', 'k2', 'Đá, đấm theo nhịp rồi quăng khiên bằng CHIÊU.'],
      ['Trăng Hộ Thể', 'PKX', undefined, 'Đấm, đá rồi SIÊU. Cần đầy NỘ.'],
      ['Sáu Tuần Trăng', 'KPPKPK', 'je', 'Mở bằng đá, giữ nhịp đều: hai cú khiên, hất lên rồi đập khiên trên không.'],
      ['Trăng Tròn', 'KPPKPS', undefined, 'Mở bằng đá, hất lên ở nút thứ tư rồi bồi CHIÊU.'],
      ['Nguyệt Thực', 'KPPKPX', undefined, 'Mở bằng đá, hất lên rồi SIÊU. Cần đầy NỘ.']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Võ sĩ khiên: đoán đúng lúc đối thủ bắn thì dội đạn ngược lại, áp sát bằng cú lướt khiên quét chân. Đòn nối đánh theo nhịp đều như gõ khiên: bấm dồn cũng được nhớ, nhưng đòn chỉ ra đúng nhịp; chuỗi dài mở bằng ĐÁ.',
      gap: { sp: 200, un: 420, su: 260, ti: 210, kh: 170, s2: 420 },
      sp: 'Quăng khiên buộc xích trăng một vòng qua đầu, đập trúng cả phía sau lẫn phía trước và trên cao.',
      un: 'Dựng khiên trước mặt: đạn bay tới bị dội ngược về người bắn, ai đứng sát thì bị khiên hất ra. Không chặn được Quật.',
      su: 'Khiên phình thành vòm trăng khổng lồ lăn tới, dội mọi viên đạn, đánh 4 lần, lần cuối đánh ngã.',
      ti: 'Đạp lên khiên lướt sát sàn, hất chân đối thủ lên để đánh tiếp. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì bật cao thêm, hai chiếc khiên xoay quanh người quét trúng và dội đạn. Phải đứng mới đỡ được.',
      s2: 'Giơ khiên làm gương hứng ánh trăng rồi phản ra một luồng sáng dài, đánh 7 lần, lần cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#ff4a4f', skin: '#ecba92', hair: '#5a3422', top: '#d3222e', sl: '#d3222e', fore: '#ecba92',
      leg: '#2b3350', shoe: '#f4f6fb', kinh: ['vuong', '#c42a36'],
      toc: 'bong', ao: 'trang', tayNgan: 1, tayV: 1,
      mat: { iris: '#b8482c', to: 1, may: 1.2, xech: 0.16 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Quần kẻ ở nhà', '#1f2a44', '#8f2432', {
        nk: 'crew', nkc: '#162036', pl: ['plaid', '#8f2432', '#1b2748', '#f0e6e0']
      }),
      // Noel: Thiên Thần Tuyết. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#bfe3ff', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 0, haoQuang: '#ffd84a', canh: ['#ffffff', '#8fdcff'], leg: '#bfe3ff',
        chieu: {
          col: '#a8c8ff', mau: ['#ffffff', '#a8c8ff', '#ffd84a'],
          ten: {
            sp: 'Xích Chuông Tuyết', un: 'Khiên Hào Quang', su: 'VÒM HÀO QUANG',
            ti: 'Ván Trượt Tuyết', kh: 'Vòng Nguyệt Quế Xoay', s2: 'GƯƠNG SAO BETHLEHEM'
          },
          anMung: { say: 'Giáng sinh hoà bình nhé mọi người!', k: 'bongtuyet', go: 'rain', cs: ['#ffffff', '#a8c8ff', '#ffd84a'] }
        }
      }),
      // Trang phục đặc biệt: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('Băng Thần', '#dcefff', '#2a4674', {
        sl: '#ffffff', nk: 'turtle', nkc: '#8fc7f0', shoe: '#c4dcf2', hair: '#dfe9f7',
        kinh: ['vuong', '#5a9fd6'], pr: '#4fb0ee', mien: '#8fe0ff', choang: '#2f62ab', truong: '#8fe0ff',
        chieu: {
          col: '#8fdcff', manh: 'bangvo', mau: ['#ffffff', '#8fdcff', '#4fa8f0'],
          ten: { sp: 'Xích Khiên Băng', un: 'Khiên Hoa Tuyết', su: 'VÒM BĂNG VĨNH CỬU',
            ti: 'Lướt Khiên Băng', kh: 'Lốc Khiên Tuyết', s2: 'GƯƠNG BĂNG CỰC QUANG'
          },
          moTa: {
            sp: 'Quăng khiên băng buộc xích một vòng qua đầu, đập trúng cả trước, sau và trên cao.',
            un: 'Dựng khiên hoa tuyết: đạn bay tới bị dội ngược lại, ai đứng sát thì bị hất ra. Không chặn được Quật.',
            su: 'Vòm băng khổng lồ lăn tới, dội mọi viên đạn, đánh 4 lần, lần cuối đánh ngã.',
            ti: 'Đạp lên khiên băng lướt sát sàn, hất chân đối thủ lên. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì bật cao thêm, hai khiên băng xoay quanh người quét trúng và dội đạn.',
            s2: 'Khiên băng hứng ánh trăng rồi phản ra luồng cực quang dài, đánh 7 lần, lần cuối đánh ngã.'
          },
          anMung: { p: ['guard', 'point', 46], hop: 0, spin: 0, bay: 0.5, fx: 'bangthan',
            say: 'Mùa đông đã đến!', k: 'saobang', go: 'orbit', cs: ['#8fdcff', '#ffffff', '#4fa8f0']
          }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Luffy', '#d3222e', '#2f5fae', {
        fore: '#d3222e', cang: '#f3c9a0', skin: '#f3c9a0', shoe: '#c9a05c', hair: '#17131a', kinh: 0, nk: 'ko', nkc: '#a81822',
        hoNguc: 1, seoX: 1, that: '#ffd23c', longQuan: '#f4f6fb', hat: 'rom', seo: 'ma',
        mat: { kieu: 'tron', may: 0.7, xech: 0.05, cuoi: 1 },
        chieu: {
          col: '#ff4a4f', mau: ['#ffe04a', '#ff4a4f', '#ffffff'],
          ten: {
            sp: 'Gomu Gomu no Muchi', un: 'Gomu Gomu no Fuusen', su: 'GIGANT FUUSEN',
            ti: 'Gomu Gomu no Sori', kh: 'Gomu Gomu no Hanabi', s2: 'GOMU GOMU NO BAZOOKA'
          },
          moTa: {
            sp: 'Quăng cánh tay cao su một vòng qua đầu, quật trúng cả trước, sau và trên cao.',
            un: 'Phồng người như bong bóng: đạn bay tới bị dội ngược lại, ai đứng sát thì bị hất ra. Không chặn được Quật.',
            su: 'Quả bóng cao su khổng lồ lăn tới, dội mọi viên đạn, đánh 4 lần, lần cuối đánh ngã.',
            ti: 'Lướt sát sàn như xe trượt, hất chân đối thủ lên. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì bật cao thêm và xoay tay quanh người, quét trúng và dội đạn.',
            s2: 'Tung luồng chưởng cao su dài, đánh 7 lần, lần cuối đánh ngã.'
          },
          anMung: { say: 'Tôi sẽ trở thành Vua Hải Tặc!', k: 'namdam', go: 'orbit', cs: ['#ffe04a', '#ff4a4f', '#ffffff'] }
        }
      }),
      wearing('Tết: Áo Dài Đỏ', '#c8161d', '#f4ead0', {
        nk: 'turtle', nkc: '#ffd23c', btn: 1, shoe: '#3a1418', haoQuang: '#ffd23c', tuiQua: '#d3222e',
        chieu: {
          col: '#ffd23c', mau: ['#ffd23c', '#ff4a4f', '#ffffff'],
          ten: {
            sp: 'Xích Mâm Đồng', un: 'Khiên Bánh Chưng', su: 'ĐẠI LỘC TỚI NHÀ',
            ti: 'Lướt Xông Đất', kh: 'Mâm Quả Xoay', s2: 'GƯƠNG LỘC ĐẦU NĂM'
          },
          anMung: { say: 'Năm mới hoà bình, lì xì đâu?', k: 'thiep', go: 'rain', cs: ['#ffd23c', '#ff4a4f', '#ffffff'] }
        }
      }),
      wearing('Đi Biển: Cứu Hộ', '#ffb02e', '#e0362e', {
        sl: '#ecba92', fore: '#ecba92', cang: '#ecba92', shoe: '#2f8fd8', nk: 'crew', nkc: '#e0362e', kinhTran: '#3fb8e8', chu: ['CỨU', 'HỘ', '#e0362e'],
        chieu: {
          col: '#3fb8e8', mau: ['#3fb8e8', '#ffffff', '#ffb02e'],
          ten: {
            sp: 'Quăng Phao Dây', un: 'Phao Cứu Sinh', su: 'SÓNG THẦN CUỐN TỚI',
            ti: 'Lướt Ván Sóng', kh: 'Nhảy Cứu Hộ', s2: 'GƯƠNG BIỂN NẮNG'
          },
          anMung: { say: 'Tắm biển hoà bình nhé, đừng ra xa!', k: 'nuoc', go: 'fount', cs: ['#3fb8e8', '#ffffff', '#ffb02e'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Hoà bình nhé!', k: 'vee', go: 'fount', p: ['vsign', 'cheer', 30], hop: 0.15, up: 1,
      cs: ['#ff4a4f', '#ffe2c8', '#ffd84a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
