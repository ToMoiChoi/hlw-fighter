// Màn Thông tin võ sĩ: xoay 3D và diễn thử từng đòn
(function (G) {
  const { tt, CH, ui, NC, worn, swap, wearBtn, show, demo } = G.GD;

  // ---- hồ sơ võ sĩ: xoay 3D và diễn thử từng đòn ----
  const TABS = [
      ['Chiêu thức', ['sp', 'un', 'su', 'ti', 'kh', 's2']],
      ['Combo', ['c0', 'c1', 'c2', 'c3', 'c4', 'c5']],
      ['Đòn cơ bản', ['punch', 'kick', 'cpunch', 'ckick', 'jpunch', 'jkick', 'throw', 'win']]
    ],
    VIEW0 = 0.5;
  function profile(c, back, who = 0) {
    tt.pf = {
      c, back, who, k: '', play: false, tab: 0, loop: false, slow: false, n: 0,
      stage: tt.stageNo,
      view: { yaw: VIEW0, to: null, zoom: 1, solo: true, hold: false }
    };
    stand();
    drawProfile();
  }
  function stand() {
    tt.act = Info.idle(tt.pf.c);
    tt.pf.play = false;
    stageSet();
  }
  function perform(k) {
    tt.pf.k = k;
    tt.act = Info.preview(tt.pf.c, k);
    tt.pf.play = true;
    tt.pf.n = 0;
    tt.pf.view.to = k === 'win' ? VIEW0 : 0;
    stageSet();
  }
  // Người chơi 1 đeo cả đồ bựa để ngắm thử
  const mac = () => Render.dress(worn(tt.pf.who, tt.pf.c), 0, tt.pf.who ? null : G.GD.deoToi());
  function stageSet() {
    tt.mode = 'demo';
    tt.st = tt.act.s;
    mac();
    tt.pf.view.solo = tt.act.solo;
    Render.reset();
  }
  function closeProfile() {
    const { back, stage } = tt.pf;
    demo();
    tt.stageNo = stage;
    back();
  }
  function drawProfile() {
    const c = tt.pf.c,
      C = CH[c],
      T = Info.TEXT[C.id],
      rieng = Render.chieu(c, worn(tt.pf.who, c)),
      m = tt.pf.k ? Info.move(c, tt.pf.k, rieng) : null,
      tog = (a, on, t) =>
        `<button class="sm ${on ? '' : 'off'}" data-a="${a}" aria-pressed="${on}">${t}</button>`;
    const go = d => () => {
      const o = tt.pf;
      profile((c + d + NC) % NC, o.back, o.who);
      Object.assign(tt.pf, { tab: o.tab, loop: o.loop, slow: o.slow, stage: o.stage });
      tt.pf.view.zoom = o.view.zoom;
      drawProfile();
    };
    show(
      'profile',
      `<div class="pfv">${Render.is3d ? '<span>Kéo để xoay · cuộn hoặc chụm để phóng to</span>' : ''}<div class="row"><button class="sm alt" data-a="re" ${m ? '' : 'disabled'}>↻ Phát lại</button>${tog('loop', tt.pf.loop, 'Lặp')}${tog('slow', tt.pf.slow, 'Chậm')}</div></div>
      <div class="pfr"><h2>${C.name}</h2><p>${C.tag}</p><div class="sts">${Info.stats(c)
        .map(([n, v]) => `<div class="st"><span>${n}</span><u><s style="width:${v}%"></s></u></div>`)
        .join('')}</div>
      <div class="tabs">${TABS.map((t, i) => tog('t' + i, tt.pf.tab === i, t[0])).join('')}</div><div class="mvs n${tt.pf.tab}">${TABS[tt.pf.tab][1].map(k => `<button class="sm ${tt.pf.k === k ? 'on' : 'alt'}" data-a="m" data-k="${k}">${Info.move(c, k, rieng).name}</button>`).join('')}</div>
      <p class="desc">${m ? `<b>${m.name}</b> <i>${m.tag ? m.tag + ' · ' : ''}${m.key}</i><br>${m.text}` : `<b>Cách đánh</b><br>${T.how}`}</p>
      <div class="row"><button class="sm alt" data-a="l">◀ Trước</button>${wearBtn(tt.pf.who, c)}<button class="sm off" data-a="b">Quay lại</button><button class="sm alt" data-a="n">Sau ▶</button></div></div>`,
      {
        re: () => perform(tt.pf.k),
        w: () => {
          swap(tt.pf.who, c);
          mac();
          drawProfile();
        },
        loop: () => {
          tt.pf.loop = !tt.pf.loop;
          if (tt.pf.loop && tt.pf.k && !tt.pf.play) perform(tt.pf.k);
          drawProfile();
        },
        slow: () => {
          tt.pf.slow = !tt.pf.slow;
          drawProfile();
        },
        t0: () => {
          tt.pf.tab = 0;
          drawProfile();
        },
        t1: () => {
          tt.pf.tab = 1;
          drawProfile();
        },
        t2: () => {
          tt.pf.tab = 2;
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
    tt.pf.view.zoom = Math.min(1.8, Math.max(0.6, tt.pf.view.zoom * k));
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
      if (!p || !tt.pf) return;
      const d0 = pts.size === 2 ? span() : 0,
        dx = e.clientX - p[0];
      p[0] = e.clientX;
      p[1] = e.clientY;
      if (d0) zoomBy(span() / d0);
      else if (pts.size === 1) {
        tt.pf.view.to = null;
        tt.pf.view.yaw -= (dx / el.clientWidth) * Math.PI * 1.6;
      }
    };
    el.onpointerup = el.onpointercancel = e => pts.delete(e.pointerId);
    el.onwheel = e => {
      e.preventDefault();
      zoomBy(Math.exp(-e.deltaY * 0.001));
    };
  }

  Object.assign(G.GD, { profile, stand, perform, closeProfile });
})(window);
