// Vẽ: nhân vật hoạt hình viền đậm bằng khung xương + sân đấu + HUD + hiệu ứng.
(function (G) {
  const { Sim } = G,
    { CH, WORLD } = Sim,
    W = 1280,
    H = 720,
    FLOOR = 640,
    INK = '#1b1020',
    TAU = Math.PI * 2;
  const LOOK = {
    daxay: {
      col: '#2f8fe8', skin: '#f0c09a', hair: '#2a1a1c', top: '#2f8fe8', sl: '#f4f6fb', fore: '#f0c09a',
      leg: '#34405e', shoe: '#f4f6fb'
    },
    vit: {
      col: '#8d7bff', skin: '#eec19d', hair: '#191420', top: '#2a2536', sl: '#f0eef4', fore: '#eec19d',
      leg: '#211d2c', shoe: '#3b3450'
    },
    nhatminh: {
      col: '#ff8fb4', skin: '#f6cdb0', hair: '#43271f', top: '#a9c8ec', sl: '#a9c8ec', fore: '#f6cdb0',
      leg: '#23222f', shoe: '#5a3528', skirt: '#23222f'
    },
    namtuan: {
      col: '#4fe0d0', skin: '#e9b78f', hair: '#17141c', top: '#f3f5fa', sl: '#f3f5fa', fore: '#f3f5fa',
      leg: '#39425a', shoe: '#1f2230', coat: 1
    },
    moon: {
      col: '#ff4a4f', skin: '#ecba92', hair: '#1a1418', top: '#d3222e', sl: '#d3222e', fore: '#ecba92',
      leg: '#2b3350', shoe: '#f4f6fb'
    },
    tiendao: {
      col: '#e2a33c', skin: '#efc09a', hair: '#141218', top: '#6d5a3c', sl: '#6d5a3c', fore: '#efc09a',
      leg: '#2d2a30', shoe: '#8a4b2a', bat: 1
    },
    linhdau: {
      col: '#c98a4e', skin: '#f5ccb0', hair: '#33201f', top: '#7c5836', sl: '#573a28', fore: '#573a28',
      leg: '#3b2f33', shoe: '#cdb193', skirt: '#4a3a3c'
    },
    pe: {
      col: '#ffd05c', skin: '#f3c6a6', hair: '#f0b95e', top: '#1f2440', sl: '#f7f1ea', fore: '#f7f1ea',
      leg: '#20202e', shoe: '#8c1f2b', skirt: '#b8242f'
    },
    urin: {
      col: '#ff9ec4', skin: '#f3c9ab', hair: '#1d161c', fit: 1, top: '#f7b8cb', sl: '#f7b8cb',
      fore: '#f7b8cb', leg: '#8d8a96', shoe: '#f4f6fb', nk: 'crew', nkc: '#e58fab', pr: '#f08a2c'
    },
    den: {
      col: '#8fa8d8', skin: '#f5ccb2', hair: '#5a2a26', fit: 1, top: '#c99aa8', sl: '#c99aa8',
      fore: '#c99aa8', leg: '#c99aa8', shoe: '#55525e', nk: 'collar', nkc: '#8094b8', btn: 1,
      pt: ['plaid', '#d3a3b0', '#7f93b8', '#f1e4e6'], ps: 1, pl: 1, pillow: 1, mask: '#5b6fa8'
    }
  };
  // Trang phục chọn thêm: chỉ đổi hình, không đụng luật đánh. fit = thân áo vẽ theo thông số thay cho bộ gốc
  // nk cổ áo (crew, turtle, hood, collar); pt hoạ tiết [kiểu, nền, sọc, chỉ], ps/pl = hoạ tiết cả tay/chân (pl có thể là hoạ tiết riêng); hat: santa | sung
  const wearing = (n, top, leg, o) =>
    Object.assign({ n, fit: 1, top, sl: top, fore: top, leg, shoe: '#f4f6fb', nk: 'crew' }, o);
  const noel = (top, o) =>
      wearing('Noel', top, top, Object.assign({ santa: 1, hat: 'santa', shoe: '#2a2028' }, o)),
    deer = (top, o) => noel(top, Object.assign({ hat: 'sung' }, o));
  const SKINS = {
    daxay: [wearing('Hoodie đua xe', '#b9bcc4', '#25232b', { nk: 'hood', nkc: '#a4a7b0' }), noel('#2467c4')],
    vit: [wearing('Áo len đêm', '#26304a', '#6f8fb8', { nk: 'crew', nkc: '#1b2338' }), noel('#4a3a8f')],
    nhatminh: [
      wearing('Cổ lọ quần kẻ', '#221f26', '#6b2737', {
        nk: 'turtle', nkc: '#f3eee6', pl: ['plaid', '#6b2737', '#2a1a26', '#d9b8a0']
      }),
      noel('#ee86ac')
    ],
    namtuan: [
      wearing('Áo len sinh viên', '#c9ccd2', '#7a2733', {
        nk: 'collar', nkc: '#24406e', pt: ['stripe', '#c9ccd2', '#24406e', '#f4f6fb']
      }),
      noel('#1f8f7d')
    ],
    moon: [
      wearing('Quần kẻ ở nhà', '#1f2a44', '#8f2432', {
        nk: 'crew', nkc: '#162036', pl: ['plaid', '#8f2432', '#1b2748', '#f0e6e0']
      }),
      noel('#d3222e')
    ],
    tiendao: [wearing('Hoodie xanh', '#27365e', '#7d9cc4', { nk: 'hood', nkc: '#1e2b4d' }), deer('#8a5a34')],
    linhdau: [
      wearing('Áo khoác sọc', '#f1ece2', '#efeae4', {
        nk: 'crew', nkc: '#5b6470', btn: 1, pt: ['stripe', '#f1ece2', '#5b6470', '#c9cdd2'], ps: 1
      }),
      deer('#b07a48')
    ],
    pe: [wearing('Áo len xanh lá', '#24503c', '#4a4a56', { nk: 'crew', nkc: '#1a3c2d' }), noel('#c9971f')],
    urin: [
      wearing('Hoodie oải hương', '#8f7fd0', '#4a4658', { nk: 'hood', nkc: '#7a6abb' }),
      noel('#d63a64')
    ],
    den: [
      wearing('Đồ ngủ sao đêm', '#33407a', '#33407a', {
        nk: 'collar', nkc: '#f0c65a', btn: 1, pt: null, ps: 0, pl: 0, pr: '#ffd84a'
      }),
      noel('#2f8a4c', { pt: null, ps: 0, pl: 0, btn: 0 })
    ]
  };
  const skin = [0, 0],
    looks = {},
    skins = ci => ['Gốc', ...SKINS[CH[ci].id].map(k => k.n)],
    dress = (a, b) => {
      skin[0] = a || 0;
      skin[1] = b || 0;
    };
  function lookOf(ci, sk) {
    const id = CH[ci].id,
      k = id + (sk || 0);
    return (
      looks[k] ||
      (looks[k] = Object.assign({}, LOOK[id], sk ? { pr: 0, mask: 0 } : null, sk ? SKINS[id][sk - 1] : null))
    );
  }
  // Các dáng, góc tính bằng radian (0 = thả thẳng xuống)
  //   t thân, F tay trước [bắp tay, cẳng tay], B tay sau, f chân trước [đùi, cẳng chân], b chân sau, rot xoay cả người
  const P = {
    idle: { t: 0.08, F: [0.45, 2.15], B: [0.95, 2.35], f: [0.34, -0.06], b: [-0.34, -0.6] },
    crouch: { t: 0.3, F: [0.6, 2.2], B: [1, 2.4], f: [1.35, -0.4], b: [0.35, -1.45] },
    jump: { t: 0.15, F: [0.9, 2], B: [-0.6, 0.6], f: [1.15, -0.45], b: [0.4, -0.95] },
    block: { t: -0.1, F: [1.15, 2.75], B: [1.35, 2.65], f: [0.3, -0.1], b: [-0.4, -0.6] },
    cblock: { t: 0.15, F: [1.15, 2.75], B: [1.35, 2.65], f: [1.35, -0.4], b: [0.35, -1.45] },
    hit: { t: -0.4, F: [-0.2, 0.7], B: [0.2, 1], f: [0.45, 0.1], b: [-0.2, -0.7] },
    knock: { t: -0.2, F: [2.2, 2.6], B: [1.6, 2], f: [0.9, 0.3], b: [0.3, -0.4], rot: -1.15 },
    down: { t: 0, F: [2.6, 2.8], B: [0.6, 0.4], f: [0.2, -0.1], b: [-0.1, -0.5], rot: -1.5 },
    win: { t: -0.05, F: [2.7, 2.95], B: [-2.7, -2.95], f: [0.25, 0], b: [-0.25, -0.1] },
    lose: { t: 0.5, F: [0.3, 0.6], B: [0.2, 0.4], f: [1.4, -0.3], b: [0.1, -1.6] },
    wind: { t: -0.15, F: [-0.7, 1.3], B: [1, 2.3], f: [0.4, 0], b: [-0.35, -0.6] },
    punch: { t: 0.28, F: [1.55, 1.57], B: [0.3, 2.3], f: [0.55, 0], b: [-0.55, -0.65] },
    kickw: { t: -0.15, F: [0.3, 2], B: [0.9, 2.3], f: [1.5, -0.2], b: [-0.1, -0.25] },
    kick: { t: -0.42, F: [-0.4, 0.8], B: [1, 2.3], f: [1.62, 1.6], b: [-0.1, -0.22] },
    cpunch: { t: 0.4, F: [1.45, 1.5], B: [0.8, 2.3], f: [1.35, -0.4], b: [0.35, -1.45] },
    ckick: { t: -0.1, F: [-0.4, 0.5], B: [0.8, 2.1], f: [1.32, 1.42], b: [0.5, -1.5] },
    jpunch: { t: 0.45, F: [1, 0.85], B: [-0.6, 0.6], f: [0.9, -0.7], b: [0.3, -1.1] },
    jkick: { t: -0.1, F: [-0.4, 0.6], B: [0.9, 2], f: [1.05, 0.95], b: [0.7, -1] },
    throw: { t: 0.35, F: [1.45, 1.6], B: [1.6, 1.8], f: [0.5, 0], b: [-0.5, -0.7] },
    cast: { t: 0.2, F: [1.5, 1.6], B: [1.4, 1.65], f: [0.6, 0], b: [-0.55, -0.65] },
    castw: { t: -0.15, F: [-0.6, 0.9], B: [-0.4, 1.1], f: [0.45, 0], b: [-0.4, -0.6] },
    point: { t: 0.05, F: [1.57, 1.57], B: [-0.3, -0.9], f: [0.4, 0], b: [-0.45, -0.5] },
    vsign: { t: 0.05, F: [1.9, 2.5], B: [-1.9, -2.5], f: [0.45, 0], b: [-0.45, -0.3] },
    cheer: { t: -0.1, F: [2.4, 2.9], B: [-2.4, -2.9], f: [0.35, 0], b: [-0.35, -0.2] },
    swingw: { t: -0.3, F: [-1.6, -2.4], B: [-1.2, -2.2], f: [0.5, 0], b: [-0.45, -0.5] },
    swing: { t: 0.3, F: [1.5, 1.6], B: [1.3, 1.6], f: [0.65, 0], b: [-0.6, -0.7] },
    dash: { t: 0.75, F: [-0.9, -1.1], B: [-0.7, -1], f: [0.9, -0.2], b: [-0.9, -1.2] },
    pounce: { t: 0.9, F: [1.9, 1.8], B: [1.6, 1.5], f: [-0.2, -0.9], b: [-0.7, -1.3] },
    whip: { t: 0.25, F: [1.65, 1.6], B: [-0.6, -0.2], f: [0.55, 0], b: [-0.55, -0.6] },
    slamw: { t: -0.2, F: [2.7, 2.9], B: [2.6, 2.8], f: [1.2, -0.7], b: [0.6, -1.2] },
    slam: { t: 0.75, F: [0.9, 0.5], B: [0.8, 0.4], f: [1.35, -0.4], b: [0.35, -1.45] },
    slashw: { t: -0.2, F: [2.5, 3.1], B: [0.8, 2.2], f: [0.5, 0], b: [-0.45, -0.5] },
    slash: { t: 0.5, F: [1.1, 0.8], B: [-0.8, -0.4], f: [0.75, 0], b: [-0.65, -0.8] },
    moonkick: { t: -0.75, F: [-0.9, -0.4], B: [-1.2, -0.8], f: [2.55, 2.5], b: [-0.15, -0.7] },
    toss: { t: 0.3, F: [2, 1.7], B: [-0.5, 0.2], f: [0.6, 0], b: [-0.5, -0.7] },
    guard: { t: 0, F: [1.2, 2.5], B: [1.5, 2.2], f: [0.5, -0.15], b: [-0.5, -0.5] },
    claw: { t: 0.45, F: [1.8, 1.7], B: [0.2, 1.6], f: [0.7, 0], b: [-0.6, -0.7] },
    claw2: { t: 0.5, F: [0.2, 1.5], B: [1.8, 1.7], f: [0.5, 0], b: [-0.7, -0.8] },
    hit2: { t: 0.5, F: [0.5, 1.3], B: [0.8, 1.6], f: [0.55, -0.1], b: [-0.3, -0.8] },
    wind2: { t: 0.1, F: [0.9, 2.3], B: [-0.8, 1.2], f: [0.45, -0.05], b: [-0.4, -0.65] },
    cross: { t: 0.4, F: [0.4, 2.3], B: [1.57, 1.6], f: [0.65, -0.05], b: [-0.7, -0.85] },
    hook: { t: 0.35, F: [1.45, 2.15], B: [0.4, 2.3], f: [0.6, 0], b: [-0.6, -0.75] },
    elbow: { t: 0.45, F: [1.7, 2.95], B: [0.2, 1.9], f: [0.75, 0], b: [-0.65, -0.8] },
    upw: { t: 0.45, F: [-0.2, 1], B: [0.8, 2.3], f: [0.8, -0.4], b: [-0.2, -1.1] },
    upper: { t: -0.2, F: [2.5, 2.95], B: [0.2, 1.8], f: [0.4, 0], b: [-0.35, -0.45] },
    headw: { t: -0.35, F: [0.9, 2], B: [0.6, 1.8], f: [0.5, 0], b: [-0.3, -0.6] },
    head: { t: 0.85, F: [-0.6, 0.1], B: [-0.4, 0.2], f: [0.8, 0], b: [-0.7, -0.9] },
    knee: { t: -0.12, F: [0.3, 2.1], B: [0.7, 2.3], f: [1.85, -0.2], b: [-0.05, -0.12] },
    high: { t: -0.6, F: [-0.5, 0.5], B: [0.9, 2.1], f: [2.1, 2.05], b: [-0.12, -0.22] },
    axew: { t: -0.4, F: [0.2, 1.6], B: [0.8, 2.2], f: [2.75, 2.7], b: [-0.1, -0.2] },
    axe: { t: 0.2, F: [-0.5, 0.5], B: [0.6, 1.9], f: [1.2, 1.1], b: [-0.2, -0.45] }
  };
  // Ăn mừng khi thắng. say: câu nói; k: đồ vật bay quanh; go: rain rơi | orbit bay vòng | fount phun lên; p: [dáng 1, dáng 2, số khung hình mỗi dáng]
  // hop: độ nhảy, spin: tốc độ xoay, up: giơ hai tay sang bên; cs: màu pháo giấy
  const WIN = {
    daxay: {
      say: 'Đã xem, không trả lời!', k: 'chat', go: 'orbit', p: ['cheer', 'slam', 26], hop: 0.12,
      cs: ['#2f8fe8', '#ffffff', '#8fd0ff']
    },
    vit: {
      say: '… … …', k: 'ghost', go: 'orbit', p: ['guard', 'idle', 40], hop: 0.35, slow: 1,
      cs: ['#8d7bff', '#4a2f94', '#f0eef4']
    },
    nhatminh: {
      say: 'Thỏ về đích trước nhé!', k: 'carrot', go: 'rain', p: ['cheer', 'jump', 13], hop: 0.7, up: 1,
      cs: ['#ff8fb4', '#ff8a24', '#ffffff']
    },
    namtuan: {
      say: 'Đúng như tính toán!', k: 'flask', go: 'fount', p: ['point', 'toss', 32], hop: 0,
      cs: ['#7dff5a', '#4fe0d0', '#ffffff']
    },
    moon: {
      say: 'Hoà bình nhé!', k: 'vee', go: 'fount', p: ['vsign', 'cheer', 30], hop: 0.15, up: 1,
      cs: ['#ff4a4f', '#ffe2c8', '#ffd84a']
    },
    tiendao: {
      say: 'Bóng ra khỏi sân rồi!', k: 'ball', go: 'fount', p: ['swingw', 'swing', 20], hop: 0,
      cs: ['#ffd84a', '#ff7b2e', '#ffffff']
    },
    linhdau: {
      say: 'Meo! Dễ như vờn chuột.', k: 'paw', go: 'orbit', p: ['claw', 'claw2', 14], hop: 0.3,
      cs: ['#c98a4e', '#ff9a3c', '#fff0c8']
    },
    pe: {
      say: 'Cảm ơn khán giả!', k: 'bow', go: 'rain', p: ['cheer', 'vsign', 36], hop: 0, spin: 0.13, up: 1,
      cs: ['#b8242f', '#ffd05c', '#ffffff']
    },
    urin: {
      say: 'Ai cũng có quà!', k: 'gift', go: 'rain', p: ['cheer', 'toss', 24], hop: 0.3,
      cs: ['#e2475f', '#ffd84a', '#3f9c5a']
    },
    den: {
      say: 'Xong rồi, ngủ tiếp đây… Zzz', k: 'pillow', go: 'rain', p: ['cheer', 'lose', 55], hop: 0, slow: 1,
      cs: ['#9db4e6', '#f6f3ff', '#d3a3b0']
    }
  };
  const winHop = p => {
    const w = WIN[CH[p.c].id];
    return w.hop * (w.slow ? 0.5 + 0.5 * Math.sin(p.sf * 0.07) : Math.abs(Math.sin(p.sf * 0.13)));
  };
  // vị trí đồ vật thứ j lúc t khung hình, so với chân người thắng (1 đơn vị = 100px): [x, y, z, độ lớn]
  function winAt(go, j, n, t) {
    const grow = Math.min(1, Math.max(0, (t - j * 2) / 14));
    if (go === 'orbit') {
      const a = t * 0.045 + (j * TAU) / n;
      return [Math.cos(a) * 1.55, 1.45 + Math.sin(t * 0.07 + j * 1.9) * 0.55, Math.sin(a) * 1.1, grow];
    }
    if (go === 'rain') {
      const side = j % 2 ? 1 : -1;
      return [
        side * (0.75 + ((j * 0.618) % 1) * 2),
        3.7 - ((t * (0.03 + (j % 3) * 0.006) + j * 1.31) % 3.9),
        -0.5 + (j % 3) * 0.3,
        grow
      ];
    }
    const u = ((t + (j * 60) / n) % 60) / 60,
      side = j % 2 ? 1 : -1;
    return [
      side * (0.4 + u * (1 + (j % 4) * 0.45)),
      0.6 + 9 * u * (1 - u),
      -0.4,
      grow * Math.min(1, (1 - u) * 5)
    ];
  }
  const call = [
    { t: 0, n: '' },
    { t: 0, n: '' }
  ]; // tên chiêu độc nhất hiện dưới thanh máu
  const view = [0, 1].map(() => ({ a: null, trail: [] }));
  let parts = [],
    shake = 0,
    camX = 210,
    texts = [],
    tick = 0,
    combo = [
      { n: 0, t: 0, d: 0 },
      { n: 0, t: 0, d: 0 }
    ],
    dispHp = [1, 1];

  const flat = q => [q.t, q.F[0], q.F[1], q.B[0], q.B[1], q.f[0], q.f[1], q.b[0], q.b[1], q.rot || 0];
  // Chọn dáng theo trạng thái người chơi. Trả về [các góc, tốc độ chuyển dáng]; bản 3D dùng chung
  function poseOf(p) {
    let q = P.idle,
      k = 0.3;
    const n = p.sf;
    if (p.st === 'idle') {
      if (Math.abs(p.vx) > 0.5) {
        const a = Math.sin(tick * 0.2 * Math.sign(p.vx) * p.dir);
        q = {
          t: 0.14,
          F: P.idle.F,
          B: P.idle.B,
          f: [a * 0.6 + 0.05, a * 0.6 - 0.25 - Math.max(0, -a) * 0.3],
          b: [-a * 0.6 + 0.05, -a * 0.6 - 0.25 - Math.max(0, a) * 0.3]
        };
        k = 0.5;
      } else {
        const a = Math.sin(tick * 0.09) * 0.06;
        q = {
          t: 0.08 + a * 0.4,
          F: [0.45 + a, 2.15 + a],
          B: [0.95 - a, 2.35 + a],
          f: [0.34 + a * 0.5, -0.06 - a],
          b: [-0.34, -0.6 - a]
        };
      }
    } else if (p.st === 'crouch' || p.st === 'getup') q = P.crouch;
    else if (p.st === 'jump') q = P.jump;
    else if (p.st === 'block') {
      q = p.crb ? P.cblock : P.block;
      k = 0.5;
    } else if (p.st === 'hit') {
      q = p.combo % 2 ? P.hit : P.hit2;
      k = 0.55;
    } else if (p.st === 'knock') {
      q = P.knock;
      k = 0.3;
    } else if (p.st === 'down') {
      q = P.down;
      k = 0.5;
    } else if (p.st === 'win') {
      const w = WIN[CH[p.c].id].p;
      q = P[w[Math.floor(n / w[2]) % 2]];
      k = 0.22;
    } else if (p.st === 'atk') {
      const m = CH[p.c].mv[p.mv],
        on = n >= m.s - 2 && n < m.s + m.a + 5;
      k = on ? 0.7 : p.ch ? 0.5 : 0.35; // đòn nối vào thế nhanh hơn
      const pre =
        {
          kick: 'kickw', cast: 'castw', swing: 'swingw', whip: 'swingw', ckick: 'crouch', cpunch: 'crouch',
          jpunch: 'jump', jkick: 'jump', slam: 'slamw', slash: 'slashw', toss: 'swingw', guard: 'guard',
          cross: 'wind2', claw2: 'wind2', upper: 'upw', head: 'headw', knee: 'kickw', high: 'kickw',
          axe: 'axew'
        }[m.pose] || 'wind';
      if (n >= m.s + m.a + 5) q = m.cr ? P.crouch : m.air ? P.jump : P.idle;
      else if (!on) q = P[pre];
      else if (m.pose === 'flurry') q = Math.floor(n / 3) % 2 ? P.kick : P.kickw;
      else if (m.pose === 'spin') q = P.vsign;
      else if (m.pose === 'claw') q = Math.floor((n - m.s) / m.gap) % 2 ? P.claw2 : P.claw;
      else q = P[m.pose];
    }
    return [flat(q), k];
  }
  const pt = (x, y, a, l) => [x + Math.sin(a) * l, y + Math.cos(a) * l];
  function path(c, f, fill, lw = 5) {
    c.beginPath();
    f();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = INK;
    c.lineWidth = lw;
    c.lineJoin = c.lineCap = 'round';
    c.stroke();
  }
  const ell = (c, x, y, a, b, r = 0) => {
    c.moveTo(x + a * Math.cos(r), y + a * Math.sin(r));
    c.ellipse(x, y, a, b, r, 0, TAU);
  };
  function limb(c, a, b, d, w1, w2, c1, c2) {
    c.lineCap = c.lineJoin = 'round';
    c.strokeStyle = INK;
    c.lineWidth = w1 + 9;
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
    c.lineWidth = w2 + 9;
    c.beginPath();
    c.moveTo(...b);
    c.lineTo(...d);
    c.stroke();
    c.strokeStyle = c2;
    c.lineWidth = w2;
    c.beginPath();
    c.moveTo(...b);
    c.lineTo(...d);
    c.stroke();
    c.strokeStyle = c1;
    c.lineWidth = w1;
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
  }
  function arm(c, x, y, u, f, L, id, front) {
    const e = pt(x, y, u, 42),
      h = pt(e[0], e[1], f, 40),
      short =
        !L.fit && (id === 'nhatminh' || id === 'moon' || id === 'tiendao' || id === 'daxay' || id === 'vit');
    limb(c, [x, y], e, h, 21, 17, L.sl, L.fore);
    if (short) {
      const m = [(x + e[0] * 3) / 4, (y + e[1] * 3) / 4];
      c.strokeStyle = INK;
      c.lineWidth = 3;
      c.beginPath();
      const n = [Math.cos(u) * 11, -Math.sin(u) * 11];
      c.moveTo(m[0] - n[0], m[1] - n[1]);
      c.lineTo(m[0] + n[0], m[1] + n[1]);
      c.stroke();
    }
    if (L.santa) {
      const w = pt(e[0], e[1], f, 28);
      path(c, () => ell(c, w[0], w[1], 13, 7, -f), '#fff', 3);
    }
    if (!L.fit && (id === 'pe' || id === 'linhdau')) {
      const w = pt(e[0], e[1], f, 30);
      path(c, () => ell(c, w[0], w[1], 13, 7, -f), id === 'pe' ? '#fff' : '#e2cbb0', 3);
    }
    path(c, () => ell(c, h[0], h[1], 14, 14), L.skin);
    if (L.pillow && front) {
      c.save();
      c.translate(...pt(h[0], h[1], f, 26));
      c.rotate(-f);
      pillow(c, 60, 46);
      c.restore();
    }
    if (L.bat && front) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2 - 0.1);
      path(c, () => c.roundRect(-14, -9, 122, 18, 9), '#2b2830');
      c.fillStyle = '#6a6472';
      c.fillRect(20, -5, 76, 4);
      c.restore();
    }
    if (id === 'namtuan' && front) {
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(-f + Math.PI / 2);
      path(c, () => c.roundRect(2, -9, 26, 18, 4), '#4d2f26', 4);
      c.fillStyle = '#8ffff2';
      c.beginPath();
      c.arc(29, 0, 5, 0, TAU);
      c.fill();
      c.restore();
    }
    if (id === 'moon' && f > 2.2)
      for (const k of [-0.3, 0.3]) {
        c.strokeStyle = INK;
        c.lineWidth = 13;
        c.beginPath();
        c.moveTo(...h);
        c.lineTo(...pt(h[0], h[1], f + k, 26));
        c.stroke();
        c.strokeStyle = L.skin;
        c.lineWidth = 7;
        c.beginPath();
        c.moveTo(...h);
        c.lineTo(...pt(h[0], h[1], f + k, 26));
        c.stroke();
      }
    return h;
  }
  function leg(c, x, y, t, s, L) {
    const k = pt(x, y, t, 54),
      a = pt(k[0], k[1], s, 54);
    limb(c, [x, y], k, a, 27, 21, L.leg, L.leg);
    c.save();
    c.translate(...a);
    c.rotate(-s * 0.75);
    path(
      c,
      () => {
        c.moveTo(-13, 9);
        c.lineTo(-12, -8);
        c.lineTo(8, -8);
        c.quadraticCurveTo(28, -4, 27, 9);
        c.closePath();
      },
      L.shoe
    );
    c.restore();
  }
  function pillow(c, w, h) {
    path(
      c,
      () => {
        c.moveTo(-w / 2, -h / 2);
        c.quadraticCurveTo(0, -h / 2 + 7, w / 2, -h / 2);
        c.quadraticCurveTo(w / 2 - 6, 0, w / 2, h / 2);
        c.quadraticCurveTo(0, h / 2 - 7, -w / 2, h / 2);
        c.quadraticCurveTo(-w / 2 + 6, 0, -w / 2, -h / 2);
      },
      '#f6f3ff',
      4
    );
    c.strokeStyle = '#9db4e6';
    c.lineWidth = 4;
    c.beginPath();
    for (const x of [-0.2, 0, 0.2]) {
      c.moveTo(w * x, -h / 2 + 8);
      c.lineTo(w * x, h / 2 - 8);
    }
    c.stroke();
  }
  function gift(c, w, h, a = '#e2475f', b = '#fff3d6') {
    const x = w / 2,
      y = h / 2,
      t = w * 0.09;
    path(c, () => c.rect(-x, -y, w, h), a, 5);
    c.fillStyle = b;
    c.fillRect(-t, -y + 2, t * 2, h - 4);
    c.fillRect(-x + 2, -t, w - 4, t * 2);
    path(c, () => c.rect(-x - w * 0.05, -y - h * 0.06, w * 1.1, h * 0.2), a, 4);
    c.fillStyle = b;
    c.fillRect(-t, -y - h * 0.04, t * 2, h * 0.16);
    for (const k of [-1, 1])
      path(c, () => ell(c, k * w * 0.15, -y - h * 0.16, w * 0.16, h * 0.1, k * -0.5), b, 4);
  }
  function fitted(c, L, body) {
    // thân áo theo thông số trong SKINS
    body(L.top);
    c.save();
    c.beginPath();
    c.rect(-31, -90, 62, 94);
    c.clip();
    if (L.pt) {
      const [kind, , band, thin] = L.pt;
      c.globalAlpha = 0.75;
      c.fillStyle = band;
      for (let y = -84; y < 4; y += 26) c.fillRect(-26, y, 52, 11);
      if (kind === 'plaid') for (const x of [-20, 6]) c.fillRect(x, -90, 11, 94);
      c.globalAlpha = 0.9;
      c.fillStyle = thin;
      for (let y = -66; y < 4; y += 26) c.fillRect(-26, y, 52, 2.5);
      if (kind === 'plaid') for (const x of [-3, 22]) c.fillRect(x, -90, 2.5, 94);
    }
    c.restore();
    if (L.pr) {
      c.fillStyle = L.pr;
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2,
          r = i % 2 ? 8 : 18;
        c.lineTo(6 + Math.cos(a) * r, -46 + Math.sin(a) * r);
      }
      c.fill();
    }
    if (L.santa) {
      c.fillStyle = '#fff';
      c.beginPath();
      c.roundRect(1, -90, 12, 92, 5);
      c.fill();
      path(c, () => c.roundRect(-31, -4, 62, 14, 7), '#fff', 4);
      path(c, () => c.rect(-27, -30, 54, 11), '#2a2028', 3);
      path(c, () => c.rect(0, -32, 15, 15), '#ffd05c', 3);
    }
    if (L.btn) {
      c.strokeStyle = 'rgba(27,16,32,.5)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(7, -88);
      c.lineTo(7, 4);
      c.stroke();
      c.fillStyle = '#fff';
      for (const y of [-68, -46, -24]) {
        c.beginPath();
        c.arc(7, y, 3, 0, TAU);
        c.fill();
      }
    }
    const n = L.nkc || L.top;
    if (L.nk === 'hood') {
      path(c, () => ell(c, -10, -88, 27, 11), n, 4);
      path(
        c,
        () => {
          c.moveTo(-14, -26);
          c.lineTo(24, -26);
          c.lineTo(28, -6);
          c.lineTo(-18, -6);
          c.closePath();
        },
        n,
        3
      );
      c.strokeStyle = '#fff';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, -84);
      c.lineTo(-1, -62);
      c.moveTo(12, -84);
      c.lineTo(13, -62);
      c.stroke();
    } else if (L.nk === 'turtle') path(c, () => c.roundRect(-13, -102, 28, 15, 5), n, 4);
    else if (L.nk === 'collar')
      for (const k of [-1, 1])
        path(
          c,
          () => {
            c.moveTo(6, -84);
            c.lineTo(6 + k * 18, -96);
            c.lineTo(6 + k * 17, -78);
            c.closePath();
          },
          n,
          3
        );
    else {
      c.strokeStyle = n;
      c.lineWidth = 6;
      c.beginPath();
      c.arc(4, -95, 14, 0.2, 2.9);
      c.stroke();
    }
  }
  function hat(c, L, X, Y) {
    if (L.mask) {
      path(c, () => c.roundRect(X - 30, Y - 38, 64, 19, 9), L.mask, 4);
      c.strokeStyle = '#fff';
      c.lineWidth = 2.5;
      c.beginPath();
      for (const x of [-10, 16]) {
        c.moveTo(X + x - 7, Y - 31);
        c.quadraticCurveTo(X + x, Y - 24, X + x + 7, Y - 31);
      }
      c.stroke();
    }
    if (L.hat === 'santa') {
      path(
        c,
        () => {
          c.moveTo(X - 38, Y - 28);
          c.quadraticCurveTo(X - 22, Y - 84, X + 8, Y - 78);
          c.quadraticCurveTo(X + 34, Y - 62, X + 36, Y - 28);
          c.closePath();
        },
        L.top
      );
      path(
        c,
        () => {
          c.moveTo(X + 8, Y - 78);
          c.quadraticCurveTo(X - 46, Y - 104, X - 58, Y - 54);
          c.lineTo(X - 48, Y - 52);
          c.quadraticCurveTo(X - 38, Y - 74, X - 22, Y - 62);
          c.closePath();
        },
        L.top
      );
      path(c, () => c.roundRect(X - 44, Y - 38, 86, 16, 8), '#fff', 4);
      path(c, () => ell(c, X - 54, Y - 48, 11, 11), '#fff', 4);
    }
    if (L.hat === 'sung') {
      for (const k of [-1, 1])
        for (const [w, col] of [
          [13, INK],
          [6, '#7a4a28']
        ]) {
          c.strokeStyle = col;
          c.lineWidth = w;
          c.lineCap = c.lineJoin = 'round';
          c.beginPath();
          c.moveTo(X + k * 14, Y - 46);
          c.lineTo(X + k * 26, Y - 84);
          c.moveTo(X + k * 20, Y - 64);
          c.lineTo(X + k * 40, Y - 76);
          c.stroke();
        }
      path(c, () => ell(c, X + 12, Y + 11, 7, 6), '#f0323c', 3);
    }
  }
  function torso(c, id, L, dir) {
    // gốc = hông, vai ở y=-88
    const body = (col, b = 27, s = 33) =>
      path(
        c,
        () => {
          c.moveTo(-b, 6);
          c.quadraticCurveTo(-b + 2, -45, -s, -80);
          c.quadraticCurveTo(-s + 5, -93, -12, -94);
          c.lineTo(12, -94);
          c.quadraticCurveTo(s - 5, -93, s, -80);
          c.quadraticCurveTo(b - 2, -45, b, 6);
          c.closePath();
        },
        col
      );
    const skirt = plaid => {
      path(
        c,
        () => {
          c.moveTo(-26, -8);
          c.lineTo(26, -8);
          c.lineTo(42, 40);
          c.quadraticCurveTo(0, 50, -42, 40);
          c.closePath();
        },
        L.skirt
      );
      c.strokeStyle = plaid ? '#2a0d18' : 'rgba(255,255,255,.18)';
      c.lineWidth = plaid ? 4 : 2;
      c.beginPath();
      for (const i of [-1, 0, 1]) {
        c.moveTo(i * 13, -5);
        c.lineTo(i * 22, 42);
      }
      if (plaid) {
        c.moveTo(-34, 18);
        c.lineTo(34, 18);
      }
      c.stroke();
    };
    if (L.fit) fitted(c, L, body);
    else if (id === 'daxay') {
      path(c, () => c.roundRect(-64, -98, 104, 142, 34), '#1e78d2');
      path(c, () => c.roundRect(-44, -102, 104, 146, 36), '#f7f9ff');
      c.save();
      c.translate(8, -22);
      c.scale(dir, 1);
      c.rotate(0.05);
      c.fillStyle = '#2f8fe8';
      c.font = '900 40px "Arial Black",Arial';
      c.textAlign = 'center';
      c.fillText('Zola', 0, 10);
      c.restore();
    } else if (id === 'vit') {
      body(L.top, 30);
      path(
        c,
        () => {
          c.moveTo(-32, -84);
          c.quadraticCurveTo(-62, -20, -50 + Math.sin(tick * 0.1) * 5, 42);
          c.lineTo(-34, 32);
          c.lineTo(-20, 44);
          c.lineTo(-16, -60);
          c.closePath();
        },
        '#1b1826'
      );
      c.fillStyle = '#f0eef4';
      c.beginPath();
      c.moveTo(-6, -92);
      c.lineTo(20, -92);
      c.lineTo(9, -58);
      c.fill();
    } else if (id === 'nhatminh') {
      body(L.top);
      path(
        c,
        () => {
          c.moveTo(-6, -94);
          c.lineTo(8, -78);
          c.lineTo(22, -94);
        },
        '#d3e4f8',
        4
      );
      path(
        c,
        () => {
          c.moveTo(4, -80);
          c.lineTo(14, -80);
          c.lineTo(17, -22);
          c.lineTo(9, -12);
          c.lineTo(1, -22);
          c.closePath();
        },
        '#33435c',
        4
      );
      skirt();
    } else if (id === 'namtuan') {
      body('#e8e3da');
      path(
        c,
        () => {
          c.moveTo(-34, -84);
          c.lineTo(-4, -94);
          c.lineTo(-2, -20);
          c.lineTo(-10, 44);
          c.lineTo(-44, 40);
          c.closePath();
        },
        L.top
      );
      path(
        c,
        () => {
          c.moveTo(34, -84);
          c.lineTo(16, -94);
          c.lineTo(14, -20);
          c.lineTo(24, 44);
          c.lineTo(42, 36);
          c.closePath();
        },
        L.top
      );
      path(c, () => c.roundRect(-30, -58, 18, 16, 2), '#fff', 3);
      c.fillStyle = '#e04848';
      c.fillRect(-23, -66, 4, 14);
    } else if (id === 'moon') {
      body(L.top, 30, 36);
      c.strokeStyle = '#8f1420';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(5, -95, 15, 0.2, 2.9);
      c.stroke();
    } else if (id === 'tiendao') {
      body('#1c1a20');
      path(
        c,
        () => {
          c.moveTo(-34, -82);
          c.lineTo(-6, -94);
          c.lineTo(-6, 6);
          c.lineTo(-30, 8);
          c.closePath();
        },
        L.top
      );
      path(
        c,
        () => {
          c.moveTo(34, -82);
          c.lineTo(17, -94);
          c.lineTo(18, 6);
          c.lineTo(29, 8);
          c.closePath();
        },
        L.top
      );
      c.strokeStyle = '#e8c25a';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(5, -88, 12, 0.1, 3);
      c.stroke();
    } else if (id === 'linhdau') {
      body(L.top);
      skirt();
      c.strokeStyle = '#dcc3a4';
      c.lineWidth = 9;
      c.beginPath();
      c.moveTo(-26, -86);
      c.quadraticCurveTo(4, -70, 28, -86);
      c.moveTo(-20, -52);
      c.quadraticCurveTo(4, -40, 24, -56);
      c.stroke();
    } else {
      body(L.top);
      skirt(1);
      c.fillStyle = '#cfd4ea';
      for (const y of [-40, -26, -12]) {
        c.beginPath();
        c.arc(8, y, 2.5, 0, TAU);
        c.fill();
      }
      const w = Math.sin(tick * 0.1) * 3;
      for (const k of [-1, 1]) {
        path(
          c,
          () => {
            c.moveTo(6, -84);
            c.quadraticCurveTo(6 + k * 36, -104, 6 + k * 32, -78);
            c.quadraticCurveTo(6 + k * 22, -68, 6, -84);
          },
          '#fff',
          4
        );
        path(
          c,
          () => {
            c.moveTo(6, -82);
            c.lineTo(6 + k * 20 + w, -40);
            c.lineTo(6 + k * 8 + w, -36);
            c.closePath();
          },
          '#fff',
          4
        );
      }
    }
  }
  function head(c, id, L, mood) {
    // gốc = cổ
    const X = 5,
      Y = -40,
      hair = L.hair,
      glass = (r, sq) => {
        c.strokeStyle = '#141018';
        c.lineWidth = 4;
        c.beginPath();
        for (const x of [-7, 23]) {
          if (sq) c.roundRect(X + x - 12, Y - 8, 24, 19, 5);
          else {
            c.moveTo(X + x + r, Y + 1);
            c.arc(X + x, Y + 1, r, 0, TAU);
          }
        }
        c.moveTo(X + 5, Y);
        c.lineTo(X + 11, Y);
        c.moveTo(X - 19, Y - 2);
        c.lineTo(X - 33, Y - 5);
        c.stroke();
      };
    // tóc sau
    if (id === 'nhatminh') {
      for (const [x, r] of [
        [-14, -0.25],
        [14, 0.12]
      ]) {
        c.save();
        c.translate(X + x, Y - 32);
        c.rotate(r + Math.sin(tick * 0.08) * 0.04);
        path(c, () => ell(c, 0, -30, 12, 34), '#a08b84');
        c.fillStyle = '#ff8fb4';
        c.beginPath();
        c.ellipse(0, -28, 6, 24, 0, 0, TAU);
        c.fill();
        c.restore();
      }
      path(
        c,
        () => {
          c.moveTo(-34, Y - 10);
          c.quadraticCurveTo(-44, 20, -36, 52);
          c.lineTo(-10, 46);
          c.lineTo(20, 0);
          c.closePath();
        },
        hair
      );
    }
    if (id === 'urin')
      path(
        c,
        () => {
          c.moveTo(-34, Y - 10);
          c.quadraticCurveTo(-46, 20, -38, 58);
          c.lineTo(-12, 50);
          c.lineTo(20, 0);
          c.closePath();
        },
        hair
      );
    if (id === 'linhdau' || id === 'den')
      path(
        c,
        () => {
          c.moveTo(-34, Y - 8);
          c.quadraticCurveTo(-56, 8, -40, 26);
          c.quadraticCurveTo(-54, 44, -30, 56);
          c.quadraticCurveTo(-8, 52, 10, 0);
          c.closePath();
        },
        hair
      );
    if (id === 'pe') {
      for (const [x, y, r] of [
        [-34, -20, 17],
        [-40, 6, 16],
        [-30, 30, 15],
        [34, -10, 13],
        [-24, -38, 17]
      ])
        path(c, () => ell(c, X + x, Y + y, r, r), hair);
    }
    if (id === 'daxay' || id === 'tiendao')
      path(
        c,
        () => {
          c.moveTo(-34, Y - 12);
          c.quadraticCurveTo(-44, 2, -30, 10);
          c.lineTo(-6, 0);
          c.closePath();
        },
        hair
      );
    path(c, () => c.roundRect(-9, -12, 20, 18, 5), L.skin, 4);
    path(
      c,
      () => {
        c.moveTo(X - 35, Y - 8);
        c.quadraticCurveTo(X - 34, Y - 40, X, Y - 40);
        c.quadraticCurveTo(X + 36, Y - 40, X + 35, Y - 4);
        c.quadraticCurveTo(X + 33, Y + 26, X + 8, Y + 36);
        c.quadraticCurveTo(X - 28, Y + 30, X - 35, Y - 8);
      },
      L.skin
    );
    path(c, () => ell(c, X - 33, Y + 3, 7, 10), L.skin, 4);
    // mặt
    const eye = (x, y) => {
      c.fillStyle = INK;
      if (mood === 'hurt') {
        c.strokeStyle = INK;
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(x - 6, y - 5);
        c.lineTo(x + 5, y);
        c.lineTo(x - 6, y + 5);
        c.stroke();
      } else {
        c.beginPath();
        c.ellipse(x, y, 4.5, 6.5, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(x + 1.5, y - 2.5, 1.8, 0, TAU);
        c.fill();
      }
    };
    eye(X - 6, Y + 2);
    eye(X + 22, Y + 2);
    c.strokeStyle = INK;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(X - 14, Y - 13);
    c.lineTo(X + 1, Y - 10);
    c.moveTo(X + 15, Y - 10);
    c.lineTo(X + 29, Y - 13);
    c.stroke();
    c.lineWidth = 3.5;
    c.beginPath();
    if (mood === 'hurt') c.ellipse(X + 9, Y + 22, 6, 5, 0, 0, TAU);
    else if (mood === 'yell') {
      c.fillStyle = '#7a1c2a';
      c.ellipse(X + 9, Y + 21, 9, 8, 0, 0, TAU);
      c.fill();
    } else if (id === 'daxay') {
      c.moveTo(X + 1, Y + 23);
      c.quadraticCurveTo(X + 9, Y + 18, X + 17, Y + 23);
    } else {
      c.moveTo(X + 1, Y + 19);
      c.quadraticCurveTo(X + 10, Y + 25, X + 18, Y + 18);
    }
    c.stroke();
    if (['nhatminh', 'linhdau', 'pe', 'urin', 'den'].includes(id)) {
      c.fillStyle = 'rgba(255,95,120,.38)';
      for (const x of [-15, 28]) {
        c.beginPath();
        c.ellipse(X + x, Y + 13, 7, 5, 0, 0, TAU);
        c.fill();
      }
    }
    if (id === 'daxay' || id === 'namtuan' || id === 'moon') glass(0, 1);
    if (id === 'tiendao' || id === 'urin') glass(12);
    // tóc trước
    const fr = f => path(c, f, hair);
    if (id === 'daxay')
      fr(() => {
        c.moveTo(X - 38, Y + 6);
        c.quadraticCurveTo(X - 46, Y - 48, X, Y - 50);
        c.quadraticCurveTo(X + 44, Y - 48, X + 37, Y - 2);
        c.lineTo(X + 27, Y - 20);
        c.lineTo(X + 18, Y - 9);
        c.lineTo(X + 8, Y - 24);
        c.lineTo(X - 6, Y - 9);
        c.lineTo(X - 18, Y - 20);
        c.closePath();
      });
    if (id === 'vit')
      fr(() => {
        c.moveTo(X - 38, Y + 4);
        c.quadraticCurveTo(X - 46, Y - 50, X, Y - 49);
        c.quadraticCurveTo(X + 40, Y - 48, X + 36, Y - 10);
        c.lineTo(X - 20, Y - 16);
        c.closePath();
      });
    if (id === 'nhatminh' || id === 'urin')
      fr(() => {
        c.moveTo(X - 37, Y + 20);
        c.quadraticCurveTo(X - 46, Y - 46, X, Y - 47);
        c.quadraticCurveTo(X + 44, Y - 44, X + 37, Y + 18);
        c.quadraticCurveTo(X + 32, Y - 22, X + 8, Y - 32);
        c.quadraticCurveTo(X - 24, Y - 20, X - 24, Y + 18);
        c.closePath();
      });
    if (id === 'namtuan')
      fr(() => {
        c.moveTo(X - 36, Y - 4);
        c.quadraticCurveTo(X - 44, Y - 46, X - 4, Y - 50);
        c.quadraticCurveTo(X + 40, Y - 54, X + 36, Y - 12);
        c.lineTo(X + 26, Y - 24);
        c.quadraticCurveTo(X, Y - 16, X - 24, Y - 24);
        c.closePath();
      });
    if (id === 'moon')
      fr(() => {
        c.moveTo(X - 36, Y - 2);
        for (const [x, y] of [
          [-46, -30],
          [-34, -46],
          [-16, -56],
          [6, -58],
          [26, -52],
          [42, -38],
          [38, -14]
        ])
          c.lineTo(X + x, Y + y);
        c.lineTo(X + 24, Y - 24);
        c.lineTo(X + 10, Y - 18);
        c.lineTo(X - 8, Y - 25);
        c.lineTo(X - 24, Y - 17);
        c.closePath();
      });
    if (id === 'tiendao')
      fr(() => {
        c.moveTo(X - 39, Y + 4);
        c.lineTo(X - 46, Y - 24);
        c.lineTo(X - 36, Y - 42);
        c.lineTo(X - 18, Y - 53);
        c.lineTo(X + 4, Y - 50);
        c.lineTo(X + 22, Y - 54);
        c.lineTo(X + 40, Y - 36);
        c.lineTo(X + 38, Y - 8);
        c.lineTo(X + 24, Y - 14);
        c.lineTo(X + 12, Y - 10);
        c.lineTo(X, Y - 16);
        c.lineTo(X - 14, Y - 10);
        c.closePath();
      });
    if (id === 'linhdau' || id === 'den')
      fr(() => {
        c.moveTo(X - 38, Y + 26);
        c.quadraticCurveTo(X - 50, Y - 44, X, Y - 48);
        c.quadraticCurveTo(X + 48, Y - 44, X + 38, Y + 14);
        c.lineTo(X + 32, Y - 14);
        c.quadraticCurveTo(X + 8, Y - 6, X - 20, Y - 14);
        c.quadraticCurveTo(X - 28, Y + 6, X - 26, Y + 26);
        c.closePath();
      });
    if (id === 'pe')
      for (const [x, y, r, k] of [
        [-30, -24, 14, 1],
        [-16, -40, 16, 1],
        [6, -46, 16, 1],
        [26, -36, 15, 1],
        [36, -18, 11, 0],
        [14, -30, 10, 0],
        [-8, -28, 10, 0]
      ])
        path(c, () => ell(c, X + x, Y + y, r, r), k ? '#8a5230' : hair, 4);
    if (id === 'vit') {
      path(c, () => ell(c, X + 9, Y + 1, 30, 41), '#f8f7fb');
      c.fillStyle = INK;
      for (const x of [-4, 22]) {
        c.beginPath();
        c.ellipse(X + x, Y - 3, 6.5, mood === 'hurt' ? 2 : 5, 0, 0, TAU);
        c.fill();
      }
      c.fillStyle = '#8a86b8';
      for (const x of [-4, 22]) {
        c.beginPath();
        c.moveTo(X + x - 4, Y - 13);
        c.lineTo(X + x + 4, Y - 13);
        c.lineTo(X + x, Y - 28);
        c.moveTo(X + x - 4, Y + 7);
        c.lineTo(X + x + 4, Y + 7);
        c.lineTo(X + x, Y + 20);
        c.fill();
      }
      c.strokeStyle = INK;
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(X + 1, Y + 27);
      c.quadraticCurveTo(X + 9, Y + 30, X + 17, Y + 27);
      c.stroke();
    }
    hat(c, L, X, Y);
  }
  function figure(c, ci, a, x, y, dir, o) {
    // y = độ cao so với sàn (dương là lên)
    const id = CH[ci].id,
      L = lookOf(ci, o.sk),
      fy = (t, s) => Math.cos(t) * 54 + Math.cos(s) * 54 + 9;
    const rot = a[9],
      up = Math.max(
        24,
        Math.max(fy(a[5], a[6]), fy(a[7], a[8])) * Math.max(0, Math.cos(rot)) + Math.abs(Math.sin(rot)) * 30
      );
    c.save();
    c.translate(x, FLOOR - y - up);
    c.scale(dir * (o.sx || 1), 1);
    c.rotate(rot);
    if (o.alpha) c.globalAlpha = o.alpha;
    const t = a[0],
      sh = [Math.sin(t) * 80, -Math.cos(t) * 80],
      s = Math.sin(t),
      co = Math.cos(t);
    const B = [sh[0] - 18 * co, sh[1] - 18 * s],
      F = [sh[0] + 20 * co, sh[1] + 20 * s],
      wide = id === 'daxay' && !L.fit ? 1.9 : 1;
    B[0] -= (wide - 1) * 20;
    F[0] += (wide - 1) * 20;
    leg(c, -9, 0, a[7], a[8], L);
    const hb = arm(c, B[0], B[1], a[3], a[4], L, id, 0);
    leg(c, 9, 0, a[5], a[6], L);
    c.save();
    c.rotate(t);
    torso(c, id, L, dir);
    c.translate(3, -92);
    c.rotate(-t * 0.6);
    head(c, id, L, o.mood);
    c.restore();
    const hf = arm(c, F[0], F[1], a[1], a[2], L, id, 1);
    if (o.ribbon) {
      c.strokeStyle = INK;
      const rb = w => {
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(...hf);
        for (let i = 1; i <= 20; i++)
          c.lineTo(hf[0] + i * 12 * o.ribbon, hf[1] + Math.sin(i * 0.7 - tick * 0.6) * 22 * (i / 14));
        c.stroke();
      };
      rb(19);
      c.strokeStyle = o.ribCol || '#fff';
      rb(11);
    }
    c.restore();
  }
  function portrait(cv, ci, sk) {
    const c = cv.getContext('2d'),
      id = CH[ci].id,
      L = lookOf(ci, sk);
    c.setTransform(1, 0, 0, 1, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, cv.height);
    g.addColorStop(0, LOOK[id].col);
    g.addColorStop(1, '#241433');
    c.fillStyle = g;
    c.fillRect(0, 0, cv.width, cv.height);
    const k = cv.width / 150;
    c.setTransform(k, 0, 0, k, cv.width / 2 - 6 * k, cv.height * 0.78);
    c.save();
    c.translate(0, 90);
    torso(c, id, L, 1);
    c.restore();
    head(c, id, L, 'ok');
    c.setTransform(1, 0, 0, 1, 0, 0);
  }

  // ---------- sân đấu ----------
  const stages = [];
  function kitchen(c) {
    let g = c.createLinearGradient(0, 0, 0, FLOOR);
    g.addColorStop(0, '#5a2c40');
    g.addColorStop(1, '#8f4552');
    c.fillStyle = g;
    c.fillRect(0, 0, WORLD, H);
    for (let x = 190; x < 1130; x += 47) {
      g = c.createLinearGradient(x, 0, x + 47, 0);
      g.addColorStop(0, '#a9707c');
      g.addColorStop(0.35, '#e3aeb0');
      g.addColorStop(0.7, '#b77c88');
      g.addColorStop(1, '#7c4557');
      c.fillStyle = g;
      c.fillRect(x, 0, 48, 560);
    }
    g = c.createRadialGradient(680, 300, 10, 680, 300, 420);
    g.addColorStop(0, 'rgba(255,60,110,.75)');
    g.addColorStop(1, 'rgba(255,60,110,0)');
    c.fillStyle = g;
    c.fillRect(190, 0, 950, 600);
    c.fillStyle = '#171019';
    c.fillRect(0, 60, 180, 580);
    c.fillStyle = '#4b3a3e';
    c.fillRect(20, 110, 110, 530);
    c.fillStyle = '#2b2026';
    c.fillRect(68, 110, 10, 530);
    // đèn
    c.strokeStyle = '#f3e4e4';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(680, 0);
    c.lineTo(680, 170);
    c.stroke();
    path(c, () => c.roundRect(664, 150, 32, 50, 5), '#f7eeee', 4);
    path(
      c,
      () => {
        c.moveTo(570, 236);
        c.quadraticCurveTo(680, 160, 790, 236);
        c.closePath();
      },
      '#f7e8ea',
      4
    );
    path(c, () => c.roundRect(622, 238, 116, 24, 8), '#ff7fa6', 4);
    path(c, () => c.roundRect(644, 262, 72, 20, 8), '#ffd3df', 4);
    // tủ bếp
    c.fillStyle = '#7d4329';
    c.fillRect(1150, 0, 550, 330);
    c.fillStyle = '#5b2e1c';
    c.fillRect(1175, 20, 230, 130);
    c.fillRect(1430, 20, 250, 130);
    path(c, () => c.rect(1140, 150, 560, 16), '#96532f', 4);
    path(c, () => c.rect(1300, 180, 380, 130), '#9a5732', 4);
    path(c, () => c.rect(1140, 318, 560, 16), '#96532f', 4);
    path(c, () => c.roundRect(1190, 98, 180, 52, 4), '#f4f0e6', 4);
    c.fillStyle = '#b8d93c';
    c.fillRect(1192, 100, 176, 12);
    c.fillStyle = '#d6303a';
    c.beginPath();
    c.arc(1222, 131, 11, 0, TAU);
    c.fill();
    path(
      c,
      () => {
        c.moveTo(1560, 100);
        c.lineTo(1554, 34);
        c.lineTo(1622, 34);
        c.lineTo(1616, 100);
        c.closePath();
      },
      'rgba(225,245,235,.6)',
      4
    );
    path(c, () => c.roundRect(1552, 22, 72, 14, 5), '#b9dc3e', 4);
    path(
      c,
      () => {
        c.moveTo(1558, 100);
        c.lineTo(1618, 100);
        c.lineTo(1636, 150);
        c.lineTo(1540, 150);
        c.closePath();
      },
      '#b9dc3e',
      4
    );
    for (const [x, col] of [
      [1180, '#fff'],
      [1212, '#5aa8e0'],
      [1250, '#4a1d16'],
      [1274, '#6a2a1c']
    ])
      path(c, () => c.roundRect(x, 268, 24, 50, 4), col, 3);
    for (let y = 334; y < 500; y += 28)
      for (let x = 1150; x < WORLD; x += 62) {
        c.fillStyle = (x + y) % 3 ? '#93a08a' : '#879580';
        c.fillRect(x, y, 60, 26);
      }
    for (const [x, col] of [
      [1470, '#9fd6ea'],
      [1512, '#9fd6ea'],
      [1560, '#f3f3f3'],
      [1596, '#d5271f']
    ]) {
      path(c, () => c.roundRect(x, 424, 32, 76, 9), col, 4);
      path(c, () => c.rect(x + 8, 410, 16, 14), '#2673c9', 3);
    }
    path(c, () => c.rect(1140, 498, 560, 20), '#3a2a2c', 4);
    path(c, () => c.rect(1150, 518, 550, 122), '#5f3323', 4);
    path(c, () => c.roundRect(1440, 532, 220, 100, 6), '#1d181c', 4);
    c.fillStyle = '#c9c0c0';
    c.fillRect(1462, 548, 176, 6);
    // dây cờ + bí ngô
    c.strokeStyle = '#2a1626';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(180, 40);
    c.quadraticCurveTo(420, 120, 660, 50);
    c.quadraticCurveTo(900, 120, 1140, 40);
    c.stroke();
    for (let i = 0; i < 14; i++) {
      const x = 215 + i * 66,
        y = 58 + Math.abs(Math.sin(((x - 180) / 480) * Math.PI)) * 28;
      c.fillStyle = i % 2 ? '#ff9a2e' : '#3a1d4c';
      c.beginPath();
      c.moveTo(x - 15, y);
      c.lineTo(x + 15, y);
      c.lineTo(x, y + 30);
      c.fill();
    }
    floor(c, '#7a4630', '#5d3324');
    pumpkin(c, 250, 612, 1);
    pumpkin(c, 1090, 616, 0.8);
  }
  function roof(c) {
    let g = c.createLinearGradient(0, 0, 0, FLOOR);
    g.addColorStop(0, '#120b2e');
    g.addColorStop(0.6, '#43216b');
    g.addColorStop(1, '#d1583f');
    c.fillStyle = g;
    c.fillRect(0, 0, WORLD, H);
    c.fillStyle = '#fff';
    for (let i = 0; i < 110; i++) c.fillRect((i * 397) % WORLD, (i * 211) % 330, (i % 3) + 1, (i % 3) + 1);
    g = c.createRadialGradient(1180, 170, 60, 1180, 170, 260);
    g.addColorStop(0, 'rgba(255,225,150,.6)');
    g.addColorStop(1, 'rgba(255,225,150,0)');
    c.fillStyle = g;
    c.fillRect(900, 0, 560, 450);
    c.fillStyle = '#ffe9ae';
    c.beginPath();
    c.arc(1180, 170, 88, 0, TAU);
    c.fill();
    c.fillStyle = '#efd08a';
    for (const [x, y, r] of [
      [1150, 150, 17],
      [1205, 200, 23],
      [1210, 130, 10]
    ]) {
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fill();
    }
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 20; i++) {
        const x = i * 92 - k * 40,
          h = 120 + ((i * 73 + k * 50) % 190) - k * 40;
        c.fillStyle = k ? '#1a0f30' : '#2b1748';
        c.fillRect(x, 560 - h, 84, h + 80);
        c.fillStyle = k ? '#ffc65c' : '#a86a7c';
        for (let y = 575 - h; y < 540; y += 26)
          for (let q = 0; q < 4; q++) if ((i * 7 + y + q * 5) % 3 < 1) c.fillRect(x + 10 + q * 18, y, 9, 13);
      }
    path(c, () => c.rect(0, 540, WORLD, 60), '#51415f');
    path(c, () => c.rect(0, 528, WORLD, 16), '#75618a');
    path(c, () => c.roundRect(120, 380, 150, 130, 16), '#9fb0c4');
    c.strokeStyle = INK;
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(145, 510);
    c.lineTo(135, 600);
    c.moveTo(245, 510);
    c.lineTo(255, 600);
    c.stroke();
    c.lineWidth = 3;
    c.beginPath();
    for (let x = 0; x < WORLD; x += 425) {
      c.moveTo(x, 90);
      c.quadraticCurveTo(x + 212, 210, x + 425, 90);
    }
    c.stroke();
    for (let i = 0; i < 40; i++) {
      const u = ((i % 10) + 0.5) / 10,
        x = (Math.floor(i / 10) + u) * 425,
        y = 90 + 240 * u * (1 - u);
      c.fillStyle = ['#ffd35c', '#ff7b3a', '#b57bff'][i % 3];
      c.shadowColor = c.fillStyle;
      c.shadowBlur = 18;
      c.beginPath();
      c.arc(x, y + 8, 8, 0, TAU);
      c.fill();
    }
    c.shadowBlur = 0;
    floor(c, '#5b5068', '#443a52');
    pumpkin(c, 430, 612, 1.1);
    pumpkin(c, 1390, 612, 1);
    pumpkin(c, 1455, 618, 0.7);
  }
  function floor(c, a, b) {
    const g = c.createLinearGradient(0, 596, 0, H);
    g.addColorStop(0, b);
    g.addColorStop(1, a);
    c.fillStyle = g;
    c.fillRect(0, 596, WORLD, H - 596);
    c.strokeStyle = 'rgba(0,0,0,.28)';
    c.lineWidth = 3;
    c.beginPath();
    for (const y of [597, 620, 652, 690]) {
      c.moveTo(0, y);
      c.lineTo(WORLD, y);
    }
    for (let x = -400; x < WORLD + 400; x += 150) {
      c.moveTo(850 + (x - 850) * 0.9, 597);
      c.lineTo(850 + (x - 850) * 1.35, H);
    }
    c.stroke();
  }
  function pumpkin(c, x, y, k) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    for (const d of [-22, 22, 0]) path(c, () => ell(c, d, -28, 24, 30), '#f08a24', 4);
    path(c, () => c.rect(-5, -70, 10, 14), '#4c7a2c', 3);
    c.fillStyle = '#ffe873';
    c.beginPath();
    c.moveTo(-22, -30);
    c.lineTo(-6, -30);
    c.lineTo(-14, -44);
    c.moveTo(22, -30);
    c.lineTo(6, -30);
    c.lineTo(14, -44);
    c.moveTo(-24, -20);
    c.lineTo(-10, -14);
    c.lineTo(0, -20);
    c.lineTo(10, -14);
    c.lineTo(24, -20);
    c.quadraticCurveTo(0, 4, -24, -20);
    c.fill();
    c.restore();
  }
  function stage(i) {
    if (!stages[i]) {
      const cv = document.createElement('canvas');
      cv.width = WORLD;
      cv.height = H;
      (i ? roof : kitchen)(cv.getContext('2d'));
      stages[i] = cv;
    }
    return stages[i];
  }

  // ---------- đạn & hiệu ứng ----------
  function shot(c, q) {
    c.save();
    c.translate(q.x, FLOOR - q.y);
    const d = q.d;
    if (q.k === 'chat' || q.k === 'noti') {
      const w = q.w / 2,
        h = q.h / 2;
      path(
        c,
        () => {
          c.roundRect(-w, -h, w * 2, h * 2, 16);
          c.moveTo(-d * w * 0.5, h);
          c.lineTo(-d * w * 0.9, h + 15);
          c.lineTo(-d * w * 0.1, h);
        },
        q.k === 'chat' ? '#2f8fe8' : '#fff'
      );
      c.fillStyle = q.k === 'chat' ? '#fff' : '#2f8fe8';
      if (q.k === 'chat')
        for (const x of [-17, 0, 17]) {
          c.beginPath();
          c.arc(x, 0, 5.5, 0, TAU);
          c.fill();
        }
      else {
        c.font = '900 24px Arial';
        c.textAlign = 'center';
        c.fillText('Z', 0, 9);
        path(c, () => ell(c, w - 2, -h + 2, 13, 13), '#f0323c', 3);
        c.fillStyle = '#fff';
        c.font = '900 15px Arial';
        c.fillText('9+', w - 2, -h + 8);
      }
    } else if (q.k === 'carrot') {
      path(
        c,
        () => {
          c.moveTo(-19, -32);
          c.quadraticCurveTo(0, -44, 19, -32);
          c.lineTo(0, 44);
          c.closePath();
        },
        '#ff8a24'
      );
      for (const x of [-10, 0, 10]) path(c, () => ell(c, x, -48, 5, 14, x * 0.03), '#5cb63c', 3);
    } else if (q.k === 'beam') {
      c.shadowColor = '#4ffff0';
      c.shadowBlur = 25;
      c.fillStyle = '#4fe0d0';
      c.beginPath();
      c.roundRect(-52, -12, 104, 24, 12);
      c.fill();
      c.fillStyle = '#fff';
      c.beginPath();
      c.roundRect(-44, -5, 88, 10, 5);
      c.fill();
    } else if (q.k === 'boom') {
      const k = Math.min(1, q.age / 6),
        n = 14;
      for (const [r, col] of [
        [105, '#ff8a2e'],
        [78, '#8dff6a'],
        [45, '#fff']
      ])
        path(
          c,
          () => {
            for (let i = 0; i < n * 2; i++) {
              const a = (i * Math.PI) / n + q.age * 0.05,
                R = r * k * (i % 2 ? 0.72 : 1);
              c.lineTo(Math.cos(a) * R, Math.sin(a) * R);
            }
            c.closePath();
          },
          col,
          4
        );
    } else if (q.k === 'vee' || q.k === 'bigvee') {
      const k = q.k === 'vee' ? 1 : 2.1;
      c.shadowColor = '#ff3355';
      c.shadowBlur = 24;
      c.lineCap = c.lineJoin = 'round';
      for (const [w, col] of [
        [24, INK],
        [15, '#ff4a4f'],
        [6, '#ffe2c8']
      ]) {
        c.strokeStyle = col;
        c.lineWidth = w * k;
        c.beginPath();
        c.moveTo(-24 * k, -28 * k);
        c.lineTo(0, 26 * k);
        c.lineTo(24 * k, -28 * k);
        c.stroke();
      }
    } else if (q.k === 'tornado')
      for (let i = 0; i < 9; i++) {
        const y = 125 - i * 31,
          r = 22 + i * 8,
          o = Math.sin(tick * 0.3 + i) * 12;
        c.strokeStyle = INK;
        c.lineWidth = 17;
        c.beginPath();
        c.ellipse(o, y, r, 10, 0, tick * 0.4 + i, tick * 0.4 + i + 4.9);
        c.stroke();
        c.strokeStyle = i % 2 ? '#fff' : '#ffd05c';
        c.lineWidth = 10;
        c.stroke();
      }
    else if (q.k === 'ghost') {
      c.globalAlpha = 0.8;
      path(
        c,
        () => {
          c.moveTo(-24, 34);
          c.lineTo(-24, -8);
          c.arc(0, -8, 24, Math.PI, 0);
          c.lineTo(24, 34);
          c.lineTo(12, 24);
          c.lineTo(0, 34);
          c.lineTo(-12, 24);
          c.closePath();
        },
        '#4a2f94',
        4
      );
      c.fillStyle = '#e4d6ff';
      for (const x of [-9, 9]) {
        c.beginPath();
        c.ellipse(x, -8, 5, 7, 0, 0, TAU);
        c.fill();
      }
    } else if (q.k === 'paw') {
      c.fillStyle = '#ff9a3c';
      for (const [x, y, a, b] of [
        [0, 10, 15, 13],
        [-17, -8, 6, 9],
        [-6, -16, 6, 9],
        [7, -16, 6, 9],
        [18, -8, 6, 9]
      ])
        path(c, () => ell(c, x, y, a, b), '#ff9a3c', 3);
    } else if (q.k === 'bow') {
      c.rotate(Math.sin(q.age * 0.08) * 0.5);
      for (const k of [-1, 1]) path(c, () => ell(c, k * 17, 0, 17, 11, k * 0.35), '#b8242f', 4);
      path(c, () => ell(c, 0, 0, 8, 8), '#ffd05c', 4);
    } else if (q.k === 'gift') {
      c.rotate(q.age * 0.12 * d);
      gift(c, q.w, q.h);
    } else if (q.k === 'trap') {
      c.translate(0, 0);
      c.globalAlpha = q.wait > 0 ? 0.6 : Math.min(1, q.life / 15);
      c.rotate(Math.sin(q.age * 0.5) * (q.age % 40 < 12 ? 0.08 : 0));
      gift(c, 66, 52, '#3f9c5a', '#ffd84a');
    } else if (q.k === 'bigbox') {
      c.globalAlpha = Math.min(1, q.life / 10);
      gift(c, q.w, q.h, '#d3222e', '#ffd84a');
    } else if (q.k === 'pillow' || q.k === 'pil') {
      c.rotate(q.age * 0.3 * d);
      pillow(c, q.w, q.h);
    } else if (q.k === 'quake')
      for (let i = 0; i < 5; i++) {
        const h = 28 + 34 * Math.abs(Math.sin(q.age * 0.35 + i)),
          x = (i - 2) * 22;
        path(
          c,
          () => {
            c.moveTo(x - 15, 27);
            c.lineTo(x + d * 8, 27 - h);
            c.lineTo(x + 15, 27);
            c.closePath();
          },
          i % 2 ? '#8b7a78' : '#ff9a3c',
          4
        );
      }
    else if (q.k === 'flask') {
      c.rotate(q.age * 0.3);
      path(
        c,
        () => {
          c.moveTo(-6, -28);
          c.lineTo(6, -28);
          c.lineTo(6, -8);
          c.lineTo(24, 22);
          c.lineTo(-24, 22);
          c.lineTo(-6, -8);
          c.closePath();
        },
        '#dffcf4',
        4
      );
      c.fillStyle = '#7dff5a';
      c.beginPath();
      c.moveTo(-14, 6);
      c.lineTo(14, 6);
      c.lineTo(20, 19);
      c.lineTo(-20, 19);
      c.fill();
    } else if (q.k === 'pool') {
      c.globalAlpha = Math.min(1, q.life / 20);
      path(c, () => ell(c, 0, 26, 100 * Math.min(1, q.age / 8), 15), '#5fe83c', 4);
      c.fillStyle = '#d8ff9a';
      for (let i = 0; i < 7; i++) {
        const u = (q.age * 0.025 + i * 0.37) % 1;
        c.beginPath();
        c.arc((i - 3) * 26, 22 - u * 70, 9 * (1 - u), 0, TAU);
        c.fill();
      }
    } else if (q.k === 'ball') {
      for (let i = 5; i > 0; i--) {
        c.globalAlpha = 0.5 - i * 0.08;
        c.fillStyle = i % 2 ? '#ff7b2e' : '#ffd84a';
        c.beginPath();
        c.arc(-q.vx * i * 1.3, q.vy * i * 1.3, 24 - i * 3, 0, TAU);
        c.fill();
      }
      c.globalAlpha = 1;
      c.rotate(q.age * 0.4 * d);
      path(c, () => ell(c, 0, 0, 22, 22), '#fff', 4);
      c.strokeStyle = '#d3202e';
      c.lineWidth = 3;
      for (const k of [-1, 1]) {
        c.beginPath();
        c.arc(k * 24, 0, 16, k > 0 ? 2.2 : -0.9, k > 0 ? 4.1 : 0.9);
        c.stroke();
      }
    }
    c.restore();
  }
  function burst(x, y, n, cols, sp) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU,
        v = sp * (0.4 + Math.random());
      parts.push({
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        l: 14 + Math.random() * 14,
        r: 4 + Math.random() * 7,
        c: cols[i % cols.length]
      });
    }
  }
  const say = (t, l, col, sz) => {
    texts = [{ t, l, m: l, col: col || '#ffe04a', sz: sz || 110 }];
  };
  function event(e, s) {
    const [t, i, x, y] = e,
      fy = FLOOR - y;
    if (t === 'win') texts = [];
    else if (t === 'unique') call[i] = { t: 75, n: CH[s.p[i].c].un.name };
    else if (t === 'chain') call[i] = { t: 60, n: CH[s.p[i].c].mv[x].name };
    else if (t === 'quake') {
      burst(x, FLOOR - 8, 22, ['#8b7a78', '#ff9a3c', '#d8c3b4'], 12);
      shake = 15;
    } else if (t === 'vanish' || t === 'appear')
      burst(x, FLOOR - 130, 22, ['#8d7bff', '#4a2f94', '#1b1826'], 9);
    else if (t === 'moonkick') burst(x, FLOOR - 40, 14, ['#ff8fb4', '#fff', '#ffd6e6'], 8);
    else if (t === 'splash') {
      burst(x, FLOOR - 15, 22, ['#7dff5a', '#d8ff9a', '#4fe0d0'], 10);
      shake = 6;
    } else if (t === 'bounce') burst(x, FLOOR - 10, 10, ['#ffd84a', '#ff7b2e'], 7);
    else if (t === 'claw')
      parts.push({ claw: 1, x: x + y * 90, y: FLOOR - 140, d: e[4] % 2 ? -y : y, l: 16 });
    else if (t === 'giftpop') burst(x, fy, 26, ['#e2475f', '#ffd84a', '#3f9c5a', '#fff'], 11);
    else if (t === 'boxland') {
      burst(x, FLOOR - 8, 24, ['#d3222e', '#ffd84a', '#fff'], 12);
      shake = 16;
    } else if (t === 'blanket') burst(x, fy, 20, ['#d8c4a0', '#f1e6cc', '#fff'], 8);
    else if (t === 'bind') burst(x, fy, 24, ['#b8242f', '#ffd05c', '#fff'], 9);
    else if (t === 'shield') burst(x, fy, 12, ['#ff4a4f', '#ffe2c8'], 7);
    else if (t === 'counter') {
      burst(x, fy, 30, ['#ff4a4f', '#ffe2c8', '#fff'], 14);
      shake = 14;
    }
    if (t === 'light' || t === 'heavy' || t === 'throw') {
      const big = t !== 'light';
      parts.push({ star: 1, x, y: fy, l: big ? 13 : 9, r: big ? 78 : 50, c: '#ffe04a' });
      burst(x, fy, big ? 16 : 8, ['#fff', '#ffe04a', '#ff7b2e'], big ? 11 : 7);
      shake = Math.max(shake, big ? 13 : 5);
      const k = combo[1 - i];
      combo[1 - i] = { n: e[5], t: e[5] > 1 ? 70 : 0, d: e[5] > 1 ? k.d + e[4] : e[4], p: 8 };
    } else if (t === 'block') {
      parts.push({ star: 1, x, y: fy, l: 8, r: 38, c: '#7fd0ff' });
      burst(x, fy, 6, ['#bfe9ff', '#5ab4ff'], 6);
    } else if (t === 'clash' || t === 'reflect') {
      burst(x, fy, 18, ['#fff', '#b9fff4', '#ffd05c'], 10);
      shake = 8;
    } else if (t === 'boom') shake = 11;
    else if (t === 'thud' || t === 'land') {
      burst(s.p[i].x, FLOOR, t === 'thud' ? 12 : 4, ['#d8c3b4', '#a58d84'], t === 'thud' ? 6 : 3);
      if (t === 'thud') shake = 8;
    } else if (t === 'fight') say('ĐÁNH!', 50);
    else if (t === 'ko') {
      say(i < 0 ? 'HOÀ K.O.!' : 'K.O.!', 100, '#ff4038', 170);
      shake = 24;
    } else if (t === 'timeup') say('HẾT GIỜ!', 100);
  }
  function txt(c, t, x, y, sz, col, al = 'center', lw) {
    c.font = `900 ${sz}px "Segoe UI Black","Arial Black",Arial,sans-serif`;
    c.textAlign = al;
    c.lineJoin = 'round';
    c.strokeStyle = INK;
    c.lineWidth = lw || sz / 5;
    c.strokeText(t, x, y);
    c.fillStyle = col;
    c.fillText(t, x, y);
  }
  // Thanh máu, đồng hồ, thanh siêu, số đòn combo
  function hud(c, s, o) {
    for (let i = 0; i < 2; i++) {
      const p = s.p[i],
        C = CH[p.c],
        k = p.hp / C.hp;
      dispHp[i] =
        s.stop || p.st === 'hit' || p.st === 'knock' ? dispHp[i] : dispHp[i] + (k - dispHp[i]) * 0.1;
      if (dispHp[i] < k) dispHp[i] = k;
      c.save();
      if (i) {
        c.translate(W, 0);
        c.scale(-1, 1);
      }
      const bar = (x, y, w, h, v, col, lag) => {
        path(c, () => c.rect(x, y, w, h), '#3a1626', 6);
        if (lag) {
          c.fillStyle = '#fff';
          c.fillRect(x + w * (1 - lag), y, w * lag, h);
        }
        c.fillStyle = col;
        c.fillRect(x + (lag === undefined ? 0 : w * (1 - v)), y, w * v, h);
      };
      const g = c.createLinearGradient(0, 30, 0, 62);
      g.addColorStop(0, k < 0.25 ? '#ff7a5a' : '#ffe96a');
      g.addColorStop(1, k < 0.25 ? '#d3202e' : '#ff9f1c');
      bar(50, 30, 510, 32, k, g, dispHp[i]);
      const full = p.meter >= 100;
      bar(50, 672, 330, 20, p.meter / 100, full && tick % 20 < 10 ? '#fff' : full ? '#ff5fc8' : '#46b4ff');
      for (let n = 0; n < 2; n++)
        path(c, () => ell(c, 540 - n * 32, 84, 11, 11), s.wins[i] > n ? '#ff4038' : '#3a1626', 4);
      c.restore();
      const x = i ? W - 50 : 50,
        al = i ? 'right' : 'left';
      txt(
        c,
        C.name + (o.tags && o.tags[i] ? '  ' + o.tags[i] : ''),
        x,
        98,
        27,
        i ? '#8fd0ff' : '#ff9a8f',
        al
      );
      txt(c, full ? 'SIÊU CHIÊU!' : 'NỘ', x, 664, 18, full ? '#ff9be0' : '#cfe8ff', al);
      if (call[i].t > 0) {
        const u = call[i].t--;
        c.globalAlpha = Math.min(1, u / 15);
        const z = Math.max(0, u - 68) * 9;
        txt(c, call[i].n, x + (i ? z : -z), 142, 34, LOOK[C.id].col, al);
        c.globalAlpha = 1;
      }
      if (combo[i].t > 0) {
        const k = combo[i];
        k.t--;
        if (k.p > 0) k.p--;
        c.globalAlpha = Math.min(1, k.t / 12);
        txt(c, k.n + ' HIT', x, 200, 54 + k.p * 3, k.n > 4 ? '#ff7b2e' : '#ffe04a', al);
        txt(c, k.d + ' sát thương', x, 232, 22, '#fff', al);
        c.globalAlpha = 1;
      }
    }
    path(c, () => c.roundRect(588, 18, 104, 66, 12), '#2a1030', 6);
    txt(
      c,
      s.tr ? '∞' : String(Math.ceil(s.time / 60)),
      640,
      68,
      46,
      s.time < 600 && !s.tr ? '#ff5a4a' : '#fff'
    );
    if (s.ph === 'intro')
      txt(
        c,
        s.tr ? 'LUYỆN TẬP' : s.wins[0] === 1 && s.wins[1] === 1 ? 'HIỆP CUỐI' : 'HIỆP ' + s.round,
        W / 2,
        330,
        96,
        '#fff'
      );
    for (const p of s.p)
      if (p.st === 'win') {
        const id = CH[p.c].id,
          k = Math.min(1, p.sf / 10);
        c.globalAlpha = k;
        txt(c, WIN[id].say, W / 2, 610 + (1 - k) * 30, 44, LOOK[id].col);
        c.globalAlpha = 1;
      }
    if (o.ping)
      txt(
        c,
        Math.round(o.ping) + ' ms',
        640,
        108,
        17,
        o.ping < 90 ? '#8dff9a' : o.ping < 180 ? '#ffe04a' : '#ff7a5a'
      );
    texts = texts.filter(t => t.l-- > 0);
    for (const t of texts) {
      const k = Math.min(1, (t.m - t.l) / 7);
      txt(c, t.t, W / 2, 380, t.sz * (2.2 - 1.2 * k), t.col);
    }
  }
  function draw(c, s, o) {
    tick++;
    const [p0, p1] = s.p,
      tx = Math.min(WORLD - W, Math.max(0, (p0.x + p1.x) / 2 - W / 2));
    camX += (tx - camX) * 0.2;
    const sx = (Math.random() - 0.5) * shake,
      sy = (Math.random() - 0.5) * shake;
    shake *= 0.85;
    if (shake < 0.5) shake = 0;
    const vo = o.view,
      solo = vo && vo.solo;
    if (vo) {
      camX = (solo ? p0.x : (p0.x + p1.x) / 2) - 320;
      c.fillStyle = '#1a0d2c';
      c.fillRect(0, 0, W, H);
    }
    c.save();
    c.translate(-camX + sx, sy);
    c.drawImage(stage(o.stage), 0, 0);
    if (s.flash >= 0) {
      c.fillStyle = 'rgba(12,4,30,.72)';
      c.fillRect(-60, -40, WORLD + 120, H + 80);
    }
    for (const p of solo ? [p0] : s.p) {
      c.fillStyle = 'rgba(0,0,0,.35)';
      c.beginPath();
      c.ellipse(p.x, FLOOR + 6, 58 * (1 - Math.min(0.5, p.y / 500)), 11, 0, 0, TAU);
      c.fill();
    }
    const ord = solo ? [0] : p0.st === 'atk' ? [1, 0] : [0, 1];
    for (const i of ord)
      if (s.p[i].st === 'win') {
        const p = s.p[i],
          w = WIN[CH[p.c].id];
        for (let j = 0; j < 9; j++) {
          const [x, y, , k] = winAt(w.go, j, 9, p.sf);
          if (k <= 0) continue;
          c.save();
          c.translate(p.x + x * 100, FLOOR - y * 100);
          c.scale(k * 0.8, k * 0.8);
          shot(c, {
            k: w.k,
            x: 0, y: FLOOR,
            d: j % 2 ? 1 : -1,
            vx: 0, vy: 0,
            w: w.k === 'chat' ? 74 : 60,
            h: w.k === 'chat' ? 60 : 50,
            age: p.sf + j * 9,
            life: 99, wait: 0
          });
          c.restore();
        }
        if (p.sf % 9 === 1)
          burst(p.x + (Math.random() - 0.5) * 420, FLOOR - 230 - Math.random() * 130, 9, w.cs, 6);
      }
    for (const i of ord) {
      const p = s.p[i],
        v = view[i],
        [q, k] = poseOf(p);
      if (!v.a) v.a = q.slice();
      const kk = s.stop && s.flash < 0 ? 0 : k;
      for (let n = 0; n < 10; n++) v.a[n] += (q[n] - v.a[n]) * kk;
      const m = p.st === 'atk' ? CH[p.c].mv[p.mv] : null,
        on = m && p.sf >= m.s && p.sf < m.s + m.a,
        L = LOOK[CH[p.c].id];
      if (m && m.fx === 'dark' && on) {
        c.save();
        c.globalAlpha = 0.85;
        for (let n = 0; n < 9; n++) {
          const u = (tick * 7 + n * 47) % 400;
          c.fillStyle = n % 2 ? '#120a26' : '#3a2470';
          c.beginPath();
          c.arc(p.x + p.dir * u, FLOOR - 110 + Math.sin(n * 2 + tick * 0.2) * 75, 58, 0, TAU);
          c.fill();
        }
        c.restore();
      }
      if ((m && m.ghost) || (m && p.mv === 'super' && m.vx)) {
        v.trail.push([p.x, p.y, v.a.slice(), p.dir]);
      } else v.trail.shift();
      if (v.trail.length > 8) v.trail.shift();
      v.trail.forEach((t, n) => {
        if (n % 3 === 0) figure(c, p.c, t[2], t[0], t[1], t[3], { alpha: 0.22, sk: skin[i] });
      });
      if (s.flash === i) {
        c.save();
        c.translate(p.x, FLOOR - 140);
        c.globalAlpha = 0.75;
        for (let n = 0; n < 16; n++) {
          c.rotate(TAU / 16);
          c.fillStyle = n % 2 ? L.col : '#fff';
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(-22, -300);
          c.lineTo(22, -300);
          c.fill();
        }
        c.restore();
      }
      if (m && m.fx === 'wind' && on)
        for (let n = 0; n < 6; n++) {
          c.strokeStyle = n % 2 ? '#fff' : '#dcb283';
          c.lineWidth = 7;
          c.beginPath();
          c.ellipse(
            p.x,
            FLOOR - 30 - n * 42,
            105 + (n % 3) * 14,
            20,
            0,
            tick * 0.5 + n,
            tick * 0.5 + n + 3.6
          );
          c.stroke();
        }
      if (m && m.van && p.sf >= m.van[0] && p.sf < m.van[1] && m.tele) continue;
      if (m && m.ctr && on) {
        c.save();
        c.shadowColor = '#ff3355';
        c.shadowBlur = 30;
        c.globalAlpha = 0.75;
        c.fillStyle = '#ff4a4f';
        c.beginPath();
        c.arc(p.x, FLOOR - 145, 125 * Math.min(1, (p.sf - m.s + 2) / 6), 0, TAU);
        c.fill();
        c.strokeStyle = '#ffe2c8';
        c.lineWidth = 6;
        c.stroke();
        c.restore();
      }
      const mood = ['hit', 'knock', 'down'].includes(p.st)
        ? 'hurt'
        : p.st === 'atk' || p.st === 'win'
          ? 'yell'
          : 'ok';
      const jx = s.stop && s.flash < 0 && p.st === 'hit' ? (tick % 2 ? 5 : -5) : 0;
      figure(c, p.c, v.a, p.x + jx, p.y + (p.st === 'win' ? winHop(p) * 100 : 0), p.dir, {
        mood,
        sk: skin[i],
        alpha: m && m.ghost && on ? 0.5 : p.inv && tick % 6 < 3 ? 0.6 : 0,
        sx:
          m && m.pose === 'spin' && on
            ? Math.cos(p.sf * 0.55) * 0.9 + 0.1
            : p.st === 'win' && WIN[CH[p.c].id].spin
              ? Math.cos(p.sf * WIN[CH[p.c].id].spin) * 0.9 + 0.1
              : 1,
        ribCol: m && m.len ? '#d8303c' : 0,
        ribbon:
          m && m.fx === 'ribbon' && p.sf >= m.s - 2 && p.sf < m.s + m.a + 6
            ? Math.min(1, (p.sf - m.s + 4) / 5) *
              (m.len
                ? Math.min(m.len / 2.5, s.p[1 - i].st === 'hit' ? Math.abs(s.p[1 - i].x - p.x) / 300 : 9)
                : 1)
            : 0
      });
      if (m && m.pose === 'swing' && on) {
        c.strokeStyle = 'rgba(255,240,190,.8)';
        c.lineWidth = 26;
        c.beginPath();
        const a0 = p.dir > 0 ? -1.5 : Math.PI + 1.5;
        c.arc(p.x, FLOOR - 140, 150, a0, a0 + p.dir * 1.9, p.dir < 0);
        c.stroke();
      }
      if (
        m &&
        on &&
        (m.pose === 'moonkick' || m.pose === 'slash' || m.fx === 'riposte' || (m.str && !m.fx))
      ) {
        const up = m.pose === 'moonkick',
          y = FLOOR - p.y - (up ? 170 : 130),
          R = up ? 125 : 130;
        c.save();
        c.translate(p.x, y);
        c.scale(p.dir, 1);
        if (up) c.rotate(-0.5);
        c.globalAlpha = 0.9;
        c.fillStyle = up ? '#ffb3cf' : m.str ? L.col : m.pose === 'slash' ? '#a08bff' : '#ff5a5f';
        c.beginPath();
        c.arc(0, 0, R, -1.4, 1.4);
        c.arc(-45, 0, R * 1.02, 1.25, -1.25, true);
        c.fill();
        c.restore();
      }
      if (o.tags && o.me === i && s.ph === 'intro') txt(c, '▼ BẠN', p.x, FLOOR - 320, 26, '#8dff9a');
    }
    for (const q of s.pr) shot(c, q);
    parts = parts.filter(q => (q.l -= 1) > 0);
    for (const q of parts) {
      c.fillStyle = q.c;
      if (q.claw) {
        c.save();
        c.translate(q.x, q.y);
        c.scale(q.d, 1);
        c.globalAlpha = q.l / 16;
        for (let n = -1; n < 2; n++) {
          c.fillStyle = n ? '#ff9a3c' : '#fff0c8';
          c.beginPath();
          c.moveTo(-60, -70 + n * 34);
          c.quadraticCurveTo(20, -30 + n * 34, 65, 62 + n * 34);
          c.quadraticCurveTo(0, -4 + n * 34, -60, -70 + n * 34);
          c.fill();
        }
        c.restore();
      } else if (q.star) {
        c.save();
        c.translate(q.x, q.y);
        c.rotate(q.l);
        for (const [r, col] of [
          [1, q.c],
          [0.55, '#fff']
        ]) {
          c.fillStyle = col;
          c.beginPath();
          for (let n = 0; n < 16; n++) {
            const a = (n * Math.PI) / 8,
              R = q.r * r * (n % 2 ? 0.4 : 1);
            c.lineTo(Math.cos(a) * R, Math.sin(a) * R);
          }
          c.fill();
        }
        c.restore();
      } else {
        q.x += q.vx;
        q.y += q.vy;
        q.vy += 0.4;
        c.beginPath();
        c.arc(q.x, q.y, q.r * Math.min(1, q.l / 10), 0, TAU);
        c.fill();
      }
    }
    c.restore();
    if (!vo) {
      banner(c, s);
      hud(c, s, o);
    }
  }
  function banner(c, s) {
    if (s.flash >= 0) {
      const L = LOOK[CH[s.p[s.flash].c].id];
      c.fillStyle = L.col;
      c.fillRect(0, 142, W, 86);
      c.fillStyle = INK;
      c.fillRect(0, 142, W, 6);
      c.fillRect(0, 222, W, 6);
      txt(c, CH[s.p[s.flash].c].su.name, W / 2, 204, 54, '#fff');
    }
  }
  function reset() {
    view.forEach(v => {
      v.a = null;
      v.trail = [];
    });
    parts = [];
    texts = [];
    shake = 0;
    camX = 210;
    combo.forEach(k => (k.t = 0));
    call.forEach(k => (k.t = 0));
    dispHp = [1, 1];
  }
  const overlay = (c, s, o, tag) => {
    tick++;
    banner(c, s);
    hud(c, s, o);
    if (tag) txt(c, '▼ BẠN', tag[0], tag[1], 26, '#8dff9a');
  };
  G.Render = {
    draw, event, reset, portrait, LOOK, lookOf, skin, skins, dress, WIN, winAt, winHop, poseOf, overlay,
    clearFx: () => {
      parts = [];
      shake = 0;
    }
  };
})(window);
