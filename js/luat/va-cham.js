// Luật đánh (4/6): trúng đòn, đỡ, quật, đạn
(function (G) {
  const {
    IN, WORLD, CH, still, vien, POOL, KHUNG, GO_QUAT, HOI_DO, BAO, set, free, hurt, hits, atkBox, qBox, gain
  } = G.Luat;

  // Gỡ quật: hai người bật ra, không ai mất máu
  function tach(s, i) {
    for (const p of s.p) {
      set(p, 'block');
      p.stun = 14;
      p.crb = p.tv = p.b = p.b2 = p.bt = 0;
    }
    const d = s.p[i],
      a = s.p[1 - i];
    a.vx = -a.dir * 12;
    d.vx = a.dir * 12;
    s.stop = 8;
    s.ev.push(['tech', i, (a.x + d.x) / 2, 150]);
  }
  // Xử lý một cú trúng: phản đòn, đỡ, hoặc ăn đòn. ai = người đánh, h = thông số đòn, last = lần trúng cuối của đòn
  function strike(s, ai, h, hx, hy, last, dir) {
    const a = s.p[ai],
      di = 1 - ai,
      d = s.p[di],
      inp = d.pi;
    if (h.tum) {
      // Quật: túm trước, chờ xem đối thủ có gỡ không
      if (a.st !== 'atk') return;
      if (d.st === 'atk' && d.mv === 'throw') return tach(s, di);
      set(d, 'hit');
      d.stun = 30;
      d.vx = d.b = d.b2 = d.bt = d.tk = 0;
      d.tv = 1;
      s.stop = GO_QUAT;
      s.ev.push(['grab', di, hx, hy]);
      return;
    }
    const dm = d.st === 'atk' && CH[d.c].mv[d.mv];
    if (dm && dm.giap && !h.thr && !h.sup && d.sf < dm.s + dm.a && d.hp > h.dmg) {
      // Giáp: mất máu nhưng không khựng, đòn đang ra vẫn ra tiếp
      d.hp -= h.dmg;
      gain(d, 5);
      gain(a, 8);
      s.stop = Math.max(s.stop, 6);
      s.ev.push(['shield', di, hx, hy]);
      return;
    }
    if (dm && dm.ctr && !h.thr && d.sf >= dm.s && d.sf < dm.s + dm.a) {
      // Khiên Nguyệt: nuốt đạn, phản đòn cận chiến
      if (h.proj) {
        gain(d, 6);
        s.stop = Math.max(s.stop, 4);
        s.ev.push(['shield', di, hx, hy]);
        return;
      }
      set(a, 'hit');
      a.stun = 28;
      a.vx = 0;
      d.dir = a.x > d.x ? 1 : -1;
      d.sf = 0;
      d.mv = 'riposte';
      d.nh = 0;
      d.hit = 0;
      d.b = 0;
      s.stop = 18;
      s.ev.push(['counter', di, d.x, 140]);
      return;
    }
    const back = d.dir > 0 ? inp & IN.L : inp & IN.R,
      cr = inp & IN.D;
    if (
      !h.thr &&
      d.y === 0 &&
      (d.st === 'block' || (free(d) && back)) &&
      !(h.low && !cr) &&
      !(h.high && cr)
    ) {
      set(d, 'block');
      d.crb = cr ? 1 : 0;
      if (d.gw > 0) {
        // Đỡ chuẩn: không mất máu, hồi ngay; người đánh gần bị khựng (trừ siêu chiêu)
        d.gw = d.gl = 0;
        d.stun = 4;
        d.vx = 0;
        gain(d, 12);
        if (!h.proj && !h.sup) {
          set(a, 'hit');
          a.stun = KHUNG;
          a.vx = a.b = a.b2 = a.bt = 0;
        }
        s.stop = Math.max(s.stop, 10);
        s.ev.push(['parry', di, hx, hy]);
        return;
      }
      d.stun = Math.max(4, h.bl - HOI_DO);
      d.vx = dir * h.push * 0.35; // đẩy nhẹ để còn với tới mà trả đòn
      if (h.chip) d.hp = Math.max(1, d.hp - Math.round(h.dmg * BAO));
      gain(d, 8);
      gain(a, h.sup ? 0 : 3);
      s.stop = Math.max(s.stop, 4);
      s.ev.push(['block', di, hx, hy]);
    } else {
      d.tv = 0;
      let dmg = Math.max(
        1,
        Math.round(h.dmg * (d.combo < 7 ? 1 - d.combo * 0.09 : Math.max(0.25, 0.4 - (d.combo - 7) * 0.02)))
      );
      if (a.khi > 0) {
        dmg += Math.round((dmg * a.khi) / 150);
        a.khi = 0;
      }
      if (h.doiNo && d.so > 0) {
        dmg += d.so;
        d.so = 0;
      }
      if (h.ghi) d.so = Math.min(300, d.so + h.ghi);
      d.combo++;
      d.xe = 0; // trúng đòn thì văng xe
      if (h.cham) d.cham = h.cham;
      if (h.lag) d.lag = h.lag;
      d.hp = Math.max(0, d.hp - dmg);
      gain(d, 5);
      if (!h.sup) gain(a, 8);
      const jug = (h.sup || h.jug || !last) && d.st === 'hit' && d.y > 0; // giữ được người đang bị hất tung
      const kd =
        (h.kd && last) ||
        (d.y > 0 && !jug) ||
        (d.jg && last && !h.jug && !h.sup) ||
        d.hp === 0 ||
        d.combo >= 20; // mỗi combo chỉ được hất tung một lần
      if (h.lift && last && !kd) {
        set(d, 'hit');
        d.jg = 1;
        d.stun = 32;
        d.vy = 13;
        d.y = 0.01;
        d.vx = dir * 3;
      } // hất tung: còn đánh tiếp được
      else if (kd) {
        set(d, 'knock');
        d.vy = h.truot ? 5 : h.push > 18 ? 15 : 10;
        d.y = Math.max(d.y, 0.01);
        d.vx = dir * (h.truot ? 17 : 4 + h.push * 0.4); // truot: ngã trượt dài trên sàn
      } else {
        set(d, 'hit');
        d.stun = Math.max(9, h.stun - Math.floor(d.combo / 2));
        d.vx = dir * h.push;
        if (jug) d.vy = h.jug || 4;
      }
      if (h.pull) {
        const g = Math.abs(d.x - a.x) - 105;
        d.vx = (-dir * Math.max(0, g)) / (kd ? 24 : 6.1);
        s.ev.push(['bind', di, d.x, hy]);
      }
      if (h.wrap) s.ev.push(['blanket', di, d.x, hy]);
      s.stop = Math.max(s.stop, h.end ? 11 : h.dmg > 65 ? 9 : 6);
      s.ev.push([h.thr ? 'throw' : h.dmg > 65 || kd ? 'heavy' : 'light', di, hx, hy, dmg, d.combo]);
    }
    if ((d.x < 60 || d.x > WORLD - 60) && !h.proj && !h.pull && a.y === 0) a.vx = -dir * h.push;
  }
  // Tìm mọi cú trúng: đòn tay chân trước, rồi di chuyển đạn, đạn chạm đạn, đạn trúng người
  function combat(s) {
    const todo = [];
    for (let i = 0; i < 2; i++) {
      const p = s.p[i],
        o = s.p[1 - i];
      if (p.st !== 'atk') continue;
      const m = CH[p.c].mv[p.mv];
      if (!m.box || p.sf < m.s || p.sf >= m.s + m.a) continue;
      const box = atkBox(p, m);
      if (m.reflect)
        for (const q of s.pr)
          if (q.o !== i && !still(q) && hits(box, qBox(q))) {
            q.o = i;
            q.vx = q.vx ? -q.vx * 1.25 : 0;
            q.d = -q.d;
            q.vy = 0;
            q.life = 100;
            s.ev.push(['reflect', i, q.x, q.y]);
          }
      const n = m.n || 1,
        w = n === 1 ? 0 : Math.min(n - 1, Math.floor((p.sf - m.s) / m.gap));
      if (p.nh > w) continue;
      const hb = hurt(o);
      if (!hb || !hits(box, hb)) continue;
      if (m.thr && (o.y > 0 || o.st === 'hit' || o.st === 'block')) continue;
      p.nh = w + 1;
      p.hit = p.hit || p.sf;
      const y = Math.min(Math.max(p.y + m.box[1] + m.box[3] / 2, hb[1] + 25), hb[1] + hb[3] - 25);
      todo.push([
        i,
        {
          dmg: m.dmg,
          stun: m.stun,
          bl: m.bl,
          push: m.push,
          kd: m.kd,
          low: m.low,
          high: m.high,
          thr: m.thr,
          tum: p.mv === 'throw',
          chip: m.lv > 2,
          sup: m.lv > 3,
          lift: m.lift,
          pull: m.pull,
          end: m.end,
          jug: m.jug,
          wrap: m.wrap,
          ghi: m.ghi,
          doiNo: m.doiNo,
          cham: m.cham,
          lag: m.lag
        },
        o.x - p.dir * 20,
        y,
        w === n - 1,
        p.dir
      ]);
    }
    for (const t of todo) strike(s, t[0], t[1], t[2], t[3], t[4], t[5]);
    const moi = [];
    for (const q of s.pr) {
      if (q.ret) {
        q.vx -= q.ret * q.d;
        if (q.vx * q.d < 0 && (s.p[q.o].x - q.x) * q.d > -40) q.life = 0;
      } // gối bay về tay chủ
      q.vy -= q.g;
      q.x += q.vx;
      q.y += q.vy;
      q.life--;
      if (q.land && q.y < q.h / 2) {
        q.y = q.h / 2;
        q.vy = 0;
        q.land = 0;
        s.ev.push(['boxland', q.o, q.x, 10]);
      }
      if (q.g && q.y < 24) {
        if (q.k === 'flask') {
          Object.assign(q, POOL);
          s.ev.push(['splash', q.o, q.x, 10]);
        } else if (q.bn > 0) {
          q.bn--;
          q.y = 24;
          q.vy = 12;
          s.ev.push(['bounce', q.o, q.x, 10]);
        }
      }
      q.age++;
      if (q.wait > 0) q.wait--;
      if (q.tron) {
        const o = s.p[1 - q.o];
        if (o.y === 0 && Math.abs(o.x - q.x) < q.w / 2 + 30) o.cham = Math.max(o.cham, 2);
      }
      if (q.tuong > 0 && ((q.x < 45 && q.vx < 0) || (q.x > WORLD - 45 && q.vx > 0))) {
        q.tuong--;
        q.vx = -q.vx;
        q.d = -q.d;
        s.ev.push(['bounce', q.o, q.x, q.y]);
      }
      if (q.nhip && q.age % q.nhip === 0) {
        // vật dựng tại chỗ bắn viên con về phía đối thủ
        const h = s.p[1 - q.o].x > q.x ? 1 : -1,
          v = q.con;
        moi.push(vien(q.o, q.x, h, v));
        s.ev.push(['shoot', q.o, q.x, h]);
      }
      if (q.y < 20 || q.x < -120 || q.x > WORLD + 120) q.life = 0;
    }
    s.pr.push(...moi);
    for (const q of s.pr)
      for (const r of s.pr)
        if (
          q.o === 0 &&
          r.o === 1 &&
          q.life > 0 &&
          r.life > 0 &&
          q.k !== 'boom' &&
          r.k !== 'boom' &&
          !still(q) &&
          !still(r) &&
          hits(qBox(q), qBox(r))
        ) {
          if (q.big <= r.big) q.life = 0;
          if (r.big <= q.big) r.life = 0;
          s.ev.push(['clash', 0, (q.x + r.x) / 2, (q.y + r.y) / 2]);
        }
    for (const q of s.pr) {
      if (q.life <= 0 || q.wait > 0 || q.vo) continue;
      const o = s.p[1 - q.o],
        hb = hurt(o);
      if (!hb || !hits(qBox(q), hb)) continue;
      q.n--;
      q.wait = q.gap;
      strike(
        s,
        q.o,
        {
          dmg: q.dmg,
          stun: q.stun,
          bl: q.bl,
          push: q.push,
          kd: q.kd,
          low: q.low,
          chip: 1,
          sup: q.big,
          proj: 1,
          lift: q.lift,
          truot: q.truot,
          cham: q.cham,
          lag: q.lag,
          ghi: q.ghi,
          doiNo: q.doiNo
        },
        o.x - q.d * 15,
        Math.min(Math.max(q.y, hb[1] + 25), hb[1] + hb[3] - 25),
        q.n <= 0,
        q.vx ? (q.vx > 0 ? 1 : -1) : q.d
      );
      if (q.n <= 0) {
        q.life = 0;
        if (q.k === 'trap' || q.k === 'gift' || q.k === 'bigbox') s.ev.push(['giftpop', q.o, q.x, q.y]);
      }
    }
    s.pr = s.pr.filter(q => q.life > 0);
  }

  Object.assign(G.Luat, {
    tach, strike, combat
  });
})(typeof window === 'undefined' ? globalThis : window);
