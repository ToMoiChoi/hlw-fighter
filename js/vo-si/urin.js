// Urin: Ném quà – gài bẫy. Toàn bộ dữ liệu của võ sĩ này; bảng chú giải tên viết tắt ở đầu js/luat/so-lieu.js.
(function (G) {
  const { them, st, air, fin, END, UP, wearing, noel } = G.VoSi;
  them({
    // Chỉ số và sáu chiêu: sp chiêu thường, un độc nhất (Ngồi + Chiêu), su siêu,
    // ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 siêu thứ hai (Ngồi + Siêu)
    chiSo: {
      id: 'urin', name: 'Urin', tag: 'Ném quà – gài bẫy', hp: 1000, walk: 4.2, jump: 17, pow: 1, reach: 1.02,
      sp: {
        name: 'Quà Nảy', s: 13, a: 1, r: 21, pose: 'toss', lv: 3,
        spawn: [
          {
            at: 13, k: 'gift', x: 80, y: 150, vx: 10, vy: 3, g: 0.5, bn: 1, w: 62, h: 62, dmg: 74, stun: 21,
            bl: 15, push: 8
          }
        ]
      },
      un: {
        name: 'Hộp Quà Lò Xo', s: 12, a: 1, r: 17, cd: 170, pose: 'slam', lv: 3, rng: [170, 520],
        spawn: [
          {
            at: 12, k: 'trap', x: 120, y: 30, vx: 0, w: 74, h: 60, dmg: 52, stun: 30, bl: 14, push: 3,
            lift: 1, wait: 14, life: 200
          }
        ]
      },
      su: {
        name: 'QUÀ KHỔNG LỒ', s: 8, a: 42, r: 20, pose: 'cheer', lv: 4,
        spawn: [
          {
            at: 8, k: 'bigbox', aim: 1, x: 0, y: 430, vx: 0, vy: -24, land: 1, w: 250, h: 230, dmg: 64,
            stun: 30, bl: 16, push: 2, n: 5, gap: 6, life: 75, kd: 1, big: 1
          }
        ]
      },
      ti: {
        name: 'Quà Lăn Sát Đất', s: 14, a: 1, r: 23, cd: 70, pose: 'slam', lv: 3, rng: [200, 560],
        spawn: [
          {
            at: 14, k: 'gift', x: 90, y: 38, vx: 13, w: 66, h: 66, dmg: 72, stun: 21, bl: 14, push: 8, low: 1, kd: 1,
            life: 60
          }
        ]
      },
      kh: {
        name: 'Quà Rơi Trúng Đầu', s: 9, a: 1, r: 25, cd: 65, pose: 'toss', lv: 3, air: 1, rng: [40, 230],
        spawn: [
          {
            at: 10, k: 'gift', theo: 1, x: 40, y: 60, vx: 6, vy: -3, g: 0.6, bn: 1, w: 70, h: 70, dmg: 72,
            stun: 22, bl: 14, push: 6
          }
        ]
      },
      s2: {
        name: 'BÃO QUÀ GIAO GẤP', s: 9, a: 56, r: 20, pose: 'cheer', lv: 4, rng: [0, 650],
        spawn: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({
          at: 10 + i * 7,
          k: 'gift', aim: 1,
          x: [0, 90, -90, 40, -40, 70, -70, 0][i],
          y: 550, vx: 0, vy: -17, w: 88, h: 88, dmg: 52, stun: 30, bl: 14, push: 1,
          kd: i === 7 ? 1 : 0,
          big: 1
        }))
      }
    },

    // Đòn nối. punch/kick: bấm gì tiếp theo; a, b: chuỗi mặt đất; u: hất tung; j: trên không
    donNoi: {
      punch: { P: 'a2' }, kick: { P: 'b2' },
      a2: st('hook', 6, 3, 12, [10, 100, 118, 80], 37, 19, 4, { nx: { K: 'a3' } }),
      a3: st('knee', 8, 4, 21, [10, 70, 125, 120], 62, 22, 13, END),
      b2: st('upper', 7, 4, 20, [5, 80, 118, 150], 41, 21, 3, UP({ K: 'j1' })),
      j1: air('knee', 6, { P: 'j2' }),
      j2: air('hook', 6, { P: 'j3' }),
      j3: air('cross', 6, { K: 'je' }),
      je: fin('slam')
    },

    // [tên, phím, đòn mang tên]. P đấm, K đá, S chiêu, D ngồi + chiêu, X siêu
    combo: [
      ['Gói Quà Vội', 'PPK', 'a3'],
      ['Thắt Nơ', 'PKPS', 'b2'],
      ['Bóc Quà Sớm', 'PPX'],
      ['Bảy Lớp Giấy Gói', 'PKPKPPK', 'je'],
      ['Quà Chuyển Phát', 'PKPKPPS'],
      ['Đêm Mở Quà', 'PKPKPPX']
    ],

    // Lời mô tả ở màn Thông tin võ sĩ; gap = khoảng cách khi diễn thử
    moTa: {
      how: 'Đặt hộp quà lò xo giữ đất, rồi ném quà ép đối thủ bước vào bẫy. Bẫy bật lên thì chạy tới đánh tiếp trên không.',
      gap: { sp: 380, un: 120, su: 380, ti: 360, kh: 130, s2: 360 }, sp: 'Ném hộp quà bay cong, chạm đất thì nảy lên một lần.',
      un: 'Đặt hộp quà lò xo trước mặt trong khoảng 3 giây. Ai chạm vào sẽ bị hất tung.',
      su: 'Hộp quà khổng lồ rơi xuống đầu đối thủ, đánh 5 lần.',
      ti: 'Đẩy hộp quà lăn sát đất. Phải ngồi mới đỡ được.',
      kh: 'Đang nhảy thì thả hộp quà xuống, chạm đất còn nảy thêm một lần.',
      s2: 'Tám hộp quà giao gấp rơi như mưa quanh đối thủ, hộp cuối đánh ngã.'
    },

    // Màu và kiểu trang phục gốc
    hinh: {
      col: '#7fd06a', skin: '#f3c9ab', hair: '#1d161c', fit: 1, top: '#f7b8cb', sl: '#f7b8cb',
      fore: '#f7b8cb', leg: '#8d8a96', shoe: '#f4f6fb', nk: 'crew', nkc: '#e58fab', pr: '#f08a2c',
      kinh: ['tron', '#8a5a4a'], bui: '#e2475f',
      toc: 'reDai',
      mat: { iris: '#7a52c0', to: 1.12, mi: 1, may: 0.75, xech: 0.06, ma: 1 }
    },

    // Trang phục chọn thêm
    trangPhuc: [
      wearing('Hoodie oải hương', '#8f7fd0', '#4a4658', { nk: 'hood', nkc: '#7a6abb' }),
      // Noel: Yêu Tinh Gói Quà. Đổi hình và tên chiêu, sát thương và tầm đánh giữ nguyên
      noel('#7ac143', {
        nk: 'crew', pt: null, ps: 0, pl: 0, btn: 0, santa: 0, hat: 'yeutinh', hopLung: '#8a4fd0', shoe: '#d3222e',
        chieu: {
          col: '#9be04a', mau: ['#9be04a', '#8a4fd0', '#d3222e'], dan: { trap: 'hopbatngo' },
          ten: {
            sp: 'Bánh Gừng Nảy', un: 'Cây Thông Lò Xo', su: 'QUÀ ĐÊM THÁNH',
            ti: 'Bánh Gừng Lăn', kh: 'Bánh Rơi Trúng Đầu', s2: 'BÃO BÁNH GỪNG'
          },
          anMung: { say: 'Đứa nào ngoan mới có bánh!', k: 'hopbatngo', go: 'fount', cs: ['#9be04a', '#8a4fd0', '#d3222e'] }
        }
      }),
      // Nhân vật One Piece: đổi hình và tên chiêu, sát thương và tầm đánh vẫn như thường
      wearing('☠️ Nico Robin', '#5a4fc0', '#f0c4a4', {
        skin: '#f0c4a4', sl: '#f0c4a4', fore: '#f0c4a4', cang: '#f0c4a4', shoe: '#4a3a8a', hair: '#1b1826', kinh: 0, bui: 0,
        nk: 'collar', nkc: '#ffd23c', that: '#ffd23c', vayN: ['#ff9ac0', 0.66], kinhTran: '#ff9a3c',
        mat: { iris: '#3f7fd0', to: 1, mi: 1, may: 0.7, xech: 0.18 },
        chieu: {
          col: '#d48bff', mau: ['#ff8fb4', '#d48bff', '#ffffff'], dan: { gift: 'bantay', trap: 'bantay', bigbox: 'chanto' },
          ten: {
            sp: 'Seis Fleur', un: 'Hana Hana: Vườn Tay', su: 'GIGANTESCO MANO: STOMP',
            ti: 'Ocho Fleur: Quét Chân', kh: 'Veinte Fleur', s2: 'CIEN FLEUR: MƯA TAY'
          },
          moTa: {
            sp: 'Ném bàn tay hoa bay cong, chạm đất thì nảy lên một lần.',
            un: 'Mọc bàn tay từ mặt sàn, chờ khoảng 3 giây. Ai bước vào sẽ bị hất tung.',
            su: 'Bàn chân khổng lồ mọc từ trên trời giẫm xuống đầu đối thủ, đánh 5 lần.',
            ti: 'Cho bàn tay lăn sát đất quét chân. Phải ngồi mới đỡ được.',
            kh: 'Đang nhảy thì thả bàn tay xuống, chạm đất còn nảy thêm một lần.',
            s2: 'Tám bàn tay rơi như mưa cánh hoa quanh đối thủ, bàn cuối đánh ngã.'
          },
          anMung: { say: 'Fufufu. Lịch sử sẽ nhớ trận này.', k: 'bantay', go: 'orbit', cs: ['#ff8fb4', '#d48bff', '#ffffff'] }
        }
      }),
      // Tết: áo dài đỏ, bao lì xì. Chỉ đổi hình và tên chiêu
      wearing('Tết Lì Xì', '#d3222e', '#f4ead8', {
        sl: '#d3222e',
        fore: '#d3222e',
        nk: 'turtle',
        nkc: '#ffd23c',
        shoe: '#ffd23c',
        pt: null,
        ps: 0,
        pl: 0,
        vayN: ['#d3222e', 0.66, '#ffd23c'],
        tiara: '#ffd23c',
        chieu: {
          col: '#ffd23c',
          mau: ['#ffd23c', '#d3222e', '#ffffff'],
          dan: { gift: 'thiep', trap: 'hopbatngo', bigbox: 'hopbatngo' },
          ten: { sp: 'Ném Lì Xì', un: 'Bánh Chưng Gài Bẫy', su: 'LỘC RƠI ĐẦY ĐẦU', ti: 'Lăn Phong Bao', kh: 'Rải Lộc', s2: 'MƯA LÌ XÌ' },
          anMung: { say: 'Mừng tuổi nè, mở ra đi!', k: 'thiep', go: 'rain', cs: ['#ffd23c', '#d3222e', '#ffffff'] }
        }
      }),
      // Đi biển: mũ rơm, áo phao. Chỉ đổi hình và tên chiêu
      wearing('Tiệc Bãi Biển', '#2fb5c4', '#f2c9a8', {
        sl: '#f2c9a8',
        fore: '#f2c9a8',
        cang: '#f2c9a8',
        shoe: '#ff9a3c',
        hat: 'rom',
        bui: 0,
        pt: ['stripe', '#2fb5c4', '#ffffff', '#ff8fb4'],
        ps: 0,
        pl: 0,
        vayN: ['#ff8fb4', 0.4, '#ffffff'],
        vongLa: 1,
        chieu: {
          col: '#4fd0e0',
          mau: ['#4fd0e0', '#ff8fb4', '#ffffff'],
          dan: { gift: 'ball' },
          ten: { sp: 'Chuyền Bóng Biển', un: 'Hộp Cát Bất Ngờ', su: 'RƯƠNG KHO BÁU', ti: 'Lăn Phao', kh: 'Đập Bóng Trên Lưới', s2: 'MƯA BÓNG CHUYỀN' },
          anMung: { say: 'Ai thua đi lấy nước dừa!', k: 'ball', go: 'fount', cs: ['#4fd0e0', '#ff8fb4', '#ffffff'] }
        }
      })
    ],

    // Ăn mừng khi thắng
    anMung: {
      say: 'Ai cũng có quà!', k: 'gift', go: 'rain', p: ['cheer', 'toss', 24], hop: 0.3,
      cs: ['#e2475f', '#ffd84a', '#3f9c5a']
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
