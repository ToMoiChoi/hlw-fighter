// Đồ dùng chung cho các file võ sĩ. Nạp trước mọi file trong thư mục này và trước sim.js.
// Thêm võ sĩ mới: chép một file có sẵn, đổi nội dung, rồi thêm thẻ <script> vào cuối nhóm vo-si trong index.html.
// File này và phần chiSo, donNoi, combo thuộc luật đánh: phải tất định, đổi thì tăng PRE trong js/luat/net.js.
(function (G) {
  const ds = [],
    them = v => ds.push(v),
    lay = phan => Object.fromEntries(ds.map(v => [v.chiSo.id, v[phan]])); // gom một phần của mọi võ sĩ: { urin: ..., den: ... }

  // ---- chuỗi đòn riêng: nx = nút bấm tiếp -> đòn kế; end = đòn kết, không huỷ được nữa ----
  // st(dáng, khởi động, hiệu lực, hồi, hộp đánh, sát thương, choáng, đẩy, thêm)
  const st = (pose, s, a, r, box, dmg, stun, push, o) =>
    Object.assign({ pose, s, a, r, box, dmg, stun, bl: stun - 6, push, lv: 1, str: 1 }, o);
  const END = { lv: 2, kd: 1, end: 1 },
    UP = nx => ({ lv: 2, lift: 1, nx });
  // air: đòn giữ người đang bị hất tung (jug = độ nảy); fin: đòn kết trên không
  const air = (pose, s, nx) =>
    st(pose, s, 4, 16, [0, 50, 145, 190], 30, 26, 3, { lv: 2, jug: 5, nx, gap: 99 });
  const fin = pose => st(pose, 8, 4, 22, [0, 0, 155, 260], 56, 24, 12, END);

  // Trang phục chọn thêm: chỉ đổi hình, không đụng luật đánh. fit = thân áo vẽ theo thông số thay cho bộ gốc
  // nk cổ áo (crew, turtle, hood, collar); pt hoạ tiết [kiểu, nền, sọc, chỉ], ps/pl = hoạ tiết cả tay/chân (pl có thể là hoạ tiết riêng); hat: santa | sung | cunhan (mũ tốt nghiệp)
  // chu = [dòng 1, dòng 2, màu] in trên ngực. Trong `hinh`: col màu đại diện, sl/fore tay áo trên/dưới
  // Nét nhận diện khai báo trong `hinh`, trang phục nào cũng giữ: kinh [vuong | tron | nua, màu]; bang băng đô; ngon màu ngọn tóc;
  // mien vương miện băng, choang áo choàng, truong quyền trượng (đều là màu)
  // rang bánh răng lớn sau lưng, sungrong cặp sừng rồng, bat gậy bóng chày (đều là màu; bat: 1 = gậy đen)
  // chieu = bộ chiêu riêng của trang phục, chỉ đổi hình và tên: col màu chính, mau màu tia lửa, manh mảnh vỡ 3D khi đánh mạnh, dan loại đạn thay thế,
  //   ten và moTa của sp/un/su/ti/kh/s2, anMung thay cho phần cùng tên của võ sĩ
  // choang có thể kèm coChoang (màu cổ). chum mũ trùm nhọn, matNa [mặt nạ, mắt], canh đôi cánh dơi [màng, xương], luoiHai lưỡi hái (màu lưỡi)
  // vit bộ đồ con vịt [lông, mỏ, bụng]: mũ vịt có mỏ, cánh, đuôi. chieu.toi = đồ vật thay cho khối bóng tối của siêu chiêu
  // Nhân vật One Piece (☠️). Đầu: hat rom (mũ rơm) | chop (mũ chóp, dai màu băng mũ); vuongNho vương miện nhỏ; kinhTran kính đẩy lên trán; muiTo, muiHong mũi;
  //   nanh răng nanh; seo sẹo (ma | set); rau râu (rong | jinbe); sungTo sừng to; soNguoi đầu lâu; toc có thêm afro, bom, bu, haiDuoi
  // Thân: hoNguc áo mở hở ngực; seoX sẹo chữ X; soMi [áo trong, cà vạt]; that khăn thắt lưng; vayN váy [màu, độ dài, viền]; aoVai áo choàng ngắn [màu, viền];
  //   duoi đuôi tròn; dayXich dây chuyền; beo độ to ngang của thân. Tay chân: cang màu cẳng chân; longQuan gấu quần lông; xamTrai tay trái xăm; hinhXam hình xăm nhỏ;
  //   logPose la bàn cổ tay; gangThu găng chân thú; tayTo bắp tay thép; kiem kiếm; chuy chuỳ gai; gay gậy thời tiết; du dù [màu, viền]
  // Đồ Noel và trang phục mới: rauNoel râu trắng; khan khăn quàng (màu); denNhay dây đèn; tuiQua bao quà (màu); chuong chuông cổ;
  //   haoQuang vòng sáng (màu); keoGay cầm kẹo gậy; muiCaRot mũi cà rốt; hat yeutinh mũ yêu tinh; lua xe bốc lửa
  // hopLung hộp đeo lưng, coDua cờ đua, tach ly cacao, canBot cây cán bột, xeTruot xe trượt tuyết; saoDinh, chupTai, noTo, tiara, vuongChau, vongLa, cayNon đội đầu
  // anMung của skin huyền thoại có thêm p, hop, bay (lơ lửng), fx (cảnh quanh người thắng, CANH ở ve-chung/dang.js)
  // chieu không có moTa thì dùng lời mô tả của bản gốc
  // mat có thêm: kieu tron | sac (mắt kiểu One Piece), mauMay màu lông mày, cuoi cười nhe răng
  // chieu có thêm: day hai màu dải lụa, trum hiệu ứng thay cho trùm chăn
  // Kiểu dáng của từng người, cũng khai báo trong `hinh` (tên kiểu là khoá của bảng trong file vẽ, 2D và 3D dùng chung tên):
  //   toc kiểu tóc (ve-2d/toc.js, ve-3d/toc.js); ao kiểu áo gốc (ve-2d/ao-goc.js, ve-3d/ao-goc.js), không cần nếu trang phục gốc đã có fit
  //   mat nét mặt: iris màu mắt; to độ lớn mắt; mi lông mi dài; may độ dày lông mày; xech mày xếch; ma má hồng; meu miệng mếu
  //   deoMatNa đeo mặt nạ thay cho mặt; taiTho tai thỏ; vaiRong vai rộng, tayNgan tay áo xắn, coTay màu cổ tay áo (ba thứ này chỉ khi mặc áo gốc)
  //   mayDo cầm máy đo phát sáng; tayV giơ hai ngón
  // tai tai mèo (màu trong); bui hai búi tóc (màu dây buộc); ngan tóc ngắn. Băng đô, tai mèo, búi tóc ẩn khi đội mũ
  const wearing = (n, top, leg, o) =>
    Object.assign({ n, fit: 1, top, sl: top, fore: top, leg, shoe: '#f4f6fb', nk: 'crew' }, o);
  const noel = (top, o) =>
      wearing('Noel', top, top, Object.assign({ santa: 1, hat: 'santa', shoe: '#2a2028' }, o)),
    deer = (top, o) => noel(top, Object.assign({ hat: 'sung' }, o));

  // Phần anMung của mỗi võ sĩ. say: câu nói; k: đồ vật bay quanh; go: rain rơi | orbit bay vòng | fount phun lên; p: [dáng 1, dáng 2, số khung hình mỗi dáng]
  // hop: độ nhảy, spin: tốc độ xoay, up: giơ hai tay sang bên; cs: màu pháo giấy

  G.VoSi = { ds, them, lay, st, air, fin, END, UP, wearing, noel, deer };
})(typeof window === 'undefined' ? globalThis : window);
