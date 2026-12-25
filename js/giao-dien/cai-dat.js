// Màn Cài đặt: đổi phím điều khiển của hai người chơi. Bộ phím và việc lưu nằm ở phim.js
(function (G) {
  const { tt, show, tenMa, phimCua, doiPhim, phimGoc } = G.GD;

  const VIEC = [
    ['L', 'Sang trái'], ['R', 'Sang phải'], ['U', 'Nhảy'], ['D', 'Ngồi'], ['P', 'Đấm'], ['K', 'Đá'],
    ['S', 'Chiêu'], ['X', 'Siêu chiêu']
  ];
  const tenViec = a => VIEC.find(v => v[0] === a)[1];
  let cho = null, // ô đang chờ bấm phím mới: [người chơi, việc]
    ve = null; // quay lại màn trước

  function caiDat(back) {
    ve = back;
    cho = null;
    hien();
  }
  function hien(tin) {
    const o = (k, a) => {
      const doi = cho && cho[0] === k && cho[1] === a;
      return `<td><button class="sm ${doi ? 'doi' : 'alt'}" data-a="o" data-k="${k}" data-v="${a}" aria-label="${tenViec(a)}, người chơi ${k + 1}">${doi ? 'Bấm phím…' : tenMa(phimCua(k, a))}</button></td>`;
    };
    show(
      'caidat',
      `<h2>Cài đặt phím</h2><table class="phim"><tr><th></th><th>Người chơi 1</th><th>Người chơi 2</th></tr>${VIEC.map(([a, t]) => `<tr><td>${t}</td>${o(0, a)}${o(1, a)}</tr>`).join('')}</table><p role="status">${tin || (cho ? 'Bấm phím muốn dùng, hoặc Esc để thôi.' : 'Bấm vào một ô rồi bấm phím mới. Chơi một mình thì dùng bộ phím nào cũng được.')}</p><div class="row"><button class="alt" data-a="goc">↺ Về phím gốc</button><button data-a="b">Xong</button></div>`,
      {
        o: b => {
          cho = [+b.dataset.k, b.dataset.v];
          hien();
        },
        goc: () => {
          phimGoc();
          cho = null;
          hien('Đã trả cả hai bộ phím về như ban đầu.');
        },
        b: () => ve()
      }
    );
  }
  // phim.js gọi khi có phím bấm lúc màn này đang mở
  function phimCaiDat(e) {
    if (e.code === 'Escape') {
      if (e.repeat) return;
      if (!cho) return ve();
      cho = null;
      return hien();
    }
    if (!cho) return;
    e.preventDefault();
    if (e.repeat) return;
    const [k, a] = cho,
      kq = doiPhim(k, a, e.code);
    if (!kq) return hien('Không dùng được phím này. Hãy bấm phím khác, hoặc Esc để thôi.');
    cho = null;
    hien(
      `Đã đổi ${tenViec(a)} sang phím <b>${tenMa(e.code)}</b>.` +
        (kq.doi ? ` Phím này đang là ${tenViec(kq.doi[1])} của người chơi ${kq.doi[0] + 1} nên hai ô đổi chỗ cho nhau.` : '') +
        (kq.luu ? '' : ' Trình duyệt không cho lưu nên tắt trang là mất.')
    );
  }

  Object.assign(G.GD, { caiDat, phimCaiDat });
})(window);
