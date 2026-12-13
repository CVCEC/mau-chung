# Lộ trình "Đường làng của Trâu Con"

> **Cập nhật 13-12-2026 (CVCEC):** gỡ hẳn hai sách "Vui học tiếng Việt" Quyển 1–2 (tác giả chỉ đồng ý miệng). Góc `vuihoc` đổi tên thành **Tiếng Việt theo bậc – Chương trình CVCEC**; Lộ trình 15+ = Chương trình CVCEC Bậc 0–5 do trường tự soạn (`cv-b0-NN`, `cv-b1-NN`, `cv-b2-NN`, `tc-b01`, `cv-b3`…`cv-b5`, tuyến Đọc – viết `dv-NN`, bài xếp bậc) + Ngữ pháp tiếng Việt (tham khảo). Luật mã `q1-…`/`q2-…` đã bỏ khỏi `ttv-lo-trinh.js`; khoá sao cũ trên máy giữ nguyên nhưng không còn hiện. Các ghi chú cũ bên dưới nhắc tới Quyển 1–2 chỉ là lịch sử.
>
> **Cập nhật 29-11-2026:** Về Nhà Em đổi thành góc **Ẩm thực Việt** của Làng học tập Trâu Con (học tiếng Việt qua món ăn), không còn trong Lộ trình 15+.
>
> **Cập nhật 17-11-2026 (chị Trang):** lộ trình theo bậc chỉ dành cho tab **"Lộ trình theo khung năng lực"** (15+) của cổng, xương sống là Vui học tiếng Việt Quyển 1–2, cùng Về Nhà Em. Làng học tập Trâu Con (trẻ dưới 15 tuổi) giữ nguyên, không hiện bậc. Nhãn bậc của các góc khác dưới đây vẫn giữ trong `ttv-lo-trinh.js` để tham khảo, không hiện cho trẻ. Xem mục "Lộ trình học" trong CLAUDE.md.

Nguồn dữ liệu duy nhất: [`v1/ttv-lo-trinh.js`](v1/ttv-lo-trinh.js) (`window.TTV_LO_TRINH`). Tài liệu này chỉ tóm tắt cho người đọc. Muốn sửa thì sửa trong tệp đó.

Lộ trình đối chiếu với Khung năng lực tiếng Việt dùng cho người nước ngoài 6 bậc (Thông tư 17/2015/TT-BGDĐT). Nền tảng dạy Sơ cấp, Trung cấp và (từ 26-11-2026) Cao cấp Bậc 5. Đây là lộ trình học, **không phải chứng chỉ**.

| Chặng | Bậc | Cấp | Bé / người học làm được |
|---|---|---|---|
| Sân nhà | 0 | Làm quen (riêng của trường) | Nhận ra âm, chữ cái, 6 thanh; chào hỏi rất ngắn |
| Đường làng | 1 | Sơ cấp | Giới thiệu bản thân, gia đình; hỏi đáp câu đơn giản |
| Chợ quê | 2 | Sơ cấp | Mua bán, hỏi đường, thời gian, thời tiết, món ăn, sở thích |
| Trường làng | 3 | Trung cấp | Kể chuyện, nêu ý kiến và lý do; đọc truyện, văn hoá; viết đoạn văn |
| Lên phố | 4 | Trung cấp | Văn bản phức tạp, trừu tượng; so sánh, lập luận |
| Văn Miếu | 5 | Cao cấp (thêm 26-11-2026) | Văn bản dài, khó, hàm ý; nói trôi chảy trong học tập, công việc; viết chặt chẽ, đúng văn phong |

> **Cập nhật 30-11-2026 (CVCEC – chị Trang duyệt "ba con đường"):** Chơi và học (Làng, dưới 15 tuổi: Luyện nói, Tiếng Việt cơ bản) · Học theo bậc (Lộ trình, từ 15 tuổi: Luyện nói, Vui học tiếng Việt, Ngữ pháp – tham khảo Bậc 2–4) · Văn hoá Việt (mọi người: Văn hoá truyền thống, Kho báu, Hát ca, Bài học cuộc sống, Cổ tích, Khám phá Việt Nam, Ẩm thực Việt). Vui học: Quyển 1 là Bậc 0, Quyển 2 là Bậc 1; Bậc 2–5 là "Chương trình CVCEC" (mã bài `cv-b<bậc>-<NN>`, ví dụ `cv-b2-01`). `nhom` của từng góc trong `TTV_DANH_SACH`: `chung`, `lang`, `lo-trinh`, `van-hoa`.

Lộ trình 15+ chỉ gồm Vui học tiếng Việt và các bài CVCEC phát triển mới (ngữ pháp, viết văn, viết thơ vè, luyện nghe) đến Bậc 5; không trộn bài của các góc Làng học tập (CVCEC nhắc 26-11-2026). Bài mới: soạn mẫu, duyệt rồi mới làm tiếp. Nhãn bậc của các góc Làng bên dưới chỉ để tham khảo nội bộ, không hiện ở tab Lộ trình.

