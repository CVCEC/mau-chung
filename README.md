# Bộ mẫu chung "Làng Trâu Con" – Trường Tiếng Việt Của Em

Bộ mẫu dùng chung cho mọi trang *.cvcec.org của Trường Tiếng Việt Của Em (CVCEC).
Xem thử: https://mau.cvcec.org

## Gắn vào một trang (2 dòng, đặt trong `<head>`)

```html
<link rel="stylesheet" href="https://mau.cvcec.org/v1/cvcec-chung.css">
<script src="https://mau.cvcec.org/v1/cvcec-chung.js" defer></script>
```

Bộ mẫu tự làm:
- Chèn **thanh tab** đầu `<body>`: logo (về https://vietclass.cvcec.org), các góc học trong `TTV_DANH_SACH`, nút VI/EN. Tab của trang hiện tại được tô màu theo `location.hostname` (xem mục "Hai góc học chung một tên miền").
- Chèn **chân trang** có dòng "Copyrighted by CVCEC Trường Tiếng Việt Của Em 2026".
- Gán màu của góc học hiện tại vào `--ttv-goc`, `--ttv-goc-dam`, `--ttv-goc-nhat` trên `<html>`.
- Vẽ trời – mây – mặt trời – ruộng bậc thang vào mọi phần tử `.ttv-canh`.
- Khi trang nằm trong khung iframe của cổng: **không** chèn thanh tab (vẫn có dòng bản quyền) và gửi `postMessage({loai:"ttv-trang", id, tieuDe})` lên cổng khi tải xong.

## Tuỳ chọn trên trang

| Viết trong trang | Tác dụng |
|---|---|
| `<body data-ttv-nen="don-gian">` | Màn đọc, màn chơi: nền kem trơn, không mây/ruộng. Dùng được cho một khối riêng. |
| Phần tử bất kỳ có `data-ttv-khong-thanh` | Không chèn thanh tab. |
| Phần tử có `data-ttv-chan` | Đặt chân trang vào đúng chỗ đó thay vì cuối `<body>`. |
| `<body class="ttv-trang">` | Nền trời, phông và màu chữ chung cho cả trang. |

## Biến CSS (`--ttv-*`)

Chữ `--ttv-chu`, `--ttv-chu-phu` · nút chính `--ttv-chinh`, `--ttv-chinh-dam` · `--ttv-la-phong` · `--ttv-sao` ·
nền `--ttv-nen`, `--ttv-troi`, `--ttv-the`, `--ttv-vien`, `--ttv-kem-rom` · ruộng `--ttv-lua-sang`, `--ttv-lua`, `--ttv-lua-dam` ·
phản hồi `--ttv-dung`, `--ttv-dung-nen`, `--ttv-sai`, `--ttv-sai-nen` · `--ttv-bo-goc`, `--ttv-bo-nut` ·
phông `--ttv-phong` (Nunito), `--ttv-phong-tieu-de` (Baloo 2), `--ttv-phong-tap-doc` (Andika).
Phông tự lưu ở `v1/phong/` (woff2, latin + vietnamese, giấy phép OFL trong `v1/phong/OFL.txt`); từ 03-12-2026 bộ mẫu không còn tải Google Fonts. Góc học không cần tự gọi Google Fonts nữa.

**Tương phản:** chữ trắng CHỈ trên đỏ son, xanh mực, đỏ lá phong và màu đậm của góc học. Màu gốc và màu nhạt của góc học chỉ làm dải màu, nền thẻ, biểu tượng; chữ trên đó là `--ttv-chu`. Bảng tỉ lệ đầy đủ có ở trang xem thử.

## Lớp dùng chung

`.ttv-nut` (nút chính) · `.ttv-nut-phu` (nút phụ) · `.ttv-the` (thẻ) · `.ttv-thanh` · `.ttv-chan` · `.ttv-canh` ·
`.ttv-tieu-de` · `.ttv-chu-tap-doc` · `.ttv-bong-thoai` · `.ttv-nhan-dung` ("Đúng rồi!") · `.ttv-nhan-sai` ("Thử lại nhé") ·
`.ttv-sao`, `.ttv-sao-tat` · `.ttv-huy-hieu`.

## JavaScript

- `window.TTV_DANH_SACH` – **nguồn duy nhất** của danh sách góc học (chỉ sửa trong `v1/cvcec-chung.js`). Ba con đường (30-11-2026): mỗi góc có `nhom` – `"chung"` (Luyện nói), `"lang"` (Chơi và học: Tiếng Việt cơ bản), `"lo-trinh"` (Học theo bậc: Tiếng Việt theo bậc – Chương trình CVCEC, Ngữ pháp), `"van-hoa"` (Văn hoá Việt: 7 góc); Triển lãm không có `nhom`. Thanh tab chỉ hiện các góc cùng nhóm với góc đang mở, cộng thêm Luyện nói (`TTV.gocCungNhom(id, cua)`).
- `TTV.moSoTay(id)` (30-11-2026) – mở thẻ `#goc-<id>` của Guide book: trong khung của cổng thì gửi `{loai:"cvcec-mo-so-tay", id}` cho cổng, ngoài khung thì chuyển tới `https://vietclass.cvcec.org/guide-book/#goc-<id>`. Trong HTML: `<a href="https://vietclass.cvcec.org/guide-book/#goc-hatca" data-ttv-so-tay="hatca">Sổ tay hướng dẫn</a>`.
- `TTV.moHuongDan(the)` (01-12-2026) – mở thẻ `#<the>` bất kỳ của Guide book (ví dụ `"xep-cau"`, `"cach-choi"`); `the` chỉ gồm a-z, 0-9, `-` (tối đa 40 ký tự). Trong khung của cổng thì gửi `{loai:"cvcec-mo-so-tay", the}` cho cổng, ngoài khung thì chuyển tới `https://vietclass.cvcec.org/guide-book/#<the>` (cùng tab). Trong HTML: `<a href="https://vietclass.cvcec.org/guide-book/#xep-cau" data-ttv-huong-dan="xep-cau">?</a>` (href là đường dự phòng khi chưa nạp bộ mẫu).
- `window.TTV_BAN_QUYEN` – dòng bản quyền.
- `window.TTV`: `goc(id)`, `gocHienTai()`, `anh("trau-wave.png")`, `ngonNgu()`, `datNgonNgu("vi"|"en")`, `taoTheGoc(muc)`, `trangTriCanh()`.
- Sự kiện `document` → `"ttv-ngon-ngu"` (`event.detail.ngonNgu`) khi bé bấm VI/EN.
- Khoá localStorage duy nhất bộ mẫu dùng: `ttv-ngon-ngu`. Bộ mẫu không đụng tới khoá nào khác.

## Giọng đọc (từ 17-11-2026)

**Giọng tạm của trường (CVCEC duyệt 13-12-2026):** giọng **VieNeu-TTS v3 Turbo** (gói `vieneu` 3.8.7, Apache-2.0, chạy CPU trên GitHub Actions, không cần khoá API) thay giọng AI Kore/Elio (Google Gemini) cũ: lời Trâu Con đọc bằng giọng nam **Hải Đăng**, từ, câu, bài đọc, chữ cái… đọc bằng giọng nữ **Ngọc Huyền**; tạm dùng tới khi có giọng người thu. Mỗi kho có robot `tools/giong_vieneu.py` (`.github/workflows/giong-ai.yml`, thư mục `giong-ai/`; bảng phân giọng `giong-ai/giong.tsv`, sổ tệp `giong-ai/vieneu.tsv`). Giọng người thật đã thu (bản ghi cô Hà, giọng học sinh ở Triển lãm…) giữ nguyên, không ghi đè. Video có giọng AI ghi sẵn (Bài học cuộc sống, Truyện cổ tích…) vẫn giọng cũ cho tới khi dựng lại.

Tạm dùng giọng máy của thiết bị khi chưa có tệp thu âm chuẩn. Trang không gọi speechSynthesis trực tiếp mà dùng:

- `TTV.phat({ tep, chu })`: có tệp thì phát tệp; không có tệp, hoặc tệp lỗi, thì giọng máy đọc `chu`. Trả `Promise<boolean>`.
- `TTV.giong.doc(chu, { toc: 0.85 })`: đọc bằng giọng máy (chậm, hiền). Câu tiếng Anh (lời hướng dẫn, giải nghĩa): `TTV.giong.doc(chu, { ngonNgu: "en" })`; máy không có giọng Anh thì im lặng. Máy chưa có giọng tiếng Việt thì hiện hướng dẫn cài (iPad, Android, Windows), mỗi trang một lần.
- `TTV.giong.coGiongViet()`, `TTV.giong.dung()`, `TTV.giong.tenChuCai("b")` → "bờ" (đọc chữ cái theo âm).
- Luôn gọi sau khi người học chạm (iPad chặn tự phát). Bộ mẫu tự mở khoá giọng máy ở cú chạm đầu tiên của trang (`TTV.giong.moKhoa()`), nên lời đọc nối tiếp (ví dụ theo phụ đề) không bị chặn; trang không cần tự làm. Trang đã có thông báo riêng khi thiếu giọng thì truyền `{ baoThieu: false }` để không báo hai lần.

Kịch bản thu âm: [`am-thanh/KICH-BAN-THU-AM.md`](am-thanh/KICH-BAN-THU-AM.md). Đợt 1 gồm 89 câu dùng chung; tệp đặt ở `am-thanh/chung/`.

## Ghi kết quả học (từ 17-11-2026)

Khi người học chơi xong một trò, góc học gọi:

```js
TTV.ghiKetQua({ bai: "bai-12", hoatDong: "g3", soTroChoi: 11, diem: 8, diemToiDa: 10, sao: 2, thoiGianGiay: 95 });
```

Bộ mẫu gửi kết quả lên cổng, chỉ tới vietclass.cvcec.org. Cổng ghi vào tài khoản của người học. Khách học thử, hoặc trang không nằm trong cổng, thì không gửi gì (hàm trả `false`). Góc học không tự ghi vào Firebase và không cần khoá localStorage mới. Mã bài: xem [`LO-TRINH.md`](LO-TRINH.md).

## Ghi kết quả từng câu (từ 26-11-2026, không bắt buộc)

Để "Góc học tập của em" phân tích từ vựng, ngữ pháp, chính tả, viết…, góc học gửi thêm `cau` (tối đa 40 câu một lượt) trong cùng lần gọi `TTV.ghiKetQua`:

```js
TTV.ghiKetQua({
  bai: "bai-12", hoatDong: "g3", soTroChoi: 11, diem: 8, diemToiDa: 10, sao: 2, thoiGianGiay: 95,
  cau: [
    { tu: "con mèo", dung: true, mang: "tu-vung" },
    { ma: "c4", tu: "Em đi học.", dung: false, mang: "ngu-phap", loi: "trat-tu" },
    { tu: "quả cam", dung: false, mang: "viet", loi: TTV.loaiLoi("quả cam", traLoiCuaBe) }
  ]
});
```

| Trường | Ý nghĩa |
|---|---|
| `ma` | Mã câu trong dữ liệu bài (bỏ trống thì bộ mẫu lấy từ `tu`). Mỗi câu một mã cố định qua các lần chơi. |
| `tu` | Từ / cụm từ / câu **đích** lấy từ dữ liệu bài, tối đa 30 ký tự. **Không bao giờ** đưa chữ người học gõ hay nói vào đây (bảo vệ dữ liệu trẻ em). |
| `dung` | `true` nếu người học trả lời đúng **ngay lần đầu** của câu đó trong lượt này. |
| `mang` | Mảng ngôn ngữ: `am-chu`, `tu-vung`, `ngu-phap`, `doc-hieu`, `nghe-hieu`, `viet`, `van-hoa`, `noi`. Bỏ trống thì cổng dùng mảng của trò (`TTV_LO_TRINH.mangCuaHoatDong`). |
| `loi` | Chỉ khi sai: `dau-thanh`, `dau-chu`, `chinh-ta`, `am-van`, `nghia`, `trat-tu`, `ngu-phap`, `khac`. |

`TTV.loaiLoi(dapAn, traLoi)` tự đoán lỗi khi so chữ: chỉ khác dấu thanh → `dau-thanh`; khác dấu chữ (ă â ê ô ơ ư đ) → `dau-chu`; đủ từ nhưng sai thứ tự → `trat-tu`; còn lại → `null` (góc học tự chọn mã, hoặc bỏ trống). Câu trả lời của người học chỉ dùng để so trên máy, không gửi đi.

Mã không hợp lệ bị bỏ qua; thiếu `cau` thì cổng vẫn ghi lượt như trước. Cổng lưu thống kê từng câu ở `users/{uid}/hoSo/chinh/chiTiet/{goc__bai}` (số lần gặp, số lần đúng, những ngày đúng) bằng một lần ghi riêng, nên lỗi ở phần này không bao giờ làm mất sao.

## Lộ trình học (từ 17-11-2026)

`<script src="https://mau.cvcec.org/v1/ttv-lo-trinh.js" defer></script>` → `window.TTV_LO_TRINH`: các bậc (0–5), câu "Tôi làm được…" (lam_duoc, cho người học 15+), chủ điểm, nhãn bậc của từng bài, `nhanCuaBai(goc, maBai)`, `soBaiTheoBac()`. Tóm tắt: [`LO-TRINH.md`](LO-TRINH.md).

## Góc học nằm trong cổng (từ 16-11-2026)

Góc **Luyện nói – Luyện thanh** (`id: "luyennoi"`) nằm ngay trong cổng: https://vietclass.cvcec.org/luyen-noi/. Mục này có thêm `chiDuong: "^/luyen-noi(/|$)"`: một trang chỉ được coi là góc học khi đường dẫn khớp `chiDuong`. Nhờ vậy trang chủ, Học tập, Đăng nhập… của cổng (cùng tên miền) không bị coi là góc học và không bị che.

## Hai góc học chung một tên miền (từ 16-11-2026)

baihoc.cvcec.org chứa hai góc học: **Tiếng Việt cơ bản** (`id: "baihoc"`, Bài 1–80 và các bài ôn tập) và **Văn hoá truyền thống** (`id: "vanhoa"`, Bài 81–145). Hai mục này trong `TTV_DANH_SACH` có thêm:

- `phan`: giá trị `?phan=` của trang mục lục (`tieng-viet` hoặc `van-hoa`);
- `duong`: biểu thức chính quy cho đường dẫn bài thuộc góc đó (ví dụ `/bai-81/` thuộc `vanhoa`).

`TTV.gocHienTai()` chọn theo `?phan=` trước, rồi theo `duong`, cuối cùng lấy mục đầu tiên của tên miền. Ảnh Trâu Con của Văn hoá truyền thống: `assets/trau-wave.png` (từ 16-11-2026 thôi dùng `trau-flag.png` vì trường không dùng hình cờ; tệp vẫn giữ trong `assets/`).

## Chỉ học qua cổng (từ 15-11-2026)

Trang nào có tên miền nằm trong `TTV_DANH_SACH` (các góc học) chỉ chạy được **bên trong khung của cổng vietclass.cvcec.org khi người học đã đăng nhập**:

- Khi mở, góc học gửi `{loai: "cvcec-hoi-cong"}` lên khung cha, chỉ tới `https://vietclass.cvcec.org`. Cổng trả lời `{loai: "cvcec-cong-tra-loi", hopLe: true}`, và chỉ trả lời khi khung đang mở góc học cho người đã đăng nhập.
- Mở thẳng (không nằm trong khung), bị nhúng vào trang khác, hoặc cổng không trả lời trong 4 giây: nội dung bị che. Thay vào đó là màn Trâu Con "Mời bạn vào học qua Trường Tiếng Việt Của Em", có nút dẫn về đúng góc trên cổng (`/#id`).
- **Học thử một bài** (khách chưa đăng nhập): cổng trả lời `{hopLe: true, cheDo: "thu", duongThu: [...]}`. Trang không nằm trong `duongThu` (ví dụ `/bai-2/`) thì hiện "Bạn đã học thử xong một bài!" kèm nút Đăng nhập, Đăng ký. Danh sách trang học thử của mỗi góc khai trong cổng (`chung/gioi-thieu-goc.js` của kho cong-truong-tieng-viet).
- Khi biết chế độ học, bộ mẫu phát sự kiện `document` → `"ttv-che-do"` (`event.detail.cheDo` là `"hoc"` hoặc `"thu"`). Trang mục lục dùng sự kiện này và `TTV.cheDoHoc()` để vẽ nhãn "Đăng nhập để học" cho các bài sau bài thử. `TTV.duongDangNhap(ky)` trả đường tới trang đăng nhập của cổng (mở bằng `target="_top"`, vẫn cùng tab).
- Góc học một trang (bài mở bằng mã trong trang, không đổi địa chỉ) gọi `TTV.choPhepBai(maBai)` trước khi mở một bài. Hàm trả `false` và mời đăng nhập khi khách học thử mở bài khác bài thử (`baiThu` do cổng gửi). `TTV.cheDoHoc()` trả `"hoc"`, `"thu"` hoặc `null`.
- Từ 07-12-2026 câu trả lời có thêm `micro: true` khi người học được dùng micro (xem "Micro cho đọc thơ"); bộ mẫu trả lời qua `TTV.choMicro()`.
- Không đổi hay xoá khoá localStorage nào: sao và tiến độ trên máy giữ nguyên.
- Trang không có trong `TTV_DANH_SACH` (ví dụ mau.cvcec.org, máy thử `localhost`) không bị ảnh hưởng.
- Đây là lớp chặn cho người dùng thông thường. Người rành kỹ thuật vẫn có thể vượt qua, vì mã nguồn trang tĩnh luôn tải về trình duyệt.

## Micro cho đọc thơ (từ 07-12-2026)

CVCEC (chị Trang, 07-12-2026): "có để micro ở phần đọc thơ nhé". Đọc thơ ở Bài học cuộc sống và Tiếng Việt cơ bản dùng nhận dạng giọng nói của trình duyệt như Luyện từ/câu của cổng, cùng quy tắc tắt micro.

- `TTV.choMicro()` → `true`/`false`. Chỉ cổng trả lời: trong `cvcec-cong-tra-loi` cổng gửi thêm `micro: true` khi người học đã đăng nhập (không phải học thử) và không cần cha mẹ đồng ý theo nơi ở (`canChaMeDongY` của cổng), hoặc cha mẹ đã bật "Cho dùng micro ở Luyện nói" (`dongYMicro`). Mở thẳng ngoài cổng, học thử, cổng chưa trả lời hoặc cổng cũ không gửi cờ: `false`. Biết câu trả lời thì bộ mẫu phát sự kiện `document` → `"ttv-micro"` (`event.detail.choMicro`); trang vẽ nút lúc đầu theo `false` rồi vẽ lại khi có sự kiện.
- Khung của cổng phải trao quyền micro cho nguồn của góc (thuộc tính `allow` của iframe, danh sách `NGUON_MICRO` trong `index.html` của cổng).
- `TTV.nhanDang.hoTro()`: trình duyệt có nhận dạng giọng nói không (Safari, Chrome, Edge có; Firefox chưa).
- `TTV.nhanDang.nghe({ soTieng, lienTuc, moiLuc })` → `Promise<{ chu, cacCach }>`. Gọi sau khi người học chạm. Không có `choMicro()` thì từ chối ngay (`{ ma: "khong-cho" }`), không mở micro. `lienTuc: true` (đọc cả khổ) nghe tới khi gọi `TTV.nhanDang.dung()` hoặc hết giờ; `moiLuc(chu)` cho chữ đang nghe. Lỗi: `{ ma }` là `khong-cho`, `khong-ho-tro`, `not-allowed`, `no-speech`, `audio-capture`, `network`, `aborted`, `chung`. `TTV.nhanDang.huy()` bỏ lượt nghe.
- `TTV.nhanDang.cham(mau, nghe)` → `{ diem, dung, tong, tieng: [{ chu, kq }] }`: so từng tiếng sau khi chuẩn hoá NFC, chữ thường, bỏ dấu câu ("hoà" và "hòa" là một; số "6" đổi ra "sáu"); `kq` là `"dung"`, `"sai"` hoặc `"thieu"`; `diem` = tỉ lệ tiếng đúng (0–100). `nghe` là chuỗi hoặc mảng các cách máy nghe (lấy cách tốt nhất). `TTV.nhanDang.tachTieng(cau)` trả mảng tiếng đã chuẩn hoá.
- Bộ mẫu không ghi âm, không lưu, không gửi âm thanh hay chữ đi đâu; trình duyệt gửi giọng tới Google (Chrome, Edge) hoặc Apple (Safari) để đổi thành chữ. Không thêm khoá localStorage.

## Banner ảnh Trâu Con (từ 14-12-2026, CVCEC duyệt)
- Ảnh ở `v1/banner/<tên>.webp` (1536×670) và `<tên>-800.webp` (màn hẹp): ho-guom, dinh-lang, van-mieu, hue, dong-lua, lop-hoc, hoi-an, xe-buyt, van-hoa, hat-ca, truyen-co-tich, ngu-phap, am-thuc, cuoc-song, trien-lam, kho-bau, kham-pha (thêm 14-12-2026, tranh vẽ lại không có cờ).
- Dùng: `<div data-ttv-banner="hat-ca"></div>`; bộ mẫu chèn `img.ttv-banner-anh` và thêm lớp `ttv-co-banner` (gọi lại bằng `TTV.veBannerAnh()`). Ảnh lỗi thì gỡ ảnh và lớp, trang giữ banner cũ.
- Hiện trọn tranh ở mọi cỡ màn (CVCEC 14-12-2026); chỉ cắt nhẹ khi tranh cao quá 80% màn hình (vị trí giữ Trâu Con ở `BANNER_TAM`). Thẻ tên góc nằm ngay dưới tranh, không đè lên tranh (bộ mẫu ghi đè lề âm của các trang).
- Bản gốc (đã tô tường ảnh lớp học, bỏ dải ruy-băng ảnh hát ca): kho chuyen-huong, thư mục banner-moi/.

## Ảnh (`assets/`)

`logo.png` và 8 ảnh Trâu Con chính thức (chép từ CVCEC/khobautiengviet): `trau-wave`, `trau-cheer`, `trau-hiking`,
`trau-reading`, `trau-thinking`, `trau-thumbs-up`, `trau-listening`, `trau-peeking`. Không vẽ lại, không kéo méo
(luôn để `width:auto` hoặc `height:auto`).
`assets/cvcec-logo.png` – logo CVCEC (đã tải lên 14-11-2026). Ngoài ra có `trau-pointing.png`. `trau-flag.png` (Trâu Con cầm cờ) vẫn để trong `assets/` nhưng không trang nào dùng nữa: từ 07-12-2026 CVCEC bỏ hết hình và chữ về lá cờ ở các góc học; góc Ngữ pháp đổi sang `trau-thinking.png`.

## Quy tắc phiên bản

Thư mục `v1` chỉ được sửa theo hướng **không làm vỡ** trang đang dùng. Thay đổi lớn thì tạo `v2`.
