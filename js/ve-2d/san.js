// Vẽ 2D: sân Căn bếp và Sân thượng
(function (G) {
  const { WORLD, H, FLOOR, INK, TAU, path, ell } = G.Ve2;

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

  Object.assign(G.Ve2, { stage });
})(window);
