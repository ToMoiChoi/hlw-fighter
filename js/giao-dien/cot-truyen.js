// Cốt truyện Đi ải: vụ án "Ai trộm Hũ Kẹo?". Lời thoại ở đây, chương thứ n đi với ải thứ n trong di-ai.js
(function (G) {
  const { tt, CH, ui, picks, worn, show } = G.GD;

  // Mỗi câu: [ai nói, lời, hình]. Ai nói: 'ke' người kể, 'ta' võ sĩ của người chơi, 'no' đối thủ. hình: biểu tượng kèm lời kể
  // {ten} tên võ sĩ của người chơi; {mo} {ket} câu riêng của từng võ sĩ, lấy ở GIONG
  const MO_DAU = [
    ['ke', 'Xóm HLW, đêm Halloween. Cả xóm nhịn ăn vặt suốt một năm để gom đầy Hũ Kẹo Vĩnh Cửu.', '🎃'],
    ['ke', 'Đúng nửa đêm, đèn tắt phụt. Đèn sáng lại thì… hũ trống trơn!', '😱'],
    ['ke', 'Trên bàn chỉ còn mẩu giấy: "Ngon lắm, cảm ơn. Ký tên: Kẻ Trộm Kẹo."', '📜'],
    ['ta', '{mo}'],
    ['ke', 'Manh mối đầu tiên: vụn cà rốt rơi thành vệt, dẫn thẳng lên sân thượng…', '🥕']
  ];
  // truoc / sau: trước và sau trận; moi: manh mối ghi vào sổ tay khi thắng
  const CHUONG = [
    {
      truoc: [
        ['no', 'Đứng lại! Vườn của thỏ đó. Giẫm một củ đền một tạ!'],
        ['ta', 'Hũ kẹo đâu? Vụn cà rốt rơi đầy hiện trường kìa!'],
        ['no', 'Thỏ mà ăn kẹo thì sâu hai cái răng cửa à? Muốn hỏi thì đuổi kịp đã!']
      ],
      sau: [
        ['no', 'Hộc… hộc… Thôi, thỏ khai. Đêm qua có cái bóng ôm hũ chạy ngang đây.'],
        ['no', 'Lạ lắm nha: vừa chạy vừa ngáy khò khò!'],
        ['ta', 'Trộm gì mà ngáy? Chắc cậu nghe nhầm.'],
        ['ke', 'Trên hàng rào có vết móng mèo còn mới, dẫn xuống bếp.', '🐾']
      ],
      moi: 'Kẻ trộm vừa chạy vừa ngáy'
    },
    {
      truoc: [
        ['no', 'Meo? Khuya khoắt ai cho vào hang mèo?'],
        ['ta', 'Vết móng trên hàng rào là của cậu. Trả kẹo đây!'],
        ['no', 'Mèo chỉ trộm cá, trộm kẹo mất giá lắm. Lại đây mèo vờn chút nào!']
      ],
      sau: [
        ['no', 'Meo… đau. Mèo gặp kẻ đó rồi. Nó giẫm lên đuôi mèo, còn bảo "con xin lỗi mẹ".'],
        ['no', 'Mà nó cao đúng bằng cậu luôn á.'],
        ['ta', 'Cả xóm ai chẳng cao cỡ này!'],
        ['ke', 'Cạnh cái đuôi bị giẫm có một sợi nơ gói quà.', '🎀']
      ],
      moi: 'Cao đúng bằng {ten}'
    },
    {
      truoc: [
        ['no', 'Hàng về, hàng về! Cậu tới nhận quà hay tới làm quà?'],
        ['ta', 'Sợi nơ này của cậu. Hũ kẹo nằm trong hộp nào?'],
        ['no', 'Bí mật nghề nghiệp! Cứ mở từng hộp đi, hộp nào nổ là sai.']
      ],
      sau: [
        ['no', 'Dừng, dừng! Có người nhờ gói một cái hũ rỗng. Địa chỉ nhận là… nhà cậu.'],
        ['ta', 'Chắc trùng số nhà thôi.'],
        ['no', 'Ừ, trùng cả tên người nhận nữa.'],
        ['ke', 'Người gửi để lại chỗ hẹn: nghĩa địa cuối xóm.', '🪦']
      ],
      moi: 'Gói hàng gửi về nhà {ten}'
    },
    {
      truoc: [
        ['no', '… … …'],
        ['ta', 'Nói gì đi chứ, im vậy ghê quá!'],
        ['no', 'Sổ tử thần ghi: đêm nay, một nghìn viên kẹo đã ra đi. Thanh thản.'],
        ['ta', 'Ai làm? Cho xem sổ!'],
        ['no', 'Thắng đi rồi xem. Cạc.']
      ],
      sau: [
        ['no', 'Cạc… Sổ ghi thế này: "Hung thủ mắt nhắm, miệng nhai."'],
        ['ta', 'Nhắm mắt mà trộm được cả hũ? Cao thủ rồi!'],
        ['no', '… (nhìn {ten} rất lâu) …'],
        ['ke', 'Mắt nhắm suốt ngày thì cả xóm biết ngay một người.', '😴']
      ],
      moi: 'Mắt nhắm, miệng nhai'
    },
    {
      truoc: [
        ['no', 'Zzz… ai đó… tắt đèn giùm…'],
        ['ta', 'Mắt nhắm, miệng nhai. Đúng là cậu rồi!'],
        ['no', 'Đang nhai gối mà… Phá giấc ngủ người ta thì ăn gối nha… Zzz.']
      ],
      sau: [
        ['no', 'Oáp… Đêm qua có người ngủ gật cạnh đây, tự nhiên đứng dậy đi mất.'],
        ['no', 'Cái đó gọi là mộng du. Dân ngủ chuyên nghiệp nhìn là biết.'],
        ['ta', 'Mộng du đi trộm kẹo? Ai mà kỳ cục vậy trời!'],
        ['ke', 'Trong bếp vang lên tiếng rào rạo. Nghe như ai đang nghiền kẹo…', '👂']
      ],
      moi: 'Kẻ trộm bị mộng du'
    },
    {
      truoc: [
        ['no', 'Rào rạo, rào rạo. Ai gọi cối đá đó?'],
        ['ta', 'Cậu đang nghiền kẹo để phi tang!'],
        ['no', 'Nghiền cà phê chứ. Mà còn thiếu một muỗng, bỏ cậu vào là vừa ly!']
      ],
      sau: [
        ['no', 'Ui, lệch cả cối. Đêm qua có người nhắn vào nhóm xóm: "măm măm măm".'],
        ['no', 'Đã xem, không trả lời. Mà… số đó là số của cậu.'],
        ['ta', 'Chắc bị hack! Chắc chắn là bị hack!'],
        ['ke', 'Tin nhắn kèm một tấm ảnh mờ: dải ruy băng bay trên sân thượng.', '📱']
      ],
      moi: 'Tin nhắn "măm măm măm" gửi từ máy {ten}'
    },
    {
      truoc: [
        ['no', 'Xin chào khán giả duy nhất của đêm diễn!'],
        ['ta', 'Trong ảnh có ruy băng của cậu. Giải thích đi!'],
        ['no', 'Đẹp thì phải lên ảnh chứ sao. Vé vào cửa là một trận đấu, mời lên sân khấu!']
      ],
      sau: [
        ['no', 'Vỗ tay đi chứ! À, đêm qua có người nhảy lên sân khấu, miệng dính đầy đường.'],
        ['no', 'Nhảy dở kinh khủng. Mà cái mặt thì… quen lắm.'],
        ['ta', 'Người giống người thôi. Sao nhìn mình ghê vậy?'],
        ['ke', 'Trên ruy băng còn dính nước miếng. Phải tìm người biết xét nghiệm!', '🧪']
      ],
      moi: 'Miệng dính đầy đường, nhảy rất dở'
    },
    {
      truoc: [
        ['no', 'Mẫu vật tự đi tới phòng thí nghiệm. Đúng như tính toán.'],
        ['ta', 'Xét nghiệm giùm chỗ nước miếng này với!'],
        ['no', 'Được. Nhưng đồ án còn thiếu số liệu va đập. Cậu là vật va đập.']
      ],
      sau: [
        ['no', 'Có kết quả. Nước miếng trên hũ kẹo trùng 99,9% với…'],
        ['no', '… Thôi, cậu lên hỏi Băng Thần đi. Đồ án này không dám ký tên.'],
        ['ta', 'Trùng với ai?! Sao ai cũng nhìn mình kiểu đó?'],
        ['ke', 'Hồ sơ đã chuyển lên Ngai Vàng Băng Giá, nơi ướp lạnh mọi bí mật của xóm.', '🧊']
      ],
      moi: 'Nước miếng trùng 99,9% với… (chữ bị nhoè)'
    },
    {
      truoc: [
        ['no', 'Hãy quỳ xuống trước Băng Thần. Hoặc ngồi cũng được, mà ghế lạnh lắm.'],
        ['ta', 'Đưa kết quả xét nghiệm đây!'],
        ['no', 'Sự thật này còn lạnh hơn băng. Để xem cậu có chịu nổi không.']
      ],
      sau: [
        ['no', 'Hoà bình nhé… Muốn biết sự thật thì xem camera của Rồng, trong hang lửa.'],
        ['no', 'Dù thấy gì đi nữa thì nhớ là cả xóm vẫn quý cậu.'],
        ['ta', 'Sao nghe như sắp chia tay vậy?'],
        ['ke', 'Cuối đường, hang rồng đỏ rực. Camera an ninh nháy đèn từng nhịp…', '📹']
      ],
      moi: 'Camera của Rồng đã quay được tất cả'
    },
    {
      truoc: [
        ['no', 'Rồng canh kho kẹo nghìn năm. Mất một viên cũng biết, huống gì một hũ.'],
        ['ta', 'Có camera mà không nói sớm! Kẻ trộm là ai?'],
        ['no', 'Bước qua cây gậy này đã, rồi rồng bật cho xem. Có cả bỏng ngô!']
      ],
      sau: [
        ['no', 'Rồng thua rồi. Ngồi xuống đi, sắp tới đoạn hay.'],
        ['ke', 'Màn hình sáng lên. 0 giờ đêm. Một bóng người mắt nhắm nghiền ôm hũ kẹo, vừa nhai vừa ngáy…', '📺'],
        ['ke', 'Bóng người quay mặt lại. Đó là… {ten}!!!', '🫵'],
        ['ta', '{ket}'],
        ['no', 'Mộng du ăn sạch kẹo, rồi đi đánh cả xóm để tìm thủ phạm. Rồng phục cậu thật.'],
        ['ke', 'Cả xóm cười lăn. {ten} bị phạt đi xin kẹo đền, và hũ kẹo từ nay có thêm ổ khoá.', '🔒'],
        ['ke', 'HẾT. À mà khoan… sáng hôm sau, cái ổ khoá cũng biến mất.', '👀']
      ],
      moi: 'Thủ phạm chính là {ten}!!!'
    }
  ];
  // mo: câu nói lúc phát hiện mất kẹo; ket: lúc biết mình là thủ phạm
  const GIONG = {
    daxay: { mo: 'Kẻ nào làm thì ra đây, cối này nghiền hết!', ket: 'Hèn gì sáng nay cối toàn mùi dâu… Tin này xin phép đã xem, không trả lời.' },
    vit: { mo: '… … … (nhưng ánh mắt nói lên tất cả)', ket: '… … … Cạc.' },
    nhatminh: { mo: 'Thỏ sẽ bắt được nó trước khi nó kịp nuốt!', ket: 'Vậy ra bữa giờ thỏ tự rượt đuôi mình à?!' },
    namtuan: { mo: 'Xác suất phá án là 100%. Sai số không đáng kể.', ket: 'Sai số… hoá ra đáng kể.' },
    moon: { mo: 'Hoà bình nhé! Nhưng kẹo thì phải trả.', ket: 'Hoà bình nhé… mọi người… bỏ cái dép xuống đã…' },
    tiendao: { mo: 'Kẻ trộm sẽ bay ra khỏi sân. Theo nghĩa đen.', ket: 'Cú này tự đánh bay mình ra khỏi sân luôn rồi.' },
    linhdau: { mo: 'Meo! Dám trộm kẹo trước mặt mèo à?', ket: 'Meo… mèo mà mộng du thì tính là mèo vô tội nha!' },
    pe: { mo: 'Một vở kịch trinh thám! Vai chính là của mình!', ket: 'Một cú bẻ lái! Diễn cả hai vai mà mình không hay!' },
    urin: { mo: 'Mình sẽ tặng kẻ trộm một món quà. Loại có lò xo.', ket: 'Bất ngờ chưa! Mình tự gài bẫy mình luôn…' },
    den: { mo: 'Oáp… phá án nhanh rồi còn về ngủ.', ket: 'Biết ngay mà… ngủ nhiều quá cũng có tội… Zzz.' }
  };

  // ---- đã xem tới đâu: { mã võ sĩ: [mã cảnh] }, cảnh 't3' là trước ải 3, 's3' là sau ải 3 (đếm từ 0) ----
  const KHOA = 'hlw-truyen';
  let xem = {};
  try {
    xem = JSON.parse(localStorage.getItem(KHOA)) || {};
  } catch (e) {}
  const daXem = c => (Array.isArray(xem[CH[c].id]) ? xem[CH[c].id] : []);
  function ghi(c, ma) {
    if (daXem(c).includes(ma)) return;
    xem[CH[c].id] = [...daXem(c), ma];
    try {
      localStorage.setItem(KHOA, JSON.stringify(xem));
    } catch (e) {}
  }

  const dien = (t, c) =>
    t.replace(/\{(\w+)\}/g, (_, k) => (k === 'ten' ? CH[c].name : GIONG[CH[c].id][k]));
  // Lời thoại của một cảnh, thêm câu dẫn khi võ sĩ gặp đúng bản sao của mình
  function canh(n, luc) {
    const a = G.GD.AI[n],
      K = CHUONG[n];
    if (luc === 's') return K.sau;
    return [
      ...(n ? [] : MO_DAU),
      ...(a.c === picks[0] ? [['ke', 'Khoan đã… sao kẻ này giống hệt {ten}?!', '👯']] : []),
      ...K.truoc
    ];
  }

  // ---- màn thoại ----
  const cham = matchMedia('(prefers-reduced-motion: reduce)');
  let tiep = null, // bấm để sang câu kế
    bo = null; // bỏ qua cả cảnh
  function thoai(n, ds, xong) {
    const a = G.GD.AI[n],
      c = picks[0],
      sao = a.c === c;
    let i = -1,
      dem = 0; // đồng hồ gõ chữ
    show(
      'truyen',
      `<p class="tua">Chương ${n + 1} · ${a.ten}</p><button class="sm off bo" data-a="bo">Bỏ qua ▶▶</button><div class="khung" data-a="tiep"><canvas class="ta" width="240" height="200"></canvas><div class="noi"><b></b><p aria-live="polite"></p></div><canvas class="no" width="240" height="200"></canvas><em></em><i>▼</i></div>`,
      { bo: () => bo(), tiep: () => tiep() }
    );
    const scr = ui.firstChild,
      hop = scr.querySelector('.khung'),
      ten = scr.querySelector('.noi b'),
      loi = scr.querySelector('.noi p'),
      hinh = scr.querySelector('.khung em');
    scr.classList.add('truyen');
    Render.portrait(scr.querySelector('.ta'), c, worn(0, c));
    Render.portrait(scr.querySelector('.no'), a.c, G.GD.macCua(a));
    const dung = () => {
      clearInterval(dem);
      dem = 0;
      loi.querySelectorAll('span').forEach(s => (s.className = ''));
      hop.classList.add('het');
    };
    bo = () => {
      clearInterval(dem);
      tiep = bo = null;
      xong();
    };
    tiep = () => {
      if (dem) return dung(); // đang gõ dở thì hiện hết câu
      if (++i >= ds.length) return bo();
      const [ai, chu, bt] = ds[i];
      hop.className = 'khung ' + ai;
      ten.textContent = ai === 'ta' ? CH[c].name : ai === 'no' ? (sao ? 'Bản sao ' : '') + CH[a.c].name : '';
      hinh.textContent = bt || '';
      // chữ có sẵn trong trang (khung không giật, máy đọc màn hình đọc được cả câu), chỉ hiện dần từng chữ
      loi.replaceChildren(
        ...Array.from(dien(chu, c), k => Object.assign(document.createElement('span'), { className: 'an', textContent: k }))
      );
      if (cham.matches) return dung();
      let k = 0;
      dem = setInterval(() => {
        if (!loi.isConnected) return clearInterval(dem); // đã rời màn này
        if (k >= loi.children.length) return dung();
        if (k % 3 === 0) Snd.play('noi');
        loi.children[k++].className = '';
      }, 24);
    };
    tiep();
  }
  addEventListener('keydown', e => {
    if (tt.screen !== 'truyen' || !tiep || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape') {
      if (!e.repeat) bo();
    } else if (['Space', 'Enter', G.GD.phimCua(0, 'P'), G.GD.phimCua(1, 'P')].includes(e.code)) {
      e.preventDefault(); // không để phím bấm luôn vào nút đang được chọn
      if (!e.repeat) tiep();
    }
  });

  // Diễn cảnh 't' (trước) hoặc 's' (sau) của ải n nếu võ sĩ này chưa xem, rồi gọi xong
  function keChuyen(n, luc, xong) {
    const c = picks[0],
      ma = luc + n;
    if (daXem(c).includes(ma)) return xong();
    thoai(n, canh(n, luc), () => {
      ghi(c, ma);
      xong();
    });
  }

  // ---- sổ tay phá án: manh mối đã có, bấm để xem lại chương ----
  function soTay(back) {
    const c = picks[0],
      qua = G.GD.daQua(c).length;
    show(
      'so-tay',
      `<h2>📖 Ai trộm Hũ Kẹo?</h2><div class="sotay">${G.GD.AI.map((a, i) =>
        i < qua
          ? `<button class="sm alt" data-a="x" data-i="${i}"><b>${i + 1}. ${a.ten}</b><small>🔎 ${dien(CHUONG[i].moi, c)}</small></button>`
          : `<button class="sm off" disabled><b>${i + 1}. ${i === qua ? a.ten : '???'}</b><small>${i === qua ? 'Thắng ải này để có manh mối' : 'Chưa mở'}</small></button>`
      ).join(
        ''
      )}</div><p>Bấm vào chương đã qua để xem lại. Manh mối của ${CH[c].name}: ${qua}/${CHUONG.length}</p><button class="sm off" data-a="b">◀ Bản đồ</button>`,
      {
        x: b => {
          const n = +b.dataset.i;
          thoai(n, [...canh(n, 't'), ['ke', '— Sau trận đấu —', '🥊'], ...canh(n, 's')], () => soTay(back));
        },
        b: back
      }
    );
  }

  Object.assign(G.GD, { keChuyen, soTay, CHUONG, GIONG });
})(window);
