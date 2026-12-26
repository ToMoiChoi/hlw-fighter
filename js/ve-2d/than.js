// Vẽ 2D: thân áo
(function (G) {
  const { tt, TAU, path, ell, AO_GOC } = G.Ve2;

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
    if (L.duoi) path(c, () => ell(c, -38, -8, 17, 16), L.duoi, 4);
    body(L.top);
    if (L.hoNguc) {
      // áo mở: ngực trần giữa hai vạt áo
      c.fillStyle = L.skin;
      c.beginPath();
      c.moveTo(-6, -92);
      c.lineTo(20, -92);
      c.quadraticCurveTo(22, -40, 18, 4);
      c.lineTo(-2, 4);
      c.quadraticCurveTo(-8, -40, -6, -92);
      c.fill();
    }
    if (L.seoX) {
      c.strokeStyle = '#b0604a';
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(-1, -66);
      c.lineTo(15, -44);
      c.moveTo(15, -66);
      c.lineTo(-1, -44);
      c.stroke();
    }
    if (L.soMi) {
      // sơ mi và cà vạt lộ giữa hai ve áo vest
      path(c, () => (c.moveTo(-10, -93), c.lineTo(22, -93), c.lineTo(8, -34), c.closePath()), L.soMi[0], 3);
      path(c, () => (c.moveTo(3, -90), c.lineTo(12, -90), c.lineTo(14, -50), c.lineTo(8, -40), c.lineTo(2, -50), c.closePath()), L.soMi[1], 3);
    }
    if (L.thung) {
      path(c, () => c.roundRect(-66, -92, 40, 66, 7), L.thung, 4);
      path(c, () => c.roundRect(-70, -98, 48, 13, 4), '#16202a', 3);
      c.fillStyle = '#ffd23c';
      c.fillRect(-64, -60, 36, 10);
    }
    if (L.tuiQua) {
      path(c, () => ell(c, -46, -52, 30, 38), L.tuiQua, 4);
      path(c, () => c.roundRect(-52, -100, 24, 18, 5), L.tuiQua, 3);
      path(c, () => c.rect(-48, -112, 16, 14), '#ffd84a', 3);
    }
    if (L.khan) {
      path(c, () => c.roundRect(-20, -98, 44, 14, 7), L.khan, 4);
      path(c, () => c.roundRect(8, -90, 13, 36, 5), L.khan, 4);
    }
    if (L.chuong) path(c, () => ell(c, 7, -82, 9, 10), '#ffc81e', 3);
    if (L.denNhay)
      for (let i = 0; i < 14; i++) path(c, () => ell(c, Math.sin(i * 1.9) * 26, -86 + i * 6.2, 4.5, 4.5), ['#ff3b4e', '#ffd23c', '#4fd0ff', '#7dff6a'][i % 4], 2);
    if (L.hopLung) {
      path(c, () => c.rect(-66, -86, 38, 50), L.hopLung, 4);
      c.fillStyle = '#ffd84a';
      c.fillRect(-52, -84, 10, 46);
    }
    if (L.coDua) {
      path(c, () => c.rect(-52, -150, 6, 70), '#3a3644', 2);
      for (let i = 0; i < 12; i++) path(c, () => c.rect(-100 + (i % 4) * 12, -150 + Math.floor(i / 4) * 12, 12, 12), (i + Math.floor(i / 4)) % 2 ? '#ffffff' : '#1b1822', 1);
    }
    if (L.tapDe) {
      path(c, () => c.roundRect(-13, -70, 32, 34, 5), L.tapDe, 4);
      path(c, () => (c.moveTo(-24, -34), c.lineTo(28, -34), c.lineTo(32, 26), c.quadraticCurveTo(3, 34, -28, 26), c.closePath()), L.tapDe, 4);
      path(c, () => c.roundRect(-6, -14, 22, 18, 4), '#fff0c8', 3);
    }
    if (L.vayN) {
      const [mau, dai = 0.42, vien] = L.vayN,
        y = -10 + dai * 104,
        r = 26 + dai * 34;
      path(c, () => (c.moveTo(-26, -10), c.lineTo(26, -10), c.lineTo(r, y), c.quadraticCurveTo(0, y + 9, -r, y), c.closePath()), mau);
      if (vien) {
        c.strokeStyle = vien;
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(-r + 3, y - 5);
        c.quadraticCurveTo(0, y + 3, r - 3, y - 5);
        c.stroke();
      }
    }
    if (L.aoVai) {
      path(c, () => (c.moveTo(-14, -95), c.lineTo(16, -95), c.quadraticCurveTo(38, -84, 38, -56), c.quadraticCurveTo(0, -46, -38, -56), c.quadraticCurveTo(-36, -84, -14, -95)), L.aoVai[0], 4);
      for (const k of [-1, 1]) path(c, () => ell(c, 7 + k * 8, -88, 9, 5, k * 0.5), L.aoVai[1], 3);
    }
    if (L.dayXich) {
      c.strokeStyle = L.dayXich;
      c.lineWidth = 5;
      c.beginPath();
      c.arc(6, -84, 15, 0.1, 3);
      c.stroke();
    }
    if (L.that) {
      path(c, () => c.roundRect(-29, -8, 58, 13, 5), L.that, 4);
      path(c, () => c.roundRect(12, 2, 11, 30, 5), L.that, 4);
    }
    if (L.kiem) {
      c.save();
      c.translate(4, -4);
      c.rotate(-0.45);
      path(c, () => c.roundRect(-86, -4, 98, 9, 4), '#5a2a8a', 4);
      c.restore();
    }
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
      const [kind, , band, thin] = L.pt,
        duoi = L.vayN ? -20 : 4; // có váy thì sọc dừng ở thắt lưng
      c.globalAlpha = 0.75;
      c.fillStyle = band;
      for (let y = -84; y < duoi; y += 26) c.fillRect(-26, y, 52, 11);
      if (kind === 'plaid') for (const x of [-20, 6]) c.fillRect(x, -90, 11, 94);
      c.globalAlpha = 0.9;
      c.fillStyle = thin;
      for (let y = -66; y < duoi; y += 26) c.fillRect(-26, y, 52, 2.5);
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
    else if (L.nk !== 'ko') {
      c.strokeStyle = n;
      c.lineWidth = 6;
      c.beginPath();
      c.arc(4, -95, 14, 0.2, 2.9);
      c.stroke();
    }
  }
  function torso(c, L, dir) {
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
    if (L.fit) {
      c.save();
      c.scale(L.beo || 1, 1);
      fitted(c, L, body, dir);
      c.restore();
    }
    else AO_GOC[L.ao](c, L, body, skirt, dir);
  }

  Object.assign(G.Ve2, { torso });
})(window);
