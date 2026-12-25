// Vẽ 2D: áo gốc riêng của từng võ sĩ (ao trong `hinh`). Trang phục có fit thì vẽ theo thông số ở than.js
(function (G) {
  const { tt, TAU, path } = G.Ve2;

  // body(màu, nửa eo, nửa vai) vẽ thân áo trơn; skirt(1 = kẻ caro) vẽ váy; dir hướng quay mặt
  const AO_GOC = {
    zola(c, L, body, skirt, dir) {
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
    },
    choang(c, L, body, skirt, dir) {
      body(L.top, 30);
      path(
        c,
        () => {
          c.moveTo(-32, -84);
          c.quadraticCurveTo(-62, -20, -50 + Math.sin(tt.tick * 0.1) * 5, 42);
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
    },
    caVat(c, L, body, skirt, dir) {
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
    },
    blouse(c, L, body, skirt, dir) {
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
    },
    trang(c, L, body, skirt, dir) {
      body(L.top, 30, 36);
      c.strokeStyle = '#8f1420';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(5, -95, 15, 0.2, 2.9);
      c.stroke();
      c.fillStyle = '#fff0c8'; // trăng khuyết trên ngực
      c.beginPath();
      c.arc(4, -48, 16, 0.9, TAU - 0.9);
      c.arc(13, -48, 12.5, TAU - 1.55, 1.55, true);
      c.fill();
    },
    khoac(c, L, body, skirt, dir) {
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
    },
    long(c, L, body, skirt, dir) {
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
    },
    no(c, L, body, skirt, dir) {
      body(L.top);
      skirt(1);
      c.fillStyle = '#cfd4ea';
      for (const y of [-40, -26, -12]) {
        c.beginPath();
        c.arc(8, y, 2.5, 0, TAU);
        c.fill();
      }
      const w = Math.sin(tt.tick * 0.1) * 3;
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
  };

  Object.assign(G.Ve2, { AO_GOC });
})(window);
