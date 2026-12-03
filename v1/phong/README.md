# Phông chữ tự lưu của bộ mẫu

Từ 03-12-2026, `v1/cvcec-chung.css` khai báo phông bằng `@font-face` trỏ tới thư mục này, thay cho `@import` Google Fonts. Trình duyệt tải phông từ mau.cvcec.org (GitHub Pages), không kết nối tới Google (Chính sách bảo mật 2026-12-03, mục 6).

| Tệp | Phông | Độ đậm | Bộ chữ |
|---|---|---|---|
| `andika-400-latin.woff2`, `andika-400-vietnamese.woff2` | Andika | 400 | latin, vietnamese |
| `andika-700-latin.woff2`, `andika-700-vietnamese.woff2` | Andika | 700 | latin, vietnamese |
| `baloo2-latin.woff2`, `baloo2-vietnamese.woff2` | Baloo 2 (phông biến thiên) | 500–800 | latin, vietnamese |
| `nunito-latin.woff2`, `nunito-vietnamese.woff2` | Nunito (phông biến thiên) | 400–1000 (khai báo; tệp có trục 200–1000) | latin, vietnamese |

- Nguồn: nguyên tệp woff2 do Google Fonts phát hành (bản tải ngày 03-12-2026), không sửa. Mỗi bộ chữ có `unicode-range` như Google Fonts, nên trang chỉ tải phần cần.
- Giấy phép: SIL Open Font License 1.1, toàn văn và bản quyền của từng phông ở `OFL.txt`. Được dùng, nhúng và phân phối lại miễn phí, kể cả cho dự án phi lợi nhuận; không bán riêng tệp phông.
- Andika có "Tên phông dành riêng" (Reserved Font Names) "Andika" và "SIL". Ở đây dùng nguyên tệp do Google Fonts phân phối, giữ tên gốc. Nếu sau này tự cắt gọn (subset) hay sửa tệp Andika thì phải đổi tên phông theo OFL.
- Thêm độ đậm hoặc phông mới: tải woff2 (latin + vietnamese) vào đây, thêm khối `@font-face` trong `v1/cvcec-chung.css`, ghi bản quyền vào `OFL.txt`.
- Các góc học còn tự gọi Google Fonts trong trang của mình (không qua bộ mẫu) nên bỏ dòng đó và dựa vào bộ mẫu.
