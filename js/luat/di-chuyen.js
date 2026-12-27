// Luật đánh (5/6): đi lại, nhảy, rơi, đẩy nhau
(function (G) {
  const {
    IN, WORLD, VIEW, GRAV, CH, BUF, set, free, gone, start, tha, pick, kich, tach, strike, hurt, XE_NHANH, HUC
  } = G.Luat;

  // Cập nhật một người chơi: đi lại, ra đòn, choáng, rồi trọng lực
  function move(s, i) {
    const p = s.p[i],
      o = s.p[1 - i],
      c = CH[p.c],
      inp = p.pi;
    p.sf++;
    if (p.cd > 0) p.cd--;
    if (p.uc > 0) p.uc--;
    if (p.inv > 0) p.inv--;
    if (p.gw > 0) p.gw--;
    if (p.gl > 0) p.gl--;
    if (p.nu > 0) p.nu--;
    if (p.bg > 0) p.bg--;
    if (p.xe > 0) p.xe--;
    if (p.xcd > 0) p.xcd--;
    if (p.cham > 0) p.cham--;
    if (p.lag > 0) p.lag--;
    if (p.y === 0) p.nj = 0;
    if (p.tv) return goQuat(s, i);
    if (p.bt > 0 && --p.bt === 0) p.b = p.b2 = 0;
    const R = inp & IN.R ? 1 : 0,
      L = inp & IN.L ? 1 : 0,
      dx = R - L,
      nhanh = (p.cham > 0 ? 0.5 : 1) * (p.xe > 0 ? XE_NHANH : 1);
    if (free(p)) {
      p.combo = 0;
      p.jg = 0;
      if (o.x !== p.x) p.dir = o.x > p.x ? 1 : -1;
      if (!pick(s, i, 0)) {
        if (inp & IN.U || p.nu > 0) {
          p.nu = 0;
          set(p, 'jump');
          p.vy = c.jump;
          p.vx = dx * (c.walk + 1.6) * nhanh;
          p.y = 0.01;
          s.ev.push(['jump', i]);
        } else if (inp & IN.D) {
          if (p.st !== 'crouch') set(p, 'crouch');
          p.vx = 0;
        } else {
          if (p.st !== 'idle') set(p, 'idle');
          p.vx = dx * (dx === p.dir ? c.walk : c.walk * 0.8) * nhanh;
        }
      }
    } else if (p.st === 'jump') {
      // nhảy qua đầu thì quay lại phía đối thủ, để đòn trên không không đánh ngược hướng
      if (Math.abs(o.x - p.x) > 12) p.dir = o.x > p.x ? 1 : -1;
      // nhảy lần hai: bấm nhảy thêm khi đang trên không
      // đạp tường: sát mép sân, bấm nhảy là bật ra phía trong
      if (c.batTuong && (p.x <= 46 || p.x >= WORLD - 46) && p.nu > 0 && p.sf > 4) {
        p.nu = p.cd = 0;
        p.vy = c.jump;
        p.vx = (p.x < WORLD / 2 ? 1 : -1) * (c.walk + 3);
        p.sf = 0;
        s.ev.push(['jump2', i, p.x, p.y]);
      } else if (!pick(s, i, 0) && c.nhayDoi && !p.nj && p.nu > 0 && p.sf > 6) {
        p.nj = 1;
        p.nu = 0;
        p.vy = c.jump * 0.8;
        p.vx = dx * (c.walk + 1.6) * nhanh;
        s.ev.push(['jump2', i, p.x, p.y]);
      }
    }
    else if (p.st === 'atk') {
      const m = c.mv[p.mv],
        // đòn nối nhiều hit phải trúng đủ, đòn có cho thì phải qua nhịp chờ, rồi mới nối được
        cho = m.str && (p.nh < (m.n || 1) || p.sf < (m.cho || 0));
      if (cho && p.hit && p.b) p.bt = BUF; // giữ phím bấm sớm trong lúc chờ
      if (
        p.sf <= 3 &&
        !p.ch &&
        !m.air &&
        m.lv <= 2 &&
        !m.thr &&
        p.b & (p.mv === 'punch' || p.mv === 'cpunch' ? IN.K : IN.P)
      )
        start(s, i, 'throw');
      else if (m.nay && p.hit && p.sf > p.hit) {
        set(p, 'jump');
        p.vx = -p.dir * m.nay.vx;
        p.vy = m.nay.vy;
        p.y = Math.max(p.y, 0.01);
        p.cd = 0;
        s.ev.push(['jump2', i, p.x, p.y]);
      } else if (!(((p.hit && p.sf > p.hit + 1 && !cho) || (m.tung && p.sf >= m.tung)) && pick(s, i, m.lv))) {
        const on = p.sf >= m.s && p.sf < m.s + m.a;
        if (!m.air) p.vx = m.vx && on ? m.vx * p.dir : m.leap && p.y > 0 ? m.leap.vx * p.dir : p.vx * 0.7;
        if (p.ch && p.sf < m.s && p.y === 0)
          p.vx = p.dir * Math.min(13, Math.max(0, (o.x - p.x) * p.dir - 122) / (m.s - p.sf)); // bước theo để đòn nối không hụt
        if (m.hop && p.sf === m.s) {
          p.vy = m.hop;
          p.y = 0.01;
        }
        if (m.leap && p.sf === m.leap.at) {
          p.vy = m.leap.vy;
          p.y = 0.01;
          if (m.pose === 'moonkick') s.ev.push(['moonkick', i, p.x, p.dir]);
        }
        if (m.lao && p.sf === m.lao.at) {
          p.vx = m.lao.vx * p.dir;
          p.vy = m.lao.vy;
        }
        // đu lụa: bám theo đối thủ
        if (m.du && p.sf >= m.du[0] && p.sf < m.du[1])
          p.vx = p.dir * Math.min(34, Math.max(0, (o.x - p.x) * p.dir - m.du[2]) / (m.du[1] - p.sf));
        if (m.kich && p.sf === m.s) kich(s, i, m.kich);
        if (on && m.nap) {
          p.khi = Math.min(100, p.khi + m.nap);
          if (m.giu && p.pi & IN.S && p.khi < 100 && p.sf === m.s + m.a - 1) p.sf--; // còn giữ phím thì nạp tiếp
        }
        if (on && m.hoi && p.hp > 0) p.hp = Math.min(c.hp, p.hp + m.hoi);
        if (m.moc && p.sf === m.s) {
          p.bx = p.x;
          p.bg = m.moc;
          s.ev.push(['moc', i, p.x, p.dir]);
        }
        if (m.ve && p.sf === m.ve) {
          s.ev.push(['vanish', i, p.x, p.dir]);
          p.x = p.bx;
          p.bg = 0;
          if (o.x !== p.x) p.dir = o.x > p.x ? 1 : -1;
          s.ev.push(['appear', i, p.x, p.dir]);
        }
        if (m.xe && p.sf === m.s) {
          p.xe = m.xe;
          s.ev.push(['xe', i, p.x, p.dir]);
        }
        if (m.van && m.tele && p.sf === m.van[0]) s.ev.push(['vanish', i, p.x, p.dir]);
        if (m.tele === p.sf) {
          // hiện ra sau lưng; sát tường thì hiện ngay trước mặt
          const x = o.x + p.dir * 95;
          if (x < 45 || x > WORLD - 45) p.x = o.x - p.dir * 95;
          else {
            p.x = x;
            p.dir = -p.dir;
          }
          s.ev.push(['appear', i, p.x, p.dir]);
        }
        if (m.pose === 'claw2' && p.sf === m.s) s.ev.push(['claw', i, p.x, p.dir, 1]);
        if (m.pose === 'claw' && on && (p.sf - m.s) % m.gap === 0)
          s.ev.push(['claw', i, p.x, p.dir, (p.sf - m.s) / m.gap]);
        if (m.spawn)
          for (const q of m.spawn) if (q.at === p.sf) tha(s, i, [q]);
        if (p.sf >= m.s + m.a + m.r) set(p, p.y > 0 ? 'jump' : 'idle');
      }
    } else if (p.st === 'hit' || p.st === 'block') {
      p.vx *= 0.86;
      if (--p.stun <= 0) set(p, p.y > 0 ? 'jump' : 'idle');
    } else if (p.st === 'down') {
      p.vx *= 0.8;
      if (p.sf > 28 && p.hp > 0) set(p, 'getup');
    } else if (p.st === 'getup') {
      p.vx = 0;
      if (p.sf > 16) {
        set(p, 'idle');
        p.inv = 10;
      }
    }
    // đang đi xe mà lao vào đối thủ thì húc
    if (p.xe > 0 && p.xcd === 0 && (free(p) || p.st === 'jump') && p.vx * (o.x - p.x) > 0 && Math.abs(o.x - p.x) < 115 && p.y < 120 && s.ph === 'fight') {
      if (hurt(o)) {
        p.xcd = 60;
        strike(s, i, HUC, o.x, 110, true, p.vx > 0 ? 1 : -1);
      }
    }
    // vật lý
    p.x += p.vx;
    if (p.y > 0 || p.vy > 0) {
      p.y += p.vy;
      p.vy -= GRAV;
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        if (p.st === 'knock') {
          set(p, 'down');
          s.ev.push(['thud', i]);
        } else if (p.st === 'atk' && c.mv[p.mv].tre) {
          // chiêu trên không chạm đất: khựng lại một lúc, đối thủ đỡ được thì có dịp đánh trả
          const m = c.mv[p.mv];
          p.sf = m.s + m.a + m.r - m.tre;
          p.vx = 0;
          if (m.dap) tha(s, i, m.dap, 1);
          s.ev.push(['thud', i]);
        } else if (p.st === 'jump' || (p.st === 'atk' && c.mv[p.mv].air)) {
          set(p, 'idle');
          p.vx = 0;
          s.ev.push(['land', i]);
        }
      }
    }
  }
  // Hết thời gian bị túm: bấm đủ đấm + đá thì gỡ được, không thì bị quật ngã
  function goQuat(s, i) {
    const d = s.p[i],
      a = s.p[1 - i],
      m = CH[a.c].mv.throw;
    d.tv = 0;
    if (s.ph !== 'fight') set(d, 'idle');
    else if ((d.tk & (IN.P | IN.K)) === (IN.P | IN.K)) tach(s, i);
    else
      strike(s, 1 - i, { dmg: m.dmg, stun: m.stun, bl: 0, push: m.push, kd: 1, thr: 1 }, d.x - a.dir * 20, 120, true, a.dir);
  }
  const DAY = 14, // mỗi khung hình đẩy mỗi người ra nhiều nhất ngần này
    DAY_NHAY = 7; // như trên, khi có người đang trên không
  // Không cho hai người chồng lên nhau, ra khỏi sân hoặc cách quá xa
  function bodies(s) {
    const [a, b] = s.p,
      gh = p => {
        const m = p.st === 'atk' && CH[p.c].mv[p.mv];
        return p.st === 'knock' || p.st === 'down' || (m && m.ghost) || gone(p);
      };
    const cl = p => {
      p.x = Math.min(WORLD - 45, Math.max(45, p.x));
    };
    cl(a);
    cl(b);
    if (!gh(a) && !gh(b) && Math.abs(a.y - b.y) < 150) {
      const d = b.x - a.x,
        g = 88 - Math.abs(d);
      if (g > 0) {
        // tách ra từ từ: nhảy đè lên người hay lướt vào sát thì trượt ra, không giật đi một quãng trong một khung hình
        const h = d > 0 || (d === 0 && a.dir > 0) ? 1 : -1,
          k = Math.min(g / 2, a.y > 0 || b.y > 0 ? DAY_NHAY : DAY);
        a.x -= h * k;
        b.x += h * k;
        cl(a);
        cl(b);
        // một người sát tường thì người kia nhường phần còn lại
        const e = Math.min(88 - Math.abs(b.x - a.x), k);
        if (e > 0 && 2 * k > Math.abs(b.x - a.x - d)) {
          if (a.x <= 45 || a.x >= WORLD - 45) b.x += h * e;
          else if (b.x <= 45 || b.x >= WORLD - 45) a.x -= h * e;
        }
      }
    }
    const far = Math.abs(a.x - b.x) - (VIEW - 130);
    if (far > 0) {
      const k = a.x < b.x ? 1 : -1;
      a.x += (k * far) / 2;
      b.x -= (k * far) / 2;
    }
  }

  Object.assign(G.Luat, {
    move, bodies
  });
})(typeof window === 'undefined' ? globalThis : window);
