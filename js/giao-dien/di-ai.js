// Chế độ Đi ải: ba phần truyện, mỗi phần 10 ải, thắng mới mở ải sau. Tiến độ lưu trên máy, riêng cho từng võ sĩ
(function (G) {
  const { tt, CH, ui, picks, worn, show, demo, home, pick } = G.GD;

  // do: độ khó của máy (0 Dễ, 1 Vừa, 2 Khó, số lẻ là ở giữa); san: số thứ tự sân trong SAN (chung.js)
  // mac: số thứ tự trang phục (3 = trang phục đặc biệt); no: thanh nộ có sẵn khi vào trận; trum: ải trùm
  // id 'toi': đối thủ là bản mộng du của chính võ sĩ người chơi đang chọn
  const PHAN1 = [
    { ten: 'Vườn Cà Rốt', id: 'nhatminh', do: 0, san: 1, mac: 1 },
    { ten: 'Hang Mèo Hoang', id: 'linhdau', do: 0.25, san: 0, mac: 1 },
    { ten: 'Kho Quà Bí Ẩn', id: 'urin', do: 0.5, san: 0, mac: 2 },
    { ten: 'Nghĩa Địa Bóng Ma', id: 'vit', do: 0.75, san: 2, mac: 3 },
    { ten: 'Đêm Mất Ngủ', id: 'den', do: 1, san: 0, mac: 1 },
    { ten: 'Cối Đá Nghìn Cân', id: 'daxay', do: 1.25, san: 0, mac: 0 },
    { ten: 'Mê Cung Ruy Băng', id: 'pe', do: 1.5, san: 1, mac: 2 },
    { ten: 'Phòng Thí Nghiệm', id: 'namtuan', do: 1.7, san: 0, mac: 3, no: 50, trum: 1 },
    { ten: 'Ngai Vàng Băng Giá', id: 'moon', do: 1.85, san: 1, mac: 3, no: 50, trum: 1 },
    { ten: 'Hang Rồng Lửa', id: 'tiendao', do: 2, san: 3, mac: 3, no: 100, trum: 1 }
  ];
  const PHAN2 = [
    { ten: 'Bưu Cục Nửa Đêm', id: 'urin', do: 0.6, san: 0, mac: 1 },
    { ten: 'Đường Trượt Cỏ', id: 'nhatminh', do: 0.8, san: 1, mac: 2 },
    { ten: 'Dạ Tiệc Nơ Hồng', id: 'pe', do: 1, san: 1, mac: 1 },
    { ten: 'Mái Nhà Mèo Rơi', id: 'linhdau', do: 1.2, san: 2, mac: 2 },
    { ten: 'Ga Tàu Cối Đá', id: 'daxay', do: 1.35, san: 0, mac: 1 },
    { ten: 'Lò Điện Cao Thế', id: 'namtuan', do: 1.5, san: 3, mac: 3, no: 30 },
    { ten: 'Sân Bóng Lửa', id: 'tiendao', do: 1.65, san: 3, mac: 3, no: 30 },
    { ten: 'Đêm Trăng Vỡ', id: 'moon', do: 1.8, san: 1, mac: 3, no: 50, trum: 1 },
    { ten: 'Cổng Giấc Mơ', id: 'den', do: 1.9, san: 0, mac: 2, no: 50, trum: 1 },
    { ten: 'Bên Kia Giấc Ngủ', id: 'toi', do: 2, san: 2, mac: 1, no: 100, trum: 1 }
  ];
  // vai: tên hiện thay cho tên võ sĩ (đối thủ đội lốt nhân vật khác)
  const PHAN3 = [
    { ten: 'Miệng Hũ', id: 'teo', do: 1, san: 0, mac: 1 },
    { ten: 'Quán Trà Đáy Hũ', id: 'cobay', do: 1.15, san: 0, mac: 1 },
    { ten: 'Sông Si-rô', id: 'daxay', do: 1.3, san: 1, mac: 2 },
    { ten: 'Rừng Kẹo Mút', id: 'linhdau', do: 1.4, san: 2, mac: 2 },
    { ten: 'Chợ Đồ Ngọt', id: 'urin', do: 1.5, san: 1, mac: 3 },
    { ten: 'Hang Sô-cô-la', id: 'vit', do: 1.6, san: 3, mac: 2 },
    { ten: 'Xưởng Đường', id: 'namtuan', do: 1.7, san: 0, mac: 2, no: 30 },
    { ten: 'Vườn Kẹo Bông', id: 'pe', do: 1.8, san: 1, mac: 3, no: 50, trum: 1 },
    { ten: 'Cổng Men Răng', id: 'moon', do: 1.9, san: 2, mac: 2, no: 70, trum: 1 },
    { ten: 'Ngai Sâu Răng', id: 'tiendao', do: 2, san: 3, mac: 3, no: 100, trum: 1, vai: 'Vua Sâu Răng' }
  ];
  // khoa: nơi lưu tiến độ trên máy
  const PHAN = [
    { ten: 'Ai trộm Hũ Kẹo?', khoa: 'hlw-di-ai', ai: PHAN1 },
    { ten: 'Bí Kíp Thất Truyền', khoa: 'hlw-di-ai-2', ai: PHAN2 },
    { ten: 'Trong Hũ Kẹo', khoa: 'hlw-di-ai-3', ai: PHAN3 }
  ];
  for (const x of PHAN)
    for (const a of x.ai) {
      if (a.id === 'toi') Object.defineProperty(a, 'c', { get: () => picks[0] });
      else a.c = CH.findIndex(c => c.id === a.id);
    }
  const dsAi = () => PHAN[tt.phan].ai;

  // ---- tiến độ: { mã võ sĩ: [số sao từng ải đã qua] } ----
  const luu = PHAN.map(x => {
    try {
      return JSON.parse(localStorage.getItem(x.khoa)) || {};
    } catch (e) {
      return {};
    }
  });
  const daQua = (c, phan = tt.phan) => {
    const v = luu[phan][CH[c].id];
    return Array.isArray(v) ? v.slice(0, PHAN[phan].ai.length) : [];
  };
  function ghi(c, n, sao) {
    const v = daQua(c);
    v[n] = Math.max(v[n] || 0, sao);
    luu[tt.phan][CH[c].id] = v;
    try {
      localStorage.setItem(PHAN[tt.phan].khoa, JSON.stringify(luu[tt.phan]));
    } catch (e) {} // trình duyệt chặn lưu thì vẫn chơi được tới khi đóng trang
  }
  const veSao = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  // Gặp chính mình mà trùng trang phục thì đối thủ đổi sang bộ khác
  const macCua = a =>
    a.c === picks[0] && a.mac === worn(0, a.c) ? (a.mac + 1) % Render.skins(a.c).length : a.mac;

  function banDo(n) {
    const c = picks[0],
      AI = dsAi(),
      sao = daQua(c),
      moi = Math.min(sao.length, AI.length - 1); // ải xa nhất đang mở
    tt.man = n = Math.min(n === undefined ? moi : n, moi);
    const a = AI[n],
      kia = (tt.phan + 1) % PHAN.length, // nút đổi phần đi vòng 1 → 2 → 3 → 1
      loTruyen = kia && daQua(c, kia - 1).length < PHAN[kia - 1].ai.length; // chưa xong phần trước thì nhắc
    show(
      'ban-do',
      `<h2>Phần ${tt.phan + 1}: ${PHAN[tt.phan].ten} · ${CH[c].name}</h2><div class="grid">${AI.map(
        (x, i) =>
          `<button class="card ai ${i === n ? 'a' : ''} ${x.trum ? 'trum' : ''}" data-a="c" data-i="${i}" ${i > moi ? 'disabled' : ''}><canvas width="240" height="200"></canvas><em>${i > moi ? '🔒' : sao[i] ? veSao(sao[i]) : 'MỚI'}</em><span>${x.trum ? '👑 ' : ''}Ải ${i + 1}</span></button>`
      ).join(
        ''
      )}</div><p class="info"><b>Ải ${n + 1}: ${a.ten}</b> · ${a.trum ? 'Trùm' : 'Đối thủ'}: ${tenNo(a)} (${CH[a.c].tag})${a.no ? `<br>Trùm vào trận với ${a.no}% thanh nộ` : ''}<br>Tổng ${sao.reduce((t, x) => t + x, 0)}/${AI.length * 3} ★ · Thắng 1★ · không thua hiệp nào 2★ · hiệp cuối còn từ nửa máu 3★</p><div class="row"><button class="sm off" data-a="b">◀ Trang chính</button><button class="sm alt" data-a="p">Đổi võ sĩ</button><button class="sm alt" data-a="t">📖 Cốt truyện</button><button class="sm ${kia ? '' : 'alt'}" data-a="f">${kia ? `📜 Phần ${kia + 1}${loTruyen ? ' (lộ kết phần trước)' : ''}` : '🎃 Phần 1'}</button><button data-a="ok">VÀO ẢI ${n + 1} ▶</button></div>`,
      {
        c: b => banDo(+b.dataset.i),
        b: () => home(),
        p: () => pick('leo'),
        t: () => G.GD.soTay(() => banDo(n)),
        f: () => doiPhan(kia),
        ok: () => vaoAi(n)
      }
    );
    ui.querySelectorAll('.card canvas').forEach((cv, i) => Render.portrait(cv, AI[i].c, macCua(AI[i])));
  }
  // Tên đối thủ của một ải
  const tenNo = a => a.vai || CH[a.c].name + (a.id === 'toi' ? ' Mộng Du' : '');
  function doiPhan(k) {
    tt.phan = k;
    banDo();
  }
  function vaoAi(n) {
    const a = dsAi()[n],
      c = picks[0];
    tt.man = n;
    tt.mode = 'leo';
    tt.stageNo = a.san;
    tt.st = Sim.create(c, a.c);
    tt.st.p[1].meter = a.no || 0;
    Render.dress(worn(0, c), macCua(a), G.GD.deoToi());
    tt.ai = [null, makeAI(1, a.do)];
    tt.paused = true; // hai võ sĩ đứng chờ trong lúc kể chuyện
    tt.over = 0;
    Render.reset();
    G.GD.keChuyen(n, 't', () => {
      tt.paused = false;
      tt.press = [0, 0];
      show('');
    });
  }
  // Rời trận về bản đồ
  function veBanDo(n) {
    tt.paused = false;
    demo();
    banDo(n);
  }
  function ketQuaAi() {
    const n = tt.man,
      AI = dsAi(),
      s = tt.st,
      p = s.p[0],
      thang = s.win === 0,
      cuoi = n === AI.length - 1,
      sao = !thang ? 0 : s.wins[1] ? 1 : p.hp * 2 >= CH[p.c].hp ? 3 : 2;
    // kẹo: lần đầu qua ải hoặc được nhiều sao hơn thì thưởng thêm
    const keo = !thang ? 5 : 10 + sao * 5 + (sao > (daQua(p.c)[n] || 0) ? (AI[n].trum ? 60 : 30) : 0);
    if (thang) ghi(p.c, n, sao);
    const html = `<h1>${!thang ? (s.win < 0 ? 'HOÀ!' : 'THUA ẢI ' + (n + 1)) : cuoi ? 'PHÁ ĐẢO! 🏆' : `QUA ẢI ${n + 1}!`}</h1>${thang ? `<p class="sao">${veSao(sao)}</p>` : ''}<p>${!thang ? 'Phải thắng mới được qua ải. Thử lại nhé!' : cuoi ? `${CH[p.c].name} đã vượt qua cả ${AI.length} ải của Phần ${tt.phan + 1}!` : `Ải tiếp theo: ${AI[n + 1].ten}`}</p>${G.GD.thuongKeo(keo)}<div class="row">${thang && !cuoi ? '<button data-a="n">Ải tiếp ▶</button>' : ''}${thang && cuoi && tt.phan < PHAN.length - 1 ? `<button data-a="f">Sang Phần ${tt.phan + 2} ▶</button>` : ''}<button class="${thang ? 'alt' : ''}" data-a="re">Đánh lại</button><button class="off" data-a="m">Bản đồ</button></div>`,
      hien = () =>
        show('result', html, {
          n: () => vaoAi(n + 1),
          f: () => {
            tt.phan++;
            veBanDo();
          },
          re: () => vaoAi(n),
          m: () => veBanDo(thang ? undefined : n)
        });
    // sao và kẹo đã lưu ở trên, tắt trang giữa lúc kể chuyện không mất gì
    if (thang) G.GD.keChuyen(n, 's', hien);
    else hien();
  }
  const tenAi = () => `ẢI ${tt.man + 1}: ${dsAi()[tt.man].ten.toUpperCase()}`;

  const vaiAi = () => dsAi()[tt.man].vai;

  Object.assign(G.GD, { vaiAi, PHAN, dsAi, tenNo, daQua, macCua, banDo, vaoAi, veBanDo, ketQuaAi, tenAi });
})(window);
