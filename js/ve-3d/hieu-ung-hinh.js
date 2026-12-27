// Vẽ 3D: hình vẽ sẵn cho hiệu ứng chiêu (liềm trăng, vết cào, vết nứt…)
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const {
    T, PI, tex, hoaTuyet
  } = G.Ve3;


  // ---------- hiệu ứng của chiêu độc nhất: mỗi loại có sẵn vài bản, dùng xoay vòng ----------
  const pops = {},
    decal = (map, c, w, h) =>
      new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ map, color: c, transparent: true, depthWrite: false, side: T.DoubleSide })
      );
  const crescT = tex(256, 256, c => {
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(110, 128, 120, 0, PI * 2);
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(62, 128, 122, 0, PI * 2);
    c.fill();
  });
  const clawT = tex(256, 256, c => {
    for (let n = 0; n < 3; n++) {
      const y = n * 52;
      for (const [f, k] of [
        ['#ff8a2e', 1],
        ['#fff4d0', 0.45]
      ]) {
        c.fillStyle = f;
        c.beginPath();
        c.moveTo(12, 14 + y);
        c.quadraticCurveTo(150, 34 + y, 244, 140 + y);
        c.quadraticCurveTo(130, 34 + y + 38 * k, 12, 14 + y);
        c.fill();
      }
    }
  });
  const pawT = tex(128, 128, c => {
    c.fillStyle = '#fff';
    for (const [x, y, a, b] of [
      [64, 84, 26, 34],
      [34, 36, 11, 17],
      [64, 26, 12, 18],
      [94, 36, 11, 17]
    ]) {
      c.beginPath();
      c.ellipse(x, y, a, b, 0, 0, PI * 2);
      c.fill();
    }
  });
  const crackT = tex(512, 512, c => {
    c.translate(256, 256);
    const g = c.createRadialGradient(0, 0, 10, 0, 0, 240);
    g.addColorStop(0, 'rgba(255,150,50,.85)');
    g.addColorStop(1, 'rgba(255,90,20,0)');
    c.fillStyle = g;
    c.fillRect(-256, -256, 512, 512);
    c.lineCap = c.lineJoin = 'round';
    for (const [w, col] of [
      [16, '#1b1020'],
      [6, '#ffcf5c']
    ])
      for (let i = 0; i < 11; i++) {
        c.strokeStyle = col;
        c.beginPath();
        c.moveTo(0, 0);
        for (let k = 1; k < 6; k++) {
          const a = (i * PI * 2) / 11 + Math.sin(i * 7 + k * 5) * 0.22,
            r = k * (36 + (i % 3) * 5);
          c.lineWidth = w * (1.15 - k * 0.1);
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.stroke();
      }
  });
  const moonT = tex(256, 256, c => {
    const g = c.createRadialGradient(128, 128, 80, 128, 128, 127);
    g.addColorStop(0, 'rgba(255,60,80,1)');
    g.addColorStop(0.25, 'rgba(255,60,80,.55)');
    g.addColorStop(1, 'rgba(255,60,80,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    c.fillStyle = '#ff5a5f';
    c.beginPath();
    c.arc(128, 128, 88, 0, PI * 2);
    c.fill();
    c.strokeStyle = '#ffe2c8';
    c.lineWidth = 5;
    c.stroke();
    c.fillStyle = 'rgba(150,20,45,.45)';
    for (const [x, y, r] of [
      [98, 100, 20],
      [155, 140, 26],
      [120, 170, 13],
      [160, 88, 11]
    ]) {
      c.beginPath();
      c.arc(x, y, r, 0, PI * 2);
      c.fill();
    }
  });
  const tuyetT = tex(256, 256, c => {
    c.fillStyle = 'rgba(110,200,255,.38)';
    c.strokeStyle = '#fff';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(128, 128, 118, 0, PI * 2);
    c.fill();
    c.stroke();
    hoaTuyet(c, 128, 128, 108);
  });

  Object.assign(G.Ve3, {
    pops, crescT, clawT, pawT, crackT, moonT, tuyetT, decal
  });
})(window);
