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
