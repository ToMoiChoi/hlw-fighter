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
  // bánh răng tám răng, lỗ giữa
  function banhRang(c, r, col) {
    path(
      c,
      () => {
        for (let i = 0; i < 32; i++) {
          const a = (i * TAU) / 32,
            R = r * (i % 4 < 2 ? 1 : 0.76);
          c.lineTo(Math.cos(a) * R, Math.sin(a) * R);
        }
        c.closePath();
      },
      col,
      4
    );
    path(c, () => ell(c, 0, 0, r * 0.34, r * 0.34), '#9c1522', 3);
  }
  // tia sét gấp khúc nối hai điểm, đổi dáng theo tuổi viên đạn
  function tiaSet(c, x0, y0, x1, y1, lech, age, day) {
    c.lineCap = c.lineJoin = 'round';
    for (const [w, col] of [
      [day + 8, '#c8202f'],
      [day, '#ffd23c'],
      [day * 0.4, '#ffffff']
    ]) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x0, y0);
      for (let i = 1; i < 7; i++) {
        const k = Math.sin(i * 4.1 + Math.floor(age / 3) * 2.3) * lech,
          n = Math.hypot(x1 - x0, y1 - y0) || 1;
        c.lineTo(
          x0 + ((x1 - x0) * i) / 7 - ((y1 - y0) / n) * k,
          y0 + ((y1 - y0) * i) / 7 + ((x1 - x0) / n) * k
        );
      }
      c.lineTo(x1, y1);
      c.stroke();
    }
  }
  // rồng lửa: thân uốn lượn kéo dài phía sau, đầu ở gốc toạ độ, quay mặt sang phải
  function rongLua(c, age) {
    const than = i => [-i * 19, Math.sin(i * 0.62 - age * 0.35) * 6 * Math.min(4, i * 0.6)];
    for (const [them, col] of [
      [7, INK],
      [2, '#d3202e'],
      [-9, '#ff8a24']
    ])
      for (let i = 15; i > 0; i--) {
        const [x, y] = than(i);
        c.fillStyle = col;
        c.beginPath();
        c.arc(x, y, Math.max(1, 34 - i * 1.9 + them), 0, TAU);
        c.fill();
      }
    for (let i = 13; i > 1; i -= 2) {
      const [x, y] = than(i),
        r = 34 - i * 1.9;
      path(
        c,
        () => {
          c.moveTo(x - 9, y - r + 3);
          c.lineTo(x - 17, y - r - 17);
          c.lineTo(x + 9, y - r + 2);
          c.closePath();
        },
        '#ffd23c',
        3
      );
    }
    // bờm, sừng, hàm, mắt, râu
    path(
      c,
      () => {
        for (let i = 0; i < 18; i++) {
          const a = (i * TAU) / 18,
            R = i % 2 ? 38 : 57 + Math.sin(age * 0.6 + i) * 4;
          c.lineTo(-10 + Math.cos(a) * R, Math.sin(a) * R);
        }
        c.closePath();
      },
      '#ff8a24'
    );
    for (const k of [0, 14])
      path(
        c,
        () => {
          c.moveTo(-6 + k, -26);
          c.quadraticCurveTo(-18 + k, -58, -52 + k, -66);
          c.quadraticCurveTo(-26 + k, -46, 8 + k, -28);
          c.closePath();
        },
        '#ffe9a8',
        4
      );
    path(
      c,
      () => {
        c.moveTo(-22, -28);
        c.quadraticCurveTo(14, -42, 32, -20);
        c.lineTo(66, -16);
        c.quadraticCurveTo(76, -4, 62, 4);
        c.lineTo(24, 8);
        c.lineTo(54, 24);
        c.quadraticCurveTo(38, 38, 4, 32);
        c.quadraticCurveTo(-34, 28, -22, -28);
        c.closePath();
      },
      '#d3202e'
    );
    c.fillStyle = '#fff';
    for (const [x, y, k] of [
      [34, 7, 1],
      [50, 5, 1],
      [40, 18, -1]
    ]) {
      c.beginPath();
      c.moveTo(x - 5, y);
      c.lineTo(x + 5, y);
      c.lineTo(x, y + 10 * k);
      c.fill();
    }
    path(c, () => ell(c, 14, -14, 10, 7, 0.3), '#ffe04a', 3);
    c.fillStyle = INK;
    c.beginPath();
    c.arc(17, -13, 3.5, 0, TAU);
    c.fill();
    c.strokeStyle = '#ffd23c';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(62, -8);
    c.quadraticCurveTo(72, -44, 34 + Math.sin(age * 0.5) * 8, -56);
    c.stroke();
  }
  function cauLua(c, q, r) {
    // quả bóng chày bốc cháy, đuôi lửa kéo ngược hướng bay
    const v = Math.hypot(q.vx, q.vy) || 1,
      goc = Math.atan2(q.vy, -q.vx);
    c.save();
    c.shadowColor = '#ff5a1e';
    c.shadowBlur = 26;
    c.rotate(goc);
    for (const [k, col] of [
      [1.35, '#ff4a1e'],
      [1.05, '#ff9a2e'],
      [0.8, '#ffe04a']
    ])
      path(
        c,
        () => {
          const dai = r * k * (v > 1 ? 2.6 : 1.3);
          c.moveTo(0, -r * k);
          for (let i = 1; i < 6; i++)
            c.lineTo(
              (dai * i) / 6,
              r * k * (i % 2 ? -0.45 : -0.75) * (1 - i / 7) + Math.sin(q.age * 0.9 + i) * 4
            );
          c.lineTo(dai, Math.sin(q.age * 0.7) * r * 0.3);
          for (let i = 5; i > 0; i--)
            c.lineTo(
              (dai * i) / 6,
              r * k * (i % 2 ? 0.45 : 0.75) * (1 - i / 7) + Math.cos(q.age * 0.9 + i) * 4
            );
          c.lineTo(0, r * k);
          c.arc(0, 0, r * k, Math.PI / 2, -Math.PI / 2);
          c.closePath();
        },
        col,
        k > 1.2 ? 5 : 0.01
      );
    c.restore();
    c.rotate(q.age * 0.4 * q.d);
    path(c, () => ell(c, 0, 0, r * 0.72, r * 0.72), '#fff6df', 4);
    c.strokeStyle = '#d3202e';
    c.lineWidth = r * 0.1;
    for (const k of [-1, 1]) {
      c.beginPath();
      c.arc(k * r * 0.8, 0, r * 0.52, k > 0 ? 2.2 : -0.9, k > 0 ? 4.1 : 0.9);
      c.stroke();
    }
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
    } else if (q.k === 'ngocrong') {
      cauLua(c, q, 30);
      path(c, () => ell(c, 0, 0, 24, 24), '#ff9a1c', 4);
      c.fillStyle = '#d3202e';
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const R = i % 2 ? 5.5 : 14;
        c.lineTo(Math.cos((i * TAU) / 10) * R, Math.sin((i * TAU) / 10) * R);
      }
      c.fill();
      c.fillStyle = 'rgba(255,255,255,.75)';
      c.beginPath();
      c.arc(-9, -11, 5, 0, TAU);
      c.fill();
    } else if (q.k === 'rong') {
      c.shadowColor = '#ff5a1e';
      c.shadowBlur = 18;
      c.scale(d, 1);
      rongLua(c, q.age);
    } else if (q.k === 'setdien') {
      c.shadowColor = '#ffd23c';
      c.shadowBlur = 24;
      tiaSet(c, -58, 0, 58, 0, 17, q.age, 11);
    } else if (q.k === 'banhrang') {
      c.rotate(q.age * 0.16 * d);
      banhRang(c, 32, '#ffc02e');
    } else if (q.k === 'machdien') {
      c.globalAlpha = Math.min(1, q.life / 20);
      const r = 100 * Math.min(1, q.age / 8);
      path(c, () => ell(c, 0, 26, r, 15), '#9c1522', 4);
      c.shadowColor = '#ffd23c';
      c.shadowBlur = 16;
      tiaSet(c, -r * 0.85, 24, r * 0.85, 24, 9, q.age, 4);
      for (const k of [-0.55, 0, 0.55])
        tiaSet(c, k * r, 24, k * r + 8, -30 - 14 * Math.sin(q.age * 0.3 + k * 9), 9, q.age + k * 20, 4);
    } else if (q.k === 'nodien') {
      const k = Math.min(1, q.age / 6);
      c.shadowColor = '#ffd23c';
      c.shadowBlur = 26;
      c.save();
      c.rotate(q.age * 0.12);
      c.scale(k, k);
      banhRang(c, 84, '#ffc02e');
      c.restore();
      tiaSet(c, 0, -250 * k, 0, 95, 26, q.age, 16);
    } else if (q.k === 'lua' || q.k === 'saochoi') {
      cauLua(c, q, q.k === 'lua' ? 30 : 58);
    } else if (q.k === 'vitcon') vitCon(c);
    else if (q.k === 'ball') {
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
  // Vịt con cao su, mặt quay sang phải
  function vitCon(c) {
    path(c, () => ell(c, 0, 0, 30, 21), '#ffd21f', 4);
    path(c, () => ell(c, 33, -26, 11, 5), '#ff8a1c', 3);
    path(c, () => ell(c, 13, -28, 17, 17), '#ffd21f', 4);
    c.fillStyle = INK;
    c.beginPath();
    c.arc(19, -32, 3.5, 0, TAU);
    c.fill();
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
    else if (t === 'parry') call[i] = { t: 55, n: 'ĐỠ CHUẨN!' };
    else if (t === 'grab') call[i] = { t: 26, n: 'ĐẤM + ĐÁ ĐỂ GỠ!' };
    else if (t === 'tech') call[i] = { t: 55, n: 'GỠ QUẬT!' };
    else if (t === 'chain') call[i] = { t: 60, n: CH[s.p[i].c].mv[x].name };
    else if (t === 'quake') {
      burst(x, FLOOR - 8, 22, ['#8b7a78', '#ff9a3c', '#d8c3b4'], 12);
      tt.shake = 15;
    } else if (t === 'vanish' || t === 'appear')
      burst(x, FLOOR - 130, 22, rieng ? rieng.mau : ['#8d7bff', '#4a2f94', '#1b1826'], 9);
    else if (t === 'moonkick') burst(x, FLOOR - 40, 14, ['#ff8fb4', '#fff', '#ffd6e6'], 8);
    else if (t === 'splash') {
      burst(x, FLOOR - 15, 22, rieng ? rieng.mau : ['#7dff5a', '#d8ff9a', '#4fe0d0'], 10);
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
    } else if (t === 'parry' || t === 'tech') {
      tt.parts.push({ star: 1, x, y: fy, l: 14, r: 80, c: t === 'parry' ? '#ffe04a' : '#9affc8' });
      burst(x, fy, 20, ['#fff', '#ffe04a', '#7fd0ff'], 11);
      tt.shake = Math.max(tt.shake, 7);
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

  Object.assign(G.Ve2, { call, combo, vitCon, shot, burst, event });
})(window);
