// Gacha bựa: kẹo kiếm từ đánh trận (không có tiền thật), bốn máy quay, kho đồ. Danh sách đồ ở js/do-bua.js
(function (G) {
  const { tt, $, ui, show, home } = G.GD;
  const { BAC, MAY, tim, loc } = G.Bua;

  const GIA = 20, // kẹo cho một lượt
    GIA10 = 180,
    BAO_HIEM = 40; // quay ngần này lượt một máy chưa ra huyền thoại thì lượt sau chắc chắn ra
  const KHOA = 'hlw-gacha';
  // keo: số kẹo, co: { máy: [mã đã có] }, deo: đồ đang đeo, xui: số lượt chưa ra huyền thoại, ngay: ngày bới rác gần nhất
  const luu = { keo: 200, co: {}, deo: {}, xui: {}, ngay: '' };
  try {
    const d = JSON.parse(localStorage.getItem(KHOA)) || {};
    if (Number.isFinite(d.keo) && d.keo >= 0) luu.keo = Math.floor(d.keo);
    if (typeof d.ngay === 'string') luu.ngay = d.ngay;
    for (const m in MAY) {
      const co = (d.co || {})[m],
        x = (d.xui || {})[m];
      luu.co[m] = Array.isArray(co) ? co.filter(id => tim(m, id)) : [];
      luu.xui[m] = Number.isFinite(x) ? x : 0;
    }
    luu.deo = loc(d.deo);
  } catch (e) {}
  for (const m in MAY) {
    luu.co[m] = luu.co[m] || [];
    luu.xui[m] = luu.xui[m] || 0;
  }
  const ghi = () => {
    try {
      localStorage.setItem(KHOA, JSON.stringify(luu));
    } catch (e) {} // trình duyệt chặn lưu thì vẫn chơi được tới khi đóng trang
  };
  const deoToi = () => ({ ...luu.deo });
  // Cộng kẹo sau trận, trả về dòng chữ cho màn kết quả
  function thuongKeo(n) {
    luu.keo += n;
    ghi();
    return `<p>+${n} 🍬 kẹo ${n <= 8 ? 'an ủi' : ''} (đang có ${luu.keo})</p>`;
  }

  // ---- quay ----
  function motLuot(m, sanBac) {
    let r = Math.random() * 100,
      bac = 0;
    while (bac < 3 && r >= BAC[bac].ti) r -= BAC[bac++].ti;
    bac = ++luu.xui[m] >= BAO_HIEM ? 3 : Math.max(bac, sanBac);
    if (bac === 3) luu.xui[m] = 0;
    const ds = MAY[m].ds.filter(x => x.bac === bac),
      x = ds[Math.floor(Math.random() * ds.length)],
      trung = luu.co[m].includes(x.id);
    if (trung) luu.keo += BAC[bac].hoan;
    else luu.co[m].push(x.id);
    return { x, trung };
  }
  const CHO = [
    'Đang năn nỉ cái máy…', 'Đang đập máy cho nó nhả…', 'Đang thổi vào khe như băng điện tử…',
    'Đang khấn tổ tiên…', 'Đang hối lộ con vịt trông máy…', 'Máy đang suy nghĩ về cuộc đời…'
  ];
  const nhanXet = kq => {
    const cao = Math.max(...kq.map(k => k.x.bac));
    if (cao === 3) return '🎉 TRỜI ƠI NHÂN PHẨM! Chụp màn hình lại mau!';
    if (kq.every(k => k.trung)) return 'Toàn đồ trùng. Máy bảo là do bạn ăn ở.';
    return ['Rác. Nhưng là rác của bạn.', 'Cũng được, đủ để khoe hàng xóm.', 'Bựa đấy! Đeo vào ngay kẻo nguội.'][cao];
  };
  let m0 = 'doi';
  function may(tin) {
    const M = MAY[m0],
      nhat = luu.ngay !== homNay();
    show(
      'gacha',
      `<h2>🎰 GACHA BỰA · ${luu.keo} 🍬</h2><div class="mays">${Object.entries(MAY)
        .map(
          ([k, x]) =>
            `<button class="may ${k === m0 ? 'on' : ''}" data-a="m" data-k="${k}"><em>${x.icon}</em>${x.ten}<small>${luu.co[k].length}/${x.ds.length} món</small></button>`
        )
        .join('')}</div><p class="info"><b>${M.ten}</b> · ${M.mo}<br>${BAC.map(b => `<span style="color:${b.mau}">${b.ten} ${b.ti}%</span>`).join(' · ')}<br>Quay 10 chắc chắn có món từ "${BAC[1].ten}" trở lên. Còn tối đa ${BAO_HIEM - luu.xui[m0]} lượt nữa là ra huyền thoại.${tin ? `<br><b>${tin}</b>` : ''}</p><div class="row"><button class="sm off" data-a="b">◀ Lại</button><button class="sm alt" data-a="kho">🎒 Kho đồ</button><button class="sm alt" data-a="rac" ${nhat ? '' : 'disabled'}>${nhat ? '🗑️ Bới rác miễn phí' : '🗑️ Mai bới tiếp'}</button><button data-a="q1" ${luu.keo < GIA ? 'disabled' : ''}>Quay 1 (${GIA} 🍬)</button><button data-a="q10" ${luu.keo < GIA10 ? 'disabled' : ''}>Quay 10 (${GIA10} 🍬)</button></div><p>Hết kẹo thì đi đánh nhau: Đi ải, đấu máy hay online đều có kẹo. Không bán kẹo bằng tiền thật.</p>`,
      {
        m: b => {
          m0 = b.dataset.k;
          may();
        },
        b: () => home(),
        kho: () => kho(),
        rac: boiRac,
        q1: () => quay(1),
        q10: () => quay(10)
      }
    );
  }
  const homNay = () => new Date().toDateString();
  function boiRac() {
    if (luu.ngay === homNay()) return may();
    luu.ngay = homNay();
    const n = 20 + Math.floor(Math.random() * 5) * 10;
    luu.keo += n;
    ghi();
    Snd.play('giftpop');
    may(
      `Bới được ${n} 🍬 ${['dưới vỏ chuối', 'trong chiếc tất lạ', 'cạnh một con mèo đang khó chịu', 'dính vào bã kẹo cao su'][Math.floor(Math.random() * 4)]}.`
    );
  }
  function quay(n) {
    const gia = n === 10 ? GIA10 : GIA;
    if (luu.keo < gia) return may();
    luu.keo -= gia;
    const kq = [];
    for (let i = 0; i < n; i++)
      kq.push(motLuot(m0, n === 10 && i === 9 && kq.every(k => k.x.bac < 1) ? 1 : 0));
    ghi(); // lưu trước khi diễn, tắt trang giữa chừng không mất đồ
    const cao = Math.max(...kq.map(k => k.x.bac));
    let xong = 0;
    const mo = () => {
      if (xong++ || tt.screen !== 'quay') return;
      ketQua(kq, n);
    };
    show(
      'quay',
      `<div class="lac b${cao}">${MAY[m0].icon}</div><h2>${CHO[Math.floor(Math.random() * CHO.length)]}</h2><button class="sm off" data-a="bo">Bỏ qua ▶</button>`,
      { bo: mo }
    );
    Snd.play('quake');
    setTimeout(() => tt.screen === 'quay' && !xong && Snd.play('claw'), 700);
    setTimeout(mo, 1700);
  }
  function ketQua(kq, n) {
    const cao = Math.max(...kq.map(k => k.x.bac));
    Snd.play(cao === 3 ? 'win' : cao === 2 ? 'super' : 'giftpop');
    show(
      'ket-qua-gacha',
      `<h2>${nhanXet(kq)}</h2><div class="quas ${n === 1 ? 'mot' : ''}">${kq
        .map(
          ({ x, trung }, i) =>
            `<div class="qua b${x.bac}" style="--m:${BAC[x.bac].mau};animation-delay:${i * 0.07}s"><em>${x.icon}</em><b>${x.ten}</b><small>${trung ? `Trùng! Hoàn ${BAC[x.bac].hoan} 🍬` : n === 1 ? BAC[x.bac].ten : 'MỚI'}</small>${n === 1 ? `<i>${x.binh}</i>` : ''}</div>`
        )
        .join(
          ''
        )}</div><div class="row"><button class="sm off" data-a="b">◀ Về máy</button>${n === 1 ? '<button class="alt" data-a="deo">Đeo luôn</button>' : '<button class="alt" data-a="kho">🎒 Kho đồ</button>'}<button data-a="nua" ${luu.keo < (n === 10 ? GIA10 : GIA) ? 'disabled' : ''}>Quay nữa · còn ${luu.keo} 🍬</button></div>`,
      {
        b: () => may(),
        kho: () => kho(),
        deo: () => {
          luu.deo[m0] = kq[0].x.id;
          ghi();
          kho();
        },
        nua: () => quay(n)
      }
    );
  }
  // ---- kho đồ ----
  function kho(xem) {
    const M = MAY[m0],
      co = luu.co[m0],
      x = tim(m0, xem || luu.deo[m0]);
    show(
      'kho',
      `<h2>🎒 Kho đồ bựa</h2><div class="row">${Object.entries(MAY)
        .map(
          ([k, y]) =>
            `<button class="sm ${k === m0 ? '' : 'off'}" data-a="t" data-k="${k}">${y.icon} ${y.ten} ${luu.co[k].length}/${y.ds.length}</button>`
        )
        .join('')}</div><div class="quas nho">${M.ds
        .map(y => {
          const c = co.includes(y.id),
            on = luu.deo[m0] === y.id;
          return `<button class="qua ${on ? 'on' : ''}" style="--m:${BAC[y.bac].mau}" data-a="d" data-k="${y.id}" ${c ? '' : 'disabled'}><em>${c ? y.icon : '❓'}</em><b>${c ? y.ten : '???'}</b>${on ? '<small>ĐANG ĐEO</small>' : ''}</button>`;
        })
        .join(
          ''
        )}</div><p>${x && co.includes(x.id) ? `<b>${x.ten}</b> (${BAC[x.bac].ten}) · ${x.binh}` : 'Bấm vào món đã có để đeo, bấm lần nữa để tháo.'}</p><div class="row"><button class="sm off" data-a="b">◀ Về máy</button><button class="sm alt" data-a="thu">👀 Ngắm thử</button></div>`,
      {
        t: b => {
          m0 = b.dataset.k;
          kho();
        },
        d: b => {
          const id = b.dataset.k;
          if (luu.deo[m0] === id) delete luu.deo[m0];
          else luu.deo[m0] = id;
          ghi();
          kho(id);
        },
        b: () => may(),
        thu: () => G.GD.profile(G.GD.picks[0], () => kho())
      }
    );
  }

  Object.assign(G.GD, { gacha: () => may(), deoToi, thuongKeo, soKeo: () => luu.keo });
})(window);
