// Hiệu ứng 3D riêng của võ sĩ den (xem chieu-rieng.js): giường nệm, chăn giăng, gối khổng lồ, chữ Z, bong bóng ngủ
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, T, PI, SP, BX, cyl, tor, add, glow, tex, wx, burst, ring, pillowOf } = G.Ve3;

  const vat = (c, o = 1) => new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, side: T.DoubleSide, depthWrite: o >= 1 });
  const nhom = p => {
    const g = new T.Group();
    if (p) p.add(g);
    return g;
  };
  // chữ Z ghép từ ba thanh, có viền tối phía sau
  function chuZ(cha, mau) {
    const g = nhom(cha);
    for (const [m, d, z] of [[0x1b1020, 0.1, -0.02], [mau, 0, 0]]) {
      const thanh = (x, y, w, h, r) => add(g, BX, vat(m), [x, y, z], [0, 0, r], [w + d, h + d, 0.04], false);
      thanh(0, 0.2, 0.46, 0.11, 0);
      thanh(0, -0.2, 0.46, 0.11, 0);
      thanh(0, 0, 0.56, 0.11, 0.78);
    }
    return g;
  }
  // chữ Z bay lên từ (x, y), lần lượt từng chiếc
  function bayZ(list, x, y, dir, t, cao) {
    list.forEach((z, j) => {
      const u = ((t + j * 22) % 66) / 66;
      z.position.set(x + dir * (u * 0.55 + Math.sin(u * 6) * 0.14), y + u * cao, 0.3);
      z.scale.setScalar((0.35 + u * 0.75) * Math.min(1, (1 - u) * 4));
      z.rotation.z = Math.sin(u * 7 + j) * 0.3;
    });
  }
  // lông vũ bung ra rồi rơi lả tả
  function longVu(cha, n) {
    const g = nhom(cha);
    for (let j = 0; j < n; j++) {
      const m = add(g, SP, vat(j % 4 ? 0xffffff : 0xf0d9e2), [0, 0, 0], null, [0.17, 0.055, 0.02], false);
      m.userData.v = [Math.cos(j * 2.4) * (0.35 + (j % 5) * 0.28), 0.5 + (j % 4) * 0.4, Math.sin(j * 2.4) * 0.5];
    }
    return g;
  }
  function tung(g, x, y, t, dai = 50) {
    g.visible = t >= 0 && t < dai;
    if (!g.visible) return;
    const u = t / dai,
      no = 1 - (1 - u) * (1 - u);
    g.position.set(x, y, 0.35);
    g.children.forEach((m, j) => {
      const v = m.userData.v;
      m.position.set(v[0] * no * 2.3 + Math.sin(t * 0.2 + j) * 0.12, v[1] * no * 2 - u * u * 2.1, v[2] * no);
      m.rotation.z = Math.sin(t * 0.18 + j * 2) * 1.1;
      m.material.opacity = Math.min(1, (1 - u) * 2.5);
      m.material.transparent = true;
    });
  }
  // giường: nệm kẻ, đầu giường và chân gỗ, gối kê. Đầu giường ở phía -x
  function giuong(cha) {
    const g = nhom(cha);
    add(g, BX, 0xf1e6cc, [0, 0, 0], null, [2.7, 0.22, 1.1]);
    for (let j = -2; j <= 2; j++) add(g, BX, 0x7f93b8, [j * 0.52, 0.005, 0], null, [0.13, 0.232, 1.11], false);
    add(g, BX, 0x8a5a36, [0, -0.17, 0], null, [2.8, 0.14, 1.14]);
    add(g, BX, 0x8a5a36, [-1.42, 0.26, 0], null, [0.14, 0.95, 1.16]);
    add(g, BX, 0x8a5a36, [1.42, 0.06, 0], null, [0.14, 0.55, 1.16]);
    pillowOf(add(g, new T.SphereGeometry(0.001, 3, 2), 0xffffff, [-1.02, 0.2, 0], [0, PI / 2, 0.15], null, false), 1.25);
    return g;
  }

  // ---------- Gối Bay Vòng: hai vòng gió cuộn quanh người lúc lấy đà ----------
  CHIEU['den-sp'] = {
    tao() {
      const g = nhom();
      for (let j = 0; j < 3; j++)
        add(g, tor(0.85 - j * 0.14, 0.035, 4.3), vat(j === 1 ? 0xd3a3b0 : 0xffffff, 0.85), [0, 0.55 + j * 0.55, 0], [PI / 2, 0, j * 2], null, false);
      g.userData.long = longVu(g, 14);
      return g;
    },
    ve(g, c) {
      g.position.set(c.X, c.Y, 0);
      const lay = c.sf < 14;
      g.children.forEach((m, j) => {
        if (j > 2) return;
        m.visible = lay;
        m.rotation.z = c.dir * c.t * 0.45 + j * 2;
        m.scale.setScalar(0.5 + Math.min(1, c.sf / 9) * 0.6);
      });
      tung(g.userData.long, c.dir * 0.9, 1.3, c.sf - 12, 22);
    }
  };
  // vệt xoáy bám theo chiếc gối suốt đường đi và về
  const goiCua = (s, i) => s.pr.find(q => q.o === i && q.k === 'pillow');
  TRANG['den-goi'] = {
    co: (p, o, s, i) => !!goiCua(s, i),
    tao() {
      const g = nhom();
      g.userData.vong = nhom(g);
      for (let j = 0; j < 3; j++)
        add(g.userData.vong, tor(0.62, 0.032, 1.3), vat(j ? 0xffffff : 0x9db4e6, 0.85), [0, 0, 0], [0, 0, j * 2.09], null, false);
      g.userData.vet = [0, 1, 2, 3, 4, 5, 6].map(j => add(g, SP, vat(0xffffff, 0.55 - j * 0.065), [0, 0, 0], null, [0.2 - j * 0.02, 0.1 - j * 0.01, 0.05], false));
      return g;
    },
    ve(g, c) {
      const q = goiCua(c.s, c.i),
        h = g.userData;
      if (q.age < 2 || !h.cu) h.cu = [];
      if (!c.dung) h.cu.unshift([wx(q.x), q.y / 100]);
      if (h.cu.length > 15) h.cu.pop();
      h.vong.position.set(wx(q.x), q.y / 100, 0.15);
      h.vong.rotation.z = -q.d * c.t * 0.5;
      h.vet.forEach((m, j) => {
        const at = h.cu[j * 2 + 2];
        m.visible = !!at;
        if (at) m.position.set(at[0], at[1] + Math.sin(j * 1.7 + c.t * 0.4) * 0.14, 0);
      });
    }
  };

  // ---------- Ngủ Nướng: trải nệm nằm ngủ, bong bóng mũi phập phồng, chữ Z, dấu cộng hồi máu ----------
  CHIEU['den-un'] = {
    tao() {
      const g = nhom(),
        h = g.userData;
      h.nem = nhom(g);
      giuong(h.nem);
      // chăn đắp ngang người
      h.chan = nhom(h.nem);
      add(h.chan, SP, 0x8094b8, [0, 0, 0], null, [0.78, 0.3, 0.55]);
      add(h.chan, BX, 0xf1e6cc, [-0.55, 0.17, 0], [0, 0, 0.3], [0.2, 0.12, 0.95], false);
      h.bong = add(g, SP, vat(0xbfe4ff, 0.6), [0, 0, 0], null, null, false);
      add(h.bong, SP, vat(0xffffff, 0.95), [-0.35, 0.4, 0.8], null, [0.22, 0.15, 0.1], false);
      h.z = [0, 1, 2].map(() => chuZ(g, 0x9db4e6));
      h.cong = [0, 1, 2, 3, 4].map(() => {
        const m = nhom(g);
        for (const [mau, d, z] of [[0x1b1020, 0.05, -0.02], [0x7dff7a, 0, 0]]) {
          add(m, BX, vat(mau), [0, 0, z], null, [0.3 + d, 0.11 + d, 0.04], false);
          add(m, BX, vat(mau), [0, 0, z], null, [0.11 + d, 0.3 + d, 0.04], false);
        }
        return m;
      });
      return g;
    },
    ve(g, c) {
      const h = g.userData,
        ngu = c.sf >= 10 && c.sf < 108,
        hien = Math.min(1, c.sf / 9, Math.max(0, (c.m.s + c.m.a + c.m.r - c.sf) / 10));
      h.nem.position.set(c.X - c.dir * 0.05, 0.05 + (hien - 1) * 0.5, -0.05);
      h.nem.scale.set(c.dir * hien, hien, hien); // đầu giường nằm phía sau lưng
      h.chan.position.set(0.35, 0.33, 0.12);
      h.chan.visible = c.sf > 15 && c.sf < 106;
      h.chan.scale.set(1, 1 + Math.sin(c.sf * 0.11) * 0.08, 1);
      const dau = c.X - c.dir * 0.95;
      h.bong.visible = ngu && c.sf > 20;
      const r = 0.13 + 0.11 * (1 + Math.sin(c.sf * 0.11));
      h.bong.position.set(dau + c.dir * (0.3 + r), 0.72 + r * 0.6, 0.55);
      h.bong.scale.setScalar(r);
      h.z.forEach(z => (z.visible = ngu));
      bayZ(h.z, dau, 1.1, -c.dir, c.sf, 1.6);
      h.cong.forEach((m, j) => {
        m.visible = ngu;
        const u = ((c.sf + j * 13) % 40) / 40;
        m.position.set(c.X + (j - 2) * 0.42, 0.5 + u * 1.5, 0.6);
        m.scale.setScalar(Math.sin(u * PI));
      });
    }
  };

  // ---------- Trùm Chăn: tấm chăn kẻ ô giăng rộng, phất phới rồi chụp tới ----------
  const keO = tex(128, 128, x => {
    x.fillStyle = '#ffffff';
    x.fillRect(0, 0, 128, 128);
    x.fillStyle = 'rgba(70,90,150,.45)';
    for (let n = 0; n < 4; n++) {
      x.fillRect(n * 32 + 6, 0, 12, 128);
      x.fillRect(0, n * 32 + 6, 128, 12);
    }
    x.strokeStyle = '#1b1020';
    x.lineWidth = 6;
    x.strokeRect(0, 0, 128, 128);
  });
  CHIEU['den-ti'] = {
    tao() {
      const g = nhom(),
        geo = new T.PlaneGeometry(1, 1, 10, 10),
        m = new T.Mesh(geo, new T.MeshBasicMaterial({ map: keO, side: T.DoubleSide, transparent: true }));
      m.frustumCulled = false;
      g.add(m);
      g.userData = { m, goc: geo.attributes.position.array.slice(), gio: [0, 1, 2, 3, 4].map(j => add(g, BX, vat(0xffffff, 0.7), [0, 0, 0], null, [0.9 - (j % 2) * 0.35, 0.035, 0.02], false)) };
      return g;
    },
    ve(g, c) {
      const { m, goc, gio } = g.userData,
        pos = m.geometry.attributes.position,
        lao = c.sf >= 18,
        u = lao ? Math.min(1, (c.sf - 18) / 8) : Math.min(1, c.sf / 10),
        tan = Math.max(0, (c.sf - 30) / 12);
      for (let n = 0; n < pos.count; n++) {
        const x = goc[n * 3],
          y = goc[n * 3 + 1],
          song = Math.sin((x + y) * 7 - c.t * 0.45) * (0.08 + (0.5 - y) * 0.09);
        // lúc chụp thì hai mép cuộn về phía trước như cái túi
        pos.setXYZ(n, x * (1 - (lao ? u * 0.25 : 0) * Math.abs(y) * 2), y, song + (lao ? u * (x * x + y * y) * 0.9 : 0));
      }
      pos.needsUpdate = true;
      m.material.color.set((c.rieng && c.rieng.col) || '#e7b3c2');
      m.material.opacity = 1 - tan;
      m.visible = tan < 1;
      if (!lao) {
        // giơ cao sau đầu
        g.position.set(c.X + c.dir * 0.25, c.Y + 2.45, -0.45);
        m.position.set(0, 0, 0);
        m.rotation.set(-0.15, 0, c.dir * 0.08);
        m.scale.set(2.4 * u, 1.5 * u, 1);
      } else {
        g.position.set(c.X + c.dir * (0.2 + u * 0.95), c.Y + 2.45 - u * 1.25 - tan * 0.7, -0.45 + u * 0.95);
        m.position.set(0, 0, 0);
        m.rotation.set(-0.15, c.dir * u * 0.5, -c.dir * u * 0.75);
        m.scale.set(2.4 - u * 0.7, 1.5 + u * 0.7, 1);
      }
      gio.forEach((q, j) => {
        q.visible = lao && c.sf < 30;
        q.position.set(-c.dir * (0.9 + (j % 3) * 0.3 + u * 0.2), -1.1 + j * 0.42, 0);
      });
      if (c.sf === 19 && !c.dung) burst(c.X + c.dir * 0.8, 0.15, 14, [0xd8c3b4, 0xffffff], 7);
    }
  };

  // ---------- GỐI KHỔNG LỒ: phồng to trên đầu rồi đập ba nhịp, lông vũ bay tứ tung ----------
  CHIEU['den-su'] = {
    tao() {
      const g = nhom(),
        h = g.userData;
      h.goi = nhom(g);
      h.thuong = nhom(h.goi);
      pillowOf(h.thuong, 1);
      h.long = [longVu(g, 26), longVu(g, 26), longVu(g, 26)];
      return g;
    },
    ve(g, c) {
      const h = g.userData,
        rieng = c.rieng && c.rieng.dan && c.rieng.dan.pil;
      // trang phục có đồ ném riêng thì đồ đó được phóng to thay gối
      if (h.loai !== rieng) {
        if (h.thay) h.goi.remove(h.thay);
        h.thay = rieng ? h.goi.add(G.Ve3.mkShot(rieng)).children[h.goi.children.length - 1] : null;
        h.loai = rieng;
      }
      h.thuong.visible = !h.thay;
      if (h.thay) h.thay.visible = true;
      const sf = c.sf,
        moc = 3.7, // cỡ so với gối thường
        to = sf < 16 ? moc * (0.25 + 0.75 * Math.min(1, sf / 13)) : moc * (1 - Math.max(0, (sf - 56) / 14)),
        xuong = Math.min(1, Math.max(0, (sf - 14) / 4)), // 0 trên đầu, 1 chạm đất
        sau = sf - 18,
        nay = sau >= 0 && sau < 30 ? Math.sin(((sau % 10) / 10) * PI) * 0.75 * (1 - Math.floor(sau / 10) * 0.25) : 0,
        bep = sau >= 0 && sau < 30 && sau % 10 < 3 ? 0.68 : 1;
      h.goi.visible = to > 0.1;
      h.goi.position.set(c.X + c.dir * (-0.1 + xuong * 1.95), 3.45 + (0.6 - 3.45) * xuong + nay, -0.1);
      h.goi.rotation.set(0, c.dir * 0.3, c.dir * (0.45 * (1 - xuong)) + Math.sin(c.t * 0.3) * 0.04);
      h.goi.scale.set(to * (2 - bep), to * bep, to * 0.8);
      h.long.forEach((l, n) => tung(l, c.X + c.dir * 1.85, 0.7, sau - n * 10, 46));
      if (sau >= 0 && sau < 30 && sau % 10 === 0 && !c.dung) {
        ring(c.X + c.dir * 1.85, 0.08, 0xffffff, 1);
        burst(c.X + c.dir * 1.85, 0.2, 24, (c.rieng && c.rieng.mau) || [0xffffff, 0xd3a3b0, 0x9db4e6], 13);
        c.lac(0.2);
      }
    }
  };

  // ---------- Rơi Bịch Xuống Giường: cả cái giường rơi theo, chạm đất thì bung lông ----------
  CHIEU['den-kh'] = {
    tao() {
      const g = nhom(),
        h = g.userData;
      h.nem = nhom(g);
      giuong(h.nem);
      h.gio = [0, 1, 2, 3].map(j => add(g, BX, vat(0xffffff, 0.75), [0, 0, 0], null, [0.045, 0.8 + (j % 2) * 0.4, 0.02], false));
      h.long = longVu(g, 24);
      h.z = [0, 1].map(() => chuZ(g, 0x9db4e6));
      return g;
    },
    ve(g, c) {
      const h = g.userData,
        dat = c.p.y === 0 && c.sf >= 52,
        hien = Math.min(1, Math.max(0, (c.sf - 4) / 8), Math.max(0, (71 - c.sf) / 7));
      const nhun = dat && c.sf < 58 ? 0.6 : 1;
      h.nem.visible = hien > 0;
      h.nem.position.set(c.X, c.Y + 0.05, -0.1);
      h.nem.scale.set(c.dir * hien * 0.95, hien * nhun, hien);
      h.gio.forEach((m, j) => {
        m.visible = !dat && c.sf >= 12;
        m.position.set(c.X + (j - 1.5) * 0.7, c.Y + 1.9 + ((c.t * 0.17 + j * 0.4) % 0.9), -0.2);
      });
      tung(h.long, c.X, 0.4, dat ? c.sf - 52 : -1, 19);
      h.z.forEach(z => (z.visible = !dat));
      bayZ(h.z, c.X - c.dir * 0.8, c.Y + 1.2, -c.dir, c.t, 1);
      if (c.sf === 53 && !c.dung) {
        ring(c.X, 0.08, 0xffffff, 1);
        burst(c.X, 0.2, 26, [0xffffff, 0xf1e6cc, 0xd8c3b4], 11);
        c.lac(0.18);
      }
    }
  };

  // ---------- NGÁY LONG TRỜI: ngồi bệt ngủ, bong bóng mũi, vòng âm thanh dội ra theo từng tiếng ngáy ----------
  CHIEU['den-s2'] = {
    tao() {
      const g = nhom(),
        h = g.userData;
      h.bong = add(g, SP, vat(0xbfe4ff, 0.65), [0, 0, 0], null, null, false);
      add(h.bong, SP, vat(0xffffff, 0.95), [-0.35, 0.4, 0.8], null, [0.22, 0.15, 0.1], false);
      h.song = [0, 1, 2, 3, 4, 5].map(j => add(g, tor(1, 0.045), vat(j % 2 ? 0x9db4e6 : 0xffffff, 0.9), [0, 0, 0], null, null, false));
      h.z = [0, 1, 2].map(() => chuZ(g, 0xd3a3b0));
      h.no = longVu(g, 16);
      return g;
    },
    ve(g, c) {
      const h = g.userData,
        ngu = c.sf >= 12 && c.sf < 70,
        dau = c.X - c.dir * 0.05,
        cao = c.Y + 1.45,
        nhip = ((c.sf - 13) % 14) / 14; // mỗi tiếng ngáy một lần phồng
      h.bong.visible = ngu;
      const r = 0.12 + Math.max(0, nhip) * 0.42;
      h.bong.position.set(dau + c.dir * (0.45 + r * 0.8), cao + 0.05, 0.6);
      h.bong.scale.setScalar(r);
      h.song.forEach((m, j) => {
        const u = (c.sf - 13 - (j >> 1) * 14 - (j % 2) * 4) / 22;
        m.visible = u >= 0 && u < 1;
        if (!m.visible) return;
        m.position.set(dau + c.dir * (0.6 + u * 1.6), cao, 0.2);
        m.rotation.y = c.dir * 1.05;
        m.scale.setScalar(0.25 + u * 1.25);
        m.material.opacity = 0.9 * (1 - u);
      });
      h.z.forEach(z => (z.visible = ngu));
      bayZ(h.z, dau - c.dir * 0.3, cao + 0.5, -c.dir, c.t, 1.5);
      tung(h.no, c.X + c.dir * 0.8, cao, c.sf - 70, 20); // tỉnh giấc, bong bóng vỡ
    }
  };

  // ---------- người bị buồn ngủ (đi chậm): chữ Z xoay trên đầu và vòng tím dưới chân ----------
  TRANG['den-cham'] = {
    co: (p, o) => p.cham > 0 && p.hp > 0 && G.Sim.CH[o.c].id === 'den',
    tao() {
      const g = nhom(),
        h = g.userData;
      h.z = [0, 1, 2].map(() => chuZ(g, 0xb9a4ff));
      h.vong = [0, 1].map(() => add(g, tor(0.55, 0.035), vat(0x9d86e8, 0.8), [0, 0, 0], [PI / 2, 0, 0], null, false));
      return g;
    },
    ve(g, c) {
      const h = g.userData,
        nam = c.p.st === 'down' || c.p.st === 'knock',
        cao = c.Y + (nam ? 1 : 2.75);
      h.z.forEach((z, j) => {
        const a = c.t * 0.07 + j * 2.094;
        z.position.set(c.X + Math.cos(a) * 0.52, cao + Math.sin(a * 2) * 0.08, Math.sin(a) * 0.4 + 0.2);
        z.scale.setScalar(0.55 + j * 0.08);
      });
      h.vong.forEach((m, j) => {
        const u = ((c.t + j * 24) % 48) / 48;
        m.position.set(c.X, c.Y + 0.06 + u * 0.7, 0);
        m.scale.setScalar(1.15 - u * 0.5);
        m.material.opacity = 0.8 * (1 - u);
      });
    }
  };
})(window);
