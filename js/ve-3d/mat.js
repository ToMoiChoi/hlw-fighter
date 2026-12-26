// Vẽ 3D: khuôn mặt. Mắt, mày, miệng vẽ bằng nét lên một tấm ảnh rồi dán ôm theo mặt, nên phóng to vẫn sắc
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { T, PI, gl, coarse, tex, TAM } = G.Ve3;

  const INK = '#1b1020',
    RONG = 0.6, // tấm mặt rộng 0.6 đơn vị, ảnh gồm 2x2 ô biểu cảm
    O = coarse ? 256 : 512; // số điểm ảnh mỗi ô
  // Nét mặt khi võ sĩ không khai báo `mat` trong `hinh` (nghĩa từng trường xem js/vo-si/_chung.js)
  const CHUNG = { iris: '#7a4a28', to: 1, may: 1, xech: 0.15 };

  // Một con mắt mở, tâm (0,0), đuôi mắt về phía +x. Đơn vị: 1 = 1/100 chiều cao đầu người
  function matMo(c, n, k) {
    const w = 5.4,
      h = 7.2,
      khuon = () => {
        c.beginPath();
        c.moveTo(-w, 1.2);
        c.bezierCurveTo(-w, -h * 0.9, w * 0.5, -h * 1.25, w * 1.05, -1.8);
        c.bezierCurveTo(w * 1.05, h * 0.75, w * 0.35, h, -0.4, h);
        c.bezierCurveTo(-w * 0.7, h, -w, h * 0.6, -w, 1.2);
      };
    c.save();
    khuon();
    c.fillStyle = '#fff';
    c.fill();
    c.clip();
    // tròng mắt: tối ở trên, sáng dần xuống dưới
    const g = c.createLinearGradient(0, -6.5, 0, 7);
    g.addColorStop(0, INK);
    g.addColorStop(0.38, n.iris);
    g.addColorStop(1, '#' + new T.Color(n.iris).lerp(new T.Color('#ffffff'), 0.35).getHexString());
    c.fillStyle = n.iris;
    c.beginPath();
    c.ellipse(0, 0.4, 4.3, 6.5, 0, 0, PI * 2);
    c.fill();
    c.globalAlpha = 0.72;
    c.fillStyle = g;
    c.fill();
    c.globalAlpha = 1;
    c.strokeStyle = INK;
    c.lineWidth = 0.9;
    c.stroke();
    c.fillStyle = INK;
    c.beginPath();
    c.ellipse(0, 0, 2.1, 3.5, 0, 0, PI * 2);
    c.fill();
    // bóng của mí trên
    c.fillStyle = 'rgba(40,16,60,.3)';
    c.fillRect(-8, -9, 16, 4.6);
    c.restore();
    // đốm sáng luôn nằm cùng một phía ở cả hai mắt
    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(-1.7 * k, -2.7, 1.55, 2, 0, 0, PI * 2);
    c.ellipse(1.7 * k, 3.1, 0.8, 1, 0, 0, PI * 2);
    c.fill();
    // mí trên: nét đậm, thuôn ở đuôi
    c.fillStyle = INK;
    c.beginPath();
    c.moveTo(-w - 0.7, 1.6);
    c.bezierCurveTo(-w - 0.4, -h * 1.12, w * 0.5, -h * 1.5, w * 1.12, -2.4);
    c.lineTo(w * 1.12 + (n.mi ? 2.6 * n.mi : 1), -3.4 - (n.mi ? 1.4 : 0));
    c.quadraticCurveTo(w * 1.2, -0.6, w * 0.98, -0.2);
    c.bezierCurveTo(w * 0.5, -h * 1.02, -w * 0.75, -h * 0.9, -w - 0.7, 1.6);
    c.fill();
    if (n.mi) {
      c.beginPath();
      c.moveTo(w * 0.6, -5.6);
      c.quadraticCurveTo(w * 1.1, -6.6, w * 1.3 + n.mi, -7.4);
      c.quadraticCurveTo(w * 1.2, -5.2, w * 0.98, -3.8);
      c.fill();
    }
    c.strokeStyle = INK;
    c.lineCap = 'round';
    c.lineWidth = 0.75;
    c.beginPath();
    c.moveTo(w * 0.75, h * 0.62);
    c.quadraticCurveTo(w * 0.2, h * 1.08, -w * 0.5, h * 0.92);
    c.stroke();
  }
  // mắt kiểu One Piece: tròng trắng to, con ngươi nhỏ. tron = tròn xoe, sac = mí trên cắt ngang, lạnh lùng
  function matOP(c, n) {
    const sac = n.kieu === 'sac';
    c.save();
    c.beginPath();
    if (sac) {
      c.moveTo(-6, -1.6);
      c.lineTo(6.4, -3.8);
      c.quadraticCurveTo(6, 3.6, 0.4, 3.8);
      c.quadraticCurveTo(-4.8, 3.4, -6, -1.6);
    } else c.ellipse(0, 0, 5, 6.4, 0, 0, PI * 2);
    c.fillStyle = '#fff';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 1.2;
    c.stroke();
    c.clip();
    c.fillStyle = sac ? n.iris : INK;
    c.beginPath();
    c.ellipse(-0.7, sac ? -0.4 : 0, sac ? 2.4 : 1.9, sac ? 2.6 : 2.3, 0, 0, PI * 2);
    c.fill();
    if (sac) {
      c.fillStyle = INK;
      c.beginPath();
      c.arc(-0.7, -0.4, 1, 0, PI * 2);
      c.fill();
    }
    c.restore();
    if (sac) net(c, 1.9, () => (c.moveTo(-6.4, -1.8), c.lineTo(6.8, -4.1)));
    if (n.mi) // lông mi cong ở đuôi mắt
      net(c, 1.1, () => {
        for (const [x, y, u, v] of [[3.4, -4.8, 6.4, -7.4], [4.6, -2.8, 8, -4.4], [0.6, -6.4, 2, -9.2]]) {
          c.moveTo(x, y);
          c.lineTo(u, v);
        }
      });
  }
  const net = (c, w, ve, mau = INK) => {
    c.strokeStyle = mau;
    c.lineWidth = w;
    c.lineCap = c.lineJoin = 'round';
    c.beginPath();
    ve();
    c.stroke();
  };
  // mày, mũi, má: có ở cả lúc thường lẫn lúc đau
  function nenMat(c, n, dau) {
    for (const k of [-1, 1]) {
      c.save();
      c.translate(k * 13.5, -12.2 + (dau ? 1.5 : 0));
      c.scale(k, 1);
      c.rotate(dau ? 0.22 : -n.xech);
      c.fillStyle = n.mauMay || INK;
      c.beginPath();
      c.moveTo(-6.5, 0.9 * n.may);
      c.quadraticCurveTo(0, -2.4 * n.may, 7.5, -0.4);
      c.quadraticCurveTo(0, 0.2, -6.2, 2.4 * n.may);
      c.fill();
      c.restore();
      if (n.ma) {
        const g = c.createRadialGradient(k * 18.5, 9.5, 0, k * 18.5, 9.5, 5.5);
        g.addColorStop(0, 'rgba(255,96,112,.55)');
        g.addColorStop(1, 'rgba(255,96,112,0)');
        c.fillStyle = g;
        c.fillRect(k * 18.5 - 6, 3, 12, 13);
        for (const x of [-1.6, 0.6])
          net(c, 0.6, () => (c.moveTo(k * 18.5 + x + 0.8, 8.4), c.lineTo(k * 18.5 + x - 0.4, 10.8)), 'rgba(214,60,84,.6)');
      }
    }
    net(c, 0.9, () => (c.moveTo(0.9, 5.6), c.quadraticCurveTo(-1.6, 7.6, 0.6, 8.2)), 'rgba(120,48,40,.75)');
  }
  const BIEU_CAM = {
    ok(c, n) {
      nenMat(c, n);
      for (const k of [-1, 1]) {
        c.save();
        c.translate(k * 13.5, 0.4);
        c.scale(k * n.to, n.to);
        if (n.kieu) matOP(c, n);
        else matMo(c, n, k);
        c.restore();
      }
    },
    hurt(c, n) {
      nenMat(c, n, 1);
      for (const k of [-1, 1])
        net(c, 2, () => (c.moveTo(k * 18.5, -4), c.lineTo(k * 9, 0.6), c.lineTo(k * 18.5, 5)));
    },
    calm(c, n) {
      if (n.cuoi) {
        // cười nhe hai hàm răng
        c.beginPath();
        c.moveTo(-10, 12.4);
        c.quadraticCurveTo(0, 16.6, 10, 12.4);
        c.quadraticCurveTo(7.5, 22, 0, 22.4);
        c.quadraticCurveTo(-7.5, 22, -10, 12.4);
        c.fillStyle = '#fff';
        c.fill();
        c.strokeStyle = INK;
        c.lineWidth = 1.1;
        c.stroke();
        net(c, 0.6, () => {
          c.moveTo(-8, 17);
          c.quadraticCurveTo(0, 20, 8, 17);
          for (const x of [-4.5, 0, 4.5]) {
            c.moveTo(x, 14.2);
            c.lineTo(x, 21.4);
          }
        });
        return;
      }
      if (n.meu) net(c, 1.5, () => (c.moveTo(-5, 19.6), c.quadraticCurveTo(0, 14.2, 5, 19.6)), '#4a1622');
      else {
        // cười nhếch một bên
        net(c, 1.4, () => (c.moveTo(-5, 15.6), c.quadraticCurveTo(-0.5, 20.4, 6, 14.6)), '#4a1622');
        net(c, 0.9, () => (c.moveTo(5, 13.8), c.quadraticCurveTo(6.6, 14.2, 7, 15.4)), '#4a1622');
      }
    },
    yell(c) {
      const mieng = () => {
        c.beginPath();
        c.moveTo(-7, 13.6);
        c.quadraticCurveTo(0, 11.8, 7, 13.6);
        c.bezierCurveTo(7, 21, 3.6, 25, 0, 25);
        c.bezierCurveTo(-3.6, 25, -7, 21, -7, 13.6);
      };
      c.save();
      mieng();
      c.fillStyle = '#6a1426';
      c.fill();
      c.clip();
      c.fillStyle = '#fff';
      c.fillRect(-8, 10, 16, 5.4);
      c.fillStyle = '#f0707c';
      c.beginPath();
      c.ellipse(0, 24.6, 4.6, 4.2, 0, 0, PI * 2);
      c.fill();
      c.restore();
      mieng();
      c.strokeStyle = INK;
      c.lineWidth = 1.2;
      c.stroke();
    }
  };
  const TEN = ['ok', 'hurt', 'yell', 'calm'];

  // Khoảng cách từ tâm đầu ra da theo hướng (x,y,z): sọ và hàm hoà vào nhau, không còn vết ghép
  function daMat(x, y, z) {
    const l = Math.hypot(x, y, z);
    x /= l;
    y /= l;
    z /= l;
    const so = 1 / Math.hypot(x / 0.35, y / 0.38, z / 0.34),
      a = (x / 0.25) ** 2 + (y / 0.21) ** 2 + (z / 0.24) ** 2,
      b = (x * 0.06) / 0.25 ** 2 - (y * 0.16) / 0.21 ** 2,
      d = b * b - a * ((0.06 / 0.25) ** 2 + (0.16 / 0.21) ** 2 - 1);
    if (d <= 0) return so;
    const ham = (b + Math.sqrt(d)) / a,
      k = 0.03,
      h = Math.max(k - Math.abs(so - ham), 0) / k;
    return Math.max(so, ham) + (h * h * k) / 4;
  }
  let dau = null;
  function hinhDau() {
    if (dau) return dau;
    dau = new T.SphereGeometry(1, coarse ? 28 : 48, coarse ? 20 : 34);
    const P = dau.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const r = daMat(P.getX(i), P.getY(i), P.getZ(i));
      P.setXYZ(i, P.getX(i) * r, P.getY(i) * r, P.getZ(i) * r);
    }
    dau.computeVertexNormals();
    return dau;
  }

  // tấm mặt ôm theo da, ô thứ i trong ảnh
  function tamMat(i) {
    const n = 20,
      pos = [],
      nor = [],
      uv = [],
      idx = [];
    for (let r = 0; r <= n; r++)
      for (let k = 0; k <= n; k++) {
        const u = k / n,
          v = r / n,
          z = RONG / 2 - u * RONG,
          y = 0.27 - v * RONG; // so với tâm đầu
        let x = 0.04,
          xa = 0.5;
        for (let q = 0; q < 16; q++) {
          const m = (x + xa) / 2;
          if (Math.hypot(m, y, z) < daMat(m, y, z)) x = m;
          else xa = m;
        }
        pos.push(x + 0.007, y, z);
        nor.push(1, 0, 0);
        uv.push(((i % 2) + u) / 2, 1 - ((i >> 1) + v) / 2);
        if (r < n && k < n) {
          const p = r * (n + 1) + k;
          idx.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2);
        }
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3));
    g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2));
    g.setIndex(idx);
    return g;
  }
  const tam = {},
    vai = {};
  function chatMat(id, net) {
    id += JSON.stringify(net || 0); // trang phục có thể đổi nét mặt
    if (vai[id]) return vai[id];
    const n = Object.assign({}, CHUNG, net),
      map = tex(O * 2, O * 2, c => {
        const s = O / (RONG * 100);
        TEN.forEach((t, i) => {
          c.save();
          c.beginPath();
          c.rect((i % 2) * O, (i >> 1) * O, O, O);
          c.clip();
          c.translate(((i % 2) + 0.5) * O, (i >> 1) * O + 27 * s);
          c.scale(s, s);
          BIEU_CAM[t](c, n);
          c.restore();
        });
      });
    map.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return (vai[id] = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  }
  // Dán biểu cảm ten ('ok' | 'hurt' | 'yell' | 'calm') vào nhóm g. id để dùng lại ảnh, net là nét mặt
  function danMat(g, id, net, ten) {
    const i = TEN.indexOf(ten),
      m = new T.Mesh(tam[i] || (tam[i] = tamMat(i)), chatMat(id, net));
    m.position.set(...TAM);
    g.add(m);
  }

  Object.assign(G.Ve3, { danMat, hinhDau });
})(window);
