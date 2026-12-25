// Dáng đánh và ăn mừng; bản 3D dùng chung file này
(function (G) {
  const { tt, CH, TAU, WIN } = G.Ve2;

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

  const flat = q => [q.t, q.F[0], q.F[1], q.B[0], q.B[1], q.f[0], q.f[1], q.b[0], q.b[1], q.rot || 0];
  // Chọn dáng theo trạng thái người chơi. Trả về [các góc, tốc độ chuyển dáng]; bản 3D dùng chung
  function poseOf(p) {
    let q = P.idle,
      k = 0.3;
    const n = p.sf;
    if (p.st === 'idle') {
      if (Math.abs(p.vx) > 0.5) {
        const a = Math.sin(tt.tick * 0.2 * Math.sign(p.vx) * p.dir);
        q = {
          t: 0.14,
          F: P.idle.F,
          B: P.idle.B,
          f: [a * 0.6 + 0.05, a * 0.6 - 0.25 - Math.max(0, -a) * 0.3],
          b: [-a * 0.6 + 0.05, -a * 0.6 - 0.25 - Math.max(0, a) * 0.3]
        };
        k = 0.5;
      } else {
        const a = Math.sin(tt.tick * 0.09) * 0.06;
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

  Object.assign(G.Ve2, { winHop, winAt, poseOf });
})(window);
