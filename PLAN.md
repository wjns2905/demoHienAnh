# Kế Hoạch Triển Khai: Redesign Minimalism Gradient Hồng Trắng Hiện Đại (UI/UX Web Suite)

## 1. Mục Tiêu & Triết Lý Thiết Kế
Chuyển đổi toàn diện giao diện web ULIS Connect từ tông Teal/Navy sang phong cách **Minimalism & Modern Pink-White Gradient**:
- **Phong cách chủ đạo**: Tối giản hiện đại (Clean Minimalist), thanh thoát, ấm áp và gần gũi với tâm lý sinh viên.
- **Bảng màu (3-Layer Tokens)**:
  - Nền & Bề mặt: Trắng ngọc trai (`#FFFFFF`), Hồng phấn êm dịu (`#FFF5F8`, `#FFF0F5`), Viền mờ (`#FCE7F3`).
  - Điểm nhấn Gradient: Gradient Hồng - Trắng - San hô (`#FF6584` -> `#F43F5E` -> `#E11D48`), Gradient Chữ Berry Rose sang trọng.
  - Tương phản & Dark Elements: Màu đen mận / Velvet Berry (`#14090F`, `#1E0E18`) cho các thiết bị phòng thu âm chuyên nghiệp, tạo độ tương phản cực kỳ đắt giá (High-end Contrast).
  - Độ tương phản Accessibility: Đạt chuẩn WCAG AA/AAA (chữ chính đậm `#1E0E18`, chữ phụ `#4A3E46` trên nền trắng hồng đạt tỷ lệ tương phản > 7:1).
- **Cấu trúc & Tài liệu**:
  - Đảm bảo 2 file tài liệu gốc (`Logo và bộ nhận diện.pptx` và `[Nhóm 14] Đề xuất Ý tưởng .pdf`) nằm trong thư mục `Tài liệu`, có phần hiển thị tải về và duyệt trực quan trên web.

## 2. Các Bước Thực Hiện Chi Tiết
1. **Design Tokens & CSS**:
   - Viết lại `tailwind.config.js` với các token màu brand: `rose`, `blush`, `berry`, `velvet`, `surface`, và các utility gradient hồng trắng.
   - Cập nhật `src/index.css` với các lớp `.glass-pink`, `.gradient-text-pink`, `.gradient-border-pink`, `.scrollbar-pink`.
2. **Cập nhật Component UI**:
   - `Navbar.jsx`: Header kính mờ trắng hồng 1 dòng (single-line flex-nowrap), logo badge hồng ngọc, nút CTA gradient hồng rực rỡ.
   - `Hero.jsx`: Nền gradient hồng phấn mềm mại, ambient mesh glow, nút bấm pill tối giản, metrics chỉ số chính.
   - `PodcastPlayer.jsx`: Thẻ nghe podcast hiện đại, seekbar hồng tươi, transcript rõ ràng, phân loại chủ đề thời thượng.
   - `ConfessionBox.jsx`: Thiết kế hòm thư ấm áp, nút thả tim tương tác hồng phấn, tag chủ đề phân cấp sắc sảo.
   - `BookingStudio.jsx`: Thẻ Boarding Pass điện tử mã QR, ngày giờ, phòng A6 Tầng 3 thiết kế hồng trắng hiện đại.
   - `SurveySection.jsx`, `ProjectAbout.jsx`, `BudgetTable.jsx`, `Footer.jsx`: Đồng bộ toàn diện font chữ, viền, icon màu rose-coral.
   - *Ghi chú*: Đã lược bỏ toàn bộ thành phần `StudioSimulator.jsx` (mô phỏng phòng thu) theo yêu cầu người dùng để cấu trúc website thanh thoát, tập trung vào nội dung podcast & đăng ký thực tế.
3. **Thư mục Tài Liệu**:
   - Xác nhận thư mục `Tài liệu` chứa đầy đủ `Logo và bộ nhận diện.pptx` và `[Nhóm 14] Đề xuất Ý tưởng .pdf`.
   - Bổ sung Card tra cứu / tải tài liệu trực quan trong phần "Về dự án & Tài liệu".
4. **Kiểm thử & Bàn giao**:
   - Kiểm tra `npm run build` không có lỗi.
   - Chạy test kiểm thử trực quan trên các viewport.
   - Thực hiện `git commit` tự động.
