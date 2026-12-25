// Vẽ 2D: thân áo
(function (G) {
  const { tt, TAU, path, ell } = G.Ve2;

  function fitted(c, L, body, dir) {
    // thân áo theo thông số trong SKINS
    if (L.rang) {
      // bánh răng lớn sau lưng
      path(
        c,
        () => {
          for (let i = 0; i < 48; i++) {
            const a = (i * TAU) / 48 + tt.tick * 0.02,
              r = i % 4 < 2 ? 62 : 51;
            c.lineTo(-8 + Math.cos(a) * r, -52 + Math.sin(a) * r);
          }
          c.closePath();
        },
        L.rang,
        4
      );
      path(c, () => ell(c, -8, -52, 38, 38), '#9c1522', 4);
    }
    if (L.canh)
      for (const k of [0.75, 1]) {
        path(
          c,
          () => {
            c.moveTo(-6, -70);
            c.quadraticCurveTo(-60 * k, -150 * k, -118 * k, -140 * k);
            c.quadraticCurveTo(-132 * k, -90, -124 * k, -28);
            c.quadraticCurveTo(-100 * k, -56, -84 * k, -10);
            c.quadraticCurveTo(-62 * k, -46, -44 * k, -8);
            c.quadraticCurveTo(-26 * k, -36, -6, -26);
            c.closePath();
          },
          L.canh[0],
          4
        );
        c.strokeStyle = L.canh[1];
        c.lineWidth = 3;
        c.beginPath();
        for (const [x, y] of [
          [-118, -140 * k],
          [-124, -28],
          [-84, -10]
        ]) {
          c.moveTo(-8, -66);
          c.lineTo(x * k, y);
        }
        c.stroke();
      }
    if (L.vit)
      path(
        c,
        () => {
          c.moveTo(-20, -30);
          c.quadraticCurveTo(-58, -30, -72, -54);
          c.quadraticCurveTo(-66, -4, -20, 0);
          c.closePath();
        },
        L.vit[0]
      );
    if (L.choang)
      path(
        c,
        () => {
          c.moveTo(8, -88);
          c.quadraticCurveTo(-34, -92, -42, -50);
          c.quadraticCurveTo(-52, 10, -72, 62);
          c.lineTo(-8, 56);
          c.closePath();
        },
        L.choang
      );
    body(L.top);
    if (L.vit) {
      path(c, () => ell(c, 0, -34, 35, 42), L.vit[0]);
      c.fillStyle = L.vit[2];
      c.beginPath();
      c.ellipse(10, -32, 22, 31, 0, 0, TAU);
      c.fill();
    }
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
    if (L.chu) {
      c.save();
      c.translate(3, 0);
      c.scale(dir, 1); // không để chữ bị ngược khi quay mặt sang trái
      c.fillStyle = L.chu[2];
      c.font = '900 17px "Arial Black",Arial';
      c.textAlign = 'center';
      c.fillText(L.chu[0], 0, -46, 50);
      c.fillText(L.chu[1], 0, -28, 50);
      c.restore();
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
    if (L.fit) fitted(c, L, body, dir);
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
      c.fillStyle = '#fff0c8'; // trăng khuyết trên ngực
      c.beginPath();
      c.arc(4, -48, 16, 0.9, TAU - 0.9);
      c.arc(13, -48, 12.5, TAU - 1.55, 1.55, true);
      c.fill();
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
  }

  Object.assign(G.Ve2, { torso });
})(window);
