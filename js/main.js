// Điều phối: menu, phím/cảm ứng, vòng lặp 60Hz, đấu máy / 2 người / luyện tập / online.
(function () {
  const { IN, CH } = Sim,
    $ = q => document.querySelector(q),
    ui = $('#ui'),
    ctx = $('#cv').getContext('2d');
  const KEY = [
    { KeyA: 'L', KeyD: 'R', KeyW: 'U', KeyS: 'D', KeyF: 'P', KeyG: 'K', KeyH: 'S', KeyR: 'X' },
    {
      ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', KeyJ: 'P', KeyK: 'K', KeyL: 'S',
      KeyI: 'X'
    }
  ];
  const down = new Set();
  let tDir = 0;
  const tBtn = new Map();
  let press = [0, 0];
  let mode = 'demo',
    st,
    sess = null,
    room = null,
    ai = [],
    paused = false,
    stageNo = 0,
    diff = 1,
    me = 0,
    picks = [4, 1],
    wear = [{}, {}],
    screen = '',
    over = 0,
    act = null,
    pf = null; // pf: màn hồ sơ võ sĩ đang mở; act: đòn đang diễn trong đó
  const lob = { n: 0, c: 4, lock: 0, again: 0, stage: 0 };
  let peer = null,
    lobIv = 0;
  const coarse = matchMedia('(pointer:coarse)').matches;

  const NC = CH.length,
    worn = (k, c) => wear[k][c] || 0,
    swap = (k, c) => {
      wear[k][c] = (worn(k, c) + 1) % Render.skins(c).length;
    }; // wear: trang phục đang chọn của từng người, theo võ sĩ
  const wearBtn = (k, c) => `<button class="sm alt" data-a="w">👕 ${Render.skins(c)[worn(k, c)]}</button>`;

  // ---- nhập liệu: nhấn nhanh giữa 2 khung hình vẫn được ghi nhận qua press ----
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (pf && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
      e.preventDefault();
      pf.view.to = null;
      pf.view.yaw += e.code === 'ArrowLeft' ? 0.12 : -0.12;
      return;
    }
    if (e.code === 'Escape' && !e.repeat) return pf ? closeProfile() : pause();
    const k = KEY.findIndex(m => m[e.code]);
    if (k < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!ui.firstChild) e.preventDefault();
    if (!e.repeat) {
      down.add(e.code);
      press[k] |= IN[KEY[k][e.code]];
    }
    Snd.init();
  });
  addEventListener('keyup', e => down.delete(e.code));
  addEventListener('blur', () => {
    down.clear();
    tDir = 0;
    tBtn.clear();
  });
  addEventListener('pointerdown', () => Snd.init());
  addEventListener('contextmenu', e => e.preventDefault());
  const read = k => {
    let v = press[k];
    press[k] = 0;
    for (const c in KEY[k]) if (down.has(c)) v |= IN[KEY[k][c]];
    return v;
  };
  const touch = () => {
    let v = tDir;
    for (const b of tBtn.values()) v |= b;
    return v;
  };
  const solo = () => read(0) | read(1) | touch();
  const pad = $('#pad'),
    padMove = e => {
      if (e.pointerId !== pad.pid) return;
      const r = pad.getBoundingClientRect(),
        x = e.clientX - r.left - 84,
        y = e.clientY - r.top - 84;
      tDir = 0;
      if (Math.hypot(x, y) > 18) {
        if (Math.abs(x) > Math.abs(y) * 0.5) tDir |= x > 0 ? IN.R : IN.L;
        if (Math.abs(y) > Math.abs(x) * 0.7) tDir |= y > 0 ? IN.D : IN.U;
      }
      for (const i of pad.children) i.classList.toggle('on', !!(tDir & IN[i.dataset.d]));
    };
  pad.onpointerdown = e => {
    pad.pid = e.pointerId;
    pad.setPointerCapture(e.pointerId);
    padMove(e);
  };
  pad.onpointermove = padMove;
  pad.onpointerup = pad.onpointercancel = e => {
    if (e.pointerId !== pad.pid) return;
    pad.pid = null;
    tDir = 0;
    for (const i of pad.children) i.classList.remove('on');
  };
  for (const b of $('#btns').children) {
    const v = IN[b.dataset.k];
    b.onpointerdown = e => {
      b.setPointerCapture(e.pointerId);
      tBtn.set(e.pointerId, v);
      press[0] |= v;
      b.classList.add('on');
    };
    b.onpointerup = b.onpointercancel = e => {
      tBtn.delete(e.pointerId);
      b.classList.remove('on');
    };
  }

  // ---- giao diện ----
  function show(name, html, acts) {
    screen = name;
    ui.innerHTML = html ? `<div class="scr">${html}</div>` : '';
    ui.querySelectorAll('[data-a]').forEach(
      b =>
        (b.onclick = () => {
          Snd.play('click');
          acts[b.dataset.a](b);
        })
    );
    $('#touch').hidden = !(coarse && !html);
    $('#bPause').hidden = !!html || mode === 'demo';
    if (!html) document.activeElement.blur();
  }
  const note = t => {
    const n = $('#net');
    n.hidden = !t;
    if (t && n.textContent !== t) n.textContent = t;
  };
  function demo() {
    mode = 'demo';
    act = pf = null;
    const rnd = n => Math.floor(Math.random() * n),
      a = rnd(NC),
      b = (a + 1 + rnd(NC - 1)) % NC;
    st = Sim.create(a, b);
    Render.dress(rnd(Render.skins(a).length), rnd(Render.skins(b).length));
    stageNo = Math.random() < 0.5 ? 0 : 1;
    ai = [makeAI(0, 1), makeAI(1, 1)];
    Render.reset();
  }
  function leave() {
    if (room) {
      room.close();
      room = null;
    }
    clearInterval(lobIv);
    sess = null;
    peer = null;
    note('');
    if (location.search) history.replaceState(null, '', location.pathname);
  }
  function home(msg) {
    leave();
    paused = false;
    if (mode !== 'demo') demo();
    show(
      'home',
      `<h1>HLW FIGHTER</h1>${msg ? `<p style="color:#ff9a8f">${msg}</p>` : '<p>Đại chiến đêm Halloween</p>'}<div class="menu"><button class="big" data-a="net">🌐 Chơi online với bạn</button><button data-a="cpu">🤖 Đấu máy</button><button data-a="two">👥 2 người chung máy</button><button class="alt" data-a="train">🥊 Luyện tập</button><button class="alt" data-a="who">📖 Thông tin võ sĩ</button><button class="alt wide" data-a="help">❔ Cách chơi</button></div>`,
      {
        net: online,
        cpu: () => pick('cpu'),
        two: () => pick('two'),
        train: () => pick('train'),
        who: () => profile(picks[0], () => home()),
        help: () => help(() => home())
      }
    );
  }
  function help(back) {
    show(
      'help',
      `<h2>Cách chơi</h2><table><tr><th></th><th>Người chơi 1</th><th>Người chơi 2</th></tr><tr><td>Đi / nhảy / ngồi</td><td>A D / W / S</td><td>← → / ↑ / ↓</td></tr><tr><td>Đấm · Đá</td><td>F · G</td><td>J · K</td></tr><tr><td>Chiêu đặc biệt</td><td>H</td><td>L</td></tr><tr><td>Chiêu độc nhất (ngồi + chiêu)</td><td>S + H</td><td>↓ + L</td></tr><tr><td>Siêu chiêu (đầy thanh NỘ)</td><td>R</td><td>I</td></tr><tr><td>Quật</td><td>F + G khi áp sát</td><td>J + K khi áp sát</td></tr></table><p><b>Đỡ:</b> giữ hướng lùi. Đòn quét chân phải ngồi đỡ, đòn trên không phải đứng đỡ, quật thì không đỡ được.<br><b>Trang phục:</b> bấm 👕 ở màn chọn võ sĩ để đổi, chỉ khác hình chứ không khác sức mạnh.<br><b>Combo:</b> mỗi võ sĩ có chuỗi riêng, xem ở Thông tin võ sĩ hoặc khi tạm dừng. Khi đòn trúng, bấm nút kế tiếp để nối. Chơi online hoặc đấu máy dùng bộ phím nào cũng được.</p><button data-a="b">Quay lại</button>`,
      { b: back }
    );
  }
  const cards = (a, b) =>
    `<div class="grid">${CH.map((c, i) => `<button class="card ${a === i ? 'a' : ''} ${b === i ? 'b' : ''}" data-a="c" data-i="${i}"><canvas width="240" height="${200}"></canvas><span>${c.name}</span></button>`).join('')}</div>`;
  const paint = (k = 0) =>
    ui.querySelectorAll('.card canvas').forEach((cv, i) => Render.portrait(cv, i, worn(k, i)));
  const info = c =>
    `<p class="info"><b>${CH[c].name}</b> · ${CH[c].tag}<br>Chiêu: ${CH[c].sp.name} · <b>Độc nhất (▼ + Chiêu): ${CH[c].un.name}</b> · Siêu chiêu: ${CH[c].su.name}</p>`;
  const stageBtn = n => `<button class="sm alt" data-a="s">Sân: ${n ? 'Sân thượng' : 'Căn bếp'}</button>`;
  // ---- hồ sơ võ sĩ: xoay 3D và diễn thử từng đòn ----
  const TABS = [
      ['Chiêu thức', ['sp', 'un', 'su']],
      ['Combo', ['c0', 'c1', 'c2', 'c3', 'c4', 'c5']],
      ['Đòn cơ bản', ['punch', 'kick', 'cpunch', 'ckick', 'jpunch', 'jkick', 'throw', 'win']]
    ],
    VIEW0 = 0.5;
  function profile(c, back, who = 0) {
    pf = {
      c, back, who, k: '', play: false, tab: 0, loop: false, slow: false, n: 0, stage: stageNo,
      view: { yaw: VIEW0, to: null, zoom: 1, solo: true, hold: false }
    };
    stand();
    drawProfile();
  }
  function stand() {
    act = Info.idle(pf.c);
    pf.play = false;
    stageSet();
  }
  function perform(k) {
    pf.k = k;
    act = Info.preview(pf.c, k);
    pf.play = true;
    pf.n = 0;
    pf.view.to = k === 'win' ? VIEW0 : 0;
    stageSet();
  }
  function stageSet() {
    mode = 'demo';
    st = act.s;
    Render.dress(worn(pf.who, pf.c), 0);
    pf.view.solo = act.solo;
    Render.reset();
  }
  function closeProfile() {
    const { back, stage } = pf;
    demo();
    stageNo = stage;
    back();
  }
  function drawProfile() {
    const c = pf.c,
      C = CH[c],
      T = Info.TEXT[C.id],
      m = pf.k ? Info.move(c, pf.k) : null,
      tog = (a, on, t) =>
        `<button class="sm ${on ? '' : 'off'}" data-a="${a}" aria-pressed="${on}">${t}</button>`;
    const go = d => () => {
      const o = pf;
      profile((c + d + NC) % NC, o.back, o.who);
      Object.assign(pf, { tab: o.tab, loop: o.loop, slow: o.slow, stage: o.stage });
      pf.view.zoom = o.view.zoom;
      drawProfile();
    };
    show(
      'profile',
      `<div class="pfv">${Render.is3d ? '<span>Kéo để xoay · cuộn hoặc chụm để phóng to</span>' : ''}<div class="row"><button class="sm alt" data-a="re" ${m ? '' : 'disabled'}>↻ Phát lại</button>${tog('loop', pf.loop, 'Lặp')}${tog('slow', pf.slow, 'Chậm')}</div></div>
      <div class="pfr"><h2>${C.name}</h2><p>${C.tag}</p><div class="sts">${Info.stats(c)
        .map(([n, v]) => `<div class="st"><span>${n}</span><u><s style="width:${v}%"></s></u></div>`)
        .join('')}</div>
      <div class="tabs">${TABS.map((t, i) => tog('t' + i, pf.tab === i, t[0])).join('')}</div><div class="mvs n${pf.tab}">${TABS[pf.tab][1].map(k => `<button class="sm ${pf.k === k ? 'on' : 'alt'}" data-a="m" data-k="${k}">${Info.move(c, k).name}</button>`).join('')}</div>
      <p class="desc">${m ? `<b>${m.name}</b> <i>${m.tag ? m.tag + ' · ' : ''}${m.key}</i><br>${m.text}` : `<b>Cách đánh</b><br>${T.how}`}</p>
      <div class="row"><button class="sm alt" data-a="l">◀ Trước</button>${wearBtn(pf.who, c)}<button class="sm off" data-a="b">Quay lại</button><button class="sm alt" data-a="n">Sau ▶</button></div></div>`,
      {
        re: () => perform(pf.k),
        w: () => {
          swap(pf.who, c);
          Render.dress(worn(pf.who, c), 0);
          drawProfile();
        },
        loop: () => {
          pf.loop = !pf.loop;
          if (pf.loop && pf.k && !pf.play) perform(pf.k);
          drawProfile();
        },
        slow: () => {
          pf.slow = !pf.slow;
          drawProfile();
        },
        t0: () => {
          pf.tab = 0;
          drawProfile();
        },
        t1: () => {
          pf.tab = 1;
          drawProfile();
        },
        t2: () => {
          pf.tab = 2;
          drawProfile();
        },
        m: b => {
          perform(b.dataset.k);
          drawProfile();
        },
        l: go(-1),
        n: go(1),
        b: closeProfile
      }
    );
    ui.firstChild.classList.add('pfs');
    if (Render.is3d) orbit(ui.querySelector('.pfv'));
  }
  const zoomBy = k => {
    pf.view.zoom = Math.min(1.8, Math.max(0.6, pf.view.zoom * k));
  };
  function orbit(el) {
    const pts = new Map(),
      span = () => {
        const [a, b] = [...pts.values()];
        return Math.hypot(a[0] - b[0], a[1] - b[1]);
      };
    el.onpointerdown = e => {
      if (e.target.closest('button')) return;
      el.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
    };
    el.onpointermove = e => {
      const p = pts.get(e.pointerId);
      if (!p || !pf) return;
      const d0 = pts.size === 2 ? span() : 0,
        dx = e.clientX - p[0];
      p[0] = e.clientX;
      p[1] = e.clientY;
      if (d0) zoomBy(span() / d0);
      else if (pts.size === 1) {
        pf.view.to = null;
        pf.view.yaw -= (dx / el.clientWidth) * Math.PI * 1.6;
      }
    };
    el.onpointerup = el.onpointercancel = e => pts.delete(e.pointerId);
    el.onwheel = e => {
      e.preventDefault();
      zoomBy(Math.exp(-e.deltaY * 0.001));
    };
  }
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
      `<h2>${title}</h2>${cards(step ? picks[0] : cur, step ? cur : -1)}${info(cur)}<div class="row"><button class="sm off" data-a="b">◀ Lại</button>${stageBtn(stageNo)}${m === 'cpu' ? `<button class="sm alt" data-a="d">Độ khó: ${['Dễ', 'Vừa', 'Khó'][diff]}</button>` : ''}${wearBtn(step, cur)}<button class="sm alt" data-a="r">🎲 Ngẫu nhiên</button><button class="sm alt" data-a="i">📖 Thông tin</button><button data-a="ok">${step ? 'VÀO TRẬN' : 'CHỌN'} ▶</button></div>`,
      {
        c: b => {
          picks[step] = +b.dataset.i;
          pick(m, step);
        },
        w: () => {
          swap(step, cur);
          pick(m, step);
        },
        i: () => profile(cur, () => pick(m, step), step),
        b: () => (step ? pick(m) : home()),
        s: () => {
          stageNo ^= 1;
          pick(m, step);
        },
        d: () => {
          diff = (diff + 1) % 3;
          pick(m, step);
        },
        r: () => {
          picks[step] = Math.floor(Math.random() * NC);
          pick(m, step);
        },
        ok: () => (step ? local(m) : pick(m, 1))
      }
    );
    paint(step);
  }
  function local(m) {
    mode = m;
    st = Sim.create(picks[0], picks[1], { training: m === 'train' });
    Render.dress(worn(0, picks[0]), worn(1, picks[1]));
    ai = [null, m === 'cpu' ? makeAI(1, diff) : null];
    paused = false;
    over = 0;
    press = [0, 0];
    Render.reset();
    show('');
  }
  function pause() {
    if (mode === 'demo' || (screen && screen !== 'pause')) return;
    if (screen === 'pause') {
      paused = false;
      return show('');
    }
    paused = mode !== 'net';
    const m = mode,
      who = m === 'two' ? [0, 1] : [m === 'net' ? me : 0];
    show(
      'pause',
      `<h2>${m === 'net' ? 'Trận online vẫn đang chạy' : 'Tạm dừng'}</h2><div class="row cbs">${who
        .map(
          i =>
            `<table><tr><th colspan="2">Combo của ${CH[st.p[i].c].name}</th></tr>` +
            Info.combos(st.p[i].c)
              .map(k => `<tr><td>${k.name}</td><td>${k.key}</td></tr>`)
              .join('') +
            '</table>'
        )
        .join(
          ''
        )}</div><div class="row"><button data-a="go">Tiếp tục</button>${m === 'net' ? '' : '<button class="alt" data-a="re">Đấu lại</button>'}<button class="off" data-a="q">Thoát</button></div>`,
      { go: pause, re: () => local(m), q: () => home() }
    );
  }
  function result() {
    const w = st.win,
      m = mode,
      t =
        w < 0
          ? 'HOÀ!'
          : m === 'net'
            ? w === me
              ? 'BẠN THẮNG! 🏆'
              : 'BẠN THUA 😵'
            : CH[st.p[w].c].name + ' THẮNG!';
    if (m === 'net')
      return show(
        'result',
        `<h1>${t}</h1><div class="row"><button data-a="re">Tái đấu</button><button class="off" data-a="q">Rời phòng</button></div>`,
        { re: () => lobby(), q: () => home() }
      );
    show(
      'result',
      `<h1>${t}</h1><div class="row"><button data-a="re">Tái đấu</button><button class="alt" data-a="p">Đổi võ sĩ</button><button class="off" data-a="q">Trang chính</button></div>`,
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

  // ---- online ----
  function online() {
    show(
      'net',
      `<h2>Chơi online</h2><p>Tạo phòng rồi gửi link cho bạn của bạn, hoặc nhập mã phòng.</p><button data-a="new">➕ Tạo phòng</button><div class="row"><input id="code" maxlength="6" placeholder="MÃ PHÒNG" autocomplete="off"><button class="alt" data-a="in">Vào phòng</button></div><button class="sm off" data-a="b">◀ Lại</button>`,
      {
        new: () => connect(''),
        in: () => {
          const c = $('#code').value.trim().toUpperCase();
          if (/^[A-Z0-9]{6}$/.test(c)) connect(c);
          else $('#code').focus();
        },
        b: () => home()
      }
    );
  }
  function connect(code) {
    if (!window.Peer) return home('Chưa tải được phần chơi online, hãy tải lại trang.');
    leave();
    lob.n = 0;
    me = code ? 1 : 0;
    show(
      'wait',
      `<h2>${code ? 'Đang vào phòng ' + code : 'Đang tạo phòng'}…</h2><p>Mất vài giây, lần đầu có thể lâu hơn.</p><button class="off" data-a="b">Huỷ</button>`,
      { b: () => home() }
    );
    room = new Net.Room(code, {
      ready: c => {
        if (screen !== 'wait') return;
        const web = /^https?:/.test(location.protocol),
          url = location.origin + location.pathname + '?room=' + c;
        show(
          'wait',
          `<h2>Phòng đã sẵn sàng</h2><div class="code">${c}</div>${web ? `<div class="link">${url}</div><div class="row"><button data-a="cp">📋 Chép link mời</button>${navigator.share ? '<button class="alt" data-a="sh">Chia sẻ</button>' : ''}</div>` : '<p>Bạn đang mở game từ file trên máy nên chưa có link mời. Bạn của bạn cần mở game rồi nhập mã này.</p>'}<p>Giữ trang này mở và chờ đối thủ vào…</p><button class="sm off" data-a="b">Huỷ phòng</button>`,
          {
            cp: async b => {
              try {
                await navigator.clipboard.writeText(url);
                b.textContent = '✔ Đã chép';
              } catch (e) {
                b.textContent = 'Hãy chép link ở trên';
              }
            },
            sh: () =>
              navigator.share({ title: 'HLW Fighter', text: 'Vào đánh nhau với tôi!', url }).catch(() => {}),
            b: () => home()
          }
        );
      },
      joined: () => {
        lobIv = setInterval(tell, 250);
        lobby();
      },
      msg,
      fail: t => {
        room = null;
        home(t);
      }
    });
  }
  const tell = () => {
    if (room) {
      room.send({ t: 'L', n: lob.n, c: lob.c, k: lob.lock, s: lob.stage, w: worn(0, lob.c) });
      if (!me && sess && sess.rem.length < 5) room.send(startMsg);
    }
  };
  let startMsg = null;
  function lobby() {
    lob.lock = 0;
    if (screen !== 'lobby') Snd.play('fight');
    drawLobby();
    tell();
  }
  function drawLobby() {
    const ok = peer && peer.n === lob.n;
    show(
      'lobby',
      `<h2>Chọn võ sĩ · Phòng ${room.code}</h2>${cards(lob.c, ok ? peer.c : -1)}${info(lob.c)}<p>${ok ? `Đối thủ: <b style="color:#8fd0ff">${CH[peer.c].name}</b> ${peer.k ? '✔ sẵn sàng' : 'đang chọn…'}` : 'Đang chờ đối thủ…'}</p><div class="row"><button class="sm off" data-a="b">Rời phòng</button>${lob.lock ? '' : wearBtn(0, lob.c)}${me ? '' : stageBtn(lob.stage)}<button data-a="ok">${lob.lock ? 'Bỏ sẵn sàng' : 'SẴN SÀNG ✔'}</button></div>`,
      {
        w: () => {
          swap(0, lob.c);
          drawLobby();
          tell();
        },
        c: b => {
          if (!lob.lock) {
            lob.c = +b.dataset.i;
            drawLobby();
            tell();
          }
        },
        s: () => {
          lob.stage ^= 1;
          drawLobby();
        },
        b: () => home(),
        ok: () => {
          lob.lock ^= 1;
          drawLobby();
          tell();
          tryStart();
        }
      }
    );
    paint();
  }
  function tryStart() {
    if (me || !lob.lock || screen !== 'lobby' || !peer || peer.n !== lob.n || !peer.k) return;
    startMsg = { t: 'S', n: lob.n + 1, a: lob.c, b: peer.c, s: lob.stage, x: worn(0, lob.c), y: okW(peer.w, peer.c) };
    room.send(startMsg);
    begin(startMsg);
  }
  function begin(m) {
    lob.n = m.n;
    lob.lock = 0;
    lob.stage = stageNo = m.s;
    mode = 'net';
    paused = false;
    over = 0;
    press = [0, 0];
    const r = room;
    sess = new Net.Session(Sim.create(m.a, m.b), me, m.n, x => r.send(x));
    sess.rtt = r.rtt;
    st = sess.s;
    Render.dress(m.x, m.y);
    Render.reset();
    show('');
  }
  const okC = c => Number.isInteger(c) && c >= 0 && c < NC,
    okW = (w, c) => (Number.isInteger(w) && w > 0 && w < Render.skins(c).length ? w : 0); // trang phục đối thủ gửi sang
  // Tin nhắn online: i = phím bấm, L = trạng thái phòng chờ, S = bắt đầu trận
  function msg(m) {
    if (m.t === 'i') {
      if (sess && Array.isArray(m.d)) sess.recv(m);
    } else if (m.t === 'L' && okC(m.c)) {
      const ch = !peer || peer.n !== m.n || peer.c !== m.c || peer.k !== m.k;
      peer = m;
      if (ch && screen === 'lobby') {
        drawLobby();
        tryStart();
      } else tryStart();
    } else if (m.t === 'S' && me && m.n > lob.n && okC(m.a) && okC(m.b))
      begin({ n: m.n, a: m.a, b: m.b, s: m.s ? 1 : 0, x: okW(m.x, m.a), y: okW(m.y, m.b) });
  }

  // ---- vòng lặp ----
  const emit = e => {
    Render.event(e, st);
    if (mode !== 'demo' || (pf && pf.play)) Snd.play(e[0]);
  };
  // Một nhịp 1/60 giây: lấy phím theo chế độ chơi (online / hồ sơ võ sĩ / đấu thường) rồi gọi Sim.step
  function tick() {
    if (mode === 'net' && sess) {
      sess.rtt = room ? room.rtt : 0;
      sess.tick(screen ? 0 : solo());
      st = sess.s;
      sess.events.splice(0).forEach(emit);
      if (!over && st.t > 90 && sess.confirmed('over')) {
        over = 1;
        result();
      }
      if (over && screen !== 'result') note('');
      else if (over) note(room && room.lost ? 'Đang nối lại với đối thủ…' : '');
      else
        note(
          room && room.lost
            ? 'Mất tín hiệu, đang nối lại…'
            : sess.waiting > 30
              ? 'Đang chờ đối thủ…'
              : sess.desync
                ? 'Hai máy bị lệch nhau, hãy rời phòng và tạo lại.'
                : ''
        );
      return;
    }
    if (pf) {
      if (pf.play && pf.slow && pf.n++ % 3) return; // chậm: 3 khung hình mới tính luật 1 lần
      pf.view.hold = false;
      const k = act.keys();
      if (!k) return pf.loop ? perform(pf.k) : stand();
      Sim.step(st, k[0], k[1]);
      return st.ev.forEach(emit);
    }
    if (paused) return;
    const a = mode === 'demo' ? ai[0](st) : mode === 'two' ? read(0) | touch() : solo(),
      b = ai[1] ? ai[1](st) : mode === 'two' ? read(1) : 0;
    Sim.step(st, a, b);
    st.ev.forEach(emit);
    if (st.ph === 'over') {
      if (mode === 'demo') {
        if (st.t > 60) demo();
      } else if (!over && st.t > (st.win < 0 ? 20 : 90)) {
        over = 1;
        result();
      }
    }
  }
  let last = performance.now(),
    acc = 0;
  // Mỗi lần màn hình vẽ lại: chạy đủ số nhịp tick đã trôi qua, rồi vẽ
  function frame(t) {
    requestAnimationFrame(frame); // đặt trước để một lỗi vẽ không làm dừng trận
    acc = Math.min(acc + t - last, 100);
    last = t;
    let n = 0;
    while (acc >= 16.6 && n++ < 6) {
      acc -= 1000 / 60;
      tick();
    }
    if (n && pf) {
      const v = pf.view;
      if (v.to !== null) {
        const d = Math.atan2(Math.sin(v.to - v.yaw), Math.cos(v.to - v.yaw));
        v.yaw += d * 0.15;
        if (Math.abs(d) < 0.01) v.to = null;
      }
      Render.draw(ctx, st, { stage: 2, view: v });
      v.hold = true;
    } else if (n)
      Render.draw(ctx, st, {
        stage: stageNo,
        ping: mode === 'net' && room ? room.rtt : 0,
        me,
        tags: mode === 'net' ? (me ? ['', '(Bạn)'] : ['(Bạn)', '']) : null
      });
  }
  $('#bSnd').onclick = e => {
    Snd.init();
    e.currentTarget.textContent = Snd.toggle() ? '🔊' : '🔇';
    e.currentTarget.blur();
  };
  $('#bSnd').textContent = Snd.on ? '🔊' : '🔇';
  $('#bFull').onclick = e => {
    e.currentTarget.blur();
    if (document.fullscreenElement) document.exitFullscreen();
    else if ($('html').requestFullscreen)
      $('html')
        .requestFullscreen()
        .then(
          () => screen && 0,
          () => {}
        );
  };
  if (!$('html').requestFullscreen) $('#bFull').hidden = true;
  $('#bPause').onclick = pause;
  addEventListener('pagehide', () => room && room.close());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !screen && mode !== 'net') pause();
  });
  window.__hlw = {
    get st() {
      return st;
    },
    set st(v) {
      st = v;
    },
    get sess() {
      return sess;
    },
    get room() {
      return room;
    },
    get screen() {
      return screen;
    },
    get pf() {
      return pf;
    }
  };
  demo();
  const code = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
  home();
  if (/^[A-Z0-9]{6}$/.test(code)) connect(code);
  requestAnimationFrame(frame);
})();
