// Chế độ Đi ải: leo 10 ải, thắng mới mở ải sau. Tiến độ lưu trên máy, riêng cho từng võ sĩ
(function (G) {
  const { tt, CH, ui, picks, worn, show, demo, home, pick } = G.GD;

  // do: độ khó của máy (0 Dễ, 1 Vừa, 2 Khó, số lẻ là ở giữa); san: số thứ tự sân trong SAN (chung.js)
  // mac: số thứ tự trang phục (3 = trang phục đặc biệt); no: thanh nộ có sẵn khi vào trận; trum: ải trùm
  const AI = [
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
  ].map(a => ({ ...a, c: CH.findIndex(c => c.id === a.id) }));

  // ---- tiến độ: { mã võ sĩ: [số sao từng ải đã qua] } ----
  const KHOA = 'hlw-di-ai';
  let luu = {};
  try {
    luu = JSON.parse(localStorage.getItem(KHOA)) || {};
  } catch (e) {}
  const daQua = c => {
    const v = luu[CH[c].id];
    return Array.isArray(v) ? v.slice(0, AI.length) : [];
  };
  function ghi(c, n, sao) {
    const v = daQua(c);
    v[n] = Math.max(v[n] || 0, sao);
    luu[CH[c].id] = v;
    try {
      localStorage.setItem(KHOA, JSON.stringify(luu));
    } catch (e) {} // trình duyệt chặn lưu thì vẫn chơi được tới khi đóng trang
  }
  const veSao = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  // Gặp chính mình mà trùng trang phục thì đối thủ đổi sang bộ khác
  const macCua = a =>
    a.c === picks[0] && a.mac === worn(0, a.c) ? (a.mac + 1) % Render.skins(a.c).length : a.mac;

  function banDo(n) {
    const c = picks[0],
      sao = daQua(c),
      moi = Math.min(sao.length, AI.length - 1); // ải xa nhất đang mở
    tt.man = n = Math.min(n === undefined ? moi : n, moi);
    const a = AI[n];
    show(
      'ban-do',
      `<h2>Đi ải · ${CH[c].name}</h2><div class="grid">${AI.map(
        (x, i) =>
          `<button class="card ai ${i === n ? 'a' : ''} ${x.trum ? 'trum' : ''}" data-a="c" data-i="${i}" ${i > moi ? 'disabled' : ''}><canvas width="240" height="200"></canvas><em>${i > moi ? '🔒' : sao[i] ? veSao(sao[i]) : 'MỚI'}</em><span>${x.trum ? '👑 ' : ''}Ải ${i + 1}</span></button>`
      ).join(
        ''
      )}</div><p class="info"><b>Ải ${n + 1}: ${a.ten}</b> · ${a.trum ? 'Trùm' : 'Đối thủ'}: ${CH[a.c].name} (${CH[a.c].tag})${a.no ? `<br>Trùm vào trận với ${a.no}% thanh nộ` : ''}<br>Tổng ${sao.reduce((t, x) => t + x, 0)}/${AI.length * 3} ★ · Thắng 1★ · không thua hiệp nào 2★ · hiệp cuối còn từ nửa máu 3★</p><div class="row"><button class="sm off" data-a="b">◀ Trang chính</button><button class="sm alt" data-a="p">Đổi võ sĩ</button><button class="sm alt" data-a="t">📖 Cốt truyện</button><button data-a="ok">VÀO ẢI ${n + 1} ▶</button></div>`,
      {
        c: b => banDo(+b.dataset.i),
        b: () => home(),
        p: () => pick('leo'),
        t: () => G.GD.soTay(() => banDo(n)),
        ok: () => vaoAi(n)
      }
    );
    ui.querySelectorAll('.card canvas').forEach((cv, i) => Render.portrait(cv, AI[i].c, macCua(AI[i])));
  }
  function vaoAi(n) {
    const a = AI[n],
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
      s = tt.st,
      p = s.p[0],
      thang = s.win === 0,
      cuoi = n === AI.length - 1,
      sao = !thang ? 0 : s.wins[1] ? 1 : p.hp * 2 >= CH[p.c].hp ? 3 : 2;
    // kẹo: lần đầu qua ải hoặc được nhiều sao hơn thì thưởng thêm
    const keo = !thang ? 5 : 10 + sao * 5 + (sao > (daQua(p.c)[n] || 0) ? (AI[n].trum ? 60 : 30) : 0);
    if (thang) ghi(p.c, n, sao);
    const html = `<h1>${!thang ? (s.win < 0 ? 'HOÀ!' : 'THUA ẢI ' + (n + 1)) : cuoi ? 'PHÁ ĐẢO! 🏆' : `QUA ẢI ${n + 1}!`}</h1>${thang ? `<p class="sao">${veSao(sao)}</p>` : ''}<p>${!thang ? 'Phải thắng mới được qua ải. Thử lại nhé!' : cuoi ? `${CH[p.c].name} đã vượt qua cả ${AI.length} ải!` : `Ải tiếp theo: ${AI[n + 1].ten}`}</p>${G.GD.thuongKeo(keo)}<div class="row">${thang && !cuoi ? '<button data-a="n">Ải tiếp ▶</button>' : ''}<button class="${thang ? 'alt' : ''}" data-a="re">Đánh lại</button><button class="off" data-a="m">Bản đồ</button></div>`,
      hien = () =>
        show('result', html, {
          n: () => vaoAi(n + 1),
          re: () => vaoAi(n),
          m: () => veBanDo(thang ? undefined : n)
        });
    // sao và kẹo đã lưu ở trên, tắt trang giữa lúc kể chuyện không mất gì
    if (thang) G.GD.keChuyen(n, 's', hien);
    else hien();
  }
  const tenAi = () => `ẢI ${tt.man + 1}: ${AI[tt.man].ten.toUpperCase()}`;

  Object.assign(G.GD, { AI, daQua, macCua, banDo, vaoAi, veBanDo, ketQuaAi, tenAi });
})(window);
