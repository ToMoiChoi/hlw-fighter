// Điều phối: vòng lặp 60Hz cho mọi chế độ chơi, các nút trên thanh công cụ và khởi động game
(function (G) {
  if (G.thieuFile) return; // xem đoạn báo thiếu file trong index.html
  const { tt, $, ctx, read, touch, solo, note, demo, home, stand, perform, pause, result, connect } = G.GD;

  // ---- vòng lặp ----
  const emit = e => {
    Render.event(e, tt.st);
    G.GD.ttSuKien(e);
    if (tt.mode !== 'demo' || (tt.pf && tt.pf.play)) Snd.play(e[0]);
  };
  // Một nhịp 1/60 giây: lấy phím theo chế độ chơi (online / hồ sơ võ sĩ / đấu thường) rồi gọi Sim.step
  function tick() {
    if (tt.mode === 'net' && tt.sess) {
      tt.sess.rtt = tt.room ? tt.room.rtt : 0;
      tt.sess.tick(tt.screen ? 0 : solo());
      tt.st = tt.sess.s;
      tt.sess.events.splice(0).forEach(emit);
      if (!tt.over && tt.st.t > 90 && tt.sess.confirmed('over')) {
        tt.over = 1;
        result();
        G.GD.ttKetThuc();
      }
      if (tt.over && tt.screen !== 'result') note('');
      else if (tt.over) note(tt.room && tt.room.lost ? 'Đang nối lại với đối thủ…' : '');
      else
        note(
          tt.room && tt.room.lost
            ? 'Mất tín hiệu, đang nối lại…'
            : tt.sess.waiting > 30
              ? 'Đang chờ đối thủ…'
              : tt.sess.desync
                ? 'Hai máy bị lệch nhau, hãy rời phòng và tạo lại.'
                : ''
        );
      return;
    }
    if (tt.pf) {
      if (tt.pf.play && tt.pf.slow && tt.pf.n++ % 3) return; // chậm: 3 khung hình mới tính luật 1 lần
      tt.pf.view.hold = false;
      const k = tt.act.keys();
      if (!k) return tt.pf.loop ? perform(tt.pf.k) : stand();
      Sim.step(tt.st, k[0], k[1]);
      return tt.st.ev.forEach(emit);
    }
    if (tt.paused) return;
    const a = tt.mode === 'demo' ? tt.ai[0](tt.st) : tt.mode === 'two' ? read(0) | touch() : solo(),
      b = tt.ai[1] ? tt.ai[1](tt.st) : tt.mode === 'two' ? read(1) : 0;
    Sim.step(tt.st, a, b);
    tt.st.ev.forEach(emit);
    if (tt.st.ph === 'over') {
      if (tt.mode === 'demo') {
        if (tt.st.t > 60) demo();
      } else if (!tt.over && tt.st.t > (tt.st.win < 0 ? 20 : 90)) {
        tt.over = 1;
        result();
        G.GD.ttKetThuc();
      }
    }
  }
  let last = performance.now(),
    dau = 1, // chưa vẽ xong khung hình đầu tiên
    don = 0, // số nhịp chưa vẽ của trận nền
    acc = 0;
  // Mỗi lần màn hình vẽ lại: chạy đủ số nhịp tick đã trôi qua, rồi vẽ
  function frame(t) {
    requestAnimationFrame(frame); // đặt trước để một lỗi vẽ không làm dừng trận
    // màn hình 60Hz báo giờ lệch vài phần mười mili giây: coi như đúng một nhịp, kẻo lúc chạy hai nhịp lúc không
    const troi = t - last;
    acc = Math.min(acc + (Math.abs(troi - 1000 / 60) < 1 ? 1000 / 60 : troi), 100);
    last = t;
    // vào trận mới: dựng xong sân và võ sĩ rồi mới cho chạy (trận nền ở trang chủ thì dựng lặng lẽ)
    if (Render.chuanBi && !tt.pf && !G.GD.dangMoQua()) {
      const con = Render.chuanBi(tt.st, tt.stageNo, tt.mode !== 'demo');
      if (con) {
        if (dau) taiMan(100 - con * 3, 'Đang dựng sân đấu…');
        else if (tt.mode !== 'demo') taiMan(100 - con * 30, 'Đang vào trận…');
        acc = 0;
        return;
      }
    }
    let n = 0;
    while (acc >= 16.6 && n++ < 6) {
      acc -= 1000 / 60;
      tick();
    }
    if (n && tt.pf) {
      const v = tt.pf.view;
      if (v.to !== null) {
        const d = Math.atan2(Math.sin(v.to - v.yaw), Math.cos(v.to - v.yaw));
        v.yaw += d * 0.15;
        if (Math.abs(d) < 0.01) v.to = null;
      }
      Render.draw(ctx, tt.st, { stage: 'phong', view: v });
      v.hold = true;
    } else if (n && Render.qua && G.GD.dangMoQua()) Render.veQua(ctx, n);
    // điện thoại: trận nền sau menu chỉ vẽ 30 hình/giây cho máy đỡ nóng, vào đánh khỏi bị bóp
    else if (n && (don += n) >= (G.GD.coarse && tt.mode === 'demo' ? 2 : 1))
      Render.draw(ctx, tt.st, {
        stage: tt.stageNo,
        nhip: don,
        nghi: G.GD.coarse && tt.mode === 'demo',
        ping: tt.mode === 'net' && tt.room ? tt.room.rtt : 0,
        me: tt.me,
        an: tt.screen === 'truyen',
        ai: tt.mode === 'leo' ? G.GD.tenAi() : '',
        vai: tt.mode === 'leo' ? G.GD.vaiAi() : '',
        tags: tt.mode === 'net' ? (tt.me ? ['', '(Bạn)'] : ['(Bạn)', '']) : null
      }), (don = 0);
    if (n) {
      // vẽ thử một chân dung khi còn màn loading: lần vẽ đầu luôn chậm, để đến màn chọn võ sĩ thì bị khựng
      if (dau) Render.portrait(document.createElement('canvas'), G.GD.picks[0], G.GD.worn(0, G.GD.picks[0]));
      dau = 0;
      if (!G.GD.dangNap) taiMan();
    }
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
          () => tt.screen && 0,
          () => {}
        );
  };
  if (!$('html').requestFullscreen) $('#bFull').hidden = true;
  $('#bPause').onclick = pause;
  addEventListener('pagehide', () => tt.room && tt.room.close());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !tt.screen && tt.mode !== 'net') pause();
  });
  window.__hlw = {
    get st() {
      return tt.st;
    },
    set st(v) {
      tt.st = v;
    },
    get sess() {
      return tt.sess;
    },
    get room() {
      return tt.room;
    },
    get screen() {
      return tt.screen;
    },
    get pf() {
      return tt.pf;
    }
  };
  demo();
  const code = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
  home();
  if (/^[A-Z0-9]{6}$/.test(code)) connect(code);
  requestAnimationFrame(frame);
})(window);
