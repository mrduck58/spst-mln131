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
    next: 'TẬP II — CHÍNH QUYỀN',
  },
};

// ============================================================
// TẬP II "CHÍNH QUYỀN" (Chương 3–4)
// ============================================================
export const TAP2 = {
  id: 'tap2',
  name: 'TẬP II — CHÍNH QUYỀN',
  sub: 'Đông Dương Quốc · Thời kỳ quá độ, xây dựng chính quyền nhân dân',
  intro: [
    { who: 'narrator', text: 'Phong trào đã thắng. Chính quyền cũ sụp đổ, và trên đống đổ nát ấy, Đông Dương Quốc phải dựng lên một trật tự hoàn toàn mới — không phải bằng một sắc lệnh, mà bằng cả một thời kỳ dài cải biến.' },
    { who: 'chunhiem', text: 'Đồng chí, giành chính quyền mới chỉ là phát súng đầu. Bây giờ khó hơn: xây nhà nước kiểu gì, kinh tế vận hành ra sao, dân chủ đến đâu — sai một bước là mất tất cả những gì đã đổ máu giành được.' },
    { who: 'chunhiem', text: 'Và đừng tưởng Ông Cố Vấn đã biến mất. Loại người đó không bao giờ biến mất — chúng chỉ đổi chỗ đứng. Cẩn thận từng hồ sơ.' },
  ],
  cases: ['c4', 'c5', 'c6'],
  boss: 'boss2',
  done: {
    title: 'HOÀN THÀNH TẬP II',
    text: 'Chính quyền nhân dân đứng vững qua cơn thử thách đầu tiên: kinh tế nhiều thành phần được dẫn dắt đúng hướng, lá phiếu đầu tiên của dân nghèo được bảo vệ, và âm mưu len lỏi vào bộ máy nhà nước của Ông Cố Vấn bị chặn đứng. Nhưng nhà nước không tự nó đứng vững — nó cần chỗ dựa từ chính những giai tầng đã sinh ra nó...',
    next: 'TẬP III — LIÊN MINH',
  },
};

// ============================================================
// TẬP III "LIÊN MINH" (Chương 5)
// ============================================================
export const TAP3 = {
  id: 'tap3',
  name: 'TẬP III — LIÊN MINH',
  sub: 'Đông Dương Quốc · Củng cố cơ cấu xã hội, xây dựng khối liên minh',
  intro: [
    { who: 'narrator', text: 'Nhà nước đã đứng vững. Nhưng một chính quyền không tự nó tồn tại trên không trung — nó phải bén rễ vào từng giai tầng của xã hội, và biết ai là bạn, ai chỉ tạm thời cùng đường.' },
    { who: 'chunhiem', text: 'Xã hội quá độ không còn chỉ có công nhân với tư sản như trước. Nông dân, trí thức, cả một lớp doanh nhân mới cũng đang định hình chỗ đứng của họ. Đồng chí phải biết ai nên kéo lại gần, ai cần cảnh giác.' },
    { who: 'lan', text: 'Và đồng chí nhớ vụ Lyon ngày xưa không? Công nhân từng thua vì đứng một mình. Đừng để lịch sử lặp lại.' },
  ],
  cases: ['c7', 'c8', 'c9'],
  boss: 'boss3',
  done: {
    title: 'HOÀN THÀNH TẬP III',
    text: 'Khối liên minh công - nông - trí thức được củng cố, và ngay cả những doanh nhân mới cũng được tranh thủ đúng chỗ đứng của họ trong công cuộc xây dựng đất nước. Ông Cố Vấn một lần nữa cay đắng rút lui. Nhưng đất nước Đông Dương Quốc không chỉ có giai cấp — nó còn có những dân tộc anh em và những niềm tin khác nhau cùng chung sống...',
    next: 'TẬP IV — DÂN TỘC',
  },
};

// ============================================================
// TẬP IV "DÂN TỘC" (Chương 6, phần Dân tộc)
// ============================================================
export const TAP4 = {
  id: 'tap4',
  name: 'TẬP IV — DÂN TỘC',
  sub: 'Đông Dương Quốc · Miền biên viễn, vấn đề dân tộc trong quốc gia đa tộc người',
  intro: [
    { who: 'narrator', text: 'Đông Dương Quốc không phải một khối thuần nhất. Trên những triền núi phía Tây, hàng chục tộc người đã sống hàng trăm năm trước khi có biên giới quốc gia. Cách mạng phải trả lời: đoàn kết bằng cách nào, mà không xóa đi bản sắc của ai?' },
    { who: 'chunhiem', text: 'Đây là hồ sơ nhạy cảm nhất từ trước tới giờ, đồng chí ạ. Sai một câu chữ về dân tộc, hậu quả không chỉ là một xưởng máy đóng cửa — mà có thể là cả một vùng biên giới nổi loạn.' },
    { who: 'lan', text: 'Và em nghe phong thanh Ông Cố Vấn đã lên miền núi từ tuần trước rồi...' },
  ],
  cases: ['c10', 'c11', 'c12'],
  boss: 'boss4',
  done: {
    title: 'HOÀN THÀNH TẬP IV',
    text: 'Miền biên viễn giữ được yên ổn: các tộc người vẫn giữ bản sắc riêng mà vẫn một lòng cùng quốc gia, và âm mưu kích động ly khai của Ông Cố Vấn bị chặn đứng ngay từ trứng nước. Nhưng dân tộc mới chỉ là một phần của bức tranh — còn một địa hạt sâu kín hơn của tinh thần con người mà Đông Dương Quốc chưa từng chạm tới: đức tin...',
    next: 'TẬP V — ĐỨC TIN',
  },
};

// ============================================================
// TẬP V "ĐỨC TIN" (Chương 6, phần Tôn giáo)
// ============================================================
export const TAP5 = {
  id: 'tap5',
  name: 'TẬP V — ĐỨC TIN',
  sub: 'Đông Dương Quốc · Vấn đề tôn giáo trong lòng dân tộc',
  intro: [
    { who: 'narrator', text: 'Miền biên viễn đã yên. Nhưng còn một mặt trận sâu kín hơn núi non và biên giới: niềm tin trong lòng người. Ở Đông Dương Quốc, hàng vạn người vẫn thắp hương, đi lễ, cầu nguyện — bất kể chính quyền nào đang cầm quyền.' },
    { who: 'chunhiem', text: 'Đồng chí, đây là hồ sơ dễ sai nhất. Sai theo hướng đàn áp thì mất lòng dân; sai theo hướng thả lỏng thì kẻ xấu núp bóng tôn giáo để phá hoại. Phải cân bằng cho đúng.' },
    { who: 'lan', text: 'Và đồng chí đoán được rồi đấy — Ông Cố Vấn đã đánh hơi thấy đây là mảnh đất màu mỡ để hắn gieo rắc tiếp.' },
  ],
  cases: ['c13', 'c14', 'c15'],
  boss: 'boss5',
  done: {
    title: 'HOÀN THÀNH TẬP V',
    text: 'Đông Dương Quốc giữ vững nguyên tắc tự do tín ngưỡng mà không để kẻ xấu lợi dụng đức tin của nhân dân để phá hoại khối đại đoàn kết. Ông Cố Vấn một lần nữa thất bại khi tìm cách châm ngòi mâu thuẫn tôn giáo. Nhưng còn một tế bào nhỏ nhất, gần gũi nhất của xã hội mà cách mạng chưa từng chạm tới thật sâu — gia đình...',
    next: 'TẬP VI — TỔ ẤM',
  },
};

// ============================================================
// TẬP VI "TỔ ẤM" (Chương 7, phần Vị trí & Chức năng gia đình)
// ============================================================
export const TAP6 = {
  id: 'tap6',
  name: 'TẬP VI — TỔ ẤM',
  sub: 'Đông Dương Quốc · Tế bào nhỏ nhất của xã hội mới',
  intro: [
    { who: 'narrator', text: 'Nhà nước đã vững, giai tầng đã liên minh, dân tộc và tôn giáo đã yên. Nhưng có một nơi nhỏ hơn tất cả những thứ ấy, nơi mọi con người thật sự lớn lên: mái nhà.' },
    { who: 'chunhiem', text: 'Đồng chí đừng coi đây là hồ sơ nhẹ nhàng. Xã hội mới được xây từ hàng triệu tổ ấm — tổ ấm lung lay thì mọi thành trì bên ngoài cũng chỉ là cái vỏ rỗng.' },
    { who: 'lan', text: 'Và một nhà tư sản cũ đang tìm cách gieo rắc lối sống cũ vào chính những gia đình công nhân — em ngờ rằng vẫn có bàn tay quen thuộc đứng sau.' },
  ],
  cases: ['c16', 'c17', 'c18'],
  boss: 'boss6',
  done: {
    title: 'HOÀN THÀNH TẬP VI',
    text: 'Những tổ ấm của Đông Dương Quốc đứng vững trước mọi âm mưu làm lung lay từ bên trong. Vị trí và chức năng của gia đình trong xã hội mới được nhận thức đúng đắn. Nhưng còn một vế nữa của câu chuyện gia đình mà Ban chưa chạm tới: chính bản thân cuộc hôn nhân, và con đường xây dựng gia đình Việt Nam trong thời kỳ quá độ...',
    next: 'TẬP VII — LỜI THỀ',
  },
};

