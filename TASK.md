# TASK.md - Triển khai dự án ULIS Connect theo tài liệu yêu cầu

## Mục tiêu
Triển khai toàn bộ sản phẩm thực tế theo đúng đề xuất ý tưởng của Nhóm 14 - U-Podcast (Trường Đại học Ngoại ngữ - ĐHQGHN) và Bộ nhận diện thương hiệu:
1. Xây dựng Website / Landing Page trực tuyến chính thức của dự án ULIS Connect.
2. Mô phỏng phòng thu Podcast tương tác (Studio Simulator): điều khiển bàn thu, micro, tai nghe, đèn On-Air, âm thanh phòng thu, hiệu ứng sóng âm/equalizer.
3. Trình phát Podcast đa chức năng với đầy đủ 4 số phát sóng theo kế hoạch đề xuất (nghe audio, xem kịch bản/transcript chi tiết, điều chỉnh tốc độ, danh sách tập).
4. Hòm thư chia sẻ trực tuyến (Confession Box): cho phép sinh viên ULIS gửi tâm sự, bộc bạch áp lực ẩn danh, chọn chủ đề, lưu trữ và tương tác; hiển thị "Bức tường sẻ chia" (Wall of Voices).
5. Đăng ký trải nghiệm phòng thu trực tiếp tại Tầng 3 - Tòa A6 - ĐH Ngoại ngữ - ĐHQGHN.
6. Khu vực Giới thiệu dự án, Đơn vị thực hiện (Nhóm 14 - Phùng Lê Hiền Anh trưởng nhóm cùng 6 thành viên), Đơn vị chủ quản & phối hợp (UPC, Khoa Tâm lý, BGH...), Kết quả khảo sát thực tế (với các biểu đồ trích xuất từ đề án), Lịch trình truyền thông và Dự toán kinh phí 10.000.000đ chi tiết.
7. Áp dụng chuẩn nhận diện: Logo gốc SVG/PNG, màu chủ đạo Teal `#114B67` & `#1497A0`, slogan "Lắng nghe để thấu hiểu, kết nối để sẻ chia.", phông chữ hiện đại.
8. Sau khi hoàn thành, tạo thư mục riêng `Tài liệu` và di chuyển 2 file tài liệu gốc vào thư mục đó.
9. Thực hiện Git commit theo đúng quy định.

## Trạng thái các mục công việc
- [x] Phân tích yêu cầu từ 2 file: `[Nhóm 14] Đề xuất Ý tưởng .pdf` và `Logo và bộ nhận diện.pptx`
- [x] Khởi tạo dự án Web (Vite + React + Tailwind CSS + Lucide Icons)
- [x] Chuyển các assets (Logo SVG/PNG, biểu đồ khảo sát thực nghiệm, logo ULIS, chữ ký người lập) vào dự án
- [x] Xây dựng mô phỏng phòng thu Studio Simulator tương tác & Audio Player 4 tập podcast chính thức
- [x] Xây dựng Hòm thư chia sẻ tâm sự ẩn danh (Confession Box) & Bức tường sẻ chia (Wall of Voices)
- [x] Xây dựng Đăng ký trải nghiệm phòng thu trực tiếp (Tòa A6) kèm xuất vé điện tử
- [x] Xây dựng Khảo sát thực tế, Giới thiệu đội ngũ Nhóm 14, Timeline 16 bước & Bảng dự toán kinh phí 10.000.000đ
- [x] Kiểm thử tự động với Playwright & xác minh 100% tài nguyên tải thành công
- [x] Tạo thư mục riêng `Tài liệu` và di chuyển 2 file tài liệu gốc vào đó
- [x] Auto-commit Git với tóm tắt chi tiết theo quy chuẩn