Mỗi bậc có câu "Tôi làm được…" (`lam_duoc`) cho 4 kỹ năng Nghe, Nói, Đọc, Viết (VI/EN); từ 01-12-2026 xưng "Tôi" vì chỉ người học từ 15 tuổi thấy (Làng không hiện bậc). Nhóm người học dùng chung mã với tab Hoạt động của cổng: `5-8`, `9-14`, `nguoi-lon`.

## Bài của các góc học theo bậc (gắn nhãn 17-11-2026)

Bài được gắn nhãn theo **độ khó ngôn ngữ** (độ dài văn bản, cấu trúc câu, từ vựng), không theo chủ đề.

| Góc học | Bậc 0 | Bậc 1 | Bậc 2 | Bậc 3 | Bậc 4 |
|---|---|---|---|---|---|
| Tiếng Việt cơ bản | Bài 1–70, Ôn tập 1–2 | Ôn tập 3–12 | Bài 71–80 | | |
| Văn hoá truyền thống | | Bài 142–143 (ôn phát âm) | Bài 81–141, 144 | Bài 138, 145 | |
| Tiếng Việt theo bậc – Chương trình CVCEC (13-12-2026) | `cv-b0-NN` (10 bài) | `cv-b1-NN` (12 bài) | `cv-b2-NN` (10 bài) | `tc-b01`, `cv-b3-NN` (10 bài) | `cv-b4-NN` (10 bài; Bậc 5: `cv-b5-NN`, 10 bài) |
| Ngữ pháp | | | 7 bài | 17 bài | 13 bài |
| Kho báu ca dao | | | 5 thành ngữ so sánh | 42 câu | 13 câu ca dao |
| Truyện cổ tích | | | | 25 truyện | 5 truyền thuyết |
| Hát cùng Trâu Con | | 12 đồng dao | 4 bài vè | 8 dân ca, hát ru | |
| Bài học cuộc sống | | | | Lên Sáu (18) | Lên Tám (32) |
| Khám phá Việt Nam | | 3 trạm | 22 trạm | 6 trạm lịch sử | |
| Ẩm thực Việt (venhaem, thuộc Làng từ 29-11-2026) | | | 8 món | | |
| Luyện nói | Luyện thanh, Bảng âm | 10 chủ đề | 6 chủ đề | 8 chủ đề | |

Tổng số bài có ghi kết quả (theo `TTV_LO_TRINH.soBaiTheoBac()`, 13-12-2026): Bậc 0: 87 · Bậc 1: 41 · Bậc 2: 128 · Bậc 3: 128 · Bậc 4: 73 · Bậc 5: 10 (không tính Luyện nói, vì góc này chạy trên máy, không gửi kết quả).

**Chỗ còn mỏng:**
- Bậc 0–1 của Lộ trình 15+ là bài CVCEC `cv-b0`/`cv-b1` (`doi_tuong: ["nguoi-lon"]`; trước 13-12-2026 là sách Vui học Quyển 1–2, đã gỡ).
- Bậc 4 chủ yếu là văn học và ngữ pháp lý thuyết, chưa có bài đời sống, xã hội.

## Mã bài khi ghi kết quả (`TTV.ghiKetQua`)

Chữ thường, không dấu, nối bằng gạch: `bai-12`, `on-tap-3` (baihoc, vanhoa) · `cv-b0-01`, `cv-b2-01`, `tc-b01` (vuihoc) · `bai-12` (nguphap) · `tn08`, `tg03`, `cd10` (khobau) · `t05` (cotich) · mã bài (hatca) · `lensau-3`, `lentam-12` (cuocsong) · mã trạm (vietnam) · mã món (venhaem).

Từ 17-11-2026, 10 góc đã gọi `TTV.ghiKetQua`: baihoc, vanhoa, vuihoc, nguphap, khobau, cotich, hatca, cuocsong, vietnam, venhaem. Luyện nói chạy trên máy nên không gửi. Mã `hoatDong` của từng góc ghi trong CLAUDE.md / README của kho đó.

## Điều phát hiện khi rà các góc học

- Đã sửa (17-11-2026): mọi góc đọc giọng máy qua bộ mẫu (`TTV.phat`); Về Nhà Em bỏ phiên âm kiểu tiếng Anh (quy tắc 5); Hát ca soạn đủ 24 bài (5 bài vè, dân ca được thay bằng bài dân gian khác cùng mã – xem README kho hatca; lời cần CVCEC soát trước khi thu âm).
- truong-tieng-viet: không có Bài 122 (README của kho đã ghi).