// ============================================================
// TẬP VII "LỜI THỀ" (Chương 7, phần Hôn nhân & Xây dựng gia đình VN)
// ============================================================
export const TAP7 = {
  id: 'tap7',
  name: 'TẬP VII — LỜI THỀ',
  sub: 'Đông Dương Quốc · Hôn nhân tiến bộ và tương lai của tổ ấm mới',
  intro: [
    { who: 'narrator', text: 'Còn một tập tục cũ mà cách mạng chưa từng dám đụng tới thẳng thắn: chuyện dựng vợ gả chồng. Ép gả, đa thê, "môn đăng hộ đối" — những tàn dư ấy vẫn len lỏi trong từng ngôi làng, kể cả sau khi chính quyền cũ đã sụp đổ từ lâu.' },
    { who: 'chunhiem', text: 'Đây là hồ sơ cuối cùng trong chuỗi dài đồng chí đã đi qua. Xây được một chế độ hôn nhân tiến bộ, công bằng — đó mới thực sự là nền móng bền vững nhất cho mọi thứ ta đã dựng lên.' },
    { who: 'lan', text: 'Và tất nhiên, Ông Cố Vấn sẽ không để yên đâu. Đây có khi là trận cuối của hắn.' },
  ],
  cases: ['c19', 'c20', 'c21'],
  boss: 'boss7',
  done: {
    title: 'HOÀN THÀNH TẬP VII',
    text: 'Chế độ hôn nhân tiến bộ — tự nguyện, một vợ một chồng, bình đẳng, được pháp luật bảo vệ — đã bén rễ từ khu công xưởng đến tận những bản làng xa nhất. Ông Cố Vấn, sau bảy lần thất bại liên tiếp, cuối cùng biến mất khỏi Đông Dương Quốc. Đồng chí đã đi trọn con đường từ người thợ dệt đầu tiên ở Rạng Đông đến từng mái nhà nhỏ bé nhất — bảy chương lý luận đã trở thành bảy chương thực tiễn sống động trong tay một cán bộ phân tích thực thụ.',
    next: 'HẾT TẬP I – VII · Đông Dương Quốc còn dài, và những hồ sơ mới vẫn đang chờ trên bàn đồng chí.',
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

  // ============================================================
  // TẬP II — CHÍNH QUYỀN (Chương 3–4)
  // ============================================================
  'c4': {
    no: '004',
    title: 'Biên bản Ban Kinh tế lâm thời',
    concept: 'Đặc điểm kinh tế thời kỳ quá độ — nền kinh tế nhiều thành phần',
    brief: [
      { who: 'lan', text: 'Đồng chí! Chính quyền vừa đứng vững một tuần đã có tranh cãi nảy lửa trong Ban Kinh tế lâm thời.' },
      { who: 'chunhiem', text: 'Có cán bộ đòi quốc hữu hóa sạch trong một đêm — cả sạp vải bà con tiểu thương cũng không tha. Đọc hồ sơ, phân biệt cho rõ ai là tư sản bóc lột, ai chỉ là dân lao động buôn bán nhỏ.' },
    ],
    docs: [
      { kind: 'report', from: 'Biên bản họp Ban Kinh tế lâm thời', text: 'Đồng chí Khải đề nghị: [[c4_radical:quốc hữu hóa toàn bộ, xóa sổ mọi hình thức tư hữu ngay trong năm nay]] để "dứt điểm tận gốc tàn dư tư bản, khỏi mất công quản lý nhiều thành phần lôi thôi". Một số đồng chí phản đối, cho rằng cần thời gian và phân loại.' },
      { kind: 'photo', img: 'cho-tieuthuong', caption: 'Chợ Cầu Đen tấp nập tiểu thương ngày thường' },
      { kind: 'testimony', from: 'Bà Tư, chủ sạp vải chợ Cầu Đen', text: 'Nghe tin họ sắp "quốc hữu hóa hết", tôi run tay không dám mở sạp. Nhưng thưa cán bộ, [[c4_own:tôi chỉ có một sạp vải nhỏ, tự tay may bán, không thuê mướn ai cả]] — tôi có bóc lột ai đâu mà tịch thu như xưởng của lão Bạch Thái?' },
      { kind: 'leaflet', text: 'SỔ KÊ KHAI CÁC ĐƠN VỊ KINH TẾ KHU VỰC', note: 'Nhà máy dệt Rạng Đông (đã quốc hữu hóa) · Tổ hợp tác thợ mộc 12 người góp vốn chung · Sạp vải bà Tư (tự làm tự bán) · Xưởng cơ khí liên doanh với ông chủ cũ yêu nước, góp máy móc dưới sự quản lý của Nhà nước.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết chứng minh (a) bà Tư là lao động cá thể chứ không phải tư sản bóc lột, và (b) đề nghị của đồng chí Khải mới là thứ nguy hiểm, nóng vội.',
        need: ['c4_own', 'c4_radical'],
        explain: 'Bà Tư tự lao động, không thuê ai, không chiếm hữu giá trị thặng dư của người khác — hoàn toàn khác bản chất với nhà tư sản như Bạch Thái. Còn đề xuất "quốc hữu hóa hết trong một đêm" của đồng chí Khải mới là chủ quan, duy ý chí, đi ngược quy luật khách quan của thời kỳ quá độ.',
      },
      {
        type: 'sort',
        prompt: 'PHÂN LOẠI THÀNH PHẦN KINH TẾ: Chạm một đơn vị kinh tế rồi chạm đúng thành phần kinh tế của nó.',
        bins: [
          { id: 'nn', label: 'Kinh tế Nhà nước' },
          { id: 'tt', label: 'Kinh tế tập thể' },
          { id: 'ct', label: 'Kinh tế cá thể, tiểu chủ' },
          { id: 'tbnn', label: 'Kinh tế tư bản nhà nước' },
        ],
        items: [
          { name: 'Nhà máy dệt Rạng Đông — đã quốc hữu hóa, Nhà nước trực tiếp quản lý', bin: 'nn' },
          { name: 'Tổ hợp tác thợ mộc — 12 thợ tự nguyện góp vốn, góp công cùng làm', bin: 'tt' },
          { name: 'Sạp vải bà Tư — một mình tự may, tự bán, không thuê ai', bin: 'ct' },
          { name: 'Xưởng cơ khí liên doanh — chủ cũ góp máy móc, đặt dưới sự quản lý của Nhà nước', bin: 'tbnn' },
        ],
        explain: 'Thời kỳ quá độ tồn tại khách quan nhiều thành phần kinh tế — từ quốc doanh, tập thể, cá thể - tiểu chủ, đến tư bản nhà nước — vì lực lượng sản xuất chưa đồng đều và cần tận dụng mọi nguồn lực để phát triển, chứ không thể xóa bỏ ngay bằng mệnh lệnh.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Vì sao thời kỳ quá độ tất yếu tồn tại nhiều thành phần kinh tế, kể cả thành phần từng đối lập?',
            options: ['Vì Nhà nước quá yếu, không đủ sức quốc hữu hóa', 'Vì đây là điều khách quan: trình độ lực lượng sản xuất chưa đồng đều, cần tận dụng mọi nguồn lực cho xây dựng xã hội mới', 'Vì tư sản mua chuộc được cán bộ', 'Vì luật pháp quốc tế bắt buộc'],
            answer: 1,
            explain: 'Kết cấu kinh tế nhiều thành phần là đặc điểm khách quan của thời kỳ quá độ, phản ánh trình độ chưa đồng đều của lực lượng sản xuất — không phải sự nhân nhượng nhất thời hay do yếu kém của chính quyền.',
          },
          {
            q: '2. Đường lối đúng đắn với những người lao động cá thể như bà Tư?',
            options: ['Tịch thu ngay như với tư sản lớn để làm gương', 'Bỏ mặc, không quản lý gì', 'Không tước đoạt; từng bước vận động, cải tạo bằng con đường hợp tác hóa tự nguyện', 'Đánh thuế thật nặng để họ tự bỏ nghề'],
            answer: 2,
            explain: 'Lao động cá thể, tiểu chủ không bóc lột nên không thể đối xử như tư sản. Chính sách đúng là cải tạo dần dần, tự nguyện, thông qua các hình thức hợp tác — vừa giữ được sức sản xuất, vừa từng bước đưa họ vào quỹ đạo xã hội chủ nghĩa.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ CHÍNH SÁCH KINH TẾ ĐÚNG ĐẮN — Một tháng sau', news: 'BÁO TIA SÁNG: "Chợ Cầu Đen tấp nập trở lại! Bà con tiểu thương yên tâm buôn bán, các tổ hợp tác thủ công phát triển mạnh, trong khi những xưởng lớn được quốc hữu hóa đúng đối tượng." Đồng chí Khải được nhắc nhở và điều chỉnh nhận thức.', uytin: +15 },
      mid: { headline: '◐ CÒN LÚNG TÚNG — Một tháng sau', news: 'Chính sách được điều chỉnh nhưng chậm khiến một số tiểu thương vẫn dè dặt, thị trường phục hồi chậm. Chủ nhiệm nhắc: "Đúng hướng nhưng thiếu quyết đoán."', uytin: +4 },
      bad: { headline: '✘ HOẢNG LOẠN KINH TẾ — Hậu quả nghiêm trọng', news: 'BÁO TIA SÁNG: "Chợ Cầu Đen đóng cửa hàng loạt! Tin đồn quốc hữu hóa tràn lan khiến tiểu thương bỏ chạy, hàng hóa khan hiếm." Đồng chí Khải được đà lấn tới, kinh tế quá độ rối loạn ngay từ những bước đầu.', uytin: -12 },
    },
    note: {
      title: 'Đặc điểm kinh tế thời kỳ quá độ lên chủ nghĩa xã hội',
      text: 'Thời kỳ quá độ tồn tại khách quan một kết cấu kinh tế nhiều thành phần, kể cả những thành phần từng đối lập với nhau, do lực lượng sản xuất chưa phát triển đồng đều. Cần phân biệt rõ tư sản bóc lột với người lao động cá thể, tiểu chủ; với thành phần không bóc lột, chính sách đúng là cải tạo dần, tự nguyện, chủ yếu qua con đường hợp tác hóa — không áp dụng biện pháp tước đoạt cực đoan.',
      ref: 'Giáo trình CNXHKH, Chương 3',
    },
  },

  // ============================================================
  'c5': {
    no: '005',
    title: 'Lá đơn xin hoãn bầu cử khu Cầu Đen',
    concept: 'Bản chất và hình thức của dân chủ xã hội chủ nghĩa',
    brief: [
      { who: 'chunhiem', text: 'Lần đầu tiên khu Cầu Đen được tự bầu Hội đồng nhân dân của mình. Đồng chí xuống giám sát, đảm bảo cuộc bầu diễn ra đúng.' },
      { who: 'lan', text: 'Nhưng em vừa nhận được một lá đơn lạ từ cán bộ phụ trách khu — xin hoãn bầu cử, để "cấp trên cử luôn cho gọn".' },
    ],
    docs: [
      { kind: 'report', from: 'Đơn đề nghị của cán bộ phụ trách khu Cầu Đen', text: 'Kính báo cáo cấp trên. Xét thấy [[c5_paternal:dân trí khu vực còn thấp, chi bằng để cấp trên chỉ định người có uy tín cho gọn, đỡ mất công vận động bầu bán tốn kém]], tôi xin đề nghị hoãn việc bầu Hội đồng nhân dân, chuyển sang hình thức chỉ định.' },
      { kind: 'photo', img: 'bau-cu-caudean', caption: 'Người dân khu Cầu Đen xếp hàng chờ bỏ phiếu lần đầu tiên' },
      { kind: 'testimony', from: 'Ông Tư, thợ nguội nhà máy xe lửa (nay đã quốc hữu hóa)', text: 'Cán bộ ơi, [[c5_ownership:lần đầu tiên trong đời, một người thợ như tôi được cầm lá phiếu đi bầu ra người đại diện cho chính mình]]. Xin đừng lấy đi cái quyền be bé này của chúng tôi, dù chúng tôi ít chữ.' },
      { kind: 'leaflet', text: 'QUY ĐỊNH TẠM THỜI VỀ BẦU HỘI ĐỒNG NHÂN DÂN', note: 'Mọi công dân từ 18 tuổi được quyền bầu cử và ứng cử đại biểu Hội đồng nhân dân địa phương, không phân biệt trình độ học vấn.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'TRUY TÌM CÁI BẪY: Trong đơn đề nghị có một câu ngụy biện coi thường quyền làm chủ của nhân dân lao động. Bấm khoanh nó lại.',
        need: ['c5_paternal'],
        explain: 'Lấy cớ "dân trí thấp" để tước quyền bầu cử là một ngụy biện nguy hiểm — nó phủ nhận đúng bản chất của dân chủ xã hội chủ nghĩa: quyền lực phải thuộc về đại đa số nhân dân lao động, bất kể trình độ học vấn.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Bản chất chính trị của dân chủ xã hội chủ nghĩa là gì?',
            options: ['Quyền lực thuộc về một nhóm cán bộ "có uy tín" tự cử ra', 'Quyền lực thuộc về đại đa số nhân dân lao động, dưới sự lãnh đạo của Đảng Cộng sản', 'Quyền lực thuộc về ai có học vấn cao nhất', 'Dân chủ chỉ nên áp dụng ở đô thị, không cần ở khu lao động nghèo'],
            answer: 1,
            explain: 'Dân chủ xã hội chủ nghĩa là dân chủ của đại đa số nhân dân lao động, bảo đảm họ tham gia ngày càng rộng rãi vào công việc nhà nước, dưới sự lãnh đạo của Đảng Cộng sản — không phải đặc quyền của một nhóm nhỏ "có uy tín".',
          },
          {
            q: '2. Việc bầu Hội đồng nhân dân là hình thức dân chủ nào?',
            options: ['Dân chủ trực tiếp', 'Dân chủ gián tiếp (dân chủ đại diện) — nhân dân bầu và ủy quyền cho người đại diện', 'Không phải một hình thức dân chủ', 'Dân chủ chỉ mang tính hình thức, không có giá trị thật'],
            answer: 1,
            explain: 'Dân chủ gián tiếp là dân chủ đại diện: nhân dân bầu ra và ủy quyền cho các cơ quan đại diện thực hiện quyền lực của mình. Đây là hình thức chủ yếu để đông đảo nhân dân lao động thực sự tham gia quản lý nhà nước.',
          },
          {
            q: '3. Cách xử lý đúng với đề nghị "chỉ định cho gọn"?',
            options: ['Đồng ý, vì đỡ tốn công sức và thời gian', 'Kiên quyết bác bỏ, tổ chức bầu cử đầy đủ — đây chính là quyền làm chủ không thể tước bỏ dù còn khó khăn ban đầu', 'Cho khu Cầu Đen làm khác các khu vực còn lại', 'Chờ dân trí cao hơn mới bầu'],
            answer: 1,
            explain: 'Quyền bầu cử của nhân dân lao động là biểu hiện cốt lõi của dân chủ xã hội chủ nghĩa. Khó khăn trong tổ chức không phải lý do để tước bỏ quyền ấy — trái lại, chính quyền phải kiên quyết bảo vệ và tạo điều kiện để nhân dân thực hiện.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ LÁ PHIẾU ĐẦU TIÊN — Ngày bầu cử', news: 'BÁO TIA SÁNG: "Khu Cầu Đen rộn ràng ngày hội bầu cử! Hàng trăm công nhân, nông dân lần đầu cầm lá phiếu, tự tay bầu ra đại diện của mình." Cán bộ đề nghị "chỉ định cho gọn" bị phê bình nghiêm khắc.', uytin: +15 },
      mid: { headline: '◐ BẦU CỬ CÒN TRỤC TRẶC — Ngày bầu cử', news: 'Cuộc bầu vẫn diễn ra nhưng công tác vận động sơ sài khiến tỷ lệ tham gia thấp. Chủ nhiệm nhắc: "Giữ được nguyên tắc, nhưng chưa làm hết trách nhiệm với dân."', uytin: +4 },
      bad: { headline: '✘ QUYỀN DÂN BỊ TƯỚC ĐOẠT — Hậu quả nghiêm trọng', news: 'Việc "chỉ định cho gọn" được thông qua. Người dân khu Cầu Đen xì xào: "Đổi chủ này ra chủ khác, có khác gì đâu?" Niềm tin vào chính quyền mới sứt mẻ ngay từ lá phiếu đầu tiên.', uytin: -12 },
    },
    note: {
      title: 'Bản chất và hình thức của dân chủ xã hội chủ nghĩa',
      text: 'Dân chủ xã hội chủ nghĩa mang bản chất chính trị là quyền lực thuộc về đại đa số nhân dân lao động dưới sự lãnh đạo của Đảng Cộng sản. Dân chủ được thực hiện qua hai hình thức: dân chủ trực tiếp (nhân dân tự mình bàn bạc, quyết định) và dân chủ gián tiếp — dân chủ đại diện (nhân dân bầu, ủy quyền cho cơ quan đại diện). Không thể lấy cớ "dân trí thấp" để hạn chế quyền dân chủ cơ bản này.',
      ref: 'Giáo trình CNXHKH, Chương 4',
    },
  },

  // ============================================================
  'c6': {
    no: '006',
    title: 'Sắc lệnh số 7 của Ủy ban lâm thời',
    concept: 'Bản chất nhà nước xã hội chủ nghĩa và quan hệ với dân chủ',
    brief: [
      { who: 'lan', text: 'Đồng chí, Ông Cố Vấn không hề biến mất — hắn đã chui vào làm "cố vấn pháp lý" cho Ủy ban lâm thời! Đây là bản dự thảo sắc lệnh hắn vừa soạn.' },
      { who: 'chunhiem', text: 'Đọc thật kỹ từng câu chữ. Hắn không dại gì lộ mặt công khai — hắn cài một điều khoản để nhà nước công nông này âm thầm biến chất.' },
    ],
    docs: [
      { kind: 'report', from: 'Dự thảo Sắc lệnh số 7 — Về tổ chức chính quyền địa phương', text: 'Điều 1-8: (các quy định tổ chức thông thường)... Điều 9: [[c6_trap:các xưởng, ruộng đất đã quốc hữu hóa có thể giao lại quyền quản lý cho "những nhà chuyên môn có kinh nghiệm cũ", không cần thông qua Hội đồng công nhân]], nhằm "bảo đảm hiệu quả sản xuất".' },
      { kind: 'photo', img: 'uyban-lamthoi', caption: 'Phòng họp của Ủy ban lâm thời, nơi bản dự thảo Sắc lệnh số 7 được soạn ra' },
      { kind: 'testimony', from: 'Một cán bộ trẻ trong Ủy ban lâm thời', text: 'Tôi đọc đi đọc lại Điều 9 mà thấy gợn gợn, nhưng ông Cố Vấn nói toàn chuyện "chuyên môn, kỹ thuật" nghe rất xuôi tai, tôi chưa dám lên tiếng phản đối.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI ĐIỀU KHOẢN CÀI BẪY: Trong dự thảo sắc lệnh có một điều khoản ẩn giấu ý đồ trao quyền lực trở lại cho ai đó. Bấm khoanh nó lại.',
        need: ['c6_trap'],
        explain: 'Điều 9 nghe có vẻ là chuyện kỹ thuật, nhưng thực chất là trao lại quyền quản lý sản xuất — thứ đã thuộc về nhân dân lao động — cho "nhà chuyên môn cũ" mà không qua giám sát của Hội đồng công nhân. Đó là cách lách luật để khôi phục quyền lực của giai cấp cũ.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Vì sao Điều 9 nguy hiểm đối với bản chất của nhà nước mới?',
            options: ['Vì nó làm chậm sản xuất', 'Vì nhà nước xã hội chủ nghĩa phải mang bản chất giai cấp công nhân — quyền quản lý sản xuất phải thuộc nhân dân lao động, không thể âm thầm giao lại cho người đứng ngoài sự kiểm soát của dân', 'Vì nó không đúng thủ tục hành chính', 'Vì "chuyên môn cũ" không đủ trình độ kỹ thuật'],
            answer: 1,
            explain: 'Nhà nước xã hội chủ nghĩa mang bản chất giai cấp công nhân, đại biểu cho lợi ích và quyền làm chủ của nhân dân lao động. Giao quyền quản lý sản xuất cho ai đó mà không qua cơ chế dân chủ (Hội đồng công nhân) là đang âm thầm xói mòn chính bản chất ấy.',
          },
          {
            q: '2. Mối quan hệ đúng giữa dân chủ và nhà nước xã hội chủ nghĩa là gì?',
            options: ['Nhà nước có thể tùy nghi quyết định thay dân mọi việc, miễn "hiệu quả"', 'Dân chủ là nền tảng, cơ sở; nhà nước là công cụ thể chế hóa và bảo đảm thực hiện dân chủ — mọi quyết định giao quyền quan trọng phải qua cơ chế dân chủ, không thể do một "cố vấn" tự ý cài riêng', 'Dân chủ và nhà nước là hai phạm trù không liên quan gì nhau', 'Nhà nước càng ít can thiệp càng dân chủ'],
            answer: 1,
            explain: 'Dân chủ là cơ sở để nhân dân lựa chọn, tham gia, kiểm soát quyền lực; nhà nước là công cụ thể chế hóa dân chủ bằng pháp luật. Một điều khoản trao quyền quan trọng ra ngoài sự kiểm soát dân chủ của Hội đồng công nhân là đi ngược chính mối quan hệ này.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ CHẶN ĐỨNG ÂM MƯU — Phiên họp khẩn', news: 'BÁO TIA SÁNG: "Ủy ban lâm thời bác bỏ Điều 9 sau khi phát hiện âm mưu cài cắm! Ông Cố Vấn bị đình chỉ chức vụ cố vấn pháp lý, nhưng vẫn kịp cao chạy xa bay trước khi bị bắt giữ." Bản chất nhà nước công nông được giữ vững.', uytin: +15 },
      mid: { headline: '◐ PHÁT HIỆN MUỘN — Phiên họp khẩn', news: 'Điều 9 bị bãi bỏ nhưng đã kịp gây xáo trộn ở vài xưởng trước khi được sửa. Chủ nhiệm nhắc: "May mà chưa muộn hẳn."', uytin: +4 },
      bad: { headline: '✘ SẮC LỆNH ĐƯỢC THÔNG QUA — Hậu quả nghiêm trọng', news: 'Điều 9 lọt qua! Nhiều xưởng, ruộng đất quốc hữu hóa lặng lẽ rơi vào tay "nhà chuyên môn cũ" — chính là tay chân của những ông chủ ngày trước. Hội đồng công nhân bị gạt ra ngoài ngay trên chính tài sản của mình.', uytin: -12 },
    },
    note: {
      title: 'Bản chất nhà nước xã hội chủ nghĩa',
      text: 'Nhà nước xã hội chủ nghĩa là nhà nước kiểu mới, mang bản chất giai cấp công nhân, đại biểu cho lợi ích, quyền lực và ý chí của nhân dân lao động. Dân chủ là nền tảng, nhà nước là công cụ thể chế hóa và bảo đảm thực hiện dân chủ — vì vậy mọi quyết định trao quyền quản lý quan trọng phải đi qua cơ chế dân chủ (như Hội đồng công nhân), không thể để cá nhân tự ý định đoạt.',
      ref: 'Giáo trình CNXHKH, Chương 4',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM — TẬP II
  // ============================================================
  'boss2': {
    no: '00Y',
    type: 'boss',
    title: 'Bản phúc trình thứ hai của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 3–4: bác bỏ luận điệu xuyên tạc về quá độ, dân chủ, nhà nước',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Bị lộ ở Sắc lệnh số 7, Ông Cố Vấn không hề chùn bước — hắn vừa gửi thẳng một bản phúc trình mới lên cấp trên, lời lẽ còn tự tin hơn trước.' },
      { who: 'covan', text: 'Cán bộ trẻ à, lần trước chỉ là "hiểu lầm đáng tiếc" thôi. Lần này tôi trình bày hẳn hoi, có "khảo sát" đàng hoàng. Đọc kỹ rồi tự thấy mấy cái nguyên tắc cứng nhắc của các cậu chỉ làm chậm bước tiến quốc gia.' },
      { who: 'chunhiem', text: 'Vẫn chiêu cũ — trộn số liệu giả để ra vẻ khoa học. Soi cho ra con số bịa đặt, rồi đập tan từng luận điệu một, lần này dứt điểm.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình thứ hai của Ông Cố Vấn', text: 'Qua "khảo sát diện rộng", tôi kết luận: [[c_fake2:89% dân chúng được hỏi nói rằng thà có một chính quyền "quyết đoán, gọn nhẹ" còn hơn cái trò bầu bán rắc rối, tốn thời gian]]. Vậy nên nên bỏ bớt các bước dân chủ rườm rà, để chính quyền tập trung điều hành cho nhanh gọn.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình có một "số liệu khảo sát" được bịa ra để đánh lừa cấp trên. Bấm khoanh nó lại.',
        need: ['c_fake2'],
        explain: 'Con số "89%" không rõ ai khảo sát, khảo sát ở đâu, bằng phương pháp nào — là số liệu ngụy tạo điển hình để hợp lý hóa việc cắt xén dân chủ. Đây chính là kiểu lý lẽ đã từng núp sau Điều 9 của Sắc lệnh số 7.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Quá độ chỉ là cái cớ làm chậm mọi việc! Cứ để kinh tế tư nhân phát triển tự nhiên, rồi tự nó cũng sẽ tiến lên xã hội chủ nghĩa, việc gì phải vẽ ra cả một thời kỳ quá độ mệt sức."',
            options: [
              'Đúng vậy, cứ để thị trường tự vận động là đủ',
              'Từ chủ nghĩa tư bản lên chủ nghĩa xã hội tất yếu phải trải qua thời kỳ quá độ — một quá trình cải biến cách mạng toàn diện về kinh tế, chính trị, văn hóa; xã hội mới không tự nhiên mà có',
              'Quá độ chỉ cần thiết ở các nước lạc hậu',
              'Nên bỏ hẳn khái niệm quá độ, thay bằng "phát triển tự do"',
            ],
            answer: 1,
            explain: 'Chủ nghĩa xã hội không thể hình thành hoàn chỉnh tức thời từ xã hội cũ. Cần một thời kỳ cải biến cách mạng toàn diện để xây dựng cơ sở kinh tế, chính trị, văn hóa và xã hội của chế độ mới — đó là thời kỳ quá độ tất yếu, không phải "cái cớ".',
          },
          {
            claim: '"Dân chủ kiểu gì cũng là dân chủ cả thôi, không cần phân biệt của giai cấp nào — miễn có bầu bán là được, càng ít ràng buộc càng tự do."',
            options: [
              'Đúng, dân chủ là khái niệm chung chung, không mang tính giai cấp',
              'Dân chủ luôn mang bản chất giai cấp cụ thể; dân chủ xã hội chủ nghĩa là dân chủ của đại đa số nhân dân lao động dưới sự lãnh đạo của Đảng Cộng sản, khác về chất với các nền dân chủ trước đó',
              'Nên xóa bỏ mọi khác biệt giữa các nền dân chủ',
              'Dân chủ chỉ có ý nghĩa hình thức, không cần nội dung giai cấp',
            ],
            answer: 1,
            explain: 'Không có thứ "dân chủ chung chung" phi giai cấp. Dân chủ xã hội chủ nghĩa mang bản chất là quyền lực thuộc về đại đa số nhân dân lao động dưới sự lãnh đạo của Đảng — đánh đồng nó với mọi hình thức dân chủ khác là xóa nhòa chính bản chất cách mạng của nó.',
          },
          {
            claim: '"Nhà nước chỉ nên là bộ máy kỹ trị trung lập, đứng trên mọi giai cấp, không nên mang màu sắc công nông — như thế mới ‘khoa học, khách quan’."',
            options: [
              'Đúng, nhà nước càng trung lập càng tốt cho phát triển',
              'Không tồn tại nhà nước "siêu giai cấp"; nhà nước xã hội chủ nghĩa phải mang bản chất giai cấp công nhân để bảo vệ quyền làm chủ của nhân dân lao động — cái gọi là "trung lập" thực chất là ngả về khôi phục trật tự cũ, như chính âm mưu ở Điều 9 Sắc lệnh số 7',
              'Nhà nước nên giao hết quyền cho các nhà chuyên môn kỹ thuật',
              'Bản chất giai cấp của nhà nước chỉ là vấn đề khẩu hiệu, không quan trọng',
            ],
            answer: 1,
            explain: 'Mọi nhà nước trong lịch sử đều mang bản chất giai cấp; không có nhà nước đứng trên mọi giai cấp một cách "trung lập". Cái vỏ "kỹ trị, khách quan" mà Cố Vấn rao giảng chính là ngụy trang cho việc âm thầm khôi phục quyền lực cho giai cấp cũ — như đã thấy ở Điều 9.',
          },
        ],
      },
    ],
    winText: 'Từng luận điệu của Ông Cố Vấn bị bóc trần lần thứ hai trước cấp trên — lần này không còn chỗ để lấp liếm. Hắn im lặng cúi đầu, bị đình chỉ mọi chức vụ cố vấn trong bộ máy chính quyền. Đồng chí Chủ nhiệm khẽ nói: "Vững lý luận là vậy đó. Nhưng con đường phía trước còn dài — giữ chính quyền khó hơn giành chính quyền."',
    loseText: 'Một vài luận điệu của hắn vẫn lọt qua, gieo hoài nghi lên cấp trên về "sự cồng kềnh của dân chủ". Ông Cố Vấn nhếch mép: "Thấy chưa, lý luận suông không đủ đâu." Phải củng cố lại và đối chất tiếp!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu xuyên tạc về quá độ, dân chủ, nhà nước',
      text: 'Ba luận điệu xuyên tạc thường gặp trong thời kỳ quá độ: (1) phủ nhận tính tất yếu của thời kỳ quá độ, cho rằng CNXH tự nhiên mà có; (2) xóa nhòa bản chất giai cấp của dân chủ, coi mọi nền dân chủ như nhau; (3) đòi một nhà nước "trung lập, kỹ trị" phi giai cấp. Vũ khí bác bỏ: bám vào tính tất yếu khách quan của quá độ, bản chất giai cấp cụ thể của dân chủ, và bản chất giai cấp công nhân không thể thiếu của nhà nước xã hội chủ nghĩa.',
      ref: 'Giáo trình CNXHKH, Chương 3–4 (tổng hợp)',
    },
  },

  // ============================================================
  // TẬP III — LIÊN MINH (Chương 5)
  // ============================================================
  'c7': {
    no: '007',
    title: 'Hồ sơ những người mới nổi',
    concept: 'Cơ cấu xã hội - giai cấp biến đổi trong thời kỳ quá độ',
    brief: [
      { who: 'chunhiem', text: 'Từ khi kinh tế quá độ cho phép nhiều thành phần cùng tồn tại, một lớp người mới đã xuất hiện: doanh nhân. Có cán bộ đòi xử họ như tư sản bóc lột ngày trước.' },
      { who: 'lan', text: 'Đồng chí xem hồ sơ này — đề xuất "tịch thu, quốc hữu hóa hết các cơ sở của doanh nhân mới nổi, không phân biệt" đang chờ chữ ký cấp trên.' },
    ],
    docs: [
      { kind: 'report', from: 'Tờ trình của một cán bộ Ban Kinh tế', text: 'Kính đề nghị: [[c7_lump: coi tất cả những người có cơ sở sản xuất tư nhân — không phân biệt lớn nhỏ, cũ hay mới — đều là "giai cấp thù địch" cần loại trừ khỏi đời sống chính trị]], để tránh hậu họa về sau.' },
      { kind: 'photo', img: 'doanhnhan-lam', caption: 'Ông Lâm, doanh nhân xưởng cơ khí liên doanh' },
      { kind: 'testimony', from: 'Ông Lâm, chủ xưởng cơ khí liên doanh với Nhà nước (cũ là thợ máy)', text: 'Tôi từng là thợ máy xưởng xe lửa, nay góp vốn mở xưởng liên doanh với Nhà nước, làm ăn đúng luật, đóng thuế đầy đủ, còn nhận đào tạo miễn phí cho con em công nhân. [[c7_ally: Tôi không phải kẻ ngồi mát ăn bát vàng như lão Bạch Thái ngày trước — tôi làm, tôi đóng góp, và tôi tin vào con đường này]].' },
      { kind: 'leaflet', text: 'BÁO CÁO THAM KHẢO: Cơ cấu xã hội - giai cấp thời kỳ quá độ biến đổi theo cơ cấu kinh tế nhiều thành phần, xuất hiện thêm lực lượng doanh nhân bên cạnh công nhân, nông dân, trí thức.', note: 'Không phải mọi chủ cơ sở sản xuất đều giống nhau — cần phân biệt theo thái độ chính trị và cách thức làm ăn, không chỉ theo việc "có tài sản" hay không.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết chứng minh (a) tờ trình đang vơ đũa cả nắm một cách nguy hiểm, và (b) ông Lâm là lực lượng có thể tranh thủ chứ không phải kẻ thù giai cấp.',
        need: ['c7_lump', 'c7_ally'],
        explain: 'Tờ trình đánh đồng mọi chủ cơ sở sản xuất thành "giai cấp thù địch" là tư duy máy móc, không phân biệt bản chất. Ông Lâm làm ăn hợp pháp, đóng góp cho xã hội, tán thành con đường xây dựng đất nước — đây chính là lực lượng doanh nhân mới cần được tranh thủ, không phải bị loại trừ.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Vì sao cơ cấu xã hội - giai cấp thời kỳ quá độ lại biến đổi phức tạp, xuất hiện thêm doanh nhân bên cạnh công - nông - trí thức?',
            options: ['Vì Nhà nước cố tình dung dưỡng tư sản', 'Vì cơ cấu xã hội - giai cấp chịu sự chi phối trực tiếp của cơ cấu kinh tế nhiều thành phần thời quá độ', 'Vì giai cấp công nhân đã suy yếu', 'Vì đây là hiện tượng ngẫu nhiên, không có quy luật'],
            answer: 1,
            explain: 'Cơ cấu xã hội - giai cấp vận động trong mối quan hệ chặt chẽ với cơ cấu kinh tế. Kinh tế nhiều thành phần thời quá độ tất yếu sinh ra các lực lượng xã hội mới như doanh nhân, đòi hỏi nhận thức và chính sách phù hợp, không thể rập khuôn theo mô hình cũ.',
          },
          {
            q: '2. Xử lý đúng đắn với tờ trình "loại trừ mọi doanh nhân"?',
            options: ['Ký duyệt ngay để phòng xa', 'Bác bỏ; phân biệt rõ từng trường hợp, tranh thủ những doanh nhân làm ăn hợp pháp, đóng góp cho khối liên minh xây dựng đất nước', 'Cho doanh nhân toàn quyền, không cần quản lý gì', 'Chuyển hồ sơ sang Ông Cố Vấn xử lý'],
            answer: 1,
            explain: 'Chính sách đúng là phân biệt cụ thể, không lấy sự chiếm hữu tài sản làm tiêu chí duy nhất để quy kết "thù địch". Doanh nhân yêu nước, làm ăn hợp pháp là lực lượng có thể và cần được tranh thủ trong khối đoàn kết xây dựng chủ nghĩa xã hội.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ NHẬN DIỆN CHÍNH XÁC — Nửa tháng sau', news: 'BÁO TIA SÁNG: "Ban Kinh tế điều chỉnh chính sách! Doanh nhân làm ăn chân chính được khuyến khích góp sức xây dựng đất nước, trong khi các trường hợp lợi dụng danh nghĩa để bóc lột vẫn bị xử lý nghiêm." Ông Lâm được mời tham gia Hội đồng tư vấn kinh tế địa phương.', uytin: +15 },
      mid: { headline: '◐ CÒN MÁY MÓC — Nửa tháng sau', news: 'Tờ trình bị bác nhưng chính sách thay thế còn chung chung, khiến một số doanh nhân chân chính vẫn e dè. Chủ nhiệm nhắc: "Đúng hướng, nhưng còn thiếu cụ thể."', uytin: +4 },
      bad: { headline: '✘ ĐẨY ĐỒNG MINH THÀNH ĐỊCH — Hậu quả nghiêm trọng', news: 'Tờ trình được thông qua. Ông Lâm cùng nhiều doanh nhân chân chính đóng cửa xưởng, rút vốn, mang theo cả tay nghề lẫn niềm tin. Kinh tế địa phương chững lại, và những đồng minh tiềm năng biến thành kẻ nghi kỵ chính quyền.', uytin: -12 },
    },
    note: {
      title: 'Cơ cấu xã hội - giai cấp thời kỳ quá độ',
      text: 'Cơ cấu xã hội - giai cấp thời kỳ quá độ biến đổi phức tạp, chịu sự chi phối trực tiếp của cơ cấu kinh tế nhiều thành phần. Bên cạnh công nhân, nông dân, trí thức, xuất hiện thêm lực lượng doanh nhân và các tầng lớp xã hội khác. Cần phân biệt cụ thể theo thái độ chính trị và cách thức làm ăn, tránh tư duy máy móc đánh đồng mọi chủ cơ sở sản xuất là "giai cấp thù địch".',
      ref: 'Giáo trình CNXHKH, Chương 5',
    },
  },

  // ============================================================
  'c8': {
    no: '008',
    title: 'Lời thề dưới chân núi Lam',
    concept: 'Liên minh công nhân - nông dân - trí thức là nền tảng',
    brief: [
      { who: 'lan', text: 'Đồng chí, đợt vận động hợp tác hóa nông nghiệp ở vùng chân núi Lam đang có chuyện. Bà con nông dân đòi rút khỏi tổ hợp tác.' },
      { who: 'chunhiem', text: 'Có cán bộ công nhân được cử về chỉ đạo, nhưng ăn nói lỗ mãng. Đọc báo cáo, xem chuyện gì đã xảy ra.' },
    ],
    docs: [
      { kind: 'report', from: 'Báo cáo của cán bộ công nhân phụ trách vận động', text: 'Tôi đã họp bà con nông dân, giải thích rõ: [[c8_arrogant: nông dân các anh chị quanh năm chỉ biết cày cuốc, lạc hậu, phải nghe theo hướng dẫn của công nhân chúng tôi mới tiến bộ được]]. Vậy mà họ vẫn cứng đầu không chịu vào hợp tác xã.' },
      { kind: 'photo', img: 'hoptacxa-nuilam', caption: 'Hợp tác xã nông nghiệp dưới chân núi Lam' },
      { kind: 'testimony', from: 'Cụ Sáu, đại diện nông dân vùng chân núi Lam', text: 'Chúng tôi cùng làm cách mạng, cùng đổ máu, sao giờ bị nói như người ngoài cuộc? [[c8_betray: Nếu công nhân coi thường nông dân như vậy, thì cái liên minh ngày xưa hứa hẹn với nhau để đâu?]] Chúng tôi rút, không phải vì ghét hợp tác xã, mà vì cách đối xử.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'TRUY TÌM CÁI BẪY: Trong báo cáo của cán bộ công nhân có một câu coi thường nông dân, chính là nguyên nhân gốc rễ khiến bà con rút lui. Bấm khoanh nó lại.',
        need: ['c8_arrogant'],
        explain: 'Câu nói coi nông dân là "lạc hậu, phải nghe theo" đã phá vỡ tinh thần bình đẳng, hợp tác của khối liên minh — biến quan hệ đồng minh thành quan hệ trên-dưới, đúng là nguyên nhân khiến bà con phản ứng.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. C. Mác và Ph. Ăngghen chỉ ra một nguyên nhân quan trọng khiến nhiều cuộc đấu tranh của công nhân châu Âu thất bại là gì?',
            options: ['Vì công nhân đứng đơn độc, không liên minh với nông dân — người bạn đồng minh tự nhiên', 'Vì công nhân quá đông', 'Vì nông dân nắm hết quyền lực', 'Vì không có mâu thuẫn giai cấp'],
            answer: 0,
            explain: 'Thực tiễn phong trào công nhân châu Âu cho thấy khi đứng đơn độc, không tập hợp được nông dân — người bạn đồng minh tự nhiên và đông đảo — công nhân khó giành thắng lợi bền vững.',
          },
          {
            q: '2. Vụ việc ở chân núi Lam cho thấy điều gì về bản chất của liên minh giai cấp, tầng lớp?',
            options: ['Liên minh là quan hệ ban ơn của công nhân cho nông dân', 'Liên minh là sự liên kết, hợp tác bình đẳng nhằm đáp ứng lợi ích chung và mục tiêu xây dựng CNXH — không phải quan hệ trên bảo dưới nghe', 'Liên minh chỉ cần trên danh nghĩa, không cần thực chất', 'Nông dân không có vai trò gì trong liên minh'],
            answer: 1,
            explain: 'Liên minh giai cấp, tầng lớp là sự liên kết, hợp tác, hỗ trợ lẫn nhau trên tinh thần bình đẳng để cùng đạt lợi ích chính đáng và mục tiêu chung — thái độ trịch thượng của cán bộ công nhân đã vi phạm chính nguyên tắc nền tảng đó.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ HÀN GẮN LIÊN MINH — Một tháng sau', news: 'BÁO TIA SÁNG: "Chân núi Lam vào vụ mùa mới!" Cán bộ vận động bị phê bình và cử người khác về xin lỗi, giải thích lại trên tinh thần bình đẳng. Bà con nông dân trở lại hợp tác xã, năng suất vượt kỳ vọng.', uytin: +15 },
      mid: { headline: '◐ HÀN GẮN NỬA VỜI — Một tháng sau', news: 'Một số hộ quay lại hợp tác xã nhưng lòng tin chưa trọn vẹn, còn dò xét lẫn nhau. Chủ nhiệm nhắc: "Vết rạn đã liền da nhưng còn để lại sẹo."', uytin: +4 },
      bad: { headline: '✘ LIÊN MINH RẠN NỨT — Hậu quả nghiêm trọng', news: 'Toàn bộ hợp tác xã chân núi Lam tan rã. Bà con nông dân đồn nhau: "Cách mạng thành công rồi thì công nhân coi thường nông dân." Niềm tin vào khối liên minh sứt mẻ nghiêm trọng ngay trong nội bộ nhân dân.', uytin: -12 },
    },
    note: {
      title: 'Liên minh công nhân - nông dân - trí thức',
      text: 'Liên minh giai cấp, tầng lớp là sự liên kết, hợp tác, hỗ trợ lẫn nhau trên tinh thần bình đẳng nhằm thực hiện lợi ích chính đáng và mục tiêu chung của công cuộc xây dựng CNXH. Lịch sử cho thấy công nhân đứng đơn độc, không liên minh với nông dân — người bạn đồng minh tự nhiên — sẽ khó giành và giữ được thắng lợi. Liên minh công nhân - nông dân - trí thức là nền tảng chính trị - xã hội của chế độ mới.',
      ref: 'Giáo trình CNXHKH, Chương 5',
    },
  },

  // ============================================================
  'c9': {
    no: '009',
    title: 'Ba đề án xây dựng liên minh',
    concept: 'Nội dung của liên minh: kinh tế, chính trị - xã hội, văn hóa - xã hội',
    brief: [
      { who: 'chunhiem', text: 'Sau vụ chân núi Lam, Ban quyết định xây dựng đề án liên minh bài bản hơn. Ba đề án nhỏ đã được đề xuất — đồng chí xếp mỗi cái vào đúng loại nội dung của nó.' },
      { who: 'lan', text: 'Nhớ nhé: nội dung kinh tế là cái quyết định, nhưng không phải cái duy nhất.' },
    ],
    docs: [
      { kind: 'testimony', from: 'Ghi chú của Chủ nhiệm', text: 'Ba nội dung của liên minh: KINH TẾ (hợp tác sản xuất, cơ cấu kinh tế, công nghiệp hóa phục vụ nông nghiệp — nội dung quyết định); CHÍNH TRỊ - XÃ HỘI (tổ chức đại diện, cùng tham gia chính quyền); VĂN HÓA - XÃ HỘI (nâng cao dân trí, y tế, đời sống tinh thần).' },
      { kind: 'photo', img: 'mittinh-lienminh', caption: 'Buổi mít tinh biểu dương khối liên minh công - nông - trí thức' },
    ],
    steps: [
      {
        type: 'sort',
        prompt: 'PHÂN LOẠI ĐỀ ÁN: Chạm một đề án rồi chạm đúng loại nội dung liên minh của nó.',
        bins: [
          { id: 'kt', label: 'Nội dung Kinh tế' },
          { id: 'ct', label: 'Nội dung Chính trị - Xã hội' },
          { id: 'vh', label: 'Nội dung Văn hóa - Xã hội' },
        ],
        items: [
          { name: 'Đề án 1: Xây nhà máy chế biến nông sản, đưa máy cày về hợp tác xã nông dân', bin: 'kt' },
          { name: 'Đề án 2: Mở lớp xóa mù chữ và trạm xá miễn phí cho nông dân, công nhân', bin: 'vh' },
          { name: 'Đề án 3: Thành lập Mặt trận liên minh công - nông - trí thức, có đại diện trong chính quyền các cấp', bin: 'ct' },
        ],
        explain: 'Đề án 1 gắn trực tiếp với sản xuất, cơ sở vật chất — thuộc nội dung kinh tế, có vai trò quyết định vì đụng chạm lợi ích thiết thân nhất. Đề án 2 nâng cao dân trí, đời sống — nội dung văn hóa - xã hội. Đề án 3 xây dựng tổ chức đại diện quyền lực — nội dung chính trị - xã hội.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: 'Vì sao nội dung kinh tế được xem là cơ bản và quyết định nhất trong liên minh?',
            options: ['Vì kinh tế dễ thực hiện nhất', 'Vì nội dung kinh tế tạo cơ sở vật chất - kỹ thuật cho liên minh, gắn trực tiếp với lợi ích thiết thân của các lực lượng tham gia', 'Vì các nội dung khác không quan trọng', 'Vì đó là ý muốn chủ quan của cán bộ lãnh đạo'],
            answer: 1,
            explain: 'Nội dung kinh tế tạo cơ sở vật chất - kỹ thuật cho liên minh và gắn trực tiếp với lợi ích thiết thân của công nhân, nông dân, trí thức — vì vậy nó có vai trò quyết định, dù cả ba nội dung đều cần thiết và bổ trợ lẫn nhau.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ ĐỀ ÁN TOÀN DIỆN — Quý sau', news: 'BÁO TIA SÁNG: "Ba đề án liên minh đi vào thực tiễn! Sản xuất tăng, dân trí được nâng, và tiếng nói nông dân - trí thức vang lên ngay trong chính quyền." Khối liên minh công - nông - trí thức trở thành nền tảng vững chắc của Đông Dương Quốc.', uytin: +15 },
      mid: { headline: '◐ TRIỂN KHAI LỆCH TRỌNG TÂM — Quý sau', news: 'Các đề án đều được thực hiện nhưng dàn trải, thiếu ưu tiên cho kinh tế nên hiệu quả chưa như mong đợi.', uytin: +4 },
      bad: { headline: '✘ NHẦM LẪN THỨ TỰ ƯU TIÊN — Hậu quả nghiêm trọng', news: 'Ban dồn hết nguồn lực vào những việc hình thức, bỏ bê nội dung kinh tế cốt lõi. Đời sống công - nông không cải thiện, lời hứa về liên minh trở thành khẩu hiệu suông.', uytin: -12 },
    },
    note: {
      title: 'Nội dung của liên minh giai cấp, tầng lớp',
      text: 'Liên minh giai cấp, tầng lớp trong thời kỳ quá độ gồm ba nội dung: kinh tế (cơ bản, quyết định nhất — hợp tác sản xuất, phát triển cơ cấu kinh tế, công nghiệp hóa gắn với nông nghiệp), chính trị - xã hội (xây dựng tổ chức đại diện, cùng tham gia chính quyền), và văn hóa - xã hội (nâng cao dân trí, chất lượng nguồn nhân lực, an sinh xã hội). Ba nội dung gắn bó chặt chẽ, trong đó kinh tế là nền tảng vật chất cho hai nội dung còn lại.',
      ref: 'Giáo trình CNXHKH, Chương 5',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM — TẬP III
  // ============================================================
  'boss3': {
    no: '00Z',
    type: 'boss',
    title: 'Bản phúc trình thứ ba của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 5: bác bỏ luận điệu xuyên tạc về giai cấp và liên minh',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Ông Cố Vấn lại xuất hiện — lần này núp danh "chuyên gia xã hội học" gửi phúc trình phân tích cơ cấu xã hội cho cấp trên.' },
      { who: 'covan', text: 'Cán bộ trẻ, lần này tôi bàn chuyện học thuật thuần túy thôi — xã hội học hiện đại, không phải chính trị đâu nhé. Đọc kỹ đi, biết đâu mở mang thêm.' },
      { who: 'chunhiem', text: 'Càng "học thuật" càng phải cảnh giác — hắn hay giấu kim trong bọc bông. Soi số liệu giả, rồi phản bác cho ra lẽ.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình thứ ba của Ông Cố Vấn', text: 'Qua "nghiên cứu điền dã", tôi phát hiện: [[c_fake3:76% nông dân được hỏi cho biết họ không tin tưởng công nhân thành thị và muốn tách hẳn khỏi mọi liên minh chính trị]]. Vậy nên nên giải tán khái niệm "liên minh giai cấp" vì đã lỗi thời và gây chia rẽ giả tạo.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình có một "số liệu điền dã" được bịa ra để đánh lừa. Bấm khoanh nó lại.',
        need: ['c_fake3'],
        explain: 'Con số "76%" không nêu rõ ai khảo sát, ở đâu, phương pháp gì — là chiêu bịa số liệu quen thuộc của Cố Vấn, y hệt vụ "97%" và "89%" trước đây, nhằm hợp lý hóa việc phá vỡ khối liên minh.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Công nhân bây giờ đông, mạnh, giàu kinh nghiệm rồi — cần gì liên minh với nông dân với trí thức nữa cho rườm rà, một mình công nhân đủ sức làm hết!"',
            options: [
              'Đúng, công nhân nên tự làm một mình cho gọn',
              'Lịch sử phong trào công nhân châu Âu cho thấy đứng đơn độc, không liên minh với nông dân — người bạn đồng minh tự nhiên — dễ dẫn tới thất bại; liên minh công - nông - trí thức vẫn là nền tảng không thể thay thế',
              'Chỉ cần liên minh với trí thức, bỏ qua nông dân',
              'Liên minh chỉ cần thiết ở các nước nghèo'],
            answer: 1,
            explain: 'Bài học lịch sử của C. Mác và Ph. Ăngghen vẫn còn nguyên giá trị: công nhân đứng đơn độc, không tập hợp nông dân và trí thức, sẽ đánh mất chỗ dựa xã hội rộng lớn cần thiết để giữ vững thành quả cách mạng.',
          },
          {
            claim: '"Trí thức chỉ là tầng lớp lưng chừng, hôm nay theo công nông, mai có thể ngả sang phía khác — không đáng tin, nên loại khỏi khối liên minh."',
            options: [
              'Đúng, nên gạt trí thức ra khỏi mọi vị trí quan trọng',
              'Trí thức là bộ phận không thể thiếu của khối liên minh — đóng góp tri thức, khoa học - kỹ thuật cho sự nghiệp chung; nghi kỵ, cô lập trí thức mới chính là điều làm suy yếu khối đại đoàn kết',
              'Chỉ nên dùng trí thức trong công việc kỹ thuật thuần túy, không cho tham gia chính trị',
              'Trí thức nên tự tổ chức riêng, tách khỏi công - nông'],
            answer: 1,
            explain: 'Trí thức là một bộ phận của khối liên minh, đóng góp trực tiếp về khoa học - kỹ thuật, văn hóa - giáo dục cho công cuộc xây dựng CNXH. Nghi kỵ, cô lập trí thức mới đúng là điều làm suy yếu — chứ không phải củng cố — khối đại đoàn kết.',
          },
          {
            claim: '"Khái niệm ‘liên minh giai cấp’ đã lỗi thời, chia rẽ giả tạo — nên xóa bỏ hẳn, để mọi tầng lớp tự do cạnh tranh, ai mạnh thì thắng."',
            options: [
              'Đúng, nên để cạnh tranh tự nhiên quyết định tất cả',
              'Liên minh giai cấp, tầng lớp là sự liên kết, hợp tác bình đẳng nhằm đáp ứng lợi ích chính đáng và mục tiêu chung của công cuộc xây dựng CNXH — xóa bỏ nó không phải "hiện đại hóa" mà là dọn đường cho chia rẽ và mất phương hướng',
              'Chỉ nên giữ liên minh trên danh nghĩa, không cần nội dung thực chất',
              'Liên minh chỉ có ý nghĩa trong thời chiến, không cần trong thời bình'],
            answer: 1,
            explain: 'Gọi liên minh giai cấp là "chia rẽ giả tạo" chính là đảo ngược sự thật: liên minh là sự liên kết, hợp tác vì lợi ích chung của các lực lượng lao động — xóa bỏ nó mới thực sự dọn đường cho sự chia rẽ và để mặc các tầng lớp yếu thế cho quy luật "mạnh được yếu thua".',
          },
        ],
      },
    ],
    winText: 'Cái vỏ bọc "chuyên gia xã hội học" của Ông Cố Vấn bị lột trần ngay trước cấp trên. Hắn cứng họng, bị cấm cửa khỏi mọi cơ quan tư vấn. Đồng chí Chủ nhiệm gật đầu: "Ba lần thua, hắn sẽ không dễ buông. Nhưng đồng chí đã vững vàng hơn nhiều rồi."',
    loseText: 'Vài luận điệu "học thuật" của hắn vẫn qua mặt được cấp trên, gieo hoài nghi về giá trị của khối liên minh. Ông Cố Vấn cười khẩy: "Thấy chưa, khoác áo học thuật vẫn hiệu quả hơn." Phải củng cố lý luận và đối chất lại!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu xuyên tạc về giai cấp và liên minh',
      text: 'Ba luận điệu xuyên tạc thường gặp: (1) phủ nhận sự cần thiết của liên minh, cho rằng công nhân đủ sức tự thân vận động; (2) nghi kỵ, cô lập vai trò của trí thức trong khối liên minh; (3) phủ nhận hoàn toàn khái niệm liên minh giai cấp, quy nó thành "chia rẽ giả tạo". Vũ khí bác bỏ: bám vào bài học lịch sử về thất bại khi đứng đơn độc, vai trò không thể thay thế của trí thức, và bản chất hợp tác bình đẳng vì lợi ích chung của liên minh.',
      ref: 'Giáo trình CNXHKH, Chương 5 (tổng hợp)',
    },
  },

  // ============================================================
  // TẬP IV — DÂN TỘC (Chương 6, phần Dân tộc)
  // ============================================================
  'c10': {
    no: '010',
    title: 'Bản đồ dân cư miền biên viễn',
    concept: 'Khái niệm dân tộc và hai xu hướng khách quan trong quan hệ dân tộc',
    brief: [
      { who: 'chunhiem', text: 'Đây là bản đồ dân cư miền biên viễn — hàng chục tộc người khác nhau, mỗi nơi một tiếng nói, một phong tục. Có cán bộ báo cáo lẫn lộn giữa "dân tộc Đông Dương Quốc" với từng "tộc người" cụ thể.' },
      { who: 'lan', text: 'Đọc kỹ báo cáo, đừng để nhầm khái niệm — nhầm một chữ là chính sách sai cả vùng.' },
    ],
    docs: [
      { kind: 'report', from: 'Báo cáo khảo sát miền biên viễn', text: 'Toàn vùng có 14 tộc người khác nhau, mỗi tộc có [[c10_ethnic:ý thức tự giác tộc người riêng, ngôn ngữ và văn hóa riêng của mình]], nhưng tất cả đều cùng mang quốc tịch, sống trên cùng lãnh thổ và chịu sự quản lý của [[c10_nation:một nhà nước Đông Dương Quốc thống nhất, với nền kinh tế và ý thức dân tộc chung]].' },
      { kind: 'photo', img: 'cho-bienvien', caption: 'Phiên chợ miền biên viễn, nơi nhiều tộc người cùng sinh sống' },
      { kind: 'testimony', from: 'Một cán bộ vùng biên', text: 'Tôi từng viết nhầm trong báo cáo: "dân tộc Đông Dương Quốc chỉ có một tộc người là tộc Kinh." Bị Chủ nhiệm phê ngay — hóa ra tôi đã lẫn hai khái niệm "dân tộc" hoàn toàn khác nhau.' },
      { kind: 'leaflet', text: 'GHI CHÚ LÝ LUẬN', note: 'Có hai xu hướng khách quan trong quan hệ dân tộc: (1) các cộng đồng dân cư muốn tách ra thành cộng đồng dân tộc độc lập; (2) các dân tộc muốn liên hiệp, xích lại gần nhau. Cả hai đều là quy luật khách quan, không nên đàn áp xu hướng thứ nhất một cách thô bạo, cũng không ép buộc xu hướng thứ hai.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết phân biệt (a) dân tộc theo nghĩa hẹp (tộc người), và (b) dân tộc theo nghĩa rộng (dân tộc - quốc gia).',
        need: ['c10_ethnic', 'c10_nation'],
        explain: 'Mỗi tộc người có ý thức tự giác, ngôn ngữ, văn hóa riêng — đó là dân tộc theo nghĩa hẹp (dân tộc - tộc người). Toàn thể nhân dân cùng một quốc gia, một nền kinh tế, một ý thức dân tộc chung — đó là dân tộc theo nghĩa rộng (dân tộc - quốc gia). Hai khái niệm không thể đánh đồng.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Việc cán bộ viết "dân tộc Đông Dương Quốc chỉ có một tộc người" mắc sai lầm gì?',
            options: ['Không sai, vì tộc đông nhất mới là "dân tộc thật"', 'Nhầm lẫn dân tộc theo nghĩa rộng (dân tộc - quốc gia, gồm mọi tộc người cùng quốc tịch) với dân tộc theo nghĩa hẹp (dân tộc - tộc người)', 'Chỉ là lỗi chính tả không quan trọng', 'Đúng về lý luận nhưng sai về chính trị'],
            answer: 1,
            explain: 'Dân tộc - quốc gia (nghĩa rộng) là cộng đồng ổn định gồm mọi tộc người làm thành nhân dân một nước; dân tộc - tộc người (nghĩa hẹp) là từng cộng đồng cụ thể trong đó. Đánh đồng hai khái niệm sẽ dẫn tới chính sách sai lầm, coi các tộc người thiểu số như "không phải dân tộc thật".',
          },
          {
            q: '2. Hai xu hướng khách quan trong quan hệ dân tộc cần được nhìn nhận thế nào?',
            options: ['Phải dùng vũ lực dập tắt ngay xu hướng đòi tự quyết, coi là phản loạn', 'Cả xu hướng tách ra tự quyết và xu hướng liên hiệp xích lại gần nhau đều là quy luật khách quan; chính sách đúng là tôn trọng và điều hòa hài hòa cả hai, không đàn áp cũng không ép buộc', 'Chỉ công nhận xu hướng liên hiệp, xóa bỏ xu hướng tách ra', 'Để mặc, không cần chính sách gì'],
            answer: 1,
            explain: 'Cả hai xu hướng — thức tỉnh ý thức dân tộc, đòi tự quyết và nhu cầu liên hiệp, hợp tác — đều khách quan. Chính sách khôn ngoan là tôn trọng quyền tự quyết chính đáng đồng thời chủ động thúc đẩy đoàn kết, xích lại gần nhau trên cơ sở tự nguyện, bình đẳng.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ NHẬN DIỆN ĐÚNG KHÁI NIỆM — Tuần sau', news: 'BÁO TIA SÁNG: "Chính sách dân tộc được điều chỉnh chính xác! Các tộc người miền biên viễn được tôn trọng bản sắc, đồng thời chính quyền chủ động xây dựng các chương trình giao lưu, đoàn kết." Cán bộ viết sai báo cáo trước đó được đào tạo lại.', uytin: +15 },
      mid: { headline: '◐ CÒN LẪN LỘN KHÁI NIỆM — Tuần sau', news: 'Chính sách chung chung, chưa phân biệt rõ nhu cầu riêng của từng tộc người, khiến một số nơi còn bỡ ngỡ.', uytin: +4 },
      bad: { headline: '✘ CHÍNH SÁCH SAI KHÁI NIỆM — Hậu quả nghiêm trọng', news: 'Báo cáo sai lọt qua, chính sách áp đặt một khuôn mẫu "dân tộc Kinh" cho toàn vùng biên viễn. Các tộc người thiểu số phản ứng dữ dội, cảm thấy bản sắc của mình bị phủ nhận.', uytin: -12 },
    },
    note: {
      title: 'Khái niệm dân tộc và hai xu hướng khách quan',
      text: 'Dân tộc được hiểu theo hai nghĩa: nghĩa rộng là dân tộc - quốc gia (cộng đồng ổn định làm thành nhân dân một nước, gắn với lãnh thổ, kinh tế, ngôn ngữ, nhà nước chung); nghĩa hẹp là dân tộc - tộc người (cộng đồng có chung ý thức tự giác tộc người, ngôn ngữ, văn hóa). Trong quan hệ dân tộc luôn tồn tại hai xu hướng khách quan: tách ra thành cộng đồng độc lập, và liên hiệp, xích lại gần nhau — cần tôn trọng và điều hòa cả hai.',
      ref: 'Giáo trình CNXHKH, Chương 6',
    },
  },

  // ============================================================
  'c11': {
    no: '011',
    title: 'Yêu sách của Thủ lĩnh Sơn tộc',
    concept: 'Quyền dân tộc tự quyết',
    brief: [
      { who: 'lan', text: 'Đồng chí, Thủ lĩnh tộc người vùng Sơn Cước vừa gửi yêu sách khẩn: đòi tách hẳn thành một vùng tự trị, không chịu sự quản lý của chính quyền trung ương nữa.' },
      { who: 'chunhiem', text: 'Đọc kỹ. Có khi nào đây là nguyện vọng chính đáng, có khi nào là bị ai đó xúi giục? Phải phân biệt rạch ròi trước khi trả lời.' },
    ],
    docs: [
      { kind: 'report', from: 'Yêu sách của Thủ lĩnh Sơn tộc', text: 'Chúng tôi yêu cầu: một, [[c11_grievance:được dùng tiếng nói, chữ viết riêng trong trường học, được giữ phong tục, không bị ép buộc theo lối sống của tộc khác]]; hai, [[c11_manipulated:phải tách hẳn khỏi Đông Dương Quốc ngay lập tức, cắt đứt mọi liên hệ, theo lời khuyên của một "cố vấn ẩn danh" mới đến vùng này tháng trước]].' },
      { kind: 'photo', img: 'thulinh-sontoc', caption: 'Thủ lĩnh tộc người vùng Sơn Cước' },
      { kind: 'testimony', from: 'Một già làng Sơn tộc', text: 'Bà con chúng tôi chỉ muốn được sống theo cách của mình, không ai cấm cản. Còn cái chuyện "cắt đứt hẳn" là do một người lạ mặt, ăn nói rất khéo, mới lên đây gần đây xúi bà con.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI PHẦN BỊ GIẬT DÂY: Trong yêu sách có một điều khoản không xuất phát từ nguyện vọng thật của Sơn tộc mà do kẻ lạ mặt xúi giục. Bấm khoanh nó lại.',
        need: ['c11_manipulated'],
        explain: 'Nguyện vọng giữ tiếng nói, phong tục là chính đáng và cần được tôn trọng. Nhưng yêu cầu "cắt đứt hẳn ngay lập tức" theo lời một "cố vấn ẩn danh" lạ mặt mới xuất hiện là dấu hiệu bị kích động, lợi dụng quyền tự quyết để phá vỡ khối đoàn kết dân tộc.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Quyền dân tộc tự quyết được hiểu đúng là gì?',
            options: ['Quyền của bất kỳ nhóm nhỏ nào tự ý ly khai trong mọi hoàn cảnh, bất kể động cơ', 'Quyền dân tộc tự quyết định vận mệnh, con đường phát triển, có thể lựa chọn tách ra hoặc tự nguyện liên hiệp trên cơ sở bình đẳng — không đồng nhất với thủ đoạn kích động ly khai', 'Quyền của dân tộc lớn áp đặt lên dân tộc nhỏ', 'Quyền chỉ tồn tại trên giấy, không có giá trị thực tế'],
            answer: 1,
            explain: 'Quyền tự quyết là quyền chính đáng của dân tộc trong việc lựa chọn con đường phát triển của mình, xuất phát từ hoàn cảnh cụ thể — nhưng không được đồng nhất với các thủ đoạn kích động ly khai từ bên ngoài, thứ lợi dụng vỏ bọc "tự quyết" để chia rẽ.',
          },
          {
            q: '2. Cách xử lý đúng đắn với yêu sách này?',
            options: ['Bác bỏ toàn bộ, kể cả nguyện vọng giữ tiếng nói và phong tục', 'Chấp nhận đáp ứng nguyện vọng chính đáng (ngôn ngữ, phong tục, giáo dục); đồng thời điều tra làm rõ và ngăn chặn kẻ xúi giục ly khai', 'Chấp nhận tách hẳn ngay theo đúng yêu sách', 'Đàn áp toàn bộ dân Sơn tộc để răn đe'],
            answer: 1,
            explain: 'Cần tách bạch: đáp ứng những nguyện vọng chính đáng về ngôn ngữ, văn hóa, phong tục — đó là quyền bình đẳng dân tộc; đồng thời kiên quyết điều tra, ngăn chặn kẻ đứng sau kích động ly khai đội lốt "cố vấn".',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ GIẢI QUYẾT ĐÚNG ĐẮN — Nửa tháng sau', news: 'BÁO TIA SÁNG: "Sơn tộc được mở trường dạy song ngữ, giữ trọn phong tục, đồng thời chính quyền phát hiện và trục xuất một kẻ lạ mặt chuyên xúi giục ly khai ở vùng biên." Bà con vui mừng, lòng tin vào chính quyền tăng.', uytin: +15 },
      mid: { headline: '◐ XỬ LÝ CÒN CHẬM — Nửa tháng sau', news: 'Yêu sách được đáp ứng một phần nhưng chậm trễ khiến bà con còn nghi ngại, trong khi kẻ xúi giục đã kịp lẩn trốn.', uytin: +4 },
      bad: { headline: '✘ ĐÁNH GIÁ SAI TÌNH HÌNH — Hậu quả nghiêm trọng', news: 'Chính quyền bác bỏ toàn bộ yêu sách, kể cả nguyện vọng chính đáng về tiếng nói, phong tục. Sơn tộc phẫn nộ, biểu tình nổ ra, và kẻ xúi giục nhân cơ hội càng lấn tới — chính là mưu đồ hắn nhắm tới từ đầu.', uytin: -12 },
    },
    note: {
      title: 'Quyền dân tộc tự quyết',
      text: 'Quyền dân tộc tự quyết là quyền của các dân tộc tự quyết định vận mệnh, chế độ chính trị và con đường phát triển của mình — có thể tách ra thành lập quốc gia độc lập hoặc tự nguyện liên hiệp với các dân tộc khác trên cơ sở bình đẳng. Việc thực hiện quyền này phải xuất phát từ hoàn cảnh lịch sử cụ thể và không được đồng nhất với các thủ đoạn kích động ly khai, chia rẽ khối đại đoàn kết dân tộc.',
      ref: 'Giáo trình CNXHKH, Chương 6',
    },
  },

  // ============================================================
  'c12': {
    no: '012',
    title: 'Sắc lệnh bình đẳng dân tộc',
    concept: 'Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin',
    brief: [
      { who: 'chunhiem', text: 'Sau vụ Sơn tộc, Ban quyết định soạn hẳn một sắc lệnh về chính sách dân tộc, để tránh những vụ việc tương tự về sau. Đồng chí xem lại bản dự thảo trước khi trình cấp trên.' },
      { who: 'lan', text: 'Có một điều khoản em thấy hơi lạ — nghe thì rất "đoàn kết" nhưng đọc kỹ lại thấy gờn gợn.' },
    ],
    docs: [
      { kind: 'report', from: 'Dự thảo Sắc lệnh về chính sách dân tộc', text: 'Điều 1: [[c12_equal:các tộc người trong Đông Dương Quốc đều bình đẳng, không phân biệt lớn nhỏ, trình độ phát triển]]. Điều 2: các tộc người được quyền tự quyết vận mệnh của mình trong khuôn khổ bình đẳng, tự nguyện. Điều 3: [[c12_trap:để "thuận tiện quản lý và đẩy nhanh phát triển", mọi tộc người thiểu số nên dần chuyển hẳn sang dùng một ngôn ngữ, một phong tục chung của tộc đa số]].' },
      { kind: 'photo', img: 'lophoc-songngu', caption: 'Lớp học song ngữ cho trẻ em miền núi' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI ĐIỀU KHOẢN CÀI BẪY: Trong dự thảo có một điều khoản đi ngược lại chính nguyên tắc bình đẳng dân tộc mà chính sắc lệnh vừa tuyên bố. Bấm khoanh nó lại.',
        need: ['c12_trap'],
        explain: 'Điều 3 núp bóng "thuận tiện quản lý" nhưng thực chất là ép buộc đồng hóa cưỡng bức — mọi tộc người thiểu số phải từ bỏ ngôn ngữ, phong tục để theo tộc đa số. Đây là hình thức của chủ nghĩa dân tộc lớn, mâu thuẫn trực tiếp với nguyên tắc bình đẳng vừa nêu ở Điều 1.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin gồm những nội dung nào?',
            options: ['Các dân tộc hoàn toàn bình đẳng; các dân tộc được quyền tự quyết; liên hiệp công nhân tất cả các dân tộc', 'Dân tộc lớn có đặc quyền lãnh đạo các dân tộc nhỏ', 'Chỉ cần bảo đảm bình đẳng về kinh tế, không cần về văn hóa - ngôn ngữ', 'Các dân tộc nên hợp nhất thành một nền văn hóa duy nhất càng nhanh càng tốt'],
            answer: 0,
            explain: 'Ba nội dung của Cương lĩnh dân tộc có quan hệ chặt chẽ: bình đẳng giữa các dân tộc, quyền tự quyết của các dân tộc, và liên hiệp công nhân tất cả các dân tộc — thống nhất giữa giải phóng dân tộc và giải phóng giai cấp.',
          },
          {
            q: '2. Điều 3 của dự thảo vi phạm nguyên tắc nào?',
            options: ['Không vi phạm gì, vì mục đích là "thuận tiện quản lý"', 'Vi phạm nguyên tắc bình đẳng dân tộc — đây là hình thức đồng hóa cưỡng bức, biểu hiện của chủ nghĩa dân tộc lớn mà chính sách dân tộc đúng đắn phải kiên quyết chống lại', 'Chỉ là vấn đề kỹ thuật hành chính, không liên quan lý luận', 'Đúng đắn vì giúp tiết kiệm chi phí giáo dục song ngữ'],
            answer: 1,
            explain: 'Chính sách dân tộc đúng đắn phải bảo đảm các dân tộc bình đẳng, đoàn kết, tôn trọng và giúp đỡ nhau cùng phát triển, chống mọi biểu hiện chia rẽ và cả chủ nghĩa dân tộc lớn (áp đặt, đồng hóa cưỡng bức) lẫn chủ nghĩa dân tộc hẹp hòi (ly khai, biệt lập).',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ SẮC LỆNH ĐƯỢC CHỈNH SỬA — Trước khi ban hành', news: 'BÁO TIA SÁNG: "Điều 3 gây tranh cãi được loại bỏ trước khi ban hành! Sắc lệnh dân tộc chính thức bảo đảm bình đẳng thực chất, tôn trọng ngôn ngữ và văn hóa của mọi tộc người." Miền biên viễn đón nhận tin vui.', uytin: +15 },
      mid: { headline: '◐ CHỈNH SỬA MUỘN — Sau khi đã lưu hành nội bộ', news: 'Điều 3 bị phát hiện và sửa nhưng bản dự thảo cũ đã kịp lưu hành trong vài cơ quan địa phương, gây ít nhiều hoang mang.', uytin: +4 },
      bad: { headline: '✘ SẮC LỆNH SAI LẦM ĐƯỢC BAN HÀNH — Hậu quả nghiêm trọng', news: 'Điều 3 lọt qua và được ban hành. Nhiều tộc người thiểu số phản ứng gay gắt trước chính sách đồng hóa trá hình, coi đây là sự phản bội lời hứa bình đẳng — đúng như Ông Cố Vấn từng ngầm mong đợi.', uytin: -12 },
    },
    note: {
      title: 'Cương lĩnh dân tộc của chủ nghĩa Mác - Lênin',
      text: 'Cương lĩnh dân tộc gồm ba nội dung thống nhất: các dân tộc hoàn toàn bình đẳng, các dân tộc được quyền tự quyết, và liên hiệp công nhân tất cả các dân tộc. Chính sách dân tộc đúng đắn phải chống cả hai biểu hiện lệch lạc: chủ nghĩa dân tộc lớn (áp đặt, đồng hóa cưỡng bức dân tộc thiểu số) và chủ nghĩa dân tộc hẹp hòi (chia rẽ, ly khai).',
      ref: 'Giáo trình CNXHKH, Chương 6',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM — TẬP IV
  // ============================================================
  'boss4': {
    no: '00W',
    type: 'boss',
    title: 'Bản phúc trình thứ tư của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 6 (phần Dân tộc): bác bỏ luận điệu kích động chia rẽ dân tộc',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Chính Ông Cố Vấn là kẻ đứng sau vụ Sơn tộc — giờ hắn đã về xuôi, gửi ngay một bản phúc trình biện minh cho "chính sách dân tộc mới" của hắn.' },
      { who: 'covan', text: 'Tôi chỉ muốn tốt cho miền núi thôi mà. Đọc đi, biết đâu các cậu thấy tôi có lý — dẹp bớt rắc rối "dân tộc dân tiếc" đi cho gọn quốc gia.' },
      { who: 'chunhiem', text: 'Hắn đang định gieo rắc chia rẽ ngay trong lòng dân tộc. Soi số liệu giả, rồi phản bác cho tan nát luận điệu của hắn.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình thứ tư của Ông Cố Vấn', text: 'Qua "khảo sát vùng cao", tôi thấy: [[c_fake4:82% người dân tộc thiểu số được hỏi muốn tách hẳn thành các tiểu quốc riêng, không muốn dính líu gì đến Đông Dương Quốc nữa]]. Vậy nên nên để họ tự lo lấy, tách khỏi quốc gia là giải pháp "nhân đạo" nhất.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình có một "số liệu khảo sát" bịa đặt để kích động ly khai. Bấm khoanh nó lại.',
        need: ['c_fake4'],
        explain: 'Con số "82%" không có nguồn, không nêu ai khảo sát ở đâu — là chiêu bịa số liệu quen thuộc, lần này nhằm mục đích nguy hiểm hơn: kích động chia rẽ, ly khai ngay trong lòng dân tộc.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Quốc gia đa tộc người chỉ toàn rắc rối. Tốt nhất nên để từng tộc người tách hẳn thành các tiểu quốc riêng, xong xuôi, đỡ đau đầu quản lý!"',
            options: [
              'Đúng, chia tách sẽ giải quyết gọn mọi mâu thuẫn',
              'Quan hệ dân tộc luôn có hai xu hướng khách quan — vừa có nhu cầu tự quyết, vừa có nhu cầu liên hiệp xích lại gần nhau; giải pháp đúng là bảo đảm bình đẳng, tôn trọng bản sắc trong một khối đoàn kết, không phải chia cắt cực đoan',
              'Chỉ nên giữ tộc người đông nhất, các tộc khác nên tự tách ra',
              'Vấn đề dân tộc không quan trọng bằng vấn đề kinh tế'],
            answer: 1,
            explain: 'Chia cắt cực đoan không phải là giải pháp — nó phủ nhận xu hướng liên hiệp khách quan và bỏ mặc các tộc người nhỏ trước những khó khăn khi đơn độc. Chính sách đúng là bình đẳng, đoàn kết trong đa dạng, như đã áp dụng với Sơn tộc.',
          },
          {
            claim: '"Bình đẳng dân tộc chỉ là khẩu hiệu tuyên truyền suông, thực tế thì tộc đông dân, kinh tế mạnh vẫn luôn có tiếng nói lớn hơn — nên cứ để tự nhiên như vậy, đừng giả vờ bình đẳng."',
            options: [
              'Đúng, bình đẳng dân tộc chỉ là hình thức',
              'Bình đẳng dân tộc là nguyên tắc phải được bảo đảm thực chất bằng chính sách cụ thể (ngôn ngữ, giáo dục, đại diện chính trị) — không phải "tự nhiên mà có", càng không thể mặc kệ cho tộc mạnh lấn át tộc yếu',
              'Chỉ nên bình đẳng trên giấy tờ pháp lý, không cần trong đời sống thực tế',
              'Bình đẳng dân tộc chỉ cần thiết ở những nước giàu'],
            answer: 1,
            explain: 'Bình đẳng dân tộc không tự nhiên mà có — nó đòi hỏi chính sách chủ động: bảo đảm ngôn ngữ, giáo dục, đại diện chính trị cho các tộc người thiểu số. Bỏ mặc "tự nhiên" chính là cách hợp thức hóa cho tộc mạnh lấn át tộc yếu, như chính Điều 3 từng cố cài vào sắc lệnh.',
          },
          {
            claim: '"Xu hướng các dân tộc liên hiệp, xích lại gần nhau thực chất chỉ là cách gọi khác của việc ép buộc đồng hóa — nên bác bỏ hoàn toàn khái niệm này."',
            options: [
              'Đúng, mọi hình thức liên hiệp đều là đồng hóa trá hình',
              'Liên hiệp, xích lại gần nhau trên cơ sở tự nguyện, bình đẳng là một xu hướng khách quan, khác về bản chất với đồng hóa cưỡng bức; đánh đồng hai điều này là cách ngụy biện để phá vỡ đoàn kết dân tộc',
              'Chỉ nên liên hiệp trong lĩnh vực kinh tế, tuyệt đối không trong văn hóa',
              'Nên xóa bỏ hẳn khái niệm liên hiệp dân tộc'],
            answer: 1,
            explain: 'Liên hiệp tự nguyện, bình đẳng (như học chung ngôn ngữ phổ thông để giao tiếp, hợp tác kinh tế - văn hóa) hoàn toàn khác bản chất với đồng hóa cưỡng bức (ép từ bỏ tiếng nói, phong tục riêng như Điều 3 từng toan tính). Đánh đồng hai điều này là ngụy biện nguy hiểm.',
          },
        ],
      },
    ],
    winText: 'Âm mưu của Ông Cố Vấn ở miền biên viễn bị phơi bày trọn vẹn trước cấp trên — từ vụ Sơn tộc đến bản phúc trình này đều là một tay hắn dàn dựng. Hắn bị áp giải khỏi vùng biên ngay trong đêm. Đồng chí Chủ nhiệm thở phào: "Dân tộc đoàn kết được giữ vững. Nhưng còn một mặt trận nữa hắn chưa từng bỏ qua — đức tin của con người."',
    loseText: 'Một vài luận điệu chia rẽ của hắn vẫn gieo được hoài nghi trong vài báo cáo cấp trên. Ông Cố Vấn cười nhạt rút lui tạm thời: "Miền núi còn dài, còn nhiều dịp." Phải củng cố lý luận và đối chất lại!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu kích động chia rẽ dân tộc',
      text: 'Ba luận điệu xuyên tạc thường gặp: (1) cổ súy chia cắt cực đoan, phủ nhận xu hướng liên hiệp khách quan; (2) phủ nhận khả năng bình đẳng dân tộc thực chất, biện minh cho tộc mạnh lấn át tộc yếu; (3) đánh đồng liên hiệp tự nguyện với đồng hóa cưỡng bức để bác bỏ mọi hình thức đoàn kết. Vũ khí bác bỏ: cương lĩnh dân tộc của chủ nghĩa Mác - Lênin — bình đẳng, tự quyết, liên hiệp — với bình đẳng và liên hiệp được bảo đảm bằng chính sách cụ thể, không phải khẩu hiệu suông.',
      ref: 'Giáo trình CNXHKH, Chương 6 (tổng hợp, phần Dân tộc)',
    },
  },

  // ============================================================
  // TẬP V — ĐỨC TIN (Chương 6, phần Tôn giáo)
  // ============================================================
  'c13': {
    no: '013',
    title: 'Đơn xin đóng cửa chùa làng',
    concept: 'Bản chất và nguồn gốc của tôn giáo',
    brief: [
      { who: 'lan', text: 'Đồng chí, một cán bộ xã vừa gửi đơn xin đóng cửa toàn bộ đình chùa trong xã, nói là để "dứt điểm mê tín, xây xã hội khoa học ngay lập tức".' },
      { who: 'chunhiem', text: 'Nóng vội kiểu này thường gây họa hơn là ích. Đọc kỹ lá đơn và ý kiến bà con, rồi cho tôi biết nên xử lý sao.' },
    ],
    docs: [
      { kind: 'report', from: 'Đơn đề nghị của cán bộ xã', text: 'Kính đề nghị cấp trên cho phép [[c13_radical:đóng cửa toàn bộ đình, chùa, nhà thờ trong xã ngay lập tức, cấm mọi hình thức thờ cúng]], vì đây là "tàn dư mê tín cần xóa bỏ để xây dựng con người mới xã hội chủ nghĩa".' },
      { kind: 'photo', img: 'chua-lang', caption: 'Ngôi chùa làng cổ, nơi bà con vẫn thắp hương mỗi ngày' },
      { kind: 'testimony', from: 'Bà con trong xã (nhiều ý kiến góp lại)', text: 'Chúng tôi thắp hương cho ông bà tổ tiên từ đời này qua đời khác, đâu có hại ai. [[c13_root:Đời sống còn nhiều bấp bênh, thiên tai mất mùa, ốm đau không chữa được — đi lễ chùa cũng là để tìm chút yên lòng]], chứ không ai lấy đó chống phá chính quyền cả.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết cho thấy (a) đề nghị của cán bộ xã là nóng vội, xâm phạm quyền tự do tín ngưỡng, và (b) nguồn gốc tâm lý - kinh tế xã hội khiến tôn giáo còn tồn tại trong đời sống nhân dân.',
        need: ['c13_radical', 'c13_root'],
        explain: 'Đòi đóng cửa toàn bộ nơi thờ tự và cấm thờ cúng là xâm phạm quyền tự do tín ngưỡng chính đáng của nhân dân. Trong khi đó, đời sống còn nhiều khó khăn, bấp bênh trước thiên tai, bệnh tật khiến nhu cầu tìm sự an ủi tinh thần qua tín ngưỡng vẫn tồn tại khách quan — đó chính là nguồn gốc kinh tế - xã hội và tâm lý của tôn giáo.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Theo chủ nghĩa Mác - Lênin, tôn giáo có những nguồn gốc cơ bản nào?',
            options: ['Chỉ có nguồn gốc từ sự lừa dối của giới tăng lữ', 'Nguồn gốc tự nhiên, kinh tế - xã hội, nhận thức và tâm lý — những nguồn gốc này có thể còn tồn tại lâu dài kể cả trong xã hội mới', 'Chỉ là hiện tượng nhất thời sẽ tự biến mất trong vài năm', 'Không có nguồn gốc khách quan nào cả'],
            answer: 1,
            explain: 'Tôn giáo nảy sinh từ sự bất lực trước tự nhiên, từ các quan hệ kinh tế - xã hội còn bất trắc, từ giới hạn của nhận thức và từ nhu cầu tâm lý con người. Những nguồn gốc này không biến mất ngay, nên tôn giáo còn tồn tại lâu dài trong quá trình xây dựng xã hội mới.',
          },
          {
            q: '2. Cách xử lý đúng đắn với đề nghị "đóng cửa toàn bộ nơi thờ tự"?',
            options: ['Đồng ý ngay để đẩy nhanh xây dựng "con người mới"', 'Bác bỏ đề nghị nóng vội; tôn trọng quyền tự do tín ngưỡng của nhân dân, không dùng mệnh lệnh hành chính để xóa bỏ tôn giáo', 'Đóng cửa một nửa cho vừa phải', 'Giao cho địa phương tự quyết định không cần nguyên tắc chung'],
            answer: 1,
            explain: 'Không thể xóa bỏ tôn giáo bằng mệnh lệnh hành chính khi nguồn gốc của nó vẫn còn tồn tại khách quan trong đời sống. Nguyên tắc đúng là tôn trọng quyền tự do tín ngưỡng và quyền không tín ngưỡng của nhân dân.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ ĐƠN ĐỀ NGHỊ BỊ BÁC BỎ — Tuần sau', news: 'BÁO TIA SÁNG: "Chùa làng vẫn rộng mở đón bà con thắp hương! Cán bộ xã nóng vội được nhắc nhở và giải thích lại nguyên tắc tự do tín ngưỡng." Lòng dân yên ổn, tin tưởng chính quyền hơn.', uytin: +15 },
      mid: { headline: '◐ XỬ LÝ CÒN LƯNG CHỪNG — Tuần sau', news: 'Đơn bị bác nhưng cách giải thích còn qua loa khiến một số cán bộ địa phương vẫn hoang mang về ranh giới đúng-sai.', uytin: +4 },
      bad: { headline: '✘ ĐÓNG CỬA NƠI THỜ TỰ — Hậu quả nghiêm trọng', news: 'Đề nghị được chấp thuận, đình chùa trong xã bị đóng cửa. Bà con phẫn nộ, coi đây là xâm phạm thô bạo vào đời sống tinh thần, lòng tin vào chính quyền sứt mẻ nghiêm trọng.', uytin: -12 },
    },
    note: {
      title: 'Bản chất và nguồn gốc của tôn giáo',
      text: 'Tôn giáo là một hình thái ý thức xã hội phản ánh hư ảo hiện thực khách quan, đồng thời tồn tại như một thực thể xã hội có giáo lý, nghi lễ, tổ chức. Tôn giáo có bốn nguồn gốc: tự nhiên, kinh tế - xã hội, nhận thức và tâm lý — những nguồn gốc này có thể tiếp tục tồn tại lâu dài trong quá trình xây dựng xã hội mới, nên không thể xóa bỏ tôn giáo bằng mệnh lệnh hành chính.',
      ref: 'Giáo trình CNXHKH, Chương 6',
    },
  },

  // ============================================================
  'c14': {
    no: '014',
    title: 'Vụ thầy cúng giả danh',
    concept: 'Nguyên tắc giải quyết vấn đề tôn giáo trong thời kỳ quá độ',
    brief: [
      { who: 'chunhiem', text: 'Có một kẻ tự xưng "thầy cúng cao tay", lừa tiền bạc của dân làng bằng những lời bịa đặt về "trừ tà, giải hạn". Dân bức xúc, nhưng cách xử lý sau đó mới đáng lo.' },
      { who: 'lan', text: 'Đúng vậy — sau vụ này, có cán bộ đề nghị cấm luôn mọi hình thức cúng bái, lễ chùa trong cả vùng để "trừ hậu họa".' },
    ],
    docs: [
      { kind: 'report', from: 'Báo cáo công an xã', text: 'Đối tượng tên Kh. tự xưng "thầy cúng", đã [[c14_crime:thu tiền của hơn 20 hộ dân bằng lời lẽ bịa đặt về "vong theo", "giải hạn", chiếm đoạt tổng cộng hơn 300 đồng bạc]] — đây là hành vi lừa đảo trục lợi, vi phạm pháp luật, không phải hoạt động tín ngưỡng chính đáng.' },
      { kind: 'photo', img: 'le-cungbai', caption: 'Một buổi lễ cúng bái tại nhà dân trong xóm' },
      { kind: 'testimony', from: 'Đề xuất của một cán bộ sau vụ việc', text: 'Nhân vụ này, tôi đề nghị [[c14_overreach:cấm luôn mọi hình thức cúng bái, lễ chùa, thờ cúng tổ tiên trong toàn vùng để tránh tái diễn]], cho chắc ăn.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'TRUY TÌM CÁI BẪY: Trong đề xuất xử lý có một phần đi quá xa, đánh đồng hành vi lừa đảo với tín ngưỡng chính đáng của toàn dân. Bấm khoanh nó lại.',
        need: ['c14_overreach'],
        explain: 'Hành vi lừa đảo của "thầy cúng" Kh. là vi phạm pháp luật, cần xử lý nghiêm theo đúng bản chất của nó. Nhưng đề xuất "cấm luôn mọi hình thức cúng bái, thờ cúng tổ tiên trong toàn vùng" lại đánh đồng nó với tín ngưỡng chính đáng của toàn thể nhân dân — đây là sự nhầm lẫn nguy hiểm giữa mặt chính trị (vi phạm pháp luật) và mặt tư tưởng (tín ngưỡng).',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Nguyên tắc nào đúng khi giải quyết vấn đề tôn giáo trong thời kỳ quá độ?',
            options: ['Cấm tiệt mọi hoạt động tín ngưỡng để tránh rủi ro', 'Tôn trọng quyền tự do tín ngưỡng và quyền không tín ngưỡng của nhân dân; đồng thời phân biệt rõ mặt tư tưởng (tín ngưỡng chính đáng) với mặt chính trị (hành vi lợi dụng tôn giáo vi phạm pháp luật) để xử lý đúng đối tượng', 'Đồng nhất mọi hoạt động tôn giáo với hoạt động chính trị phản động', 'Chỉ xử lý khi có báo chí lên tiếng'],
            answer: 1,
            explain: 'Nguyên tắc cốt lõi là tôn trọng tự do tín ngưỡng và không tín ngưỡng, đồng thời phân biệt mặt tư tưởng với mặt chính trị: tín ngưỡng chính đáng cần được bảo vệ, còn hành vi lợi dụng danh nghĩa tôn giáo để lừa đảo, trục lợi, vi phạm pháp luật thì phải xử lý nghiêm theo đúng bản chất vi phạm của nó.',
          },
          {
            q: '2. Xử lý đúng đắn trong vụ việc này là gì?',
            options: ['Xử lý nghiêm đối tượng Kh. theo pháp luật về hành vi lừa đảo; đồng thời bác bỏ đề xuất cấm tín ngưỡng chung của toàn vùng, giải thích rõ cho cán bộ và nhân dân', 'Xử lý Kh. và cấm luôn tín ngưỡng của cả vùng cho chắc', 'Không xử lý Kh. vì đó cũng là một dạng tín ngưỡng', 'Chuyển hồ sơ sang cấp trên và không cần làm gì thêm ở địa phương'],
            answer: 0,
            explain: 'Cần tách bạch: xử lý nghiêm minh hành vi lừa đảo trục lợi của Kh. theo đúng pháp luật, đồng thời kiên quyết bảo vệ quyền tự do tín ngưỡng chính đáng của đại đa số nhân dân, tránh để một vụ việc cá biệt bị lợi dụng thành cái cớ xâm phạm quyền chung.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ XỬ LÝ ĐÚNG NGƯỜI ĐÚNG TỘI — Tuần sau', news: 'BÁO TIA SÁNG: "Đối tượng lừa đảo giả danh thầy cúng bị xử lý theo pháp luật, trong khi các hoạt động tín ngưỡng chính đáng của bà con vẫn diễn ra bình thường." Nhân dân yên tâm, tin tưởng vào sự công minh của chính quyền.', uytin: +15 },
      mid: { headline: '◐ CÒN NHẦM LẪN — Tuần sau', news: 'Kh. bị xử lý nhưng đề xuất cấm đoán chung vẫn được cân nhắc một thời gian trước khi bác bỏ, khiến bà con hoang mang không cần thiết.', uytin: +4 },
      bad: { headline: '✘ ĐÁNH ĐỒNG SAI LẦM — Hậu quả nghiêm trọng', news: 'Đề xuất cấm mọi hình thức cúng bái được thông qua theo sau vụ Kh., khiến cả vùng bị tước quyền tự do tín ngưỡng chỉ vì hành vi của một kẻ lừa đảo. Bà con phẫn nộ, cho rằng chính quyền đánh đồng oan uổng.', uytin: -12 },
    },
    note: {
      title: 'Nguyên tắc giải quyết vấn đề tôn giáo',
      text: 'Giải quyết vấn đề tôn giáo phải tôn trọng quyền tự do tín ngưỡng và quyền không tín ngưỡng của nhân dân, đồng thời phân biệt rõ mặt tư tưởng (tín ngưỡng chính đáng) với mặt chính trị (hành vi lợi dụng tôn giáo để vi phạm pháp luật, trục lợi, chống phá). Xử lý sai — hoặc quá tay, hoặc buông lỏng — đều gây tổn hại đến lòng tin của nhân dân.',
      ref: 'Giáo trình CNXHKH, Chương 6',
    },
  },

  // ============================================================
  'c15': {
    no: '015',
    title: 'Kế hoạch vận động đồng bào tôn giáo',
    concept: 'Công tác tôn giáo và mối quan hệ dân tộc - tôn giáo',
    brief: [
      { who: 'chunhiem', text: 'Sau hai vụ việc vừa rồi, Ban quyết định xây kế hoạch bài bản về công tác tôn giáo, thay vì chạy theo xử lý từng vụ lẻ tẻ. Đồng chí xếp mỗi hoạt động đề xuất vào đúng loại của nó.' },
      { who: 'lan', text: 'Nhớ là công tác tôn giáo cốt lõi là công tác vận động quần chúng, không phải chỉ có cấm với phạt.' },
    ],
    docs: [
      { kind: 'testimony', from: 'Ghi chú của Chủ nhiệm', text: 'Ba nhóm việc cần phân biệt: TÔN TRỌNG TỰ DO TÍN NGƯỠNG (để nhân dân sinh hoạt tín ngưỡng bình thường); VẬN ĐỘNG QUẦN CHÚNG (mời chức sắc, đồng bào tôn giáo tham gia xây dựng đất nước, củng cố đại đoàn kết); XỬ LÝ VI PHẠM PHÁP LUẬT (chỉ áp dụng khi có hành vi lợi dụng tôn giáo để trục lợi, chống phá, chia rẽ).' },
      { kind: 'photo', img: 'mattrantongiao', caption: 'Buổi họp Mặt trận đoàn kết dân tộc - tôn giáo' },
    ],
    steps: [
      {
        type: 'sort',
        prompt: 'PHÂN LOẠI HOẠT ĐỘNG: Chạm một hoạt động rồi chạm đúng nhóm việc của nó.',
        bins: [
          { id: 'td', label: 'Tôn trọng tự do tín ngưỡng' },
          { id: 'vd', label: 'Vận động quần chúng' },
          { id: 'xl', label: 'Xử lý vi phạm pháp luật' },
        ],
        items: [
          { name: 'Cho phép tổ chức lễ hội chùa làng hằng năm như thường lệ, không cần xin phép rườm rà', bin: 'td' },
          { name: 'Mời các chức sắc tôn giáo có uy tín tham gia Mặt trận đoàn kết dân tộc - tôn giáo địa phương', bin: 'vd' },
          { name: 'Điều tra, xử lý nhóm in ấn tài liệu giả danh tôn giáo để kích động chia rẽ giữa các cộng đồng tín ngưỡng', bin: 'xl' },
          { name: 'Xử lý đối tượng giả danh thầy cúng lừa tiền dân (vụ Kh.)', bin: 'xl' },
        ],
        explain: 'Sinh hoạt tín ngưỡng bình thường của nhân dân cần được tôn trọng không cần rào cản hành chính. Mời chức sắc tham gia xây dựng đất nước thuộc về công tác vận động quần chúng — cốt lõi của công tác tôn giáo. Còn hành vi lợi dụng danh nghĩa tôn giáo để lừa đảo hay kích động chia rẽ phải bị xử lý theo đúng pháp luật, không liên quan đến tín ngưỡng chính đáng.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Nội dung cốt lõi của công tác tôn giáo ở Việt Nam là gì?',
            options: ['Cấm đoán và kiểm soát chặt chẽ mọi hoạt động tín ngưỡng', 'Công tác vận động quần chúng — phát huy tinh thần yêu nước, đoàn kết của đồng bào tôn giáo, gắn với phát triển kinh tế, văn hóa, xã hội', 'Chỉ quản lý hành chính các cơ sở thờ tự', 'Tách đồng bào tôn giáo khỏi khối đại đoàn kết dân tộc để dễ quản lý'],
            answer: 1,
            explain: 'Công tác tôn giáo về bản chất là công tác vận động quần chúng, nhằm phát huy tinh thần yêu nước, đoàn kết của đồng bào có đạo, đồng thời chăm lo đời sống kinh tế, văn hóa, xã hội cho họ — không phải chỉ là việc quản lý, cấm đoán.',
          },
          {
            q: '2. Định hướng đúng khi giải quyết mối quan hệ dân tộc và tôn giáo?',
            options: ['Ưu tiên một dân tộc và một tôn giáo duy nhất, hạn chế các tôn giáo khác', 'Củng cố đại đoàn kết toàn dân tộc và đoàn kết tôn giáo; đồng thời chủ động phòng ngừa, đấu tranh với mọi âm mưu lợi dụng dân tộc, tôn giáo để chia rẽ', 'Tách hẳn đồng bào tôn giáo ra khỏi đời sống chính trị - xã hội chung', 'Không cần quan tâm gì đến mối quan hệ này'],
            answer: 1,
            explain: 'Đoàn kết dân tộc và đoàn kết tôn giáo là vấn đề chiến lược, lâu dài của cách mạng Việt Nam. Định hướng đúng là vừa phát huy các giá trị tích cực, vừa chủ động phòng ngừa và đấu tranh với âm mưu lợi dụng dân tộc, tôn giáo để chia rẽ khối đại đoàn kết — như những gì Ông Cố Vấn từng toan tính.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ KẾ HOẠCH TOÀN DIỆN — Quý sau', news: 'BÁO TIA SÁNG: "Công tác tôn giáo đi vào nền nếp! Đồng bào các tôn giáo yên tâm sinh hoạt tín ngưỡng, đồng thời tích cực tham gia xây dựng đất nước qua Mặt trận đoàn kết." Vài kẻ lợi dụng tôn giáo để chia rẽ bị xử lý kịp thời, không gây được sóng gió.', uytin: +15 },
      mid: { headline: '◐ TRIỂN KHAI CÒN THIẾU NHẤT QUÁN — Quý sau', news: 'Ba nhóm việc được thực hiện nhưng ranh giới đôi khi còn lẫn lộn ở cấp cơ sở, gây một số hiểu lầm không đáng có.', uytin: +4 },
      bad: { headline: '✘ NHẦM LẪN NGHIÊM TRỌNG — Hậu quả nghiêm trọng', news: 'Việc phân loại sai khiến vừa có nơi đàn áp tín ngưỡng chính đáng, vừa có nơi buông lỏng để kẻ xấu lợi dụng tôn giáo kích động chia rẽ. Cả hai sai lầm cùng lúc làm suy yếu khối đại đoàn kết dân tộc - tôn giáo.', uytin: -12 },
    },
    note: {
      title: 'Công tác tôn giáo và mối quan hệ dân tộc - tôn giáo',
      text: 'Công tác tôn giáo về bản chất là công tác vận động quần chúng, nhằm phát huy tinh thần yêu nước, đoàn kết của đồng bào tôn giáo và chăm lo đời sống của họ — là trách nhiệm của cả hệ thống chính trị. Đoàn kết dân tộc và đoàn kết tôn giáo là vấn đề chiến lược, cơ bản, lâu dài của cách mạng; cần vừa phát huy giá trị tích cực, vừa chủ động phòng ngừa và đấu tranh với mọi âm mưu lợi dụng dân tộc, tôn giáo để chia rẽ.',
      ref: 'Giáo trình CNXHKH, Chương 6',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM — TẬP V
  // ============================================================
  'boss5': {
    no: '00V',
    type: 'boss',
    title: 'Bản phúc trình thứ năm của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 6 (phần Tôn giáo): bác bỏ luận điệu xuyên tạc về tín ngưỡng',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Ông Cố Vấn lại xuất hiện, lần này đóng vai "nhà cải cách cấp tiến", gửi phúc trình đòi thay đổi hẳn chính sách tôn giáo.' },
      { who: 'covan', text: 'Cán bộ trẻ à, lần này tôi đứng về phía "khoa học" hoàn toàn đấy nhé. Đọc kỹ đi, biết đâu thấy tôi cấp tiến hơn cả các cậu.' },
      { who: 'chunhiem', text: 'Càng "cấp tiến" kiểu đó càng phải dè chừng — hắn hay đội lốt cực đoan này để phá hoại chỗ khác. Soi số liệu giả, rồi phản bác tới cùng.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình thứ năm của Ông Cố Vấn', text: 'Qua "thống kê nội bộ", tôi phát hiện: [[c_fake5:94% thanh niên được hỏi cho rằng nên cấm hẳn mọi hoạt động tôn giáo để xã hội "văn minh, khoa học" hơn]]. Vậy nên cần dẹp bỏ hoàn toàn các cơ sở thờ tự, càng nhanh càng thể hiện quyết tâm cách mạng.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình có một "số liệu thống kê" bịa đặt nhằm cổ súy đàn áp tôn giáo. Bấm khoanh nó lại.',
        need: ['c_fake5'],
        explain: 'Con số "94%" không rõ nguồn, không có phương pháp — là chiêu bịa số liệu quen thuộc của Cố Vấn, lần này núp bóng "cấp tiến, khoa học" để cổ súy đàn áp tôn giáo, đi ngược nguyên tắc tôn trọng tự do tín ngưỡng.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Tôn giáo là mê tín lạc hậu, cản trở tiến bộ khoa học — nên cấm tiệt hoàn toàn mọi hoạt động tín ngưỡng ngay lập tức mới là thực sự cách mạng!"',
            options: [
              'Đúng, cấm tiệt tôn giáo là thể hiện quyết tâm cách mạng',
              'Tôn giáo có nguồn gốc khách quan (tự nhiên, kinh tế - xã hội, nhận thức, tâm lý) và còn tồn tại lâu dài; nguyên tắc đúng là tôn trọng quyền tự do tín ngưỡng, không dùng mệnh lệnh hành chính để cấm đoán',
              'Chỉ nên cấm tôn giáo ở thành thị, giữ lại ở nông thôn',
              'Nên thay tôn giáo bằng một tôn giáo nhà nước duy nhất'],
            answer: 1,
            explain: 'Cấm đoán cực đoan không xóa bỏ được nguồn gốc khách quan của tôn giáo mà chỉ gây phản ứng dữ dội trong nhân dân — như chính vụ "đơn xin đóng cửa chùa làng" từng cho thấy. Nguyên tắc đúng đắn là tôn trọng tự do tín ngưỡng.',
          },
          {
            claim: '"Đã tôn trọng tự do tín ngưỡng thì nên để tôn giáo hoàn toàn tự do, không cần quản lý gì hết, kể cả khi có kẻ lợi dụng danh nghĩa tôn giáo để lừa đảo hay kích động."',
            options: [
              'Đúng, tự do tuyệt đối không cần bất kỳ giới hạn nào',
              'Tự do tín ngưỡng không đồng nghĩa với buông lỏng quản lý; phải phân biệt mặt tư tưởng (tín ngưỡng chính đáng, cần tôn trọng) với mặt chính trị (hành vi lợi dụng tôn giáo vi phạm pháp luật, cần xử lý nghiêm) — như vụ thầy cúng giả danh',
              'Nên giao toàn quyền quản lý tôn giáo cho các chức sắc, Nhà nước không can thiệp',
              'Không cần luật pháp nào điều chỉnh hoạt động tôn giáo'],
            answer: 1,
            explain: 'Buông lỏng hoàn toàn cũng nguy hiểm không kém đàn áp cực đoan — nó để ngỏ cho kẻ xấu núp bóng tôn giáo lừa đảo, trục lợi, kích động chia rẽ. Nguyên tắc đúng là tôn trọng tín ngưỡng chính đáng đi đôi với xử lý nghiêm hành vi lợi dụng vi phạm pháp luật.',
          },
          {
            claim: '"Đồng bào có đạo với đồng bào không có đạo vốn dĩ khác biệt sâu sắc — nên tách riêng hai khối này ra, đừng gộp chung vào một khối đại đoàn kết cho rắc rối."',
            options: [
              'Đúng, nên tổ chức riêng biệt hai khối để dễ quản lý',
              'Đoàn kết dân tộc và đoàn kết tôn giáo là vấn đề chiến lược, lâu dài; đồng bào có đạo và không có đạo đều là một khối thống nhất trong đại đoàn kết toàn dân tộc, việc chia tách chỉ phục vụ mưu đồ ly gián',
              'Chỉ nên đoàn kết trong phạm vi kinh tế, không cần trong đời sống tinh thần',
              'Đại đoàn kết dân tộc không liên quan gì đến vấn đề tôn giáo'],
            answer: 1,
            explain: 'Đề xuất tách riêng đồng bào có đạo và không có đạo thành hai khối chính là một hình thức chia rẽ trá hình. Đồng bào tôn giáo là một bộ phận không thể tách rời của khối đại đoàn kết toàn dân tộc — đúng như nguyên tắc đã áp dụng thành công ở kế hoạch vận động vừa qua.',
          },
        ],
      },
    ],
    winText: 'Cái vỏ bọc "cấp tiến, khoa học" của Ông Cố Vấn sụp đổ ngay trước cấp trên — hóa ra hắn chỉ đang tìm cách châm ngòi mâu thuẫn tôn giáo để làm suy yếu khối đoàn kết. Hắn bị lột mặt nạ và trục xuất khỏi mọi vị trí tư vấn còn sót lại. Đồng chí Chủ nhiệm khẽ thở dài: "Năm lần thua liền, nhưng loại người này không bao giờ dừng hẳn đâu, đồng chí ạ."',
    loseText: 'Vài luận điệu "cấp tiến" của hắn vẫn gieo được nghi hoặc lên cấp trên về chính sách tôn giáo. Ông Cố Vấn nhếch mép: "Thấy chưa, khoác áo tiến bộ vẫn dễ lọt hơn." Phải củng cố lý luận và đối chất lại!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu xuyên tạc về tôn giáo',
      text: 'Ba luận điệu xuyên tạc thường gặp: (1) đòi cấm đoán cực đoan mọi hoạt động tín ngưỡng nhân danh "khoa học, tiến bộ"; (2) đòi buông lỏng hoàn toàn, không phân biệt tín ngưỡng chính đáng với hành vi lợi dụng tôn giáo vi phạm pháp luật; (3) đòi tách đồng bào tôn giáo ra khỏi khối đại đoàn kết dân tộc. Vũ khí bác bỏ: nguyên tắc tôn trọng tự do tín ngưỡng đi đôi với xử lý nghiêm hành vi lợi dụng, và nguyên tắc đại đoàn kết dân tộc - tôn giáo là chiến lược lâu dài.',
      ref: 'Giáo trình CNXHKH, Chương 6 (tổng hợp, phần Tôn giáo)',
    },
  },

  // ============================================================
  // TẬP VI — TỔ ẤM (Chương 7, phần Vị trí & Chức năng gia đình)
  // ============================================================
  'c16': {
    no: '016',
    title: 'Hồ sơ một tổ ấm không đăng ký',
    concept: 'Hai mối quan hệ cơ bản của gia đình và vị trí tế bào xã hội',
    brief: [
      { who: 'lan', text: 'Đồng chí, có tranh chấp ở khu Cầu Đen: một cặp vợ chồng sống chung, có con chung nhiều năm nhưng chưa từng đăng ký kết hôn. Họ hàng hai bên tranh cãi xem đây có phải "gia đình thật" không.' },
      { who: 'chunhiem', text: 'Đọc kỹ hồ sơ, xác định cho rõ hai mối quan hệ nào mới thật sự làm nên một gia đình.' },
    ],
    docs: [
      { kind: 'report', from: 'Đơn trình bày của người vợ', text: 'Tôi và anh nhà tôi [[c16_marriage:về sống chung, thề nguyện với nhau như vợ chồng đã tám năm nay]], dù chưa làm giấy tờ vì ngày xưa loạn lạc không kịp đăng ký. Chúng tôi có với nhau [[c16_blood:hai đứa con chung, cùng chung huyết thống, mang họ cha]], nay muốn được công nhận là một gia đình đầy đủ.' },
      { kind: 'photo', img: 'giadinh-caudean', caption: 'Gia đình nhỏ ở khu Cầu Đen trước căn nhà đơn sơ' },
      { kind: 'testimony', from: 'Một người họ hàng phản đối', text: 'Không giấy tờ thì sao gọi là vợ chồng chính thức được! Tôi cho rằng phải có hôn thú mới tính, còn không thì chỉ là "ở chung" thôi.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết thể hiện hai mối quan hệ cơ bản hình thành nên một gia đình.',
        need: ['c16_marriage', 'c16_blood'],
        explain: 'Quan hệ hôn nhân (thề nguyện, chung sống như vợ chồng) là nền tảng hình thành gia đình; quan hệ huyết thống (con chung, cùng dòng máu) là sự gắn kết tự nhiên, bền vững. Đây chính là hai mối quan hệ cơ bản làm nên một gia đình, dù giấy tờ hành chính có thể chưa hoàn tất vì hoàn cảnh khách quan.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Hai mối quan hệ cơ bản hình thành nên gia đình là gì?',
            options: ['Quan hệ nghề nghiệp và quan hệ tài chính', 'Quan hệ hôn nhân (giữa vợ và chồng) và quan hệ huyết thống (giữa cha mẹ, con cái và những người cùng dòng máu)', 'Quan hệ hành chính và quan hệ pháp lý thuần túy', 'Quan hệ láng giềng và quan hệ bạn bè'],
            answer: 1,
            explain: 'Quan hệ hôn nhân là cơ sở hình thành gia đình và các quan hệ liên quan; quan hệ huyết thống giữa cha mẹ, con cái tạo sự gắn kết tự nhiên, bền vững. Cả hai cùng làm nên bản chất của một gia đình.',
          },
          {
            q: '2. Vị trí của gia đình đối với xã hội được khái quát như thế nào, và điều đó gợi ý gì cho cách xử lý hồ sơ này?',
            options: ['Gia đình chỉ là chuyện riêng tư, không liên quan gì đến xã hội nên không cần công nhận', 'Gia đình là tế bào của xã hội, có vai trò quan trọng với sự tồn tại và phát triển xã hội — nên cần hỗ trợ hoàn thiện thủ tục pháp lý để bảo vệ quyền lợi chính đáng của gia đình này, thay vì phủ nhận nó', 'Chỉ gia đình có đăng ký kết hôn mới được xem là "tế bào xã hội"', 'Gia đình có thể bị thay thế hoàn toàn bởi các tổ chức khác'],
            answer: 1,
            explain: 'Gia đình là tế bào của xã hội — nơi tái tạo con người và hình thành các quan hệ xã hội đầu tiên. Với một gia đình đã hình thành thực chất qua hôn nhân và huyết thống, chính quyền nên hỗ trợ hoàn thiện thủ tục pháp lý để bảo vệ quyền lợi của họ, không nên phủ nhận vì lý do hành chính khách quan.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ TỔ ẤM ĐƯỢC CÔNG NHẬN — Tuần sau', news: 'BÁO TIA SÁNG: "Gia đình khu Cầu Đen chính thức được cấp giấy đăng ký kết hôn, hoàn tất thủ tục pháp lý." Đôi vợ chồng cảm động, họ hàng không còn dị nghị.', uytin: +15 },
      mid: { headline: '◐ XỬ LÝ CÒN CHẬM TRỄ — Tuần sau', news: 'Thủ tục được chấp nhận nhưng kéo dài, khiến gia đình phải chờ đợi và chịu điều tiếng thêm một thời gian.', uytin: +4 },
      bad: { headline: '✘ TỔ ẤM BỊ PHỦ NHẬN — Hậu quả nghiêm trọng', news: 'Hồ sơ bị bác vì "thiếu giấy tờ gốc", đẩy hai đứa trẻ vào cảnh không được thừa nhận danh phận đầy đủ. Gia đình khu Cầu Đen mất niềm tin vào sự công minh của chính quyền.', uytin: -12 },
    },
    note: {
      title: 'Hai mối quan hệ cơ bản của gia đình và vị trí tế bào xã hội',
      text: 'Gia đình hình thành từ hai mối quan hệ cơ bản: quan hệ hôn nhân (giữa vợ và chồng) và quan hệ huyết thống (giữa cha mẹ, con cái, những người cùng dòng máu). Gia đình là tế bào của xã hội, có vai trò quan trọng đối với sự tồn tại và phát triển bền vững của xã hội — vì vậy chính quyền cần hỗ trợ, bảo vệ các gia đình hình thành thực chất, thay vì chỉ dựa vào tiêu chí hành chính đơn thuần.',
      ref: 'Giáo trình CNXHKH, Chương 7',
    },
  },

  // ============================================================
  'c17': {
    no: '017',
    title: 'Bản kiến nghị "trại nuôi dạy tập trung"',
    concept: 'Gia đình là tổ ấm; chức năng nuôi dưỡng - giáo dục và duy trì tình cảm',
    brief: [
      { who: 'chunhiem', text: 'Một cán bộ công nghiệp gửi kiến nghị: đưa hết con nhỏ của công nhân vào "trại nuôi dạy tập trung" để cha mẹ toàn tâm toàn ý sản xuất, tăng năng suất.' },
      { who: 'lan', text: 'Nghe thì có vẻ hợp lý về mặt sản xuất, nhưng em thấy có gì đó rất sai...' },
    ],
    docs: [
      { kind: 'report', from: 'Kiến nghị của cán bộ phụ trách công nghiệp', text: 'Đề nghị: [[c17_separate:đưa toàn bộ trẻ em dưới 10 tuổi của công nhân vào trại nuôi dạy tập trung, cách ly khỏi cha mẹ trong tuần, để cha mẹ dồn toàn bộ thời gian và sức lực cho sản xuất]], nhằm tăng năng suất lao động lên mức tối đa.' },
      { kind: 'photo', img: 'nhatre-tapthe', caption: 'Một trại nuôi dạy trẻ tập thể được đề xuất xây dựng' },
      { kind: 'testimony', from: 'Một công nhân có con nhỏ', text: 'Nếu bị bắt xa con cả tuần, tôi thà làm ít đi còn hơn. [[c17_bond:Buổi tối được ôm con, nghe nó kể chuyện trường lớp, đó mới là thứ khiến tôi có sức đứng máy cả ngày]] — không phải cái trại tập trung nào thay thế được.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'TRUY TÌM CÁI BẪY: Trong kiến nghị có một đề xuất đi ngược lại chính bản chất của gia đình như một tổ ấm. Bấm khoanh nó lại.',
        need: ['c17_separate'],
        explain: 'Đề xuất cách ly trẻ em khỏi cha mẹ cả tuần để "tối đa hóa năng suất" phủ nhận hoàn toàn vai trò của gia đình như một tổ ấm — nơi nuôi dưỡng, chăm sóc và hình thành nhân cách mà không tổ chức tập thể nào thay thế trọn vẹn được.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Vì sao gia đình được coi là "tổ ấm" của mỗi cá nhân?',
            options: ['Vì gia đình chỉ đáp ứng nhu cầu vật chất tối thiểu', 'Vì gia đình là môi trường gần gũi nhất để yêu thương, chăm sóc, nuôi dưỡng và hình thành nhân cách — sự yên ấm gia đình là tiền đề cho sự phát triển nhân cách, thể lực, trí lực của mỗi người', 'Vì gia đình không có trách nhiệm giáo dục con cái', 'Vì gia đình chỉ tồn tại để phục vụ sản xuất'],
            answer: 1,
            explain: 'Gia đình là nơi mỗi cá nhân được yêu thương, chăm sóc, trưởng thành. Sự yên ấm, hạnh phúc gia đình là tiền đề quan trọng cho sự phát triển toàn diện của mỗi người — không thể quy giản gia đình thành công cụ tăng năng suất lao động.',
          },
          {
            q: '2. Kiến nghị "trại nuôi dạy tập trung" vi phạm chức năng nào của gia đình?',
            options: ['Chức năng kinh tế', 'Chức năng nuôi dưỡng - giáo dục và chức năng thỏa mãn nhu cầu tâm sinh lý, duy trì tình cảm — những chức năng gắn bó mật thiết, khó tách rời khỏi quan hệ cha mẹ - con cái trực tiếp', 'Không vi phạm chức năng nào', 'Chức năng tái sản xuất con người'],
            answer: 1,
            explain: 'Bốn chức năng của gia đình gắn bó chặt chẽ; riêng chức năng nuôi dưỡng - giáo dục và chức năng duy trì tình cảm đòi hỏi sự gắn bó trực tiếp giữa cha mẹ và con cái — tách rời chúng khỏi gia đình để "tối ưu sản xuất" là đi ngược lại chính bản chất của gia đình.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ KIẾN NGHỊ BỊ BÁC BỎ — Tuần sau', news: 'BÁO TIA SÁNG: "Kiến nghị ‘trại tập trung’ bị bác bỏ dứt khoát! Thay vào đó, nhà máy tổ chức nhà trẻ ban ngày ngay gần xưởng để công nhân vẫn được đón con về mỗi tối." Công nhân yên tâm sản xuất hơn hẳn.', uytin: +15 },
      mid: { headline: '◐ GIẢI PHÁP NỬA VỜI — Tuần sau', news: 'Kiến nghị bị sửa đổi nhưng nhà trẻ mới mở còn xa nơi ở, công nhân vẫn ít được gần con hơn trước.', uytin: +4 },
      bad: { headline: '✘ TÁCH TRẺ KHỎI GIA ĐÌNH — Hậu quả nghiêm trọng', news: 'Kiến nghị được thông qua. Trẻ em bị đưa vào trại tập trung, xa cách cha mẹ. Công nhân mất tinh thần, năng suất thực tế còn giảm, và nhiều gia đình rạn nứt nghiêm trọng vì chính sách phi nhân tính này.', uytin: -12 },
    },
    note: {
      title: 'Gia đình là tổ ấm; chức năng nuôi dưỡng - giáo dục và duy trì tình cảm',
      text: 'Gia đình là tổ ấm, mang lại các giá trị hạnh phúc, sự hài hòa trong đời sống của mỗi thành viên. Trong bốn chức năng cơ bản của gia đình (tái sản xuất con người; nuôi dưỡng - giáo dục; kinh tế và tổ chức tiêu dùng; thỏa mãn nhu cầu tâm sinh lý, duy trì tình cảm), chức năng nuôi dưỡng - giáo dục và duy trì tình cảm gắn bó mật thiết với quan hệ cha mẹ - con cái trực tiếp, không thể thay thế bằng các mô hình tập thể hóa cực đoan.',
      ref: 'Giáo trình CNXHKH, Chương 7',
    },
  },

  // ============================================================
  'c18': {
    no: '018',
    title: 'Sổ chi tiêu tổ hợp tác gia đình',
    concept: 'Chức năng kinh tế - tổ chức tiêu dùng; gia đình là cầu nối cá nhân - xã hội',
    brief: [
      { who: 'lan', text: 'Đồng chí, Ban Văn hóa - Xã hội muốn làm một cẩm nang phân loại các hoạt động của gia đình theo đúng bốn chức năng, để tuyên truyền cho dễ hiểu.' },
      { who: 'chunhiem', text: 'Đồng chí xếp giúp mỗi hoạt động vào đúng chức năng của nó. Đừng nhầm — mỗi chức năng có vai trò riêng, không cái nào thay được cái nào.' },
    ],
    docs: [
      { kind: 'testimony', from: 'Ghi chú của Chủ nhiệm', text: 'Bốn chức năng cơ bản của gia đình: TÁI SẢN XUẤT CON NGƯỜI (sinh đẻ, duy trì nòi giống); NUÔI DƯỠNG - GIÁO DỤC (chăm sóc, dạy dỗ con cái); KINH TẾ VÀ TỔ CHỨC TIÊU DÙNG (lao động tạo thu nhập, quản lý chi tiêu, của cải chung); THỎA MÃN NHU CẦU TÂM SINH LÝ, DUY TRÌ TÌNH CẢM (yêu thương, chia sẻ giữa các thành viên).' },
      { kind: 'photo', img: 'com-toi-giadinh', caption: 'Bữa cơm tối quây quần của một gia đình công nhân' },
    ],
    steps: [
      {
        type: 'sort',
        prompt: 'PHÂN LOẠI HOẠT ĐỘNG GIA ĐÌNH: Chạm một hoạt động rồi chạm đúng chức năng của nó.',
        bins: [
          { id: 'ts', label: 'Tái sản xuất con người' },
          { id: 'nd', label: 'Nuôi dưỡng - giáo dục' },
          { id: 'kt', label: 'Kinh tế - tổ chức tiêu dùng' },
          { id: 'tc', label: 'Tâm sinh lý - duy trì tình cảm' },
        ],
        items: [
          { name: 'Vợ chồng bàn nhau sinh thêm con để có người nối dõi, phụ giúp gia đình sau này', bin: 'ts' },
          { name: 'Cha dạy con đọc chữ mỗi tối, mẹ dặn con cách cư xử lễ phép với hàng xóm', bin: 'nd' },
          { name: 'Cả nhà cùng góp công vào tổ hợp tác dệt, ghi sổ chi tiêu chung, để dành mua thêm khung cửi', bin: 'kt' },
          { name: 'Cả nhà quây quần bên mâm cơm tối, an ủi nhau sau một ngày làm việc mệt nhọc', bin: 'tc' },
        ],
        explain: 'Sinh con, duy trì nòi giống thuộc chức năng tái sản xuất con người. Dạy dỗ, uốn nắn con cái thuộc chức năng nuôi dưỡng - giáo dục. Lao động, ghi sổ chi tiêu, tích lũy của cải chung thuộc chức năng kinh tế - tổ chức tiêu dùng. Quây quần, an ủi nhau thuộc chức năng thỏa mãn tâm sinh lý, duy trì tình cảm.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: 'Gia đình là "cầu nối giữa cá nhân và xã hội" được thể hiện như thế nào?',
            options: ['Gia đình tách biệt hoàn toàn cá nhân khỏi xã hội để bảo vệ họ', 'Gia đình là cộng đồng xã hội đầu tiên truyền cho cá nhân những chuẩn mực, giá trị, kinh nghiệm xã hội, đồng thời đại diện lợi ích của thành viên và thực hiện chính sách, pháp luật của Nhà nước', 'Gia đình không chịu tác động gì từ chính sách nhà nước', 'Gia đình chỉ tồn tại trong phạm vi huyết thống, không liên quan xã hội bên ngoài'],
            answer: 1,
            explain: 'Cá nhân tiếp nhận những chuẩn mực, giá trị và kinh nghiệm xã hội đầu tiên qua gia đình; đồng thời gia đình đại diện cho lợi ích của các thành viên trước xã hội và là nơi thực hiện chính sách, pháp luật của Nhà nước trong đời sống hằng ngày — đó chính là vai trò cầu nối giữa cá nhân và xã hội.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ CẨM NANG RÕ RÀNG — Quý sau', news: 'BÁO TIA SÁNG: "Cẩm nang bốn chức năng gia đình được phổ biến rộng rãi, giúp các gia đình công nhân cân đối tốt hơn giữa lao động, nuôi dạy con cái và đời sống tình cảm." Nhiều gia đình hạnh phúc hơn, gắn bó hơn với công cuộc xây dựng đất nước.', uytin: +15 },
      mid: { headline: '◐ CẨM NANG CÒN CHUNG CHUNG — Quý sau', news: 'Cẩm nang được phát hành nhưng cách trình bày còn khó hiểu, một số gia đình vẫn nhầm lẫn giữa các chức năng.', uytin: +4 },
      bad: { headline: '✘ PHÂN LOẠI SAI LẦM — Hậu quả nghiêm trọng', news: 'Cẩm nang phân loại sai khiến một số nơi hiểu nhầm rằng chỉ cần lo kinh tế là đủ, bỏ bê giáo dục con cái và đời sống tình cảm. Nhiều gia đình rạn nứt vì mất cân bằng.', uytin: -12 },
    },
    note: {
      title: 'Bốn chức năng cơ bản của gia đình',
      text: 'Gia đình có bốn chức năng cơ bản: tái sản xuất con người; nuôi dưỡng, giáo dục; kinh tế và tổ chức tiêu dùng; thỏa mãn nhu cầu tâm sinh lý, duy trì tình cảm. Các chức năng có quan hệ chặt chẽ, cùng tác động đến sự phát triển của cá nhân và xã hội. Gia đình còn là cầu nối giữa cá nhân và xã hội — nơi cá nhân tiếp nhận chuẩn mực, giá trị xã hội đầu tiên, đồng thời là nơi thực hiện chính sách, pháp luật của Nhà nước.',
      ref: 'Giáo trình CNXHKH, Chương 7',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM — TẬP VI
  // ============================================================
  'boss6': {
    no: '00U',
    type: 'boss',
    title: 'Bản phúc trình thứ sáu của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 7 (phần Vị trí & Chức năng gia đình): bác bỏ luận điệu xuyên tạc',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Đúng như em ngờ — chính Ông Cố Vấn đứng sau bản kiến nghị "trại tập trung" kia. Giờ hắn còn gửi hẳn một phúc trình bào chữa cho ý tưởng đó.' },
      { who: 'covan', text: 'Tôi chỉ vì năng suất lao động của đất nước thôi mà, cán bộ trẻ. Đọc đi, biết đâu các cậu thấy cái nhìn "hiện đại" của tôi có lý.' },
      { who: 'chunhiem', text: 'Hắn đang định biến gia đình thành công cụ sản xuất trần trụi. Soi số liệu giả, rồi đập tan luận điệu của hắn.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình thứ sáu của Ông Cố Vấn', text: 'Qua "khảo sát năng suất", tôi tính được: [[c_fake6:những gia đình gửi con vào trại tập trung có năng suất lao động cao hơn 68% so với gia đình giữ con ở nhà]]. Vậy nên nên nhân rộng mô hình "trại tập trung" ra toàn quốc, và về lâu dài xã hội chủ nghĩa nên tập thể hóa hoàn toàn việc nuôi dạy trẻ.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình có một "số liệu năng suất" bịa ra để hợp thức hóa việc chia cắt gia đình. Bấm khoanh nó lại.',
        need: ['c_fake6'],
        explain: 'Con số "68%" không có nguồn, không rõ phương pháp đo — là chiêu bịa số liệu quen thuộc của Cố Vấn, lần này nhằm biện minh cho việc tước đoạt vai trò nuôi dưỡng - giáo dục và tình cảm của gia đình.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Gia đình suy cho cùng chỉ là một đơn vị kinh tế - tiêu dùng. Cứ tối ưu hóa lao động và chi tiêu là đủ, tình cảm chỉ là thứ yếu, không cần bận tâm."',
            options: [
              'Đúng, tình cảm gia đình không quan trọng bằng năng suất',
              'Gia đình có bốn chức năng gắn bó chặt chẽ — kinh tế chỉ là một trong số đó; chức năng thỏa mãn tâm sinh lý, duy trì tình cảm và nuôi dưỡng - giáo dục cũng thiết yếu không kém, không thể quy gia đình về thuần túy đơn vị kinh tế',
              'Nên xóa bỏ hẳn chức năng kinh tế của gia đình',
              'Chỉ nhà giàu mới cần quan tâm đến tình cảm gia đình'],
            answer: 1,
            explain: 'Quy gia đình về thuần túy một đơn vị kinh tế - tiêu dùng là phiến diện. Bốn chức năng của gia đình — tái sản xuất con người, nuôi dưỡng - giáo dục, kinh tế - tổ chức tiêu dùng, và duy trì tình cảm — đều thiết yếu và gắn bó chặt chẽ với nhau.',
          },
          {
            claim: '"Xã hội chủ nghĩa hiện đại nên tập thể hóa hoàn toàn việc nuôi dạy trẻ em, xóa bỏ vai trò giáo dục của gia đình để bảo đảm công bằng và hiệu quả."',
            options: [
              'Đúng, nên tập thể hóa hoàn toàn ngay lập tức',
              'Chức năng nuôi dưỡng - giáo dục của gia đình gắn bó mật thiết với quan hệ cha mẹ - con cái, mang lại sự chăm sóc và hình thành nhân cách mà không tổ chức tập thể nào thay thế trọn vẹn được — như đã thấy ở kiến nghị "trại tập trung" thất bại',
              'Chỉ nên tập thể hóa việc nuôi dạy trẻ mồ côi',
              'Gia đình không có vai trò gì trong giáo dục nhân cách'],
            answer: 1,
            explain: 'Kiến nghị "trại tập trung" đã cho thấy hậu quả của việc tách trẻ khỏi cha mẹ. Chức năng nuôi dưỡng - giáo dục gắn bó mật thiết với quan hệ trực tiếp cha mẹ - con cái, là điều không tổ chức tập thể nào có thể thay thế hoàn toàn.',
          },
          {
            claim: '"Chuyện gia đình là chuyện riêng tư của mỗi người, không liên quan gì đến vận mệnh chung của xã hội và đất nước — Nhà nước không nên can thiệp hay quan tâm."',
            options: [
              'Đúng, gia đình hoàn toàn tách biệt khỏi xã hội',
              'Gia đình là tế bào của xã hội và là cầu nối giữa cá nhân với xã hội; sự ổn định, hạnh phúc của hàng triệu gia đình chính là nền tảng cho sự ổn định và phát triển bền vững của cả xã hội',
              'Chỉ những gia đình giàu có mới ảnh hưởng đến xã hội',
              'Nhà nước chỉ nên quan tâm gia đình của cán bộ'],
            answer: 1,
            explain: 'Gia đình là tế bào của xã hội và là cầu nối giữa cá nhân với xã hội — không phải chuyện "riêng tư" tách biệt. Chính vì vậy, xây dựng gia đình ổn định, hạnh phúc phải là một phần trong chiến lược phát triển chung của đất nước.',
          },
        ],
      },
    ],
    winText: 'Luận điệu "tập thể hóa gia đình" của Ông Cố Vấn bị vạch trần triệt để — số liệu giả cùng ý đồ biến gia đình thành công cụ sản xuất trần trụi phơi bày trước cấp trên. Hắn cứng họng rút lui. Đồng chí Chủ nhiệm mỉm cười hiếm hoi: "Sáu lần thua, hắn sẽ càng liều lĩnh hơn ở phía trước."',
    loseText: 'Một vài luận điệu "hiện đại hóa gia đình" của hắn vẫn lọt qua, khiến vài nơi thí điểm mô hình "trại tập trung" thu nhỏ. Ông Cố Vấn nhếch mép: "Thấy chưa, con số đẹp vẫn có sức thuyết phục." Phải củng cố lý luận và đối chất lại!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu xuyên tạc về vị trí, chức năng gia đình',
      text: 'Ba luận điệu xuyên tạc thường gặp: (1) quy gia đình về thuần túy đơn vị kinh tế - tiêu dùng, hạ thấp chức năng tình cảm; (2) đòi tập thể hóa hoàn toàn việc nuôi dạy trẻ, xóa bỏ vai trò giáo dục của gia đình; (3) coi gia đình là chuyện riêng tư tách biệt khỏi xã hội. Vũ khí bác bỏ: bốn chức năng gia đình gắn bó chặt chẽ không thể quy giản, và vị trí gia đình như tế bào - cầu nối của xã hội.',
      ref: 'Giáo trình CNXHKH, Chương 7 (tổng hợp, phần Vị trí & Chức năng)',
    },
  },

  // ============================================================
  // TẬP VII — LỜI THỀ (Chương 7, phần Hôn nhân & Xây dựng gia đình VN)
  // ============================================================
  'c19': {
    no: '019',
    title: 'Đơn xin cưới ép',
    concept: 'Chế độ hôn nhân tiến bộ trong thời kỳ quá độ',
    brief: [
      { who: 'lan', text: 'Đồng chí, một gia đình ở làng Đông Hạ vừa nộp đơn xin "chứng nhận" việc gả con gái mười sáu tuổi cho một phú hộ đã có vợ, để trừ nợ.' },
      { who: 'chunhiem', text: 'Đọc kỹ đơn. Có bao nhiêu điều trong đó đi ngược lại chế độ hôn nhân mà chúng ta đang dựng xây?' },
    ],
    docs: [
      { kind: 'report', from: 'Đơn xin chứng nhận của một gia đình ở làng Đông Hạ', text: 'Kính trình: nhà tôi nợ phú hộ Tạ 40 đồng bạc chưa trả được. Phú hộ Tạ đồng ý xóa nợ nếu [[c19_forced:tôi gả con gái út mười sáu tuổi cho ông ấy làm vợ lẽ, cháu nó chưa ưng thuận nhưng phận làm con phải nghe lời cha mẹ]]. Phú hộ Tạ [[c19_bigamy:đã có một vợ chính thức ở nhà trên, nay muốn cưới thêm cháu làm vợ hai]]. Xin cấp trên chứng nhận cho hợp lệ.' },
      { kind: 'photo', img: 'co-gai-langdonghha', caption: 'Cô gái làng Đông Hạ, nhân vật chính trong lá đơn xin cưới ép' },
      { kind: 'testimony', from: 'Cô gái (con gái út trong đơn)', text: 'Con không muốn lấy ông Tạ, con còn muốn đi học lớp bổ túc buổi tối. Nhưng cha mẹ nói con phải nghe, nợ nần đè nặng cả nhà.' },
    ],
    steps: [
      {
        type: 'highlight',
        prompt: 'GẠCH CHÂN BẰNG CHỨNG: Bấm chọn 2 chi tiết cho thấy đơn này vi phạm nghiêm trọng chế độ hôn nhân tiến bộ.',
        need: ['c19_forced', 'c19_bigamy'],
        explain: 'Gả con để trừ nợ, không có sự ưng thuận của cô gái là vi phạm nguyên tắc hôn nhân tự nguyện. Việc phú hộ Tạ đã có vợ nhưng muốn cưới thêm là vi phạm nguyên tắc một vợ một chồng. Cả hai đều là tàn dư của chế độ hôn nhân cũ, hoàn toàn trái với hôn nhân tiến bộ.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Chế độ hôn nhân tiến bộ bao gồm những nguyên tắc cơ bản nào?',
            options: ['Cha mẹ áp đặt, đa thê, chồng có đặc quyền, không cần đăng ký', 'Tự nguyện; một vợ một chồng; vợ chồng bình đẳng; được pháp luật bảo đảm', 'Chỉ dựa trên lợi ích kinh tế, tài sản của hai gia đình', 'Không thừa nhận quyền tự do lựa chọn của đôi bên'],
            answer: 1,
            explain: 'Hôn nhân tiến bộ xuất phát từ tình yêu, bảo đảm quyền tự do lựa chọn, quan hệ một vợ một chồng, bình đẳng và được pháp luật bảo vệ — đây là cơ sở xây dựng gia đình dân chủ, hạnh phúc, hoàn toàn khác với việc gả bán để trừ nợ.',
          },
          {
            q: '2. Cách xử lý đúng đắn với đơn xin này?',
            options: ['Chứng nhận vì đó là thỏa thuận giữa hai gia đình, không nên can thiệp', 'Bác bỏ đơn; bảo vệ quyền tự nguyện của cô gái, đồng thời xử lý việc gả bán trừ nợ và ý định lấy vợ hai theo đúng pháp luật hôn nhân tiến bộ', 'Cho phép nhưng giảm bớt số nợ', 'Để cô gái tự quyết định mà không cần can thiệp gì thêm từ chính quyền'],
            answer: 1,
            explain: 'Chính quyền phải kiên quyết bác bỏ đơn này, bảo vệ quyền tự nguyện kết hôn của cô gái, đồng thời xử lý hành vi gả bán để trừ nợ và ý định lấy vợ lẽ — đều là những vi phạm trực tiếp nguyên tắc hôn nhân tiến bộ.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ BẢO VỆ QUYỀN TỰ NGUYỆN — Tuần sau', news: 'BÁO TIA SÁNG: "Đơn xin gả ép bị bác bỏ! Cô gái làng Đông Hạ được tiếp tục đi học, khoản nợ được chính quyền hỗ trợ giãn trả dần." Phú hộ Tạ bị nhắc nhở nghiêm khắc về chế độ một vợ một chồng.', uytin: +15 },
      mid: { headline: '◐ XỬ LÝ CÒN NỬA VỜI — Tuần sau', news: 'Đơn bị bác nhưng khoản nợ không được hỗ trợ giải quyết, gia đình cô gái vẫn khốn đốn, dễ tái diễn tình huống tương tự.', uytin: +4 },
      bad: { headline: '✘ HÔN NHÂN CƯỠNG ÉP ĐƯỢC CHỨNG NHẬN — Hậu quả nghiêm trọng', news: 'Đơn được chứng nhận. Cô gái mười sáu tuổi bị gả làm vợ lẽ để trừ nợ, giấc mơ đi học dở dang. Tàn dư hôn nhân cũ ngang nhiên tồn tại ngay dưới chính quyền mới.', uytin: -12 },
    },
    note: {
      title: 'Chế độ hôn nhân tiến bộ trong thời kỳ quá độ',
      text: 'Hôn nhân tiến bộ xuất phát từ tình yêu, bảo đảm quyền tự do lựa chọn và trách nhiệm giữa nam và nữ, theo nguyên tắc một vợ một chồng, vợ chồng bình đẳng, được pháp luật bảo đảm. Đây là cơ sở để xây dựng gia đình dân chủ, hòa thuận, hạnh phúc — đối lập hoàn toàn với các tàn dư của chế độ hôn nhân cũ như gả bán, cưỡng ép, đa thê.',
      ref: 'Giáo trình CNXHKH, Chương 7',
    },
  },

  // ============================================================
  'c20': {
    no: '020',
    title: 'Bản quy hoạch khu tập thể Sông Đào',
    concept: 'Cơ sở xây dựng gia đình mới; xu hướng gia đình hạt nhân',
    brief: [
      { who: 'chunhiem', text: 'Ban Xây dựng đang lên quy hoạch khu nhà tập thể mới cho công nhân ở Sông Đào. Có một điều khoản trong bản vẽ khiến tôi phải hỏi ý kiến đồng chí.' },
      { who: 'lan', text: 'Nghe đâu có người muốn bắt buộc mọi gia đình sống chung 4-5 thế hệ trong một căn, giống các đại gia đình phong kiến ngày xưa.' },
    ],
    docs: [
      { kind: 'report', from: 'Bản quy hoạch khu tập thể Sông Đào', text: 'Điều khoản thiết kế: [[c20_forced_extended:mỗi căn hộ bắt buộc phải chứa đủ ông bà, cha mẹ, con cái, cháu chắt — bốn đến năm thế hệ chung một mái nhà — theo đúng khuôn mẫu "đại gia đình" truyền thống]], không được phép tách hộ riêng dù có nhu cầu.' },
      { kind: 'photo', img: 'khutapthe-songdao', caption: 'Bản vẽ quy hoạch khu nhà tập thể công nhân Sông Đào' },
      { kind: 'testimony', from: 'Một công nhân trẻ mới lập gia đình', text: 'Vợ chồng tôi muốn ở riêng với hai đứa con nhỏ để tiện đi làm ca kíp, ông bà ở quê vẫn khỏe và muốn ở gần ruộng vườn của mình. Nhưng theo quy hoạch mới thì chúng tôi buộc phải dồn về sống chung, không được chọn.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'TRUY TÌM CÁI BẪY: Trong bản quy hoạch có một điều khoản áp đặt mô hình gia đình cứng nhắc, đi ngược lại xu hướng phát triển tự nhiên của gia đình hiện đại. Bấm khoanh nó lại.',
        need: ['c20_forced_extended'],
        explain: 'Bắt buộc mọi gia đình phải sống chung 4-5 thế hệ là áp đặt cứng nhắc, đi ngược lại xu hướng gia đình hạt nhân quy mô nhỏ đang hình thành một cách tự nhiên và phù hợp với đời sống công nghiệp hóa, đô thị hóa hiện đại.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: '1. Xu hướng nổi bật về quy mô gia đình trong xã hội hiện đại là gì?',
            options: ['Mọi gia đình đều phải có bốn, năm thế hệ cùng sống mới đúng chuẩn', 'Gia đình hạt nhân quy mô nhỏ (cha mẹ và con cái) ngày càng phổ biến, phù hợp với điều kiện công nghiệp hóa, đô thị hóa và lối sống hiện đại', 'Gia đình không còn quan hệ cha mẹ - con cái', 'Quy mô gia đình phải do Nhà nước ấn định thống nhất cho mọi trường hợp'],
            answer: 1,
            explain: 'Gia đình đang chuyển dần từ mô hình nhiều thế hệ truyền thống sang gia đình hạt nhân quy mô nhỏ hơn — xu hướng khách quan, phù hợp với điều kiện sống và lao động hiện đại, không nên bị áp đặt ngược lại bằng quy hoạch cứng nhắc.',
          },
          {
            q: '2. Quy hoạch nhà ở nên được điều chỉnh thế nào cho đúng?',
            options: ['Giữ nguyên, bắt buộc mọi gia đình sống chung nhiều thế hệ', 'Điều chỉnh linh hoạt: cho phép các gia đình tự lựa chọn mô hình sống phù hợp (hạt nhân hoặc nhiều thế hệ) tùy theo nhu cầu và hoàn cảnh thực tế của họ', 'Chỉ xây nhà cho gia đình hạt nhân, cấm gia đình nhiều thế hệ', 'Không cần quy hoạch nhà ở gắn với nhu cầu gia đình'],
            answer: 1,
            explain: 'Chính sách nhà ở nên tôn trọng quyền tự quyết của từng gia đình, đáp ứng cả nhu cầu sống hạt nhân lẫn nhu cầu ở gần các thế hệ khác nếu họ mong muốn — không áp đặt một khuôn mẫu duy nhất cho tất cả.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ QUY HOẠCH ĐƯỢC ĐIỀU CHỈNH — Tuần sau', news: 'BÁO TIA SÁNG: "Khu tập thể Sông Đào cho phép các gia đình tự chọn mô hình căn hộ! Vợ chồng công nhân trẻ có thể ở riêng, trong khi vẫn có các căn lớn cho ai muốn sống cùng nhiều thế hệ." Công nhân phấn khởi đón nhận.', uytin: +15 },
      mid: { headline: '◐ ĐIỀU CHỈNH CÒN HẠN CHẾ — Tuần sau', news: 'Quy hoạch được nới lỏng phần nào nhưng số căn hộ nhỏ vẫn quá ít so với nhu cầu thực tế của các gia đình trẻ.', uytin: +4 },
      bad: { headline: '✘ QUY HOẠCH CỨNG NHẮC ĐƯỢC GIỮ NGUYÊN — Hậu quả nghiêm trọng', news: 'Quy hoạch vẫn bắt buộc mô hình đại gia đình. Nhiều cặp vợ chồng trẻ phải bỏ việc ở khu công nghiệp để về ở chung theo quy định, gây xáo trộn lớn cho sản xuất và đời sống.', uytin: -12 },
    },
    note: {
      title: 'Xu hướng gia đình hạt nhân trong xã hội hiện đại',
      text: 'Gia đình Việt Nam đang chuyển dần từ mô hình gia đình truyền thống nhiều thế hệ sang gia đình hạt nhân quy mô nhỏ — loại hình phổ biến gồm cha mẹ và con cái, phù hợp với điều kiện công nghiệp hóa, đô thị hóa và lối sống hiện đại. Chính sách xây dựng gia đình cần tôn trọng xu hướng khách quan này, không áp đặt cứng nhắc một khuôn mẫu duy nhất.',
      ref: 'Giáo trình CNXHKH, Chương 7',
    },
  },

  // ============================================================
  'c21': {
    no: '021',
    title: 'Kế hoạch xây dựng gia đình mới',
    concept: 'Phương hướng cơ bản xây dựng và phát triển gia đình Việt Nam',
    brief: [
      { who: 'chunhiem', text: 'Đây là hồ sơ tổng kết cuối cùng của Ban Văn hóa - Xã hội về công cuộc xây dựng gia đình mới. Đồng chí xếp mỗi đề xuất cụ thể vào đúng phương hướng của nó.' },
      { who: 'lan', text: 'Xây gia đình mới không phải việc của riêng ai — nó phải nằm trong chiến lược chung của cả đất nước.' },
    ],
    docs: [
      { kind: 'testimony', from: 'Ghi chú tổng kết của Chủ nhiệm', text: 'Các phương hướng xây dựng gia đình Việt Nam: TĂNG CƯỜNG SỰ LÃNH ĐẠO CỦA ĐẢNG VÀ QUẢN LÝ NHÀ NƯỚC; NÂNG CAO NHẬN THỨC XÃ HỘI VỀ HÔN NHÂN, GIA ĐÌNH; GẮN XÂY DỰNG GIA ĐÌNH VỚI PHÁT TRIỂN KINH TẾ - XÃ HỘI; HỖ TRỢ CÁC GIA ĐÌNH YẾU THẾ, KHÓ KHĂN.' },
      { kind: 'photo', img: 'tuyentruyen-giadinh', caption: 'Buổi tuyên truyền cộng đồng về hôn nhân và gia đình mới' },
    ],
    steps: [
      {
        type: 'sort',
        prompt: 'PHÂN LOẠI ĐỀ XUẤT: Chạm một đề xuất rồi chạm đúng phương hướng của nó.',
        bins: [
          { id: 'ld', label: 'Lãnh đạo của Đảng, quản lý Nhà nước' },
          { id: 'nt', label: 'Nâng cao nhận thức xã hội' },
          { id: 'kt', label: 'Gắn với phát triển kinh tế - xã hội' },
          { id: 'ht', label: 'Hỗ trợ gia đình yếu thế' },
        ],
        items: [
          { name: 'Ban hành và hoàn thiện luật hôn nhân, gia đình; các cấp ủy Đảng đưa công tác gia đình vào nghị quyết hằng năm', bin: 'ld' },
          { name: 'Mở các buổi tuyên truyền, panô, lớp học cộng đồng về bình đẳng vợ chồng và tác hại của tảo hôn, ép gả', bin: 'nt' },
          { name: 'Phát triển kinh tế hộ gia đình, tạo việc làm ổn định gần khu dân cư để cha mẹ có thời gian chăm sóc con cái', bin: 'kt' },
          { name: 'Lập quỹ cứu trợ cho các gia đình neo đơn, trẻ mồ côi, người già không nơi nương tựa sau chiến tranh', bin: 'ht' },
        ],
        explain: 'Ban hành luật và đưa vào nghị quyết là thể hiện sự lãnh đạo của Đảng, quản lý của Nhà nước. Tuyên truyền, giáo dục cộng đồng là nâng cao nhận thức xã hội. Phát triển kinh tế hộ, tạo việc làm là gắn xây dựng gia đình với phát triển kinh tế - xã hội. Quỹ cứu trợ cho gia đình neo đơn, khó khăn là hỗ trợ các gia đình yếu thế.',
      },
      {
        type: 'analysis',
        fields: [
          {
            q: 'Vì sao xây dựng gia đình phải trở thành một nội dung trong chiến lược phát triển kinh tế - xã hội chung, chứ không chỉ là việc riêng của mỗi nhà?',
            options: ['Vì Nhà nước muốn kiểm soát đời sống riêng tư của công dân', 'Vì gia đình là tế bào của xã hội — hàng triệu gia đình ổn định, hạnh phúc chính là nền tảng cho sự ổn định và phát triển bền vững của cả đất nước, nên cần chính sách, nguồn lực đồng bộ ở tầm quốc gia', 'Vì mỗi gia đình không đủ khả năng tự quyết định việc của mình', 'Vì đây chỉ là hình thức, không có tác dụng thực chất'],
            answer: 1,
            explain: 'Vì gia đình là tế bào của xã hội, việc xây dựng gia đình ổn định, tiến bộ không thể chỉ trông chờ vào nỗ lực riêng lẻ của từng nhà — nó cần được đặt trong chiến lược phát triển chung, với sự lãnh đạo của Đảng, chính sách của Nhà nước, sự nâng cao nhận thức xã hội và hỗ trợ những gia đình khó khăn.',
          },
        ],
      },
    ],
    outcomes: {
      good: { headline: '✔ KẾ HOẠCH TOÀN DIỆN ĐƯỢC THÔNG QUA — Quý sau', news: 'BÁO TIA SÁNG: "Đông Dương Quốc chính thức có chiến lược quốc gia về xây dựng gia đình!" Từ khu công xưởng đến bản làng xa xôi, các gia đình được hỗ trợ đồng bộ về luật pháp, nhận thức, kinh tế và an sinh. Đây được xem là một trong những thành tựu bền vững nhất của cách mạng.', uytin: +15 },
      mid: { headline: '◐ KẾ HOẠCH CÒN RỜI RẠC — Quý sau', news: 'Các đề xuất được thông qua nhưng thiếu sự phối hợp đồng bộ, khiến hiệu quả thực tế chưa như kỳ vọng.', uytin: +4 },
      bad: { headline: '✘ NHẦM LẪN PHƯƠNG HƯỚNG — Hậu quả nghiêm trọng', news: 'Việc phân loại sai khiến nguồn lực bị dồn sai chỗ — tuyên truyền hình thức được đẩy mạnh trong khi các gia đình khó khăn thực sự bị bỏ quên. Nhiều gia đình yếu thế không nhận được hỗ trợ cần thiết.', uytin: -12 },
    },
    note: {
      title: 'Phương hướng xây dựng và phát triển gia đình Việt Nam',
      text: 'Xây dựng gia đình Việt Nam trong thời kỳ quá độ cần: tăng cường sự lãnh đạo của Đảng, quản lý của Nhà nước; nâng cao nhận thức xã hội về hôn nhân và gia đình; gắn xây dựng gia đình với phát triển kinh tế - xã hội (phát triển kinh tế hộ, tạo việc làm); và hỗ trợ các gia đình yếu thế, khó khăn. Gia đình phải trở thành một nội dung trong chiến lược phát triển chung của đất nước, không phải việc riêng lẻ của mỗi nhà.',
      ref: 'Giáo trình CNXHKH, Chương 7',
    },
  },

  // ============================================================
  // HỒ SƠ TRÙM — TẬP VII (TRẬN CUỐI)
  // ============================================================
  'boss7': {
    no: '00T',
    type: 'boss',
    title: 'Bản phúc trình cuối cùng của Ông Cố Vấn',
    concept: 'Tổng hợp Chương 7 (phần Hôn nhân & Xây dựng gia đình): bác bỏ luận điệu xuyên tạc',
    villain: 'covan',
    brief: [
      { who: 'lan', text: 'Đồng chí! Đây có lẽ là lần cuối — Ông Cố Vấn đã bị vạch mặt sáu lần, nay hắn tung "phúc trình cuối cùng" như một canh bạc, đánh thẳng vào chuyện hôn nhân, gia đình.' },
      { who: 'covan', text: 'Cán bộ trẻ, tôi đã quan sát cậu đủ lâu rồi. Lần này tôi chơi tất tay — đọc kỹ đi, nếu cậu bác được cả ba luận điểm này, tôi sẽ biến khỏi Đông Dương Quốc mãi mãi.' },
      { who: 'chunhiem', text: 'Đây là trận cuối, đồng chí. Bảy chương lý luận đã học, giờ là lúc dùng tất cả. Soi số liệu giả trước, rồi đập tan từng luận điểm một cách dứt khoát.' },
    ],
    docs: [
      { kind: 'report', from: 'Trích bản phúc trình cuối cùng của Ông Cố Vấn', text: 'Qua "điều tra xã hội học toàn diện", tôi kết luận: [[c_fake7:91% các cặp vợ chồng trẻ được hỏi nói rằng hôn nhân tiến bộ kiểu mới khiến gia đình lỏng lẻo hơn, nên quay về các tập tục cũ của cha ông sẽ tốt hơn]]. Vậy nên cần khôi phục lại các tập tục hôn nhân truyền thống, kể cả những gì "hiện đại" đang gọi là lạc hậu.' },
    ],
    steps: [
      {
        type: 'flag',
        prompt: 'SOI SỐ LIỆU NGỤY TẠO: Trong trích đoạn phúc trình cuối cùng có một "số liệu điều tra" bịa ra để cổ súy quay về tập tục cũ. Bấm khoanh nó lại.',
        need: ['c_fake7'],
        explain: 'Con số "91%" không có nguồn, không rõ phương pháp — đúng như sáu lần trước, đây là chiêu bịa số liệu quen thuộc của Cố Vấn, lần này nhằm mục đích nguy hiểm nhất: kéo lùi cả chế độ hôn nhân về những tập tục lạc hậu.',
      },
      {
        type: 'refute',
        claims: [
          {
            claim: '"Chế độ hôn nhân một vợ một chồng, tự nguyện, bình đẳng chỉ là thứ du nhập hình thức. Nên quay lại tập tục cũ — cha mẹ đặt đâu con ngồi đấy, đàn ông có quyền năm thê bảy thiếp — như vậy gia đình mới bền vững, đúng truyền thống!"',
            options: [
              'Đúng, nên khôi phục hoàn toàn tập tục hôn nhân cũ',
              'Hôn nhân tiến bộ — tự nguyện, một vợ một chồng, bình đẳng, được pháp luật bảo đảm — là cơ sở xây dựng gia đình dân chủ, hạnh phúc; tập tục cưỡng ép, đa thê là tàn dư bất bình đẳng cần xóa bỏ, không phải "truyền thống" đáng khôi phục',
              'Nên áp dụng hôn nhân cũ cho nông thôn, hôn nhân mới cho thành thị',
              'Chỉ nên áp dụng chế độ cũ cho những ai giàu có'],
            answer: 1,
            explain: 'Như đã thấy ở vụ "đơn xin cưới ép" tại làng Đông Hạ, tập tục cưỡng ép và đa thê chỉ mang lại đau khổ, bất bình đẳng, và triệt tiêu quyền tự do của con người — không có gì đáng để "khôi phục".',
          },
          {
            claim: '"Gia đình hạt nhân nhỏ ngày nay là biểu hiện suy đồi đạo đức, mất gốc — nên cưỡng ép mọi người quay về sống chung nhiều thế hệ như đại gia đình phong kiến mới đúng chuẩn mực."',
            options: [
              'Đúng, nên cưỡng ép quay về mô hình đại gia đình',
              'Gia đình hạt nhân quy mô nhỏ là xu hướng khách quan, phù hợp với điều kiện sống hiện đại, không phải "suy đồi"; áp đặt cứng nhắc một mô hình duy nhất — như từng thấy ở quy hoạch Sông Đào — mới thực sự gây xáo trộn đời sống nhân dân',
              'Chỉ công nhân mới được phép sống theo gia đình hạt nhân',
              'Không có xu hướng nào đúng, mọi mô hình gia đình đều như nhau'],
            answer: 1,
            explain: 'Quy hoạch Sông Đào đã cho thấy hậu quả của việc áp đặt cứng nhắc mô hình đại gia đình. Gia đình hạt nhân là xu hướng khách quan cần được tôn trọng, không phải dấu hiệu suy đồi đạo đức như Cố Vấn rêu rao.',
          },
          {
            claim: '"Xây dựng gia đình là việc riêng tư của mỗi nhà, Nhà nước và Đảng không nên đưa vào chiến lược phát triển chung — càng ít can thiệp càng tốt cho ‘tự do gia đình’."',
            options: [
              'Đúng, Nhà nước không nên có chiến lược gì về gia đình',
              'Gia đình là tế bào của xã hội; xây dựng gia đình ổn định, tiến bộ đòi hỏi sự lãnh đạo của Đảng, quản lý của Nhà nước, gắn với phát triển kinh tế - xã hội và hỗ trợ các gia đình yếu thế — bỏ mặc "tự nhiên" chính là bỏ rơi hàng triệu gia đình khó khăn',
              'Chỉ cần luật pháp, không cần chính sách hỗ trợ gì thêm',
              'Chiến lược gia đình chỉ cần thiết ở các nước phát triển'],
            answer: 1,
            explain: 'Như tổng kết ở kế hoạch xây dựng gia đình mới, sự ổn định của hàng triệu tổ ấm chính là nền tảng cho sự phát triển bền vững của cả đất nước — "để tự nhiên, không can thiệp" chỉ là cái cớ để bỏ mặc những gia đình yếu thế nhất.',
          },
        ],
      },
    ],
    winText: 'Ba luận điệu cuối cùng của Ông Cố Vấn sụp đổ hoàn toàn trước cấp trên — từ số liệu bịa đặt đến từng lời ngụy biện đều bị phanh phui không còn chỗ ẩn náu. Đúng như lời hắn đã hứa, Ông Cố Vấn lặng lẽ thu dọn và biến mất khỏi Đông Dương Quốc, không một lời từ biệt. Đồng chí Chủ nhiệm đặt tay lên vai đồng chí: "Bảy chương lý luận, bảy lần đối chất, đồng chí đã đi trọn con đường của một cán bộ phân tích thực thụ. Đông Dương Quốc còn dài phía trước — nhưng từ nay, những hồ sơ mới sẽ do chính đồng chí quyết định."',
    loseText: 'Dù đã đi qua sáu trận, lần cuối này một vài luận điệu của hắn vẫn lọt qua, gieo hoài nghi về hướng đi của chế độ hôn nhân, gia đình mới. Ông Cố Vấn cười lớn: "Còn lâu cậu mới thắng được tôi!" Phải củng cố lý luận thật vững và đối chất lại — đây là trận không được phép thua!',
    uytinWin: +25,
    note: {
      title: 'Nhận diện & bác bỏ luận điệu xuyên tạc về hôn nhân, gia đình',
      text: 'Ba luận điệu xuyên tạc thường gặp: (1) cổ súy quay về tập tục hôn nhân cũ (cưỡng ép, đa thê) dưới danh nghĩa "truyền thống"; (2) quy kết gia đình hạt nhân hiện đại là "suy đồi đạo đức" để biện minh cho áp đặt mô hình cũ; (3) phủ nhận vai trò của Đảng và Nhà nước trong chiến lược xây dựng gia đình. Vũ khí bác bỏ: nguyên tắc hôn nhân tiến bộ (tự nguyện, một vợ một chồng, bình đẳng, pháp luật bảo đảm), tính khách quan của xu hướng gia đình hạt nhân, và vai trò không thể thiếu của chính sách nhà nước trong xây dựng gia đình.',
      ref: 'Giáo trình CNXHKH, Chương 7 (tổng hợp, phần Hôn nhân & Xây dựng gia đình)',
    },
  },
};
