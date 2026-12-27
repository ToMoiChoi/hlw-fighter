// Vẽ 3D: một võ sĩ trong trận, kèm ruy băng, vệt gậy và các thứ đi theo người
(function (G) {
  if (!G.Ve3) return; // không có WebGL
  const { lookOf, mungCua,
    tt, T, CH, LOOK, skin, chieuCua, mauCua, tuyetT, WIN, winHop, poseOf, PI, wx, mat, glow, SP, tor, add, grp,
    build, pose, scene, dm, burst, decal, moonT, pop, MK, doBua, doiMu, bayQuanh
  } = G.Ve3;

  const slots = [0, 1].map(() => ({ cache: {}, f: null, rib: null, extra: null }));
  function extras(k) {
    // ruy băng, bóng tối, gió, vệt gậy
    const v = slots[k];
    v.extra = grp(scene);
    v.rib = Array.from({ length: 26 }, () => add(v.extra, SP, 0xffffff, [0, 0, 0], null, [0.085, 0.1, 0.05]));
    v.dark = Array.from({ length: 12 }, (_, i) =>
      add(v.extra, SP, glow(i % 2 ? 0x120a26 : 0x4a2f94, 0.8), [0, 0, 0], null, [0.5, 0.5, 0.5], false)
    );
    v.wind = Array.from({ length: 6 }, (_, i) =>
      add(
        v.extra,
        tor(1 + (i % 3) * 0.14, 0.035, 4),
        glow(i % 2 ? 0xffffff : 0xdcb283),
        [0, 0, 0],
        [PI / 2, 0, 0],
        null,
        false
      )
    );
    v.moon = decal(moonT, 0xffffff, 3.6, 3.6);
    v.tuyet = decal(tuyetT, 0xffffff, 3, 3);
    v.extra.add(v.moon, v.tuyet);
    v.arc = add(
      v.extra,
      new T.RingGeometry(1.25, 1.65, 32, 1, -0.9, 1.9),
      new T.MeshBasicMaterial({ color: 0xfff0be, transparent: true, opacity: 0.75, side: T.DoubleSide }),
      [0, 0, 0],
      null,
      null,
      false
    );
  }
  const RAISED = new Set(['vsign', 'cheer', 'spin']);
  function drawFighter(s, i) {
    const p = s.p[i],
      v = slots[i];
    if (!v.extra) extras(i);
    const key = p.c + '_' + skin[i],
      f = v.cache[key] || (v.cache[key] = build(p.c, skin[i]));
    if (v.f !== f) {
      if (v.f) scene.remove(v.f.root);
      v.f = f;
      f.a = f.yaw = null;
      scene.add(f.root);
    }
    const m = p.st === 'atk' ? CH[p.c].mv[p.mv] : null,
      on = m && p.sf >= m.s && p.sf < m.s + m.a,
      won = p.st === 'win' && mungCua(s, i),
      up = (won && won.up) || (m && RAISED.has(m.pose) && p.sf < m.s + m.a + 5 && p.sf >= m.s - 2);
    let [q, k] = poseOf(p, won);
    if (up) {
      q = q.slice();
      q[1] = q[3] = 2.35;
      q[2] = q[4] = 2.9;
    }
    if (!f.a) f.a = q.slice();
    const kk = s.stop && s.flash < 0 ? 0 : k;
    for (let n = 0; n < 10; n++) f.a[n] += (q[n] - f.a[n]) * kk;
    const turn =
        p.st === 'win' ? 1.35 : up ? 0.85 : m ? 0.16 : p.st === 'hit' || p.st === 'knock' ? 0.3 : 0.45,
      ty = p.dir > 0 ? -turn : -PI + turn;
    if (f.yaw === null) f.yaw = ty;
    f.yaw += (ty - f.yaw) * 0.22;
    f.raise += ((up ? 0.75 : 0) - f.raise) * 0.3;
    const dien = G.Ve2.dienAt(m, p.sf);
    const X = wx(p.x) + (s.stop && s.flash < 0 && p.st === 'hit' ? (tt.now % 2 ? 0.05 : -0.05) : 0),
      Y = p.y / 100 + (won ? winHop(p, won) : 0) + (dien ? dien.cao : 0),
      mood = ['hit', 'knock', 'down'].includes(p.st)
        ? 'hurt'
        : p.st === 'atk' || p.st === 'win'
          ? 'yell'
          : 'ok';
    pose(f, f.a, X, Y, p.dir, {
      mood,
      alpha: m && m.ghost && on ? 0.4 : 0,
      spin: m && m.pose === 'spin' && on ? p.sf * 0.6 : won && won.spin ? p.sf * won.spin : 0,
      vee: LOOK[CH[p.c].id].tayV && !chieuCua(s, i) && (up || p.st === 'win')
    });
    if (dien) f.root.rotation.y += dien.quay;
    const to = dien && dien.to;
    f.root.scale.set(to ? to[0] : 1, to ? to[1] : 1, to ? to[0] : 1);
    G.Ve3.veChieu(s, i, m, X, Y);
    if (f.xe) {
      f.xe.visible = p.xe > 0 || (p.st === 'atk' && ['ti', 'kh', 's2'].includes(p.mv)) || !!(won && won.fx === 'hoatoc'); // thắng thì ngồi trên xe
      f.xe.position.y = Y - f.root.position.y; // gốc người ở hông, xe đặt xuống sàn
      if (f.xe.visible && !s.stop && lookOf(p.c, skin[i]).lua) burst(X - p.dir * 0.7, Y + 0.35, 4, [0xffe04a, 0xff7a1e, 0xff3b2e], 5);
    }
    f.root.visible = !(p.inv && tt.now % 6 < 2) && !(m && m.tele && p.sf >= m.van[0] && p.sf < m.van[1]);
    doiMu(f, (doBua(i, 'doi') || {}).id);
    if (f.muG && f.muG.quay) f.muG.quay.rotation.y = tt.now * 0.35;
    bayQuanh(v, (doBua(i, 'bay') || {}).icon, X, Y);
    const rieng = chieuCua(s, i),
      bang = rieng && rieng.manh === 'bangvo', // khiên hoa tuyết chỉ của Băng Thần
      khien = bang ? v.tuyet : v.moon;
    v.moon.visible = v.tuyet.visible = false;
    if (m && m.ctr && on) {
      khien.visible = true;
      const k = Math.min(1, (p.sf - m.s + 2) / 6);
      khien.scale.setScalar(k * (1 + Math.sin(tt.now * 0.3) * 0.03));
      khien.position.set(X, 1.45, bang ? 0.7 : -0.75);
      khien.rotation.z = tt.now * 0.01;
    }
    if (m && on && !s.stop && m.pose === 'moonkick')
      burst(X + p.dir * 0.5, Y + 1.7, 3, [0xff8fb4, 0xffffff, 0xffd6e6], 3);
    const moi = m && m.box && (p.mv === 'ti' || p.mv === 'kh'), // Tiến + Chiêu, Nhảy + Chiêu đánh gần
      mau = rieng ? rieng.mau : [mauCua(s, i), 0xffffff];
    if (moi && on && !s.stop) burst(X - p.dir * 0.3, Y + 1, 3, mau, 3.5); // vệt sáng theo người
    const cut = !!(m && on && ((moi && !m.fx && m.pose !== 'swing') || m.pose === 'slash' || m.fx === 'riposte' || (m.str && !m.fx))),
      up2 = m && (m.lift || m.pose === 'high');
    if (cut && v.cut !== p.mv)
      pop('cresc', X + p.dir * 0.45, m.str ? 1.4 : 1.35, 0.5, m.str && !m.end ? 12 : 18, {
        d: p.dir,
        k: m.str ? (m.end ? 0.95 : 0.7) : 1,
        c: m.str || moi || rieng ? mauCua(s, i) : m.fx ? 0xff5a5f : 0xa08bff,
        r: up2 ? -0.5 : 0.5,
        w: up2 ? -1.1 : 1,
        vx: 0.02
      });
    v.cut = cut && p.mv;
    if (m && m.ghost && on && !s.stop) burst(X, Y + 1.1, 4, rieng ? rieng.mau : [0x8d7bff, 0x4a2f94, 0x1b1826], 4);
    const rb = !!m && m.fx === 'ribbon' && p.sf >= m.s - 2 && p.sf < m.s + m.a + 6,
      rk = rb ? Math.min(1, (p.sf - m.s + 4) / 5) : 0;
    if (rb) {
      f.root.updateMatrixWorld(true);
      f.aF.h.getWorldPosition(dm.position);
      const hx = dm.position.x,
        hy = dm.position.y;
      const o = s.p[1 - i],
        len = m.len ? Math.min(m.len * rk, o.st === 'hit' ? Math.abs(wx(o.x) - hx) : 9) : 2.5 * rk;
      v.rib.forEach((b, n) => {
        const day = (rieng && rieng.day) || [0xb8242f, 0xffd05c];
        b.material = mat(!m.len && !(rieng && rieng.day) ? 0xffffff : day[n % 6 < 3 ? 0 : 1]);
      });
      v.rib.forEach((b, n) =>
        b.position.set(
          hx + ((p.dir * n) / 25) * len,
          hy + Math.sin(n * 0.5 - tt.now * 0.6) * 0.013 * n,
          0.2 + Math.cos(n * 0.5 - tt.now * 0.6) * 0.012 * n
        )
      );
    }
    v.rib.forEach(b => {
      b.visible = rb;
    });
    const dk = !!m && m.fx === 'dark' && on;
    const vitCon = dk && rieng && rieng.toi === 'vitcon';
    if (vitCon && !v.dan)
      v.dan = v.dark.map(() => {
        const g = MK.vitcon();
        v.extra.add(g);
        return g;
      });
    if (v.dan)
      v.dan.forEach((g, n) => {
        // đàn vịt con nhảy lóc cóc về phía trước
        g.visible = !!vitCon;
        if (!vitCon) return;
        const nhay = Math.abs(Math.sin(tt.now * 0.22 + n * 1.7));
        g.position.set(
          X + (p.dir * ((tt.now * 7 + n * 47) % 400)) / 100,
          0.35 + (n % 3) * 0.55 + nhay * 0.45,
          Math.cos(n * 3) * 0.6
        );
        g.rotation.set(0, p.dir > 0 ? -0.35 : PI + 0.35, (nhay - 0.5) * 0.5);
        g.scale.setScalar(1.05 + (n % 3) * 0.2);
      });
    v.dark.forEach((b, n) => {
      b.visible = dk && !vitCon;
      if (dk) b.material.color.set(n % 2 ? (rieng ? 0x1b0610 : 0x120a26) : rieng ? rieng.col : 0x4a2f94);
      if (dk)
        b.position.set(
          X + (p.dir * ((tt.now * 7 + n * 47) % 400)) / 100,
          1.1 + Math.sin(n * 2 + tt.now * 0.2) * 0.75,
          Math.cos(n * 3) * 0.5
        );
    });
    const wd = !!m && m.fx === 'wind' && on;
    v.wind.forEach((b, n) => {
      b.visible = wd;
      if (wd) {
        b.position.set(X, 0.3 + n * 0.42, 0);
        b.rotation.z = -tt.now * 0.5 - n;
      }
    });
    v.arc.visible = !!(m && m.pose === 'swing' && on);
    if (v.arc.visible) {
      v.arc.material.color.set(rieng ? rieng.col : 0xfff0be);
      v.arc.scale.setScalar(rieng ? 1.15 : 1);
      v.arc.position.set(X, Y + 1.4, 0.3);
      v.arc.rotation.y = p.dir > 0 ? 0 : PI;
    }
  }

  Object.assign(G.Ve3, { slots, drawFighter });
})(window);
