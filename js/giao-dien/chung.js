// Giao diện: trạng thái chung của trò chơi và hàm mở màn hình
(function (G) {
  G.GD = {};

  const { IN, CH } = Sim,
    $ = q => document.querySelector(q),
    ui = $('#ui'),
    ctx = $('#cv').getContext('2d');
  // Trạng thái chung của trò chơi, mọi file giao-dien và main.js cùng đọc và sửa
  const tt = {
    mode: 'demo', // demo | cpu | leo (đi ải) | two | train | net
    st: null, // trận đang chạy, xem create() trong luat/trang-thai.js
    screen: '', // tên màn hình đang mở, rỗng là đang đánh
    paused: false,
    over: 0, // đã hiện màn kết quả chưa
    ai: [], // máy chơi của hai bên
    stageNo: 0, // số thứ tự sân trong SAN
    phan: 0, // đi ải: phần truyện đang chơi, tính từ 0
    man: 0, // đi ải: ải đang chọn, tính từ 0
    diff: 1, // độ khó: 0 Dễ, 1 Vừa, 2 Khó
    press: [0, 0], // phím vừa bấm giữa hai khung hình
    tDir: 0, // hướng đang giữ trên cần cảm ứng
    pf: null, // màn hồ sơ võ sĩ đang mở
    act: null, // đòn đang diễn trong màn hồ sơ
    room: null, // phòng online
    sess: null, // trận online
    me: 0, // online: mình là bên 0 hay 1
    peer: null, // online: trạng thái phòng chờ của đối thủ
    lobIv: 0, // online: đồng hồ gửi trạng thái phòng chờ
    startMsg: null // online: tin bắt đầu trận, gửi lại khi đối thủ chưa nhận
  };
  const SAN = ['Căn bếp', 'Sân thượng', 'Nghĩa địa', 'Hang rồng lửa']; // hình vẽ ở san.js của ve-2d và ve-3d
  const picks = [4, 1], // võ sĩ đang chọn của hai bên
    wear = [{}, {}]; // trang phục đang chọn của từng người, theo võ sĩ

  const coarse = matchMedia('(pointer:coarse)').matches;

  const NC = CH.length,
    worn = (k, c) => wear[k][c] || 0,
    swap = (k, c) => {
      wear[k][c] = (worn(k, c) + 1) % Render.skins(c).length;
    }; // wear: trang phục đang chọn của từng người, theo võ sĩ
  const wearBtn = (k, c) => `<button class="sm alt" data-a="w">👕 ${Render.skins(c)[worn(k, c)]}</button>`;

  // ---- giao diện ----
  function show(name, html, acts) {
    tt.screen = name;
    ui.innerHTML = html ? `<div class="scr">${html}</div>` : '';
    ui.querySelectorAll('[data-a]').forEach(
      b =>
        (b.onclick = () => {
          Snd.play('click');
          acts[b.dataset.a](b);
        })
    );
    document.body.dataset.man = name; // css/ xếp sân đấu theo màn đang mở
    G.GD.hienNut();
    $('#bPause').hidden = !!html || tt.mode === 'demo';
    if (!html) document.activeElement.blur();
  }
  const note = t => {
    const n = $('#net');
    n.hidden = !t;
    if (t && n.textContent !== t) n.textContent = t;
  };

  Object.assign(G.GD, { tt, SAN, IN, CH, $, ui, ctx, picks, NC, worn, swap, wearBtn, coarse, show, note });
})(window);
