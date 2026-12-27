// Mon: Cân bằng – dễ chơi. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'moon', name: 'Mon', tag: 'Cân bằng – dễ chơi', hp: 1000, walk: 4.4, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Sóng chữ V', s: 13, a: 1, r: 23, pose: 'vsign', lv: 3,
        spawn: [{ at: 12, k: 'vee', x: 80, y: 150, vx: 10, w: 62, h: 70, dmg: 70, stun: 21, bl: 15, push: 9 }]
      },
      un: { name: 'Khiên Nguyệt', s: 4, a: 20, r: 26, cd: 150, pose: 'guard', lv: 3, ctr: 1, rng: [0, 0] },
      su: {
        name: 'DOUBLE PEACE', s: 10, a: 34, r: 24, pose: 'vsign', lv: 4,
        spawn: [0, 1].map(i => ({
          at: 12 + i * 18,
          k: 'bigvee', x: 90, y: 130, vx: 12, w: 130, h: 180, dmg: 58, stun: 28, bl: 16, push: 5, n: 3,
          gap: 6, kd: i, big: 1
        }))
      },
      ti: {
        name: 'Gót Trăng Khuyết', s: 11, a: 10, r: 20, cd: 60, pose: 'axe', lv: 3, high: 1, vx: 13,
        box: [0, 30, 130, 200], dmg: 84, stun: 22, bl: 14, push: 9, kd: 1, rng: [120, 250]
      },
      kh: {
        name: 'Trăng Rơi', s: 9, a: 1, r: 24, cd: 65, pose: 'slash', lv: 3, air: 1, rng: [140, 380],
        spawn: [
          {
            at: 10, k: 'trang', theo: 1, x: 60, y: 110, vx: 11, vy: -7, w: 80, h: 80, dmg: 72, stun: 21, bl: 14,
            push: 8
          }
        ]
      },
      s2: {
        name: 'ĐÊM TRĂNG VỠ', s: 10, a: 52, r: 20, pose: 'cheer', lv: 4, rng: [0, 650],
        spawn: [0, 1, 2, 3, 4, 5, 6].map(i => ({
          at: 10 + i * 7,
          k: 'trang', aim: 1,
          x: [0, 80, -80, 40, -40, 60, 0][i],
          y: 540, vx: 0, vy: -16, w: 88, h: 90, dmg: 56, stun: 30, bl: 14, push: 1,
          kd: i === 6 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('cross', 6, 3, 12, [15, 100, 118, 80], 36, 19, 5, { nx: { K: 'a3' } }),
      a3: st('high', 8, 4, 20, [10, 80, 135, 110], 60, 22, 11, END),
      b2: st('upper', 7, 4, 20, [5, 80, 115, 150], 40, 21, 3, UP({ K: 'j1' })),
      j1: air('high', 7, { P: 'j2' }),
      j2: air('cross', 6, { K: 'j3' }),
      j3: air('knee', 6, { K: 'je' }),
      je: fin('high')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Trăng Lưỡi Liềm', 'PPK', 'a3'],
      ['Trăng Lên', 'PKPS', 'b2'],
      ['Hai Lần Hoà Bình', 'PKX'],
      ['Bảy Tuần Trăng', 'PKPKPKK', 'je'],
      ['Trăng Tròn', 'PKPKPKS'],
      ['Nguyệt Thực', 'PKPKPKX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Không quá mạnh hay yếu ở điểm nào, hợp người mới. Đoán đúng lúc đối thủ đánh để phản đòn.',
      gap: { sp: 380, un: 120, su: 380, ti: 210, kh: 260, s2: 350 }, sp: 'Bắn sóng hình chữ V về phía trước.',
      un: 'Thủ thế: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
      su: 'Bắn hai chữ V khổng lồ, mỗi chữ trúng tối đa 3 lần.',
      ti: 'Bước dài rồi bổ gót chân từ trên xuống. Phải đứng mới đỡ được.',
      kh: 'Đang nhảy thì chém ra một vầng trăng khuyết bay chéo xuống.',
      s2: 'Bảy mảnh trăng vỡ rơi xuống quanh đối thủ, mảnh cuối đánh ngã.'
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
          col: '#a8c8ff', mau: ['#ffffff', '#a8c8ff', '#ffd84a'], dan: { vee: 'bongtuyet', bigvee: 'caythong', trang: 'saobac' },
          ten: {
            sp: 'Sóng Bông Tuyết', un: 'Khiên Hào Quang', su: 'CÂY THÔNG HOÀ BÌNH',
            ti: 'Gót Sao Giáng Sinh', kh: 'Sao Đỉnh Thông Rơi', s2: 'ĐÊM SAO BETHLEHEM'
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
          dan: { vee: 'saobang', bigvee: 'vuongmien', trang: 'saobang' },
          ten: { sp: 'Sao Băng Giá', un: 'Khiên Hoa Tuyết', su: 'VƯƠNG MIỆN ĐÊM ĐÔNG',
            ti: 'Gót Băng Nứt', kh: 'Sao Băng Rơi', s2: 'BÃO SAO BĂNG'
          },
          moTa: {
            sp: 'Phóng một ngôi sao băng xoay tròn về phía trước.',
            un: 'Dựng khiên hoa tuyết: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
            su: 'Gọi hai vương miện băng khổng lồ, mỗi cái trúng tối đa 3 lần.',
            ti: 'Bước dài rồi bổ gót chân phủ băng từ trên xuống. Phải đứng mới đỡ được.',
            kh: 'Đang nhảy thì phóng một ngôi sao băng bay chéo xuống.',
            s2: 'Bảy ngôi sao băng rơi xuống quanh đối thủ, ngôi cuối đánh ngã.'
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
          col: '#ff4a4f', mau: ['#ffe04a', '#ff4a4f', '#ffffff'], dan: { vee: 'namdam', bigvee: 'namdam', trang: 'namdam' },
          ten: {
            sp: 'Gomu Gomu no Pistol', un: 'Haki Vũ Trang', su: 'GOMU GOMU NO ELEPHANT GUN',
            ti: 'Gomu Gomu no Ono', kh: 'Gomu Gomu no Rifle', s2: 'GOMU GOMU NO STORM'
          },
          moTa: {
            sp: 'Phóng nắm đấm cao su bay thẳng về phía trước.',
            un: 'Gồng Haki: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
            su: 'Tung hai nắm đấm khổng lồ, mỗi cái trúng tối đa 3 lần.',
            ti: 'Kéo dài chân rồi bổ gót từ trên xuống. Phải đứng mới đỡ được.',
            kh: 'Đang nhảy thì phóng nắm đấm chéo xuống.',
            s2: 'Bảy nắm đấm trút xuống như bão, nắm cuối đánh ngã.'
          },
          anMung: { say: 'Tôi sẽ trở thành Vua Hải Tặc!', k: 'namdam', go: 'orbit', cs: ['#ffe04a', '#ff4a4f', '#ffffff'] }
        }
      }),
      wearing('Tết: Áo Dài Đỏ', '#c8161d', '#f4ead0', {
        nk: 'turtle', nkc: '#ffd23c', btn: 1, shoe: '#3a1418', haoQuang: '#ffd23c', tuiQua: '#d3222e',
        chieu: {
          col: '#ffd23c', mau: ['#ffd23c', '#ff4a4f', '#ffffff'], dan: { vee: 'quachau', bigvee: 'hopbatngo', trang: 'thiep' },
          ten: {
            sp: 'Lì Xì Bay', un: 'Khiên Bánh Chưng', su: 'ĐẠI LỘC TỚI NHÀ',
            ti: 'Gót Xông Đất', kh: 'Lộc Trời Rơi', s2: 'MƯA LÌ XÌ'
          },
          anMung: { say: 'Năm mới hoà bình, lì xì đâu?', k: 'thiep', go: 'rain', cs: ['#ffd23c', '#ff4a4f', '#ffffff'] }
        }
      }),
      wearing('Đi Biển: Cứu Hộ', '#ffb02e', '#e0362e', {
        sl: '#ecba92', fore: '#ecba92', cang: '#ecba92', shoe: '#2f8fd8', nk: 'crew', nkc: '#e0362e', kinhTran: '#3fb8e8', chu: ['CỨU', 'HỘ', '#e0362e'],
        chieu: {
          col: '#3fb8e8', mau: ['#3fb8e8', '#ffffff', '#ffb02e'], dan: { vee: 'nuoc', bigvee: 'nuoc', trang: 'trang' },
          ten: {
            sp: 'Súng Nước', un: 'Phao Cứu Sinh', su: 'SÓNG THẦN HAI LỚP',
            ti: 'Gót Lướt Sóng', kh: 'Nhảy Cứu Hộ', s2: 'MƯA BÃO BIỂN'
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
