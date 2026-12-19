/*
 * DANH SÁCH KHÓA HỌC THÊM MỚI – Học Liệu Số
 * Mỗi khóa học là một khối { ... }. Khóa mới nhất đặt TRÊN CÙNG (sẽ hiện đầu danh sách của mục đó).
 * File này chứa danh sách khóa học mới; bạn chỉ cần tải lên GitHub cùng thư mục với index.html.
 *
 * cat (mục) là một trong: "Combo", "Chứng khoán", "Tài chính cá nhân", "Forex", "Forex Quốc Tế", "Khác"
 * meta: dòng phụ trên thẻ khóa học (ví dụ "Khóa học · Trọn bộ" hoặc "3 khóa học" với Combo)
 * img: đường dẫn ảnh bìa trong thư mục img (nên dùng ảnh 16:9, tên có đuôi -fhd.webp để hiện đúng khung ngang)
 * desc / mods / fit: giới thiệu, nội dung chính, "phù hợp với" (không bắt buộc)
 */
window.NEWCOURSES = [
  {
    slug: "finpeace-dau-tu-sideway",
    name: "FinPeace – Đầu tư trong thị trường sideway",
    cat: "Chứng khoán",
    price: 99000,
    meta: "Khóa học · 2 buổi",
    img: "img/FinPeace-dau-tu-sideway-fhd.webp",
    desc: "Khóa học Giao dịch trong Sideway do giảng viên Nguyễn Tuấn Anh (Founder FinPeace, 16 năm kinh nghiệm trading chứng khoán, Cựu Giám đốc khối Dịch vụ Đầu tư và Quản lý Tài sản VNDIRECT) cùng chuyên gia Phân tích Kỹ thuật Vũ Mạnh Thế giảng dạy. Trang bị đầy đủ kiến thức, kỹ thuật và các chỉ số nền tảng giúp xác định đúng điểm mua - bán, ngưỡng mục tiêu, chốt lời và dừng lỗ trong thị trường đi ngang (chiếm 70–80% thời gian).",
    mods: [
      "Cách xác định vùng sideway",
      "Cách chọn cổ phiếu khi sideway",
      "Chỉ số sức mạnh thị trường RSI",
      "Mối liên hệ RSI & giá",
      "Ứng dụng phân kỳ tăng giá",
      "Fibonacci & ứng dụng",
      "Kháng cự và hỗ trợ",
      "Các trường hợp sideway mở rộng",
      "Nguyên tắc giao dịch trong sideway"
    ]
  },
  {
    slug: "hieu-tv-chung-khoan-cho-nguoi-moi",
    name: "Đầu tư chứng khoán cho người mới bắt đầu – Hiếu TV",
    cat: "Chứng khoán",
    price: 99000,
    meta: "Khóa học · Cơ bản",
    img: "img/Hieu-TV-chung-khoan-fhd.webp",
    desc: "Khóa học dành riêng cho người hoàn toàn chưa biết gì về thị trường chứng khoán, đi từ những khái niệm căn bản nhất đến khi tự tin ra quyết định đầu tư dựa trên kiến thức của chính mình. Đặc biệt đi sâu vào chiến lược đầu tư Passive Investing phù hợp với người bận rộn, an toàn và hiệu quả lâu dài.",
    mods: [
      "Từ không biết gì đến tự tin đầu tư: đi từ khái niệm căn bản đến tự ra quyết định đầu tư",
      "Hiểu rõ những khái niệm quan trọng và cách thị trường chứng khoán vận hành từ gốc rễ",
      "Hiểu tường tận chiến lược đầu tư thụ động Passive Investing dành cho người bận rộn"
    ]
  },
  {
    slug: "lam-minh-chanh-co-phieu-dai-han",
    name: "Đầu tư cổ phiếu dài hạn – thầy Lâm Minh Chánh",
    cat: "Chứng khoán",
    price: 99000,
    meta: "Khóa học · 12 buổi",
    img: "img/Lam-Minh-Chanh-co-phieu-dai-han-fhd.webp",
    desc: "Khóa học Phương pháp Đầu Tư Cổ Phiếu Dài Hạn Đạt Tỷ Suất Lợi Nhuận Cao của thầy Lâm Minh Chánh gồm 12 buổi học bài bản (hơn 300 video bài giảng kèm tài liệu), bao quát toàn bộ kiến thức từ tài chính cá nhân, đọc báo cáo tài chính, phân tích chỉ số đến định giá doanh nghiệp và ngân hàng.",
    mods: [
      "Buổi 1: Tài chính cá nhân, các nguyên tắc và công cụ đầu tư",
      "Buổi 2: Chứng khoán, thị trường chứng khoán, các phương pháp đầu tư ngắn hạn vs dài hạn",
      "Buổi 3: Cổ phiếu vs Trái phiếu, vốn chủ sở hữu vs vốn nợ, đọc hiểu Bảng cân đối kế toán",
      "Buổi 4: Báo cáo kết quả hoạt động kinh doanh và Báo cáo lưu chuyển tiền tệ",
      "Buổi 5: Chỉ số khả năng thanh toán ngắn/dài hạn và hiệu quả quản lý tài sản",
      "Buổi 6: Chỉ số khả năng sinh lợi và giá trị thị trường",
      "Buổi 7: Cách tính tỷ suất lợi nhuận các công cụ đầu tư, cổ phiếu và giá đóng cửa điều chỉnh",
      "Buổi 8: Các loại rủi ro, độ lệch chuẩn và phương pháp danh mục đầu tư (25 cổ phiếu thần thánh)",
      "Buổi 9: Định giá doanh nghiệp (ước tính chi phí, định giá tài sản, so sánh tương quan, DCF)",
      "Buổi 10: Dòng tiền tự do, các chỉ số tính giá trị nội tại và thực hành định giá 5 doanh nghiệp",
      "Buổi 11: Phương pháp định giá ngân hàng, cổ phiếu tài chính và thực hành 5 ngân hàng",
      "Buổi 12: Ôn tập hệ thống hóa bài giảng và học viên trình bày danh mục đầu tư thực tế"
    ]
  },
  {
    slug: "combo-2-khoa-nguyen-toai",
    name: "Combo 2 khóa chứng khoán – Nguyễn Toại",
    cat: "Chứng khoán",
    price: 149000,
    meta: "2 khóa học",
    img: "img/Nguyen-Toai-combo-2-khoa-fhd.webp",
    desc: "Combo gồm 2 khóa: (1) Phân Tích Kỹ Thuật VPS và (2) Nguyễn Toại thực chiến. Trang bị nguyên lý phân tích kỹ thuật từ cơ bản đến chuyên sâu, biểu đồ nến Nhật, các chỉ báo phổ biến cùng nguyên tắc, tư duy, cách đặt lệnh và phương pháp giao dịch thực chiến trên thị trường chứng khoán.",
    mods: [
      "1. Phân Tích Kỹ Thuật VPS – Nguyên lý từ cơ bản đến chuyên sâu, biểu đồ nến Nhật & PTKT ứng dụng",
      "2. Nguyễn Toại thực chiến – Nguyên tắc, tư duy trên TTCK, cách đặt lệnh và phương pháp trade",
      "Hiểu bản chất thị trường và cách đọc hành động giá",
      "Làm chủ các công cụ kỹ thuật: MA, MACD, Bollinger Bands, Ichimoku, Elliott",
      "Xác định xu hướng, điểm mua – bán, vùng rủi ro và quản lý vốn, tâm lý giao dịch"
    ],
    fit: "Người mới bắt đầu đầu tư chứng khoán, nhà đầu tư muốn hiểu sâu về phân tích kỹ thuật, và trader muốn cải thiện khả năng đọc biểu đồ."
  },
  {
    slug: "tai-chinh-ca-nhan-lam-minh-chanh",
    name: "Khoá học online Tài chính cá nhân của Thầy Lâm Minh Chánh",
    cat: "Chứng khoán",
    price: 99000,
    meta: "Khóa học · Từ A–Z",
    img: "img/Tai-chinh-ca-nhan-Lam-Minh-Chanh-fhd.webp",
    desc: "Khóa học online Tài Chính Cá Nhân dành cho người Việt Nam gồm toàn bộ nội dung từ A đến Z: kiếm tiền, tiết kiệm, bảo vệ tiền, đầu tư tiền và lãi suất kép để hướng tới An toàn – Đảm bảo – Độc lập – Tự do tài chính.",
    mods: [
      "Cách thức quản trị tài chính cá nhân và lộ trình An toàn → Đảm bảo → Độc lập → Tự do tài chính",
      "Cách kiếm tiền với hết tiềm năng và năng suất",
      "Nguyên tắc tiết kiệm trước khi sử dụng và phân bổ các quỹ",
      "Vay tiền – con dao 2 lưỡi: tính đúng lãi suất, bản chất vay tiêu dùng, bài toán vay mua nhà",
      "Bảo vệ tiền và đầu tư tiền: phân bổ danh mục an toàn, tính tỷ suất sinh lợi",
      "Tận dụng sức mạnh Lãi suất kép – kỳ quan thứ 8 của thế giới"
    ],
    fit: "Người làm công, freelancer, chủ doanh nghiệp, nhà đầu tư và tất cả mọi người quan tâm đến quản trị tài chính cá nhân."
  },
  {
    slug: "combo-10-khoa-acca",
    name: "Combo 10 khoá học của ACCA",
    cat: "Combo",
    price: 399000,
    meta: "10 khóa học",
    img: "img/Combo-10-khoa-hoc-ACCA-fhd.webp",
    desc: "Trọn bộ 10 khóa học kế toán, kiểm toán, thuế và tài chính chuẩn ACCA & CFA từ nền tảng đến nâng cao.",
    mods: [
      "1. Khóa Học Tài Chính CFA Level 1 2024 – SAPP",
      "2. Khóa Học Management Accounting (MA) ACCA – Kế toán quản trị F2",
      "3. Khóa học Lập Báo Cáo Tài Chính Chuẩn IFRS Online – CertIFR",
      "4. Khóa học Performance Management (PM) – Quản trị hiệu quả hoạt động F5",
      "5. Khóa Học Taxation – Thuế Việt Nam F6",
      "6. Khóa Học Lập Báo Cáo Tài Chính SAPP – Financial Reporting F7",
      "7. Khoá học quản trị tài chính – Financial Management ACCA",
      "8. Kiểm toán thực hành trên Excel Online – ACCA",
      "9. Financial Management (FM-F9) ACCA – Quản Trị Tài Chính Cùng SAPP",
      "10. Khóa học kế toán tài chính – Financial Accounting (F3) ACCA"
    ]
  },
  {
    slug: "combo-6-khoa-vietstock",
    name: "Combo 6 khóa đầu tư từ cơ bản đến nâng cao – Vietstock",
    cat: "Combo",
    price: 199000,
    meta: "6 khóa học",
    img: "img/Combo-6-khoa-hoc-Vietstock-fhd.webp",
    desc: "Giúp bạn hiểu rõ về đầu tư chứng khoán từ chưa biết gì đến thành thạo.",
    mods: [
      "1. Khóa học chứng khoán cơ bản",
      "2. Khóa học đọc hiểu báo cáo tài chính",
      "3. Khóa học phân tích ngành và dòng tiền",
      "4. Khóa học phân tích và định giá cổ phiếu",
      "5. Khóa học phân tích kỹ thuật nâng cao",
      "6. Khóa học phân tích kỹ thuật ứng dụng"
    ]
  },
  {
    slug: "combo-5-khoa-ke-toan",
    name: "Combo 5 khóa học Kế toán đầy đủ",
    cat: "Combo",
    price: 299000,
    meta: "5 khóa học",
    img: "img/Combo-5-khoa-hoc-ke-toan-fhd.webp",
    desc: "Bộ 5 khóa học từ kế toán tổng hợp thực hành trên Misa + Excel đến chuẩn chứng chỉ quốc tế ACCA, giúp bạn tự tin hơn, thành thạo hơn trong ngành kế toán và có lợi rất nhiều cho công việc.",
    mods: [
      "1. Khóa Học Kế Toán Tổng Hợp Thực Hành Thực Tế Từ A Đến Z – Thực Hành Trên Misa + Excel",
      "2. Khóa Học Kế Toán Tổng Hợp Từ A - Z – Ai Cũng Có Thể Trở Thành Kế Toán Tổng Hợp",
      "3. Management Accounting (MA) ACCA – Kế toán quản trị F2",
      "4. Khóa học kế toán tài chính – Financial Accounting (F3) ACCA",
      "5. Đào Tạo Chứng Chỉ Kế Toán Quốc Tế CertIFR ACCA"
    ]
  },
  {
    slug: "combo-4-khoa-hedge-academy",
    name: "Combo 4 khóa học – Hedge Academy",
    cat: "Combo",
    price: 299000,
    meta: "4 khóa học",
    img: "img/Combo-4-khoa-hoc-Hedge-Academy-fhd.webp",
    desc: "Trọn bộ 4 khóa học chuyên sâu về tài chính, nghiệp vụ nguồn vốn ngân hàng, kinh tế vĩ mô và luyện thi CFA Level 1 & 2 từ Hedge Academy.",
    sections: [
      {
        title: "1. Treasury Analyst – Hedge Academy 2022",
        items: [
          "Giúp học viên liên kết các vấn đề rời rạc về nghiệp vụ nguồn của ngân hàng.",
          "Khai thác các vấn đề thực tiễn để phân tích hiệu quả hoạt động của ngân hàng.",
          "Hiểu về các risk factors trong phân tích hoạt động nguồn vốn.",
          "Tìm hiểu các thị trường trái phiếu, phái sinh của các tổ chức tài chính.",
          "Độc lập phân tích, trình bày báo cáo phân tích vĩ mô, hiểu đúng khái niệm về các yếu tố liên quan."
        ]
      },
      {
        title: "2. Macro Economics 2023 – Hedge Academy",
        items: [
          "Nắm vững các nội dung của kinh tế vĩ mô như: Lạm phát, Tỷ giá, Chính sách tiền tệ, Hệ thống ngân hàng thương mại để dự đoán xu hướng trong tương lai và đầu tư tài chính hiệu quả hơn.",
          "Bao gồm video bài giảng và tài liệu kèm theo, rất dễ học."
        ]
      },
      {
        title: "3. CFA Level 1 Online – Hedge 2021",
        items: [
          "Thiết kế với nội dung bài học bài bản và dễ hiểu bao gồm video bài giảng, slide và tài liệu kèm theo.",
          "Các buổi mock test giúp học viên làm quen với đề thi và chuẩn bị cho kỳ thi tốt hơn."
        ]
      },
      {
        title: "4. CFA Level 2 Online – Hedge Academy 2023",
        items: [
          "Kiến thức chi tiết toàn bộ 10 môn được khắc sâu với các vấn đề thực tế.",
          "Các buổi mock test giúp học viên làm quen với đề thi và thi tốt hơn."
        ]
      }
    ]
  },
  {
    slug: "combo-3-khoa-kolia-phan",
    name: "Combo 3 khóa học đầu tư Kolia Phan",
    cat: "Combo",
    price: 199000,
    meta: "3 khóa học",
    img: "img/Combo-3-khoa-hoc-Kolia-Phan-fhd.webp",
    desc: "Trọn bộ 3 khóa học đầu tư của Kolia Phan từ phân tích vĩ mô, phân tích kỹ thuật đến đầu tư vàng thực chiến.",
    sections: [
      {
        title: "1. Khóa Học Kolia Phan – PHÂN TÍCH VĨ MÔ",
        text: "Giúp bạn có cái nhìn tổng quát về nền kinh tế toàn cầu cũng như ảnh hưởng đến nền kinh tế nước nhà, từ đó áp dụng vào thị trường chứng khoán để đầu tư một cách an toàn và hiệu quả.",
        items: [
          "Chương 1. Tiền mất giá",
          "Chương 2. Vì sao 10 năm có 1 chu kỳ khủng hoảng",
          "Chương 3. Thị trường chứng khoán",
          "Chương 4. PNJ phân tích vĩ mô",
          "Chương 5. Bất động sản",
          "Chương 6. Vàng",
          "Chương 7. Phân tích kỹ thuật"
        ]
      },
      {
        title: "2. Khóa Học Kolia Phan – Phân Tích Kỹ Thuật",
        text: "Hướng dẫn sử dụng phân tích kỹ thuật để luận đỉnh và đáy, cho phép nhà đầu tư bắt đáy và bán trên đỉnh một cách an toàn và dễ dàng.",
        items: [
          "Bài 1: Phân tích chu kỳ",
          "Bài 2: Đồ thị nến nhật",
          "Bài 3: Phân tích xu thế",
          "Bài 4: Vùng kháng cự",
          "Bài 5: Đường trung bình",
          "Bài 6: MACD",
          "Bài 7: RSI",
          "Bài 8: Bollinger Bands",
          "Bài 9: Stochastic",
          "Bài 10: Parabolic Sars",
          "Bài 11: Mô hình nến",
          "Bài 12: Phân tích VNINDEX",
          "Bài 13: PTKT Kinh nghiệm đầu tư"
        ]
      },
      {
        title: "3. Khóa Học Kolia Phan – ĐẦU TƯ VÀNG THỰC CHIẾN",
        text: "Hướng dẫn NĐT lĩnh hội các kỹ thuật giao dịch kiếm lợi nhuận tốt trên thị trường Vàng, chọn điểm mua bán hợp lý với 20 năm kinh nghiệm làm việc và đầu tư trên thị trường Vàng.",
        items: [
          "Bài 1. Báo cáo Vàng từ giới tinh anh học thuật Mỹ",
          "Bài 2. Kiến thức để giao dịch Vàng thành công",
          "Bài 3. Các phương pháp giao dịch Vàng thực chiến",
          "Bài 4. Quản trị rủi ro giao dịch Vàng",
          "Bài 5. Giải đáp thắc mắc và trả lời câu hỏi",
          "Bài 6. Tâm lý giao dịch vàng Phần 1",
          "Bài 7. Tâm lý giao dịch vàng Phần 2",
          "Bài 8. Tâm lý giao dịch vàng Phần 3"
        ]
      }
    ]
  },
  {
    slug: "forex-fundamentals",
    name: "Trade Forex using Fundamentals: A practical guide on charts",
    cat: "Forex Quốc Tế",
    price: 299000,
    meta: "Khóa học quốc tế",
    img: "img/forex-fundamentals-fhd.webp",
    desc: "Khóa học quốc tế (nội dung tiếng Anh) hướng dẫn thực hành dùng phân tích cơ bản và phân tích liên thị trường ngay trên biểu đồ TradingView để xây dựng lợi thế giao dịch Forex.",
    mods: [
      "Các yếu tố kinh tế vi mô chi phối thị trường Forex như thế nào",
      "Phân tích liên thị trường: dùng cổ phiếu, hợp đồng tương lai và hàng hóa để giao dịch Forex",
      "Xây dựng lợi thế giao dịch từ dữ liệu kinh tế và chu kỳ thị trường",
      "Chiến lược giao dịch cấp tổ chức dành cho nhà giao dịch cá nhân"
    ],
    sections: [
      { title: "Bạn sẽ học được", items: [
        "Dữ liệu kinh tế, lãi suất và chính sách của ngân hàng trung ương tác động đến thị trường Forex như thế nào",
        "Thiết lập biểu đồ TradingView thực hành để nhìn thấy các yếu tố cơ bản ngay khi giao dịch",
        "Dùng mối quan hệ liên thị trường (hợp đồng tương lai, chỉ số, hàng hóa, trái phiếu) để dự đoán diễn biến giá",
        "Quy trình từng bước kết hợp phân tích cơ bản vào chiến lược giao dịch của bạn",
        "Nhận diện các thiết lập giao dịch tiềm năng qua ví dụ thực tế"
      ] },
      { title: "Yêu cầu", items: [
        "Không cần kinh nghiệm: khóa học phù hợp cả người mới lẫn người đã giao dịch, bổ sung những khoảng trống kiến thức để giao dịch ổn định và hiểu thị trường tốt hơn"
      ] },
      { title: "Vì sao nên học khóa này", text: "Giao dịch dài hạn cần nền tảng hiểu biết về kinh tế vi mô. Khác với các khóa Forex chỉ tập trung vào chỉ báo kỹ thuật, khóa này đi sâu vào các lực cơ bản đằng sau biến động tỷ giá, kèm những chiến lược thực hành mà nhà giao dịch chuyên nghiệp sử dụng." }
    ],
    fit: [
      "Người mới bắt đầu muốn có điểm xuất phát vững chắc",
      "Nhà giao dịch chưa có lợi nhuận muốn hiểu thị trường tốt hơn",
      "Nhà giao dịch chuyên nghiệp muốn mài sắc lợi thế trong thị trường luôn thay đổi",
      "Người muốn đưa phân tích cơ bản vào chiến lược giao dịch của mình"
    ]
  },
  {
    slug: "thosancophieu",
    name: "Thợ Săn Cổ Phiếu 2.0 Cùng Simplize",
    cat: "Chứng khoán",
    price: 199000,
    meta: "Khóa học · Trọn bộ",
    img: "img/thosancophieu-fhd.webp",
    desc: "Khóa học “Thợ Săn Cổ Phiếu 2.0 Cùng Simplize” được thiết kế bài bản giúp bạn chọn đúng cổ phiếu mạnh, tối ưu danh mục và quản trị rủi ro thông minh.",
    mods: [
      "Nắm trọn phương pháp đọc hiểu báo cáo tài chính",
      "Phân tích chuyên sâu các nhóm ngành trọng điểm (Thép, Ngân hàng, Chứng khoán)",
      "Định giá cổ phiếu và xác định thời điểm mua – bán theo từng chu kỳ thị trường",
      "Hạn chế rủi ro trong mọi giai đoạn Downtrend lẫn Uptrend"
    ],
    fit: [
      "Nhà đầu tư mới (F0) muốn trang bị nền tảng kiến thức bài bản, tránh tâm lý FOMO và rủi ro thua lỗ",
      "Nhà đầu tư đã tham gia thị trường nhưng chưa có phương pháp chọn lọc cổ phiếu và định giá rõ ràng",
      "Người muốn kết hợp linh hoạt giữa Phân tích cơ bản và Phân tích kỹ thuật vào thực chiến"
    ]
  }
];
