/*
 * DANH SÁCH KHÓA HỌC THÊM MỚI – Học Liệu Số
 * Mỗi khóa học là một khối { ... }. Khóa mới nhất đặt TRÊN CÙNG (sẽ hiện đầu danh sách của mục đó).
 * File này do Claude cập nhật mỗi lần bạn thêm khóa học; bạn chỉ cần tải lên GitHub cùng thư mục với index.html.
 *
 * cat (mục) là một trong: "Combo", "Chứng khoán", "Tài chính cá nhân", "Forex", "Forex Quốc Tế", "Khác"
 * meta: dòng phụ trên thẻ khóa học (ví dụ "Khóa học · Trọn bộ" hoặc "3 khóa học" với Combo)
 * img: đường dẫn ảnh bìa trong thư mục img (nên dùng ảnh 16:9, tên có đuôi -fhd.webp để hiện đúng khung ngang)
 * desc / mods / fit: giới thiệu, nội dung chính, "phù hợp với" (không bắt buộc)
 */
window.NEWCOURSES = [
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
