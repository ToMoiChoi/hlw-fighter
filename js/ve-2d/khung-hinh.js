// Bộ vẽ 2D: vẽ trọn một khung hình từ các phần trong js/ve-2d/. Máy có WebGL thì ve-3d/khung-hinh.js thay thế
(function (G) {
  const {
    tt, CH, WORLD, W, H, FLOOR, TAU, LOOK, WIN, skin, skins, dress, lookOf, winHop, winAt, call, combo,
    chieuCua, mauCua, mungCua, doBua, loaiDan, poseOf, CANH, figure, portrait, stage, shot, vitCon, burst, event, txt, hud, banner
  } = G.Ve2;

  let camX = 210;

  const view = [0, 1].map(() => ({ a: null, trail: [] }));
  // Hoa tuyết sáu cánh trên khiên; bản 3D cũng lấy hình này
  function hoaTuyet(c, x, y, r) {
    c.save();
    c.globalAlpha = 1;
    c.translate(x, y);
    c.strokeStyle = '#fff';
    c.lineCap = 'round';
    c.lineWidth = r * 0.07;
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      c.moveTo(0, 0);
      c.lineTo(0, -r * 0.9);
      for (const k of [0.4, 0.65])
        for (const d of [-1, 1]) {
          c.moveTo(0, -r * k);
          c.lineTo(d * r * 0.2, -r * (k + 0.17));
        }
      c.stroke();
      c.beginPath();
      c.rotate(TAU / 6);
    }
    c.restore();
  }
  function draw(c, s, o) {
    tt.tick++;
    const [p0, p1] = s.p,
      tx = Math.min(WORLD - W, Math.max(0, (p0.x + p1.x) / 2 - W / 2));
    camX += (tx - camX) * 0.2;
    const sx = (Math.random() - 0.5) * tt.shake,
      sy = (Math.random() - 0.5) * tt.shake;
    tt.shake *= 0.85;
    if (tt.shake < 0.5) tt.shake = 0;
    const vo = o.view,
      solo = vo && vo.solo;
    if (vo) {
      camX = (solo ? p0.x : (p0.x + p1.x) / 2) - 320;
      c.fillStyle = '#1a0d2c';
      c.fillRect(0, 0, W, H);
    }
    c.save();
    c.translate(-camX + sx, sy);
    c.drawImage(stage(o.stage), 0, 0);
    if (s.flash >= 0) {
      c.fillStyle = 'rgba(12,4,30,.72)';
      c.fillRect(-60, -40, WORLD + 120, H + 80);
    }
    for (const p of solo ? [p0] : s.p) {
      c.fillStyle = 'rgba(0,0,0,.35)';
      c.beginPath();
      c.ellipse(p.x, FLOOR + 6, 58 * (1 - Math.min(0.5, p.y / 500)), 11, 0, 0, TAU);
      c.fill();
    }
    const ord = solo ? [0] : p0.st === 'atk' ? [1, 0] : [0, 1];
    for (const i of ord)
      if (s.p[i].st === 'win') {
        const p = s.p[i],
          w = mungCua(s, i);
        if (w.fx)
          for (const [kk, x, y, , co] of CANH[w.fx](p.sf)) {
            if (co <= 0.01) continue;
            c.save();
            c.translate(p.x + x * 100, FLOOR - y * 100);
            c.scale(co, co);
            shot(c, { k: kk, x: 0, y: FLOOR, d: 1, vx: -1, vy: 0, w: 80, h: 80, age: p.sf, life: 99, wait: 0 });
            c.restore();
          }
        for (let j = 0; j < 9; j++) {
          const [x, y, , k] = winAt(w.go, j, 9, p.sf);
          if (k <= 0) continue;
          c.save();
          c.translate(p.x + x * 100, FLOOR - y * 100);
          c.scale(k * 0.8, k * 0.8);
          shot(c, {
            k: w.k,
            x: 0, y: FLOOR,
            d: j % 2 ? 1 : -1,
            vx: 0, vy: 0,
            w: w.k === 'chat' ? 74 : 60,
            h: w.k === 'chat' ? 60 : 50,
            age: p.sf + j * 9,
            life: 99, wait: 0
          });
          c.restore();
        }
        if (p.sf % 9 === 1)
          burst(p.x + (Math.random() - 0.5) * 420, FLOOR - 230 - Math.random() * 130, 9, w.cs, 6);
      }
    for (const i of ord) {
      const p = s.p[i],
        v = view[i],
        won = p.st === 'win' && mungCua(s, i),
        [q, k] = poseOf(p, won);
      if (!v.a) v.a = q.slice();
      const kk = s.stop && s.flash < 0 ? 0 : k;
      for (let n = 0; n < 10; n++) v.a[n] += (q[n] - v.a[n]) * kk;
      const m = p.st === 'atk' ? CH[p.c].mv[p.mv] : null,
        on = m && p.sf >= m.s && p.sf < m.s + m.a,
        rieng = chieuCua(s, i),
        col = mauCua(s, i);
      if (m && m.fx === 'dark' && on) {
        c.save();
        c.globalAlpha = 0.85;
        for (let n = 0; n < 9; n++) {
          const u = (tt.tick * 7 + n * 47) % 400;
          if (rieng && rieng.toi === 'vitcon') {
            c.save();
            c.translate(p.x + p.dir * u, FLOOR - 40 - (n % 3) * 60 - Math.abs(Math.sin(tt.tick * 0.22 + n)) * 40);
            c.scale(p.dir * 1.4, 1.4);
            vitCon(c);
            c.restore();
            continue;
          }
          c.fillStyle = n % 2 ? (rieng ? '#1b0610' : '#120a26') : rieng ? col : '#3a2470';
          c.beginPath();
          c.arc(p.x + p.dir * u, FLOOR - 110 + Math.sin(n * 2 + tt.tick * 0.2) * 75, 58, 0, TAU);
          c.fill();
        }
        c.restore();
      }
      if ((m && m.ghost) || (m && m.lv === 4 && m.vx)) {
        v.trail.push([p.x, p.y, v.a.slice(), p.dir]);
      } else v.trail.shift();
      if (v.trail.length > 8) v.trail.shift();
      v.trail.forEach((t, n) => {
        if (n % 3 === 0) figure(c, p.c, t[2], t[0], t[1], t[3], { alpha: 0.22, sk: skin[i] });
      });
      if (s.flash === i) {
        c.save();
        c.translate(p.x, FLOOR - 140);
        c.globalAlpha = 0.75;
        for (let n = 0; n < 16; n++) {
          c.rotate(TAU / 16);
          c.fillStyle = n % 2 ? col : '#fff';
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(-22, -300);
          c.lineTo(22, -300);
          c.fill();
        }
        c.restore();
      }
      if (m && m.fx === 'wind' && on)
        for (let n = 0; n < 6; n++) {
          c.strokeStyle = n % 2 ? '#fff' : '#dcb283';
          c.lineWidth = 7;
          c.beginPath();
          c.ellipse(
            p.x,
            FLOOR - 30 - n * 42,
            105 + (n % 3) * 14,
            20,
            0,
            tt.tick * 0.5 + n,
            tt.tick * 0.5 + n + 3.6
          );
          c.stroke();
        }
      if (m && m.van && p.sf >= m.van[0] && p.sf < m.van[1] && m.tele) continue;
      if (m && m.ctr && on) {
        c.save();
        c.shadowColor = rieng ? col : '#ff3355';
        c.shadowBlur = 30;
        c.globalAlpha = rieng ? 0.45 : 0.75;
        c.fillStyle = rieng ? col : '#ff4a4f';
        c.beginPath();
        c.arc(p.x, FLOOR - 145, 125 * Math.min(1, (p.sf - m.s + 2) / 6), 0, TAU);
        c.fill();
        c.strokeStyle = rieng ? '#fff' : '#ffe2c8';
        c.lineWidth = 6;
        c.stroke();
        if (rieng) hoaTuyet(c, p.x, FLOOR - 145, 112 * Math.min(1, (p.sf - m.s + 2) / 6));
        c.restore();
      }
      const mood = ['hit', 'knock', 'down'].includes(p.st)
        ? 'hurt'
        : p.st === 'atk' || p.st === 'win'
          ? 'yell'
          : 'ok';
      const jx = s.stop && s.flash < 0 && p.st === 'hit' ? (tt.tick % 2 ? 5 : -5) : 0;
      figure(c, p.c, v.a, p.x + jx, p.y + (won ? winHop(p, won) * 100 : 0), p.dir, {
        mood,
        sk: skin[i],
        doi: (doBua(i, 'doi') || {}).icon,
        xe: p.st === 'atk' && ['ti', 'kh', 's2'].includes(p.mv),
        alpha: m && m.ghost && on ? 0.5 : p.inv && tt.tick % 6 < 3 ? 0.6 : 0,
        sx:
          m && m.pose === 'spin' && on
            ? Math.cos(p.sf * 0.55) * 0.9 + 0.1
            : p.st === 'win' && WIN[CH[p.c].id].spin
              ? Math.cos(p.sf * WIN[CH[p.c].id].spin) * 0.9 + 0.1
              : 1,
        ribCol: m ? ((chieuCua(s, i) || {}).day || [m.len ? '#d8303c' : 0])[0] : 0,
        ribbon:
          m && m.fx === 'ribbon' && p.sf >= m.s - 2 && p.sf < m.s + m.a + 6
            ? Math.min(1, (p.sf - m.s + 4) / 5) *
              (m.len
                ? Math.min(m.len / 2.5, s.p[1 - i].st === 'hit' ? Math.abs(s.p[1 - i].x - p.x) / 300 : 9)
                : 1)
            : 0
      });
      const bay = doBua(i, 'bay');
      if (bay) {
        c.font = '34px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
        c.textAlign = 'center';
        c.fillStyle = '#fff';
        for (let n = 0; n < 3; n++) {
          const a = tt.tick * 0.045 + (n * TAU) / 3;
          c.fillText(bay.icon, p.x + Math.cos(a) * 95, FLOOR - p.y - 165 - Math.sin(tt.tick * 0.08 + n * 2) * 40);
        }
      }
      if (m && m.pose === 'swing' && on) {
        c.strokeStyle = rieng ? col : 'rgba(255,240,190,.8)';
        c.lineWidth = rieng ? 38 : 26;
        c.beginPath();
        const a0 = p.dir > 0 ? -1.5 : Math.PI + 1.5;
        c.arc(p.x, FLOOR - 140, 150, a0, a0 + p.dir * 1.9, p.dir < 0);
        c.stroke();
      }
      if (
        m &&
        on &&
        (m.pose === 'moonkick' || m.pose === 'slash' || m.fx === 'riposte' || (m.str && !m.fx))
      ) {
        const up = m.pose === 'moonkick',
          y = FLOOR - p.y - (up ? 170 : 130),
          R = up ? 125 : 130;
        c.save();
        c.translate(p.x, y);
        c.scale(p.dir, 1);
        if (up) c.rotate(-0.5);
        c.globalAlpha = 0.9;
        c.fillStyle = up ? '#ffb3cf' : m.str || rieng ? col : m.pose === 'slash' ? '#a08bff' : '#ff5a5f';
        c.beginPath();
        c.arc(0, 0, R, -1.4, 1.4);
        c.arc(-45, 0, R * 1.02, 1.25, -1.25, true);
        c.fill();
        c.restore();
      }
      if (o.tags && o.me === i && s.ph === 'intro') txt(c, '▼ BẠN', p.x, FLOOR - 320, 26, '#8dff9a');
    }
    for (const q of s.pr) shot(c, q, loaiDan(s, q));
    tt.parts = tt.parts.filter(q => (q.l -= 1) > 0);
    for (const q of tt.parts) {
      c.fillStyle = q.c;
      if (q.claw) {
        c.save();
        c.translate(q.x, q.y);
        c.scale(q.d, 1);
        c.globalAlpha = q.l / 16;
        for (let n = -1; n < 2; n++) {
          c.fillStyle = n ? '#ff9a3c' : '#fff0c8';
          c.beginPath();
          c.moveTo(-60, -70 + n * 34);
          c.quadraticCurveTo(20, -30 + n * 34, 65, 62 + n * 34);
          c.quadraticCurveTo(0, -4 + n * 34, -60, -70 + n * 34);
          c.fill();
        }
        c.restore();
      } else if (q.star) {
        c.save();
        c.translate(q.x, q.y);
        c.rotate(q.l);
        for (const [r, col] of [
          [1, q.c],
          [0.55, '#fff']
        ]) {
          c.fillStyle = col;
          c.beginPath();
          for (let n = 0; n < 16; n++) {
            const a = (n * Math.PI) / 8,
              R = q.r * r * (n % 2 ? 0.4 : 1);
            c.lineTo(Math.cos(a) * R, Math.sin(a) * R);
          }
          c.fill();
        }
        c.restore();
      } else {
        q.x += q.vx;
        q.y += q.vy;
        q.vy += 0.4;
        c.beginPath();
        c.arc(q.x, q.y, q.r * Math.min(1, q.l / 10), 0, TAU);
        c.fill();
      }
    }
    c.restore();
    if (!vo) {
      banner(c, s);
      hud(c, s, o);
    }
  }
  function reset() {
    view.forEach(v => {
      v.a = null;
      v.trail = [];
    });
    tt.parts = [];
    tt.texts = [];
    tt.shake = 0;
    camX = 210;
    combo.forEach(k => (k.t = 0));
    call.forEach(k => (k.t = 0));
    tt.dispHp = [1, 1];
  }
  const overlay = (c, s, o, tag) => {
    tt.tick++;
    banner(c, s);
    hud(c, s, o);
    if (tag) txt(c, '▼ BẠN', tag[0], tag[1], 26, '#8dff9a');
  };
  G.Render = {
    draw, event, reset, portrait, LOOK, lookOf, skin, skins, dress, WIN, winAt, winHop, poseOf, CANH, overlay,
    chieuCua, mauCua, mungCua, doBua, loaiDan, hoaTuyet,
    chieu: (ci, sk) => lookOf(ci, sk).chieu,
    clearFx: () => {
      tt.parts = [];
      tt.shake = 0;
    }
  };
})(window);
