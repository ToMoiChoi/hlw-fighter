// Phòng online: tạo phòng, vào phòng, sảnh chờ, bắt đầu trận
(function (G) {
  const { tt, SAN, CH, $, NC, worn, swap, wearBtn, show, leave, home, cards, paint, info, stageBtn } = G.GD;

  const lob = { n: 0, c: 4, lock: 0, again: 0, stage: 0 };

  // ---- online ----
  function online() {
    taiPeer().catch(() => {}); // tải trước trong lúc người chơi đọc màn này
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
  // Thư viện PeerJS chỉ tải khi chơi online lần đầu
  let peerjs = null;
  const taiPeer = () =>
    peerjs ||
    (peerjs = new Promise((xong, hong) => {
      const s = document.createElement('script');
      s.dataset.sau = 1;
      s.src = 'js/vendor/peerjs.min.js';
      s.onload = xong;
      s.onerror = () => {
        peerjs = null; // lần bấm sau thử tải lại
        s.remove();
        hong();
      };
      document.head.append(s);
    }));
  let luot = 0; // bấm Huỷ hoặc vào phòng khác trong lúc đang tải thì lượt cũ bỏ
  function connect(code) {
    const l = ++luot;
    leave();
    lob.n = 0;
    tt.me = code ? 1 : 0;
    show(
      'wait',
      `<h2>${code ? 'Đang vào phòng ' + code : 'Đang tạo phòng'}…</h2><p>Mất vài giây, lần đầu có thể lâu hơn.</p><button class="off" data-a="b">Huỷ</button>`,
      { b: () => home() }
    );
    const con = () => l === luot && tt.screen === 'wait';
    taiPeer().then(
      () => con() && moPhong(code),
      () => con() && home('Chưa tải được phần chơi online, hãy kiểm tra mạng rồi thử lại.')
    );
  }
  function moPhong(code) {
    tt.room = new Net.Room(code, {
      ready: c => {
        if (tt.screen !== 'wait') return;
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
        tt.lobIv = setInterval(tell, 250);
        lobby();
      },
      msg,
      fail: t => {
        tt.room = null;
        home(t);
      }
    });
  }
  const tell = () => {
    if (tt.room) {
      tt.room.send({ t: 'L', n: lob.n, c: lob.c, k: lob.lock, s: lob.stage, w: worn(0, lob.c), d: G.GD.deoToi() });
      if (!tt.me && tt.sess && tt.sess.rem.length < 5) tt.room.send(tt.startMsg);
    }
  };
  function lobby() {
    lob.lock = 0;
    if (tt.screen !== 'lobby') Snd.play('fight');
    drawLobby();
    tell();
  }
  function drawLobby() {
    const ok = tt.peer && tt.peer.n === lob.n;
    show(
      'lobby',
      `<h2>Chọn võ sĩ · Phòng ${tt.room.code}</h2>${cards(lob.c, ok ? tt.peer.c : -1)}${info(0, lob.c)}<p>${ok ? `Đối thủ: <b style="color:#8fd0ff">${CH[tt.peer.c].name}</b> ${tt.peer.k ? '✔ sẵn sàng' : 'đang chọn…'}` : 'Đang chờ đối thủ…'}</p><div class="row"><button class="sm off" data-a="b">Rời phòng</button>${lob.lock ? '' : wearBtn(0, lob.c)}${tt.me ? '' : stageBtn(lob.stage)}<button data-a="ok">${lob.lock ? 'Bỏ sẵn sàng' : 'SẴN SÀNG ✔'}</button></div>`,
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
          lob.stage = (lob.stage + 1) % SAN.length;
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
    if (tt.me || !lob.lock || tt.screen !== 'lobby' || !tt.peer || tt.peer.n !== lob.n || !tt.peer.k) return;
    tt.startMsg = {
      t: 'S',
      n: lob.n + 1,
      a: lob.c,
      b: tt.peer.c,
      s: lob.stage,
      x: worn(0, lob.c),
      y: okW(tt.peer.w, tt.peer.c),
      p: G.GD.deoToi(), // đồ bựa của hai bên
      q: Bua.loc(tt.peer.d)
    };
    tt.room.send(tt.startMsg);
    begin(tt.startMsg);
  }
  function begin(m) {
    lob.n = m.n;
    lob.lock = 0;
    lob.stage = tt.stageNo = m.s;
    tt.mode = 'net';
    tt.paused = false;
    tt.over = 0;
    tt.press = [0, 0];
    const r = tt.room;
    tt.sess = new Net.Session(Sim.create(m.a, m.b), tt.me, m.n, x => r.send(x));
    tt.sess.rtt = r.rtt;
    tt.st = tt.sess.s;
    Render.dress(m.x, m.y, m.p, m.q);
    Render.reset();
    show('');
  }
  const okC = c => Number.isInteger(c) && c >= 0 && c < NC,
    okW = (w, c) => (Number.isInteger(w) && w > 0 && w < Render.skins(c).length ? w : 0); // trang phục đối thủ gửi sang
  // Tin nhắn online: i = phím bấm, L = trạng thái phòng chờ, S = bắt đầu trận
  function msg(m) {
    if (m.t === 'i') {
      if (tt.sess && Array.isArray(m.d)) tt.sess.recv(m);
    } else if (m.t === 'L' && okC(m.c)) {
      const ch = !tt.peer || tt.peer.n !== m.n || tt.peer.c !== m.c || tt.peer.k !== m.k;
      tt.peer = m;
      if (ch && tt.screen === 'lobby') {
        drawLobby();
        tryStart();
      } else tryStart();
    } else if (m.t === 'S' && tt.me && m.n > lob.n && okC(m.a) && okC(m.b))
      begin({ n: m.n, a: m.a, b: m.b, s: SAN[m.s] ? m.s : 0, x: okW(m.x, m.a), y: okW(m.y, m.b), p: Bua.loc(m.p), q: Bua.loc(m.q) });
  }

  Object.assign(G.GD, { online, connect, lobby });
})(window);
