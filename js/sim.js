// Lõi trận đấu: tất định (chỉ + - * /), không đụng DOM, không Math.random => chạy giống hệt trên mọi máy.
(function (G) {
  // ================ BẢNG CHÚ GIẢI TÊN VIẾT TẮT ================
  // IN  phím bấm: L trái, R phải, U nhảy, D ngồi, P đấm, K đá, S chiêu, X siêu (mỗi phím 1 bit)

  // Đòn đánh (BASE ở đây; donNoi, sp, un, su ở js/vo-si/). Thời gian tính bằng khung hình, 60 khung = 1 giây
  //   s / a / r     khởi động / hiệu lực / hồi
  //   box           vùng đánh trúng
  //   dmg, push     sát thương, lực đẩy lùi
  //   stun / bl     thời gian choáng khi trúng / khi đỡ
  //   lv            cấp đòn: chỉ được huỷ sang đòn cấp cao hơn (1 đấm, 2 đá, 3 chiêu, 4 siêu)
  //   pose          tên dáng, khai báo ở P trong ve-2d/dang.js
  //   cr, air       đòn khi ngồi, đòn khi nhảy
  //   low, high     phải ngồi đỡ, phải đứng đỡ
  //   kd, thr       đánh ngã, đòn quật (không đỡ được)
  //   n, gap        số lần trúng, khoảng cách giữa hai lần
  //   nx, end, str  đòn kế tiếp theo nút bấm, đòn kết, đánh dấu đòn nối riêng
  //   lift, jug     hất tung, độ nảy khi đánh người đang bay
  //   lao           chiêu trên không: tới khung at thì bay theo hướng vx, vy
  //   dap, tre      đạn tạo ra lúc chạm đất, số khung hình khựng lại sau khi chạm đất
  //   cd            thời gian hồi (ti và kh dùng chung đồng hồ với chiêu thường)
  //   truot         trúng thì ngã trượt dài; kep: độ lệch x của đạn aim lật theo hướng người đánh (đạn kẹp hai bên)
  //   spawn         đạn được tạo ra; theo = độ cao tính từ người đánh; at = khung hình tạo, k = loại đạn, aim = canh theo vị trí đối thủ

  // Võ sĩ (CH): sp chiêu thường, un chiêu độc nhất, su siêu, ti Tiến + Chiêu, kh Nhảy + Chiêu, s2 Ngồi + Siêu, pow hệ số sát thương, reach hệ số tầm đánh
  //             mv toàn bộ đòn theo tên, cb danh sách combo (cả hai được ghép ở vòng lặp sau COMBO)
  // Người chơi: xem player(). Trận đấu: xem create()
  // ============================================================
  const IN = { L: 1, R: 2, U: 4, D: 8, P: 16, K: 32, S: 64, X: 128 };
  const WORLD = 1700,
    VIEW = 1280,
    GRAV = 0.9,
    MAXHP = 1000;
  // box = [x trước mặt, y thấp nhất, rộng, cao], gốc ở bàn chân, y hướng lên
  // Đòn cơ bản ai cũng có; pow và reach của từng võ sĩ được nhân vào sau
  const BASE = {
    punch: {
      s: 5, a: 3, r: 9, box: [20, 145, 95, 45], dmg: 45, stun: 17, bl: 12, push: 6, lv: 1, pose: 'punch'
    },
    kick: {
      s: 8, a: 4, r: 14, box: [20, 85, 125, 65], dmg: 70, stun: 20, bl: 14, push: 9, lv: 2, pose: 'kick'
    },
    cpunch: {
      s: 5, a: 3, r: 8, box: [20, 75, 95, 45], dmg: 40, stun: 16, bl: 11, push: 6, lv: 1, pose: 'cpunch',
      cr: 1
    },
    ckick: {
      s: 8, a: 4, r: 18, box: [20, 0, 130, 45], dmg: 60, stun: 20, bl: 13, push: 7, lv: 2, pose: 'ckick',
      cr: 1, low: 1, kd: 1
    },
    jpunch: {
      s: 5, a: 9, r: 20, box: [5, 40, 90, 90], dmg: 60, stun: 19, bl: 13, push: 6, lv: 1, pose: 'jpunch',
      air: 1, high: 1
    },
    jkick: {
      s: 6, a: 11, r: 20, box: [5, 5, 105, 85], dmg: 75, stun: 21, bl: 14, push: 7, lv: 2, pose: 'jkick',
      air: 1, high: 1
    },
    throw: {
      s: 7, a: 2, r: 24, box: [0, 60, 95, 120], dmg: 115, stun: 20, bl: 0, push: 10, lv: 2, pose: 'throw',
      thr: 1, kd: 1
    }
  };
  // Dữ liệu từng võ sĩ nằm ở js/vo-si/<tên>.js. Thứ tự trong index.html là số thứ tự võ sĩ
  const CH = G.VoSi.ds.map(v => v.chiSo),
    STR = G.VoSi.lay('donNoi'),
    COMBO = G.VoSi.lay('combo');
  // ret: đạn quay về như boomerang; land: rơi tới sàn thì nằm lại; wait: khung hình chờ trước khi có tác dụng; wrap: hiệu ứng trùm chăn
  const still = q => q.k === 'pool' || q.k === 'trap' || q.k === 'da'; // vật nằm trên sàn: không va đạn, không bị đánh bật, không khoá Chiêu
  // un = chiêu độc nhất (Ngồi + Chiêu). leap: bật nhảy; van: khung tàng hình; tele: dịch chuyển; ctr: phản đòn; lift: hất tung; pull: kéo lại gần; rng: tầm máy dùng chiêu
  const RIPOSTE = {
    s: 5, a: 6, r: 18, pose: 'punch', lv: 3, van: [0, 8], vx: 20, box: [0, 10, 200, 230], dmg: 95, stun: 24,
    bl: 14, push: 14, kd: 1, fx: 'riposte'
  };
  const POOL = {
    k: 'pool', y: 26, vx: 0, vy: 0, g: 0, w: 200, h: 48, life: 120, n: 3, gap: 34, wait: 0, dmg: 24, stun: 15,
    bl: 10, push: 2, age: 0
  };
  // Ghép BASE + STR (đòn nối) + sáu chiêu thành c.mv, và COMBO thành c.cb
  for (const c of CH) {
    c.mv = { special: c.sp, super: c.su, unique: c.un, ti: c.ti, kh: c.kh, s2: c.s2, riposte: RIPOSTE };
    for (const k in BASE) {
      const b = BASE[k];
      c.mv[k] = Object.assign({}, b, {
        dmg: Math.round(b.dmg * c.pow),
        box: [b.box[0], b.box[1], b.thr ? b.box[2] : Math.round(b.box[2] * c.reach), b.box[3]]
      });
    }
    const S = STR[c.id];
    for (const k in S)
      if (S[k].pose) c.mv[k] = Object.assign({}, S[k], { dmg: Math.round(S[k].dmg * c.pow) });
      else c.mv[k].nx = S[k];
    c.mv.cpunch.nx = S.punch;
    c.cb = COMBO[c.id].map(([name, keys, last]) => {
      if (last) c.mv[last].name = name;
      return { name, keys };
    });
  }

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
    inv: 0, crb: 0, b2: 0, bm: 0, ch: 0, jg: 0, gw: 0, gl: 0, tv: 0, tk: 0, nu: 0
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
  const BUF = 12; // số khung hình nhớ phím bấm sớm
  const CAO_KH = 70; // phải lên cao ngần này mới ra được chiêu trên không (đang thấp thì phím được nhớ lại chờ)
  const NHO_NHAY = 10; // như trên, cho phím nhảy (bấm lúc sắp đáp đất hoặc sắp xong đòn)
  const CHUAN = 8, // bấm lùi trong ngần này khung trước lúc đòn chạm là đỡ chuẩn
    CHO_CHUAN = 24, // bấm lùi hụt thì phải chờ ngần này khung mới đỡ chuẩn lại được
    KHUNG = 24, // người đánh bị khựng khi gặp đỡ chuẩn
    GO_QUAT = 18, // khung hình để bấm đấm + đá gỡ quật
    HOI_DO = 4, // đỡ thường được hồi sớm hơn bl ngần này khung
    BAO = 0.05, // phần sát thương chiêu còn bào qua khi đỡ
    KO_CHUAN = 256; // chỉ máy chơi dùng: bấm lùi nhưng không tính đỡ chuẩn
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
  // Tạo các viên đạn trong ds ngay lúc này. im: chỉ báo sự kiện một lần (sóng đất toả hai bên)
  function tha(s, i, ds, im) {
    const p = s.p[i],
      o = s.p[1 - i];
    ds.forEach((q, n) => {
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
        land: q.land || 0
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
      if (p.uc === 0 && !(CH[p.c].un.spawn && s.pr.some(q => q.o === i))) {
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
    if (p.tv) return goQuat(s, i);
    if (p.bt > 0 && --p.bt === 0) p.b = p.b2 = 0;
    const R = inp & IN.R ? 1 : 0,
      L = inp & IN.L ? 1 : 0,
      dx = R - L;
    if (free(p)) {
      p.combo = 0;
      p.jg = 0;
      if (o.x !== p.x) p.dir = o.x > p.x ? 1 : -1;
      if (!pick(s, i, 0)) {
        if (inp & IN.U || p.nu > 0) {
          p.nu = 0;
          set(p, 'jump');
          p.vy = c.jump;
          p.vx = dx * (c.walk + 1.6);
          p.y = 0.01;
          s.ev.push(['jump', i]);
        } else if (inp & IN.D) {
          if (p.st !== 'crouch') set(p, 'crouch');
          p.vx = 0;
        } else {
          if (p.st !== 'idle') set(p, 'idle');
          p.vx = dx * (dx === p.dir ? c.walk : c.walk * 0.8);
        }
      }
    } else if (p.st === 'jump') {
      // nhảy qua đầu thì quay lại phía đối thủ, để đòn trên không không đánh ngược hướng
      if (Math.abs(o.x - p.x) > 12) p.dir = o.x > p.x ? 1 : -1;
      pick(s, i, 0);
    }
    else if (p.st === 'atk') {
      const m = c.mv[p.mv];
      if (
        p.sf <= 3 &&
        !p.ch &&
        !m.air &&
        m.lv <= 2 &&
        !m.thr &&
        p.b & (p.mv === 'punch' || p.mv === 'cpunch' ? IN.K : IN.P)
      )
        start(s, i, 'throw');
      else if (!(p.hit && p.sf > p.hit + 1 && pick(s, i, m.lv))) {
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
      const dmg = Math.max(
        1,
        Math.round(h.dmg * (d.combo < 7 ? 1 - d.combo * 0.09 : Math.max(0.25, 0.4 - (d.combo - 7) * 0.02)))
      );
      d.combo++;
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
          wrap: m.wrap
        },
        o.x - p.dir * 20,
        y,
        w === n - 1,
        p.dir
      ]);
    }
    for (const t of todo) strike(s, t[0], t[1], t[2], t[3], t[4], t[5]);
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
      if (q.y < 20 || q.x < -120 || q.x > WORLD + 120) q.life = 0;
    }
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
      if (q.life <= 0 || q.wait > 0) continue;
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
          truot: q.truot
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
        n = fight ? (i ? i1 : i0) : 0,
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
