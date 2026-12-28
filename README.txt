HƯỚNG DẪN TÙY CHỈNH WEB GIÁNG SINH
================================

1. Đổi mật khẩu mở khóa:
   - Mở file app.js, tìm dòng:
     SECRET_PASSCODE: "0202",
   - Sửa "0202" thành mật khẩu bạn muốn (và sửa hoặc xóa dòng PASSCODE_HINT nếu không muốn lộ gợi ý).

2. Ghép nhạc & Lyric (5IN1 - Chờ Chút × Nơi Này Có Anh × In Love):
   - File nhạc mới đã được để sẵn cạnh index.html là: music.mp3 (cùng file lời music.lrc).
   - Bấm nút 📝 bên cạnh nút "Play Music" để chỉnh câu chữ/mốc giờ hoặc nạp file .lrc khác.
   - Bấm nút thư mục (📂) bên cạnh nút "Play Music" để chọn file nhạc khác từ máy.

3. Cây thông Noel (kết hợp cây ban đầu & cây sau):
   - Tán lá xanh thông & trắng tinh kết hợp hào quang hồng/tím/vàng/xanh ngọc neon.
   - Thân cây + vòng gợn sóng xanh ngọc-vàng-hồng + 3 vòng tròn nét đứt xoay dưới gốc + 5 chú bướm phát sáng + sao băng & pháo hoa.
   - Kéo/vuốt để xoay, cuộn chuột để zoom, chạm nền cây để rung cây.
   - Chạm quả cầu trên cây để đọc lời chúc, chạm hộp quà để nhận lời chúc bất ngờ.
   - Ấn ngôi sao trên đỉnh cây để lặp lại hiệu ứng xuất hiện / bung ra.

4. Phần Hồi Niệm (thêm nhiều ảnh + tự chạy vô hình trái tim):
   - Bấm "➕ Thêm ảnh" (có thể chọn nhiều ảnh cùng lúc và thêm nhiều đợt khác nhau) hoặc KÉO & THẢ trực tiếp ảnh vào màn hình Hồi Niệm.
   - Ảnh bạn thêm sẽ được tự động lưu trên trình duyệt (IndexedDB) để không bị mất khi tải lại trang (F5).
   - Bấm "🖼️ Quản lý" để xem toàn bộ ảnh, sửa chú thích từng ảnh, xóa từng ảnh, xóa nhanh ảnh mẫu ("🧹 Xóa ảnh mẫu") hoặc chỉnh thanh trượt số ảnh rơi trước khi ghép tim (từ 10 đến 15 tấm, mặc định 12 tấm).
   - Khi đủ số ảnh rơi (10–15 tấm), các tấm ảnh đang rơi sẽ bay mượt trực tiếp vào hình trái tim (hỗ trợ cả trái tim 2 vòng nếu bạn thêm hơn 18 tấm ảnh khác nhau!).
   - Bấm vào bất kỳ tấm ảnh nào để phóng to.

5. Thêm lời chúc riêng của bạn:
   - Mở file index.html, tìm phần:
     <!-- PHẦN LỜI CHÚC: BẠN CHỈNH SỬA ĐOẠN NỘI DUNG BÊN DƯỚI NHÉ -->
   - Sửa các thẻ <p> bên trong <div class="letter-body" id="letter-body">.
