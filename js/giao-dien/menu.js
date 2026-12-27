// Trang chủ, cách chơi, chọn võ sĩ, tạm dừng, kết quả
(function (G) {
  const { tt, SAN, CH, ui, picks, NC, worn, swap, wearBtn, show, note } = G.GD;

  function demo() {
    tt.mode = 'demo';
    tt.act = tt.pf = null;
    const rnd = n => Math.floor(Math.random() * n),
      a = rnd(NC),
      b = (a + 1 + rnd(NC - 1)) % NC;
    tt.st = Sim.create(a, b);
    // trận nền ở trang chủ: mặc và đội đồ ngẫu nhiên cho vui
    const bua = () => {
      const d = {};
      for (const k in Bua.MAY) if (rnd(2)) d[k] = Bua.MAY[k].ds[rnd(Bua.MAY[k].ds.length)].id;
      return d;
    };
    Render.dress(rnd(Render.skins(a).length), rnd(Render.skins(b).length), bua(), bua());
    tt.stageNo = rnd(SAN.length);
    tt.ai = [makeAI(0, 1), makeAI(1, 1)];
    Render.reset();
  }
  function leave() {
    if (tt.room) {
      tt.room.close();
      tt.room = null;
    }
    clearInterval(tt.lobIv);
    tt.sess = null;
    tt.peer = null;
    note('');
    if (location.search) history.replaceState(null, '', location.pathname);
  }
  function home(msg) {
    leave();
    tt.paused = false;
    if (tt.mode !== 'demo') demo();
    show(
      'home',
      `<h1>KẸO HAY ĐÒN</h1>${msg ? `<p style="color:#ff9a8f">${msg}</p>` : '<p>Đại chiến đêm Halloween</p>'}<div class="menu"><button class="big" data-a="net">🌐 Chơi online với bạn</button><button data-a="leo">🏯 Đi ải</button><button data-a="cpu">🤖 Đấu máy</button><button data-a="two">👥 2 người chung máy</button><button class="alt" data-a="train">🥊 Luyện tập</button><button class="alt" data-a="who">📖 Thông tin võ sĩ</button><button class="alt" data-a="help">❔ Cách chơi</button><button class="alt" data-a="doi">⚙️ ${G.GD.tenCaiDat}</button><button class="alt" data-a="tuu">🏅 Thành tựu</button><button class="wide" data-a="gacha">🎰 Gacha bựa · ${G.GD.soKeo()} 🍬</button></div>`,
      {
        net: G.GD.online,
        leo: () => pick('leo'),
        cpu: () => pick('cpu'),
        two: () => pick('two'),
        train: () => pick('train'),
        who: () => G.GD.profile(picks[0], () => home()),
        help: () => help(() => home()),
        doi: () => G.GD.caiDatNut(() => home()),
        tuu: () => G.GD.thanhTuu(),
        gacha: () => G.GD.gacha()
      }
    );
  }
  // Bảng phím ở màn Cách chơi, theo bộ phím đang dùng
  function bangPhim() {
    if (G.GD.coarse)
      return `<table>${[
        ['Đi / nhảy / ngồi', 'Giữ hoặc rê ngón tay trên cần ◀ ▶ / ▲ / ▼'],
        ['Chiêu độc nhất', 'Giữ ▼ rồi bấm CHIÊU'],
        ['Lao tới · trên không', 'Giữ hướng tiến, hoặc đang nhảy, rồi bấm CHIÊU'],
        ['Siêu chiêu', 'Đầy thanh NỘ thì bấm SIÊU, hoặc giữ ▼ rồi bấm SIÊU'],
        ['Quật', 'Áp sát rồi bấm QUẬT. Bị túm thì bấm QUẬT ngay để gỡ']
      ]
        .map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`)
        .join('')}</table>`;
    const hang = (t, f) => `<tr><td>${t}</td><td>${f(a => G.GD.tenPhim(0, a))}</td><td>${f(a => G.GD.tenPhim(1, a))}</td></tr>`;
    return (
      '<table><tr><th></th><th>Người chơi 1</th><th>Người chơi 2</th></tr>' +
      hang('Đi / nhảy / ngồi', p => `${p('L')} ${p('R')} / ${p('U')} / ${p('D')}`) +
      hang('Đấm · Đá', p => `${p('P')} · ${p('K')}`) +
      hang('Chiêu đặc biệt', p => p('S')) +
      hang('Chiêu độc nhất (ngồi + chiêu)', p => `${p('D')} + ${p('S')}`) +
      hang('Chiêu lao tới · trên không', p => `Tiến + ${p('S')} · ${p('U')} rồi ${p('S')}`) +
      hang('Siêu chiêu (đầy thanh NỘ)', p => `${p('X')} hoặc ${p('D')} + ${p('X')}`) +
      hang('Quật', p => `${p('P')} + ${p('K')} khi áp sát`) +
      '</table>'
    );
  }
  function help(back) {
    show(
      'help',
      `<h2>Cách chơi</h2>${bangPhim()}<p><b>Đỡ:</b> giữ hướng lùi. Quét chân phải ngồi đỡ, đòn nhảy phải đứng đỡ. <b>Gỡ quật:</b> bấm ngay ĐẤM + ĐÁ.<br><b>Đỡ chuẩn:</b> bấm lùi ngay trước lúc đòn chạm thì không mất máu, đối thủ khựng lại cho bạn đánh trả.<br><b>Trang phục:</b> bấm 👕 ở màn chọn võ sĩ để đổi, chỉ khác hình chứ không khác sức mạnh.<br><b>Đi ải:</b> 3 phần truyện, mỗi phần 10 ải, 3 ải cuối là trùm. Lưu riêng từng võ sĩ.<br><b>Gacha bựa:</b> đánh trận kiếm kẹo 🍬 rồi quay đồ, chỉ để làm trò.<br><b>Combo:</b> đòn trúng thì bấm nút kế tiếp để nối. Xem ở Thông tin võ sĩ.${G.GD.coarse ? '' : '<br>Chơi online hoặc đấu máy dùng bộ phím nào cũng được.'}</p><div class="row"><button class="alt" data-a="doi">⚙️ ${G.GD.coarse ? 'Chỉnh nút' : 'Đổi phím'}</button><button data-a="b">Quay lại</button></div>`,
      { b: back, doi: () => G.GD.caiDatNut(() => help(back)) }
    );
  }
  const cards = (a, b) =>
    `<div class="grid vs">${CH.map((c, i) => `<button class="card ${a === i ? 'a' : ''} ${b === i ? 'b' : ''}" data-a="c" data-i="${i}"><canvas width="240" height="${200}"></canvas><span>${c.name}</span></button>`).join('')}</div>`;
  const paint = (k = 0) =>
    ui.querySelectorAll('.card canvas').forEach((cv, i) => Render.portrait(cv, i, worn(k, i)));
  // k = người chơi nào; trang phục đang mặc có thể đổi tên chiêu
  const info = (k, c) => {
    const [sp, un, su, ti, kh, s2] = ['sp', 'un', 'su', 'ti', 'kh', 's2'].map(m => Info.move(c, m, Render.chieu(c, worn(k, c))).name);
    return `<p class="info"><b>${CH[c].name}</b> · ${CH[c].tag}<br>Chiêu: ${sp} · <b>Độc nhất (▼ + Chiêu): ${un}</b> · Lao tới (tiến + Chiêu): ${ti} · Trên không: ${kh}<br>Siêu: ${su} · Ngồi + Siêu: ${s2}</p>`;
  };
  const stageBtn = n => `<button class="sm alt" data-a="s">Sân: ${SAN[n]}</button>`;
  function pick(m, step = 0) {
    const title = step
        ? m === 'two'
          ? 'Người chơi 2 chọn võ sĩ'
          : 'Chọn đối thủ'
        : m === 'two'
          ? 'Người chơi 1 chọn võ sĩ'
          : 'Chọn võ sĩ của bạn',
      cur = picks[step];
    show(
      'pick',
      `<h2>${title}</h2>${cards(step ? picks[0] : cur, step ? cur : -1)}${info(step, cur)}<div class="row"><button class="sm off" data-a="b">◀ Lại</button>${m === 'leo' ? '' : stageBtn(tt.stageNo)}${m === 'cpu' ? `<button class="sm alt" data-a="d">Độ khó: ${['Dễ', 'Vừa', 'Khó'][tt.diff]}</button>` : ''}${wearBtn(step, cur)}<button class="sm alt" data-a="r">🎲 Ngẫu nhiên</button><button class="sm alt" data-a="i">📖 Thông tin</button><button data-a="ok">${step ? 'VÀO TRẬN' : 'CHỌN'} ▶</button></div>`,
      {
        c: b => {
          picks[step] = +b.dataset.i;
          pick(m, step);
        },
        w: () => {
          swap(step, cur);
          pick(m, step);
        },
        i: () => G.GD.profile(cur, () => pick(m, step), step),
        b: () => (step ? pick(m) : home()),
        s: () => {
          tt.stageNo = (tt.stageNo + 1) % SAN.length;
          pick(m, step);
        },
        d: () => {
          tt.diff = (tt.diff + 1) % 3;
          pick(m, step);
        },
        r: () => {
          picks[step] = Math.floor(Math.random() * NC);
          pick(m, step);
        },
        ok: () => (m === 'leo' ? G.GD.banDo() : step ? local(m) : pick(m, 1))
      }
    );
    paint(step);
  }
  function local(m) {
    tt.mode = m;
    tt.st = Sim.create(picks[0], picks[1], { training: m === 'train' });
    Render.dress(worn(0, picks[0]), worn(1, picks[1]), G.GD.deoToi());
    tt.ai = [null, m === 'cpu' ? makeAI(1, tt.diff) : null];
    tt.paused = false;
    tt.over = 0;
    tt.press = [0, 0];
    Render.reset();
    show('');
  }
  function pause() {
    if (tt.mode === 'demo' || (tt.screen && tt.screen !== 'pause')) return;
    if (tt.screen === 'pause') {
      tt.paused = false;
      return show('');
    }
    tt.paused = tt.mode !== 'net';
    const m = tt.mode,
      who = m === 'two' ? [0, 1] : [m === 'net' ? tt.me : 0];
    show(
      'pause',
      `<h2>${m === 'net' ? 'Trận online vẫn đang chạy' : 'Tạm dừng'}</h2><div class="row cbs">${who
        .map(
          i =>
            `<table><tr><th colspan="2">Combo của ${CH[tt.st.p[i].c].name}</th></tr>` +
            Info.combos(tt.st.p[i].c)
              .map(k => `<tr><td>${k.name}</td><td>${k.key}</td></tr>`)
              .join('') +
            '</table>'
        )
        .join(
          ''
        )}</div><div class="row"><button data-a="go">Tiếp tục</button>${m === 'net' ? '' : '<button class="alt" data-a="re">Đấu lại</button>'}<button class="alt" data-a="doi">⚙️ ${G.GD.coarse ? 'Chỉnh nút' : 'Đổi phím'}</button><button class="off" data-a="q">Thoát</button></div>`,
      {
        go: pause,
        doi: () =>
          G.GD.caiDatNut(() => {
            tt.screen = ''; // để pause() mở lại bảng tạm dừng chứ không chơi tiếp
            pause();
          }),
        re: () => (m === 'leo' ? G.GD.vaoAi(tt.man) : local(m)),
        q: () => (m === 'leo' ? G.GD.veBanDo(tt.man) : home())
      }
    );
  }
  function result() {
    if (tt.mode === 'leo') return G.GD.ketQuaAi();
    const w = tt.st.win,
      m = tt.mode,
      t =
        w < 0
          ? 'HOÀ!'
          : m === 'net'
            ? w === tt.me
              ? 'BẠN THẮNG! 🏆'
              : 'BẠN THUA 😵'
            : CH[tt.st.p[w].c].name + ' THẮNG!';
    if (m === 'net')
      return show(
        'result',
        `<h1>${t}</h1>${G.GD.thuongKeo(w === tt.me ? 35 : 15)}<div class="row"><button data-a="re">Tái đấu</button><button class="off" data-a="q">Rời phòng</button></div>`,
        { re: () => G.GD.lobby(), q: () => home() }
      );
    show(
      'result',
      `<h1>${t}</h1>${m === 'cpu' ? G.GD.thuongKeo(w === 0 ? 15 + tt.diff * 10 : 5) : ''}<div class="row"><button data-a="re">Tái đấu</button><button class="alt" data-a="p">Đổi võ sĩ</button><button class="off" data-a="q">Trang chính</button></div>`,
      {
        re: () => local(m),
        p: () => {
          demo();
          pick(m);
        },
        q: () => home()
      }
    );
  }

  Object.assign(G.GD, { demo, leave, home, pick, cards, paint, info, stageBtn, pause, result });
})(window);
