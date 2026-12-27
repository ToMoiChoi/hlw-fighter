// Máy: chỉ dùng cho chế độ đấu máy và đi ải (không online) nên được phép Math.random.
(function (G) {
  const { IN, CH } = G.Sim;
  // par: xác suất đỡ chuẩn, go: xác suất gỡ quật. Bit 256 báo cho sim.js là lần bấm lùi này không tính đỡ chuẩn
  const LV = [
    { think: 26, block: 0.2, atk: 0.4, combo: 0.15, sup: 0.3, par: 0.02, go: 0.05 },
    { think: 14, block: 0.55, atk: 0.62, combo: 0.5, sup: 0.7, par: 0.06, go: 0.25 },
    { think: 7, block: 0.85, atk: 0.8, combo: 0.9, sup: 1, par: 0.14, go: 0.5 }
  ];
  G.makeAI = function (me, level) {
    // level lẻ (chế độ Đi ải) thì pha giữa hai mức gần nhất
    const lo = LV[Math.floor(level)],
      hi = LV[Math.ceil(level)],
      L = {};
    for (const k in lo) L[k] = lo[k] + (hi[k] - lo[k]) * (level % 1);
    let hold = 0,
      until = 0,
      guard = 0,
      last = -1,
      tap = 0,
      par = 0,
      tum = 0;
    return function (s) {
      if (s.ph !== 'fight') return 0;
      const p = s.p[me],
        o = s.p[1 - me],
        r = Math.random,
        d = Math.abs(o.x - p.x);
      const fw = o.x > p.x ? IN.R : IN.L,
        bk = fw ^ 3,
        c = CH[p.c];
      if (p.tv) {
        if (!tum) tum = r() < L.go ? 2 : 1;
        else if (tum === 2) return IN.P | IN.K; // chờ một khung để chắc chắn là phím mới bấm
        return 0;
      }
      tum = 0;
      // đối thủ đang khựng trước mặt (vừa bị đỡ chuẩn): đánh trả
      if (o.st === 'hit' && o.y === 0 && o.stun > 9 && d < 175 && (p.st === 'idle' || p.st === 'crouch') && r() < L.atk)
        return IN.K;
      const threat = (o.st === 'atk' && d < 330) || s.pr.some(q => q.o !== me && !q.vo && Math.abs(q.x - p.x) < 220);
      if (threat) {
        const key = o.st === 'atk' ? s.f - o.sf : 1;
        if (Math.abs(key - last) > 1) {
          last = key;
          guard = r() < L.block ? 1 : 0;
          par = r() < L.par ? 0 : 256;
          if (guard && c.un.reflect && p.uc === 0 && o.st !== 'atk' && r() < 0.35) guard = 2;
          if (guard && c.un.ctr && p.uc === 0 && o.st === 'atk' && d < 240 && r() < 0.18) guard = 2;
        }
        if (guard === 2) {
          guard = 1;
          if (p.st === 'idle' || p.st === 'crouch') return IN.D | IN.S;
        }
        if (guard && p.st !== 'atk' && p.st !== 'jump') {
          const m = o.st === 'atk' && CH[o.c].mv[o.mv];
          return par | bk | (m && m.high ? 0 : IN.D);
        }
      } else last = -1;
      const dm = p.st === 'atk' && c.mv[p.mv];
      if (dm && dm.tung && p.sf >= dm.tung && r() < L.combo * 0.25) return (tap = !tap) ? (r() < 0.5 ? IN.P : IN.K) : 0;
      if (p.st === 'atk' && p.hit && r() < L.combo * 0.3) {
        const nx = c.mv[p.mv].nx || {},
          light = p.mv === 'punch' || p.mv === 'cpunch',
          way = [];
        if (nx.P) way.push(IN.P, IN.P);
        if (nx.K) way.push(IN.K, IN.K);
        if (light) way.push(IN.K);
        if (!way.length || r() < 0.15) way.push(IN.S);
        const x = p.meter >= 100 && r() < L.sup * 0.5 ? IN.X : way[Math.floor(r() * way.length)];
        return (tap = !tap) ? x : 0;
      }
      // đang nạp khí mà đối thủ còn xa thì giữ tiếp
      const mv = p.st === 'atk' && c.mv[p.mv];
      if (mv && mv.giu && p.khi < 100 && d > 260) return IN.D | IN.S;
      // có hộp quà / vũng dầu ngay chỗ đối thủ, hoặc sổ nợ đã dày: ra đòn kích, đòn đòi nợ
      if ((p.st === 'idle' || p.st === 'crouch') && r() < L.atk * 0.3) {
        const PHIM = [['sp', IN.S], ['un', IN.D | IN.S], ['ti', fw | IN.S], ['su', IN.X], ['s2', IN.D | IN.X]];
        for (const [k, phim] of PHIM) {
          const m = c[k];
          if ((m.lv === 4 && p.meter < 100) || (k === 'un' && p.uc > 0) || ((k === 'sp' || k === 'ti') && p.cd > 0)) continue;
          if (
            (m.kich && s.pr.some(q => q.o === me && q.k === m.kich && Math.abs(q.x - o.x) < 150)) ||
            (m.doiNo && o.so >= 90 && d >= (m.rng ? m.rng[0] : 0) && d <= (m.rng ? m.rng[1] : 400))
          )
            return (tap = !tap) ? phim : 0;
        }
      }
      if (s.f < until) {
        const h = hold;
        hold &= 15;
        return h;
      }
      until = s.f + L.think + Math.floor(r() * L.think);
      const go = r() < L.atk,
        spr = c.sp.rng
          ? c.sp.rng
          : c.sp.spawn
            ? 900
            : c.sp.vx
              ? c.sp.vx * c.sp.a + c.sp.box[2] - 20
              : c.sp.box[2];
      const sur = c.su.spawn ? 600 : (c.su.vx || 0) * c.su.a + c.su.box[2] - 30;
      const tam = v => d >= v.rng[0] && d <= v.rng[1],
        dat = p.y === 0;
      if (go && p.meter >= 100 && c.s2.rng && tam(c.s2) && r() < L.sup * 0.45) hold = IN.D | IN.X;
      else if (go && p.meter >= 100 && d < sur && r() < L.sup) hold = IN.X;
      else if (p.bg > 0 && dat && Math.abs(p.bx - o.x) < d && r() < 0.3) hold = IN.D | IN.S;
      else if (c.batTuong && !dat && (p.x < 90 || p.x > 1610) && r() < 0.5) hold = IN.U;
      else if (c.nhayDoi && !dat && !p.nj && r() < 0.3) hold = IN.U | fw;
      else if (go && !dat && p.cd === 0 && tam(c.kh) && r() < 0.45) hold = IN.S;
      else if (go && dat && p.cd === 0 && tam(c.ti) && r() < 0.22) hold = fw | IN.S;
      else if (go && p.uc === 0 && !c.un.ctr && d >= c.un.rng[0] && d <= c.un.rng[1] && r() < 0.3)
        hold = IN.D | IN.S;
      else if (go && d < 85 && r() < 0.25) hold = IN.P | IN.K;
      else if (go && d < 125) hold = r() < 0.4 ? IN.P : r() < 0.6 ? IN.K : IN.D | (r() < 0.5 ? IN.K : IN.P);
      else if (go && d < 165) hold = r() < 0.6 ? IN.K : IN.D | IN.K;
      else if (go && d < spr && r() < 0.4) hold = IN.S;
      else if (d < Math.max(330, c.kh.rng[1]) && r() < 0.18) {
        hold = IN.U | fw;
        until = s.f + 14;
      } else if (p.y > 0 && d < 200) hold = IN.K;
      else hold = r() < 0.78 ? fw : bk;
      const h = hold;
      hold &= 15;
      return h;
    };
  };
})(typeof window === 'undefined' ? globalThis : window);
