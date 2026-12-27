// Cốt truyện Đi ải. Phần 1: vụ án "Ai trộm Hũ Kẹo?", Phần 2: "Bí Kíp Thất Truyền". Lời thoại ở đây, chương thứ n đi với ải thứ n trong di-ai.js
(function (G) {
  const { tt, CH, ui, picks, worn, show } = G.GD;

  // Mỗi câu: [ai nói, lời, hình]. Ai nói: 'ke' người kể, 'ta' võ sĩ của người chơi, 'no' đối thủ. hình: biểu tượng kèm lời kể
  // {ten} tên võ sĩ của người chơi; {mo} {ket} {mo2} {ket2} {mong} câu riêng của từng võ sĩ, lấy ở GIONG
  const MO_DAU = [
    ['ke', 'Xóm Kẹo, đêm Halloween. Cả xóm nhịn ăn vặt suốt một năm để gom đầy Hũ Kẹo Vĩnh Cửu.', '🎃'],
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
  // ---- Phần 2: Bí Kíp Thất Truyền ----
  // Chín trang đầu mỗi trang một chữ, ghép lại: "Kẻ giữ khoá là người đang đọc trang này"
  const MO_DAU2 = [
    ['ke', 'Sáng hôm sau. Hũ kẹo đã đầy lại, nhưng cái ổ khoá mới tinh thì không cánh mà bay.', '🔓'],
    ['ke', 'Dưới đáy hũ lộ ra một ngăn bí mật. Bên trong là bìa của một quyển sách cổ: "BÍ KÍP XÓM KẸO".', '📜'],
    ['ke', 'Chỉ còn mỗi cái bìa. Đêm qua gió đã thổi mười trang giấy bay khắp xóm.', '🍃'],
    ['ke', 'Và từ sáng nay, ai nhặt được một trang cũng tự nhiên biết thêm chiêu lạ…', '✨'],
    ['ta', '{mo2}'],
    ['ke', 'Chính bạn cũng thấy tay chân ngứa ngáy: thử vừa tiến vừa ra Chiêu, đang nhảy ra Chiêu, hay ngồi xuống tung Siêu xem!', '🥋'],
    ['ke', 'Trang đầu tiên nằm trong một gói hàng gửi nhầm địa chỉ…', '📦']
  ];
  const CHUONG2 = [
    {
      truoc: [
        ['no', 'Bưu cục đóng cửa rồi! À, mà mở cửa cho người chịu ăn quà vào đầu.'],
        ['ta', 'Cậu đang giữ một trang bí kíp. Trả đây!'],
        ['no', 'Trang đó dạy lăn quà sát đất. Ngồi xuống mà đỡ, đứng là té đó nha!']
      ],
      sau: [
        ['no', 'Ký nhận giùm: một trang giấy cổ, tình trạng hơi nhàu.'],
        ['ta', 'Trên này chỉ có đúng một chữ "KẺ". Hết rồi hả?'],
        ['no', 'Mỗi trang một chữ thôi. Có con thỏ vừa ngậm trang thứ hai, trượt cỏ chạy mất rồi.'],
        ['ke', 'Trên bãi cỏ có một vệt trượt dài mười mét, thẳng băng.', '🌱']
      ],
      moi: 'Trang 1: chữ "KẺ"'
    },
    {
      truoc: [
        ['no', 'Tới trễ! Thỏ trượt đi trượt lại bãi này bốn chục vòng rồi.'],
        ['ta', 'Cho mượn trang giấy một chút thôi.'],
        ['no', 'Bắt được thỏ thì cho. Thỏ mới học đạp mây, coi chừng trên đầu!']
      ],
      sau: [
        ['no', 'Phù… mòn cả mông quần. Đây, chữ "GIỮ".'],
        ['no', 'Đêm qua thỏ thấy ổ khoá đi ngang vườn. Nó lủng lẳng trên cổ ai đó.'],
        ['ta', 'Đeo ổ khoá làm dây chuyền? Gu gì lạ vậy!'],
        ['ke', 'Tiếng nhạc dạ tiệc vọng lại. Nghe nói khách mời hôm nay toàn là nơ.', '🎀']
      ],
      moi: 'Trang 2: chữ "GIỮ". Kẻ trộm đeo ổ khoá trên cổ'
    },
    {
      truoc: [
        ['no', 'Chào mừng tới dạ tiệc! Quy định trang phục: phải bị nơ quấn quanh người.'],
        ['ta', 'Mình tới lấy trang bí kíp, không khiêu vũ đâu.'],
        ['no', 'Ai tới cũng nói vậy. Nhạc lên! Xoay nào!']
      ],
      sau: [
        ['no', 'Bước cuối của cậu đẹp lắm. Tặng cậu chữ "KHOÁ".'],
        ['ta', '"Kẻ giữ khoá"… Trang giấy này đang chỉ mặt kẻ trộm!'],
        ['no', 'Ồ, kịch hay! Đêm qua cũng có một vị khách nhảy ở đây. Mắt nhắm tịt, mà nhảy đẹp hơn cậu nhiều.'],
        ['ke', 'Trên mái nhà có tiếng "bịch", rồi tiếng "meo", rồi lại "bịch".', '🐈']
      ],
      moi: 'Trang 3: chữ "KHOÁ". Có vị khách nhắm mắt mà nhảy rất đẹp'
    },
    {
      truoc: [
        ['no', 'Meo! Tránh ra, mèo đang tập rơi. Lần thứ chín mươi chín!'],
        ['ta', 'Mèo rơi kiểu gì chẳng tiếp đất bằng bốn chân?'],
        ['no', 'Đúng. Nhưng bây giờ mèo tiếp đất bằng mặt của cậu.']
      ],
      sau: [
        ['no', 'Meo… thua rồi. Trang của mèo ghi chữ "LÀ". Mèo tưởng thực đơn cá.'],
        ['no', 'Người đeo ổ khoá có ghé đây xoa đầu mèo. Mùi quen lắm. Mùi kẹo dâu.'],
        ['ta', 'Sao ai cũng "quen lắm" mà không ai chịu nói tên?'],
        ['ke', 'Xa xa có tiếng còi tàu. Mà xóm này làm gì có đường ray.', '🚂']
      ],
      moi: 'Trang 4: chữ "LÀ". Kẻ trộm có mùi kẹo dâu'
    },
    {
      truoc: [
        ['no', 'Tu tu! Tàu Cối Đá sắp chạy, mời hành khách đứng yên giữa đường ray.'],
        ['ta', 'Đứng giữa đường ray thì bị húc à?'],
        ['no', 'Vé một chiều mà. Hành lý xách tay: một cái đầu cứng.']
      ],
      sau: [
        ['no', 'Trật đường ray rồi… Trang của tàu đây: chữ "NGƯỜI".'],
        ['no', 'Đêm qua có khách lên chuyến cuối, đeo ổ khoá, ngủ gật suốt. Xuống ga "Nhà Mình".'],
        ['ta', 'Nhà mình? Nhà ai?'],
        ['no', 'Khách nói y như cậu vừa nói đó.'],
        ['ke', 'Cả xóm bỗng chập chờn điện. Có ai đang dùng điện nhiều bất thường.', '⚡']
      ],
      moi: 'Trang 5: chữ "NGƯỜI". Kẻ trộm xuống ga "Nhà Mình"'
    },
    {
      truoc: [
        ['no', 'Đừng chạm vào gì hết. Nhất là găng tay này. Nó đang có hai mươi nghìn vôn.'],
        ['ta', 'Cậu làm gì với trang bí kíp vậy?'],
        ['no', 'Soi tia cực tím, tia hồng ngoại, tia huỷ diệt. Tia cuối cùng cần vật thí nghiệm.']
      ],
      sau: [
        ['no', 'Số liệu tuyệt vời. Trả cậu chữ "ĐANG".'],
        ['no', 'Còn một phát hiện: mực trên bí kíp chỉ hiện ra khi người cầm nó… đang buồn ngủ.'],
        ['ta', 'Hèn gì từ nãy tới giờ mình cứ ngáp.'],
        ['ke', 'Một quả bóng bốc cháy bay sượt qua cửa sổ, cắm thẳng xuống hang rồng.', '☄️']
      ],
      moi: 'Trang 6: chữ "ĐANG". Mực chỉ hiện khi người cầm buồn ngủ'
    },
    {
      truoc: [
        ['no', 'Rồng gọi mưa. Mưa bóng. Bóng thì đang cháy. Có mang ô không?'],
        ['ta', 'Có mỗi cái bìa sách che đầu.'],
        ['no', 'Vậy thì chạy về gôn cho lẹ. Hiệp này rồng giao bóng!']
      ],
      sau: [
        ['no', 'Ra ngoài sân rồi… Chữ của rồng là "ĐỌC".'],
        ['ta', 'Còn camera thì sao? Lần trước nó quay được hết mà!'],
        ['no', 'Có chứ. Nhưng lần này người trong hình vẫy tay chào camera, rồi lấy tay che lại. Lễ phép lắm.'],
        ['ke', 'Trên cao, mặt trăng bỗng nứt một đường dài.', '🌙']
      ],
      moi: 'Trang 7: chữ "ĐỌC". Kẻ trộm biết chào camera'
    },
    {
      truoc: [
        ['no', 'Hoà bình nhé. Mình lỡ tay làm nứt mặt trăng rồi, đừng mách ai.'],
        ['ta', 'Mặt trăng mà cũng lỡ tay được hả?!'],
        ['no', 'Chiêu mới mạnh quá mà. Muốn lấy trang giấy thì đứng dưới trăng hứng thử vài mảnh.']
      ],
      sau: [
        ['no', 'Hoà bình thật rồi. Chữ "TRANG" đây.'],
        ['no', 'Ghép lại thử đi: "Kẻ giữ khoá là người đang đọc trang…"'],
        ['ta', 'Trang nào? Người đang đọc trang nào?!'],
        ['no', 'Chữ cuối cùng nằm trong một giấc mơ. Đi tìm người ngủ giỏi nhất xóm ấy.'],
        ['ke', 'Từ căn bếp vọng ra tiếng ngáy làm rung cả chén đĩa.', '😴']
      ],
      moi: 'Trang 8: chữ "TRANG". Chữ cuối nằm trong giấc mơ'
    },
    {
      truoc: [
        ['no', 'Zzz… Cổng giấc mơ… giờ mở cửa… là lúc nhắm mắt…'],
        ['ta', 'Mình cần vào trong mơ để lấy trang cuối!'],
        ['no', 'Vé vào cổng: một cú gối vào mặt. Yên tâm, êm lắm… Zzz.']
      ],
      sau: [
        ['no', 'Oáp… Chữ cuối đây: "NÀY". Ghép xong thì nhớ nằm xuống ngay, kẻo té.'],
        ['ta', '"Kẻ giữ khoá là người đang đọc trang này."'],
        ['ta', 'Người đang đọc trang này… là… mình?! Lại là mình nữa hả?!'],
        ['ke', 'Mắt {ten} díp lại. Cái gối êm quá. Thế giới tối dần, tối dần…', '🌀'],
        ['ke', 'Khi mở mắt ra, có một người đang đứng chờ sẵn. Trên cổ lủng lẳng cái ổ khoá.', '🔒']
      ],
      moi: 'Trang 9: chữ "NÀY". Kẻ giữ khoá là người đang đọc trang này!'
    },
    {
      truoc: [
        ['no', 'Chào {ten} ban ngày. Tôi là {ten} ban đêm.'],
        ['ta', 'Cậu ăn sạch hũ kẹo, để mình bị phạt! Giờ còn lấy luôn ổ khoá!'],
        ['no', 'Cậu thức khuya cả năm trời. Đêm nào tôi cũng phải tự đi kiếm đồ ăn. Cậu có biết tôi đói cỡ nào không?'],
        ['no', '{mong}'],
        ['ta', 'Cả bộ bí kíp mình học cũng gần đủ rồi. Lại đây!'],
        ['no', 'Khéo ghê. Cậu học chiêu nào, tôi mơ thấy chiêu đó.']
      ],
      sau: [
        ['no', 'Được rồi, được rồi! Đánh mình mà không thấy đau hả? Tôi thì đau gấp đôi đây này.'],
        ['ta', 'Sao cậu lấy ổ khoá?'],
        ['no', 'Để khoá cửa phòng cậu lại. Khoá rồi thì tôi hết đi lang thang, cậu cũng hết bị cả xóm réo tên.'],
        ['ta', '… Cậu làm vậy là vì mình hả?'],
        ['no', 'Vì hai đứa mình xài chung một cái bụng.'],
        ['ta', '{ket2}'],
        ['ke', 'Người trong mơ tháo ổ khoá, đặt vào tay {ten}. Mặt sau có dán trang bí kíp thứ mười.', '🗝️'],
        ['ke', 'Trang mười viết: "Tuyệt chiêu cuối cùng, mạnh hơn mọi chiêu: ĐI NGỦ SỚM."', '🛌'],
        ['ke', 'Sáng ra, {ten} tỉnh dậy, khoẻ như chưa bao giờ thức khuya. Hũ kẹo còn nguyên. Cả xóm đứng quanh giường vỗ tay.', '👏'],
        ['ke', 'HẾT PHẦN 2. Tối hôm đó, mọi người ngủ rất ngon.', '🌙'],
        ['ke', 'Chỉ có hũ kẹo là không ngủ. Cốc, cốc, cốc… Có tiếng gõ cửa. Từ bên TRONG hũ.', '👀']
      ],
      moi: 'Trang 10: ĐI NGỦ SỚM. Kẻ giữ khoá là {ten} trong mơ'
    }
  ];
  const TRUYEN = [
    { mo: MO_DAU, ch: CHUONG, sao: 'Manh mối' },
    { mo: MO_DAU2, ch: CHUONG2, sao: 'Trang bí kíp' },
    { mo: G.TruyenP3.mo, ch: G.TruyenP3.ch, sao: 'Tin ở Xứ Kẹo' } // cot-truyen-3.js
  ];
  // mo, ket: câu mở đầu và câu kết của Phần 1 (lúc phát hiện mất kẹo, lúc biết mình là thủ phạm)
  // mo2, ket2: như trên cho Phần 2 (lúc mất ổ khoá, lúc làm hoà với mình); mong: câu của bản mộng du
  const GIONG = {
    daxay: {
      mo: 'Kẻ nào làm thì ra đây, cối này nghiền hết!',
      ket: 'Hèn gì sáng nay cối toàn mùi dâu… Tin này xin phép đã xem, không trả lời.',
      mo2: 'Ổ khoá mà cũng trộm? Để cối này nghiền cho ra lẽ!',
      ket2: 'Cối nghiền được đá, mà nghiền không nổi cơn đói của chính mình.',
      mong: 'Cậu cứ "đã xem" tin nhắn của cái bụng mà không chịu trả lời.'
    },
    vit: {
      mo: '… … … (nhưng ánh mắt nói lên tất cả)',
      ket: '… … … Cạc.',
      mo2: '… … … (rút sổ ra, gạch chân chữ "khoá")',
      ket2: '… … … (chia đôi viên kẹo) Cạc.',
      mong: 'Cạc. Cạc cạc. Cạc cạc cạc. (Ban đêm nói nhiều hơn hẳn.)'
    },
    nhatminh: {
      mo: 'Thỏ sẽ bắt được nó trước khi nó kịp nuốt!',
      ket: 'Vậy ra bữa giờ thỏ tự rượt đuôi mình à?!',
      mo2: 'Ổ khoá không có chân mà cũng chạy được? Thỏ phải đua với nó!',
      ket2: 'Hoá ra thỏ chạy nhanh cỡ nào cũng không chạy khỏi giờ đi ngủ.',
      mong: 'Ban ngày cậu chạy bốn chục vòng, ban đêm chân tôi vẫn còn chạy đây này.'
    },
    namtuan: {
      mo: 'Xác suất phá án là 100%. Sai số không đáng kể.',
      ket: 'Sai số… hoá ra đáng kể.',
      mo2: 'Mất khoá, thừa bí kíp. Phương trình này có nghiệm.',
      ket2: 'Kết luận: thiếu ngủ là biến số mình quên tính.',
      mong: 'Cậu làm đồ án tới bốn giờ sáng. Tôi chỉ được ngủ có hai trang rưỡi.'
    },
    moon: {
      mo: 'Hoà bình nhé! Nhưng kẹo thì phải trả.',
      ket: 'Hoà bình nhé… mọi người… bỏ cái dép xuống đã…',
      mo2: 'Hoà bình nhé! Nhưng ổ khoá đó mua hết ba mươi nghìn lận.',
      ket2: 'Hoà bình nhé. Lần này là hoà bình với chính mình.',
      mong: 'Cậu làm hoà với cả thế giới, mà quên làm hoà với cái giường.'
    },
    tiendao: {
      mo: 'Kẻ trộm sẽ bay ra khỏi sân. Theo nghĩa đen.',
      ket: 'Cú này tự đánh bay mình ra khỏi sân luôn rồi.',
      mo2: 'Lần này kẻ trộm sẽ bay xa hơn lần trước. Mình có tập rồi.',
      ket2: 'Gậy hay nhất là gậy chịu buông xuống, để tay còn ôm gối.',
      mong: 'Cậu vung gậy cả ngày, đêm nào tôi cũng mỏi vai.'
    },
    linhdau: {
      mo: 'Meo! Dám trộm kẹo trước mặt mèo à?',
      ket: 'Meo… mèo mà mộng du thì tính là mèo vô tội nha!',
      mo2: 'Meo! Khoá mất thì hũ mở. Hũ mở thì… không, mèo không nghĩ gì hết!',
      ket2: 'Meo… từ nay mèo ngủ mười sáu tiếng một ngày, đúng chuẩn mèo.',
      mong: 'Mèo người ta ngủ cả ngày. Có mỗi cậu là đi đánh nhau!'
    },
    pe: {
      mo: 'Một vở kịch trinh thám! Vai chính là của mình!',
      ket: 'Một cú bẻ lái! Diễn cả hai vai mà mình không hay!',
      mo2: 'Phần tiếp theo! Mà phần tiếp theo thì lúc nào cũng kịch tính hơn!',
      ket2: 'Hạ màn thôi. Diễn viên chính cũng cần đi ngủ.',
      mong: 'Cậu nhận hết tràng pháo tay ban ngày. Còn tôi diễn ban đêm, chẳng ai xem.'
    },
    urin: {
      mo: 'Mình sẽ tặng kẻ trộm một món quà. Loại có lò xo.',
      ket: 'Bất ngờ chưa! Mình tự gài bẫy mình luôn…',
      mo2: 'Ai lấy ổ khoá mà không để lại hộp quà nào vậy? Bất lịch sự!',
      ket2: 'Món quà hay nhất năm nay: một giấc ngủ, không gài lò xo.',
      mong: 'Cậu gói quà cho cả xóm. Còn phần của tôi đâu?'
    },
    den: {
      mo: 'Oáp… phá án nhanh rồi còn về ngủ.',
      ket: 'Biết ngay mà… ngủ nhiều quá cũng có tội… Zzz.',
      mo2: 'Oáp… mất khoá thôi mà… Khoan, mất luôn giấc ngủ trưa hả? Phải điều tra!',
      ket2: 'Vậy là ngủ nhiều như mình… mà vẫn chưa đủ hả? Tuyệt vời. Zzz.',
      mong: 'Cậu ngủ giỏi nhất xóm, mà toàn ngủ ban ngày. Ca đêm là một mình tôi gánh!'
    },
    cobay: {
      mo: 'Đứa nào ăn kẹo mà chưa trả tiền? Cô ghi sổ hết đó!',
      ket: 'Ủa… tên trong sổ là tên cô? Thôi, khoản này xoá nợ.',
      mo2: 'Trộm ổ khoá hả? Để cô hắt cho tỉnh ra!',
      ket2: 'Trà đá bán cả ngày, tối về cũng phải cho mình một giấc ngon.',
      mong: 'Cô cộng sổ tới khuya, tôi ngủ mà cứ lẩm bẩm nhân chia.'
    },
    teo: {
      mo: 'Đơn này gấp! Tìm được kẻ trộm là em giao tận tay công an.',
      ket: 'Người gửi là em, người nhận cũng là em… vậy ai trả phí ship?',
      mo2: 'Mất khoá hả? Để em chạy một cuốc, năm phút là tới!',
      ket2: 'Tắt ứng dụng, đi ngủ. Đơn nào cũng để mai giao.',
      mong: 'Anh chạy đơn cả ngày, đêm nào em cũng phải bấm còi trong mơ.'
    },
    batu: {
      mo: 'Ăn kẹo trước khi tập là hỏng cả đường huyết. Đứa nào lấy, ra đây!',
      ket: 'Ủa… hoá ra bà ăn? Thôi, mai tập bù thêm một tiếng.',
      mo2: 'Mất khoá à? Để bà vừa đi bộ vừa tìm, tiện đủ mười nghìn bước.',
      ket2: 'Khí huyết muốn lưu thông thì trước hết phải ngủ cho đủ.',
      mong: 'Bà dậy tập từ bốn giờ sáng, thì tôi biết mơ vào lúc nào?'
    },
    bacgang: {
      mo: 'Ai ăn vụng trước bữa cơm? Ra đây bác hỏi tội!',
      ket: 'Hoá ra bác tự ăn vụng trong lúc nêm… nêm hơi nhiều lần.',
      mo2: 'Mất khoá hả? Để bác lật tung cả cái bếp lên!',
      ket2: 'Nồi nào cũng phải tắt lửa. Người cũng vậy, đến giờ là đi ngủ.',
      mong: 'Bác nấu cho cả xóm ăn, mà quên để phần cho cái bụng ban đêm.'
    },
    ping: {
      mo: 'Mất kẹo? Để mình check log, ba giây là ra thủ phạm.',
      ket: 'Khoan… log ghi tài khoản của mình đăng nhập lúc 0 giờ?!',
      mo2: 'Mất khoá hả? Nhiệm vụ phụ mới, nhận luôn.',
      ket2: 'Tắt máy, đi ngủ. Rank để mai leo.',
      mong: 'Cậu bảo "nốt ván này thôi" từ tám giờ tối. Tôi đợi tới đói meo.'
    }
  };

  for (const id in G.TruyenP3.giong) Object.assign(GIONG[id], G.TruyenP3.giong[id]);

  // ---- đã xem tới đâu: { mã võ sĩ: [mã cảnh] }, cảnh 't3' là trước ải 3, 's3' là sau ải 3 (đếm từ 0), Phần 2, 3 thêm số phần ở đầu ----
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
    const a = G.GD.dsAi()[n],
      K = TRUYEN[tt.phan].ch[n];
    if (luc === 's') return K.sau;
    return [
      ...(n ? [] : TRUYEN[tt.phan].mo),
      ...(a.c === picks[0] && a.id !== 'toi' && !a.vai ? [['ke', 'Khoan đã… sao kẻ này giống hệt {ten}?!', '👯']] : []),
      ...K.truoc
    ];
  }

  // ---- màn thoại ----
  const cham = matchMedia('(prefers-reduced-motion: reduce)');
  let tiep = null, // bấm để sang câu kế
    bo = null; // bỏ qua cả cảnh
  function thoai(n, ds, xong) {
    const a = G.GD.dsAi()[n],
      c = picks[0],
      sao = a.c === c && a.id !== 'toi' && !a.vai;
    let i = -1,
      dem = 0; // đồng hồ gõ chữ
    show(
      'truyen',
      `<p class="tua">Phần ${tt.phan + 1} · Chương ${n + 1} · ${a.ten}</p><button class="sm off bo" data-a="bo">Bỏ qua ▶▶</button><div class="khung" data-a="tiep"><canvas class="ta" width="240" height="200"></canvas><div class="noi"><b></b><p aria-live="polite"></p></div><canvas class="no" width="240" height="200"></canvas><em></em><i>▼</i></div>`,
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
      ten.textContent = ai === 'ta' ? CH[c].name : ai === 'no' ? (sao ? 'Bản sao ' : '') + G.GD.tenNo(a) : '';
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
      ma = (tt.phan ? tt.phan + 1 : '') + luc + n;
    if (daXem(c).includes(ma)) return xong();
    thoai(n, canh(n, luc), () => {
      ghi(c, ma);
      xong();
    });
  }

  // ---- sổ tay phá án: manh mối đã có, bấm để xem lại chương ----
  function soTay(back) {
    const c = picks[0],
      T = TRUYEN[tt.phan],
      qua = G.GD.daQua(c).length;
    show(
      'so-tay',
      `<h2>📖 ${G.GD.PHAN[tt.phan].ten}</h2><div class="sotay">${G.GD.dsAi().map((a, i) =>
        i < qua
          ? `<button class="sm alt" data-a="x" data-i="${i}"><b>${i + 1}. ${a.ten}</b><small>🔎 ${dien(T.ch[i].moi, c)}</small></button>`
          : `<button class="sm off" disabled><b>${i + 1}. ${i === qua ? a.ten : '???'}</b><small>${i === qua ? 'Thắng ải này để mở' : 'Chưa mở'}</small></button>`
      ).join(
        ''
      )}</div><p>Bấm vào chương đã qua để xem lại. ${T.sao} của ${CH[c].name}: ${qua}/${T.ch.length}</p><button class="sm off" data-a="b">◀ Bản đồ</button>`,
      {
        x: b => {
          const n = +b.dataset.i;
          thoai(n, [...canh(n, 't'), ['ke', '— Sau trận đấu —', '🥊'], ...canh(n, 's')], () => soTay(back));
        },
        b: back
      }
    );
  }

  Object.assign(G.GD, { keChuyen, soTay, TRUYEN, GIONG });
})(window);
