// Luật đánh (2/6): trạng thái người chơi và trận, chép và so trạng thái, vùng va chạm
(function (G) {
  const {
    CH
  } = G.Luat;

  // Trạng thái một người chơi. c = số thứ tự võ sĩ trong CH, i = 0 bên trái, 1 bên phải
  //   st / sf      đang làm gì (idle, crouch, jump, atk, hit, block, knock, down, getup, win) / đã bao nhiêu khung hình
  //   mv, ch       đòn đang ra, có phải nối từ đòn trước không
  //   nh, hit      số lần đòn này đã trúng, khung hình trúng đầu tiên
  //   stun, combo  thời gian choáng còn lại, số đòn liên tiếp đang phải chịu
  //   cd / uc      hồi chiêu thường / chiêu độc nhất
  //   inv, crb     khung hình bất tử còn lại, đang ngồi đỡ
  //   jg           đã bị hất tung trong combo này (mỗi combo chỉ một lần)
  //   gw, gl       khung còn lại để đỡ chuẩn, khung chờ trước lần đỡ chuẩn kế (chống bấm lùi liên tục)
  //   tv, tk       đang bị túm, các phím đã bấm để gỡ quật
  //   pi           phím đang giữ
  //   nu           khung còn nhớ phím nhảy bấm sớm
  //   b, bt        phím vừa bấm chờ xử lý, thời gian còn nhớ
  //   b2, bm       hàng đợi phím bấm sớm, khoảng thời gian gộp hai phím bấm cùng lúc
  const player = (c, i) => ({
    c,
    x: i ? 1100 : 600,
    y: 0, vx: 0, vy: 0,
    dir: i ? -1 : 1,
    hp: CH[c].hp,
    meter: 0, st: 'idle', sf: 0, mv: '', nh: 0, hit: 0, stun: 0, pi: 0, b: 0, bt: 0, combo: 0, cd: 0, uc: 0,
    inv: 0, crb: 0, b2: 0, bm: 0, ch: 0, jg: 0, gw: 0, gl: 0, tv: 0, tk: 0, nu: 0,
    // cơ chế riêng: đã nhảy lần hai; vị trí và thời gian của bóng; thời gian đi xe, hồi húc; bị chậm, bị lag
    nj: 0, bx: 0, bg: 0, xe: 0, xcd: 0, cham: 0, lag: 0,
    khi: 0, so: 0, // khí đã nạp; tiền đang nợ Cô Bảy
    ha: 0, hb: 0, hc: 0 // 12 khung phím gần nhất, mỗi khung 8 bit
  });
  // Trạng thái cả trận
  //   f, t         tổng số khung hình, số khung hình trong giai đoạn hiện tại
  //   ph           giai đoạn: intro -> fight -> ko -> (intro hiệp sau | over)
  //   time         thời gian còn lại của hiệp, tính bằng khung hình
  //   p, pr        hai người chơi, các viên đạn đang bay
  //   stop, flash  khung hình đứng hình khi trúng đòn, ai đang tung siêu
  //   win, wins    người thắng (-1 là hoà), số hiệp thắng
  //   tr, ev       chế độ luyện tập, sự kiện của khung hình này (cho hình và tiếng)
  function create(c0, c1, opt) {
    return {
      f: 0, ph: 'intro', t: 0,
      time: 60 * 60,
      round: 1, wins: [0, 0],
      p: [player(c0, 0), player(c1, 1)],
      pr: [], stop: 0, flash: -1, win: -1,
      tr: opt && opt.training ? 1 : 0,
      ev: []
    };
  }
  // Chép trạng thái, để online quay lui được
  const clone = s => {
    const r = Object.assign({}, s);
    r.wins = s.wins.slice();
    r.p = [Object.assign({}, s.p[0]), Object.assign({}, s.p[1])];
    r.pr = s.pr.map(q => Object.assign({}, q));
    r.ev = [];
    return r;
  };
  // Mã kiểm trạng thái, để hai máy so xem có lệch nhau không
  function hash(s) {
    let h = 7;
    const a = v => {
      h = (Math.imul(h, 31) + Math.round(v * 64)) | 0;
    };
    a(s.f);
    a(s.time);
    a(s.round);
    a(s.wins[0]);
    a(s.wins[1]);
    a(s.stop);
    a(s.pr.length);
    for (const p of s.p) {
      a(p.x);
      a(p.y);
      a(p.vx);
      a(p.vy);
      a(p.hp);
      a(p.meter);
      a(p.sf);
      a(p.stun);
      a(p.b);
      a(p.b2);
      a(p.bt);
      a(p.uc);
      a(p.dir);
      a(p.gw);
      a(p.gl);
      a(p.nu);
      a(p.tv);
      a(p.tk);
      a(p.st.length);
      a(p.nj);
      a(p.bx);
      a(p.bg);
      a(p.xe);
      a(p.cham);
      a(p.lag);
      a(p.khi);
      a(p.so);
      a(p.ha % 65536);
    }
    for (const q of s.pr) {
      a(q.x);
      a(q.y);
      a(q.o);
      a(q.life);
      a(q.n);
    }
    return h;
  }
  // Đổi trạng thái / đang rảnh / đang tàng hình
  const set = (p, st) => {
    p.st = st;
    p.sf = 0;
  };
  const free = p => p.st === 'idle' || p.st === 'crouch';
  const gone = p => {
    const m = p.st === 'atk' && CH[p.c].mv[p.mv];
    return !!(m && m.van && p.sf >= m.van[0] && p.sf < m.van[1]);
  };
  // Vùng có thể bị đánh trúng [x, y, rộng, cao]; null là đang bất khả xâm phạm
  function hurt(p) {
    if (p.inv > 0 || p.st === 'knock' || p.st === 'down' || p.st === 'getup' || gone(p)) return null;
    if (p.st === 'atk') {
      const m = CH[p.c].mv[p.mv];
      if (m.ghost && p.sf >= m.s && p.sf < m.s + m.a) return null;
      if (m.lv === 4 && p.sf <= m.s) return null;
    }
    const cr = p.st === 'crouch' || (p.st === 'atk' && CH[p.c].mv[p.mv].cr) || (p.st === 'block' && p.crb);
    return p.y > 0 ? [p.x - 34, p.y + 20, 68, 190] : [p.x - 36, 0, 72, cr ? 165 : 250];
  }
  // Hai hình chữ nhật có chạm nhau không
  const hits = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  function atkBox(p, m) {
    const b = m.box;
    return [p.dir > 0 ? p.x + b[0] : p.x - b[0] - b[2], p.y + b[1], b[2], b[3]];
  }
  const qBox = q => [q.x - q.w / 2, q.y - q.h / 2, q.w, q.h];
  const gain = (p, n) => {
    p.meter = Math.min(100, p.meter + n);
  };

  Object.assign(G.Luat, {
    player, create, clone, hash, set, free, gone, hurt, hits, atkBox, qBox, gain
  });
})(typeof window === 'undefined' ? globalThis : window);
