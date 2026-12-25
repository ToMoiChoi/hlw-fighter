// Hồ sơ võ sĩ: lời mô tả và cự ly diễn thử từng chiêu. Chỉ số lấy thẳng từ sim.js nên luôn khớp luật.
(function (G) {
  const CH = G.Sim.CH;
  const TEXT = {
    daxay: {
      how: 'Đi chậm nhưng đòn nặng. Thả bong bóng chat để ép đối thủ, rồi nhảy dập khi họ đứng đỡ.',
      gap: { sp: 380, un: 230, su: 380 }, sp: 'Thả một bong bóng chat bay chậm về phía trước.',
      un: 'Nhảy lên dập xuống, tạo sóng đất chạy tới. Sóng đất phải ngồi mới đỡ được.',
      su: 'Bắn liên tiếp 6 thông báo ở nhiều độ cao, phát cuối đánh ngã.'
    },
    vit: {
      how: 'Ít máu nhưng khó bắt. Lướt xuyên người và hiện ra sau lưng để đối thủ không kịp đỡ.',
      gap: { sp: 200, un: 400, su: 300 },
      sp: 'Hoá bóng ma lướt xuyên qua đối thủ, lúc lướt không bị trúng đòn.',
      un: 'Tan biến rồi hiện ra sau lưng đối thủ và chém. Đối thủ phải đổi hướng đỡ.',
      su: 'Bóng tối tràn ra trước mặt, đánh 5 lần liên tiếp.'
    },
    nhatminh: {
      how: 'Nhanh nhất và nhảy cao nhất. Áp sát ra đòn rồi rút, thấy ai nhảy vào thì đá móc lên.',
      gap: { sp: 150, un: 90, su: 350 }, sp: 'Lao tới đá liền 4 cú, cú cuối đánh ngã.',
      un: 'Đá móc bay lên rất nhanh, chuyên chặn người đang nhảy. Đá hụt thì dễ bị đánh trả.',
      su: 'Gọi 7 củ cà rốt rơi xuống đúng chỗ đối thủ.'
    },
    namtuan: {
      how: 'Mạnh ở tầm xa. Dùng vũng hoá chất chặn đường rồi bắn tia sáng từ sau vũng.',
      gap: { sp: 380, un: 600, su: 350 }, sp: 'Bắn tia sáng bay nhanh nhất trong các loại đạn thường.',
      un: 'Ném bình theo đường cong. Rơi xuống đất thì thành vũng hoá chất trong 2 giây.',
      su: 'Bốn vụ nổ nối nhau từ gần ra xa.'
    },
    moon: {
      how: 'Không quá mạnh hay yếu ở điểm nào, hợp người mới. Đoán đúng lúc đối thủ đánh để phản đòn.',
      gap: { sp: 380, un: 120, su: 380 }, sp: 'Bắn sóng hình chữ V về phía trước.',
      un: 'Thủ thế: chặn được đạn, bị đánh gần thì phản đòn ngay. Không chặn được Quật.',
      su: 'Bắn hai chữ V khổng lồ, mỗi chữ trúng tối đa 3 lần.'
    },
    tiendao: {
      how: 'Gậy dài nên đánh trúng từ xa. Gặp người hay bắn đạn thì vung gậy đánh bật lại.',
      gap: { sp: 150, un: 380, su: 250 }, sp: 'Vung gậy tầm rộng, đánh ngã và đánh bật đạn về phía đối thủ.',
      un: 'Đánh quả bóng nảy đất hai lần, phủ gần hết sân.',
      su: 'Lao tới tung một cú vung cực mạnh, cũng đánh bật được đạn.'
    },
    linhdau: {
      how: 'Tay ngắn nhưng nhanh. Luôn bám sát, cào hất tung rồi đánh tiếp khi đối thủ còn trên không.',
      gap: { sp: 180, un: 120, su: 180 }, sp: 'Chồm tới vồ, đánh ngã đối thủ.',
      un: 'Cào 3 nhát, nhát cuối hất tung để đánh tiếp trên không.',
      su: 'Xoay như lốc và lao tới, đánh 7 lần.'
    },
    pe: {
      how: 'Giữ đối thủ ở tầm ruy băng. Muốn áp sát thì kéo họ lại rồi đánh Đấm → Đá → Chiêu.',
      gap: { sp: 260, un: 380, su: 350 }, sp: 'Quất dải lụa thật xa về phía trước.',
      un: 'Phóng ruy băng trói và kéo đối thủ lại sát mình để đánh tiếp.',
      su: 'Thả lốc xoáy ruy băng chạy tới, đánh 6 lần.'
    },
    urin: {
      how: 'Đặt hộp quà lò xo giữ đất, rồi ném quà ép đối thủ bước vào bẫy. Bẫy bật lên thì chạy tới đánh tiếp trên không.',
      gap: { sp: 380, un: 120, su: 380 }, sp: 'Ném hộp quà bay cong, chạm đất thì nảy lên một lần.',
      un: 'Đặt hộp quà lò xo trước mặt trong khoảng 3 giây. Ai chạm vào sẽ bị hất tung.',
      su: 'Hộp quà khổng lồ rơi xuống đầu đối thủ, đánh 5 lần.'
    },
    den: {
      how: 'Ném gối giữ khoảng cách. Đối thủ cứ đứng đỡ thì bước tới trùm chăn, vì chăn không đỡ được.',
      gap: { sp: 330, un: 130, su: 380 },
      sp: 'Ném gối bay ra rồi vòng về tay, nhảy qua vẫn có thể dính từ phía sau.',
      un: 'Bước tới trùm chăn quật ngã. Không đỡ được, nhưng ra chậm và nhảy lên là né được.',
      su: 'Ném liền 7 chiếc gối ở nhiều độ cao, chiếc cuối đánh ngã.'
    }
  };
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
  const MOVES = {
    sp: { tag: 'Chiêu', key: 'CHIÊU (H)' }, un: { tag: 'Độc nhất', key: 'Ngồi + CHIÊU (S + H)' },
    su: { tag: 'Siêu chiêu', key: 'SIÊU (R) khi đầy NỘ' },
    punch: { name: 'Đấm', key: 'ĐẤM (F)', text: 'Đòn nhanh nhất, dùng để mở đầu combo.', gap: 105 },
    kick: {
      name: 'Đá', key: 'ĐÁ (G)', text: 'Xa và đau hơn đấm nhưng ra chậm hơn. Nối được ngay sau Đấm.', gap: 125
    },
    cpunch: {
      name: 'Đấm ngồi', key: 'Ngồi + ĐẤM (S + F)', text: 'Đấm nhanh khi đang ngồi, an toàn trước đòn cao.',
      gap: 105
    },
    ckick: {
      name: 'Quét chân', key: 'Ngồi + ĐÁ (S + G)', text: 'Quét ngã đối thủ. Phải ngồi mới đỡ được.', gap: 125
    },
    jpunch: {
      name: 'Đấm nhảy', key: 'Nhảy rồi ĐẤM (W, F)', text: 'Đánh từ trên xuống. Phải đứng mới đỡ được.',
      gap: 105
    },
    jkick: {
      name: 'Đá nhảy', key: 'Nhảy rồi ĐÁ (W, G)',
      text: 'Đòn trên không mạnh nhất, hợp để nhảy vào áp sát. Phải đứng mới đỡ được.', gap: 105
    },
    throw: {
      name: 'Quật', key: 'ĐẤM + ĐÁ (F + G) khi áp sát',
      text: 'Quật ngã người đang thủ. Không đỡ được, nhưng phải đứng sát.', gap: 90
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
  const move = (i, k) =>
    /^c\d$/.test(k)
      ? Object.assign({ tag: 'Combo', text: comboText(i)(+k[1]), gap: 105 }, combos(i)[+k[1]])
      : Object.assign(
          {},
          MOVES[k],
          CH[i][k] && MOVES[k].tag
            ? { name: CH[i][k].name, text: TEXT[CH[i].id][k], gap: TEXT[CH[i].id].gap[k] }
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
      jump = k[0] === 'j',
      down = k === 'un' || k === 'cpunch' || k === 'ckick';
    let f = 0,
      rest = 0;
    const key = {
        sp: IN.S,
        un: IN.S | IN.D,
        su: IN.X,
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
        if (rest > 25 || f > 330) return null;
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
  G.Info = { TEXT, stats, move, combos, idle, preview };
})(typeof window === 'undefined' ? globalThis : window);
