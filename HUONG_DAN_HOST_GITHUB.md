# Hướng Dẫn Host Miễn Phí Trên GitHub Pages (100% Free)

Dự án **ULIS Connect** đã được cấu hình tối ưu toàn diện để lưu trữ (host) hoàn toàn miễn phí trên **GitHub Pages** với chứng chỉ bảo mật HTTPS (SSL) và CDN toàn cầu.

---

## 🚀 3 Bước Đơn Giản Để Đưa Web Lên GitHub Pages

### Bước 1: Đẩy mã nguồn lên GitHub Repository của bạn

Nếu bạn đã có GitHub Repository:
```bash
git push -u origin master
```
*(Hoặc `git push -u origin main` tùy theo tên nhánh chính của bạn)*.

> Nếu chưa tạo repository trên GitHub:
> 1. Truy cập [github.com/new](https://github.com/new) và tạo một repo mới (ví dụ: `demoHienAnh` hoặc `ulis-connect`, chọn **Public**).
> 2. Chạy lệnh liên kết và đẩy code lên:
> ```bash
> git remote add origin https://github.com/<tai-khoan-cua-ban>/<ten-repo>.git
> git branch -M main
> git push -u origin main
> ```

---

### Bước 2: Kích hoạt GitHub Pages bằng GitHub Actions

1. Vào trang Repository của bạn trên GitHub (ví dụ: `https://github.com/<username>/<repo>`).
2. Nhấp vào tab **Settings** (Cài đặt) ở thanh menu trên cùng.
3. Ở menu bên trái, chọn mục **Pages**.
4. Tại phần **Build and deployment** -> **Source**:
   - Chuyển từ `Deploy from a branch` sang 👉 **`GitHub Actions`**.
5. Nhấp **Save** (nếu có).

---

### Bước 3: Xem website trực tiếp

- Ngay khi bạn chọn **GitHub Actions**, quy trình tự động (`.github/workflows/deploy.yml`) đã được chuẩn bị sẵn sẽ kích hoạt và tự động biên dịch, xuất bản website trong vòng ~1 phút.
- Bạn có thể vào tab **Actions** trên GitHub để theo dõi tiến trình chạy (dấu tích xanh ✅ là thành công).
- Địa chỉ website trực tiếp của bạn sẽ là:
  $$\text{https://<tên-tài-khoản-github>.github.io/<tên-repo>/}$$

---

## 🛠️ Các Tối Ưu Đã Được Cấu Hình Sẵn Trong Dự Án

1. **Đường dẫn tương đối (`base: './'`)**:
   - Đảm bảo toàn bộ hình ảnh, biểu tượng SVG, file JS, CSS và tài liệu PDF/PPTX tải chính xác dù repo nằm ở thư mục con `/<repo-name>/`.
2. **Hỗ trợ SPA & Fallback (`404.html`)**:
   - Tự động sinh `404.html` tương đồng `index.html` trong lệnh `npm run build` để tránh lỗi khi người dùng tải lại trang.
3. **Bỏ qua xử lý Jekyll (`.nojekyll`)**:
   - Đảm bảo GitHub Pages phân phối trực tiếp các tệp tin mà không bị bộ lọc mặc định của Jekyll can thiệp.
4. **Quy trình CI/CD GitHub Actions chuẩn (`deploy.yml`)**:
   - Sử dụng các action chính thức: `actions/deploy-pages@v4`, `actions/upload-pages-artifact@v3`, node 20 tối ưu tốc độ build.
