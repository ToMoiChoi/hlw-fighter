// Kẹo và đồ đang đeo: phần gacha cần ngay khi mở game. Máy quay ở gacha.js, chỉ tải khi mở tới
(function (G) {
  const { tt } = G.GD;
  const { MAY, tim, loc } = G.Bua;

  // Mã quà: { MÃ: số kẹo }, viết hoa không dấu không cách. Mỗi mã dùng một lần trên mỗi máy
  const MA_QUA = { VITVANG: 9999999 };
  const KHOA = 'hlw-gacha';
  // keo: số kẹo, co: { máy: [mã đã có] }, deo: đồ đang đeo, xui: số lượt chưa ra huyền thoại, ngay: ngày bới rác gần nhất, ma: các mã quà đã dùng
  const luu = { keo: 200, co: {}, deo: {}, xui: 0, luot: 0, ngay: '', ma: [] };
  try {
    const d = JSON.parse(localStorage.getItem(KHOA)) || {};
    if (Number.isFinite(d.keo) && d.keo >= 0) luu.keo = Math.floor(d.keo);
    if (typeof d.ngay === 'string') luu.ngay = d.ngay;
    if (Number.isFinite(d.luot)) luu.luot = d.luot;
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

  const dangMoQua = () => tt.screen === 'quay' || tt.screen === 'ket-qua-gacha';

  Object.assign(G.GD, { luuKeo: luu, ghiKeo: ghi, so, MA_QUA, deoToi, thuongKeo, dangMoQua, soKeo: () => luu.keo });
})(window);
