// Luật đánh (3/6): hàng đợi phím, chọn đòn, ra đòn, tạo đạn
(function (G) {
  const {
    IN, CH, still, BUF, CAO_KH
  } = G.Luat;

  // hàng đợi phím: mỗi nút 5 bit trong b2, nhớ tối đa 5 nút để bấm nhanh chuỗi dài không bị rơi
  const queue = (p, e) => {
    let n = 0;
    while (p.b2 >> n) n += 5;
    if (n < 25) p.b2 |= ((e >> 4) | (e & IN.D ? 16 : 0)) << n;
  };
  const next = p => {
    const q = p.b2 & 31;
    p.b2 >>= 5;
    return ((q & 15) << 4) | (q & 16 ? IN.D : 0);
  };
  // Bắt đầu ra đòn mv
  function start(s, i, mv, ch) {
    // ch = nối từ đòn trước
    const p = s.p[i],
      m = CH[p.c].mv[mv];
    p.st = 'atk';
    p.sf = 0;
    p.mv = mv;
    p.nh = 0;
    p.hit = 0;
    p.b = next(p);
    p.bt = p.b ? BUF : 0;
    p.ch = ch ? 1 : 0;
    if (m.an) s.pr = s.pr.filter(q => q.o !== i || q.k !== m.an);
    if (m.name && m.str) s.ev.push(['chain', i, mv]);
    if (!m.air) p.vx = 0;
    if (m.lao) {
      // khựng lại một nhịp trên không trước khi lao xuống
      p.vx *= 0.3;
      p.vy = 3;
    }
    if (m.lv === 4) {
      p.meter = 0;
      s.stop = 42;
      s.flash = i;
      s.ev.push(['super', i]);
    } else if (mv === 'ti' || mv === 'kh') s.ev.push(['special', i, mv]);
    else s.ev.push([mv === 'special' || mv === 'unique' ? mv : 'whoosh', i]);
  }
  // Một viên đạn đứng tại x theo thông số v, hướng d (dùng cho viên con của trụ điện, hộp quà, vũng dầu)
  const vien = (o, x, d, v) => ({
    o, x: x + d * (v.x || 0), y: v.y, vx: (v.vx || 0) * d, vy: 0, w: v.w, h: v.h, k: v.k, dmg: v.dmg, stun: v.stun,
    bl: v.bl, push: v.push, kd: v.kd || 0, n: v.n || 1, gap: v.gap || 1, wait: 0, life: v.life || 60, big: v.big || 0,
    d, age: 0, low: v.low || 0, g: 0, bn: 0, ret: 0, lift: v.lift || 0, truot: 0, cham: v.cham || 0,
    lag: v.lag || 0, land: 0, vo: 0, nhip: 0, con: 0, tuong: 0, ghi: v.ghi || 0, doiNo: v.doiNo || 0, tron: 0
  });
  // Kích mọi đạn loại k của người chơi i thành viên con
  function kich(s, i, k) {
    const o = s.p[1 - i],
      ds = s.pr.filter(q => q.o === i && q.k === k && q.con);
    if (!ds.length) return;
    s.pr = s.pr.filter(q => !ds.includes(q));
    for (const q of ds) {
      const d = o.x > q.x ? 1 : -1;
      s.pr.push(vien(i, q.x, d, q.con));
      s.ev.push(['boom', i, q.x, d]);
    }
  }
  // Tạo các viên đạn trong ds ngay lúc này. im: chỉ báo sự kiện một lần (sóng đất toả hai bên)
  function tha(s, i, ds, im) {
    const p = s.p[i],
      o = s.p[1 - i];
    ds.forEach((q, n) => {
      if (q.toiDa) {
        const cu = s.pr.filter(v => v.o === i && v.k === q.k);
        if (cu.length >= q.toiDa) s.pr.splice(s.pr.indexOf(cu[0]), 1);
      }
      s.pr.push({
        o: i,
        x: q.aim ? o.x + (q.kep ? p.dir : 1) * q.x : p.x + p.dir * q.x,
        y: (q.theo ? p.y : 0) + q.y,
        vx: q.vx * p.dir,
        vy: q.vy || 0,
        w: q.w,
        h: q.h,
        k: q.k,
        dmg: q.dmg,
        stun: q.stun,
        bl: q.bl,
        push: q.push,
        kd: q.kd || 0,
        n: q.n || 1,
        gap: q.gap || 1,
        wait: q.wait || 0,
        life: q.life || 170,
        big: q.big || 0,
        d: p.dir,
        age: 0,
        low: q.low || 0,
        g: q.g || 0,
        bn: q.bn || 0,
        ret: q.ret || 0,
        lift: q.lift || 0,
        truot: q.truot || 0,
        cham: q.cham || 0,
        lag: q.lag || 0,
        land: q.land || 0,
        vo: q.vo || 0,
        nhip: q.nhip || 0,
        con: q.con || 0,
        tuong: q.tuong || 0,
        ghi: q.ghi || 0,
        doiNo: q.doiNo || 0,
        tron: q.tron || 0
      });
      if (!im || !n) s.ev.push([q.k === 'boom' || q.k === 'quake' ? q.k : 'shoot', i, p.x, p.dir]);
    });
  }
  // Chọn đòn theo phím đang chờ, xét theo thứ tự: siêu, độc nhất, chiêu, đòn nối, quật, đá, đấm
  function pick(s, i, lv) {
    // lv = cấp chiêu hiện tại; chỉ được huỷ sang cấp cao hơn
    const p = s.p[i],
      b = p.b,
      air = p.y > 0,
      cr = p.pi & IN.D,
      m = p.st === 'atk' ? CH[p.c].mv[p.mv] : 0;
    if (!b || (m && m.end)) return false;
    if (!air && b & IN.X && p.meter >= 100 && lv < 4) {
      start(s, i, cr || b & IN.D ? 's2' : 'super');
      return true;
    }
    // Tiến + Chiêu: chỉ khi không đang ra đòn, để combo kết bằng Chiêu không bị đổi khi lỡ giữ phím tiến
    // Nhảy + Chiêu: đang bay lên, hoặc đòn nhảy vừa trúng
    const k = air ? 'kh' : lv === 0 && !cr && !(b & IN.D) && p.pi & (p.dir > 0 ? IN.R : IN.L) ? 'ti' : '';
    if (k && b & IN.S && lv < 3 && p.cd === 0 && (!air || p.y > CAO_KH)) {
      const v = CH[p.c][k];
      if (!(v.spawn && s.pr.some(q => q.o === i && !still(q)))) {
        start(s, i, k);
        p.cd = v.cd;
        return true;
      }
    }
    if (!air && (cr || b & IN.D) && b & IN.S && lv < 3) {
      // còn bóng thì bấm lại chiêu độc nhất là đổi chỗ, không chờ hồi
      if (p.bg > 0) {
        start(s, i, 'doi');
        return true;
      }
      const un = CH[p.c].un;
      if (p.uc === 0 && !(un.spawn && !un.spawn[0].toiDa && s.pr.some(q => q.o === i))) {
        start(s, i, 'unique');
        p.uc = CH[p.c].un.cd;
        return true;
      }
    } else if (
      !air &&
      b & IN.S &&
      lv < 3 &&
      p.cd === 0 &&
      k !== 'ti' &&
      !(CH[p.c].sp.spawn && s.pr.some(q => q.o === i && !still(q)))
    ) {
      start(s, i, 'special');
      p.cd = 50;
      return true;
    }
    if (m && m.nx && !air) {
      const n = b & IN.K ? !cr && m.nx.K : b & IN.P && m.nx.P;
      if (n) {
        start(s, i, n, 1);
        return true;
      }
    }
    if (!air && lv === 0 && b & IN.P && b & IN.K) {
      start(s, i, 'throw');
      return true;
    }
    if (b & IN.K && lv < 2) {
      start(s, i, air ? 'jkick' : cr ? 'ckick' : 'kick', lv);
      return true;
    }
    if (b & IN.P && lv < 1) {
      start(s, i, air ? 'jpunch' : cr ? 'cpunch' : 'punch', lv);
      return true;
    }
    return false;
  }

  Object.assign(G.Luat, {
    queue, start, tha, pick, vien, kich
  });
})(typeof window === 'undefined' ? globalThis : window);
