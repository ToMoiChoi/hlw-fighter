// Nút cảm ứng trên điện thoại: cần đi bên trái, năm nút đánh, và màn chỉnh chỗ, cỡ, độ mờ.
// Cầm ngang và cầm dọc nhớ hai bộ riêng, lưu trên máy
(function (G) {
  const { tt, IN, $, ui, coarse, show } = G.GD;

  const khung = $('#touch'),
    pad = $('#pad'),
    NUT = { pad }; // tên -> phần tử; pad là cần đi, P K S X Q là nút đánh
  for (const b of $('#btns').children) NUT[b.dataset.k] = b;
  const phimNut = n => (n === 'Q' ? IN.P | IN.K : IN[n]); // QUẬT = đấm + đá cùng lúc, cũng dùng để gỡ quật
  const CO = { pad: 168, nut: 76 }, // cỡ gốc (px) khi co = 1
    KHOA = 'hlw-nut',
    giua = $('#antoan');

  // ---- bộ nút đã lưu: { ngang | doc: { co: cỡ, mo: độ rõ, vt: { tên nút: [x, y] } } }, x y là tâm nút theo tỉ lệ màn hình ----
  const so = (v, a, b, goc) => (Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : goc),
    moi = () => ({ co: 1, mo: 0.8, vt: {} });
  function doc() {
    const r = { ngang: moi(), doc: moi(), q: 1 }; // q: bản đã có nút QUẬT
    try {
      const d = JSON.parse(localStorage.getItem(KHOA)) || {};
      for (const h of ['ngang', 'doc']) {
        const o = d[h] || {};
        r[h].co = so(o.co, 0.7, 1.5, 1);
        r[h].mo = so(o.mo, 0.2, 1, 0.8);
        for (const n in NUT) {
          const v = (o.vt || {})[n];
          if (Array.isArray(v) && v.length === 2 && v.every(Number.isFinite)) r[h].vt[n] = v;
        }
        // bộ nút lưu từ trước khi có QUẬT: đặt nó cạnh nút CHIÊU đã dời
        const S = r[h].vt.S,
          cach = h === 'doc' ? 0.11 : 0.24;
        if (!d.q && S) r[h].vt.Q = [S[0], S[1] > cach * 1.6 ? S[1] - cach : S[1] + cach];
      }
    } catch {}
    return r;
  }
  const luu = doc();
  const ghi = () => {
    try {
      localStorage.setItem(KHOA, JSON.stringify(luu));
    } catch {}
  };
  const huong = () => (innerHeight > innerWidth ? 'doc' : 'ngang');

  // Chỗ mặc định (px): hai góc dưới, né tai thỏ và thanh vuốt của máy
  function choGoc(k, le) {
    const p = (CO.pad / 2) * k,
      n = (CO.nut / 2) * k,
      xa = CO.pad * k - n, // từ mép cụm nút tới tâm nút phía bên kia
      R = innerWidth - le.r - 12,
      // cầm dọc: đặt giữa khoảng trống dưới sân đấu cho vừa tầm ngón cái
      day = huong() === 'doc' ? Math.max(12, (innerHeight - $('#gl').getBoundingClientRect().bottom - (CO.pad + CO.nut + 16) * k) * 0.42) : 12,
      B = innerHeight - Math.max(le.b, day);
    return {
      pad: [le.l + 12 + p, B - p], X: [R - xa, B - xa], S: [R - n, B - xa], P: [R - xa, B - n], K: [R - n, B - n],
      Q: [R - n, B - CO.pad * k - 16 * k - n]
    };
  }
  let tam = {}; // tâm nút đang vẽ, tính bằng px
  function xep() {
    const o = luu[huong()],
      r = giua.getBoundingClientRect(),
      le = { l: r.left, r: innerWidth - r.right, t: r.top, b: innerHeight - r.bottom },
      k = o.co * Math.min(1, innerWidth / 372, innerHeight / 330), // máy nhỏ thì tự thu lại
      goc = choGoc(k, le);
    khung.style.opacity = o.mo;
    for (const n in NUT) {
      const d = (n === 'pad' ? CO.pad : CO.nut) * k,
        v = o.vt[n],
        x = so(v ? v[0] * innerWidth : goc[n][0], le.l + d / 2, innerWidth - le.r - d / 2, d),
        y = so(v ? v[1] * innerHeight : goc[n][1], le.t + d / 2, innerHeight - le.b - d / 2, d);
      tam[n] = [x, y];
      Object.assign(NUT[n].style, {
        left: x - d / 2 + 'px', top: y - d / 2 + 'px', width: d + 'px', height: d + 'px', fontSize: d * (n === 'pad' ? 0.12 : 0.17) + 'px'
      });
    }
  }

  // ---- bấm nút khi đánh ----
  const giu = new Map(); // ngón tay -> nút đang giữ
  const touch = () => {
    let v = tt.tDir;
    for (const b of giu.values()) v |= b;
    return v;
  };
  // Buông hết: đổi màn, xoay máy hay chuyển ứng dụng thì trình duyệt có thể không báo là đã nhấc tay
  function buong() {
    giu.clear();
    tt.tDir = 0;
    pad.pid = null;
    keo = null;
    khung.querySelectorAll('.on').forEach(e => e.classList.remove('on'));
  }
  const di = e => {
    const r = pad.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2;
    tt.tDir = 0;
    if (Math.hypot(x, y) > r.width * 0.1) {
      if (Math.abs(x) > Math.abs(y) * 0.5) tt.tDir |= x > 0 ? IN.R : IN.L;
      if (Math.abs(y) > Math.abs(x) * 0.7) tt.tDir |= y > 0 ? IN.D : IN.U;
    }
    for (const i of pad.children) i.classList.toggle('on', !!(tt.tDir & IN[i.dataset.d]));
  };

  // Safari trên iPhone bỏ qua user-scalable=no: bấm dồn một nút hay hai ngón cùng chạm là trang bị phóng to.
  // Chặn ở nút đánh và cả màn đang đánh (pointer event vẫn chạy); nút thường và thanh kéo thì để yên, không là mất click
  const chanZoom = e => {
    const t = e.target;
    if (e.cancelable && (khung.contains(t) || (!ui.firstChild && !t.closest('button, input')))) e.preventDefault();
  };
  addEventListener('touchstart', chanZoom, { passive: false });
  addEventListener('touchend', chanZoom, { passive: false });
  addEventListener('gesturestart', e => e.preventDefault()); // chụm hai ngón (chỉ Safari có sự kiện này)

  // ---- kéo nút khi chỉnh ----
  const sua = () => tt.screen === 'chinhnut';
  let keo = null; // [ngón tay, tên nút, lệch x, lệch y]
  for (const n in NUT) {
    const el = NUT[n];
    el.onpointerdown = e => {
      if (sua()) {
        if (keo) return;
        keo = [e.pointerId, n, tam[n][0] - e.clientX, tam[n][1] - e.clientY];
        el.classList.add('on');
      } else if (n === 'pad') {
        if (pad.pid != null) return;
        pad.pid = e.pointerId;
        di(e);
      } else {
        giu.set(e.pointerId, phimNut(n));
        tt.press[0] |= phimNut(n);
        el.classList.add('on');
      }
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = e => {
      if (keo) {
        if (e.pointerId !== keo[0]) return;
        luu[huong()].vt[keo[1]] = [(e.clientX + keo[2]) / innerWidth, (e.clientY + keo[3]) / innerHeight];
        xep();
      } else if (n === 'pad' && e.pointerId === pad.pid) di(e);
    };
    el.onpointerup = el.onpointercancel = e => {
      if (keo) {
        if (e.pointerId !== keo[0]) return;
        // nhớ chỗ thật sự đang đứng, phòng khi kéo quá mép
        luu[huong()].vt[n] = [tam[n][0] / innerWidth, tam[n][1] / innerHeight];
        keo = null;
        ghi();
        el.classList.remove('on');
      } else if (n === 'pad') {
        if (e.pointerId !== pad.pid) return;
        pad.pid = null;
        tt.tDir = 0;
        for (const i of pad.children) i.classList.remove('on');
      } else {
        giu.delete(e.pointerId);
        if (![...giu.values()].includes(phimNut(n))) el.classList.remove('on');
      }
    };
  }

  // ---- màn chỉnh nút ----
  let ve = null;
  function chinhNut(back) {
    ve = back;
    const h = huong(),
      o = luu[h],
      keoSo = (id, ten, min, max, v) =>
        `<label>${ten} <input type="range" id="${id}" min="${min}" max="${max}" step="5" value="${Math.round(v * 100)}"><b>${Math.round(v * 100)}%</b></label>`;
    show(
      'chinhnut',
      `<h2>Chỉnh nút · cầm ${h === 'doc' ? 'dọc' : 'ngang'}</h2><p>Kéo nút tới chỗ bạn muốn. Cầm dọc và cầm ngang nhớ riêng.</p><div class="keo">${keoSo('nCo', 'Cỡ nút', 70, 150, o.co)}${keoSo('nMo', 'Độ rõ', 20, 100, o.mo)}</div><div class="row"><button class="sm alt" data-a="doi">⇄ Đổi tay</button><button class="sm alt" data-a="goc">↺ Mặc định</button><button class="sm alt" data-a="phim">⌨️ Bàn phím</button><button class="sm" data-a="b">Xong</button></div>`,
      {
        doi: () => {
          // lật qua trục dọc giữa màn hình
          for (const n in NUT) o.vt[n] = [1 - tam[n][0] / innerWidth, tam[n][1] / innerHeight];
          ghi();
          xep();
        },
        goc: () => {
          luu[huong()] = moi();
          ghi();
          chinhNut(ve);
        },
        phim: () => G.GD.caiDat(() => chinhNut(back)),
        b: () => ve()
      }
    );
    for (const [id, k] of [['nCo', 'co'], ['nMo', 'mo']]) {
      const i = $('#' + id);
      i.oninput = () => {
        o[k] = i.value / 100;
        i.nextElementSibling.textContent = i.value + '%';
        xep();
      };
      i.onchange = ghi;
    }
  }
  // chung.js gọi mỗi khi đổi màn
  function hienNut() {
    buong();
    khung.hidden = !(coarse && (!ui.firstChild || sua()));
    khung.classList.toggle('sua', sua());
    if (!khung.hidden) xep();
  }
  let truoc = huong();
  addEventListener('resize', () => {
    buong();
    if (sua() && huong() !== truoc) chinhNut(ve);
    truoc = huong();
    if (!khung.hidden) xep();
  });
  // Máy cảm ứng thì mở màn chỉnh nút, máy tính thì mở màn đổi phím
  const caiDatNut = back => (coarse ? chinhNut(back) : G.GD.caiDat(back));

  Object.assign(G.GD, { touch, buong, hienNut, caiDatNut, tenCaiDat: coarse ? 'Chỉnh nút bấm' : 'Cài đặt phím' });
})(window);
