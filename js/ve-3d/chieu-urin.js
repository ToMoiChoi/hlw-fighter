// Hiệu ứng 3D riêng của võ sĩ urin (xem chieu-rieng.js): hộp quà gài sẵn, nút bấm, thùng các tông,
// găng lò xo, hộp chú hề, cần kích và pháo hoa dây chuyền
(function (G) {
  if (!G.Ve3) return;
  const { CHIEU, TRANG, DAN, CH, T, PI, SP, BX, cyl, tor, add, wx, burst, ring } = G.Ve3;

  const MAU = [0xff5a8a, 0xffd84a, 0x55d67a, 0x58c8ff, 0xd48bff];
  const vat = (c, o = 1) => new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, side: T.DoubleSide, depthWrite: o >= 1 });
  const nhom = p => {
    const g = new T.Group();
    if (p) p.add(g);
    return g;
  };
  const khoi = (g, c, x, y, z, w, h, d, vien = true) => add(g, BX, c, [x, y, z], null, [w, h, d], vien);
  const kep = v => Math.max(0, Math.min(1, v));

  // hộp quà: tâm ở giữa hộp, rộng w cao h, có ruy băng và nơ
  function hopQua(cha, w, h, mau, no) {
    const g = nhom(cha);
    khoi(g, mau, 0, 0, 0, w, h, w * 0.75);
    khoi(g, no, 0, 0, 0, w * 0.18, h * 1.02, w * 0.77, false);
    khoi(g, no, 0, h * 0.12, 0, w * 1.02, h * 0.16, w * 0.77, false);
    const nap = nhom(g);
    nap.position.set(0, h * 0.5, 0);
    khoi(nap, mau, 0, h * 0.07, 0, w * 1.1, h * 0.16, w * 0.84);
    for (const k of [-1, 1]) add(nap, tor(w * 0.13, w * 0.045), no, [k * w * 0.13, h * 0.27, 0], [0, 0, k * 0.5]);
    g.userData.nap = nap;
    return g;
  }
  // chùm tia pháo hoa, bán kính 1
  function chumTia(cha) {
    const g = nhom(cha);
    for (let j = 0; j < 14; j++) {
      const a = (j * PI * 2) / 14,
        tia = nhom(g);
      tia.rotation.z = a;
      add(tia, BX, vat(MAU[j % 5]), [j % 2 ? 0.7 : 0.9, 0, (j % 3) * 0.08], null, [j % 2 ? 0.45 : 0.6, 0.085, 0.06], false);
      add(tia, SP, vat(0xffffff), [j % 2 ? 1 : 1.25, 0, 0], null, [0.07, 0.07, 0.07], false);
    }
    g.userData.loi = add(g, SP, vat(0xfff3b0, 0.85), [0, 0, 0], null, [0.5, 0.5, 0.2], false);
    return g;
  }
  // nở pháo hoa theo tuổi u (0..1), cỡ r
  function no(g, u, r) {
    g.visible = u >= 0 && u < 1;
    if (!g.visible) return;
    g.scale.setScalar(r * (0.35 + 0.75 * (1 - (1 - u) * (1 - u))));
    g.rotation.z = u * 0.6;
    g.userData.loi.scale.setScalar(Math.max(0.05, 1 - u * 1.3));
  }
  // vụn giấy màu
  function vunGiay(cha, n) {
    return Array.from({ length: n }, (_, j) => add(cha, BX, vat(MAU[j % 5]), [0, 0, 0], null, [0.14, 0.075, 0.02], false));
  }

  // ---------- đạn: hộp quà gài và tiếng nổ ----------
  DAN.hopqua = {
    tao(g) {
      g.userData.hop = hopQua(g, 0.62, 0.5, 0xff6fa0, 0xffe04a);
      g.userData.den = add(g, SP, vat(0xff2a2a), [0, 0.52, 0.1], null, [0.09, 0.09, 0.09], false);
    },
    ve(g, q) {
      const { hop, den } = g.userData,
        moi = kep(q.age / 8);
      g.scale.setScalar(0.3 + moi * 0.7);
      hop.rotation.y = 0.35;
      // sắp hết giờ thì rung, đèn nháy gấp
      hop.rotation.z = q.life < 90 ? Math.sin(q.age * 1.1) * 0.1 : 0;
      den.visible = Math.floor(q.age / (q.life < 90 ? 4 : 14)) % 2 === 0;
    }
  };
  DAN.phaohoa = {
    tao(g) {
      g.userData.hoa = chumTia(g);
    },
    ve(g, q) {
      no(g.userData.hoa, q.age / 11, q.big ? 1.05 : 0.95);
    }
  };

  // hộp đã gài vừa biến mất (nổ hoặc bị thay) thì tung giấy tại chỗ
  TRANG['urin-hop'] = {
    co: p => CH[p.c].id === 'urin',
    tao() {
      const g = nhom();
      g.userData.cu = [];
      g.userData.no = [0, 1, 2].map(() => Object.assign(chumTia(g), { visible: false }));
      g.userData.ke = 0;
      return g;
    },
    ve(g, c) {
      const nay = c.s.pr.filter(q => q.o === c.i && q.k === 'hopqua').map(q => q.x);
      // trận khác hoặc hiệp mới thì quên hộp cũ, kẻo nổ hụt
      const u = g.userData;
      if (c.s.f < u.f || c.s.f > u.f + 30 || c.s.round !== u.hiep) {
        u.cu = [];
        for (const h of u.no) delete h.userData.tu;
      }
      u.f = c.s.f;
      u.hiep = c.s.round;
      if (c.s.ph === 'fight')
        for (const x of g.userData.cu)
          if (!nay.includes(x)) {
            const h = g.userData.no[g.userData.ke++ % 3];
            h.position.set(wx(x), 1.05, 0.25);
            h.userData.tu = c.s.f;
            burst(wx(x), 0.8, 26, MAU, 14);
            ring(wx(x), 0.1, '#ffd84a', true);
            ring(wx(x), 0.9, '#ff5a8a');
          }
      g.userData.cu = nay;
      for (const h of g.userData.no) no(h, h.userData.tu === undefined ? -1 : (c.s.f - h.userData.tu) / 16, 1.3);
    }
  };

  // ---------- Bấm Nút Nổ: cái hộp điều khiển nút đỏ, sóng phát ra, pháo giấy bắn thành hình quạt ----------
  CHIEU['urin-sp'] = {
    tao() {
      const g = nhom(),
        nut = nhom(g);
      khoi(nut, 0x39324a, 0, 0, 0, 0.34, 0.24, 0.24);
      nut.userData.do = add(nut, cyl(0.1, 0.1, 0.1), 0xff2f3f, [0, 0.17, 0]);
      khoi(nut, 0xc9c9d6, -0.1, 0.34, 0, 0.035, 0.34, 0.035, false);
      add(nut, SP, 0xffe04a, [-0.1, 0.53, 0], null, [0.055, 0.055, 0.055], false);
      g.userData = {
        nut,
        song: [0, 1, 2].map(() => add(g, tor(0.3, 0.025), vat(0xffe04a, 0.8), [0, 0, 0], null, null, false)),
        giay: vunGiay(g, 40)
      };
      return g;
    },
    ve(g, c) {
      const { nut, song, giay } = g.userData,
        x = c.X + c.dir * 0.72,
        y = c.Y + (c.sf < 9 ? 2.45 : 1.65);
      nut.position.set(x, y, 0.45);
      nut.userData.do.position.y = c.sf >= 9 ? 0.12 : 0.19;
      song.forEach((m, j) => {
        const u = (c.sf - 9 - j * 3) / 12;
        m.visible = u >= 0 && u < 1;
        m.position.set(x, y + 0.3, 0.4);
        m.scale.setScalar(0.5 + u * 3);
        m.material.opacity = 0.85 * (1 - u);
      });
      const u = (c.sf - 9) / 18;
      giay.forEach((m, j) => {
        m.visible = u >= 0 && u < 1;
        const xa = 1 - (1 - u) * (1 - u),
          a = ((j * 0.618) % 1) * 1.3 - 0.45,
          r = 1.2 + ((j * 0.377) % 1) * 1.7;
        m.position.set(x + c.dir * xa * r * Math.cos(a), y - 0.1 + xa * r * Math.sin(a) - u * u * 1.1, 0.3 + ((j % 5) - 2) * 0.12);
        m.rotation.set(j + c.sf * 0.3, j * 2, j + c.sf * 0.25);
        m.scale.setScalar(Math.min(1, (1 - u) * 3));
      });
      if (c.sf === 9 && !c.dung) {
        burst(x + c.dir * 0.3, y, 14, MAU, 12);
        c.lac(0.05);
      }
    }
  };

  // ---------- Gài Hộp Quà: hộp từ tay đặt xuống chỗ gài, vòng ngắm và ruy băng quấn quanh ----------
  CHIEU['urin-un'] = {
    tao() {
      const g = nhom();
      g.userData = {
        hop: hopQua(g, 0.62, 0.5, 0xff6fa0, 0xffe04a),
        dich: add(g, tor(0.55, 0.035), vat(0xffe04a, 0.8), [0, 0.04, 0], [PI / 2, 0, 0], null, false),
        day: [0, 1].map(k => add(g, tor(0.55, 0.035, 4.6), vat(k ? 0xffe04a : 0xff5a8a), [0, 0, 0], null, null, false))
      };
      return g;
    },
    ve(g, c) {
      const { hop, dich, day } = g.userData,
        u = kep((c.sf - 3) / 11),
        dx = c.X + c.dir * (0.45 + u * 0.85),
        dy = c.Y + 1.5 - u * u * 1.18;
      hop.visible = c.sf < 14;
      hop.position.set(dx, dy, 0.3);
      hop.rotation.y = c.t * 0.2;
      dich.position.x = c.X + c.dir * 1.3;
      dich.visible = c.sf < 22;
      dich.scale.setScalar(1.5 - u * 0.6);
      day.forEach((m, k) => {
        m.visible = c.sf >= 12 && c.sf < 24;
        m.position.set(c.X + c.dir * 1.3, 0.35 + k * 0.2, 0.05);
        m.rotation.set(PI / 2 + (k ? 0.35 : -0.35), 0, c.t * (k ? -0.5 : 0.5));
        m.scale.setScalar(1.3 - kep((c.sf - 12) / 12) * 0.6);
      });
      if (c.sf === 14 && !c.dung) burst(c.X + c.dir * 1.3, 0.4, 8, [0xffe04a, 0xffffff], 5);
    }
  };

  // ---------- Thùng Hàng Biết Đi: thùng các tông trùm kín người, khe mắt, hết đà thì nắp bật tung ----------
  CHIEU['urin-ti'] = {
    tao() {
      const g = nhom(),
        than = nhom(g);
      khoi(than, 0xc8975a, 0, 0.85, 0, 1.55, 1.55, 1.25);
      khoi(than, 0xe8cf9a, 0, 0.85, 0.635, 0.26, 1.55, 0.02, false);
      khoi(than, 0x2a1c12, 0, 1.3, 0.65, 1.0, 0.28, 0.02, false);
      const mat = [-0.24, 0.24].map(x => {
        add(than, SP, vat(0xffffff), [x, 1.3, 0.68], null, [0.11, 0.1, 0.03], false);
        return add(than, SP, vat(0x3a2070), [x, 1.3, 0.72], null, [0.055, 0.065, 0.02], false);
      });
      // nhãn "hàng dễ vỡ"
      khoi(than, 0xf6f0e4, 0.4, 0.55, 0.66, 0.46, 0.34, 0.02, false);
      khoi(than, 0xd3222e, 0.4, 0.62, 0.675, 0.34, 0.06, 0.01, false);
      khoi(than, 0xd3222e, 0.4, 0.5, 0.675, 0.26, 0.05, 0.01, false);
      const nap = [-1, 1].map(k => {
        const p = nhom(g);
        khoi(p, 0xdcae6e, -k * 0.39, 0, 0, 0.78, 0.09, 1.25);
        return p;
      });
      g.userData = { than, nap, mat, vet: [0, 1, 2, 3].map(() => add(g, BX, vat(0xffffff, 0.7), [0, 0, 0], null, [0.8, 0.045, 0.02], false)) };
      return g;
    },
    ve(g, c) {
      const { than, nap, mat, vet } = g.userData,
        mo = c.sf - 29, // lúc bật nắp
        chay = c.sf >= 9 && mo < 0;
      g.position.set(c.X, c.Y, 0);
      than.visible = mo < 3;
      than.scale.set(c.dir, Math.min(1, 0.45 + c.sf * 0.08), 1);
      than.rotation.z = chay ? Math.sin(c.sf * 0.9) * 0.07 : 0;
      than.position.y = chay ? Math.abs(Math.sin(c.sf * 0.7)) * 0.1 : 0;
      mat.forEach((m, j) => (m.position.x = (j ? 0.24 : -0.24) + 0.035));
      nap.forEach((p, j) => {
        const k = j ? 1 : -1,
          u = Math.max(0, mo);
        p.visible = u < 16;
        p.position.set(k * (0.78 + u * 0.09), 1.65 * Math.min(1, 0.45 + c.sf * 0.08) + u * 0.15 - u * u * 0.006, 0);
        p.rotation.z = k * u * 0.22;
      });
      vet.forEach((m, j) => {
        m.visible = chay;
        m.position.set(-c.dir * (1.2 + ((c.t * 0.15 + j * 0.31) % 1) * 0.7), 0.25 + j * 0.42, 0.2);
      });
      if (chay && !c.dung && c.sf % 3 === 0) burst(c.X - c.dir * 0.7, 0.12, 3, [0xe8d8b8, 0xc8975a], 3);
      if (mo === 0 && !c.dung) {
        burst(c.X + c.dir * 0.4, 1.8, 18, [0xc8975a, 0xe8cf9a, 0xffe04a], 11);
        ring(c.X, 1.7, '#ffe04a');
      }
    }
  };

  // ---------- Găng Lò Xo: hộp nhỏ bên hông mở nắp, găng đấm trên lò xo vọt chéo xuống ----------
  CHIEU['urin-kh'] = {
    tao() {
      const g = nhom(),
        gang = nhom(g);
      add(gang, SP, 0xe8323f, [0.08, 0, 0], null, [0.42, 0.37, 0.32]);
      add(gang, SP, 0xe8323f, [0.05, -0.27, 0.16], null, [0.21, 0.14, 0.14]);
      add(gang, cyl(0.2, 0.2, 0.2), 0xfff3e0, [-0.34, 0, 0], [0, 0, PI / 2]);
      g.userData = {
        gang,
        hop: hopQua(g, 0.5, 0.42, 0x58c8ff, 0xffd84a),
        loXo: Array.from({ length: 9 }, () => add(g, tor(0.17, 0.035), 0xd5d8e4, [0, 0, 0], null, null, false))
      };
      return g;
    },
    ve(g, c) {
      const { gang, hop, loXo } = g.userData,
        dai = c.sf < 17 ? kep((c.sf - 3) / 6) : kep(1 - (c.sf - 17) / 9),
        x0 = c.X + c.dir * 0.55,
        y0 = c.Y + 1.45,
        x1 = x0 + c.dir * (0.25 + dai * 1.05),
        y1 = y0 - dai * 0.85,
        goc = Math.atan2(y1 - y0, x1 - x0 || c.dir * 0.01);
      hop.position.set(x0 - c.dir * 0.1, y0, 0.45);
      hop.userData.nap.rotation.z = c.dir * kep(c.sf / 4) * 1.9;
      loXo.forEach((m, j) => {
        const u = (j + 0.5) / 9;
        m.position.set(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 0.5);
        m.rotation.set(0, PI / 2 - 0.5, 0);
        m.rotation.order = 'ZYX';
        m.rotation.z = goc;
        m.visible = dai > 0.05;
      });
      gang.position.set(x1, y1, 0.55);
      gang.rotation.z = goc;
      gang.scale.setScalar(0.5 + dai * 0.6);
      gang.visible = dai > 0.05;
      if (c.sf === 9 && !c.dung) ring(x1 + c.dir * 0.2, y1, '#ffffff');
    }
  };

  // ---------- HỘP HỀ BẬT NẮP: hộp khổng lồ trồi lên, chú hề trên lò xo quật qua quật lại 4 lần ----------
  CHIEU['urin-su'] = {
    tao() {
      const g = nhom(),
        hop = hopQua(g, 1.35, 1.0, 0x8a4fd0, 0xffd84a),
        he = nhom(g),
        dau = nhom(he);
      add(dau, SP, 0xfff0dc, [0, 0, 0], null, [0.55, 0.55, 0.45]);
      add(dau, SP, 0xff2f3f, [0, -0.05, 0.47], null, [0.15, 0.15, 0.12]);
      for (const k of [-1, 1]) {
        add(dau, SP, vat(0x1b1020), [k * 0.2, 0.15, 0.42], null, [0.065, 0.1, 0.04], false);
        add(dau, SP, 0xff8a2e, [k * 0.55, 0.05, 0], null, [0.24, 0.3, 0.22]);
        add(dau, SP, vat(0xff8fb4), [k * 0.3, -0.12, 0.4], null, [0.1, 0.06, 0.03], false);
      }
      add(dau, tor(0.24, 0.035, PI), vat(0xc01830), [0, -0.15, 0.45], [0, 0, PI], null, false);
      add(dau, cyl(0.02, 0.36, 0.7), 0x55d67a, [0, 0.78, 0]);
      add(dau, SP, 0xffd84a, [0, 1.17, 0], null, [0.11, 0.11, 0.11]);
      for (let j = 0; j < 8; j++)
        add(he, SP, j % 2 ? 0xffd84a : 0x58c8ff, [Math.cos((j * PI) / 4) * 0.36, -0.55, Math.sin((j * PI) / 4) * 0.3], null, [0.17, 0.1, 0.17]);
      g.userData = {
        hop, he, dau,
        loXo: Array.from({ length: 8 }, () => add(g, tor(0.3, 0.06), 0xd5d8e4, [0, 0, 0], [PI / 2, 0, 0])),
        giay: vunGiay(g, 26)
      };
      return g;
    },
    ve(g, c) {
      const { hop, he, dau, loXo, giay } = g.userData,
        moc = kep(c.sf / 7),
        ra = c.sf < 39 ? kep((c.sf - 6) / 4) : kep(1 - (c.sf - 39) / 14),
        x0 = c.X + c.dir * 1.5,
        nhip = Math.max(0, c.sf - 9),
        lac = Math.sin((nhip / 8) * PI) * (c.sf < 41 ? 0.75 : 0.2),
        hx = x0 + c.dir * lac,
        hy = 0.95 + ra * (1.35 - Math.abs(lac) * 0.6);
      hop.position.set(x0, -0.55 + moc * 1.05 - kep((c.sf - 52) / 9) * 1.2, -0.15);
      hop.userData.nap.position.set(-c.dir * ra * 0.75, 0.5 + ra * 0.1, -0.2);
      hop.userData.nap.rotation.z = c.dir * ra * 1.7;
      he.visible = ra > 0.02;
      he.position.set(hx, hy, 0.1);
      he.scale.setScalar(0.35 + ra * 0.75);
      dau.rotation.z = -c.dir * lac * 0.7;
      loXo.forEach((m, j) => {
        const u = (j + 0.3) / 8;
        m.visible = he.visible;
        m.position.set(x0 + (hx - x0) * u * u, 0.9 + (hy - 1.5) * u, 0.05);
      });
      const t = c.sf - 8;
      giay.forEach((m, j) => {
        const u = t / 34;
        m.visible = u >= 0 && u < 1;
        const a = 0.3 + ((j * 0.618) % 1) * 2.5,
          r = 1.2 + (j % 4) * 0.5;
        m.position.set(x0 + Math.cos(a) * r * u * 1.3, 1.1 + Math.sin(a) * r * u * 2.4 - u * u * 2, ((j % 5) - 2) * 0.18);
        m.rotation.set(j + c.sf * 0.2, j, j * 2 + c.sf * 0.2);
      });
      if (!c.dung && c.sf >= 12 && c.sf <= 36 && c.sf % 8 === 4) {
        burst(hx + c.dir * 0.3, hy, 12, MAU, 10);
        c.lac(0.08);
      }
    }
  };

  // ---------- TIỆC NỔ DÂY CHUYỀN: đè cần kích, tia lửa chạy theo dây, từng hộp nở thành pháo hoa ----------
  const CHO = [0, 1, 2, 3, 4, 5].map(i => ({ xa: 1.15 + i * 1.15, at: 16 + i * 7 }));
  CHIEU['urin-s2'] = {
    tao() {
      const g = nhom(),
        may = nhom(g);
      khoi(may, 0xd3222e, 0, 0.25, 0, 0.62, 0.5, 0.45);
      khoi(may, 0xffe04a, 0, 0.27, 0.235, 0.4, 0.14, 0.01, false);
      const can = nhom(may);
      khoi(can, 0xc9c9d6, 0, 0.2, 0, 0.08, 0.55, 0.08);
      khoi(can, 0x39324a, 0, 0.48, 0, 0.62, 0.13, 0.13);
      g.userData = {
        may, can,
        day: add(g, BX, vat(0x2a2028), [0, 0.04, 0.3], null, [1, 0.035, 0.035], false),
        lua: add(g, SP, vat(0xfff3b0), [0, 0.1, 0.3], null, [0.14, 0.14, 0.14], false),
        cho: CHO.map((_, i) => ({
          hop: hopQua(g, 0.55, 0.45, MAU[(i + 1) % 5], MAU[(i + 3) % 5]),
          hoa: chumTia(g),
          hoa2: chumTia(g)
        }))
      };
      return g;
    },
    ve(g, c) {
      const { may, can, day, lua, cho } = g.userData,
        dai = CHO[5].xa;
      may.position.set(c.X + c.dir * 0.75, 0, 0.45);
      may.visible = c.sf < 58;
      can.position.y = 0.45 + (c.sf < 13 ? kep(c.sf / 8) * 0.25 : -0.12);
      day.position.x = c.X + c.dir * (0.4 + dai / 2);
      day.scale.x = dai - 0.8;
      day.visible = c.sf < 52;
      lua.visible = c.sf >= 13 && c.sf < 52;
      lua.position.x = c.X + c.dir * (0.9 + kep((c.sf - 13) / 39) * (dai - 0.9));
      if (lua.visible && !c.dung) burst(lua.position.x, 0.15, 2, [0xffe04a, 0xff7a2e], 4);
      cho.forEach(({ hop, hoa, hoa2 }, i) => {
        const { xa, at } = CHO[i],
          x = c.X + c.dir * xa,
          r = kep((c.sf - at + 12) / 9);
        hop.visible = c.sf >= at - 12 && c.sf < at;
        hop.position.set(x, 0.25 + (1 - r * r) * 2.2, 0.1);
        hop.rotation.z = (1 - r) * 2 + Math.sin(c.sf * 1.3) * 0.08;
        hoa.position.set(x, 1.15, 0.2);
        hoa2.position.set(x + 0.15 * c.dir, 2.2, 0);
        no(hoa, (c.sf - at) / 15, 1);
        no(hoa2, (c.sf - at - 4) / 15, 0.6);
        if (c.sf === at && !c.dung) {
          burst(x, 0.9, 16, MAU, 12);
          ring(x, 0.1, '#ffd84a', true);
          c.lac(0.09);
        }
      });
      if (c.sf === 13 && !c.dung) burst(c.X + c.dir * 0.75, 0.7, 10, [0xffffff, 0xffe04a], 6);
    }
  };
})(window);
