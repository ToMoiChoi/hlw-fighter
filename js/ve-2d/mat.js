// Vẽ 2D: mắt, miệng, kính, mặt nạ
(function (G) {
  const { INK, TAU, TAM, path, ell } = G.Ve2;
  const [X, Y] = TAM;

  function kinh(c, kieu, mau) {
    const r = 12;
    c.strokeStyle = mau;
    c.lineWidth = 4;
    c.beginPath();
    for (const x of [-7, 23]) {
      if (kieu === 'vuong') c.roundRect(X + x - 12, Y - 8, 24, 19, 5);
      else if (kieu === 'nua') {
        // gọng nửa: chỉ có viền trên
        c.moveTo(X + x - 12, Y + 3);
        c.lineTo(X + x - 12, Y - 7);
        c.lineTo(X + x + 12, Y - 7);
        c.lineTo(X + x + 12, Y + 3);
      } else {
        c.moveTo(X + x + r, Y + 1);
        c.arc(X + x, Y + 1, r, 0, TAU);
      }
    }
    c.moveTo(X + 5, Y);
    c.lineTo(X + 11, Y);
    c.moveTo(X - 19, Y - 2);
    c.lineTo(X - 33, Y - 5);
    c.stroke();
  }
  // mắt kiểu One Piece: tròng trắng to, con ngươi nhỏ
  function matOP(c, x, y, sac, iris, mi) {
    c.beginPath();
    if (sac) {
      c.moveTo(x - 9, y - 2);
      c.lineTo(x + 9, y - 5);
      c.quadraticCurveTo(x + 8, y + 6, x, y + 6);
      c.quadraticCurveTo(x - 7, y + 5, x - 9, y - 2);
    } else c.ellipse(x, y, 7.5, 9, 0, 0, TAU);
    c.fillStyle = '#fff';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 2.5;
    c.stroke();
    c.fillStyle = sac ? iris : INK;
    c.beginPath();
    c.arc(x + 1.5, y + (sac ? 0.5 : 0), sac ? 3.4 : 2.8, 0, TAU);
    c.fill();
    if (mi) {
      c.lineWidth = 2;
      c.beginPath();
      for (const k of [-1, 1]) {
        c.moveTo(x + k * 5, y - 7);
        c.lineTo(x + k * 9, y - 11);
      }
      c.stroke();
    }
  }
  // đầu lâu: hốc mắt to, lỗ mũi, hàm răng
  function dauLau(c, mood) {
    c.fillStyle = c.strokeStyle = INK;
    c.beginPath();
    for (const x of [-5, 22]) {
      c.moveTo(X + x + 10, Y);
      c.ellipse(X + x, Y, 10, mood === 'hurt' ? 4 : 11, 0, 0, TAU);
    }
    c.moveTo(X + 9, Y + 9);
    c.lineTo(X + 13, Y + 16);
    c.lineTo(X + 5, Y + 16);
    c.fill();
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(X - 7, Y + 25);
    c.lineTo(X + 25, Y + 25);
    for (const x of [-3, 3, 9, 15, 21]) {
      c.moveTo(X + x, Y + 20);
      c.lineTo(X + x, Y + 30);
    }
    c.stroke();
  }
  // mood: ok | hurt | yell
  function mat(c, L, mood) {
    const net = L.mat || {};
    if (L.soNguoi) return dauLau(c, mood);
    const eye = (x, y) => {
      if (net.kieu && mood !== 'hurt') return matOP(c, x, y, net.kieu === 'sac', net.iris, net.mi);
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
    c.strokeStyle = net.mauMay || INK;
    c.lineWidth = net.may > 1.6 ? 6 : 4;
    c.beginPath();
    c.moveTo(X - 14, Y - 13);
    c.lineTo(X + 1, Y - 10);
    c.moveTo(X + 15, Y - 10);
    c.lineTo(X + 29, Y - 13);
    c.stroke();
    c.strokeStyle = INK;
    c.lineWidth = 3.5;
    c.beginPath();
    if (mood === 'hurt') c.ellipse(X + 9, Y + 22, 6, 5, 0, 0, TAU);
    else if (mood === 'yell') {
      c.fillStyle = '#7a1c2a';
      c.ellipse(X + 9, Y + 21, 9, 8, 0, 0, TAU);
      c.fill();
    } else if (net.cuoi) {
      // cười nhe răng
      c.fillStyle = '#fff';
      c.moveTo(X - 6, Y + 17);
      c.quadraticCurveTo(X + 9, Y + 23, X + 25, Y + 16);
      c.quadraticCurveTo(X + 20, Y + 31, X + 9, Y + 31);
      c.quadraticCurveTo(X - 2, Y + 30, X - 6, Y + 17);
      c.fill();
      c.moveTo(X - 2, Y + 25);
      c.quadraticCurveTo(X + 9, Y + 28, X + 21, Y + 24);
    } else if (net.meu) {
      c.moveTo(X + 1, Y + 23);
      c.quadraticCurveTo(X + 9, Y + 18, X + 17, Y + 23);
    } else {
      c.moveTo(X + 1, Y + 19);
      c.quadraticCurveTo(X + 10, Y + 25, X + 18, Y + 18);
    }
    c.stroke();
    if (net.ma) {
      c.fillStyle = 'rgba(255,95,120,.38)';
      for (const x of [-15, 28]) {
        c.beginPath();
        c.ellipse(X + x, Y + 13, 7, 5, 0, 0, TAU);
        c.fill();
      }
    }
    if (L.kinh) kinh(c, ...L.kinh);
  }
  function matNa(c, L, mood) {
    path(c, () => ell(c, X + 9, Y + 1, 30, 41), L.matNa ? L.matNa[0] : '#f8f7fb');
    c.fillStyle = INK;
    for (const x of [-4, 22]) {
      c.beginPath();
      c.ellipse(X + x, Y - 3, 6.5, mood === 'hurt' ? 2 : 5, 0, 0, TAU);
      c.fill();
    }
    c.fillStyle = L.matNa ? L.matNa[1] : '#8a86b8';
    if (L.matNa)
      for (const x of [-4, 22]) {
        c.beginPath();
        c.ellipse(X + x, Y - 3, 4.5, 2.5, 0, 0, TAU);
        c.fill();
      }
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

  Object.assign(G.Ve2, { mat, matNa });
})(window);
