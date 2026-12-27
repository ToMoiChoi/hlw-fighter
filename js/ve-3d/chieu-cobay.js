// Vẽ 3D: hiệu ứng riêng của võ sĩ cobay (xem chieu-rieng.js): vòi trà, xô đá, sổ đòi nợ, đôi dép, hoá đơn, bàn tính
// và cuốn sổ nợ treo trên đầu người đang nợ
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, T, PI, SP, cyl, tor, add, grp, tex, wx } = G.Ve3;

  const hop = new T.BoxGeometry(1, 1, 1),
    tam = new T.PlaneGeometry(1, 1),
    mo = (c, op = 0.9) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }),
    mau = (c, i, md) => (c.rieng ? c.rieng.mau[i % c.rieng.mau.length] : md),
    kep = x => Math.min(1, Math.max(0, x));
  const veChu = (g, noiDung, m2) => {
    g.clearRect(0, 0, 512, 192);
    g.font = '900 108px Arial';
    g.font = '900 ' + Math.min(108, Math.floor((108 * 470) / g.measureText(noiDung).width)) + 'px Arial';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.lineWidth = 22;
    g.strokeStyle = '#1b1020';
    g.strokeText(noiDung, 256, 100);
    g.fillStyle = m2;
    g.fillText(noiDung, 256, 100);
  };
  const the = (map, rong, cao) => {
    const m = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthTest: false }));
    m.scale.set(rong, cao, 1);
    m.userData.r = rong;
    m.userData.c = cao;
    return m;
  };
  const chu = (noiDung, m2, rong) => the(tex(512, 192, c => veChu(c, noiDung, m2)), rong, rong * 0.375);
  const doiChu = (m, noiDung, m2) => {
    if (m.userData.chu === noiDung) return;
    m.userData.chu = noiDung;
    const t = m.material.map;
    veChu(t.image.getContext('2d'), noiDung, m2);
    t.needsUpdate = true;
  };
  const nay = (m, t, dai = 30) => {
    const k = t < 0 || t > dai ? 0 : Math.min(1, t / 5) * (1 + Math.max(0, 1 - t / 9) * 0.35);
    m.visible = k > 0;
    m.scale.set(m.userData.r * k, m.userData.c * k, 1);
  };
  const vongSan = (g, c, op) => add(g, new T.RingGeometry(0.82, 1, 40), mo(c, op), [0, 0.04, 0], [-PI / 2, 0, 0], null, false);
  const lan = (m, u, r) => {
    m.visible = u > 0 && u < 1;
    m.scale.setScalar(0.3 + u * r);
    m.material.opacity = 1 - u * u;
  };

  // ---------- rót trà: ấm khổng lồ giơ cao, vòi trà vòng cung ----------
  CHIEU['cobay-sp'] = {
    tao() {
      const g = new T.Group();
      const am = (g.am = grp(g));
      add(am, SP, 0xd9dde6, [0, 0, 0], null, [0.42, 0.36, 0.42]);
      add(am, cyl(0.2, 0.24, 0.12), 0x3f9c8a, [0, 0.36, 0]);
      add(am, SP, 0xe0303c, [0, 0.48, 0], null, [0.08, 0.08, 0.08]);
      add(am, cyl(0.05, 0.11, 0.6), 0xd9dde6, [0.55, 0.12, 0], [0, 0, -1.05]);
      add(am, tor(0.3, 0.05), 0x3a3f4a, [-0.42, 0.04, 0]);
      g.voi = Array.from({ length: 26 }, () => add(g, SP, mo(0xc9822e, 0.92), [0, 0, 0], null, null, false));
      g.da = Array.from({ length: 6 }, () => add(g, hop, mo(0xdff6ff, 0.85), [0, 0, 0], null, null, false));
      g.vung = [vongSan(g, 0xc9822e, 0.9), vongSan(g, 0xffffff, 0.9)];
      g.add((g.ghi = chu('+35K', '#ffd23c', 1.4)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s;
      g.position.set(c.X, c.Y, 0);
      g.am.visible = c.sf > 2 && t < c.m.a + 6;
      g.am.position.set(d * 0.55, 2.75, 0.15);
      g.am.rotation.set(0, d > 0 ? 0 : PI, -kep((c.sf - 6) / 6) * 0.6);
      g.am.scale.setScalar(kep(c.sf / 5));
      const toi = kep((t + 2) / 3), rut = kep((t - c.m.a) / 7);
      g.voi.forEach((m, i) => {
        const u = i / (g.voi.length - 1);
        m.visible = t >= -2 && u <= toi && u >= rut;
        // đường cong từ miệng vòi, vồng lên rồi đổ xuống cách 3 đơn vị
        const x = 1.25 + u * 2.15, y = 2.7 + Math.sin(u * PI) * 0.65 - u * u * 2.1;
        m.position.set(d * x, y + Math.sin(c.t * 0.5 + i) * 0.04, 0.15);
        m.scale.setScalar(0.1 + u * 0.1 + Math.sin(c.t * 0.7 + i * 1.7) * 0.02);
        m.material.color.set(mau(c, 2, 0xc9822e));
      });
      g.da.forEach((m, i) => {
        const u = ((c.t * 0.05 + i / 6) % 1);
        m.visible = t >= 1 && t < c.m.a + 2;
        m.position.set(d * (1.4 + u * 2), 2.75 + Math.sin(u * PI) * 0.65 - u * u * 2.1, 0.3);
        m.rotation.set(u * 9, u * 7, i);
        m.scale.setScalar(0.14);
      });
      g.vung.forEach((m, i) => {
        lan(m, (t - 1 - i * 3) / 14, 1.2);
        m.position.x = d * 3.35;
      });
      g.ghi.position.set(d * 2.6, 2.2 + kep((c.sf - c.p.hit) / 30) * 0.6, 0.4);
      nay(g.ghi, c.p.hit ? c.sf - c.p.hit : -1, 20);
      if (t >= 0 && t < c.m.a && !c.dung) c.burst(c.X + d * 3.35, 0.6, 3, [0xffffff, mau(c, 2, 0xc9822e), 0xdff6ff], 5);
    }
  };

  // ---------- đổ đá: xô nước úp xuống, đá viên tràn ra sàn ----------
  CHIEU['cobay-un'] = {
    tao() {
      const g = new T.Group();
      const xo = (g.xo = grp(g));
      add(xo, cyl(0.45, 0.34, 0.7, 20, true), new T.MeshBasicMaterial({ color: 0x3f9c8a, side: T.DoubleSide }), [0, 0, 0], null, null, false);
      add(xo, tor(0.45, 0.045), 0x2b6c60, [0, 0.35, 0], [PI / 2, 0, 0]);
      add(xo, cyl(0.34, 0.34, 0.05), 0x2b6c60, [0, -0.35, 0]);
      g.da = Array.from({ length: 22 }, (_, i) => add(g, hop, mo(i % 3 ? 0xdff6ff : 0x8fdcff, 0.9), [0, 0, 0], null, null, false));
      g.suong = add(g, new T.CircleGeometry(1, 32), mo(0xcff2ff, 0.55), [0, 0.025, 0], [-PI / 2, 0, 0], null, false);
      g.add((g.chu = chu('TRƠN ĐÓ!', '#8fdcff', 1.9)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, u = kep(c.sf / c.m.s);
      g.position.set(c.X, c.Y, 0);
      g.xo.visible = t < 12;
      g.xo.position.set(d * (-0.5 + u * 1.35), 1 + Math.sin(u * PI) * 1.3, 0.3);
      g.xo.rotation.z = -d * u * 2.1;
      g.da.forEach((m, i) => {
        const v = kep((t + 3 - (i % 7)) / 14);
        m.visible = v > 0 && t < 17;
        const x = 0.9 + v * (0.3 + (i % 8) * 0.22);
        m.position.set(d * x, Math.max(0.1, 1.2 * (1 - v) + Math.sin(v * PI) * (0.3 + (i % 3) * 0.25)), ((i % 5) - 2) * 0.2);
        m.rotation.set(v * 6 + i, v * 4, i);
        m.scale.setScalar((0.12 + (i % 3) * 0.04) * kep((17 - t) / 6));
        if (c.rieng) m.material.color.set(mau(c, i, 0xdff6ff));
      });
      g.suong.visible = t >= 0;
      g.suong.position.x = d * 1.55;
      g.suong.scale.set(0.3 + kep(t / 10) * 1.1, 0.25 + kep(t / 10) * 0.5, 1);
      g.suong.material.opacity = 0.55 * kep((c.m.a + c.m.r - t) / 10);
      g.chu.position.set(d * 1.4, 2.6, 0);
      nay(g.chu, t + 1, 19);
      if (t === 1 && !c.dung) c.burst(c.X + d * 1.5, 0.2, 18, [0xffffff, 0xdff6ff, mau(c, 0, 0x8fdcff)], 8);
    }
  };

  // ---------- tính tiền: cuốn sổ nợ quật thẳng vào mặt, tiền văng ra ----------
  const bia = () =>
    tex(256, 320, g => {
      g.fillStyle = '#d3222e';
      g.fillRect(0, 0, 256, 320);
      g.strokeStyle = '#ffd23c';
      g.lineWidth = 12;
      g.strokeRect(16, 16, 224, 288);
      g.fillStyle = '#fff4d8';
      g.font = '900 76px Arial';
      g.textAlign = 'center';
      g.fillText('SỔ', 128, 140);
      g.fillText('NỢ', 128, 232);
    });
  CHIEU['cobay-ti'] = {
    tao() {
      const g = new T.Group();
      const so = (g.so = grp(g));
      add(so, hop, 0xfff4d8, [0, 0, -0.06], null, [0.92, 1.18, 0.12]);
      add(so, tam, new T.MeshBasicMaterial({ map: bia() }), [0, 0, 0.02], null, null, false);
      g.vet = add(g, new T.RingGeometry(1, 1.45, 32, 1, -0.4, 2.2), mo(0xffffff, 0.8), [0, 0, 0], null, null, false);
      g.xu = Array.from({ length: 12 }, () => add(g, cyl(0.17, 0.17, 0.05), 0xffd23c, [0, 0, 0]));
      g.add((g.doi = chu('TRẢ ĐÂY!', '#ff4438', 2.3)), (g.tien = chu('-150K', '#ffd23c', 2.2)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, trung = c.p.hit > 0;
      if (!trung) g.so0 = c.o.so;
      g.position.set(c.X, c.Y, 0);
      const u = kep((t + 3) / 5);
      g.so.visible = c.sf > 2 && t < c.m.a + 5;
      g.so.position.set(d * (-0.6 + u * 1.9), 2.6 - u * 1.1, 0.45);
      g.so.rotation.z = d * (0.7 - u * 1);
      g.so.scale.setScalar(0.7 + u * 0.55);
      g.vet.visible = t >= -1 && t < 6;
      g.vet.position.set(d * 0.3, 1.5, 0.35);
      g.vet.rotation.y = d > 0 ? 0 : PI;
      g.vet.material.opacity = 0.8 * kep((6 - t) / 6);
      const sau = c.sf - c.p.hit;
      g.xu.forEach((m, i) => {
        m.visible = trung && sau < 24;
        const a = (i / 12) * PI * 2, r = sau * 0.085;
        m.position.set(d * 1.5 + Math.cos(a) * r, 1.6 + Math.sin(a) * r + sau * 0.03 - sau * sau * 0.004, 0.3);
        m.rotation.set(PI / 2 + sau * 0.3, 0, a);
      });
      g.doi.position.set(d * 0.3, 3.1, 0.3);
      nay(g.doi, c.sf - 3, 22);
      doiChu(g.tien, '-' + (g.so0 || 0) + 'K', '#ffd23c');
      g.tien.position.set(d * 1.8, 2.3 + sau * 0.035, 0.6);
      nay(g.tien, trung && g.so0 ? sau : -1, 24);
      if (trung && sau === 1 && !c.dung) {
        c.lac(g.so0 ? 0.35 : 0.15);
        c.burst(c.X + d * 1.5, 1.6, g.so0 ? 26 : 10, [0xffd23c, 0xffffff, mau(c, 0, 0xff4438)], 10);
      }
    }
  };

  // ---------- đôi dép tổ ong khổng lồ vỗ kẹp ----------
  const chiec = (p, mt) => {
    const g = grp(p);
    g.de = add(g, SP, mt, [0, 0, 0], null, [0.5, 0.8, 0.12]);
    for (let i = 0; i < 9; i++)
      add(g, new T.CircleGeometry(0.075, 6), mo(0x8a5a10, 0.95), [((i % 3) - 1) * 0.21, -0.45 + Math.floor(i / 3) * 0.24, 0.135], null, null, false);
    add(g, tor(0.33, 0.07), mt, [0, 0.33, 0.1], [0.6, 0, 0]);
    return g;
  };
  CHIEU['cobay-kh'] = {
    tao() {
      const g = new T.Group();
      const mt = new T.MeshBasicMaterial({ color: 0xf0c23c });
      g.mt = mt;
      g.dep = [chiec(g, mt), chiec(g, mt)];
      g.song = [0, 1].map(() => add(g, tor(0.6, 0.06), mo(0xffffff), [0, 0, 0], null, null, false));
      g.add((g.chu = chu('CHÁT!!', '#f0c23c', 2.3)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - 15;
      g.position.set(c.X, c.Y, 0);
      g.mt.color.set(mau(c, 0, 0xf0c23c));
      const mo2 = t < -5 ? 1 : kep(-t / 5);
      g.dep.forEach((m, i) => {
        const h = i ? 1 : -1;
        m.visible = c.sf > 3 && c.sf < c.m.s + c.m.a && c.Y > 0.05;
        m.position.set(d * 0.75 + h * (0.16 + mo2 * 1.3), 0.95 + mo2 * 0.5, 0.45);
        m.rotation.set(0, -h * 0.55, h * (0.15 + mo2 * 0.7));
        m.scale.setScalar(0.5 + kep(c.sf / 10) * 0.55);
      });
      g.song.forEach((m, i) => {
        lan(m, (t - i * 3) / 12, 1.7);
        m.position.set(d * 0.75, 0.95, 0.5);
      });
      g.chu.position.set(d * 0.5, 2.7, 0.3);
      nay(g.chu, t, 18);
      if (t === 0 && !c.dung) {
        c.star(c.X + d * 0.75, c.Y + 1, 1.8, mau(c, 0, 0xf0c23c), 10);
        c.lac(0.12);
      }
    }
  };

  // ---------- hoá đơn ba mét: giấy tính tiền trải dài rồi quấn quanh đối thủ ----------
  const giay = () =>
    tex(128, 192, g => {
      g.fillStyle = '#fffaf0';
      g.fillRect(0, 0, 128, 192);
      g.fillStyle = '#3a3040';
      for (let i = 0; i < 9; i++) {
        g.fillRect(12, 16 + i * 19, 48 + ((i * 29) % 30), 6);
        g.fillRect(98, 16 + i * 19, 20, 6);
      }
      g.fillStyle = '#d3222e';
      g.fillRect(12, 180, 106, 6);
    });
  CHIEU['cobay-su'] = {
    tao() {
      const g = new T.Group();
      const mt = new T.MeshBasicMaterial({ map: giay(), side: T.DoubleSide });
      g.mt = mt;
      g.dai = Array.from({ length: 12 }, () => add(g, tam, mt, [0, 0, 0], null, null, false));
      g.quan = Array.from({ length: 30 }, () => add(g, tam, mt, [0, 0, 0], null, null, false));
      g.cuon = add(g, cyl(0.24, 0.24, 0.75), 0xfffaf0, [0, 0, 0]);
      g.add((g.chu = chu('TÍNH TIỀN!', '#ffffff', 2.6)), (g.tien = chu('+36K', '#ffd23c', 1.9)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, het = c.m.n * c.m.gap, song = c.sf > 3 && t < c.m.a + 8;
      g.position.set(c.X, c.Y, 0);
      const dai = kep((t + 4) / 9) * 4.8;
      g.dai.forEach((m, i) => {
        const x = i * 0.4 + 0.5;
        m.visible = song && x < dai;
        m.position.set(d * x, 0.55 + Math.sin(x * 2.1 - c.t * 0.3) * 0.28 + Math.max(0, 1.2 - x) * 0.9, 0.4);
        m.rotation.set(-0.45, 0, d * Math.cos(x * 2.1 - c.t * 0.3) * 0.45);
        m.scale.set(0.45, 0.62, 1);
      });
      g.cuon.visible = song;
      g.cuon.position.set(d * Math.max(0.5, dai), 0.55, 0.4);
      g.cuon.rotation.set(PI / 2 - 0.45, 0, -c.t * 0.4 * d);
      // quấn quanh đối thủ khi đã trúng
      const trung = c.p.hit > 0, ox = c.wx(c.o.x) - c.X;
      g.quan.forEach((m, i) => {
        const u = i / 30, a = u * PI * 6 + c.t * 0.28;
        m.visible = trung && t < c.m.a + 6 && u <= kep((c.sf - c.p.hit) / 14);
        m.position.set(ox + Math.cos(a) * 0.8, c.o.y / 100 + 0.25 + u * 2.1, Math.sin(a) * 0.55);
        m.rotation.set(0, PI / 2 - a, 0.18);
        m.scale.set(0.52, 0.3, 1);
      });
      g.chu.position.set(d * 0.6, 3.25, 0.3);
      nay(g.chu, c.sf - 3, 22);
      const nhip = t >= 0 && t < het ? t % c.m.gap : -1;
      g.tien.position.set(ox + (((t / c.m.gap) | 0) % 2 ? 0.45 : -0.45), 2.4 + Math.max(0, nhip) * 0.05, 0.8);
      nay(g.tien, trung ? nhip : -1, c.m.gap);
      if (nhip === 0 && !c.dung) {
        c.lac(0.12);
        c.burst(c.X + d * 1.8, 0.8, 10, [0xfffaf0, 0xffd23c, mau(c, 0, 0xe0975a)], 7);
      }
    }
  };

  // ---------- dẹp quán: bàn ghế hất tung, bàn tính khổng lồ giáng xuống ----------
  CHIEU['cobay-s2'] = {
    tao() {
      const g = new T.Group();
      g.ghe = Array.from({ length: 7 }, (_, i) => {
        const q = grp(g), m = [0xe0303c, 0x2f8fe8, 0x3fa86a][i % 3];
        if (i === 3) {
          add(q, cyl(0.62, 0.62, 0.09), 0x2f8fe8, [0, 0.25, 0]);
          add(q, cyl(0.08, 0.12, 0.55), 0xd9dde6, [0, -0.05, 0]);
        } else {
          add(q, cyl(0.26, 0.28, 0.1), m, [0, 0.22, 0]);
          for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]])
            add(q, cyl(0.035, 0.05, 0.44), m, [x * 0.19, -0.02, z * 0.19], [z * -0.16, 0, x * 0.16]);
        }
        return q;
      });
      const bt = (g.bt = grp(g));
      for (const y of [-0.85, 0.85]) add(bt, hop, 0x6e3b1c, [0, y, 0], null, [2.9, 0.18, 0.3]);
      for (const x of [-1.42, 1.42]) add(bt, hop, 0x6e3b1c, [x, 0, 0], null, [0.18, 1.85, 0.3]);
      add(bt, hop, 0x6e3b1c, [0, 0.32, 0], null, [2.8, 0.09, 0.2]);
      g.hat = [];
      for (let i = 0; i < 7; i++) {
        const x = -1.1 + i * 0.367;
        add(bt, cyl(0.025, 0.025, 1.7), 0xc9a66a, [x, 0, 0], null, null, false);
        for (const y of [0.6, -0.08, -0.33, -0.58])
          g.hat.push(add(bt, SP, y > 0 ? 0xe0303c : 0x1f2230, [x, y, 0.04], null, [0.16, 0.11, 0.16]));
      }
      g.nut = Array.from({ length: 10 }, (_, i) => add(g, hop, mo(0x1b1020, 0.85), [0, 0.03, 0], [0, (i * PI) / 5, 0], null, false));
      g.song = [vongSan(g, 0xffffff, 0.9), vongSan(g, 0xffd23c, 0.9)];
      g.add((g.chu = chu('TỔNG CỘNG!', '#ff4438', 3.1)), (g.tien = chu('-300K', '#ffd23c', 2.8)));
      return g;
    },
    ve(g, c) {
      const d = c.dir, t = c.sf - c.m.s, trung = c.p.hit > 0;
      if (!trung) g.so0 = c.o.so;
      g.position.set(c.X, 0, 0);
      g.ghe.forEach((q, i) => {
        const u = kep((c.sf - 4 - (i % 3) * 2) / 24);
        q.visible = u > 0 && u < 1;
        q.position.set(d * (0.3 + i * 0.3 + u * (i - 3) * 0.25), 0.3 + Math.sin(u * PI) * (1.6 + (i % 3) * 0.6), ((i % 3) - 1) * 0.6 - 0.2);
        q.rotation.set(u * (5 + i), u * 3, -d * u * (4 + (i % 4)));
      });
      const roi = kep((t + 7) / 8);
      g.bt.visible = c.sf > 4 && t < c.m.a + 16;
      g.bt.position.set(d * 2.05, 4.3 - roi * roi * 3.1, 0.15);
      g.bt.rotation.z = d * (0.45 - roi * 0.57);
      g.bt.scale.setScalar(kep((c.sf - 4) / 8) * (t >= 0 && t < 4 ? 1 : 0.9));
      g.hat.forEach((m, i) => (m.position.x = -1.1 + ((i / 4) | 0) * 0.367 + Math.sin(c.t * 0.9 + i) * 0.03));
      g.nut.forEach((m, i) => {
        const dai = kep(t / 5) * (1.5 + (i % 3) * 0.6);
        m.visible = t >= 0;
        m.position.set(d * 1.6 + Math.cos((i * PI) / 5) * dai * 0.5, 0.03, -Math.sin((i * PI) / 5) * dai * 0.3);
        m.scale.set(Math.max(0.01, dai), 0.02, 0.07);
        m.material.opacity = 0.85 * kep((28 - t) / 14);
      });
      g.song.forEach((m, i) => {
        lan(m, (t - i * 4) / 18, 3.4);
        m.position.x = d * 1.6;
      });
      g.chu.position.set(d * 0.8, 3.3, 0.5);
      nay(g.chu, t - 1, 26);
      doiChu(g.tien, '-' + (g.so0 || 0) + 'K', '#ffd23c');
      g.tien.position.set(d * 2.4, 2.4 + Math.max(0, c.sf - c.p.hit) * 0.02, 0.8);
      nay(g.tien, trung && g.so0 ? c.sf - c.p.hit - 4 : -1, 26);
      if (t === 1 && !c.dung) {
        c.lac(0.45);
        c.burst(c.X + d * 1.6, 0.2, 32, [0xffffff, 0xffd23c, mau(c, 0, 0xe0303c)], 11);
      }
    }
  };

  // ---------- sổ nợ treo trên đầu người đang nợ: số càng lớn càng to, càng đỏ ----------
  const veSo = (g, so) => {
    g.clearRect(0, 0, 320, 128);
    const nang = so >= 150;
    g.lineJoin = 'round';
    g.fillStyle = nang ? '#d3222e' : '#fff4d8';
    g.strokeStyle = '#1b1020';
    g.lineWidth = 10;
    g.fillRect(8, 14, 304, 100);
    g.strokeRect(8, 14, 304, 100);
    g.fillStyle = nang ? '#ffd23c' : '#d3222e';
    g.fillRect(16, 22, 16, 84);
    g.fillStyle = nang ? '#ffffff' : '#1b1020';
    g.font = '900 56px Arial';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('NỢ ' + so + 'K', 172, 68);
  };
  TRANG.cobayNo = {
    co: p => p.so > 0,
    tao() {
      const g = new T.Group();
      g.the = the(tex(320, 128, c => veSo(c, 0)), 1.2, 0.48);
      g.add(g.the);
      g.xu = Array.from({ length: 6 }, () => add(g, cyl(0.09, 0.09, 0.03), 0xffd23c, [0, 0, 0]));
      return g;
    },
    ve(g, c) {
      const so = c.p.so, m = g.the, muc = Math.min(1, so / 300);
      if (g.so !== so) {
        if (so > (g.so || 0)) g.moi = c.t;
        g.so = so;
        const t = m.material.map;
        veSo(t.image.getContext('2d'), so);
        t.needsUpdate = true;
      }
      const k = 0.8 + muc * 0.65 + Math.max(0, 1 - (c.t - g.moi) / 12) * 0.35 + (so >= 150 ? Math.sin(c.t * 0.25) * 0.06 : 0);
      g.position.set(c.X, c.Y, 0);
      m.position.set(0, 3 + Math.sin(c.t * 0.08) * 0.07, 0.3);
      m.scale.set(1.2 * k, 0.48 * k, 1);
      g.xu.forEach((x, i) => {
        const a = c.t * 0.07 + (i * PI) / 3;
        x.visible = i < Math.ceil(so / 50);
        x.position.set(Math.cos(a) * 0.75 * k, 3 + Math.sin(a * 2) * 0.12, Math.sin(a) * 0.45);
        x.rotation.set(PI / 2, 0, c.t * 0.2 + i);
      });
    }
  };
})(window);
