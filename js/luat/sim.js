// Luật đánh (6/6): tính một khung hình và xuất G.Sim cho phần còn lại của game
(function (G) {
  const {
    IN, WORLD, VIEW, CH, BUF, NHO_NHAY, CHUAN, CHO_CHUAN, KO_CHUAN, player, create, clone, hash, set, free,
    queue, combat, move, bodies, TRE_LAG
  } = G.Luat;

  // Hết hiệp: ai còn tỉ lệ máu cao hơn thì thắng
  function endRound(s) {
    const [a, b] = s.p;
    let w = a.hp / CH[a.c].hp === b.hp / CH[b.c].hp ? -1 : a.hp / CH[a.c].hp > b.hp / CH[b.c].hp ? 0 : 1;
    if (w >= 0) s.wins[w]++;
    else {
      s.wins[0]++;
      s.wins[1]++;
    }
    s.win = w;
    s.ph = 'ko';
    s.t = 0;
    s.ev.push([a.hp && b.hp ? 'timeup' : 'ko', w]);
  }
  // HÀM CHÍNH: tính một khung hình. i0, i1 = phím của hai người. Thứ tự: nhận phím -> di chuyển -> va chạm -> chuyển giai đoạn
  function step(s, i0, i1) {
    s.f++;
    s.t++;
    s.ev = [];
    const fight = s.ph === 'fight';
    for (let i = 0; i < 2; i++) {
      const p = s.p[i],
        tho = fight ? (i ? i1 : i0) : 0;
      // nhớ phím 12 khung gần nhất; đang bị lag thì dùng phím của TRE_LAG khung trước
      p.hc = (p.hc << 8) | (p.hb >>> 24);
      p.hb = (p.hb << 8) | (p.ha >>> 24);
      p.ha = (p.ha << 8) | (tho & 255);
      const n = p.lag > 0 ? (([p.ha, p.hb, p.hc][TRE_LAG >> 2] >>> (8 * (TRE_LAG % 4))) & 255) | (tho & KO_CHUAN) : tho,
        d = n & ~p.pi & 240,
        e = d & (IN.S | IN.X) ? d | (n & IN.D) : d; // nhớ luôn việc đang ngồi khi bấm Chiêu, Siêu
      if (p.bm > 0) p.bm--;
      if (n & ~p.pi & (p.dir > 0 ? IN.L : IN.R) && !(n & KO_CHUAN)) {
        if (!p.gl) p.gw = CHUAN;
        p.gl = CHO_CHUAN;
      }
      if (n & ~p.pi & IN.U) p.nu = NHO_NHAY;
      if (p.tv) p.tk |= d;
      else if (e) {
        // bấm gần như cùng lúc thì gộp (Quật), bấm nối tiếp thì xếp hàng
        if (p.b && p.bm === 0) queue(p, e);
        else {
          p.b |= e;
          if (p.bm === 0) p.bm = 3;
        }
        p.bt = BUF;
      }
      p.pi = n;
    }
    if (s.stop > 0) {
      s.stop--;
      if (s.stop === 0) s.flash = -1;
    } else if (!(s.ph === 'ko' && s.t < 70 && s.t % 3)) {
      move(s, 0);
      move(s, 1);
      bodies(s);
      if (fight) {
        combat(s);
        if (!s.tr && s.time > 0) s.time--;
      } else s.pr = [];
      if (s.tr)
        for (const p of s.p) {
          p.meter = 100;
          if (free(p) && p.sf > 40 && p.hp < CH[p.c].hp) p.hp = CH[p.c].hp;
        }
    }
    if (s.ph === 'intro' && s.t >= 110) {
      s.ph = 'fight';
      s.t = 0;
      s.ev.push(['fight', 0]);
    } else if (fight) {
      if (s.tr) {
        for (const p of s.p) if (p.hp <= 0) p.hp = 1;
      } else if (s.p[0].hp <= 0 || s.p[1].hp <= 0 || s.time <= 0) endRound(s);
    } else if (s.ph === 'ko') {
      if (s.t === 100)
        for (let i = 0; i < 2; i++)
          if (s.p[i].hp > 0 && s.win === i && s.p[i].y === 0) {
            set(s.p[i], 'win');
            s.p[i].vx = 0;
            s.ev.push(['win', i]);
          }
      if (s.t >= 210) {
        const [x, y] = s.wins;
        if (x >= 2 || y >= 2) {
          s.ph = 'over';
          s.t = 0;
          s.win = x === y ? -1 : x > y ? 0 : 1;
          s.ev.push(['over', s.win]);
        } else {
          const m = [s.p[0].meter, s.p[1].meter];
          s.p = [player(s.p[0].c, 0), player(s.p[1].c, 1)];
          s.p[0].meter = m[0];
          s.p[1].meter = m[1];
          s.pr = [];
          s.time = 3600;
          s.round++;
          s.ph = 'intro';
          s.t = 0;
          s.win = -1;
          s.stop = 0;
          s.flash = -1;
        }
      }
    }
    return s;
  }
  G.Sim = { IN, CH, WORLD, VIEW, create, clone, step, hash };
})(typeof window === 'undefined' ? globalThis : window);
