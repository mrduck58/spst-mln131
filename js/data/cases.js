// ============================================================
// cases.js — TẬP I "THỨC TỈNH" (Chương 1–2)
// Mỗi hồ sơ: brief → docs (có thể gắn manh mối [[id:chữ]]) →
// steps (chuỗi cơ chế: highlight / flag / sort / analysis / refute)
// → outcomes (hậu quả) → note (sổ tay lý luận)
// ============================================================

export const TAP1 = {
  id: 'tap1',
  name: 'TẬP I — THỨC TỈNH',
  sub: 'Đông Dương Quốc · Buổi đầu phong trào công nhân',
  intro: [
    { who: 'narrator', text: 'ĐÔNG DƯƠNG QUỐC. Những năm đầu thế kỷ. Khói than phủ kín các khu công xưởng, và trong lòng thành phố, một lực lượng mới đang âm thầm lớn dậy.' },
    { who: 'chunhiem', text: 'Đồng chí là cán bộ phân tích mới của Ban. Nhiệm vụ không phải cầm súng — mà là cầm cái đầu tỉnh táo.' },
    { who: 'chunhiem', text: 'Mỗi hồ sơ đến bàn đồng chí là một mảnh vận mệnh của đất nước. Đọc kỹ, tìm cho ra bằng chứng, và nhớ: kẻ địch nguy hiểm nhất không lộ mặt — chúng cài mình vào từng con chữ. Bắt đầu thôi.' },
  ],
  cases: ['c1', 'c2', 'c3'],
  boss: 'boss1',
  done: {
    title: 'HOÀN THÀNH TẬP I',
    text: 'Đồng chí đã vạch trần Ông Cố Vấn và giữ vững phong trào non trẻ. Giai cấp công nhân Đông Dương Quốc đã thức tỉnh, bước đầu nhận ra sứ mệnh lịch sử của mình. Nhưng giành được nhận thức mới chỉ là bước đầu — phía trước là cuộc chiến giành và giữ chính quyền...',
    next: 'TẬP II — CHÍNH QUYỀN (đang được biên soạn)',
  },
};

