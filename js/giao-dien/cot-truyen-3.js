// Cốt truyện Phần 3 "Trong Hũ Kẹo". Cách viết câu thoại xem ở đầu cot-truyen.js, chương thứ n đi với ải thứ n trong di-ai.js
(function (G) {
  const mo = [
    ['ke', 'Cốc, cốc, cốc. Tiếng gõ từ trong Hũ Kẹo vẫn chưa dứt.', '🫙'],
    ['ta', '{mo3}'],
    ['ke', 'Nắp vừa hé, một cơn gió ngọt lịm cuốn tuột {ten} vào trong.', '🌀'],
    ['ke', 'Dưới đáy hũ là cả một xứ sở: Xứ Kẹo. Đường lát bánh quy, mây bằng kẹo bông. Và chẳng còn viên kẹo nào tự do.', '🍭'],
    ['ke', 'Hoá ra mấy đêm nay hũ đã lén hút cả hàng xóm vào. Trong này một đêm dài bằng cả năm bên ngoài.', '⏳'],
    ['ke', 'Trên cột đèn dán lệnh: "Nộp hết kẹo cho Đức Vua. Ký tên: VUA SÂU RĂNG."', '👑'],
    ['ke', 'Có tiếng bấm còi. Ai đó đang tìm người nhận hàng…', '🛵']
  ];
  const ch = [
    {
      truoc: [
        ['no', 'Đơn này ghi: giao cho "người vừa rơi từ trên trời xuống". Ký nhận đi ạ!'],
        ['ta', 'Trong gói có gì?'],
        ['no', 'Một cú đá. Người gửi dặn phải giao tận tay, à không, tận mặt.']
      ],
      sau: [
        ['no', 'Thôi em nói thật. Lính của Vua thuê em chặn mọi người lạ, trả công bằng kẹo dẻo.'],
        ['no', 'Mà muốn biết đường vào cung thì hỏi cô bán trà ở đáy hũ. Cô biết hết, miễn có tiền.'],
        ['ke', 'Vỏ kẹo dẻo có in dấu một cái răng đen.', '🦷']
      ],
      moi: 'Lính của Vua trả công bằng kẹo'
    },
    {
      truoc: [
        ['no', 'Trà đá đây! Tin tức thì tính riêng nha cưng.'],
        ['ta', 'Mình không có tiền. Mình chỉ có nắm đấm.'],
        ['no', 'Được, đổi bằng một trận. Thua thì rửa ly một tháng!']
      ],
      sau: [
        ['no', 'Giỏi. Nghe đây: Vua không ăn kẹo một mình. Hắn bắt người ta ăn, rồi cấm đánh răng.'],
        ['no', 'Ai sâu răng là thành lính của hắn. Ở đáy hũ này, bàn chải là hàng cấm.'],
        ['ta', 'Đường vào cung đi lối nào?'],
        ['no', 'Qua sông si-rô. Bến phà có anh chàng to như cái cối, khó tính lắm.']
      ],
      moi: 'Sâu răng là bị Vua sai khiến'
    },
    {
      truoc: [
        ['no', 'Phà này chở người có vé. Không vé thì bơi.'],
        ['ta', 'Bơi trong si-rô hả? Dính chết!'],
        ['no', 'Vậy thì đánh thắng cối này. Đó cũng là một loại vé.']
      ],
      sau: [
        ['no', 'Lên phà đi. Từ ngày Vua lên ngôi, sông đặc lại vì người ta đổ kẹo xuống giấu.'],
        ['no', 'Bờ bên kia là rừng kẹo mút. Đêm qua có tiếng mèo kêu cứu trong đó.'],
        ['ke', 'Giữa dòng, một cái bàn chải cũ trôi qua. Cán bàn chải khắc chữ: "Hiệp sĩ Men Răng".', '🪥']
      ],
      moi: 'Từng có Hiệp sĩ Men Răng'
    },
    {
      truoc: [
        ['no', 'Meo! Đứng im! Cậu dán kẹo mút vào đuôi mèo đúng không?'],
        ['ta', 'Mình mới tới mà!'],
        ['no', 'Thủ phạm nào chẳng nói vậy. Gỡ không ra thì mèo cào cho ra!']
      ],
      sau: [
        ['no', 'Meo… nhầm người. Lính của Vua đặt bẫy kẹo khắp rừng.'],
        ['no', 'Mèo thấy chúng khiêng từng bao kẹo ra chợ đổi bản đồ. Ai lại đi mua bản đồ cung điện của chính mình?'],
        ['ta', 'Trừ khi Đức Vua không biết đường trong cung của mình.']
      ],
      moi: 'Vua không thuộc đường trong cung'
    },
    {
      truoc: [
        ['no', 'Bản đồ thật một trăm phần trăm đây! Mua một tặng một quả nổ.'],
        ['ta', 'Cho xem trước được không?'],
        ['no', 'Xem bằng mắt thì mất phí. Xem bằng nắm đấm thì miễn phí!']
      ],
      sau: [
        ['no', 'Rồi rồi, cầm lấy. Bản đồ vẽ tay, có chỗ hơi bịa.'],
        ['no', 'Chỗ đánh dấu X là hang sô-cô-la. Trong đó có người duy nhất từng thoát khỏi hũ rồi quay lại.'],
        ['ke', 'Góc bản đồ có dòng chữ nhỏ: "Vua sợ mùi bạc hà".', '🌿']
      ],
      moi: 'Vua sợ mùi bạc hà'
    },
    {
      truoc: [
        ['no', '… … … (chỉ vào tấm biển: "Muốn nghe chuyện thì phải đủ khoẻ để về kể lại")'],
        ['ta', 'Được, thử xem mình đủ khoẻ chưa.'],
        ['no', '… … … (gật đầu, bẻ khớp tay)']
      ],
      sau: [
        ['no', '… … … (vẽ lên vách: một hiệp sĩ, một cái bàn chải, một cái vương miện đen)'],
        ['ta', 'Hiệp sĩ Men Răng thua Vua, rồi bị sâu răng?'],
        ['no', 'Cạc. (gạch thêm một tuýp kem bạc hà, giấu trong xưởng đường)']
      ],
      moi: 'Hiệp sĩ đã theo Vua. Kem bạc hà ở xưởng đường'
    },
    {
      truoc: [
        ['no', 'Không được vào! Xưởng đang chế Máy Sâu Răng Công Suất Lớn.'],
        ['ta', 'Cậu chế cho Vua hả?'],
        ['no', 'Ban đầu mình chế máy CHỐNG sâu răng. Họ bắt mình lắp ngược. Có camera, mình phải đánh cho giống thật.']
      ],
      sau: [
        ['no', 'Đánh mạnh quá, camera văng luôn rồi. Cảm ơn nhé, diễn nãy giờ mệt ghê.'],
        ['no', 'Tuýp kem bạc hà đây. Đủ dùng một lần, nên đừng phí.'],
        ['ke', 'Ngoài vườn kẹo bông, có người đang múa ruy băng một mình, mắt xoáy tròn như kẹo mút.', '🌀']
      ],
      moi: 'Có kem bạc hà, chỉ dùng được một lần'
    },
    {
      truoc: [
        ['no', 'Đức Vua muôn năm… Kẹo muôn năm… Đánh răng là tội ác…'],
        ['ta', 'Tỉnh lại đi! Cậu bị thôi miên rồi!'],
        ['no', 'Vở diễn này không có đoạn tỉnh lại!']
      ],
      sau: [
        ['no', 'Ơ… mình vừa diễn vai gì thế? Sao răng ê buốt vậy nè.'],
        ['no', 'Mình nhớ rồi. Đức Vua đội vương miện to quá, che mất nửa mặt. Giọng thì nghe quen lắm.'],
        ['ta', 'Quen kiểu nào?'],
        ['no', 'Kiểu người trong xóm mình.']
      ],
      moi: 'Vua là người quen trong xóm'
    },
    {
      truoc: [
        ['no', 'Hoà bình nhé… à quên, giờ ta là Hiệp sĩ Sâu Răng. Không hoà bình nữa.'],
        ['ta', 'Hiệp sĩ Men Răng là cậu à?'],
        ['no', 'Là ta của ngày còn đánh răng. Ngọt một viên, quên một tối, rồi quên luôn.']
      ],
      sau: [
        ['no', 'Ái… cái răng… Lâu lắm rồi ta mới thấy đau. Đau là còn cứu được.'],
        ['no', 'Cầm cây bàn chải của ta. Đừng để Vua ngậm được viên Kẹo Vĩnh Cửu, không thì hết thuốc chữa.'],
        ['ke', 'Cổng cung mở ra. Bên trong đỏ rực và có mùi đường cháy.', '🏰']
      ],
      moi: 'Đừng để Vua ngậm Kẹo Vĩnh Cửu'
    },
    {
      truoc: [
        ['no', 'Kẻ nào dám vác bàn chải vào cung của TRẪM?'],
        ['ta', 'Trả kẹo cho cả xóm. Rồi đi đánh răng!'],
        ['no', 'Trẫm đã ba trăm tối không đánh răng. Sức mạnh của trẫm là vô địch!'],
        ['ke', 'Đức Vua móc ra viên Kẹo Vĩnh Cửu, chực bỏ vào miệng…', '🍬']
      ],
      sau: [
        ['ke', '{ten} bóp trọn tuýp bạc hà trước khi viên kẹo kịp vào miệng. Đức Vua hắt xì, vương miện văng ra.', '🌿'],
        ['ke', 'Dưới vương miện là… Rồng!', '🐲'],
        ['no', 'Canh camera đêm này qua đêm khác, buồn mồm quá, rồng ăn kẹo cho tỉnh. Ăn rồi lười đánh răng…'],
        ['no', 'Tỉnh ra thì rồng đã đội cái này rồi.'],
        ['ta', '{ket3}'],
        ['ke', 'Tối hôm đó, cả Xứ Kẹo lẫn Xóm Kẹo đứng xếp hàng đánh răng tập thể. Sâu răng tan như bong bóng.', '🪥'],
        ['ke', 'HẾT PHẦN 3. Kẹo vẫn ngon, miễn là nhớ chải.', '🦷'],
        ['ke', 'Chỉ có điều, trong phòng tắm, tuýp kem đánh răng vừa tự bóp…', '👀']
      ],
      moi: 'Vua Sâu Răng là Rồng quên đánh răng'
    }
  ];
  // mo3: lúc nghe tiếng gõ trong hũ; ket3: lúc lột mặt Vua
  const giong = {
    daxay: { mo3: 'Ai trong đó? Ra đây, cối đang rảnh!', ket3: 'Đánh răng đi. Cối này đứng canh, đủ hai phút mới cho ra.' },
    vit: { mo3: '… … … (gõ lại ba cái) Cạc?', ket3: '… … … (đưa bàn chải) Cạc.' },
    nhatminh: { mo3: 'Gõ nữa đi, thỏ nghe rõ lắm. Tai dài mà!', ket3: 'Hai cái răng cửa của thỏ nói: chải đi, đừng lười.' },
    namtuan: { mo3: 'Hũ rỗng mà phát ra tiếng. Phải mở ra đo.', ket3: 'Ba trăm tối nhân hai phút. Cậu nợ sáu trăm phút đánh răng.' },
    moon: { mo3: 'Hoà bình nhé! Ai kẹt trong đó thì để mình mở giúp.', ket3: 'Hoà bình nhé. Nhưng trước hết hoà bình với cái bàn chải.' },
    tiendao: { mo3: 'Gõ cửa giờ này? Coi chừng ăn gậy.', ket3: 'Khoan, Rồng là mình mà? Mình vừa đánh bay… chính mình trong gương hả?' },
    linhdau: { mo3: 'Meo! Cái gì nhốt trong hũ cũng là đồ chơi của mèo.', ket3: 'Meo! Mèo tự liếm răng còn sạch hơn Đức Vua.' },
    pe: { mo3: 'Tiếng gõ ba hồi, sân khấu lại mở màn!', ket3: 'Vai phản diện diễn đạt lắm, nhưng hơi thở thì không.' },
    urin: { mo3: 'Có người gửi quà từ trong hũ? Mở liền!', ket3: 'Tặng cậu hộp quà: trong đó là bàn chải, không có lò xo đâu.' },
    den: { mo3: 'Oáp… gõ nhỏ thôi, người ta đang ngủ.', ket3: 'Ngủ sớm, đánh răng rồi hẵng ngủ. Mình cũng mới nhớ ra.' },
    cobay: { mo3: 'Đứa nào gõ đó? Vô trỏng mà còn đòi mua trà hả?', ket3: 'Từ mai quán cô bán kèm bàn chải. Không mua không bán trà.' },
    teo: { mo3: 'Có người gõ tức là có đơn. Em vào liền!', ket3: 'Đơn cuối trong ngày: một tuýp kem, giao tận miệng.' },
    batu: { mo3: 'Gõ cửa phải xưng tên, con cái nhà ai mà vô phép thế?', ket3: 'Đánh răng xong rồi xuống sân, bà dạy cho bài thở.' },
    bacgang: { mo3: 'Trong hũ có tiếng lục đục. Chắc lại có đứa đói!', ket3: 'Ăn xong thì đánh răng, không là bác không nấu nữa.' },
    ping: { mo3: 'Hũ kẹo có map ẩn hả? Vào liền!', ket3: 'Đánh răng là nhiệm vụ hằng ngày đó. Bỏ ba trăm ngày thì mất chuỗi rồi.' }
  };
  G.TruyenP3 = { mo, ch, giong };
})(window);
