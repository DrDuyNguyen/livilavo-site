# livilavo.click: ghi chú bàn giao

Web tĩnh, GitHub Pages phục vụ thẳng nhánh `main` (tên miền trong `CNAME`). Gộp vào `main` là lên web sau vài phút. Không có bước build.

| Tệp | Việc |
|---|---|
| `index.html` | toàn bộ nội dung, mỗi tab một `<div class="trang" id="...">`: `trang-chu`, `cartoons`, `kid-songs`, `games`, `softwares`, `mobile-apps`, `ai-products` |
| `css/site.css` | giao diện; màu từng mảng ở đầu tệp |
| `js/site.js` | mở tab theo địa chỉ (`#games`...), đổi Việt/Anh, phát video tại chỗ |
| `img/yt/<mã video>.jpg` | ảnh bìa video YouTube |

- Chữ hai thứ tiếng: cặp `<span class="vi">` và `<span class="en">`. Tên tab giữ tiếng Anh ở cả hai.
- Kid Songs chỉ để bài hát tiếng Anh. Thêm video: chép một khối `class="the"`, đổi mã YouTube ở 3 chỗ, thêm ảnh bìa .jpg vào `img/yt/`.
- `softwares`, `mobile-apps`, `ai-products` đang trống. Có sản phẩm thì thay khối `<div class="trong">` bằng nội dung, theo mẫu tab `games`.
- Địa chỉ cũ (`#videos`, `#how`...) mở trang chủ.
- Thiết Xa: nút `Chơi ngay` mở `thietxa.livilavo.click` (web riêng, không nằm trong kho này).
- Khôi phục trang cũ: hoàn tác lần gộp, hoặc lấy lại từ commit `cf209e5`.
