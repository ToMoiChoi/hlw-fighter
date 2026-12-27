// Thành tựu: theo dõi sự kiện trận đấu, thưởng kẹo, mở danh hiệu. Chỉ đọc trận, không đụng luật đánh
(function (G) {
  const { tt, CH, show, home } = G.GD;
  const KHOA = 'hlw-thanh-tuu';
  // [mã, biểu tượng, tên, cách đạt, kẹo thưởng, có mở danh hiệu (mã món trong do-bua.js)]
  const DS = [
    ['thanh', '🏰', 'Tường Thành', 'Đỡ chuẩn 3 lần trong một trận', 40],
    ['luon', '🐟', 'Trơn Như Lươn', 'Gỡ được một cú quật', 30],
    ['lan', '🦁', 'Múa Lân', 'Đánh một chuỗi từ 8 đòn', 50, 't-lan'],
    ['xuoc', '✨', 'Không Xước Da', 'Thắng một hiệp mà còn đầy máu', 80, 't-xuoc'],
    ['p1', '🕵️', 'Thám Tử', 'Qua hết Đi ải Phần 1', 100, 't-p1'],
    ['p2', '😴', 'Ngủ Đủ Giấc', 'Qua hết Đi ải Phần 2', 150, 't-p2'],
    ['p3', '🦷', 'Nha Sĩ', 'Qua hết Đi ải Phần 3', 200, 't-p3'],
    ['basao', '🌟', 'Ba Sao Toàn Tập', 'Lấy 3 sao cả 10 ải của một phần', 300, 't-basao'],
    ['baocat', '🥊', 'Bao Cát', 'Thua 10 trận', 60],
    ['nghien', '🎰', 'Nghiện Gacha', 'Quay đủ 100 lượt', 100],
    ['cudem', '🦉', 'Cú Đêm', 'Đánh xong một trận lúc 0 đến 5 giờ sáng', 30]
  ];
  const luu = { co: {}, thua: 0 };
  try {
    const d = JSON.parse(localStorage.getItem(KHOA)) || {};
    for (const [id] of DS) if (d.co && d.co[id]) luu.co[id] = 1;
    if (Number.isFinite(d.thua)) luu.thua = d.thua;
  } catch (e) {}
  const ghi = () => {
    try {
      localStorage.setItem(KHOA, JSON.stringify(luu));
    } catch (e) {} // trình duyệt chặn lưu thì vẫn chơi được tới khi đóng trang
  };

  // ---- thông báo mở khoá ----
  const hop = document.createElement('div');
  hop.id = 'bao';
  hop.setAttribute('role', 'status');
  document.getElementById('game').append(hop);
  function mo(id) {
    if (luu.co[id]) return;
    const [, icon, ten, , keo] = DS.find(x => x[0] === id);
    luu.co[id] = 1;
    ghi();
    G.GD.luuKeo.keo += keo;
    G.GD.ghiKeo();
    const t = document.createElement('p');
    t.textContent = `${icon} Thành tựu: ${ten} · +${keo} 🍬`;
    hop.append(t);
    // đếm giờ tắt sau khi màn loading đã đóng, kẻo thành tựu nhận bù bị che mất
    const hen = () =>
      document.getElementById('tai').classList.contains('xong') ? setTimeout(() => t.remove(), 4000) : setTimeout(hen, 500);
    hen();
  }

  // ---- theo dõi trận ----
  // mình là bên nào; đấu chung máy, luyện tập, diễn thử thì không tính
  const toi = () => (tt.pf ? -1 : tt.mode === 'net' ? tt.me : tt.mode === 'cpu' || tt.mode === 'leo' ? 0 : -1);
  let chuan = 0; // số lần đỡ chuẩn trong trận này
  function suKien(e) {
    const me = toi();
    // online: sự kiện có thể do đoán trước phím đối thủ rồi bị quay lui, nên chỉ tính kết quả trận (ketThuc)
    if (me < 0 || tt.mode === 'net') return;
    const [loai, i] = e;
    if (loai === 'fight' && tt.st.round === 1) chuan = 0;
    else if (loai === 'parry' && i === me) {
      if (++chuan >= 3) mo('thanh');
    } else if (loai === 'tech' && i === me) mo('luon');
    else if ((loai === 'light' || loai === 'heavy' || loai === 'throw') && i !== me) {
      if (e[5] >= 8) mo('lan'); // i là người trúng đòn, e[5] là số đòn liên tiếp
    } else if ((loai === 'ko' || loai === 'timeup') && i === me) {
      const p = tt.st.p[me];
      if (p.hp >= CH[p.c].hp) mo('xuoc');
    }
  }
  // Qua ải và sao tính từ tiến độ đã lưu, nên ai qua từ trước cũng được nhận
  function soatAi() {
    G.GD.PHAN.forEach((phan, k) => {
      for (let c = 0; c < CH.length; c++) {
        const sao = G.GD.daQua(c, k);
        if (sao.length < phan.ai.length) continue;
        mo('p' + (k + 1));
        if (sao.every(x => x === 3)) mo('basao');
      }
    });
  }
  function ketThuc() {
    const me = toi();
    if (me < 0) return;
    if (tt.st.win === 1 - me) {
      luu.thua++;
      ghi();
      if (luu.thua >= 10) mo('baocat');
    }
    if (new Date().getHours() < 5) mo('cudem');
    soatAi();
  }
  const soatGacha = () => G.GD.luuKeo.luot >= 100 && mo('nghien');

  // ---- màn xem ----
  function thanhTuu() {
    const deo = G.GD.luuKeo.deo;
    show(
      'thanh-tuu',
      `<h2>🏅 Thành tựu · ${DS.filter(x => luu.co[x[0]]).length}/${DS.length}</h2><p>Đỡ chuẩn, gỡ quật, combo và không xước da chỉ tính khi đấu máy hoặc đi ải.</p><div class="tuu">${DS.map(
        ([id, icon, ten, cach, keo, hieu], i) =>
          `<button class="${luu.co[id] ? '' : 'khoa'}" data-a="d" data-i="${i}" ${luu.co[id] && hieu ? '' : 'disabled'}><em>${icon}</em><b>${ten}</b><small>${cach} · ${keo}\u00a0🍬</small>${hieu ? `<i>${luu.co[id] ? (deo.hieu === hieu ? '✔ Đang đeo danh hiệu' : 'Bấm để đeo danh hiệu') : '🔒 Mở kèm danh hiệu'}</i>` : luu.co[id] ? '<i>✔ Đã đạt</i>' : ''}</button>`
      ).join('')}</div><button class="sm off" data-a="b">◀ Trang chính</button>`,
      {
        d: b => {
          const hieu = DS[+b.dataset.i][5];
          if (deo.hieu === hieu) delete deo.hieu;
          else deo.hieu = hieu;
          G.GD.ghiKeo();
          thanhTuu();
        },
        b: () => home()
      }
    );
  }
  soatAi();

  Object.assign(G.GD, { thanhTuu, ttSuKien: suKien, ttKetThuc: ketThuc, ttGacha: soatGacha });
})(window);
