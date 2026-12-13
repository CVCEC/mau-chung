# Giọng đọc VieNeu – Câu dùng chung

Từ 13-12-2026 (CVCEC duyệt), 89 câu dùng chung trong `can-doc.tsv` (tệp `am-thanh/chung/*.mp3`) đọc bằng **VieNeu-TTS v3 Turbo** (gói `vieneu` 3.8.7, Apache-2.0), thay giọng AI Kore (Google Gemini) cũ. Giọng tạm, dùng tới khi có giọng người thu (kịch bản: `am-thanh/KICH-BAN-THU-AM.md`).

- **Phân giọng:** nhóm "Phản hồi" và "Lời dẫn của Trâu Con" là lời Trâu Con → giọng nam **Hải Đăng** (25 câu); chữ cái, phụ âm ghép (đọc theo âm: bờ, cờ…), thanh điệu, số đếm → giọng nữ **Ngọc Huyền** (64 câu). Bảng: `giong.tsv`, do `tools/phan_giong.py` ghi theo cột `nhom`.
- **Robot:** `.github/workflows/giong-ai.yml` → `tools/giong_vieneu.py`, chạy trên GitHub Actions (CPU, không cần khoá API). Chạy khi sửa `chay.txt`, `can-doc.tsv`, `giong.tsv` hoặc `bo.txt`, hoặc bấm tay ở Actions → "Giọng đọc VieNeu" → Run workflow.
- **Sổ tệp đã tạo:** `vieneu.tsv` (giọng, mã chữ, độ dài, độ to). Câu sửa chữ hoặc đổi giọng thì robot tạo lại. Tệp có sẵn mà sổ chưa ghi (ví dụ bản thu người thật đặt vào sau) thì giữ nguyên.
- **Nghe kỹ:** `vieneu-kiem-tra.tsv` liệt kê tệp quá ngắn/dài so với số tiếng hoặc nhỏ tiếng. Chữ cái, vần đứng riêng luôn nên có người nghe.
- **Đọc lại một câu:** xoá dòng của tệp đó trong `vieneu.tsv` (hoặc xoá tệp), rồi chạy robot.
- **Không tạo một câu (để người thu tay):** ghi đường dẫn tệp vào `bo.txt`, mỗi dòng một tệp.
- **Tiến độ:** `trang-thai.md`; nhật ký: `nhat-ky.txt`.
