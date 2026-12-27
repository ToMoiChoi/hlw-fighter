// Hồ sơ võ sĩ: lời mô tả và cự ly diễn thử từng chiêu. Chỉ số lấy thẳng từ sim.js nên luôn khớp luật.
(function (G) {
  const CH = G.Sim.CH;
  const TEXT = G.VoSi.lay('moTa'); // khai báo ở js/vo-si/
  const STAT = [
    ['Máu', c => c.hp],
    ['Sức đánh', c => c.pow],
    ['Tốc độ', c => c.walk],
    ['Sức nhảy', c => c.jump],
    ['Tầm tay', c => c.reach]
  ];
  const stats = i =>
    STAT.map(([n, f]) => {
      const a = CH.map(f),
        lo = Math.min(...a),
        hi = Math.max(...a);
      return [n, Math.round(25 + (75 * (f(CH[i]) - lo)) / (hi - lo))];
    });
  // {P}, {K}… là tên phím người chơi đang dùng, thay vào lúc hiện (phim.js gán lại Info.tenPhim)
  const MOVES = {
    sp: { tag: 'Chiêu', key: 'CHIÊU ({S})' }, un: { tag: 'Độc nhất', key: 'Ngồi + CHIÊU ({D} + {S})' },
    su: { tag: 'Siêu chiêu', key: 'SIÊU ({X}) khi đầy NỘ' },
    ti: { tag: 'Lao tới', key: 'Tiến + CHIÊU ({R} + {S})' }, kh: { tag: 'Trên không', key: 'Nhảy rồi CHIÊU ({U}, {S})' },
    s2: { tag: 'Siêu chiêu 2', key: 'Ngồi + SIÊU ({D} + {X}) khi đầy NỘ' },
    punch: { name: 'Đấm', key: 'ĐẤM ({P})', text: 'Đòn nhanh nhất, dùng để mở đầu combo.', gap: 105 },
    kick: {
      name: 'Đá', key: 'ĐÁ ({K})', text: 'Xa và đau hơn đấm nhưng ra chậm hơn. Nối được ngay sau Đấm.', gap: 125
    },
    cpunch: {
      name: 'Đấm ngồi', key: 'Ngồi + ĐẤM ({D} + {P})', text: 'Đấm nhanh khi đang ngồi, an toàn trước đòn cao.',
      gap: 105
    },
    ckick: {
      name: 'Quét chân', key: 'Ngồi + ĐÁ ({D} + {K})', text: 'Quét ngã đối thủ. Phải ngồi mới đỡ được.', gap: 125
    },
    jpunch: {
      name: 'Đấm nhảy', key: 'Nhảy rồi ĐẤM ({U}, {P})', text: 'Đánh từ trên xuống. Phải đứng mới đỡ được.',
      gap: 105
    },
    jkick: {
      name: 'Đá nhảy', key: 'Nhảy rồi ĐÁ ({U}, {K})',
      text: 'Đòn trên không mạnh nhất, hợp để nhảy vào áp sát. Phải đứng mới đỡ được.', gap: 105
    },
    throw: {
      name: 'Quật', key: 'ĐẤM + ĐÁ ({P} + {K}) khi áp sát',
      text: 'Quật ngã người đang thủ. Không đỡ được, nhưng phải đứng sát và đối thủ bấm ĐẤM + ĐÁ kịp thì gỡ được.', gap: 90
    },
    win: { name: 'Dáng thắng', key: 'Thắng một hiệp', text: 'Dáng ăn mừng khi hạ gục đối thủ.', gap: 200 }
  };
  const KEYS = { P: 'ĐẤM', K: 'ĐÁ', S: 'CHIÊU', D: 'Ngồi + CHIÊU', X: 'SIÊU' };
  const combos = i =>
    CH[i].cb.map(c => ({
      name: c.name,
      key: c.keys
        .match(/(.)\1*/g)
        .map(k => KEYS[k[0]] + (k[1] ? ' ×' + k.length : ''))
        .join(' → ')
    }));
  const comboText = i => k => {
    if (CH[i].cb[k].text) return CH[i].cb[k].text; // lời riêng khai trong combo của võ sĩ
    const keys = CH[i].cb[k].keys,
      end = keys[keys.length - 1];
    if (k > 2)
      return (
        `Combo dài ${keys.length} nút: hất đối thủ lên rồi đánh tiếp trên không. ` +
        (end === 'X'
          ? 'Cần đầy thanh NỘ để kết bằng SIÊU.'
          : end === 'S'
            ? 'Kết bằng CHIÊU.'
            : 'Đòn cuối đánh ngã.')
      );
    return end === 'X'
      ? 'Cần đầy thanh NỘ. Bấm SIÊU ngay khi đòn trước vừa trúng.'
      : (end === 'S' && CH[i].cb[k].name !== 'Bão Chân Thỏ') || end === 'D'
        ? 'Đòn áp chót hất đối thủ lên không, bấm chiêu ngay để đánh tiếp.'
        : end === 'S'
          ? 'Ba đòn chân rồi nối thẳng vào chiêu, không cho đối thủ thở.'
          : 'Đòn cuối đánh ngã. Bị đỡ thì dễ bị đánh trả, nên thấy trúng hãy đánh hết chuỗi.';
  };
  // Chơi bằng nút cảm ứng (không có tenPhim) thì bỏ phần tên phím trong ngoặc
  const tenKey = t =>
    G.Info.tenPhim ? t.replace(/\{(\w)\}/g, (_, a) => G.Info.tenPhim(a)) : t.replace(/ \([^)]*\{[^)]*\)/, '');
  // rieng = bộ chiêu riêng của trang phục đang mặc, nếu có
  const move = (i, k, rieng) =>
    /^c\d$/.test(k)
      ? Object.assign({ tag: 'Combo', text: comboText(i)(+k[1]), gap: 105 }, combos(i)[+k[1]])
      : Object.assign(
          {},
          MOVES[k],
          { key: tenKey(MOVES[k].key) },
          CH[i][k] && MOVES[k].tag
            ? {
                name: (rieng && rieng.ten && rieng.ten[k]) || CH[i][k].name,
                text: ((rieng && rieng.moTa) || TEXT[CH[i].id])[k],
                gap: TEXT[CH[i].id].gap[k]
              }
            : null
        );
  function arena(i, gap) {
    const s = G.Sim.create(i, (i + 3) % CH.length, { training: 1 });
    while (s.ph !== 'fight') G.Sim.step(s, 0, 0);
    if (!gap) {
      s.p[0].x = 850;
      s.p[1].x = 1400;
      return s;
    }
    s.p[0].x = 850 - gap / 2;
    s.p[1].x = 850 + gap / 2;
    return s;
  }
  // đứng yên một mình; keys() cho phím từng khung hình
  const idle = i => ({ s: arena(i, 0), solo: true, keys: () => [0, 0] });
  // bấm lần lượt từng nút của combo, nút sau bấm khi đòn trước vừa trúng
  function presser(i, n) {
    const { IN } = G.Sim,
      K = { P: IN.P, K: IN.K, S: IN.S, D: IN.D | IN.S, X: IN.X },
      seq = CH[i].cb[n].keys;
    let at = 0,
      from = '';
    return p => {
      if (at >= seq.length || (at && (p.st !== 'atk' || !p.hit || p.mv === from))) return 0;
      from = at ? p.mv : '';
      return K[seq[at++]];
    };
  }
  function previewCombo(i, n) {
    const s = arena(i, 105),
      press = presser(i, n);
    let f = 0,
      rest = 0;
    return {
      s, solo: false,
      keys() {
        f++;
        const calm = p => p.st === 'idle' || p.st === 'crouch';
        rest = f > 30 && calm(s.p[0]) && calm(s.p[1]) && !s.pr.length ? rest + 1 : 0;
        return rest > 25 || f > 600 ? null : [f < 14 ? 0 : press(s.p[0]), 0];
      }
    };
  }
  // diễn thử một đòn trên luật thật; keys() trả về null khi diễn xong
  function preview(i, k) {
    if (/^c\d$/.test(k)) return previewCombo(i, +k[1]);
    const { IN } = G.Sim,
      s = arena(i, move(i, k).gap),
      T0 = 14,
      jump = k[0] === 'j' || k === 'kh',
      down = k === 'un' || k === 's2' || k === 'cpunch' || k === 'ckick';
    const mm = CH[i][k],
      KEY = { sp: IN.S, ti: IN.S | IN.R, su: IN.X, s2: IN.X | IN.D },
      // chiêu đặt hộp / đổ dầu: diễn luôn cú kích sau đó
      kichK = k === 'un' && ['sp', 'ti', 'su', 's2'].find(x => CH[i][x].kich);
    if (mm && mm.doiNo) s.p[1].so = 150; // cho sẵn sổ nợ để thấy cú đòi
    let f = 0,
      rest = 0;
    const key = {
        sp: IN.S,
        un: IN.S | IN.D,
        su: IN.X,
        ti: IN.S | IN.R,
        kh: IN.S,
        s2: IN.X | IN.D,
        punch: IN.P,
        kick: IN.K,
        cpunch: IN.D | IN.P,
        ckick: IN.D | IN.K,
        jpunch: IN.P,
        jkick: IN.K,
        throw: IN.P | IN.K,
        win: 0
      }[k],
      at = jump ? T0 + 21 : T0;
    if (k === 'win') {
      s.p[0].st = 'win';
      s.p[0].sf = 0;
    }
    return {
      s,
      solo: k === 'win',
      keys() {
        f++;
        if (k === 'win') return f > 200 ? null : [0, 0];
        const calm = p => p.st === 'idle' || p.st === 'crouch';
        rest = f > at + 6 && calm(s.p[0]) && calm(s.p[1]) && !s.pr.length ? rest + 1 : 0;
        // chiêu dội đạn: cho đối thủ bắn một viên để thấy dội lại
        if (k === 'un' && CH[i].un.reflect && s.p[1].x - s.p[0].x > 200 && f === at - 4)
          G.Luat.tha(s, 1, [{ k: 'chat', x: 80, y: 130, vx: 9, w: 70, h: 60, dmg: 50, stun: 20, bl: 12, push: 6 }]);
        const tung = k === 'sp' && CH[i].sp.tung; // chiêu tung: diễn luôn cú vụt theo sau
        if (tung && f >= at + tung + 3 && f < at + tung + 6) return [IN.P, 0];
        // chiêu kích: đặt sẵn hộp / dầu dưới chân đối thủ
        if (mm && mm.kich && f === 2 && CH[i].un.spawn)
          G.Luat.tha(s, 0, CH[i].un.spawn.map(q => Object.assign({}, q, { x: s.p[1].x - s.p[0].x, aim: 0, vx: 0 })));
        if (kichK) {
          if (f > at + 45 && f < at + 49) return [KEY[kichK], 0];
          if (f <= at + 50) rest = 0;
        }
        if (k === 'un' && CH[i].un.giu && f >= at + 3 && f < at + 60) return [key, 0];
        const doi = k === 'un' && CH[i].doi; // chiêu cắm bóng: diễn luôn lần bấm thứ hai
        if (rest > 25 && (!doi || f > at + 110)) return null;
        if (f > 330) return null;
        if (doi && f > at + 40 && f < at + 90)
          return [f < at + 64 ? IN.R : f < at + 72 ? IN.D : f < at + 75 ? IN.D | IN.S : 0, 0];
        return [
          f >= at && f < at + 3
            ? key
            : jump && f >= T0 && f < T0 + 2
              ? IN.U
              : down && f > T0 - 6 && f < T0
                ? IN.D
                : 0,
          CH[i].un.ctr && k === 'un' && f > T0 + 6 && f < T0 + 10 ? IN.K : 0
        ];
      }
    };
  }
  G.Info = { tenPhim: null, TEXT, stats, move, combos, idle, preview };
})(typeof window === 'undefined' ? globalThis : window);
