// Đồ bựa quay từ gacha. Chỉ để làm trò: không đụng luật đánh, không tăng sức mạnh
// Mỗi món: [mã, biểu tượng, tên, bậc 0-3, lời bình]. Mã lưu trên máy người chơi và gửi qua mạng nên đừng đổi mã đã có
(function (G) {
  const BAC = [
    { ten: 'Thường thôi', ti: 60, mau: '#b9b3c9', hoan: 5 },
    { ten: 'Hiếm phết', ti: 27, mau: '#5ab4ff', hoan: 10 },
    { ten: 'Cực bựa', ti: 10, mau: '#d47bff', hoan: 20 },
    { ten: 'HUYỀN THOẠI BỰA', ti: 3, mau: '#ffd83d', hoan: 60 }
  ]; // ti: tỉ lệ %, hoan: kẹo trả lại khi trùng
  // Bốn loại đồ, mỗi loại đeo được một món. Tất cả ra chung từ một máy quay
  const MAY = {
    // Đồ đội đầu: khối 3D ở ve-3d/do-bua.js theo mã
    doi: {
      ten: 'Đội đầu', icon: '🧢',
      ds: [
        ['dep', '🩴', 'Dép Tổ Ong Gia Truyền', 0, 'Mẹ ném trúng từ năm lớp 3, giờ vẫn chưa rơi.'],
        ['coc', '🚧', 'Cọc Tiêu Đi Lạc', 0, 'Khu vực đang thi công não.'],
        ['thung', '📦', 'Thùng Hàng Hoàn', 0, 'Shipper gọi 7 cuộc không nghe máy.'],
        ['nonla', '👒', 'Nón Lá Tốc Độ', 0, 'Che nắng, che mưa, không che được nhục.'],
        ['mi', '🍜', 'Tô Mì Cuối Tháng', 1, 'Còn nóng. Đừng gật đầu.'],
        ['banhmi', '🥖', 'Bánh Mì Không', 1, 'Không gì cả. Đúng nghĩa đen.'],
        ['quan', '🩳', 'Quần Đùi Hoa', 1, 'Đội ngược cho thoáng.'],
        ['ga', '🐔', 'Gà Mái Ấp Trứng', 2, 'Nó tưởng tóc bạn là ổ.'],
        ['noi', '🍚', 'Nồi Cơm Điện', 2, 'Quên bấm nút nấu.'],
        ['quat', '🌀', 'Chong Chóng Tre', 2, 'Quay tít mà chẳng bay được.'],
        ['phan', '💩', 'Vương Miện Tự Nhiên', 3, 'Bồ câu tặng. Miễn đổi trả.'],
        ['boncau', '🚽', 'Ngai Vàng Di Động', 3, 'Ngồi thì gọi là ngai, đội thì gọi là nghiệp.']
      ]
    },
    // Vật bay quanh người: vẽ bằng chính biểu tượng
    bay: {
      ten: 'Bay quanh', icon: '🛸',
      ds: [
        ['ram', '💨', 'Mùi Bí Ẩn', 0, 'Ai cũng ngửi thấy, không ai nhận.'],
        ['tat', '🧦', 'Tất Ba Ngày', 0, 'Đứng được một mình rồi.'],
        ['giay', '🧻', 'Giấy Hộ Mệnh', 0, 'Lúc cần thì không có.'],
        ['ca', '🐟', 'Cá Ươn', 1, 'Không ăn muối.'],
        ['hanh', '🧅', 'Hành Bay', 1, 'Trận này bạn sẽ được hành.'],
        ['deadline', '⏰', 'Deadline Dí', 2, 'Dí từ hôm qua tới giờ.'],
        ['vit', '🦆', 'Vịt Quay Quanh', 2, 'Vịt quay theo đúng nghĩa đen.'],
        ['tien', '💸', 'Tiền Có Cánh', 3, 'Lương về, lương đi, không lời từ biệt.'],
        ['nao', '🧠', 'Não Để Ngoài', 3, 'Mang theo cho vui thôi.']
      ]
    },
    // Câu hô khi thắng hiệp
    noi: {
      ten: 'Câu hô', icon: '📢',
      ds: [
        ['n1', '🗣️', 'Ai cho mày đứng dậy?', 0, 'Hỏi thật đấy.'],
        ['n2', '🍚', 'Về ăn cơm đây, mẹ gọi rồi!', 0, 'Lý do chính đáng nhất lịch sử.'],
        ['n3', '😴', 'Mới khởi động thôi mà…', 0, 'Thở hồng hộc.'],
        ['n4', '📶', 'Tại mạng bạn lag đấy', 0, 'Kể cả khi đánh với máy.'],
        ['n5', '🙏', 'Xin lỗi, tay hơi to', 1, 'Khiêm tốn có chừng mực.'],
        ['n6', '🎓', 'Môn này tôi học lại 3 lần', 1, 'Nên mới giỏi.'],
        ['n7', '🐔', 'Cục ta cục tác!', 1, 'Không ai hiểu, ai cũng sợ.'],
        ['n8', '🧾', 'Tổng thiệt hại: 35 nghìn', 1, 'Chưa tính trà đá.'],
        ['n9', '🧙', 'Ta bấm bừa đấy!', 2, 'Sự thật mất lòng.'],
        ['n10', '🛌', 'Ngủ ngon nhé bé iu', 2, 'Đắp chăn hộ luôn.'],
        ['n11', '👵', 'Bà tôi đánh còn đau hơn', 2, 'Bà bạn đang đọc và đồng ý.'],
        ['n12', '🦆', 'CẠC! CẠC! CẠC!', 3, 'Hùng biện đỉnh cao.'],
        ['n13', '🏆', 'Thắng rồi! Ủa, chơi game gì đấy?', 3, 'Vô tình mà vô địch.']
      ]
    },
    // Danh hiệu dưới tên võ sĩ
    hieu: {
      ten: 'Danh hiệu', icon: '🏷️',
      ds: [
        ['h1', '🥉', 'Hạng Nhì Từ Dưới Lên', 0, 'Vẫn hơn một người.'],
        ['h2', '🛋️', 'Chiến Thần Nằm', 0, 'Bất bại trên giường.'],
        ['h3', '🧋', 'Nghiện Trà Sữa 70% Đường', 0, 'Còn 30% là nước mắt.'],
        ['h4', '🐌', 'Phản Xạ Rùa Bò', 0, 'Đỡ đòn của hiệp trước.'],
        ['h5', '🥊', 'Bao Cát Quốc Dân', 1, 'Ai cũng từng đấm.'],
        ['h6', '🎰', 'Con Nghiện Máy Gắp', 1, 'Bạn đang ở đây.'],
        ['h7', '🧹', 'Trùm Quét Chân', 1, 'Quét luôn cả sân.'],
        ['h8', '📚', 'Tiến Sĩ Bấm Bừa', 2, 'Luận án dài 2 nút.'],
        ['h9', '🦵', 'Vua Đá Không Khí', 2, 'Không khí đang nhập viện.'],
        ['h10', '🧿', 'Đen Hơn Mực', 2, 'Nhân phẩm âm vô cực.'],
        ['h11', '👑', 'Chủ Tịch Hội Bựa', 3, 'Nhiệm kỳ trọn đời, không ai tranh.'],
        ['h12', '🍀', 'Kẻ Được Vịt Chọn', 3, 'Vịt không nói lý do.']
      ]
    }
  };
  const mon = {}; // mã -> món
  for (const may in MAY)
    MAY[may].ds = MAY[may].ds.map(
      ([id, icon, ten, bac, binh]) => (mon[id + '@' + may] = { id, may, icon, ten, bac, binh })
    );
  const tim = (may, id) => mon[id + '@' + may];
  // Lọc đồ đang đeo (từ bộ nhớ máy hoặc đối thủ gửi sang): chỉ giữ mã có thật
  const loc = d => {
    const r = {};
    if (d && typeof d === 'object') for (const may in MAY) if (tim(may, d[may])) r[may] = d[may];
    return r;
  };
  const TAT = Object.values(mon);
  // Danh hiệu mở bằng thành tựu (giao-dien/thanh-tuu.js): đeo được nhưng không nằm trong máy gacha
  for (const [id, icon, ten, bac] of [
    ['t-lan', '🦁', 'Đầu Lân Xóm Kẹo', 2],
    ['t-xuoc', '✨', 'Da Còn Nguyên Tem', 2],
    ['t-p1', '🕵️', 'Thám Tử Mộng Du', 1],
    ['t-p2', '😴', 'Người Ngủ Đúng Giờ', 2],
    ['t-p3', '🦷', 'Nha Sĩ Xứ Kẹo', 3],
    ['t-basao', '🌟', 'Ba Sao Không Trượt', 3]
  ])
    mon[id + '@hieu'] = { id, may: 'hieu', icon, ten, bac };
  G.Bua = { BAC, MAY, TAT, tim, loc };
})(window);
