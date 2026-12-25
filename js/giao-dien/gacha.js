// Gacha bựa: kẹo kiếm từ đánh trận (không có tiền thật), một máy quay, màn mở quà, kho đồ. Danh sách đồ ở js/do-bua.js
(function (G) {
  const { tt, ui, show, home } = G.GD;
  const { BAC, MAY, TAT, tim, loc } = G.Bua;

  const GIA = 20, // kẹo cho một lượt
    GIA10 = 180,
    BAO_HIEM = 40; // quay ngần này lượt chưa ra huyền thoại thì lượt sau chắc chắn ra
  // Mã quà: { MÃ: số kẹo }, viết hoa không dấu không cách. Mỗi mã dùng một lần trên mỗi máy
  const MA_QUA = { VITVANG: 9999999 };
  const KHOA = 'hlw-gacha';
  // keo: số kẹo, co: { máy: [mã đã có] }, deo: đồ đang đeo, xui: số lượt chưa ra huyền thoại, ngay: ngày bới rác gần nhất, ma: các mã quà đã dùng
  const luu = { keo: 200, co: {}, deo: {}, xui: 0, ngay: '', ma: [] };
  try {
    const d = JSON.parse(localStorage.getItem(KHOA)) || {};
    if (Number.isFinite(d.keo) && d.keo >= 0) luu.keo = Math.floor(d.keo);
    if (typeof d.ngay === 'string') luu.ngay = d.ngay;
    for (const m in MAY) {
      const co = (d.co || {})[m];
      luu.co[m] = Array.isArray(co) ? co.filter(id => tim(m, id)) : [];
    }
    luu.deo = loc(d.deo);
    if (Array.isArray(d.ma)) luu.ma = d.ma.filter(m => Object.hasOwn(MA_QUA, m));
    // bản cũ đếm riêng cho bốn máy: giữ số lớn nhất để không ai bị thiệt
    const x = d.xui && typeof d.xui === 'object' ? Math.max(0, ...Object.values(d.xui)) : d.xui;
    if (Number.isFinite(x)) luu.xui = x;
  } catch (e) {}
  for (const m in MAY) luu.co[m] = luu.co[m] || [];
  const ghi = () => {
    try {
      localStorage.setItem(KHOA, JSON.stringify(luu));
    } catch (e) {} // trình duyệt chặn lưu thì vẫn chơi được tới khi đóng trang
  };
  const so = n => n.toLocaleString('vi-VN'); // 9999999 → 9.999.999
  const deoToi = () => ({ ...luu.deo });
  // Cộng kẹo sau trận, trả về dòng chữ cho màn kết quả
  function thuongKeo(n) {
    luu.keo += n;
    ghi();
    return `<p>+${n} 🍬 kẹo ${n <= 8 ? 'an ủi' : ''} (đang có ${so(luu.keo)})</p>`;
  }

  // ---- quay ----
  const rnd = n => Math.floor(Math.random() * n),
    boc = a => a[rnd(a.length)];
  function motLuot(sanBac) {
    let r = Math.random() * 100,
      bac = 0;
    while (bac < 3 && r >= BAC[bac].ti) r -= BAC[bac++].ti;
    bac = ++luu.xui >= BAO_HIEM ? 3 : Math.max(bac, sanBac);
    if (bac === 3) luu.xui = 0;
    const x = boc(TAT.filter(y => y.bac === bac)),
      trung = luu.co[x.may].includes(x.id);
    if (trung) luu.keo += BAC[bac].hoan;
    else luu.co[x.may].push(x.id);
    return { x, trung };
  }
  const nhanXet = kq => {
    const cao = Math.max(...kq.map(k => k.x.bac));
    if (cao === 3) return '🎉 TRỜI ƠI NHÂN PHẨM! Chụp màn hình lại mau!';
    if (kq.every(k => k.trung)) return 'Toàn đồ trùng. Máy bảo là do bạn ăn ở.';
    return ['Rác. Nhưng là rác của bạn.', 'Cũng được, đủ để khoe hàng xóm.', 'Bựa đấy! Đeo vào ngay kẻo nguội.'][cao];
  };
  const homNay = () => new Date().toDateString();
  function may(tin) {
    const nhat = luu.ngay !== homNay(),
      co = Object.values(luu.co).reduce((t, v) => t + v.length, 0);
    show(
      'gacha',
      `<h2>🎰 GACHA BỰA · ${so(luu.keo)} 🍬</h2><div class="maygap"><div class="kinh">${Array.from({ length: 16 }, () => boc(TAT))
        .map((x, i) => `<i style="--i:${i}">${x.icon}</i>`)
        .join(
          ''
        )}</div><b>MỘT MÁY · ${TAT.length} MÓN · 0 LIÊM SỈ</b></div><p class="info">Đã gom ${co}/${TAT.length} món: đồ đội đầu, vật bay quanh, câu hô, danh hiệu<br>${BAC.map(b => `<span style="color:${b.mau}">${b.ten} ${b.ti}%</span>`).join(' · ')}<br>Quay 10 chắc chắn có món từ "${BAC[1].ten}" trở lên. Chậm nhất ${BAO_HIEM - luu.xui} lượt nữa là ra huyền thoại.${tin ? `<br><b>${tin}</b>` : ''}</p><div class="row"><button class="sm off" data-a="b">◀ Lại</button><button class="sm alt" data-a="kho">🎒 Kho đồ</button><button class="sm alt" data-a="rac" ${nhat ? '' : 'disabled'}>${nhat ? '🗑️ Bới rác miễn phí' : '🗑️ Mai bới tiếp'}</button><button data-a="q1" ${luu.keo < GIA ? 'disabled' : ''}>Quay 1 (${GIA} 🍬)</button><button data-a="q10" ${luu.keo < GIA10 ? 'disabled' : ''}>Quay 10 (${GIA10} 🍬)</button></div><div class="row maqua"><input id="maqua" maxlength="20" placeholder="MÃ QUÀ" aria-label="Mã quà" autocomplete="off"><button class="sm alt" data-a="ma">🎟️ Nhận kẹo</button></div><p>Hết kẹo thì đi đánh nhau là có. Không bán kẹo bằng tiền thật.</p>`,
      { b: () => home(), kho: () => kho(), rac: boiRac, ma: nhapMa, q1: () => quay(1), q10: () => quay(10) }
    );
    const o = ui.querySelector('#maqua');
    o.onkeydown = e => e.key === 'Enter' && !e.isComposing && nhapMa();
  }
  function nhapMa() {
    // bỏ dấu và khoảng trắng: "Vịt Vàng" cũng tính là VITVANG
    const m = ui
      .querySelector('#maqua')
      .value.normalize('NFD')
      .replace(/[^a-z0-9]/gi, '')
      .toUpperCase();
    if (!m) return may('Chưa gõ mã mà đòi kẹo à?');
    if (!Object.hasOwn(MA_QUA, m)) return may('Mã sai rồi. Máy cười vào mặt bạn.');
    if (luu.ma.includes(m)) return may('Mã này bạn dùng rồi, đừng tham.');
    luu.ma.push(m);
    luu.keo += MA_QUA[m];
    ghi();
    Snd.play('win');
    may(`🎉 Nhận ${so(MA_QUA[m])} 🍬! Coi chừng sâu răng.`);
  }
  function boiRac() {
    if (luu.ngay === homNay()) return may();
    luu.ngay = homNay();
    const n = 20 + rnd(5) * 10;
    luu.keo += n;
    ghi();
    Snd.play('giftpop');
    may(
      `Bới được ${n} 🍬 ${boc(['dưới vỏ chuối', 'trong chiếc tất lạ', 'cạnh một con mèo đang khó chịu', 'dính vào bã kẹo cao su'])}.`
    );
  }

  // ---- mở quà ----
  // Mỗi kịch bản: chuỗi [hình, lời, tiếng, kiểu động] theo từng cú bấm; no: đồ văng ra lúc nổ; ra: tiếng hét lúc nổ
  // Kiểu động là lớp css k-<tên> trong style.css
  const KICH = [
    {
      buoc: [
        ['🎁', 'Đập tôi đi! Tôi thách đấy!', 'bounce', 'roi'],
        ['🎁', 'Á ĐAU! Đập thật à?!', 'light', 'lac'],
        ['😭', 'Tôi còn vợ con ở nhà…', 'heavy', 'run'],
        ['😡', 'Được rồi, BÀ CON ƠI RA MÀ XEM!', 'quake', 'phong']
      ],
      no: ['🎁', '🎀', '😭', '💥', '🩹'], ra: 'HỘP QUÀ ĐÃ HY SINH'
    },
    {
      buoc: [
        ['🦆', 'Con vịt này ăn hết kẹo của bạn rồi.', 'jump', 'di'],
        ['🦆', 'Bấm vào bụng nó cho nó nhả.', 'bounce', 'lac'],
        ['🥴', 'Nó đang rặn… đừng nhìn!', 'claw', 'run'],
        ['🥚', 'CẠC! Ra rồi, còn ấm.', 'appear', 'phong']
      ],
      no: ['🥚', '🍳', '🪶', '🦆', '💨'], ra: 'VỊT ĐÃ ĐẺ XONG'
    },
    {
      buoc: [
        ['🚽', 'Phần thưởng nằm dưới đáy. Thò tay vào đi.', 'splash', 'roi'],
        ['🪠', 'Thông mạnh lên, đang tắc!', 'bind', 'lac'],
        ['🌊', 'Ủa sao nó dâng lên…', 'splash', 'run'],
        ['🌪️', 'CHẠY NGAY ĐI!!!', 'quake', 'xoay']
      ],
      no: ['💩', '🧻', '💦', '🐟', '🪠'], ra: 'BỒN CẦU TRÀN RỒI'
    },
    {
      buoc: [
        ['🍚', 'Mẹ dặn không được mở nồi cơm.', 'bounce', 'roi'],
        ['👀', 'Mẹ đang đứng sau lưng bạn.', 'vanish', 'run'],
        ['🩴', 'Dép đang bay tới!', 'whoosh', 'bay'],
        ['🤕', 'Trúng đầu. Combo x99.', 'heavy', 'phong']
      ],
      no: ['🩴', '🍚', '💫', '🥢', '😵'], ra: 'MẸ THẮNG TUYỆT ĐỐI'
    },
    {
      buoc: [
        ['📦', 'Shipper: "Em để ở gốc cây nha anh".', 'whoosh', 'di'],
        ['🐕', 'Con chó nhà bên tha mất rồi!', 'jump', 'tron'],
        ['🦴', 'Đổi cục xương lấy lại đi.', 'light', 'lac'],
        ['🤝', 'Chó đồng ý. Chữ ký dính nước dãi.', 'unique', 'phong']
      ],
      no: ['📦', '🦴', '🐾', '🐕', '💦'], ra: 'KHÔNG NHẬN HOÀN TRẢ'
    },
    {
      buoc: [
        ['🧙', 'Thầy phán: hôm nay bạn đỏ lắm.', 'special', 'roi'],
        ['🔮', 'Quả cầu nói: "Chưa chắc".', 'moonkick', 'lac'],
        ['🐸', 'Thầy lỡ biến mình thành ếch.', 'vanish', 'nhay'],
        ['🔥', 'Ếch niệm chú. Cháy luôn cái bàn.', 'super', 'phong']
      ],
      no: ['🐸', '✨', '🔥', '🧿', '🃏'], ra: 'ẾCH ĐÃ LINH ỨNG'
    }
  ];
  const LUA = [
    ['🕸️', 'Hộp rỗng. Chúc bạn may mắn lần sau!'],
    ['🧾', 'Bạn nhận được: hoá đơn tiền điện.'],
    ['👋', 'Quà đi du lịch rồi, tháng sau quay lại.']
  ];
  // Có WebGL thì diễn 3D (ve-3d/mo-qua.js), không thì diễn bằng biểu tượng và css
  const Q = Render.qua,
    dangMoQua = () => tt.screen === 'quay' || tt.screen === 'ket-qua-gacha';
  let phien = 0; // đổi số là mọi hẹn giờ của lần mở trước tự huỷ
  // Bắn n biểu tượng văng tứ tung từ giữa khung
  function vang(ds, n, xa) {
    const h = ui.querySelector('.hat');
    if (!h || Q) return;
    const m = document.createElement('div');
    m.innerHTML = Array.from({ length: n }, () => {
      const a = Math.random() * Math.PI * 2,
        d = xa * (0.35 + Math.random() * 0.65);
      return `<i style="--x:${(Math.cos(a) * d).toFixed(1)}cqw;--y:${(Math.sin(a) * d * 0.8).toFixed(1)}cqw;--r:${rnd(1440) - 720}deg;font-size:calc(${(4 + Math.random() * 7).toFixed(1)} * var(--h))">${boc(ds)}</i>`;
    }).join('');
    h.append(m);
    setTimeout(() => m.remove(), 1300);
  }
  function quay(n) {
    const gia = n === 10 ? GIA10 : GIA;
    if (luu.keo < gia) return may();
    luu.keo -= gia;
    const kq = [];
    for (let i = 0; i < n; i++) kq.push(motLuot(n === 10 && i === 9 && kq.every(k => k.x.bac < 1) ? 1 : 0));
    ghi(); // lưu trước khi diễn, tắt trang giữa chừng không mất đồ
    const cao = Math.max(...kq.map(k => k.x.bac)),
      canh = rnd(KICH.length),
      K = KICH[canh],
      ma = ++phien,
      hen = (f, ms) => setTimeout(() => ma === phien && tt.screen === 'quay' && f(), ms);
    let buoc = -1,
      cho = 0; // đồng hồ tự bấm hộ khi người chơi đứng nhìn
    const xong = () => {
      phien++;
      ketQua(kq, n);
    };
    show(
      'quay',
      `<div class="hat"></div><button class="hop" data-a="dap" aria-label="Đập quà"><em></em></button><h2 class="thoai" aria-live="polite"></h2><p class="nhac">Bấm liên tục vào nó!</p><button class="sm off" data-a="bo">Bỏ qua ▶</button>`,
      { dap, bo: xong }
    );
    if (Q) Q.mo(canh, G.GD.picks[0], G.GD.worn(0, G.GD.picks[0]), deoToi());
    const em = ui.querySelector('.hop em'),
      loi = ui.querySelector('.thoai'),
      scr = ui.firstChild;
    if (Q) scr.classList.add('ba');
    function dien([hinh, noi, tieng, kieu]) {
      em.textContent = hinh;
      loi.textContent = noi;
      em.className = '';
      void em.offsetWidth; // chạy lại hoạt cảnh từ đầu
      em.className = 'k-' + kieu;
      Snd.play(tieng);
    }
    function dap() {
      clearTimeout(cho);
      if (buoc >= 4) return;
      if (++buoc < 4) {
        dien(K.buoc[buoc]);
        if (Q) Q.buoc(buoc);
        em.style.scale = 1 + buoc * 0.08;
        if (buoc) vang([...K.no.slice(0, 2), '💢', '💥'], 5 + buoc * 3, 18 + buoc * 6);
        scr.classList.toggle('rung', buoc > 1);
        cho = hen(dap, buoc === 3 ? 1300 : 2000);
        return;
      }
      ui.querySelector('.nhac').textContent = '';
      // cú lừa: ra huyền thoại thì luôn bị lừa trước, còn lại thỉnh thoảng
      if (cao === 3 || Math.random() < 0.25) {
        scr.classList.remove('rung');
        if (Q) Q.lua();
        dien([...boc(LUA), 'timeup', 'xiu']);
        hen(() => {
          if (Q) Q.dua();
          dien(['🤪', 'ĐÙA ĐẤY!!!', 'fight', 'phong']);
          hen(no, 750);
        }, 1600);
      } else no();
    }
    function no() {
      scr.classList.remove('rung');
      void scr.offsetWidth;
      scr.classList.add('rung', 'chop');
      scr.style.setProperty('--m', BAC[cao].mau);
      dien(['💥', K.ra, 'boom', 'no']);
      if (Q) Q.no(BAC[cao].mau, cao, K.no);
      vang([...K.no, ...kq.map(k => k.x.icon)], 34, 52);
      if (cao === 3)
        hen(() => {
          Snd.play('ko');
          loi.textContent = '🦆 VỊT THẦN GIÁNG THẾ 🦆';
        }, 680);
      hen(() => vang(K.no, 22, 40), 220);
      hen(() => Snd.play('boxland'), 200);
      hen(xong, cao === 3 ? 2700 : 1500);
    }
    dap();
  }
  // Màn kết quả: thẻ úp, bấm để lật hoặc chờ tự lật lần lượt
  function ketQua(kq, n) {
    const ma = ++phien;
    let con = n;
    if (Q) Q.xong();
    show(
      'ket-qua-gacha',
      `<div class="hat"></div><h2 class="thoai">${n === 1 ? 'Lật đi, đừng sợ…' : 'Lật từng cái cho hồi hộp nào!'}</h2><div class="quas ${n === 1 ? 'mot' : ''}">${kq
        .map(
          (_, i) =>
            `<button class="qua up" data-a="lat" data-i="${i}" aria-label="Lật thẻ ${i + 1}"><em>${boc(['🎁', '🥚', '📦', '🗑️', '🧦'])}</em><b>Bấm để lật</b></button>`
        )
        .join(
          ''
        )}</div><div class="row"><button class="sm off" data-a="b">◀ Về máy</button>${n === 1 ? '<button class="alt" data-a="deo" disabled>Đeo luôn</button>' : '<button class="sm alt" data-a="het">Lật hết</button><button class="sm alt" data-a="kho">🎒 Kho đồ</button>'}<button data-a="nua" ${luu.keo < (n === 10 ? GIA10 : GIA) ? 'disabled' : ''}>Quay nữa · còn ${so(luu.keo)} 🍬</button></div>`,
      {
        lat: b => lat(b),
        het: () => the.forEach(lat),
        b: () => may(),
        kho: () => kho(),
        deo: () => {
          const { x } = kq[0];
          luu.deo[x.may] = x.id;
          ghi();
          kho();
        },
        nua: () => quay(n)
      }
    );
    const the = [...ui.querySelectorAll('.qua')],
      scr = ui.firstChild;
    if (Q) scr.classList.add('ba');
    function lat(o) {
      if (!o.classList.contains('up')) return;
      const { x, trung } = kq[+o.dataset.i],
        B = BAC[x.bac];
      o.className = `qua lat b${x.bac}`;
      o.style.setProperty('--m', B.mau);
      o.setAttribute('aria-label', x.ten);
      o.innerHTML = `<em>${x.icon}</em><b>${x.ten}</b><small>${trung ? `Trùng! Hoàn ${B.hoan} 🍬` : `MỚI · ${MAY[x.may].ten}`}</small>${n === 1 ? `<small>${B.ten}</small><i>${x.binh}</i>` : ''}`;
      Snd.play(['bounce', 'giftpop', 'unique', 'win'][x.bac]);
      if (Q) Q.lat(x, B.mau);
      if (x.bac > 1) vang([x.icon, '✨', '🎉'], x.bac === 3 ? 30 : 10, x.bac === 3 ? 50 : 26);
      if (x.bac === 3) {
        scr.style.setProperty('--m', B.mau);
        scr.classList.remove('rung', 'chop');
        void scr.offsetWidth;
        scr.classList.add('rung', 'chop');
      }
      if (--con) return;
      ui.querySelector('.thoai').textContent = nhanXet(kq);
      const d = ui.querySelector('[data-a=deo]'),
        het = ui.querySelector('[data-a=het]');
      if (d) d.disabled = false;
      if (het) het.disabled = true;
    }
    // Tự lật thẻ còn úp, nghỉ lâu hơn sau món xịn
    const tuLat = ms =>
      setTimeout(() => {
        if (ma !== phien || tt.screen !== 'ket-qua-gacha') return;
        const o = the.find(q => q.classList.contains('up'));
        if (!o) return;
        lat(o);
        tuLat(kq[+o.dataset.i].x.bac === 3 ? 1300 : 420);
      }, ms);
    tuLat(1500);
  }
  // ---- kho đồ: mọi món chung một bảng, mỗi loại đeo được một món ----
  function kho(xem) {
    const co = x => luu.co[x.may].includes(x.id),
      dang = x => luu.deo[x.may] === x.id;
    show(
      'kho',
      `<h2>🎒 Kho đồ bựa · ${TAT.filter(co).length}/${TAT.length}</h2><div class="quas nho">${TAT.map((x, i) =>
        co(x)
          ? `<button class="qua ${dang(x) ? 'on' : ''}" style="--m:${BAC[x.bac].mau}" data-a="d" data-i="${i}" title="${x.ten}" aria-pressed="${dang(x)}"><em>${x.icon}</em><small>${MAY[x.may].ten}</small></button>`
          : `<button class="qua" style="--m:${BAC[x.bac].mau}" disabled><em>❓</em><small>${MAY[x.may].ten}</small></button>`
      ).join(
        ''
      )}</div><p class="info">${xem ? `<b style="color:${BAC[xem.bac].mau}">${xem.ten}</b> · ${xem.binh}<br>${dang(xem) ? '✔ Đang đeo' : 'Đã tháo'}` : 'Bấm vào món đã có để đeo, bấm lần nữa để tháo.<br>Đeo cùng lúc được một món mỗi loại.'}</p><div class="row"><button class="sm off" data-a="b">◀ Về máy</button><button class="sm alt" data-a="thao">Tháo hết</button><button class="sm alt" data-a="thu">👀 Ngắm thử</button></div>`,
      {
        d: b => {
          const x = TAT[+b.dataset.i];
          if (dang(x)) delete luu.deo[x.may];
          else luu.deo[x.may] = x.id;
          ghi();
          kho(x);
        },
        thao: () => {
          luu.deo = {};
          ghi();
          kho();
        },
        b: () => may(),
        thu: () => G.GD.profile(G.GD.picks[0], () => kho())
      }
    );
  }

  Object.assign(G.GD, { gacha: () => may(), dangMoQua, deoToi, thuongKeo, soKeo: () => luu.keo });
})(window);
