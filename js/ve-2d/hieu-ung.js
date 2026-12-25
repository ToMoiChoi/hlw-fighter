// Vẽ 2D: đạn, tia lửa, chữ hiện giữa màn hình
(function (G) {
  const { tt, CH, FLOOR, INK, TAU, path, ell, pillow, gift, chieuCua, tenChieu } = G.Ve2;

  const combo = [
    { n: 0, t: 0, d: 0 },
    { n: 0, t: 0, d: 0 }
  ]; // số đòn combo đang hiện của hai bên

  const call = [
    { t: 0, n: '' },
    { t: 0, n: '' }
  ]; // tên chiêu độc nhất hiện dưới thanh máu

  // ---------- đạn & hiệu ứng ----------
  function saoBang(c, r) {
    // sao tám cánh: bốn cánh dài, bốn cánh ngắn
    for (const [k, col, lw] of [
      [1, '#6cc6ff', 4],
      [0.6, '#ffffff', 0.01]
    ])
      path(
        c,
        () => {
          for (let i = 0; i < 16; i++) {
            const a = (i * TAU) / 16,
              R = r * k * (i % 2 ? 0.42 : i % 4 ? 0.72 : 1);
            c.lineTo(Math.cos(a) * R, Math.sin(a) * R);
          }
          c.closePath();
        },
        col,
        lw
      );
  }
  function shot(c, q, loai = q.k) {
    if (loai !== q.k) q = Object.assign({}, q, { k: loai });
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
    } else if (q.k === 'saobang') {
      c.shadowColor = '#5ac8ff';
      c.shadowBlur = 24;
      c.rotate(q.age * 0.12 * d);
      saoBang(c, 52);
    } else if (q.k === 'vuongmien') {
      c.shadowColor = '#5ac8ff';
      c.shadowBlur = 26;
      path(
        c,
        () => {
          c.moveTo(-58, 66);
          for (const [x, y] of [
            [-72, -30],
            [-38, 14],
            [-34, -62],
            [-12, 4],
            [0, -92],
            [12, 4],
            [34, -62],
            [38, 14],
            [72, -30],
            [58, 66]
          ])
            c.lineTo(x, y);
          c.closePath();
        },
        '#8fdcff',
        6
      );
      c.shadowBlur = 0;
      c.fillStyle = '#e8f8ff';
      for (const [x, y] of [
        [-34, -44],
        [0, -70],
        [34, -44]
      ]) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 7, 34);
        c.lineTo(x - 7, 34);
        c.fill();
      }
      path(c, () => c.roundRect(-62, 44, 124, 26, 8), '#4fa8f0', 5);
      c.translate(0, 57);
      saoBang(c, 24);
    } else if (q.k === 'tornado')
      for (let i = 0; i < 9; i++) {
        const y = 125 - i * 31,
          r = 22 + i * 8,
          o = Math.sin(tt.tick * 0.3 + i) * 12;
        c.strokeStyle = INK;
        c.lineWidth = 17;
        c.beginPath();
        c.ellipse(o, y, r, 10, 0, tt.tick * 0.4 + i, tt.tick * 0.4 + i + 4.9);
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
      tt.parts.push({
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
    tt.texts = [{ t, l, m: l, col: col || '#ffe04a', sz: sz || 110 }];
  };
  function event(e, s) {
    const [t, i, x, y] = e,
      fy = FLOOR - y,
      rieng = i >= 0 ? chieuCua(s, i) : null;
    if (t === 'win') tt.texts = [];
    else if (t === 'unique') call[i] = { t: 75, n: tenChieu(s, i, 'un') };
    else if (t === 'chain') call[i] = { t: 60, n: CH[s.p[i].c].mv[x].name };
    else if (t === 'quake') {
      burst(x, FLOOR - 8, 22, ['#8b7a78', '#ff9a3c', '#d8c3b4'], 12);
      tt.shake = 15;
    } else if (t === 'vanish' || t === 'appear')
      burst(x, FLOOR - 130, 22, ['#8d7bff', '#4a2f94', '#1b1826'], 9);
    else if (t === 'moonkick') burst(x, FLOOR - 40, 14, ['#ff8fb4', '#fff', '#ffd6e6'], 8);
    else if (t === 'splash') {
      burst(x, FLOOR - 15, 22, ['#7dff5a', '#d8ff9a', '#4fe0d0'], 10);
      tt.shake = 6;
    } else if (t === 'bounce') burst(x, FLOOR - 10, 10, ['#ffd84a', '#ff7b2e'], 7);
    else if (t === 'claw')
      tt.parts.push({ claw: 1, x: x + y * 90, y: FLOOR - 140, d: e[4] % 2 ? -y : y, l: 16 });
    else if (t === 'giftpop') burst(x, fy, 26, ['#e2475f', '#ffd84a', '#3f9c5a', '#fff'], 11);
    else if (t === 'boxland') {
      burst(x, FLOOR - 8, 24, ['#d3222e', '#ffd84a', '#fff'], 12);
      tt.shake = 16;
    } else if (t === 'blanket') burst(x, fy, 20, ['#d8c4a0', '#f1e6cc', '#fff'], 8);
    else if (t === 'bind') burst(x, fy, 24, ['#b8242f', '#ffd05c', '#fff'], 9);
    else if (t === 'shield') burst(x, fy, 12, rieng ? rieng.mau : ['#ff4a4f', '#ffe2c8'], 7);
    else if (t === 'counter') {
      burst(x, fy, 30, rieng ? rieng.mau : ['#ff4a4f', '#ffe2c8', '#fff'], 14);
      tt.shake = 14;
    }
    if (t === 'light' || t === 'heavy' || t === 'throw') {
      const big = t !== 'light',
        danh = chieuCua(s, 1 - i); // i là người trúng đòn
      tt.parts.push({ star: 1, x, y: fy, l: big ? 13 : 9, r: big ? 78 : 50, c: danh ? danh.col : '#ffe04a' });
      burst(x, fy, big ? 16 : 8, danh ? danh.mau : ['#fff', '#ffe04a', '#ff7b2e'], big ? 11 : 7);
      tt.shake = Math.max(tt.shake, big ? 13 : 5);
      const k = combo[1 - i];
      combo[1 - i] = { n: e[5], t: e[5] > 1 ? 70 : 0, d: e[5] > 1 ? k.d + e[4] : e[4], p: 8 };
    } else if (t === 'block') {
      tt.parts.push({ star: 1, x, y: fy, l: 8, r: 38, c: '#7fd0ff' });
      burst(x, fy, 6, ['#bfe9ff', '#5ab4ff'], 6);
    } else if (t === 'clash' || t === 'reflect') {
      burst(x, fy, 18, ['#fff', '#b9fff4', '#ffd05c'], 10);
      tt.shake = 8;
    } else if (t === 'boom') tt.shake = 11;
    else if (t === 'thud' || t === 'land') {
      burst(s.p[i].x, FLOOR, t === 'thud' ? 12 : 4, ['#d8c3b4', '#a58d84'], t === 'thud' ? 6 : 3);
      if (t === 'thud') tt.shake = 8;
    } else if (t === 'fight') say('ĐÁNH!', 50);
    else if (t === 'ko') {
      say(i < 0 ? 'HOÀ K.O.!' : 'K.O.!', 100, '#ff4038', 170);
      tt.shake = 24;
    } else if (t === 'timeup') say('HẾT GIỜ!', 100);
  }

  Object.assign(G.Ve2, { call, combo, shot, burst, event });
})(window);
