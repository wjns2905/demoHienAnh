# PLAN.md - Kế hoạch triển khai Dự án ULIS Connect

## 1. Kiến trúc hệ thống
- **Công nghệ nền tảng**: React 18, Vite, Tailwind CSS, Lucide React icons.
- **Thiết kế & Nhận diện**:
  - Bảng màu: Deep Teal `#114B67`, Teal `#1497A0`, Soft Cyan `#E6F4F6`, Deep Navy `#0B2533`.
  - Phông chữ: Be Vietnam Pro / Inter cho nội dung, Google Font Agbalumo / Outfit cho tiêu đề logo.
  - Slogan: “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
- **Các thành phần cốt lõi**:
  1. **Header / Navigation**: Logo ULIS Connect, Logo ULIS, Menu điều hướng nhanh (Phòng thu ảo, Nghe Podcast, Hòm thư chia sẻ, Đăng ký trực tiếp, Về dự án, Dự toán kinh phí), Nút hành động nhanh.
  2. **Hero Section**: Giới thiệu ấn tượng về ULIS Connect - không gian kết nối tâm lý sinh viên ULIS.
  3. **Mô phỏng phòng thu ảo (Virtual Studio Simulator)**:
     - Giao diện phòng thu tương tác: Bàn mixer, đèn On-Air sáng/tắt, micro studio xoay/chọn góc thu, màn hình hiển thị sóng âm visualizer, tai nghe kiểm âm.
     - Âm thanh phòng thu chân thực (Studio Ambient Sound / Lo-fi Calm Room) được tổng hợp bằng Web Audio API với điều khiển âm lượng.
  4. **Trung tâm phát Podcast (U-Podcast Player)**:
     - 4 tập podcast chính thức:
       - Số 1: “Tân sinh viên: Những lần đầu mới mẻ hay lạc lõng?”
       - Số 2: “Họ ổn, còn mình thì sao?”
       - Số 3: “Tuy gần mà xa…?”
       - Số 4: “Gia nhập thị trường lao động sớm có phải là điều đúng đắn?”
     - Trình phát âm thanh có waveform generator, progress bar, play/pause, time tracker, speed modifier (1x, 1.25x, 1.5x), transcript kịch bản chi tiết, ghi chú khách mời & chuyên gia tâm lý.
     - Hỗ trợ cả giọng đọc thuyết minh tiếng Việt tự động bằng Web Speech API kèm nhạc nền lo-fi thư giãn.
  5. **Hòm thư chia sẻ trực tuyến (Online Confession & Bức tường sẻ chia)**:
     - Form gửi tâm sự: Hỗ trợ ẩn danh 100%, chọn chủ đề (Học tập, Tương lai, Mối quan hệ, Áp lực cá nhân, Tài chính).
     - Lưu trữ tin nhắn cục bộ (localStorage) để trải nghiệm thực tế ngay lập tức.
     - "Bức tường sẻ chia" (Wall of Voices): Danh sách các câu chuyện thực tế của sinh viên ULIS kèm phản hồi đồng cảm từ ban tổ chức và lời khuyên tâm lý. Có bộ lọc theo chủ đề và thả tim/động viên.
  6. **Đăng ký trải nghiệm phòng thu trực tiếp**:
     - Địa điểm: Tầng 3 - Tòa A6 - ĐH Ngoại ngữ - ĐHQGHN.
     - Lựa chọn hình thức: Khách mời trò chuyện, Thu âm câu chuyện cá nhân, Tư vấn tâm lý 1-1 cùng UPC.
     - Chọn ngày giờ, gửi thông tin và nhận mã xác nhận lịch hẹn tức thì.
  7. **Khảo sát thực tế & Dữ liệu nghiên cứu**:
     - Hiển thị 4 biểu đồ khảo sát thực tế từ 140+ sinh viên ULIS.
     - Thống kê sinh động: 65.7% gặp áp lực, 91.4% áp lực học tập, 85.7% lo lắng tương lai, 67.2% cần người lắng nghe.
  8. **Đội ngũ Nhóm 14 & Đơn vị đồng hành**:
     - Thông tin chi tiết 7 thành viên lớp CNTT&TT.
     - Danh sách các đơn vị bảo trợ: Trường ĐH Ngoại ngữ, UPC, Khoa Tâm lý, Đoàn Thanh niên, ULIS TV.
  9. **Kế hoạch truyền thông & Bảng dự toán kinh phí**:
     - Chi tiết 10 hạng mục kinh phí: tổng 10.000.000đ được trình bày rõ ràng, minh bạch.
  10. **Footer**: Thông tin liên hệ, phòng thu A6, email `hienanhphungle@gmail.com`, hotline `0826464068`.

## 2. Kế hoạch di chuyển tài liệu
- Sau khi web hoàn chỉnh và kiểm thử thành công:
  - Tạo thư mục: `Tài liệu/`
  - Di chuyển:
    - `Logo và bộ nhận diện.pptx` -> `Tài liệu/Logo và bộ nhận diện.pptx`
    - `[Nhóm 14] Đề xuất Ý tưởng .pdf` -> `Tài liệu/[Nhóm 14] Đề xuất Ý tưởng .pdf`
- Khởi tạo Git repository và commit mã nguồn cùng tài liệu hoàn chỉnh.
