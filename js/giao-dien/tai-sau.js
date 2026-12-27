// Phần chưa cần lúc mở game thì tải khi người chơi mở tới: cốt truyện, máy gacha, cảnh mở quà 3D.
// Mỗi hàm dưới đây là hàm giữ chỗ: tải file xong, file đó ghi đè G.GD bằng hàm thật rồi hàm thật được gọi.
(function (G) {
  const v = new URL(document.currentScript.src).search; // cùng ?v= với các file khác
  let dang = false;

  function nap(ds, xong) {
    if (!ds.length) {
      dang = G.GD.dangNap = false;
      taiMan();
      return xong();
    }
    const t = document.createElement('script');
    t.src = 'js/' + ds[0] + '.js' + v;
    t.dataset.sau = 1; // lỗi thì tự báo ở đây, không tính là thiếu file lúc mở trang
    t.onload = () => nap(ds.slice(1), xong);
    t.onerror = () => {
      t.remove();
      dang = G.GD.dangNap = false;
      taiMan();
      G.GD.note('Chưa tải được, kiểm tra mạng rồi bấm lại.');
      setTimeout(() => G.GD.note(''), 3000);
    };
    document.body.append(t);
  }
  const giuCho = (ten, ds) => {
    const cho = (G.GD[ten] = (...a) => {
      if (dang) return;
      dang = G.GD.dangNap = true; // main.js đừng tắt màn loading
      G.GD.note('');
      taiMan(60, 'Đang tải…');
      nap(ds, () => G.GD[ten] !== cho && G.GD[ten](...a));
    });
  };

  giuCho('gacha', ['ve-3d/mo-qua', 'giao-dien/gacha']);
  const truyen = ['giao-dien/cot-truyen-3', 'giao-dien/cot-truyen'];
  giuCho('keChuyen', truyen);
  giuCho('soTay', truyen);
})(window);