export const CASES = {
  // ============================================================
  'c1': {
    no: '001',
    title: 'Náo động tại Xưởng dệt Rạng Đông',
    concept: 'Giai cấp công nhân & mâu thuẫn cơ bản của CNTB',
    brief: [
      { who: 'lan', text: 'Báo cáo đồng chí! Hồ sơ khẩn từ khu công nghiệp phía Đông. Xưởng dệt Rạng Đông đang sôi sục.' },
      { who: 'chunhiem', text: 'Đọc kỹ. Có mùi khiêu khích trong này. Trước khi kết luận, hãy gạch chân cho tôi những bằng chứng cụ thể.' },
    ],
    docs: [
      { kind: 'report', from: 'Quản đốc xưởng Rạng Đông', text: 'Sáng nay công nhân đồng loạt dừng máy, đòi [[c_demand:giảm giờ làm từ 14 xuống 10 tiếng]] và tăng tiền công. Có kẻ lạ mặt trà trộn, [[c_provoke:phát truyền đơn hô hào anh em ĐẬP NÁT máy móc]]. Tình hình rất căng, xin chỉ đạo gấp.' },
      { kind: 'photo', img: 'cn-xuong-det', caption: 'Công nhân tụ tập trước cổng xưởng dệt' },
      { kind: 'testimony', from: 'Thợ cả Nguyễn Văn Tư', text: 'Chúng tôi đứng máy tới kiệt sức mà vẫn đói. [[c_own:Máy là của chủ, sợi là của chủ, tấm vải làm ra cũng của chủ — chúng tôi chỉ có đôi bàn tay]]. Anh em không muốn phá gì, chỉ muốn được đối xử như con người.' },
      { kind: 'leaflet', text: '"ĐẬP HẾT MÁY MÓC! CHÍNH MÁY MÓC ĐÃ CƯỚP CƠM CỦA CHÚNG TA!"', note: 'Truyền đơn thu được: [[c_paper:in trên giấy đắt tiền mà công nhân khó có được]] — không rõ nguồn.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết chứng minh (a) đây là giai cấp công nhân, và (b) có kẻ giấu mặt kích động — chứ không phải công nhân tự phá.',
        need: ['c_own', 'c_paper'],
        explain: 'Câu "Máy là của chủ... chúng tôi chỉ có đôi bàn tay" cho thấy họ KHÔNG sở hữu tư liệu sản xuất — đặc trưng của giai cấp công nhân. Còn truyền đơn "giấy đắt tiền" tố cáo có kẻ đứng sau chi tiền, không phải nguyện vọng thật của thợ thuyền.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Bản chất mâu thuẫn nằm ở đâu?',
            options: ['Mâu thuẫn cá nhân giữa thợ và quản đốc', 'Do máy móc hiện đại cướp việc làm', 'Mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất TBCN', 'Do công nhân lười lao động'],
            answer: 2,
            explain: 'Máy móc (lực lượng sản xuất) mang tính xã hội hóa, nhưng thành quả bị chiếm hữu tư nhân (quan hệ sản xuất TBCN). Máy móc không phải thủ phạm — chế độ chiếm hữu mới là gốc rễ.',
          },
          {
            q: '2. Phong trào đang ở trình độ đấu tranh nào?',
            options: ['Tự phát', 'Tự giác'],
            answer: 0,
            explain: 'Công nhân mới đấu tranh vì lợi ích kinh tế trước mắt, chưa có tổ chức và lý luận dẫn đường — đó là trình độ TỰ PHÁT.',
          },
          {
            q: '3. Đường lối xử lý đúng đắn?',
            options: ['Điều lực lượng đàn áp để giữ trật tự', 'Ủng hộ anh em đập phá máy móc', 'Tổ chức đấu tranh có kỷ luật, đưa lý luận vào phong trào, vạch mặt kẻ kích động', 'Mặc kệ, chuyện nội bộ nhà xưởng'],
            answer: 2,
            explain: 'Sức mạnh của giai cấp công nhân là tính tổ chức và kỷ luật. Phải nâng đấu tranh tự phát lên tự giác bằng lý luận, đồng thời vạch trần kẻ khiêu khích muốn đẩy phong trào vào bạo động manh động.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ PHÂN TÍCH SẮC BÉN — Ba tuần sau', news: 'BÁO TIA SÁNG: "Xưởng dệt Rạng Đông thắng lợi! Cuộc đình công CÓ TỔ CHỨC buộc giới chủ nhượng bộ giờ làm. Kẻ phát truyền đơn kích động bị chính anh em công nhân vạch mặt — hắn là tay sai được thuê để đẩy phong trào vào bạo loạn."', uytin: +15 },
      mid: { headline: '◐ PHÂN TÍCH CÒN SƠ HỞ — Ba tuần sau', news: 'Cuộc đình công đạt vài nhượng bộ nhỏ nhưng thiếu tổ chức nên nhanh chóng rệu rã. Kẻ kích động vẫn nhởn nhơ. Chủ nhiệm nhắc: "Đúng hướng, nhưng chưa đủ sâu."', uytin: +4 },
      bad: { headline: '✘ PHÂN TÍCH SAI LẦM — Hậu quả nghiêm trọng', news: 'BÁO TIA SÁNG: "Xưởng Rạng Đông đóng cửa! Máy móc bị đập phá, 300 công nhân mất việc. Giới chủ được cớ sa thải hàng loạt và bôi nhọ phong trào là \'lũ phá hoại\'." — Đúng như kẻ giấu mặt mong muốn.', uytin: -12 },
    },
    note: {
      title: 'Giai cấp công nhân & sứ mệnh lịch sử',
      text: 'Giai cấp công nhân được xác định qua hai phương diện: kinh tế - xã hội (vận hành nền sản xuất công nghiệp) và chính trị - xã hội (không sở hữu tư liệu sản xuất, bị bóc lột giá trị thặng dư). Đấu tranh của họ phát triển từ TỰ PHÁT (vì lợi ích kinh tế) lên TỰ GIÁC (có lý luận, tổ chức dẫn đường) — như phong trào Lyon chuyển từ khẩu hiệu kinh tế (1831) sang chính trị "Cộng hòa hay là chết" (1834).',
      ref: 'Giáo trình CNXHKH, Chương 1–2',
    },
  },

  // ============================================================
  'c2': {
    no: '002',
    title: 'Món quà của nhà tư sản Bạch Thái',
    concept: 'Tính độc lập của phong trào công nhân',
    brief: [
      { who: 'lan', text: 'Đồng chí, có một bức thư... lạ. Từ nhà tư sản Bạch Thái, ông trùm dệt may giàu nhất vùng.' },
      { who: 'chunhiem', text: 'Bạch Thái không bao giờ cho không ai cái gì. Đọc kỹ lá thư — tìm cho ra cái điều kiện hắn giấu trong lời lẽ ngọt ngào.' },
    ],
    docs: [
      { kind: 'report', from: 'Thư tay của Bạch Thái tiên sinh', text: 'Kính gửi Ban Lãnh đạo phong trào. Tôi khâm phục lý tưởng của các vị. Tôi xin tài trợ TOÀN BỘ kinh phí hoạt động — báo chí, hội họp, cứu tế. Đổi lại chỉ một điều nhỏ: [[c_cond:xin các vị đừng đụng đến mấy xưởng của tôi]]. Ta cùng có lợi, phải không?' },
      { kind: 'photo', img: 'tu-san-bachthai', caption: 'Chân dung nhà tư sản Bạch Thái' },
      { kind: 'testimony', from: 'Ý kiến trong nội bộ Ban', text: 'Một cán bộ: "Tiền nào chẳng là tiền! Quỹ ta đang cạn, cứ nhận đã." — Một cán bộ khác lắc đầu: "Nhận rồi thì còn dám nói gì về xưởng của lão nữa?"' },
      { kind: 'leaflet', text: 'SỔ QUỸ: còn 12 đồng. Báo Tia Sáng nợ tiền in 2 kỳ.', note: 'Quỹ eo hẹp — sức ép nhận tiền là có thật.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'TRUY TÌM CÁI BẪY: Lá thư nghe rất hào phóng, nhưng có một điều khoản làm lộ ý đồ thật. Bấm khoanh nó lại.',
        need: ['c_cond'],
        explain: 'Điều kiện "đừng đụng đến mấy xưởng của tôi" chính là cái giá thật: dùng tiền mua sự im lặng, biến phong trào thành công cụ vô hại. Đó là giai cấp tư sản tự bảo vệ lợi ích của mình.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Nhận khoản tiền này sẽ gây hậu quả gì cho phong trào?',
            options: ['Chỉ là quan hệ kinh tế bình thường, vô hại', 'Mất tính độc lập về chính trị, tư tưởng và tổ chức', 'Giúp phong trào lớn mạnh hơn hẳn', 'Không ảnh hưởng gì đến đường lối'],
            answer: 1,
            explain: 'Lệ thuộc tài chính vào giai cấp đối kháng là tự trói tay mình. Phong trào công nhân phải giữ TÍNH ĐỘC LẬP về chính trị, tư tưởng và tổ chức.',
          },
          {
            q: '2. Quyết định đúng đắn?',
            options: ['Nhận toàn bộ, việc lớn cần kinh phí', 'Nhận tiền nhưng bí mật vẫn hoạt động ở xưởng của lão', 'Từ chối; tự gây quỹ từ chính đóng góp của công nhân', 'Nhận một nửa cho an toàn'],
            answer: 2,
            explain: 'Quỹ tự nguyện từ công nhân tuy chậm nhưng SẠCH — mỗi đồng xu là một lá phiếu tín nhiệm và giữ trọn tính độc lập. Trò "hai mặt" sẽ bại lộ và khiến phong trào mang tiếng tráo trở.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ GIỮ VỮNG NGUYÊN TẮC — Hai tháng sau', news: 'Phong trào từ chối món quà tẩm độc. Quỹ gây dựng chậm nhưng bằng chính đồng xu của công nhân — sạch và vững. Uy tín trong quần chúng tăng vọt: "Đây mới là tổ chức của chúng ta, không ai mua được."', uytin: +15 },
      mid: { headline: '◐ NỬA VỜI — Hai tháng sau', news: 'Quyết định thiếu dứt khoát khiến nội bộ tranh cãi kéo dài. Phong trào giữ được độc lập nhưng mất thời cơ và lòng tin bị sứt mẻ.', uytin: +3 },
      bad: { headline: '✘ SA BẪY — Hai tháng sau', news: 'Nhận tiền của Bạch Thái, từ đó mọi lời kêu gọi của phong trào đều lặng lẽ né tránh các xưởng của "ân nhân". Công nhân xì xào: "Họ đã bị mua rồi." Phong trào rạn nứt từ bên trong.', uytin: -12 },
    },
    note: {
      title: 'Tính độc lập của phong trào & vai trò của Đảng',
      text: 'Phong trào công nhân phải giữ tính độc lập về chính trị, tư tưởng và tổ chức — không lệ thuộc giai cấp đối kháng. Để không dừng ở trình độ tự phát, phong trào cần đội tiên phong là Đảng Cộng sản đưa lý luận khoa học vào, đại biểu trung thành cho lợi ích của giai cấp công nhân và nhân dân lao động.',
      ref: 'Giáo trình CNXHKH, Chương 2',
    },
  },

  // ============================================================
  'c3': {
    no: '003',
    title: 'Bản kê khai khu Cầu Đen',
    concept: 'Cơ cấu xã hội - giai cấp & lực lượng nòng cốt',
    brief: [
      { who: 'chunhiem', text: 'Ta chuẩn bị xây dựng cơ sở ở khu Cầu Đen. Nhưng trước hết phải biết ai là ai.' },
      { who: 'chunhiem', text: 'Đây là bản kê khai dân cư. Xếp mỗi người vào đúng giai cấp — nhớ: căn cứ vào QUAN HỆ với tư liệu sản xuất, không phải giàu hay nghèo.' },
    ],
    docs: [
      { kind: 'photo', img: 'khu-cauden', caption: 'Một góc khu lao động Cầu Đen' },
      { kind: 'testimony', from: 'Ghi chú của Chủ nhiệm', text: 'Xác định giai cấp KHÔNG dựa vào giàu - nghèo, mà dựa vào: Ai sở hữu tư liệu sản xuất? Ai làm thuê? Ai bóc lột ai?' },
    ],
    steps: [
      {
        type: 'sort',
        prompt: 'PHÂN LOẠI GIAI CẤP: Chạm một người rồi chạm ô giai cấp đúng của họ.',
        bins: [
          { id: 'cn', label: 'Công nhân' },
          { id: 'ts', label: 'Tư sản' },
          { id: 'nd', label: 'Nông dân' },
          { id: 'tt', label: 'Trí thức' },
        ],
        items: [
          { name: 'Ông Tư — thợ nguội nhà máy xe lửa, làm công ăn lương', bin: 'cn' },
          { name: 'Ông Sáu — chủ xưởng mộc, thuê 15 thợ, sống nhờ lợi nhuận', bin: 'ts' },
          { name: 'Bà Bảy — cô giáo trường làng, dạy chữ cho con em thợ thuyền', bin: 'tt' },
          { name: 'Ông Chín — nông dân cày mảnh ruộng thuê của địa chủ', bin: 'nd' },
        ],
        explain: 'Ông Tư làm thuê, không có tư liệu sản xuất → công nhân. Ông Sáu sở hữu xưởng, thuê nhân công, sống bằng giá trị thặng dư → tư sản (dù nhỏ). Bà Bảy lao động trí óc → trí thức. Ông Chín canh tác nông nghiệp → nông dân.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: 'Giai cấp nào giữ vai trò lãnh đạo cách mạng, và VÌ SAO?',
            options: ['Nông dân, vì đông đảo nhất', 'Trí thức, vì học vấn cao nhất', 'Công nhân, vì đại diện LLSX tiên tiến, có tính tổ chức - kỷ luật và lợi ích đối lập triệt để với tư sản'],
            answer: 2,
            explain: 'Vai trò lãnh đạo KHÔNG do đông nhất hay nghèo nhất, mà do địa vị kinh tế - xã hội: gắn với nền sản xuất tiên tiến, tính tổ chức kỷ luật cao, lợi ích đối lập triệt để với tư sản. Công nhân lãnh đạo thông qua khối liên minh công - nông - trí thức.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ PHÂN LOẠI CHÍNH XÁC', news: 'Bản đồ giai cấp khu Cầu Đen được vẽ rõ ràng. Ban xác định đúng lực lượng nòng cốt (công nhân nhà máy xe lửa) và các đồng minh (nông dân, trí thức tiến bộ). Cơ sở cách mạng bén rễ vững chắc.', uytin: +15 },
      mid: { headline: '◐ PHÂN LOẠI CÒN NHẦM LẪN', news: 'Vài phân loại sai khiến Ban tiếp cận nhầm đối tượng, mất thời gian gây dựng. May chưa gây hậu quả lớn.', uytin: +3 },
      bad: { headline: '✘ NHẦM LẪN GIAI CẤP', news: 'Xác định sai lực lượng nòng cốt — Ban đặt niềm tin nhầm chỗ, thậm chí kết nạp cả kẻ có lợi ích đối kháng. Cơ sở khu Cầu Đen bị lộ và tan rã.', uytin: -12 },
    },
    note: {
      title: 'Cơ cấu xã hội - giai cấp & khối liên minh',
      text: 'Xác định giai cấp căn cứ vào quan hệ với tư liệu sản xuất, không phải mức giàu nghèo. Giai cấp công nhân giữ vai trò lãnh đạo nhờ đại diện cho lực lượng sản xuất tiên tiến và có tính tổ chức - kỷ luật. Nền tảng của cách mạng là khối liên minh công - nông - trí thức, trong đó liên minh về kinh tế là quyết định.',
      ref: 'Giáo trình CNXHKH, Chương 5',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM
  // ============================================================
  'boss1': {
    no: '00X',
    type: 'boss',
    title: 'Bản phúc trình của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 1–2: bác bỏ luận điệu xuyên tạc',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Ông Cố Vấn vừa nộp một bản phúc trình lên cấp trên. Lời lẽ nghe rất "khoa học"... nhưng em thấy có gì đó sai sai.' },
      { who: 'covan', text: 'Chào cán bộ trẻ. Tôi chỉ trình bày SỰ THẬT thôi. Số liệu hẳn hoi nhé — cậu đọc đi rồi sẽ thấy mấy cái "lý luận" của các cậu đã lỗi thời cả rồi.' },
      { who: 'chunhiem', text: 'Hắn trộn số liệu giả vào cho ra vẻ khoa học. Trước hết, soi cho ra cái số bịa đặt trong phúc trình. Rồi đập tan từng luận điểm.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình của Ông Cố Vấn', text: 'Qua "khảo sát công phu", tôi kết luận: [[c_fake:97% công nhân nay tự nhận mình thuộc tầng lớp trung lưu]] và hài lòng với cuộc sống. Vậy nên phong trào là không cần thiết, thậm chí gây rối loạn xã hội.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình có một "số liệu" được bịa ra để đánh lừa. Bấm khoanh nó lại.',
        need: ['c_fake'],
        explain: 'Con số "97%" không có nguồn, không có phương pháp khảo sát — là số liệu ngụy tạo điển hình để tạo cảm giác "khoa học". Thực tế địa vị kinh tế của công nhân không hề thay đổi.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Công nhân ngày nay có lương khá, có cổ phần — họ là trung lưu cả rồi. \'Sứ mệnh lịch sử\' đã lỗi thời!"',
            options: [
              'Đúng vậy, công nhân nên hài lòng với hiện tại',
              'Dù đời sống có cải thiện, công nhân vẫn KHÔNG sở hữu tư liệu sản xuất chủ yếu, vẫn bán sức lao động và bị bóc lột giá trị thặng dư — địa vị không đổi thì sứ mệnh không mất',
              'Sứ mệnh đã chuyển sang cho trí thức công nghệ',
              'Chỉ cần vài cổ phiếu là công nhân thành nhà tư bản',
            ],
            answer: 1,
            explain: 'Chút cổ phần hay lương cao hơn không đổi BẢN CHẤT: công nhân vẫn không sở hữu tư liệu sản xuất chủ yếu, quan hệ bóc lột giá trị thặng dư vẫn nguyên. Địa vị ấy quy định sứ mệnh lịch sử.',
          },
          {
            claim: '"Phong trào chỉ nên đòi tăng lương, giảm giờ làm. Dính vào chính trị làm gì cho nguy hiểm!"',
            options: [
              'Chuẩn, chính trị là chuyện của giới thượng lưu',
              'Đúng, nên tách hẳn kinh tế khỏi chính trị',
              'Đấu tranh kinh tế chỉ giải quyết phần ngọn; như Lyon 1831→1834, phong trào tất yếu phát triển lên đấu tranh CHÍNH TRỊ để thay đổi tận gốc địa vị giai cấp',
              'Không cần đấu tranh, chờ giới chủ tự giác ngộ',
            ],
            answer: 2,
            explain: 'Đấu tranh kinh tế đơn thuần chỉ cải thiện tạm thời trong khuôn khổ CNTB. Quy luật phát triển của phong trào là từ tự phát (kinh tế) lên tự giác (chính trị) — bằng chứng là công nhân Lyon.',
          },
          {
            claim: '"Cần gì Đảng với tổ chức! Cứ để quần chúng tự phát vùng lên, đó mới là cách mạng trong sạch nhất!"',
            options: [
              'Đấu tranh tự phát chỉ tự đạt tới trình độ "công liên"; phải có Đảng Cộng sản — đội tiên phong đưa lý luận khoa học vào — mới chuyển sang tự giác và hoàn thành sứ mệnh. Đây là nhân tố chủ quan quyết định',
              'Đúng, tổ chức chỉ làm chậm bước quần chúng',
              'Đúng, lịch sử toàn do ngẫu nhiên quyết định',
              'Cách mạng chỉ cần lòng nhiệt tình, không cần lý luận',
            ],
            answer: 0,
            explain: 'Phó mặc cho tự phát, phong trào không vượt quá trình độ "công liên". Đảng Cộng sản — đội tiên phong nắm lý luận khoa học — là nhân tố chủ quan không thể thiếu để đưa phong trào lên tự giác và giành thắng lợi.',
          },
        ],
      },
    ],
    winText: 'Từng luận điệu của Ông Cố Vấn bị bóc trần trước cấp trên. Hắn tái mặt, thu bản phúc trình rồi lủi đi. Đồng chí Chủ nhiệm khẽ gật đầu: "Đồng chí đã thấm bài. Nhưng hắn sẽ còn trở lại — xảo quyệt hơn."',
    loseText: 'Vài luận điệu xảo trá của hắn lọt qua và gieo hoang mang lên cấp trên. Ông Cố Vấn cười nhạt: "Thấy chưa? Các cậu còn non lắm." Phải củng cố lý luận và đối chất lại!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu xuyên tạc',
      text: 'Thủ đoạn thường gặp: ngụy tạo số liệu "khoa học", rồi (1) phủ nhận sứ mệnh lịch sử của giai cấp công nhân; (2) tách đấu tranh kinh tế khỏi chính trị; (3) phủ nhận vai trò lãnh đạo của Đảng. Vũ khí bác bỏ: bám vào địa vị kinh tế-xã hội khách quan của giai cấp công nhân, quy luật phát triển của phong trào, và vai trò của nhân tố chủ quan (Đảng + lý luận).',
      ref: 'Giáo trình CNXHKH, Chương 1–2 (tổng hợp)',
    },
  },
};
