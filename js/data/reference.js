/**
 * GDH Studio — Quick Reference Tables & Statutory Knowledge Base
 * Verified against Luật Giáo dục 2019 (43/2019/QH14), Luật sửa đổi 2025 (123/2025/QH15),
 * Nghị quyết 29-NQ/TW (2013), Nghị quyết 88/2014/QH13, TT 32/2018, TT 32/2020,
 * TT 20/2018, TT 27/2020 & TT 22/2021.
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};

  window.GDH_DATA.reference = {
    hdtnRatios: {
      title: "Tỷ trọng 4 mạch nội dung HĐTN / HĐTN-HN (Thông tư 32/2018/TT-BGDĐT)",
      note: "Tổng thời lượng: 105 tiết/năm học (3 tiết/tuần × 35 tuần thực học).",
      strands: [
        { key: "self", label: "Hướng vào bản thân", short: "Bản thân", color: "#2563eb", desc: "Khám phá bản thân, rèn luyện thói quen, quản lí cảm xúc, tài chính cá nhân, tư duy phản biện, trưởng thành." },
        { key: "social", label: "Hướng đến xã hội", short: "Xã hội", color: "#059669", desc: "Chăm sóc gia đình, xây dựng quan hệ thầy cô–bạn bè, thu hút bạn tham gia hoạt động chung, cộng đồng." },
        { key: "nature", label: "Hướng đến tự nhiên", short: "Tự nhiên", color: "#d97706", desc: "Khám phá cảnh quan thiên nhiên, bảo vệ môi trường tự nhiên, ứng phó biến đổi khí hậu." },
        { key: "career", label: "Hướng nghiệp", short: "Hướng nghiệp", color: "#7c3aed", desc: "Tìm hiểu nghề nghiệp, rèn phẩm chất/năng lực nghề, lập kế hoạch học tập & chọn nghề tương lai." }
      ],
      levels: [
        { id: "primary", label: "Tiểu học (Lớp 1–5)", values: { self: 60, social: 20, nature: 10, career: 10 } },
        { id: "thcs", label: "THCS (Lớp 6–9)", values: { self: 40, social: 25, nature: 15, career: 20 } },
        { id: "thpt", label: "THPT (Lớp 10–12)", values: { self: 30, social: 25, nature: 15, career: 30 } }
      ]
    },

    qualitiesAndCompetencies: {
      qualities: [
        { name: "Yêu nước", desc: "Yêu thiên nhiên, truyền thống lịch sử, văn hóa dân tộc; tích cực học tập góp phần xây dựng, bảo vệ Tổ quốc." },
        { name: "Nhân ái", desc: "Yêu quý mọi người, tôn trọng sự khác biệt, cảm thông và giúp đỡ người khác." },
        { name: "Chăm chỉ", desc: "Ham học, kiên trì trong học tập và lao động; tích cực tham gia việc gia đình, trường lớp." },
        { name: "Trung thực", desc: "Thật thà, ngay thẳng trong học tập, lao động và sinh hoạt; dũng cảm nhận lỗi." },
        { name: "Trách nhiệm", desc: "Có trách nhiệm với bản thân, gia đình, nhà trường, xã hội và môi trường tự nhiên." }
      ],
      generalCompetencies: [
        { name: "Tự chủ và tự học", desc: "Biết tự quản lí bản thân, đặt mục tiêu học tập, tự điều chỉnh cách học và học tập suốt đời." },
        { name: "Giao tiếp và hợp tác", desc: "Lắng nghe, diễn đạt hiệu quả, làm việc nhóm, chia sẻ trách nhiệm trong tập thể." },
        { name: "Giải quyết vấn đề và sáng tạo", desc: "Nhận diện vấn đề, đề xuất giả thuyết, lựa chọn giải pháp mới mẻ, hiệu quả." }
      ],
      specificCompetencies: [
        "Ngôn ngữ", "Tính toán", "Khoa học", "Công nghệ", "Tin học", "Thẩm mĩ", "Thể chất"
      ]
    },

    laws: [
      {
        code: "Luật GD 2019 (43/2019/QH14)",
        year: "2019",
        badge: "Nền tảng đề thi",
        summary: "Điều 3: Nền GD XHCN có tính nhân dân, dân tộc, khoa học, hiện đại, lấy CN Mác–Lênin và TT Hồ Chí Minh làm nền tảng; nguyên lí: học đi đôi với hành, lí luận gắn thực tiễn, nhà trường kết hợp gia đình & xã hội. Điều 4: Chính quy & Thường xuyên. Điều 27–28: Mục tiêu GDPT; Tiểu học 5 năm (6t), THCS 4 năm (11t), THPT 3 năm (15t). Điều 67: 4 tiêu chuẩn nhà giáo. Điều 69–70: Nhiệm vụ & Quyền nhà giáo."
      },
      {
        code: "Luật GD sửa đổi 2025 (123/2025/QH15)",
        year: "2025 (HL 01/01/2026)",
        badge: "Cập nhật mới nhất",
        summary: "Bổ sung văn bằng/chứng chỉ số; hết THCS xác nhận hoàn thành chương trình trong học bạ (thay vì cấp bằng tốt nghiệp THCS như Luật 2019); GD nghề nghiệp gồm sơ cấp, trung học nghề, trung cấp, cao đẳng; phổ cập mầm non 3–6 tuổi. Đồng bộ với Luật Nhà giáo 2025."
      },
      {
        code: "Nghị quyết 29-NQ/TW",
        year: "04/11/2013",
        badge: "Đường lối",
        summary: "Về đổi mới căn bản, toàn diện giáo dục và đào tạo đáp ứng yêu cầu CNH, HĐH trong điều kiện kinh tế thị trường định hướng XHCN và hội nhập quốc tế. (Lưu ý bẫy ngày: 04/11/2013, không phải 07/11)."
      },
      {
        code: "Nghị quyết 88/2014/QH13",
        year: "28/11/2014",
        badge: "Đổi mới CT-SGK",
        summary: "Chuyển nền giáo dục nặng về truyền thụ kiến thức sang nền giáo dục phát triển toàn diện cả về phẩm chất và năng lực, hài hòa đức, trí, thể, mỹ và phát huy tốt nhất tiềm năng mỗi học sinh. (Chú ý: đề cũ K49 ghi nhầm 88/2013/QH13, số đúng là 88/2014/QH13)."
      },
      {
        code: "Thông tư 32/2018/TT-BGDĐT",
        year: "2018",
        badge: "CT GDPT 2018",
        summary: "Ban hành CT GDPT mới: 2 giai đoạn (Cơ bản: lớp 1–9; Định hướng nghề nghiệp: lớp 10–12). Thực học 35 tuần/năm. 5 phẩm chất + 3 năng lực chung + 7 năng lực đặc thù. HĐTN (Tiểu học) & HĐTN-HN (THCS, THPT) bắt buộc, 105 tiết/năm."
      },
      {
        code: "Thông tư 32/2020/TT-BGDĐT",
        year: "2020",
        badge: "Điều lệ THCS/THPT",
        summary: "Điều 10 Hội đồng trường công lập: số lẻ từ 7–15 thành viên (nhiệm kỳ 5 năm), gồm Bí thư cấp ủy, Hiệu trưởng, Công đoàn, Đoàn TN, đại diện tổ CM, tổ VP, chính quyền địa phương, cha mẹ HS, HS. Quy định rõ nhiệm vụ & quyền hạn GV, GVCN (Điều 27–29)."
      },
      {
        code: "Thông tư 20/2018/TT-BGDĐT",
        year: "2018",
        badge: "Chuẩn NNGV",
        summary: "5 tiêu chuẩn, 15 tiêu chí: (1) Phẩm chất nhà giáo; (2) Phát triển chuyên môn, nghiệp vụ; (3) Xây dựng môi trường giáo dục; (4) Phát triển mối quan hệ nhà trường–gia đình–xã hội; (5) Sử dụng ngoại ngữ/tiếng dân tộc & CNTT."
      },
      {
        code: "Thông tư 27/2020 & 22/2021",
        year: "2020–2021",
        badge: "Đánh giá HS",
        summary: "Tiểu học: TT 27/2020/TT-BGDĐT (Điều 16: 4 trách nhiệm GVCN). THCS & THPT: TT 22/2021/TT-BGDĐT (Điều 20: trách nhiệm GVCN về đánh giá rèn luyện, xác nhận sửa điểm, tổng hợp học bạ, thông báo riêng cho cha mẹ HS). Bẫy đề thi hay tráo số TT 27/2020 sang THCS!"
      }
    ],

    comparisons: [
      {
        title: "1. Mục đích giáo dục vs Mục tiêu giáo dục",
        cols: ["Tiêu chí", "Mục đích giáo dục (Vĩ mô)", "Mục tiêu giáo dục (Vi mô)"],
        rows: [
          ["Phạm vi", "Mô hình nhân cách đáp ứng yêu cầu XH trong một giai đoạn lịch sử", "Cụ thể hóa mục đích ở từng cấp học, bậc học, ngành học, bài học"],
          ["Ví dụ", "Nâng cao dân trí – Đào tạo nhân lực – Bồi dưỡng nhân tài", "Mục tiêu mầm non, tiểu học, THCS, THPT, mục tiêu tiết dạy"],
          ["Quan hệ", "Mục đích bao hàm mục tiêu; định hướng chiến lược", "Thực hiện mục tiêu giúp đạt mục đích tổng thể"]
        ]
      },
      {
        title: "2. Giáo dục (nghĩa rộng) vs Giáo dục (nghĩa hẹp) vs Dạy học",
        cols: ["Khái niệm", "Nội hàm cốt lõi", "Chức năng trội"],
        rows: [
          ["GD nghĩa rộng (tổng thể)", "Tổ chức có mục đích, hệ thống thông qua dạy học & GD nghĩa hẹp", "Hình thành toàn vẹn nhân cách"],
          ["GD nghĩa hẹp", "Hình thành quan điểm, niềm tin, phẩm chất đạo đức, thẩm mỹ, lao động, thể chất", "Rèn phẩm chất, thái độ, thói quen hành vi"],
          ["Dạy học", "Tương tác GV (chủ đạo) – HS (tự giác, tích cực) lĩnh hội KH, KN, KX", "Truyền thụ & lĩnh hội tri thức KH, năng lực trí tuệ"]
        ]
      },
      {
        title: "3. 3 Chức năng xã hội của Giáo dục",
        cols: ["Chức năng", "Từ khóa nhận diện nhanh", "Ví dụ hay thi"],
        rows: [
          ["Kinh tế – sản xuất", "Nhân lực, tái sản xuất sức lao động, năng suất, đào tạo lại", "Công nhân xưởng may học kỹ năng → áo nhiều & đẹp hơn"],
          ["Chính trị – tư tưởng", "Giai cấp cầm quyền, đường lối, Mác–Lênin, TT Hồ Chí Minh", "Điều 3 Luật GD 2019; tuyên truyền bảo vệ chế độ"],
          ["Văn hóa – xã hội", "Dân trí, truyền thống, giá trị văn hóa, xóa mù chữ, cấu trúc XH", "Bình dân học vụ 1945 (2,5 triệu người biết đọc); gói bánh chưng"]
        ]
      },
      {
        title: "4. 4 Loại hình tổ chức HĐTN-HN (CT 2018)",
        cols: ["Loại hình", "Tính chất", "Đặc trưng chính"],
        rows: [
          ["Sinh hoạt dưới cờ", "Bắt buộc", "Toàn trường, gắn chủ đề tháng/tuần, giáo dục truyền thống"],
          ["HĐGD theo chủ đề", "Bắt buộc", "Gồm 2 dạng: thường xuyên & định kỳ theo mạch nội dung"],
          ["Sinh hoạt lớp", "Bắt buộc", "GVCN phụ trách chính, kết hợp tổng kết hành chính + HĐTN"],
          ["Hoạt động Câu lạc bộ", "Tự chọn (không bắt buộc)", "Phát triển năng khiếu đặc biệt, chia sẻ sở thích & kinh nghiệm"]
        ]
      },
      {
        title: "5. 4 Nhóm phương thức tổ chức HĐTN-HN",
        cols: ["Nhóm phương thức", "Mục tiêu", "Ví dụ phương pháp cụ thể"],
        rows: [
          ["Khám phá", "Tiếp xúc tự nhiên, đời sống, nghề nghiệp", "Tham quan, dã ngoại, thực địa, cắm trại, khảo sát"],
          ["Thể nghiệm, tương tác", "Giao lưu, đóng vai, thể nghiệm cảm xúc", "Diễn đàn, giao lưu, hội thảo, hội thi, trò chơi, sân khấu tương tác"],
          ["Cống hiến", "Đóng góp giá trị thiết thực cho cộng đồng", "Tình nguyện, nhân đạo, lao động công ích, tuyên truyền"],
          ["Nghiên cứu", "Giải quyết vấn đề khoa học, phân hóa", "Đề tài nghiên cứu, dự án (Project), khảo sát phân tích"]
        ]
      },
      {
        title: "6. Phương pháp & Công cụ đánh giá HĐTN-HN",
        cols: ["Phương pháp đánh giá", "Công cụ ĐÚNG", "Hay bị gài KHÔNG thuộc"],
        rows: [
          ["Quan sát", "Thang đo, Bảng kiểm, Phiếu ghi chép (nhật ký quan sát)", "Các phương tiện minh chứng / sản phẩm"],
          ["Trao đổi ý kiến các bên", "Bảng khảo sát, Thang đo, Phiếu đánh giá theo tiêu chí", "Hồ sơ học tập"],
          ["Đánh giá sản phẩm HS", "Thang đánh giá, Bảng kiểm, Phiếu đánh giá, Hồ sơ học tập", "Bảng khảo sát"],
          ["Trắc nghiệm (kiểm tra viết)", "Câu hỏi trắc nghiệm khách quan, Tự luận ngắn, Bảng KWLH", "Phiếu ghi chép quan sát"]
        ]
      },
      {
        title: "7. Mục tiêu các cấp học theo Điều 28 Luật GD 2019 & TT 32/2018",
        cols: ["Cấp học", "Thời gian & Tuổi", "Từ khóa mục tiêu"],
        rows: [
          ["Mầm non", "Nhà trẻ + Mẫu giáo", "Hình thành những yếu tố đầu tiên của nhân cách"],
          ["Tiểu học", "5 năm (vào lớp 1: 6 tuổi)", "Cơ sở ban đầu cho sự phát triển đúng đắn, lâu dài"],
          ["THCS", "4 năm (vào lớp 6: 11 tuổi)", "Học vấn cơ sở + hiểu biết ban đầu về kĩ thuật & hướng nghiệp"],
          ["THPT", "3 năm (vào lớp 10: 15 tuổi)", "Bản lề, lựa chọn nghề nghiệp & học tập suốt đời"]
        ]
      }
    ],

    bloomVerbs: [
      { level: "Nhận biết (Biết)", color: "#2563eb", verbs: ["kể được", "nêu được", "liệt kê được", "nhận diện được", "chỉ ra được", "gọi tên được", "làm quen được"], note: "Học sinh tái hiện hoặc nhận diện thông tin, biểu hiện cơ bản." },
      { level: "Thông hiểu (Hiểu)", color: "#059669", verbs: ["giải thích được", "mô tả được / miêu tả được", "so sánh được", "phân loại được", "tóm tắt được", "diễn đạt được"], note: "Chú ý đề mẫu K49: Đề 2 câu 5 có sự tranh cãi giữa 'miêu tả được' (Hiểu) và 'phân tích được' (Phân tích)." },
      { level: "Vận dụng", color: "#d97706", verbs: ["thực hiện được", "áp dụng được", "giải quyết được", "xây dựng được", "khảo sát được", "lập được kế hoạch", "vận dụng được"], note: "Đưa kiến thức/kỹ năng vào tình huống thực tế cụ thể." },
      { level: "Phân tích / Đánh giá / Sáng tạo", color: "#7c3aed", verbs: ["phân tích được", "đánh giá được", "phản biện được", "thiết kế được", "đề xuất được giải pháp", "sáng tạo được"], note: "Cấp độ tư duy bậc cao trong thiết kế yêu cầu cần đạt." }
    ],

    quotes: [
      { author: "J.A. Cômenxki (Comenius)", text: "Người giáo viên như người chuyển giao ngọn đuốc của nền văn minh, sợi dây chuyền giữa các thế hệ; dưới ánh mặt trời không có chức vụ nào ưu việt cho bằng.", tag: "Ông tổ GDH / Lớp-bài" },
      { author: "A.F. Đixtecvec (Diesterweg)", text: "Người giáo viên bình thường mang chân lí đến cho trò, người giáo viên giỏi biết dạy cho trò đi tìm chân lí.", tag: "Tự học & chủ động" },
      { author: "Cố Thủ tướng Phạm Văn Đồng", text: "Nghề dạy học là một nghề sáng tạo bậc nhất trong các nghề sáng tạo, vì nó tạo ra con người.", tag: "Tính sáng tạo" },
      { author: "Chủ tịch Hồ Chí Minh", text: "Người thầy giáo tốt là những anh hùng vô danh. Giáo dục phải đào tạo con người vừa hồng, vừa chuyên.", tag: "Vai trò GV / Mục tiêu" },
      { author: "R. Tagore (Ấn Độ)", text: "Giáo dục một người đàn ông thì được một người; giáo dục một người đàn bà thì được cả một gia đình; giáo dục một người thầy được cả một xã hội.", tag: "Nhân rộng giá trị" },
      { author: "V.A. Xukhômlinxki", text: "Không có một thứ lao động nào mà những sai lầm và thất bại lại dẫn đến những hậu quả nặng nề như lao động của người giáo viên.", tag: "Sản phẩm nhân cách" },
      { author: "A.S. Macarencô", text: "Tôn trọng tối đa kết hợp với yêu cầu cao nhất đối với con người. Tập thể học sinh không bao giờ là đối tượng của trách phạt.", tag: "Nguyên tắc GD tập thể" },
      { author: "Tục ngữ Việt Nam", text: "Ở chọn nơi, chơi chọn bạn.", tag: "Vai trò môi trường" }
    ],

    numberAtlas: {
      title: "Bảng Tổng Hợp Các Con Số Vàng Giáo Dục Học (Chương 1–5)",
      subtitle: "60 mốc số sống còn: Số bước quy trình • Số tiêu chuẩn, tiêu chí, mục tiêu • Số nguyên lí, nguyên tắc, phương pháp • Số năm, số tiết, sĩ số, tỷ trọng — có chế độ che số / che nội dung để tự kiểm tra trí nhớ.",
      categories: [
        { id: "all", label: "Tất cả (60)" },
        { id: "steps", label: "Quy trình & Số bước (17)" },
        { id: "criteria", label: "Tiêu chuẩn, Tiêu chí & Mục tiêu (15)" },
        { id: "concepts", label: "Nguyên lí, Nguyên tắc, Vai trò & PP (18)" },
        { id: "metrics", label: "Năm học, Số tiết, Sĩ số & Tỷ trọng (10)" }
      ],
      items: [
        // ==================== 1. QUY TRÌNH & SỐ BƯỚC / GIAI ĐOẠN (17) ====================
        {
          id: "n-step-01", num: "3 bước", numVal: 3, category: "steps", chapter: 3,
          topic: "Phương pháp Hợp tác trong nhóm",
          summary: "(1) Tổ chức nhóm & giao nhiệm vụ → (2) Tổ chức hoạt động hợp tác giải quyết nhiệm vụ → (3) Trình bày sản phẩm & đánh giá kết quả.",
          trap: "Thuộc Nhóm 2 (Khám phá, thực hành, trải nghiệm) — khác với GQVĐ (4 bước)."
        },
        {
          id: "n-step-02", num: "3 bước", numVal: 3, category: "steps", chapter: 5,
          topic: "Phương pháp Tổ chức trò chơi giáo dục (HĐTN)",
          summary: "(1) Chuẩn bị trò chơi (mục đích, luật, đạo cụ, an toàn) → (2) Tiến hành chơi (nêu luật gọn, cho chơi thử 1–2 lần, công tâm) → (3) Kết thúc, nhận xét & rút bài học ý nghĩa.",
          trap: "Quản trò phải chọn vị trí đứng bao quát hai chiều và KHÔNG bỏ qua bước đúc kết bài học ở Bước 3."
        },
        {
          id: "n-step-03", num: "3 bước", numVal: 3, category: "steps", chapter: 5,
          topic: "Phương pháp Tham quan / Dã ngoại / Thực địa (HĐTN)",
          summary: "(1) Chuẩn bị tham quan (mục tiêu, khảo sát tiền trạm, phương án an toàn – y tế, giao nhiệm vụ quan sát) → (2) Tổ chức tham quan tại hiện trường → (3) Kết thúc, báo cáo thu hoạch & đánh giá.",
          trap: "Bắt buộc có khâu KHẢO SÁT TIỀN TRẠM ở Bước 1 • Thuộc Phương thức Khám phá."
        },
        {
          id: "n-step-04", num: "3 giai đoạn", numVal: 3, category: "steps", chapter: 4,
          topic: "Quá trình phát triển Tập thể học sinh",
          summary: "GĐ1: Mới hình thành, rời rạc (GVCN trực tiếp nêu yêu cầu) → GĐ2: Phân hóa 3 nhóm [tích cực, trung gian, cá biệt] (GVCN tác động qua đội ngũ cốt cán) → GĐ3: Phát triển vững mạnh (Dư luận tập thể lành mạnh được hình thành & củng cố vững chắc).",
          trap: "Dấu hiệu nhận biết GĐ3 vững mạnh = DƯ LUẬN TẬP THỂ LÀNH MẠNH."
        },
        {
          id: "n-step-05", num: "4 bước", numVal: 4, category: "steps", chapter: 3,
          topic: "Phương pháp Giải quyết vấn đề",
          summary: "(1) Nhận biết, phát hiện vấn đề → (2) Lập kế hoạch giải quyết vấn đề → (3) Tổ chức thực hiện giải quyết vấn đề → (4) Kiểm tra, đánh giá & rút kết luận.",
          trap: "Thuộc Nhóm 2 (Khám phá, thực hành, trải nghiệm) — đừng nhầm với 5 bước xử lí tình huống sư phạm!"
        },
        {
          id: "n-step-06", num: "4 bước", numVal: 4, category: "steps", chapter: 5,
          topic: "Phương pháp Hội thảo / Tọa đàm chuyên đề (HĐTN)",
          summary: "(1) Xây dựng kế hoạch hội thảo → (2) Chuẩn bị hội thảo (tham luận, người chủ trì, khách mời, CSVC) → (3) Tiến hành thảo luận, trình bày – tranh luận → (4) Kết thúc, tổng kết đánh giá.",
          trap: "Thuộc Thể nghiệm, tương tác • Người chủ trì cần ứng xử khéo léo, gợi mở tự nguyện tranh luận đa chiều."
        },
        {
          id: "n-step-07", num: "4 bước", numVal: 4, category: "steps", chapter: 5,
          topic: "Phương pháp Diễn đàn / Giao lưu (HĐTN)",
          summary: "(1) Lập kế hoạch diễn đàn → (2) Chuẩn bị các điều kiện tổ chức → (3) Thực hiện diễn đàn (khai mạc, đối thoại – chia sẻ đa chiều) → (4) Tổng kết diễn đàn, đúc kết thông điệp & đánh giá.",
          trap: "Thuộc Thể nghiệm, tương tác • B1 Lập kế hoạch luôn đứng trước B2 Chuẩn bị điều kiện."
        },
        {
          id: "n-step-08", num: "4 bước", numVal: 4, category: "steps", chapter: 5,
          topic: "Phương pháp Lao động công ích (HĐTN)",
          summary: "(1) Xác định địa điểm, nội dung & lập kế hoạch phân công dụng cụ → (2) Chuẩn bị & phổ biến quy tắc kỉ luật, an toàn lao động → (3) Tổ chức, hướng dẫn thực hiện lao động → (4) Nghiệm thu, tổng kết & đánh giá.",
          trap: "Thuộc Phương thức Cống hiến (4 bước — khác Hoạt động tình nguyện 5 bước!)."
        },
        {
          id: "n-step-09", num: "4 tầng", numVal: 4, category: "steps", chapter: 2,
          topic: "Cấu trúc phát triển của “Tài” (Mục đích GD — Bồi dưỡng nhân tài)",
          summary: "(1) Khiếu (Năng khiếu bẩm sinh) → (2) Năng lực → (3) Tài năng → (4) Thiên tài.",
          trap: "Thứ tự tăng tiến tuyệt đối: Khiếu → Năng lực → Tài năng → Thiên tài."
        },
        {
          id: "n-step-10", num: "5 bước", numVal: 5, category: "steps", chapter: 3,
          topic: "Quy trình Xử lí tình huống giáo dục (sư phạm)",
          summary: "(1) Phân tích dữ kiện đã cho (xác định dữ kiện chủ yếu) → (2) Biểu đạt vấn đề cần giải quyết → (3) Nêu giả thuyết các phương án & chọn phương án tối ưu → (4) Chứng minh giả thuyết → (5) Rút ra kết luận sư phạm.",
          trap: "Hay bị đảo B2↔B3 hoặc B3↔B4: Phải Biểu đạt vấn đề (B2) → Nêu giả thuyết (B3) → rồi mới Chứng minh (B4)!"
        },
        {
          id: "n-step-11", num: "5 bước", numVal: 5, category: "steps", chapter: 5,
          topic: "Phương pháp Sân khấu tương tác (HĐTN)",
          summary: "(1) Xây dựng kế hoạch, kịch bản mở & phân công → (2) Tập luyện diễn xuất → (3) Diễn phần mở đầu nêu tình huống xung đột rồi dừng lại → (4) Tương tác với khán giả nhập vai gỡ nút → (5) Tổng kết, đánh giá.",
          trap: "Bắt buộc dùng KỊCH BẢN MỞ dừng ở cao trào (B3) để khán giả can thiệp nhập vai ở B4."
        },
        {
          id: "n-step-12", num: "5 bước", numVal: 5, category: "steps", chapter: 5,
          topic: "Hoạt động tình nguyện, nhân đạo (HĐTN)",
          summary: "(1) Khảo sát thực trạng nhu cầu địa bàn (tiền trạm) → (2) Xây dựng kế hoạch → (3) Vận động, huy động & chuẩn bị nguồn lực → (4) Tổ chức triển khai thực tế → (5) Kết thúc, tổng kết & tri ân.",
          trap: "Thuộc Cống hiến • Khác Lao động công ích (4 bước) ở B1 Khảo sát nhu cầu & B3 Huy động nguồn lực."
        },
        {
          id: "n-step-13", num: "5 bước", numVal: 5, category: "steps", chapter: 5,
          topic: "Phương pháp Tổ chức dự án (HĐTN)",
          summary: "(1) Chọn chủ đề & xác định mục tiêu → (2) Xây dựng kế hoạch thực hiện dự án → (3) Triển khai thực hiện dự án → (4) Giới thiệu, công bố sản phẩm dự án → (5) Đánh giá dự án.",
          trap: "Thuộc Phương thức NGHIÊN CỨU (≠ Thể nghiệm, tương tác!) • B4 Giới thiệu sản phẩm đứng trước B5 Đánh giá."
        },
        {
          id: "n-step-14", num: "5 bước", numVal: 5, category: "steps", chapter: 5,
          topic: "Thiết kế kế hoạch tổ chức chủ đề HĐTN",
          summary: "(1) Xác định chủ đề, mục tiêu/YCCĐ → (2) Thiết kế nội dung các hoạt động → (3) Chọn loại hình, phương thức, PP, phương tiện → (4) Chuẩn bị (cả GV & HS) → (5) Thiết kế tiến trình theo 4 chặng (Khởi động → Khám phá → Rèn luyện → Vận dụng).",
          trap: "B3 (Hình thức/PP/PT) luôn trước B4 (Chuẩn bị) • B4 bắt buộc có chuẩn bị từ CẢ GV VÀ HS!"
        },
        {
          id: "n-step-15", num: "5 pha", numVal: 5, category: "steps", chapter: 5,
          topic: "Chu trình cơ chế học qua trải nghiệm (kế thừa D. Kolb)",
          summary: "(1) Huy động kinh nghiệm sẵn có → (2) Tiếp xúc qua các giác quan → (3) Thực hiện thao tác thực hành → (4) Suy ngẫm, phản tư & hình thành xúc cảm → (5) Đúc kết kinh nghiệm, giá trị mới.",
          trap: "Pha 1 = Kinh nghiệm sẵn có • Pha 4–5 = Suy ngẫm, xúc cảm & đúc kết (dễ ra điền khuyết!)."
        },
        {
          id: "n-step-16", num: "6 bước", numVal: 6, category: "steps", chapter: 4,
          topic: "Xây dựng Kế hoạch giáo dục lớp chủ nhiệm (P–M–N–B–P–Đ)",
          summary: "(1) Phân tích, đánh giá tình hình lớp → (2) Xác định mục tiêu, chỉ tiêu → (3) Xây dựng nội dung HĐGD cụ thể → (4) Xác định biện pháp & điều kiện → (5) Phân công lực lượng & tiến độ → (6) Định hướng kiểm tra, đánh giá & điều chỉnh.",
          trap: "Bước 1 LUÔN LÀ Phân tích tình hình • Chú ý thứ tự B3 Nội dung → B4 Biện pháp → B5 Phân công!"
        },
        {
          id: "n-step-17", num: "3 GĐ – 8 bước", numVal: 8, category: "steps", chapter: 5,
          topic: "Tổ chức Nghiên cứu khoa học của học sinh (HĐTN)",
          summary: "GĐ1 Chuẩn bị (B1 Xác định đề tài, B2 Xây dựng đề cương, B3 Lập KH) → GĐ2 Tiến hành (B4 Tài liệu lí luận, B5 Khảo sát/thực nghiệm, B6 Đề xuất giải pháp) → GĐ3 Hoàn thành (B7 Viết báo cáo, B8 Nghiệm thu, công bố & ứng dụng).",
          trap: "Chia theo tỷ lệ 3 + 3 + 2 = 8 bước • Thuộc Phương thức Nghiên cứu."
        },

        // ==================== 2. TIÊU CHUẨN, TIÊU CHÍ, MỤC TIÊU & NĂNG LỰC (15) ====================
        {
          id: "n-cri-01", num: "2 bình diện", numVal: 2, category: "criteria", chapter: 2,
          topic: "Mục đích giáo dục Việt Nam",
          summary: "(1) Bình diện Xã hội: Nâng cao dân trí – Đào tạo nhân lực – Bồi dưỡng nhân tài • (2) Bình diện Cá nhân (Nhân cách): Phát triển toàn diện Phẩm chất & Năng lực (Thái độ = định hướng/động cơ; Tri thức & Kĩ năng = phương tiện).",
          trap: "Đọc cực kỹ đề đang hỏi bình diện XÃ HỘI hay bình diện CÁ NHÂN!"
        },
        {
          id: "n-cri-02", num: "2 giai đoạn", numVal: 2, category: "criteria", chapter: 3,
          topic: "Phân giai đoạn 12 năm Giáo dục phổ thông (CT 2018)",
          summary: "(1) Giai đoạn giáo dục cơ bản: 9 năm (Lớp 1–9: Tiểu học + THCS) • (2) Giai đoạn giáo dục định hướng nghề nghiệp: 3 năm (Lớp 10–12: THPT).",
          trap: "THCS (lớp 6–9) vẫn thuộc GD CƠ BẢN, không phải GD định hướng nghề nghiệp!"
        },
        {
          id: "n-cri-03", num: "2 loại hình", numVal: 2, category: "criteria", chapter: 3,
          topic: "Bộ phận cấu thành Hệ thống GD quốc dân (Điều 4 Luật GD 2019)",
          summary: "(1) Giáo dục chính quy và (2) Giáo dục thường xuyên — vận hành theo nguyên tắc mở, liên thông.",
          trap: "Đừng nhầm với phân loại sở hữu trường (Công lập – Dân lập – Tư thục)!"
        },
        {
          id: "n-cri-04", num: "3 chức năng", numVal: 3, category: "criteria", chapter: 2,
          topic: "Ý nghĩa / Chức năng của Mục đích và Mục tiêu giáo dục",
          summary: "(1) Định hướng hoạt động giáo dục; (2) Là tiêu chuẩn, thước đo khách quan để đánh giá chất lượng; (3) Kích thích động lực phấn đấu của thầy và trò.",
          trap: "Mục đích (vĩ mô) BAO HÀM các mục tiêu (vi mô)."
        },
        {
          id: "n-cri-05", num: "3 mục tiêu", numVal: 3, category: "criteria", chapter: 2,
          topic: "Mục đích GD Việt Nam trên bình diện xã hội",
          summary: "(1) Nâng cao dân trí (chiều rộng, gắn từng thời kì lịch sử); (2) Đào tạo nhân lực (kinh tế – sản xuất); (3) Bồi dưỡng nhân tài (chiều sâu, mũi nhọn).",
          trap: "Dân trí = CHIỀU RỘNG • Nhân tài = CHIỀU SÂU (rất hay bị tráo ngược!)."
        },
        {
          id: "n-cri-06", num: "3 năng lực chung", numVal: 3, category: "criteria", chapter: 3,
          topic: "Năng lực chung của Chương trình GDPT 2018",
          summary: "(1) Tự chủ và tự học; (2) Giao tiếp và hợp tác; (3) Giải quyết vấn đề và sáng tạo.",
          trap: "Bẫy kinh điển: Năng lực số 2 là 'GIAO TIẾP VÀ HỢP TÁC' (≠ 'làm việc nhóm' hay 'ứng xử'!)."
        },
        {
          id: "n-cri-07", num: "3 NL đặc thù", numVal: 3, category: "criteria", chapter: 5,
          topic: "Năng lực đặc thù của HĐTN / HĐTN, hướng nghiệp",
          summary: "(1) Năng lực thích ứng với cuộc sống; (2) Năng lực thiết kế và tổ chức hoạt động; (3) Năng lực định hướng nghề nghiệp.",
          trap: "Đừng nhầm 3 NL đặc thù của HĐTN với 3 NL chung hay 7 NL đặc thù của CT tổng thể!"
        },
        {
          id: "n-cri-08", num: "3 yêu cầu", numVal: 3, category: "criteria", chapter: 4,
          topic: "Tính chất / Yêu cầu bắt buộc của Kế hoạch GD lớp chủ nhiệm",
          summary: "(1) Tính toàn diện (đủ các mặt & mọi đối tượng HS); (2) Tính cụ thể, khả thi (rõ việc, thời gian, người, biện pháp, kết quả); (3) Tính trọng tâm (chọn mũi nhọn ưu tiên theo giai đoạn & đặc thù lớp).",
          trap: "Rất hay ra thi cả lí thuyết lẫn tình huống phân biệt Cụ thể vs Trọng tâm."
        },
        {
          id: "n-cri-09", num: "4 tiêu chuẩn", numVal: 4, category: "criteria", chapter: 1,
          topic: "Tiêu chuẩn chung của nhà giáo (Điều 67 Luật GD 2019)",
          summary: "(1) Phẩm chất, tư tưởng, đạo đức tốt; (2) Đáp ứng chuẩn nghề nghiệp theo vị trí việc làm; (3) Kĩ năng cập nhật, nâng cao năng lực chuyên môn nghiệp vụ; (4) Bảo đảm sức khỏe.",
          trap: "Phân biệt 4 tiêu chuẩn chung (Điều 67 Luật GD) với 5 tiêu chuẩn Chuẩn NNGV (TT 20/2018)."
        },
        {
          id: "n-cri-10", num: "4 đặc trưng", numVal: 4, category: "criteria", chapter: 4,
          topic: "Đặc trưng bản chất của Tập thể học sinh",
          summary: "(1) Có mục đích chung thống nhất; (2) Có hoạt động chung đa dạng; (3) Có hệ thống quan hệ phức hợp gắn bó trách nhiệm; (4) Có cơ quan (cán bộ) tự quản bầu chọn dân chủ.",
          trap: "Bẫy kinh điển: 'Có tiêu chí chung' KHÔNG thuộc 4 đặc trưng của tập thể HS!"
        },
        {
          id: "n-cri-11", num: "5 TC – 15 TChí", numVal: 15, category: "criteria", chapter: 1,
          topic: "Chuẩn nghề nghiệp GV cơ sở GDPT (Thông tư 20/2018)",
          summary: "Phân bổ 2 – 5 – 3 – 3 – 2: TC1 Phẩm chất (1–2) • TC2 Phát triển CMNV (3–7, gồm TChí 7 Tư vấn & hỗ trợ HS) • TC3 Môi trường GD (8–10, gồm TChí 9 Quyền dân chủ) • TC4 Quan hệ NT–GĐ–XH (11–13) • TC5 Ngoại ngữ & CNTT (14–15). Xếp 3 mức: Đạt – Khá – Tốt.",
          trap: "Tư vấn & hỗ trợ HS = TC2 (TChí 7) • Thực hiện quyền dân chủ = TC3 (TChí 9)!"
        },
        {
          id: "n-cri-12", num: "5 phẩm chất", numVal: 5, category: "criteria", chapter: 3,
          topic: "Phẩm chất chủ yếu của CT GDPT 2018 (Công thức 5–3–7)",
          summary: "(1) Yêu nước; (2) Nhân ái; (3) Chăm chỉ; (4) Trung thực; (5) Trách nhiệm.",
          trap: "Thần chú: Yêu – Nhân – Chăm – Trung – Trách (loại 'Đoàn kết', 'Dũng cảm', 'Kỉ luật'!)."
        },
        {
          id: "n-cri-13", num: "5 tiêu chuẩn", numVal: 5, category: "criteria", chapter: 2,
          topic: "Tiêu chuẩn khẳng định Giáo dục học là một khoa học độc lập",
          summary: "(1) Đối tượng nghiên cứu riêng; (2) Nhiệm vụ nghiên cứu xác định; (3) Hệ thống phương pháp nghiên cứu; (4) Hệ thống khái niệm, phạm trù, quy luật, lí thuyết; (5) Ứng dụng hiệu quả vào thực tiễn.",
          trap: "Tách khỏi Triết học vào đầu thế kỉ XVII gắn với J.A. Cômenxki (Didactica Magna, 1632)."
        },
        {
          id: "n-cri-14", num: "5 nhóm (19 KN)", numVal: 5, category: "criteria", chapter: 1,
          topic: "Nhóm năng lực nghề nghiệp của Giáo viên phổ thông",
          summary: "(1) Tìm hiểu HS [4 KN]; (2) Tổ chức DH & GD [3 KN]; (3) NCKH sư phạm ứng dụng [4 KN]; (4) Hoạt động xã hội — giao tiếp, phối hợp, tham vấn, xử lí tình huống [4 KN]; (5) Tự học, tự bồi dưỡng & phát triển bản thân [4 KN].",
          trap: "Nhóm 3 là NCKH SƯ PHẠM ỨNG DỤNG (≠ NCKH cơ bản!) • Giao tiếp/Tham vấn/Xử lí tình huống thuộc Nhóm 4!"
        },
        {
          id: "n-cri-15", num: "7 NL đặc thù", numVal: 7, category: "criteria", chapter: 3,
          topic: "Năng lực đặc thù của CT GDPT 2018 (10 NL cốt lõi = 3 + 7)",
          summary: "(1) Ngôn ngữ; (2) Tính toán; (3) Khoa học; (4) Công nghệ; (5) Tin học; (6) Thẩm mĩ; (7) Thể chất.",
          trap: "Tổng cộng 10 năng lực cốt lõi = 3 năng lực chung + 7 năng lực đặc thù."
        },

        // ==================== 3. VAI TRÒ, NGUYÊN LÍ, NGUYÊN TẮC, PHƯƠNG PHÁP & NỘI DUNG (18) ====================
        {
          id: "n-con-01", num: "2 vai trò", numVal: 2, category: "concepts", chapter: 1,
          topic: "Vai trò cơ bản của người giáo viên",
          summary: "(1) Đối với xã hội: Lực lượng TRỰC TIẾP tham gia đào tạo thế hệ trẻ • (2) Đối với nhà trường: Lực lượng CHỦ ĐẠO (nòng cốt) trong hoạt động giáo dục của nhà trường.",
          trap: "Tránh nhầm với 'quyết định trực tiếp' (là vai trò của Hoạt động cá nhân trong phát triển nhân cách)."
        },
        {
          id: "n-con-02", num: "2 thành tố", numVal: 2, category: "concepts", chapter: 4,
          topic: "Môi trường giáo dục lớp học an toàn, lành mạnh, thân thiện",
          summary: "(1) Môi trường vật chất an toàn (phòng học, ánh sáng, bàn ghế, điện, góc xanh) • (2) Môi trường tâm lí – xã hội an toàn (tôn trọng, dân chủ, không bạo lực học đường/bắt nạt mạng).",
          trap: "Phải kiến tạo đồng bộ cả 2 thành tố Vật chất & Tâm lí – xã hội."
        },
        {
          id: "n-con-03", num: "3 chức năng", numVal: 3, category: "concepts", chapter: 2,
          topic: "Chức năng xã hội của Giáo dục",
          summary: "(1) Kinh tế – sản xuất (tái sản xuất sức lao động, đào tạo nguồn nhân lực, tăng năng suất); (2) Chính trị – tư tưởng (hệ tư tưởng, đường lối, ổn định chế độ); (3) Văn hóa – xã hội (dân trí, bảo tồn văn hóa [dạy học là con đường cơ bản nhất], cải biến cấu trúc XH).",
          trap: "4 đáp án đều viết đúng & tích cực → phải khóa đúng đặc trưng riêng của từng chức năng!"
        },
        {
          id: "n-con-04", num: "3 nguyên lí", numVal: 3, category: "concepts", chapter: 2,
          topic: "Nguyên lí giáo dục Việt Nam (Khoản 2 Điều 3 Luật GD 2019)",
          summary: "(1) Học đi đôi với hành; (2) Lí luận gắn liền với thực tiễn; (3) Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội.",
          trap: "Mỗi năm ra 1–3 câu! Đừng nhầm 3 Nguyên lí GD (Ch.2) với 6 Nguyên tắc HĐGD (Ch.3) hay Tính chất nền GD (Khoản 1 Đ.3)."
        },
        {
          id: "n-con-05", num: "3 nhóm PPNC", numVal: 3, category: "concepts", chapter: 2,
          topic: "Phương pháp nghiên cứu khoa học Giáo dục học",
          summary: "(1) Nghiên cứu lí luận (phân tích – tổng hợp, phân loại – hệ thống hóa); (2) Nghiên cứu thực tiễn (Quan sát, Điều tra ankét/phỏng vấn, Sản phẩm, Tổng kết KN, Chuyên gia, Thực nghiệm SP); (3) Thống kê toán học.",
          trap: "Chủ động tác động nhóm thực nghiệm so với nhóm đối chứng = Thực nghiệm sư phạm (nhóm Thực tiễn)."
        },
        {
          id: "n-con-06", num: "3 nhóm PPGD", numVal: 3, category: "concepts", chapter: 3,
          topic: "Phương pháp giáo dục ở trường phổ thông",
          summary: "(1) Sử dụng ngôn ngữ (Thuyết trình – giảng giải; Đàm thoại); (2) Khám phá, thực hành, trải nghiệm (GQVĐ [4B]; Thực hành; Hợp tác nhóm [3B]; Tổ chức dự án [3 định hướng: Thực tiễn – HS – Sản phẩm]); (3) Kích thích & điều chỉnh hành vi (Thi đua; Khen thưởng; Trách phạt).",
          trap: "Nhóm Ngôn ngữ chỉ có 2 PP (Thuyết trình–giảng giải & Đàm thoại) • Tuyệt đối KHÔNG trách phạt cả tập thể!"
        },
        {
          id: "n-con-07", num: "3 điều kiện", numVal: 3, category: "concepts", chapter: 5,
          topic: "Nhóm điều kiện bảo đảm tổ chức HĐTN hiệu quả",
          summary: "(1) Năng lực đội ngũ CBQL & giáo viên (điều kiện HÀNG ĐẦU); (2) CSVC, thiết bị, phương tiện & tài chính; (3) Sự đồng thuận, phối hợp của gia đình và các lực lượng xã hội.",
          trap: "Phân biệt với 4 điều kiện tổ chức HĐGD ở Chương 3 (quản lí, đội ngũ, tài chính/CSVC, xã hội hóa)."
        },
        {
          id: "n-con-08", num: "4 tính chất", numVal: 4, category: "concepts", chapter: 2,
          topic: "Tính chất cơ bản của Giáo dục",
          summary: "(1) Tính phổ biến, vĩnh hằng; (2) Tính nhân văn; (3) Tính xã hội – lịch sử ('không nhất thành bất biến'); (4) Tính giai cấp (bảo vệ quyền lợi giai cấp cầm quyền, tập trung nhất ở Mục đích GD).",
          trap: "Nền GD XHCN VẪN có tính giai cấp (thống nhất với tính dân chủ, nhân dân, nhân đạo)."
        },
        {
          id: "n-con-09", num: "4 yếu tố", numVal: 4, category: "concepts", chapter: 2,
          topic: "Các yếu tố hình thành và phát triển nhân cách",
          summary: "(1) Bẩm sinh – di truyền = Tiền đề vật chất; (2) Môi trường = Điều kiện; (3) Hoạt động & giao tiếp cá nhân = Quyết định trực tiếp; (4) Giáo dục = Vai trò chủ đạo (không vạn năng!).",
          trap: "Phản biện 'Cha làm thầy, con đốt sách' & song sinh cùng trứng → Hoạt động cá nhân QUYẾT ĐỊNH TRỰC TIẾP!"
        },
        {
          id: "n-con-10", num: "4 đặc điểm", numVal: 4, category: "concepts", chapter: 3,
          topic: "Đặc điểm đặc thù của Hoạt động giáo dục",
          summary: "(1) Có tính mục đích; (2) Có tính phức hợp, lâu dài và liên tục (có 'lực nhiễu', 'giáo dục lại' → cần kiên nhẫn); (3) Mang tính cá biệt; (4) Thống nhất biện chứng Dạy học – HĐGD trải nghiệm – Tự giáo dục.",
          trap: "Dễ nhầm giữa Tính phức hợp/lâu dài (nhiều nguồn tác động, dễ tái phát) với Tính cá biệt (mỗi HS phản ứng khác nhau)."
        },
        {
          id: "n-con-11", num: "4 chức năng", numVal: 4, category: "concepts", chapter: 4,
          topic: "Chức năng của Giáo viên chủ nhiệm lớp",
          summary: "(1) Quản lí – giáo dục toàn diện HS lớp (chức năng ĐẦU TIÊN); (2) Cố vấn hoạt động tự quản tập thể HS (chức năng ĐẶC TRƯNG NHẤT — không làm thay, không khoán trắng); (3) Đại diện & cầu nối hai chiều; (4) Phối hợp lực lượng ngoài nhà trường.",
          trap: "Nhớ cặp: Đầu tiên = Quản lí GD toàn diện • Đặc trưng nhất = Cố vấn tự quản • Cầu nối = 2 chiều."
        },
        {
          id: "n-con-12", num: "4 biện pháp", numVal: 4, category: "concepts", chapter: 4,
          topic: "Biện pháp xây dựng và giáo dục Tập thể học sinh",
          summary: "(1) Tổ chức mạng lưới tự quản/Ban cán sự [5 vị trí]; (2) Hệ thống viễn cảnh [gần – trung – xa + 4 điều kiện chống chiếu lệ]; (3) Giáo dục kỉ luật tích cực; (4) Truyền thống lớp & dư luận tập thể lành mạnh [5 cách].",
          trap: "Lực lượng hỗ trợ đắc lực nhất = Ban cán sự lớp • Sức mạnh điều chỉnh lớn nhất ở GĐ3 = Dư luận tập thể."
        },
        {
          id: "n-con-13", num: "4 mạch (9 TM)", numVal: 4, category: "concepts", chapter: 5,
          topic: "Mạch nội dung & 9 Tiểu mạch của HĐTN-HN",
          summary: "(1) Hướng vào bản thân [2: Khám phá, Rèn luyện]; (2) Hướng đến xã hội [3: Chăm sóc gia đình ★, Xây dựng nhà trường, Xây dựng cộng đồng]; (3) Hướng đến tự nhiên [2: Cảnh quan, Môi trường]; (4) Hướng nghiệp [3: Tìm hiểu nghề, Rèn PC-NL, Chọn nghề & lập KH].",
          trap: "Chăm sóc gia đình thuộc HƯỚNG ĐẾN XÃ HỘI • Khám phá sở thích/khả năng thuộc HƯỚNG VÀO BẢN THÂN!"
        },
        {
          id: "n-con-14", num: "4 loại hình", numVal: 4, category: "concepts", chapter: 5,
          topic: "Loại hình tổ chức HĐTN / HĐTN-HN (3 Bắt buộc + 1 Tự chọn)",
          summary: "Bắt buộc (3): Sinh hoạt dưới cờ • Sinh hoạt lớp • HĐGD theo chủ đề [Thường xuyên 3–4 tuần/chủ đề & Định kì 1–2 lần/HK] • Tự chọn duy nhất (1): Hoạt động Câu lạc bộ (ngoài giờ chính khóa).",
          trap: "Chỉ có duy nhất CÂU LẠC BỘ là tự chọn; đừng nhầm 4 Loại hình với 4 Mạch ND hay 4 Phương thức!"
        },
        {
          id: "n-con-15", num: "4 phương thức", numVal: 4, category: "concepts", chapter: 5,
          topic: "Nhóm phương thức tổ chức HĐTN (Mục 5.3)",
          summary: "(1) Thể nghiệm, tương tác [4 PP: Hội thảo, Diễn đàn, Trò chơi, Sân khấu tương tác]; (2) Khám phá [Tham quan, thực địa, cắm trại, dã ngoại]; (3) Cống hiến [Tình nguyện, nhân đạo, lao động công ích, tuyên truyền]; (4) Nghiên cứu [Khảo sát, NCKH, Tổ chức dự án ★].",
          trap: "Tổ chức dự án thuộc NGHIÊN CỨU • Cắm trại thuộc KHÁM PHÁ • Đến để 'nhìn' = Tham quan, để 'làm' = Lao động công ích."
        },
        {
          id: "n-con-16", num: "5 NV – 5 Quyền", numVal: 5, category: "concepts", chapter: 1,
          topic: "Nhiệm vụ & Quyền nhà giáo (Đ.69–70) + 5 thành tố HĐSP",
          summary: "5 Nhiệm vụ (Đ.69): Dạy theo mục tiêu/CT; Gương mẫu nghĩa vụ công dân; Giữ uy tín & công bằng với HS; Học tập rèn luyện đổi mới PP; NV khác • 5 Quyền (Đ.70): Dạy theo chuyên môn đào tạo; Đào tạo bồi dưỡng; Thỉnh giảng (có đồng ý văn bản Hiệu trưởng); Bảo vệ nhân phẩm/thân thể; Nghỉ hè • 5 Thành tố HĐSP: Mục đích – Đối tượng – Công cụ [Nhân cách GV ★] – Sản phẩm – Môi trường.",
          trap: "Đề thi sẽ BỎ CHỮ 'ĐƯỢC' trước 5 quyền! Học tập rèn luyện = NV ≠ Đào tạo bồi dưỡng = Quyền."
        },
        {
          id: "n-con-17", num: "6 thành tố / 6 NT", numVal: 6, category: "concepts", chapter: 3,
          topic: "6 Thành tố Quá trình GD (Ch.2) & 6 Nguyên tắc HĐGD (Ch.3) & 6 PP ĐG HĐTN (Ch.5)",
          summary: "• 6 Thành tố QTGD: Mục đích – Nhà GD – Người học (đối tượng & chủ thể) – Nội dung – PP/HT/PT – Kết quả (≠ Tiêu chí GD!). • 6 Nguyên tắc HĐGD: Mục đích; Gắn đời sống & Phối hợp NT [chủ đạo] – GĐ/XH [chủ động]; Trong & bằng tập thể; Tôn trọng nhân cách + yêu cầu hợp lí (nâng dần không nhảy vọt ★); Phù hợp lứa tuổi & cá nhân; Hệ thống & liên tục. • 6 PP ĐG HĐTN: Trắc nghiệm, Quan sát, Khảo sát HS, Sản phẩm, Hồ sơ, Trao đổi các bên.",
          trap: "Nhớ bộ ba số 6: 6 thành tố QTGD (Ch.2) • 6 nguyên tắc HĐGD (Ch.3) • 6 PP đánh giá HĐTN (Ch.5)!"
        },
        {
          id: "n-con-18", num: "7 nội dung", numVal: 7, category: "concepts", chapter: 4,
          topic: "Công tác chủ nhiệm lớp (kèm 5 cách tìm hiểu, 5 căn cứ KH, 5 BP học tập)",
          summary: "(1) Tìm hiểu HS [5 cách: Hồ sơ (≠ đơn chuyển lớp), Quan sát, Đàm thoại, Sản phẩm, Phiếu hỏi]; (2) Lập KH GD [5 căn cứ, 6 bước]; (3) Xây dựng tập thể; (4) Tổ chức học tập [5 BP: động cơ, nội quy ỔN ĐỊNH, tự học, GVBM, đôi bạn cùng tiến] & HĐGD toàn diện; (5) Môi trường an toàn [2 thành tố]; (6) Phối hợp trong & ngoài trường; (7) Đánh giá KQ rèn luyện.",
          trap: "Bẫy hay ra ở Ch.4: 'Đơn xin chuyển lớp' (≠ hồ sơ cơ bản) và 'Đổi mới nội quy liên tục' (SAI — nội quy cần ổn định!)."
        },

        // ==================== 4. ĐỊNH MỨC, NĂM HỌC, SỐ TIẾT, SĨ SỐ & TỶ TRỌNG (10) ====================
        {
          id: "n-met-01", num: "3 – 5 – 4 – 3", numVal: 12, category: "metrics", chapter: 3,
          topic: "Số năm học & Độ tuổi đầu cấp (Mầm non & Phổ thông)",
          summary: "Mẫu giáo: 3 năm (3–6t; Nhà trẻ 3 tháng–3t) • Tiểu học: 5 năm (vào lớp 1: 6 tuổi) • THCS: 4 năm (vào lớp 6: 11 tuổi) • THPT: 3 năm (vào lớp 10: 15 tuổi). Tổng phổ thông = 12 năm.",
          trap: "Tuổi đầu cấp tính theo năm: 6 – 11 – 15 (không phải 12 tuổi vào lớp 6!)."
        },
        {
          id: "n-met-02", num: "2–3 • 3–5 • 1–2 • 3–4", numVal: 4, category: "metrics", chapter: 3,
          topic: "Thời gian đào tạo chuẩn sau phổ thông (QĐ 1981 & Luật GD)",
          summary: "Trung cấp: 1–2n (sau THPT) hoặc 2–3n (sau THCS) • Cao đẳng (thuộc GDNN): 2–3 năm • Đại học: 3–5 năm • Thạc sĩ: 1–2 năm • Tiến sĩ: 3–4 năm.",
          trap: "Cao đẳng và Trung cấp đều thuộc bậc GIÁO DỤC NGHỀ NGHIỆP (không thuộc GD đại học!)."
        },
        {
          id: "n-met-03", num: "35 tuần • 105 tiết", numVal: 105, category: "metrics", chapter: 5,
          topic: "Định mức năm học & Thời lượng HĐTN / HĐTN-HN",
          summary: "35 tuần thực học/năm ở cả 3 cấp • HĐTN (Tiểu học) & HĐTN-HN (THCS, THPT): 105 tiết/năm (3 tiết/tuần × 35 tuần) • Tổng toàn cấp: Tiểu học 525t (5n) • THCS 420t (4n) • THPT 315t (3n) • Cả 12 năm = 1.260 tiết.",
          trap: "Tuy đều 105 tiết/năm nhưng tỷ lệ % trên tổng tiết chương trình và tỷ trọng 4 mạch ở 3 cấp là KHÔNG giống nhau!"
        },
        {
          id: "n-met-04", num: "875 • 1015 • 997t", numVal: 997, category: "metrics", chapter: 3,
          topic: "Tổng số tiết Kế hoạch GD 3 cấp học (CT 2018 & TT 13/2022)",
          summary: "• Tiểu học (35 phút/tiết): L1–2 = 875t (25t/tuần); L3 = 980t (28t); L4–5 = 1050t (30t); 10 môn BB + HĐTN 105t (tích hợp GDĐP). • THCS (45 phút): L6–7 = 1015t; L8–9 = 1032t; 10 môn BB + HĐTN-HN 105t + GDĐP 35t. • THPT (45 phút): 997 tiết/năm (28,5t/tuần) = 6 môn BB (có Lịch sử 52t ★) + chọn 4/9 môn lựa chọn (70t/môn) + 3 cụm CĐ (105t) + HĐTN-HN 105t + GDĐP 35t.",
          trap: "THPT hiện nay có 6 môn bắt buộc (Lịch sử là BẮT BUỘC!) và chọn 4/9 môn lựa chọn — tổng 997 tiết thấp hơn THCS."
        },
        {
          id: "n-met-05", num: "60/40/30 (%)", numVal: 60, category: "metrics", chapter: 5,
          topic: "Bảng tỷ trọng 4 mạch HĐTN (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp)",
          summary: "• Tiểu học: 60% – 20% – 10% – 10% (63 – 21 – 10,5 – 10,5 tiết/năm) • THCS: 40% – 25% – 15% – 20% (42 – 26,25 – 15,75 – 21 tiết/năm) • THPT: 30% – 25% – 15% – 30% (31,5 – 26,25 – 15,75 – 31,5 tiết/năm).",
          trap: "Bản thân giảm 60→40→30% • Hướng nghiệp tăng gấp 3: 10→20→30% • Ở THPT Bản thân = Hướng nghiệp = 30%!"
        },
        {
          id: "n-met-06", num: "≤ 35 & ≤ 45 HS", numVal: 45, category: "metrics", chapter: 3,
          topic: "Sĩ số lớp học tối đa & Cán sự lớp (TT 28 & TT 32/2020)",
          summary: "Tiểu học: không quá 35 HS/lớp • THCS & THPT: không quá 45 HS/lớp • Cán sự lớp: 01 lớp trưởng + 01–02 lớp phó (luân phiên đảm nhận không quá 02 học kì trong một cấp học).",
          trap: "Nhớ nhanh: Tiểu học 35 • Trung học 45."
        },
        {
          id: "n-met-07", num: "2 tuần • 3 ngày • 4 tiết", numVal: 3, category: "metrics", chapter: 4,
          topic: "Chu kỳ sinh hoạt tổ, Quyền GVCN & Chu kỳ đánh giá Chuẩn NNGV",
          summary: "• Tổ chuyên môn & Tổ văn phòng sinh hoạt định kì ≥ 02 tuần/lần • GVCN trung học cho cá nhân HS có lí do chính đáng nghỉ học ≤ 03 ngày liên tục (Khoản 2 Đ.29 TT 32/2020) • Giảm định mức GVCN trung học: 04 tiết/tuần • Đánh giá Chuẩn NNGV (TT 20/2018): GV tự đánh giá 01 năm/lần, Hiệu trưởng đánh giá 02 năm/lần.",
          trap: "Bẫy hay đổi '03 ngày liên tục' thành '05 ngày' hoặc '02 tuần/lần' thành '01 tháng/lần'."
        },
        {
          id: "n-met-08", num: "CĐSP • ĐH • ThS", numVal: 72, category: "metrics", chapter: 1,
          topic: "Chuẩn trình độ đào tạo nhà giáo theo cấp (Điều 72 Luật GD 2019)",
          summary: "• Mầm non: Cao đẳng sư phạm trở lên • Tiểu học (cấp 1), THCS (cấp 2), THPT (cấp 3): ĐỀU LÀ ĐẠI HỌC (bằng cử nhân SP; hoặc cử nhân chuyên ngành phù hợp + chứng chỉ bồi dưỡng NVSP) • Giảng viên dạy ĐH: Thạc sĩ trở lên (dạy ThS/TS: Tiến sĩ).",
          trap: "Cảnh giác bẫy gộp 'Mầm non' chung vào nhóm 'Đại học' — chỉ Cấp 1, 2, 3 đều là Đại học!"
        },
        {
          id: "n-met-09", num: "3 – 4 – 2 mức", numVal: 4, category: "metrics", chapter: 4,
          topic: "Mức xếp loại đánh giá học sinh (TT 27/2020 & TT 22/2021)",
          summary: "• Tiểu học (Đ.16 TT 27/2020 — thông báo riêng cho cha mẹ HS): PC–NL 3 mức (Tốt, Đạt, Cần cố gắng); KQGD cuối năm 4 mức (HTXS, HTT, HT, CHT) • THCS & THPT (Đ.20 TT 22/2021 — GVCN xác nhận sửa điểm GVBM): KQ học tập & rèn luyện 4 mức (Tốt, Khá, Đạt, Chưa đạt); HĐTN-HN nhận xét 2 mức (Đạt, Chưa đạt).",
          trap: "Đừng nhầm số thông tư: Tiểu học = TT 27/2020 • THCS & THPT = TT 22/2021."
        },
        {
          id: "n-met-10", num: "0 (Đã bỏ!)", numVal: 0, category: "metrics", chapter: 3,
          topic: "Cập nhật thực tế Hội đồng trường & Mốc Nghị quyết quan trọng",
          summary: "• ★ Cập nhật thực tế: HỘI ĐỒNG TRƯỜNG đã bị LOẠI BỎ khỏi bộ máy quản lí các cơ sở giáo dục công lập từ mầm non, phổ thông đến CĐ, ĐH (sách cũ/TT 32/2020 ghi số lẻ 7–15 người, nhiệm kì 5 năm, họp ≥ 3 lần/năm) • Mốc lịch sử: Đại hội VII (1991 — Quốc sách hàng đầu) • NQ 29-NQ/TW (04/11/2013) • NQ 88/2014/QH13 (28/11/2014) • TT 32/2018 (26/12/2018).",
          trap: "Hỏi 'Tổ chức nào đã bị loại bỏ khỏi bộ máy quản lí trường công lập?' → chọn ngay HỘI ĐỒNG TRƯỜNG!"
        }
      ]
    }
  };
})();
