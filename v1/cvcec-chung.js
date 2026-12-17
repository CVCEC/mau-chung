/*!
 * Bộ mẫu chung "Làng Trâu Con" – Trường Tiếng Việt Của Em (CVCEC)
 * Phiên bản v1 – https://mau.cvcec.org/v1/cvcec-chung.js
 * Cách dùng: <script src="https://mau.cvcec.org/v1/cvcec-chung.js" defer></script>
 * v1 chỉ được sửa theo hướng KHÔNG làm vỡ trang đang dùng; thay đổi lớn thì tạo v2.
 * Không dùng thư viện ngoài.
 */
(function () {
  "use strict";

  // ------------------------------------------------------------------
  // NGUỒN DUY NHẤT của danh sách góc học. Chỉ sửa danh sách ở đây.
  // ------------------------------------------------------------------
  var TTV_DANH_SACH = [
    // BA CON ĐƯỜNG (30-11-2026, CVCEC – chị Trang duyệt): mỗi góc có "nhom":
    //   "chung"    – Luyện nói: chung cho cả hai nhóm tuổi;
    //   "lang"     – Chơi và học (Làng Trâu Con, dưới 15 tuổi): baihoc;
    //   "lo-trinh" – Học theo bậc (Lộ trình, từ 15 tuổi): vuihoc, nguphap;
    //   "van-hoa"  – Văn hoá Việt (mọi người): vanhoa, khobau, hatca, cuocsong, cotich, vietnam, venhaem.
    // Triển lãm (trienlam) không có nhom: xem công khai, là trang riêng của cổng.
    // Thứ tự theo ba con đường. baihoc phải đứng trước vanhoa (cùng tên miền, gocHienTai lấy góc đầu tiên).
    // Góc nằm trong cổng vietclass.cvcec.org: "chiDuong" bắt buộc khớp đường dẫn, để các trang khác của cổng không bị coi là góc học
    { id: "luyennoi", ten_vi: "Luyện nói – Luyện thanh", ten_en: "Speaking & Tones", ngan_vi: "Luyện nói", ngan_en: "Speaking",
      mo_ta_vi: "Bảng âm IPA, luyện thanh, từ, câu và nói chuyện cùng Trâu Con", mo_ta_en: "Sound chart (IPA), tones, words, sentences and talking with Trâu Con",
      url: "https://vietclass.cvcec.org/luyen-noi/", nhom: "chung", chiDuong: "^/luyen-noi(/|$)",
      mau: "#29B6E8", mau_dam: "#0A6E94", mau_nhat: "#DDF3FB", trau: "trau-pointing.png" },
    // ---- Chơi và học (Làng Trâu Con, dưới 15 tuổi) ----
    // baihoc và vanhoa cùng trang baihoc.cvcec.org, phân biệt bằng "phan" (?phan=…) và "duong" (đường dẫn của bài)
    { id: "baihoc", ten_vi: "Tiếng Việt cơ bản", ten_en: "Basic Vietnamese", ngan_vi: "Tiếng Việt", ngan_en: "Vietnamese",
      mo_ta_vi: "Bảng chữ cái, âm, vần và tập đọc, kèm trò chơi", mo_ta_en: "The alphabet, sounds, rhymes and reading, with games",
      url: "https://baihoc.cvcec.org/?phan=tieng-viet", nhom: "lang", phan: "tieng-viet", duong: "^/(bai-0?([1-9]|[1-7][0-9]|80)|on-tap-[0-9]+)(/|$)",
      mau: "#3A86D4", mau_dam: "#1F5FA8", mau_nhat: "#DEEBF9", trau: "trau-thinking.png" },
    // ---- Học theo bậc (Lộ trình theo khung năng lực, từ 15 tuổi) ----
    // Tiếng Việt theo bậc – Chương trình CVCEC (id giữ "vuihoc", tên miền vuihoctiengviet.cvcec.org giữ nguyên):
    // Bậc 0–5 do CVCEC tự soạn (mã bài cv-b<bậc>-<NN>, tc-b01), tuyến Đọc – viết dv-NN, bài xếp bậc.
    // 13-12-2026 (CVCEC): sách "Vui học tiếng Việt" Quyển 1–2 đã gỡ; đổi tên góc.
    { id: "vuihoc", ten_vi: "Tiếng Việt theo bậc – Chương trình CVCEC", ten_en: "Vietnamese by level – CVCEC programme", ngan_vi: "Tiếng Việt theo bậc", ngan_en: "Vietnamese by level",
      mo_ta_vi: "Bậc 0–5 do CVCEC biên soạn, tuyến Đọc – viết và bài xếp bậc", mo_ta_en: "Levels 0–5 written by CVCEC, a reading & writing track and a placement check",
      url: "https://vuihoctiengviet.cvcec.org/", nhom: "lo-trinh", mau: "#6CBF45", mau_dam: "#3B7A1F", mau_nhat: "#E6F5DC", trau: "trau-thumbs-up.png" },
    // Ngữ pháp: tài liệu tham khảo Bậc 2–4 của Lộ trình
    { id: "nguphap", ten_vi: "Ngữ pháp tiếng Việt", ten_en: "Vietnamese Grammar", ngan_vi: "Ngữ pháp", ngan_en: "Grammar",
      mo_ta_vi: "Từ, cụm từ, câu và hội thoại: 37 bài nâng cao", mo_ta_en: "Words, phrases, sentences and conversation: 37 advanced lessons",
      url: "https://nguphap.cvcec.org/", nhom: "lo-trinh", mau: "#5868D0", mau_dam: "#2F3D96", mau_nhat: "#E6E9FA", trau: "trau-thinking.png" },
    // ---- Văn hoá Việt (mọi người) ----
    { id: "vanhoa", ten_vi: "Văn hoá truyền thống", ten_en: "Traditional Culture", ngan_vi: "Văn hoá", ngan_en: "Culture",
      mo_ta_vi: "Lễ Tết, phong tục và đời sống Việt qua bài đọc và trò chơi", mo_ta_en: "Festivals, customs and Vietnamese life through readings and games",
      url: "https://baihoc.cvcec.org/?phan=van-hoa", nhom: "van-hoa", phan: "van-hoa", duong: "^/bai-(8[1-9]|9[0-9]|1[0-9][0-9])(/|$)",
      mau: "#A9774A", mau_dam: "#6F4A26", mau_nhat: "#F4E9DD", trau: "trau-wave.png" },
    { id: "khobau", ten_vi: "Kho báu ca dao, tục ngữ", ten_en: "Folk Sayings Treasure", ngan_vi: "Kho báu", ngan_en: "Sayings",
      mo_ta_vi: "Ca dao, tục ngữ, thành ngữ qua trò chơi", mo_ta_en: "Folk verses and proverbs through games",
      url: "https://khobau.cvcec.org/", nhom: "van-hoa", mau: "#F5B730", mau_dam: "#8A6200", mau_nhat: "#FDF1D3", trau: "trau-peeking.png" },
    { id: "hatca", ten_vi: "Hát cùng Trâu Con", ten_en: "Sing with Trâu Con", ngan_vi: "Hát ca", ngan_en: "Songs",
      mo_ta_vi: "Đồng dao, vè, dân ca và hát ru: đọc theo nhịp, chơi cho nhớ", mo_ta_en: "Chants, folk rhymes, folk songs and lullabies: chant to the beat, play to remember",
      url: "https://hatca.cvcec.org/", nhom: "van-hoa", mau: "#BF55A0", mau_dam: "#7E2A6B", mau_nhat: "#F6E4F1", trau: "trau-listening.png" },
    { id: "cuocsong", ten_vi: "Bài học cuộc sống", ten_en: "Life Lessons", ngan_vi: "Cuộc sống", ngan_en: "Life Lessons",
      mo_ta_vi: "Thơ Lên Sáu, Lên Tám của Tản Đà: nghe cô Hà giảng, học làm người", mo_ta_en: "Tản Đà's poems Lên Sáu and Lên Tám: listen to cô Hà and learn life lessons",
      url: "https://cuocsong.cvcec.org/", nhom: "van-hoa", mau: "#8FA032", mau_dam: "#4E5A14", mau_nhat: "#EFF3DA", trau: "trau-wave.png" },
    { id: "cotich", ten_vi: "Truyện cổ tích", ten_en: "Fairy Tales", ngan_vi: "Cổ tích", ngan_en: "Tales",
      mo_ta_vi: "Đọc truyện cổ tích, chơi trò ôn từ", mo_ta_en: "Read Vietnamese fairy tales and play word games",
      url: "https://truyencotich.cvcec.org/", nhom: "van-hoa", mau: "#9B7FE0", mau_dam: "#5B3FB8", mau_nhat: "#ECE6FA", trau: "trau-reading.png" },
    { id: "vietnam", ten_vi: "Khám phá Việt Nam", ten_en: "Explore Vietnam", ngan_vi: "Bản đồ", ngan_en: "Map",
      mo_ta_vi: "Đi khắp Việt Nam theo bản đồ, sưu tầm sao vàng", mo_ta_en: "Travel Vietnam on the map and collect gold stars",
      url: "https://vietnam.cvcec.org/", nhom: "van-hoa", mau: "#22B0A3", mau_dam: "#0B6F66", mau_nhat: "#DDF4F1", trau: "trau-hiking.png" },
    // 29-11-2026 (CVCEC): góc Ẩm thực (học tiếng Việt qua món ăn). Giữ id "venhaem" và tên miền để không mất kết quả học đã lưu.
    { id: "venhaem", ten_vi: "Ẩm thực Việt", ten_en: "Vietnamese Food", ngan_vi: "Ẩm thực", ngan_en: "Food",
      mo_ta_vi: "Học tiếng Việt qua món ăn: nghe, đọc và vào bếp cùng Trâu Con", mo_ta_en: "Learn Vietnamese through food: listen, read and cook with Trâu Con",
      url: "https://venhaem.cvcec.org/", nhom: "van-hoa", mau: "#F47B3A", mau_dam: "#B5461A", mau_nhat: "#FDE8DC", trau: "trau-cheer.png" },
    // ---- Xem công khai (trang riêng /trien-lam/ của cổng) ----
    { id: "trienlam", ten_vi: "Triển lãm Em học tiếng Việt", ten_en: "Student Exhibition", ngan_vi: "Triển lãm", ngan_en: "Exhibition",
      mo_ta_vi: "Bài đọc và chữ viết của các bạn nhỏ", mo_ta_en: "Reading and handwriting from our young learners",
      url: "https://trienlam.cvcec.org/", mau: "#EE6F9C", mau_dam: "#B0305E", mau_nhat: "#FCE3EC", trau: "trau-listening.png" }
  ];
  var TTV_BAN_QUYEN = "Copyrighted by CVCEC Trường Tiếng Việt Của Em 2026";

  var CONG = "https://vietclass.cvcec.org";
  var KHOA_NGON_NGU = "ttv-ngon-ngu"; // khoá localStorage duy nhất bộ mẫu dùng

  window.TTV_DANH_SACH = TTV_DANH_SACH;
  window.TTV_BAN_QUYEN = TTV_BAN_QUYEN;

  // Nạp hai lần thì chỉ chạy một lần.
  if (window.TTV && window.TTV.__daChay) return;

  // Thư mục gốc của bộ mẫu (để lấy ảnh trong assets/), tính từ chính thẻ <script>.
  var GOC_BO_MAU = (function () {
    try {
      var s = document.currentScript && document.currentScript.src;
      if (s) return new URL("../", s).href;
    } catch (e) {}
    return "https://mau.cvcec.org/";
  })();

  var CHU = {
    vi: { nav: "Các góc học", ngonNgu: "Ngôn ngữ", logo: "Về cổng Trường Tiếng Việt Của Em", vao: "Vào học →", lienHe: "Liên hệ", boQua: "Bỏ qua tới nội dung" },
    en: { nav: "Learning corners", ngonNgu: "Language", logo: "Back to Trường Tiếng Việt Của Em", vao: "Start →", lienHe: "Contact", boQua: "Skip to content" }
  };

  function docNgonNgu() {
    try {
      var v = window.localStorage.getItem(KHOA_NGON_NGU);
      if (v === "vi" || v === "en") return v;
    } catch (e) {}
    // N5 (29-11-2026): lần đầu vào (chưa chọn), máy không để tiếng Việt thì hiện tiếng Anh.
    // Chỉ đọc, không ghi: người học bấm VI/EN thì lựa chọn được lưu như cũ.
    try {
      var ds = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "vi"];
      for (var i = 0; i < ds.length; i++) { var l = String(ds[i] || "").toLowerCase(); if (l.indexOf("vi") === 0) return "vi"; }
      return ds.length && ds[0] ? "en" : "vi";
    } catch (e2) {}
    return "vi";
  }
  function ghiNgonNgu(v) {
    try { window.localStorage.setItem(KHOA_NGON_NGU, v); } catch (e) {}
  }

  var ngonNgu = docNgonNgu();

  function anh(ten) { return GOC_BO_MAU + "assets/" + ten; }

  // Góc học của trang đang mở. Nhiều góc cùng một tên miền (baihoc, vanhoa) thì chọn theo
  // ?phan=… rồi theo đường dẫn ("duong"); không khớp thì lấy góc đầu tiên của tên miền đó.
  function gocHienTai() {
    var host = (location.hostname || "").toLowerCase();
    var cung = [];
    for (var i = 0; i < TTV_DANH_SACH.length; i++) {
      try {
        if (new URL(TTV_DANH_SACH[i].url).hostname !== host) continue;
        // Góc có "chiDuong" chỉ khớp khi đường dẫn đúng (ví dụ /luyen-noi/ trong cổng)
        if (TTV_DANH_SACH[i].chiDuong && !new RegExp(TTV_DANH_SACH[i].chiDuong).test(location.pathname)) continue;
        cung.push(TTV_DANH_SACH[i]);
      } catch (e) {}
    }
    if (cung.length < 2) return cung[0] || null;
    var phan = "";
    try { phan = new URLSearchParams(location.search).get("phan") || ""; } catch (e) {}
    for (var j = 0; j < cung.length; j++) if (phan && cung[j].phan === phan) return cung[j];
    for (var k = 0; k < cung.length; k++) {
      try { if (cung[k].duong && new RegExp(cung[k].duong).test(location.pathname)) return cung[k]; } catch (e) {}
    }
    return cung[0];
  }

  function ganMauGoc(el, muc) {
    el.style.setProperty("--ttv-goc", muc.mau);
    el.style.setProperty("--ttv-goc-dam", muc.mau_dam);
    el.style.setProperty("--ttv-goc-nhat", muc.mau_nhat);
  }

  function tao(the, lop, chu) {
    var el = document.createElement(the);
    if (lop) el.className = lop;
    if (chu != null) el.textContent = chu;
    return el;
  }

  // Thẻ góc học dùng lại được (cổng, trang xem thử…). Link mở cùng tab.
  function taoTheGoc(muc, nn) {
    nn = nn || ngonNgu;
    var a = tao("a", "ttv-the ttv-the-goc");
    a.href = muc.url;
    a.setAttribute("data-ttv-goc", muc.id);
    ganMauGoc(a, muc);
    a.appendChild(tao("span", "ttv-the-goc-dai"));
    var khung = tao("span", "ttv-the-goc-anh");
    var img = tao("img");
    img.src = anh(muc.trau);
    img.alt = "";
    img.loading = "lazy";
    khung.appendChild(img);
    a.appendChild(khung);
    var nd = tao("span", "ttv-the-goc-noi-dung");
    nd.appendChild(tao("strong", "ttv-the-goc-ten", nn === "en" ? muc.ten_en : muc.ten_vi));
    nd.appendChild(tao("span", "ttv-the-goc-mo-ta", nn === "en" ? muc.mo_ta_en : muc.mo_ta_vi));
    nd.appendChild(tao("span", "ttv-the-goc-vao", CHU[nn].vao));
    a.appendChild(nd);
    return a;
  }

  // Trang trí trời – mây – mặt trời – ruộng bậc thang cho mọi .ttv-canh
  function trangTriCanh() {
    var ds = document.querySelectorAll(".ttv-canh");
    for (var i = 0; i < ds.length; i++) {
      var c = ds[i];
      if (c.querySelector(":scope > .ttv-canh-trang-tri")) continue;
      var t = tao("div", "ttv-canh-trang-tri");
      t.setAttribute("aria-hidden", "true");
      ["ttv-mat-troi", "ttv-may ttv-may-1", "ttv-may ttv-may-2", "ttv-may ttv-may-3",
       "ttv-ruong ttv-ruong-1", "ttv-ruong ttv-ruong-2", "ttv-ruong ttv-ruong-3"].forEach(function (lop) {
        t.appendChild(tao("span", lop));
      });
      c.insertBefore(t, c.firstChild);
    }
  }

  var trongKhung = (function () {
    try { return window.self !== window.top; } catch (e) { return true; }
  })();

  var thanh = null, chan = null;

  // ------------------------------------------------------------------
  // BA CON ĐƯỜNG (30-11-2026): các góc cùng một con đường với góc "id", cộng thêm Luyện nói (nhom "chung").
  //   - id không có (trang không phải góc học): mọi góc như trước.
  //   - Góc không có nhom (Triển lãm): tab riêng, thanh tab chỉ có chính nó (CVCEC 30-11-2026); không vào nhóm nào.
  //   - Luyện nói (nhom "chung"): theo cửa người học vào gần nhất ("cua": "lang" | "lo-trinh" | "van-hoa");
  //     không truyền thì đọc sessionStorage "cvcec-cua" của cổng (cùng tên miền với Luyện nói); chưa có thì mọi góc.
  // TTV.gocCungNhom(id, cua) trả mảng theo đúng thứ tự của TTV_DANH_SACH.
  // ------------------------------------------------------------------
  var KHOA_CUA = "cvcec-cua"; // sessionStorage của cổng; bộ mẫu chỉ đọc, không ghi
  function nhomCua(m) { return (m && m.nhom) || ""; }
  function docCua() {
    try { var v = window.sessionStorage.getItem(KHOA_CUA); if (v === "lang" || v === "lo-trinh" || v === "van-hoa") return v; } catch (e) {}
    return null;
  }
  function gocCungNhom(id, cua) {
    var muc = null;
    for (var i = 0; i < TTV_DANH_SACH.length; i++) if (TTV_DANH_SACH[i].id === id) muc = TTV_DANH_SACH[i];
    if (!muc) return TTV_DANH_SACH.slice();
    var nhom = nhomCua(muc);
    if (!nhom) return [muc];
    if (nhom === "chung") {
      nhom = (cua === "lang" || cua === "lo-trinh") ? cua : docCua();
      if (nhom !== "lang" && nhom !== "lo-trinh") nhom = null;
      if (!nhom) return TTV_DANH_SACH.filter(function (m) { return m.id === muc.id; });
    }
    // Luyện nói (nhom "chung") chỉ đi cùng Làng và Lộ trình; Văn hoá Việt không có Luyện nói (CVCEC 30-11-2026)
    var coChung = nhom === "lang" || nhom === "lo-trinh";
    return TTV_DANH_SACH.filter(function (m) { return m.id === muc.id || (coChung && m.nhom === "chung") || (!!m.nhom && m.nhom === nhom); });
  }

  // ------------------------------------------------------------------
  // SỔ TAY HƯỚNG DẪN (30-11-2026): TTV.moSoTay(id) mở thẻ #goc-<id> trong Guide book của cổng.
  //   - Trong khung của cổng: gửi {loai:"cvcec-mo-so-tay", id} cho cổng (chỉ tới vietclass.cvcec.org); cổng chuyển trang.
  //   - Không nằm trong khung: chuyển tới https://vietclass.cvcec.org/guide-book/#goc-<id> (cùng tab).
  // Mọi phần tử có [data-ttv-so-tay="<id>"] bấm vào là gọi TTV.moSoTay(id). Không dùng window.top.
  // ------------------------------------------------------------------
  function moSoTay(id) {
    if (id == null || id === "") { var g = gocHienTai(); id = g ? g.id : ""; }
    id = maSach(id, 40);
    if (trongKhung) {
      try { window.parent.postMessage({ loai: "cvcec-mo-so-tay", id: id }, CONG); } catch (e) {}
      return;
    }
    location.href = CONG + "/guide-book/" + (id ? "#goc-" + id : "");
  }
  // ------------------------------------------------------------------
  // HƯỚNG DẪN (01-12-2026, bình duyệt Đợt A–B): TTV.moHuongDan(the) mở MỘT THẺ BẤT KỲ của Guide book,
  // ví dụ "xep-cau" (thẻ trò chơi) hay "cach-choi" (chương). Dùng cho nút "?" trong bài.
  //   - Trong khung của cổng: gửi {loai:"cvcec-mo-so-tay", the} cho cổng (chỉ tới vietclass.cvcec.org);
  //     cổng nhận d.the và chuyển tới /guide-book/#<the>.
  //   - Không nằm trong khung: chuyển tới https://vietclass.cvcec.org/guide-book/#<the> (cùng tab).
  //   - the chỉ gồm a-z, 0-9, "-" (1–40 ký tự); sai thì mở trang đầu Guide book.
  // Trong HTML: <button type="button" data-ttv-huong-dan="xep-cau">?</button> (hoặc <a href="…" data-ttv-huong-dan="…">
  // để còn đường dự phòng khi chưa nạp bộ mẫu). Không dùng window.top.
  // ------------------------------------------------------------------
  function moHuongDan(the) {
    the = String(the == null ? "" : the).trim().toLowerCase();
    if (!/^[a-z0-9-]{1,40}$/.test(the)) the = "";
    if (trongKhung) {
      try { window.parent.postMessage({ loai: "cvcec-mo-so-tay", the: the }, CONG); } catch (e) {}
      return;
    }
    location.href = CONG + "/guide-book/" + (the ? "#" + the : "");
  }
  function ngheSoTay() {
    document.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var el = e.target.closest("[data-ttv-so-tay]");
      if (el) {
        e.preventDefault();
        moSoTay(el.getAttribute("data-ttv-so-tay"));
        return;
      }
      el = e.target.closest("[data-ttv-huong-dan]");
      if (el) {
        e.preventDefault();
        moHuongDan(el.getAttribute("data-ttv-huong-dan"));
      }
    });
  }

  function veThanh() {
    var hienTai = gocHienTai();
    var nav = tao("nav", "ttv-thanh");
    nav.setAttribute("data-ttv-thanh", "");

    var logo = tao("a", "ttv-thanh-logo");
    logo.href = CONG;
    var img = tao("img");
    img.src = anh("logo.png");
    img.width = 103; img.height = 40; // tỉ lệ gốc 621×241; CSS giữ width:auto
    logo.appendChild(img);
    nav.appendChild(logo);

    var ul = tao("ul", "ttv-thanh-tab");
    // Ba con đường (30-11-2026): chỉ hiện các góc cùng nhóm với góc đang mở, cộng thêm Luyện nói
    gocCungNhom(hienTai ? hienTai.id : null).forEach(function (muc) {
      var li = tao("li");
      var a = tao("a");
      a.href = muc.url;
      a.setAttribute("data-ttv-goc", muc.id);
      a.style.setProperty("--ttv-tab-mau", muc.mau);
      a.style.setProperty("--ttv-tab-dam", muc.mau_dam);
      a.style.setProperty("--ttv-tab-nhat", muc.mau_nhat);
      if (hienTai && hienTai.id === muc.id) a.setAttribute("aria-current", "page");
      a.appendChild(tao("span", "ttv-cham"));
      a.appendChild(tao("span", "ttv-tab-chu"));
      li.appendChild(a);
      ul.appendChild(li);
    });
    nav.appendChild(ul);

    var nhom = tao("div", "ttv-thanh-ngon-ngu");
    nhom.setAttribute("role", "group");
    ["vi", "en"].forEach(function (ma) {
      var b = tao("button", "", ma.toUpperCase());
      b.type = "button";
      b.lang = ma;
      b.setAttribute("data-ttv-ma", ma);
      b.setAttribute("aria-label", ma === "vi" ? "Tiếng Việt" : "English");
      b.title = ma === "vi" ? "Tiếng Việt" : "English";
      b.addEventListener("click", function () { datNgonNgu(ma); });
      nhom.appendChild(b);
    });
    nav.appendChild(nhom);
    return nav;
  }

  function veChan() {
    var san = document.querySelector("[data-ttv-chan]");
    var f = san || tao("footer");
    f.classList.add("ttv-chan");
    f.textContent = "";
    var p1 = tao("p", "ttv-ban-quyen", TTV_BAN_QUYEN);
    p1.lang = "en";
    f.appendChild(p1);
    var p2 = tao("p", "ttv-lien-he");
    p2.appendChild(tao("span", "ttv-lien-he-nhan"));
    p2.appendChild(document.createTextNode(": "));
    var mail = tao("a", "", "contact@cvcec.org");
    mail.href = "mailto:contact@cvcec.org";
    p2.appendChild(mail);
    f.appendChild(p2);
    if (!san) document.body.appendChild(f);
    return f;
  }

  function capNhatChu() {
    var c = CHU[ngonNgu];
    document.documentElement.setAttribute("data-ttv-ngon-ngu", ngonNgu);
    if (thanh) {
      thanh.lang = ngonNgu;
      thanh.setAttribute("aria-label", c.nav);
      var logo = thanh.querySelector(".ttv-thanh-logo");
      logo.setAttribute("aria-label", c.logo);
      logo.querySelector("img").alt = "Trường Tiếng Việt Của Em";
      thanh.querySelector(".ttv-thanh-ngon-ngu").setAttribute("aria-label", c.ngonNgu);
      var tabs = thanh.querySelectorAll(".ttv-thanh-tab a");
      for (var i = 0; i < tabs.length; i++) {
        // Thanh đã lọc theo nhóm: tìm góc theo data-ttv-goc, không theo vị trí
        var idTab = tabs[i].getAttribute("data-ttv-goc"), muc = null;
        for (var t = 0; t < TTV_DANH_SACH.length; t++) if (TTV_DANH_SACH[t].id === idTab) { muc = TTV_DANH_SACH[t]; break; }
        if (!muc) continue;
        tabs[i].querySelector(".ttv-tab-chu").textContent = ngonNgu === "en" ? muc.ngan_en : muc.ngan_vi;
        tabs[i].title = ngonNgu === "en" ? muc.ten_en : muc.ten_vi;
      }
      var nut = thanh.querySelectorAll(".ttv-thanh-ngon-ngu button");
      for (var j = 0; j < nut.length; j++) {
        nut[j].setAttribute("aria-pressed", nut[j].getAttribute("data-ttv-ma") === ngonNgu ? "true" : "false");
      }
    }
    if (boQua) { boQua.textContent = CHU[ngonNgu].boQua; boQua.lang = ngonNgu; }
    if (chan) {
      var nhan = chan.querySelector(".ttv-lien-he-nhan");
      if (nhan) nhan.textContent = c.lienHe;
      chan.querySelector(".ttv-lien-he").lang = ngonNgu;
    }
  }

  function datNgonNgu(ma) {
    if (ma !== "vi" && ma !== "en") return;
    ngonNgu = ma;
    ghiNgonNgu(ma);
    capNhatChu();
    try {
      document.dispatchEvent(new CustomEvent("ttv-ngon-ngu", { detail: { ngonNgu: ma } }));
    } catch (e) {}
  }

  // ------------------------------------------------------------------
  // CHỈ HỌC QUA CỔNG: góc học (trang có trong TTV_DANH_SACH) chỉ chạy bên trong
  // khung của cổng vietclass.cvcec.org khi người học đã đăng nhập.
  // Mở thẳng, hoặc bị nhúng vào trang khác: che nội dung, mời vào học qua cổng.
  // Cổng trả lời câu hỏi "cvcec-hoi-cong" bằng "cvcec-cong-tra-loi" (chỉ từ đúng nguồn cổng).
  // Sao và tiến độ lưu trên máy (localStorage) giữ nguyên.
  // ------------------------------------------------------------------
  var CHU_KHOA = {
    vi: { tieuDe: "Mời bạn vào học qua Trường Tiếng Việt Của Em", nd: "Góc học này chỉ mở trong Trường Tiếng Việt Của Em. Bạn đăng nhập ở cổng trường rồi vào học nhé, Trâu Con sẽ lưu sao và tiến độ cho bạn.", nut: "Vào học qua cổng" },
    en: { tieuDe: "Please learn through Trường Tiếng Việt Của Em", nd: "This learning corner opens only inside Trường Tiếng Việt Của Em. Please sign in on the school portal to start learning, and Trâu Con will save your stars and progress.", nut: "Go to the school portal" }
  };
  // Học thử (khách chưa đăng nhập): chỉ được học một bài (bài thử của góc)
  var CHU_THU = {
    vi: { tieuDe: "Bạn đã học thử xong một bài!", nd: "Bạn đăng nhập để học tiếp các bài sau nhé. Trâu Con sẽ lưu sao và tiến độ cho bạn.", nut: "Đăng nhập để học tiếp", nut2: "Đăng ký" },
    en: { tieuDe: "You have finished the trial lesson!", nd: "Please sign in to keep learning the next lessons. Trâu Con will save your stars and progress.", nut: "Sign in to keep learning", nut2: "Sign up" }
  };
  var cheDoHoc = null;   // "hoc" | "thu" | null (chưa biết)
  var baiThu = null;     // mã bài học thử (góc học một trang dùng với TTV.choPhepBai)
  function duongHienTai() {
    var p = location.pathname.replace(/index\.html$/, "");
    if (!/\/$/.test(p) && !/\.[a-z0-9]+$/i.test(p)) p += "/";
    return p;
  }
  var daKhoa = false;
  function khoaGocHoc(muc, loai) {
    if (daKhoa || !document.body) return;
    daKhoa = true;
    var laThu = loai === "thu";
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    var media = document.querySelectorAll("audio, video");
    for (var m = 0; m < media.length; m++) { try { media[m].pause(); } catch (e) {} }
    var con = document.body.children;
    for (var i = 0; i < con.length; i++) { con[i].setAttribute("inert", ""); con[i].setAttribute("aria-hidden", "true"); }
    var c = (laThu ? CHU_THU : CHU_KHOA)[ngonNgu] || (laThu ? CHU_THU : CHU_KHOA).vi;
    var man = tao("div", "ttv-man-khoa");
    man.setAttribute("role", "dialog");
    man.setAttribute("aria-modal", "true");
    man.setAttribute("aria-labelledby", "ttv-man-khoa-tieu-de");
    man.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;overflow:auto;background:var(--ttv-nen,#FFF8EC);font-family:var(--ttv-phong,sans-serif);color:var(--ttv-chu,#003060);text-align:center";
    var the = tao("div");
    the.style.cssText = "max-width:480px;background:var(--ttv-the,#FFFFFF);border:2px solid var(--ttv-vien,#F3E9D6);border-radius:24px;padding:28px 24px";
    var img = tao("img");
    img.src = anh("trau-wave.png"); img.alt = ""; img.width = 140; img.style.cssText = "width:140px;height:auto;display:block;margin:0 auto 12px";
    var h = tao("h1", "", c.tieuDe);
    h.id = "ttv-man-khoa-tieu-de";
    h.style.cssText = "margin:0 0 10px;font-family:var(--ttv-phong-tieu-de,sans-serif);font-weight:800;font-size:1.5rem;line-height:1.25";
    var p = tao("p", "", c.nd);
    p.style.cssText = "margin:0 0 18px;font-size:1.05rem;line-height:1.5";
    var a = tao("a", "ttv-nut", c.nut);
    var ve = encodeURIComponent("/#" + muc.id);
    a.href = laThu ? CONG + "/dang-nhap/?ve=" + ve : CONG + "/#" + muc.id;
    a.target = "_top"; // thoát khỏi khung lạ nếu bị nhúng; vẫn là cùng tab
    the.appendChild(img); the.appendChild(h); the.appendChild(p); the.appendChild(a);
    if (laThu) {
      var a2 = tao("a", "ttv-nut-phu", c.nut2);
      a2.href = CONG + "/dang-nhap/?che-do=ky&ve=" + ve; a2.target = "_top";
      a2.style.marginLeft = "10px";
      the.appendChild(a2);
    }
    man.appendChild(the);
    document.body.appendChild(man);
    document.documentElement.style.overflow = "hidden";
    try { a.focus(); } catch (e) {}
  }
  function baoVeGocHoc(muc) {
    if (!trongKhung) { khoaGocHoc(muc); return; }
    var daTraLoi = false;
    window.addEventListener("message", function (e) {
      if (e.origin !== CONG || e.source !== window.parent) return;
      var d = e.data;
      if (!d || typeof d !== "object" || d.loai !== "cvcec-cong-tra-loi") return;
      daTraLoi = true;
      if ((d.ngonNgu === "vi" || d.ngonNgu === "en") && d.ngonNgu !== ngonNgu) datNgonNgu(d.ngonNgu);  // theo ngôn ngữ của cổng
      if (d.hopLe !== true) { khoaGocHoc(muc); return; }
      cheDoHoc = d.cheDo === "thu" ? "thu" : "hoc";
      baiThu = typeof d.baiThu === "string" ? d.baiThu : null;
      datMicroCong(cheDoHoc === "hoc" && d.micro === true);   // 07-12-2026: cổng cho dùng micro (TTV.choMicro)
      // Báo cho trang biết chế độ học (ví dụ để vẽ nhãn "Đăng nhập để học" trên mục lục)
      try { document.dispatchEvent(new CustomEvent("ttv-che-do", { detail: { cheDo: cheDoHoc, baiThu: baiThu } })); } catch (e) {}
      // Học thử: trang không thuộc bài 1 thì mời đăng nhập
      if (cheDoHoc === "thu" && Object.prototype.toString.call(d.duongThu) === "[object Array]" && d.duongThu.indexOf(duongHienTai()) < 0) khoaGocHoc(muc, "thu");
    });
    var hoi = function () {
      if (daTraLoi) return;
      // targetOrigin = cổng: nếu khung cha không phải cổng thì tin nhắn không được gửi đi
      try { window.parent.postMessage({ loai: "cvcec-hoi-cong", id: muc.id }, CONG); } catch (e) {}
    };
    hoi(); setTimeout(hoi, 700); setTimeout(hoi, 1800);
    setTimeout(function () { if (!daTraLoi) khoaGocHoc(muc); }, 4000);
  }

  // ------------------------------------------------------------------
  // BỎ QUA TỚI NỘI DUNG (28-11-2026): người dùng bàn phím nhấn Tab một lần là tới bài,
  // không phải đi qua cả thanh góc học. Đích: [data-ttv-noi-dung] hoặc <main>.
  // ------------------------------------------------------------------
  var boQua = null;
  function taoBoQua() {
    var co = document.querySelector(".ttv-bo-qua");
    if (trongKhung || co) return co;
    var dich = document.querySelector("[data-ttv-noi-dung]") || document.querySelector("main");
    if (!dich) return null;
    if (!dich.id) dich.id = "ttv-noi-dung";
    if (!dich.hasAttribute("tabindex")) dich.setAttribute("tabindex", "-1");
    var a = tao("a", "ttv-bo-qua");
    a.href = "#" + dich.id;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      try { dich.focus({ preventScroll: true }); } catch (x) { dich.focus(); }
      if (dich.scrollIntoView) dich.scrollIntoView({ block: "start" });
    });
    document.body.insertBefore(a, document.body.firstChild);
    return a;
  }

  // ------------------------------------------------------------------
  // BIỂU TƯỢNG NÉT ĐƠN (28-11-2026): thay emoji của hệ điều hành (mỗi máy vẽ một kiểu).
  // TTV.bieuTuong("loa") trả về chuỗi <svg>; hoặc trong HTML: <span data-ttv-bt="loa"></span>.
  // Biểu tượng chỉ để trang trí (aria-hidden); nút chỉ có biểu tượng phải có aria-label.
  // Tên: loa, sao, dung, sai, dong, tiep, lui, lam-lai, goi-y, sach, micro, phat, tam-dung,
  //      nha, khoa, ban-do, nhac, tro-choi, but, kinh-lup, mam, noi, muc-tieu, cup, la-ban, nguoi-lon.
  // ------------------------------------------------------------------
  var BIEU_TUONG = {
    "loa": '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a8 8 0 0 1 0 11"/>',
    "sao": '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    "dung": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "sai": '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    "dong": '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    "tiep": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "lui": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    "lam-lai": '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4v4h4"/>',
    "goi-y": '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    "sach": '<path d="M3.5 5h6a2.5 2.5 0 0 1 2.5 2.5V20a2 2 0 0 0-2-2H3.5z"/><path d="M20.5 5h-6A2.5 2.5 0 0 0 12 7.5V20a2 2 0 0 1 2-2h6.5z"/>',
    "micro": '<path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/>',
    "phat": '<path d="M8 5.5l11 6.5-11 6.5z"/>',
    "tam-dung": '<path d="M9 5.5v13M15 5.5v13"/>',
    "nha": '<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',
    "khoa": '<path d="M6 11h12v9H6z"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    "ban-do": '<path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>',
    "nhac": '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    "tro-choi": '<path d="M7 9h10a4 4 0 0 1 0 8 3 3 0 0 1-2.4-1.2l-.6-.8h-4l-.6.8A3 3 0 0 1 7 17a4 4 0 0 1 0-8z"/><path d="M8.5 12v2M7.5 13h2"/>',
    // thêm 29-11-2026
    "but": '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    "kinh-lup": '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    "mam": '<path d="M12 20v-8"/><path d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 14c0-3-2.5-5-6-5 0 3 2.5 5 6 5z"/>',
    "noi": '<path d="M4 5h16v11H9l-5 4z"/>',
    "muc-tieu": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
    "cup": '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>',
    "la-ban": '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    "nguoi-lon": '<circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M13.5 20a4 4 0 0 1 7 0"/>'
  };
  function bieuTuong(ten) {
    var d = BIEU_TUONG[ten];
    if (!d) return "";
    return '<svg class="ttv-bt" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + "</svg>";
  }
  function ganBieuTuong(goc) {
    var ds = (goc || document).querySelectorAll("[data-ttv-bt]:not([data-ttv-bt-xong])");
    for (var i = 0; i < ds.length; i++) {
      var svg = bieuTuong(ds[i].getAttribute("data-ttv-bt"));
      if (svg) { ds[i].insertAdjacentHTML("afterbegin", svg); ds[i].setAttribute("data-ttv-bt-xong", ""); }
    }
  }

  // Trong khung của cổng: người học đổi VI/EN ở cổng thì góc học đổi theo (29-11-2026).
  // Trang nghe sự kiện "ttv-ngon-ngu" (detail.ngonNgu) để vẽ lại chữ hướng dẫn.
  function ngheNgonNguCong() {
    if (!trongKhung) return;
    window.addEventListener("message", function (e) {
      if (e.origin !== CONG || e.source !== window.parent) return;
      var d = e.data;
      if (d && typeof d === "object" && d.loai === "cvcec-ngon-ngu" && (d.ngonNgu === "vi" || d.ngonNgu === "en") && d.ngonNgu !== ngonNgu) datNgonNgu(d.ngonNgu);
    });
  }

  // Banner ảnh Trâu Con (CVCEC duyệt 14-12-2026): <div data-ttv-banner="ho-guom"></div>
  // chèn ảnh mau.cvcec.org/v1/banner/<tên>.webp (bản 800px cho màn hẹp). Ảnh lỗi thì bỏ ảnh,
  // trang giữ banner cũ (lớp ttv-co-banner bị gỡ). Số là vị trí Trâu Con theo chiều ngang (%).
  var BANNER_TAM = { "hat-ca": 52, "truyen-co-tich": 45, "van-mieu": 36, "ho-guom": 35, "ngu-phap": 26,
    "dinh-lang": 37, "lop-hoc": 33, "dong-lua": 35, "am-thuc": 22, "hue": 38, "cuoc-song": 38,
    "trien-lam": 48, "van-hoa": 42, "xe-buyt": 40, "hoi-an": 37, "kho-bau": 53, "kham-pha": 45 };
  function veBannerAnh(goc) {
    var ds = (goc || document).querySelectorAll("[data-ttv-banner]");
    for (var i = 0; i < ds.length; i++) (function (el) {
      var ten = el.getAttribute("data-ttv-banner");
      if (!Object.prototype.hasOwnProperty.call(BANNER_TAM, ten) || el.querySelector("img.ttv-banner-anh")) return;
      var duong = GOC_BO_MAU + "v1/banner/" + ten;
      var img = document.createElement("img");
      img.className = "ttv-banner-anh";
      img.alt = ""; img.setAttribute("aria-hidden", "true");
      img.width = 1536; img.height = 670; img.decoding = "async";
      try { img.fetchPriority = "high"; } catch (e) {}
      img.style.objectPosition = BANNER_TAM[ten] + "% 55%";
      img.addEventListener("error", function () { el.classList.remove("ttv-co-banner"); if (img.parentNode) img.parentNode.removeChild(img); });
      img.sizes = "100vw";
      img.srcset = duong + "-800.webp 800w, " + duong + ".webp 1536w";
      img.src = duong + ".webp";
      el.insertBefore(img, el.firstChild);
      el.classList.add("ttv-co-banner");
    })(ds[i]);
  }

  function khoiDong() {
    ngheNgonNguCong();
    ngheSoTay();
    var hienTai = gocHienTai();
    if (hienTai) ganMauGoc(document.documentElement, hienTai);

    trangTriCanh();
    veBannerAnh();

    if (!trongKhung && !document.querySelector("[data-ttv-khong-thanh]")) {
      thanh = veThanh();
      document.body.insertBefore(thanh, document.body.firstChild);
      var dangChon = thanh.querySelector('[aria-current="page"]');
      if (dangChon) {
        // Cuộn hàng tab tới góc đang mở (không cuộn trang). Hàng hẹp (điện thoại)
        // thì đặt tab ở mép trái cho khỏi bị mờ/cắt; hàng rộng thì đặt giữa.
        var cuonToiTab = function () {
          try {
            var hang = dangChon.closest("ul"), o = dangChon.parentNode;
            var trai = o.offsetLeft - hang.offsetLeft;
            hang.scrollLeft = hang.clientWidth < 500 ? trai - 4 : trai - (hang.clientWidth - o.offsetWidth) / 2;
          } catch (e) {}
        };
        cuonToiTab();
        // Phông tải xong làm tab rộng ra: cuộn lại cho đúng.
        try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(cuonToiTab); } catch (e) {}
      }
    }
    chan = veChan();
    boQua = taoBoQua();
    capNhatChu();
    ganBieuTuong(document);

    if (hienTai) baoVeGocHoc(hienTai);

    if (trongKhung) {
      var gui = function () {
        try {
          window.parent.postMessage({
            loai: "ttv-trang",
            id: hienTai ? hienTai.id : null,
            tieuDe: document.title
          }, "*");
        } catch (e) {}
      };
      if (document.readyState === "complete") gui();
      else window.addEventListener("load", gui);
    }
  }

  // ------------------------------------------------------------------
  // GIỌNG ĐỌC (từ 17-11-2026): tạm dùng giọng máy của thiết bị (speechSynthesis)
  // cho tới khi có tệp thu âm chuẩn. TTV.phat({tep, chu}) phát tệp nếu có, không có
  // hoặc lỗi thì đọc "chu" bằng giọng máy. Luôn gọi sau khi người học chạm (iPad chặn tự phát).
  // ------------------------------------------------------------------
  // Tên chữ cái đọc theo âm (quy tắc 5): đưa cho giọng máy chữ "bờ", không phải "b" (máy sẽ đọc "bê").
  var TEN_CHU_CAI = {
    "a": "a", "ă": "á", "â": "ớ", "b": "bờ", "c": "cờ", "d": "dờ", "đ": "đờ", "e": "e", "ê": "ê",
    "g": "gờ", "h": "hờ", "i": "i", "k": "ca", "l": "lờ", "m": "mờ", "n": "nờ", "o": "o", "ô": "ô",
    "ơ": "ơ", "p": "pờ", "q": "quờ", "r": "rờ", "s": "sờ", "t": "tờ", "u": "u", "ư": "ư", "v": "vờ",
    "x": "xờ", "y": "i dài",
    "ch": "chờ", "gh": "gờ", "gi": "giờ", "kh": "khờ", "ng": "ngờ", "ngh": "ngờ", "nh": "nhờ",
    "ph": "phờ", "qu": "quờ", "th": "thờ", "tr": "trờ"
  };
  var CHU_GIONG = {
    vi: { thieu: "Máy của bạn chưa có giọng đọc tiếng Việt, nên Trâu Con chưa đọc được.", cach: "Cách cài:",
          ipad: "iPad, iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt.",
          android: "Android: Cài đặt → Ngôn ngữ → Chuyển văn bản thành giọng nói → Google → cài Tiếng Việt.",
          mac: "iMac, MacBook: Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng → Tiếng Việt (Linh).",
          windows: "Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → Tiếng Việt.",
          dong: "Đã hiểu" },
    en: { thieu: "Your device does not have a Vietnamese voice yet, so Trâu Con cannot read aloud.", cach: "How to add one:",
          ipad: "iPad, iPhone: Settings → Accessibility → Spoken Content → Voices → Vietnamese.",
          android: "Android: Settings → Languages → Text-to-speech → Google → install Vietnamese.",
          mac: "iMac, MacBook: System Settings → Accessibility → Spoken Content → System voice → Manage Voices → Vietnamese (Linh).",
          windows: "Windows: Settings → Time & language → Speech → Add voices → Vietnamese.",
          dong: "Got it" }
  };
  var giongViet = null, daBaoThieu = false, amDangPhat = null;
  function timGiongViet() {
    try {
      if (!window.speechSynthesis) return null;
      var ds = window.speechSynthesis.getVoices() || [], tot = null;
      for (var i = 0; i < ds.length; i++) {
        var l = (ds[i].lang || "").toLowerCase().replace("_", "-");
        if (l === "vi-vn" || l === "vi") { if (!tot || (ds[i].localService && !tot.localService)) tot = ds[i]; }
      }
      return tot;
    } catch (e) { return null; }
  }
  // Trả Promise<boolean>: thiết bị có giọng tiếng Việt không (danh sách giọng nạp chậm trên vài máy)
  function coGiongViet() {
    return new Promise(function (xong) {
      giongViet = timGiongViet();
      if (giongViet || !window.speechSynthesis) { xong(!!giongViet); return; }
      var daXong = false;
      var thu = function () { if (daXong) return; giongViet = timGiongViet(); if (giongViet) { daXong = true; xong(true); } };
      try { window.speechSynthesis.addEventListener("voiceschanged", thu); } catch (e) {}
      setTimeout(function () { if (!daXong) { daXong = true; giongViet = timGiongViet(); xong(!!giongViet); } }, 1500);
    });
  }
  function baoThieuGiong() {
    if (daBaoThieu || !document.body) return;
    daBaoThieu = true;
    var c = CHU_GIONG[ngonNgu] || CHU_GIONG.vi;
    var hop = tao("div", "ttv-bao-giong");
    hop.setAttribute("role", "alertdialog");
    hop.setAttribute("aria-live", "polite");
    hop.lang = ngonNgu;
    hop.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483646;max-width:560px;margin:0 auto;box-sizing:border-box;background:var(--ttv-the,#FFFFFF);color:var(--ttv-chu,#003060);border:2px solid var(--ttv-vien,#F3E9D6);border-bottom:6px solid var(--ttv-sao,#F0B050);border-radius:24px;padding:16px 18px;font-family:var(--ttv-phong,sans-serif);font-size:15px;line-height:1.45";
    hop.appendChild(tao("p", "", c.thieu)).style.cssText = "margin:0 0 6px;font-weight:800";
    hop.appendChild(tao("p", "", c.cach)).style.margin = "0";
    var ul = tao("ul");
    ul.style.cssText = "margin:4px 0 10px;padding-left:20px";
    [c.ipad, c.mac, c.android, c.windows].forEach(function (t) { ul.appendChild(tao("li", "", t)); });
    hop.appendChild(ul);
    var nut = tao("button", "ttv-nut-phu", c.dong);
    nut.type = "button";
    nut.addEventListener("click", function () { if (hop.parentNode) hop.parentNode.removeChild(hop); });
    hop.appendChild(nut);
    document.body.appendChild(hop);
  }
  // uMoKhoa: câu rỗng mở khoá giọng máy ở cú chạm đầu (xem moKhoaGiong). Không huỷ câu này ngay trước
  // một câu thật: trên iPad, cancel() rồi speak() liền nhau thì câu thật hay bị nuốt mất (không ra tiếng).
  var uMoKhoa = null;
  function dungDoc() {
    try {
      var S = window.speechSynthesis;
      if (S && !uMoKhoa && (S.speaking || S.pending)) S.cancel();
    } catch (e) {}
    if (amDangPhat) { try { amDangPhat.pause(); } catch (e) {} amDangPhat = null; }
  }
  // Giọng máy tiếng Anh (lời hướng dẫn, giải nghĩa cho người mới học). Không có thì im lặng, không báo.
  // Chọn giọng NỮ, rõ, tự nhiên (CVCEC 04-12-2026: trước đây máy Apple chọn trúng giọng "Albert" – giọng vui,
  // khàn, nghe như bị bóp nghẹt – vì đó là giọng en-US đầu tiên trong danh sách). Bỏ các giọng vui/hiệu ứng.
  var GIONG_ANH_TOT = ["Samantha", "Ava", "Allison", "Susan", "Zoe", "Karen", "Moira", "Tessa", "Serena", "Kate", "Fiona", "Victoria",
    "Google US English", "Google UK English Female", "Microsoft Aria", "Microsoft Jenny", "Microsoft Zira", "Microsoft Libby", "Microsoft Sonia"];
  var GIONG_ANH_BO = /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|pipe|junior|ralph|fred|kathy|grandma|grandpa|rocko|eddy|reed|sandy|shelley|flo|\bmale\b|david|mark|daniel|alex|aaron|arthur|gordon|oliver|rishi|tom/i;
  function timGiongAnh() {
    try {
      if (!window.speechSynthesis) return null;
      var ds = window.speechSynthesis.getVoices() || [], en = [], i, j;
      for (i = 0; i < ds.length; i++) if ((ds[i].lang || "").toLowerCase().indexOf("en") === 0) en.push(ds[i]);
      if (!en.length) return null;
      for (j = 0; j < GIONG_ANH_TOT.length; j++)
        for (i = 0; i < en.length; i++) if (en[i].name.indexOf(GIONG_ANH_TOT[j]) === 0) return en[i];
      var tot = null;
      for (i = 0; i < en.length; i++) {
        if (GIONG_ANH_BO.test(en[i].name)) continue;
        var l = en[i].lang.toLowerCase().replace("_", "-");
        if (!tot || (/female/i.test(en[i].name) && !/female/i.test(tot.name)) || (l === "en-us" && tot.lang.toLowerCase().replace("_", "-") !== "en-us")) tot = en[i];
      }
      return tot;   // không có giọng hợp thì để máy tự chọn theo lang "en-US" (không gán giọng vui)
    } catch (e) { return null; }
  }
  function docTiengAnh(chu, tuyChon) {
    return new Promise(function (xong) {
      try {
        if (!window.speechSynthesis) { xong(false); return; }
        dungDoc();
        var u = new SpeechSynthesisUtterance(chu);
        u.lang = "en-US";
        var g = timGiongAnh(); if (g) u.voice = g;
        u.rate = typeof tuyChon.toc === "number" ? tuyChon.toc : 0.9;
        u.onend = function () { xong(true); };
        u.onerror = function () { xong(false); };
        window.speechSynthesis.speak(u);
      } catch (e) { xong(false); }
    });
  }
  // Đọc chữ bằng giọng máy. tuyChon: { toc: 0.85 (chậm, hiền), baoThieu: true, ngonNgu: "vi" | "en" }
  // Mặc định tiếng Việt. Trả Promise<boolean>: true khi đọc xong, false khi không đọc được.
  function docChu(chu, tuyChon) {
    tuyChon = tuyChon || {};
    chu = String(chu == null ? "" : chu).normalize("NFC").trim();
    if (!chu) return Promise.resolve(false);
    if (tuyChon.ngonNgu === "en") return docTiengAnh(chu, tuyChon);
    if (!window.speechSynthesis) { if (tuyChon.baoThieu !== false) baoThieuGiong(); return Promise.resolve(false); }
    // Đọc NGAY trong cú chạm (iPad chặn giọng máy nếu speak() chạy sau khi chờ). Danh sách giọng có khi
    // còn rỗng (iPad, trong khung iframe): vẫn đọc với lang "vi-VN", máy tự chọn giọng Việt nếu đã cài.
    var ds = [];
    try { ds = window.speechSynthesis.getVoices() || []; } catch (e) {}
    if (!giongViet) giongViet = timGiongViet();
    if (giongViet || !ds.length) return docGiongViet(chu, tuyChon);
    return coGiongViet().then(function (co) {
      if (!co) { if (tuyChon.baoThieu !== false) baoThieuGiong(); return false; }
      return docGiongViet(chu, tuyChon);
    });
  }
  function docGiongViet(chu, tuyChon) {
    return new Promise(function (xong) {
      var daXong = false, batDau = false;
      var ket = function (ok) { if (!daXong) { daXong = true; xong(ok); } };
      try {
        dungDoc();
        var u = new SpeechSynthesisUtterance(chu);
        u.lang = "vi-VN";
        if (giongViet) u.voice = giongViet;
        u.rate = typeof tuyChon.toc === "number" ? tuyChon.toc : 0.85;
        u.onstart = function () { batDau = true; };
        u.onend = function () { ket(true); };
        u.onerror = function () { ket(false); };
        window.speechSynthesis.speak(u);
        // Máy không đọc mà cũng không báo lỗi (hay gặp trên iPad): không để vòng đọc nhiều câu bị treo.
        setTimeout(function () { if (!batDau && !window.speechSynthesis.speaking) ket(false); }, 2500);
        setTimeout(function () { ket(batDau); }, 4000 + chu.length * 250);
      } catch (e) { ket(false); }
    });
  }
  // Phát tệp giọng chuẩn nếu có; không có hoặc lỗi thì đọc bằng giọng máy.
  // muc: { tep: "đường dẫn .mp3" (không bắt buộc), chu: "chữ để giọng máy đọc" }
  function phat(muc, tuyChon) {
    muc = typeof muc === "string" ? { chu: muc } : (muc || {});
    if (!muc.tep) return docChu(muc.chu, tuyChon);
    return new Promise(function (xong) {
      dungDoc();
      var am = new Audio(muc.tep);
      amDangPhat = am;
      var duPhong = function () { if (amDangPhat === am) amDangPhat = null; docChu(muc.chu, tuyChon).then(xong); };
      am.onended = function () { if (amDangPhat === am) amDangPhat = null; xong(true); };
      am.onerror = duPhong;
      var p = am.play();
      if (p && p.catch) p.catch(duPhong);
    });
  }
  // iPad/iPhone chỉ cho giọng máy đọc khi lần đọc đầu tiên bắt đầu từ một cú chạm. Bộ mẫu tự "mở khoá"
  // ở cú chạm đầu tiên của trang (một câu rỗng, âm lượng 0), để lời đọc sau đó (ví dụ theo phụ đề phim) không bị chặn.
  var daMoKhoaGiong = false;
  function moKhoaGiong() {
    if (daMoKhoaGiong) return;
    daMoKhoaGiong = true;
    try {
      if (!window.speechSynthesis || window.speechSynthesis.speaking) return;
      var u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      uMoKhoa = u;
      u.onend = u.onerror = function () { if (uMoKhoa === u) uMoKhoa = null; };
      setTimeout(function () { if (uMoKhoa === u) uMoKhoa = null; }, 1500);
      window.speechSynthesis.speak(u);
      try { giongViet = giongViet || timGiongViet(); } catch (e) {}
    } catch (e) {}
  }
  // Trên màn cảm ứng, chỉ pointerup / touchend / click được tính là "người dùng chạm" (pointerdown thì không).
  var SU_KIEN_MO_KHOA = ["pointerup", "touchend", "click", "keydown"];
  function moKhoaLanDau() {
    SU_KIEN_MO_KHOA.forEach(function (ev) { try { document.removeEventListener(ev, moKhoaLanDau, true); } catch (e) {} });
    moKhoaGiong();
  }
  try {
    SU_KIEN_MO_KHOA.forEach(function (ev) { document.addEventListener(ev, moKhoaLanDau, { capture: true, passive: true }); });
  } catch (e) {}
  // Nạp sẵn danh sách giọng để lần chạm đầu tiên đã biết máy có giọng Việt hay chưa.
  try {
    if (window.speechSynthesis) {
      giongViet = timGiongViet();
      window.speechSynthesis.addEventListener("voiceschanged", function () { giongViet = timGiongViet() || giongViet; });
    }
  } catch (e) {}
  function tenChuCai(chu) {
    var k = String(chu || "").normalize("NFC").toLowerCase();
    return Object.prototype.hasOwnProperty.call(TEN_CHU_CAI, k) ? TEN_CHU_CAI[k] : k;
  }

  // ------------------------------------------------------------------
  // GHI KẾT QUẢ HỌC (từ 17-11-2026): góc học gọi TTV.ghiKetQua(...) khi người học chơi xong
  // một trò. Bộ mẫu gửi kết quả lên cổng (chỉ tới vietclass.cvcec.org); cổng ghi vào tài khoản
  // của người học (Firebase). Khách học thử hoặc trang không nằm trong cổng: không gửi gì.
  // Không tạo khoá localStorage nào ở trang góc học.
  // ------------------------------------------------------------------
  function maSach(s, toiDa) {
    s = String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return s.slice(0, toiDa);
  }
  function soNguyen(v, tu, den) {
    v = Math.round(Number(v));
    if (!isFinite(v)) v = tu;
    return Math.max(tu, Math.min(den, v));
  }
  // KẾT QUẢ TỪNG CÂU (từ 26-11-2026, không bắt buộc): kq.cau = [{ ma, tu, dung, mang, loi }, …]
  // để Góc học tập phân tích từ vựng, ngữ pháp, chính tả… Xem README, mục "Ghi kết quả từng câu".
  //   ma  : mã câu trong dữ liệu bài (bỏ trống thì lấy từ tu)
  //   tu  : từ/cụm từ ĐÍCH lấy từ dữ liệu bài (tối đa 30 ký tự). KHÔNG BAO GIỜ đưa chữ người học gõ vào đây.
  //   dung: true/false
  //   mang: một mã trong MANG_CAU; loi: một mã trong LOI_CAU (chỉ khi sai), có thể lấy từ TTV.loaiLoi()
  var MANG_CAU = ["am-chu", "tu-vung", "ngu-phap", "doc-hieu", "nghe-hieu", "viet", "van-hoa", "noi"];
  var LOI_CAU = ["dau-thanh", "dau-chu", "chinh-ta", "am-van", "nghia", "trat-tu", "ngu-phap", "khac"];
  var TOI_DA_CAU = 40;
  function lamSachCau(ds) {
    if (!ds || typeof ds.length !== "number") return null;
    var kq = [];
    for (var i = 0; i < ds.length && kq.length < TOI_DA_CAU; i++) {
      var c = ds[i] || {}, tu = null;
      if (c.tu != null) {
        tu = String(c.tu).normalize("NFC").replace(/\s+/g, " ").trim().slice(0, 30);
        if (!tu) tu = null;
      }
      var ma = maSach(c.ma != null && c.ma !== "" ? c.ma : tu, 40);
      if (!ma) continue;
      var m = { ma: ma, dung: c.dung === true };
      if (tu) m.tu = tu;
      if (MANG_CAU.indexOf(c.mang) >= 0) m.mang = c.mang;
      if (!m.dung && LOI_CAU.indexOf(c.loi) >= 0) m.loi = c.loi;
      kq.push(m);
    }
    return kq.length ? kq : null;
  }
  // Đoán loại lỗi khi so đáp án với câu trả lời (chữ): "dau-thanh" (chỉ sai dấu thanh),
  // "dau-chu" (sai dấu chữ ă â ê ô ơ ư đ), "trat-tu" (đủ từ nhưng sai thứ tự); không đoán được thì null.
  function chuanChu(s) {
    return String(s == null ? "" : s).normalize("NFC").toLowerCase()
      .replace(/[.,!?;:"'“”‘’()…–-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function boThanh(s) { return s.normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC"); }
  function boHetDau(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function loaiLoi(dapAn, traLoi) {
    var a = chuanChu(dapAn), b = chuanChu(traLoi);
    if (!a || !b || a === b) return null;
    if (boThanh(a) === boThanh(b)) return "dau-thanh";
    if (boHetDau(a) === boHetDau(b)) return "dau-chu";
    var ta = a.split(" ").sort().join(" "), tb = b.split(" ").sort().join(" ");
    if (a.indexOf(" ") > 0 && ta === tb) return "trat-tu";
    return null;
  }

  // ------------------------------------------------------------------
  // MICRO CHO ĐỌC THƠ (07-12-2026, CVCEC – chị Trang: "có để micro ở phần đọc thơ nhé").
  // TTV.choMicro() → true/false: người học có được dùng micro không. CHỈ cổng trả lời câu này:
  //   cổng gửi micro: true trong "cvcec-cong-tra-loi" khi người học đã đăng nhập (không phải học thử) và
  //   không cần cha mẹ đồng ý theo nơi ở (canChaMeDongY của cổng), hoặc cha mẹ đã bật dongYMicro.
  //   Mở thẳng ngoài cổng, học thử, cổng chưa trả lời, cổng cũ không gửi cờ → false (an toàn cho trẻ).
  //   Biết câu trả lời (hoặc câu trả lời đổi) thì bộ mẫu phát sự kiện document "ttv-micro" (detail.choMicro).
  // TTV.nhanDang: nghe một câu / một khổ bằng nhận dạng giọng nói CỦA TRÌNH DUYỆT (Chrome/Edge gửi giọng tới
  //   Google, Safari tới Apple để đổi thành chữ). Bộ mẫu không ghi âm, không lưu, không gửi âm thanh hay chữ đi đâu.
  //   - hoTro(): trình duyệt có nhận dạng giọng nói không.
  //   - nghe({ soTieng, lienTuc, moiLuc }) → Promise<{ chu, cacCach }>; lỗi → { ma: "khong-cho" | "khong-ho-tro" |
  //     "not-allowed" | "no-speech" | "audio-capture" | "network" | "aborted" | "chung" }. Không có choMicro() thì
  //     từ chối ngay ("khong-cho"), không mở micro. lienTuc: true (đọc cả khổ) nghe tới khi gọi dung() hoặc hết giờ.
  //   - dung(): ngừng nghe và chấm phần đã nghe được; huy(): bỏ lượt nghe.
  //   - cham(mau, nghe) → { diem (0–100, tỉ lệ tiếng đúng), dung, tong, tieng: [{ chu, kq: "dung"|"sai"|"thieu" }] }.
  //     So sánh sau khi chuẩn hoá NFC, chữ thường, bỏ dấu câu; "hoà" và "hòa" là một; số máy viết ("6") đổi ra chữ.
  //     nghe là chuỗi hoặc mảng các cách máy nghe (lấy cách được điểm cao nhất).
  //   - tachTieng(cau) → mảng tiếng đã chuẩn hoá.
  // ------------------------------------------------------------------
  var microCong = false;
  function choMicro() { return trongKhung && cheDoHoc === "hoc" && microCong === true; }
  function datMicroCong(co) {
    co = co === true;
    var cu = microCong; microCong = co;
    if (!co) huyNghe();
    if (cu !== co || !daBaoMicro) {
      daBaoMicro = true;
      try { document.dispatchEvent(new CustomEvent("ttv-micro", { detail: { choMicro: choMicro() } })); } catch (e) {}
    }
  }
  var daBaoMicro = false;

  var DAU_THANH_ND = { "̀": "2", "́": "1", "̃": "4", "̉": "3", "̣": "5" };
  var SO_ND = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
  function soRaChuND(n) {
    n = parseInt(n, 10);
    if (isNaN(n) || n < 0 || n > 99) return null;
    if (n < 10) return SO_ND[n];
    var ch = Math.floor(n / 10), dv = n % 10;
    var s = n < 20 ? "mười" : SO_ND[ch] + " mươi";
    if (dv === 1 && n > 20) s += " mốt"; else if (dv === 4 && n > 20) s += " tư"; else if (dv === 5) s += " lăm"; else if (dv) s += " " + SO_ND[dv];
    return s;
  }
  var BO_DAU_CAU = (function () {
    try { return new RegExp("[^\\p{L}\\p{N}\\s]", "gu"); } catch (e) { return /[.,!?;:"'“”‘’«»()\[\]{}…–—\-\/\\*#@&%+=<>|~^_`]/g; }
  })();
  function tachTiengND(cau) {
    var s = String(cau == null ? "" : cau).normalize("NFC").toLowerCase()
      .replace(/\d+/g, function (so) { var c = soRaChuND(so); return " " + (c || so) + " "; })
      .replace(BO_DAU_CAU, " ");
    return s.split(/\s+/).filter(Boolean);
  }
  // Khoá so sánh một tiếng: phần chữ (không dấu thanh) + dấu thanh, để "hoà" và "hòa" trùng nhau
  function khoaTieng(t) {
    var d = String(t).normalize("NFD"), thanh = "0", goc = "";
    for (var i = 0; i < d.length; i++) { var c = d.charAt(i); if (DAU_THANH_ND[c]) thanh = DAU_THANH_ND[c]; else goc += c; }
    return goc.normalize("NFC") + thanh;
  }
  function chamMot(mau, nghe) {
    var a = tachTiengND(mau), b = tachTiengND(nghe);
    var ka = a.map(khoaTieng), kb = b.map(khoaTieng), n = a.length, m = b.length, i, j;
    var D = [];
    for (i = 0; i <= n; i++) { D.push([]); for (j = 0; j <= m; j++) D[i].push(i === 0 ? j : j === 0 ? i : 0); }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++)
      D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (ka[i - 1] === kb[j - 1] ? 0 : 1));
    var kq = new Array(n);
    i = n; j = m;
    while (i > 0) {
      if (j > 0 && D[i][j] === D[i - 1][j - 1] + (ka[i - 1] === kb[j - 1] ? 0 : 1)) { kq[i - 1] = ka[i - 1] === kb[j - 1] ? "dung" : "sai"; i--; j--; }
      else if (D[i][j] === D[i - 1][j] + 1) { kq[i - 1] = "thieu"; i--; }
      else j--;
    }
    var dung = 0, tieng = [];
    for (i = 0; i < n; i++) { if (kq[i] === "dung") dung++; tieng.push({ chu: a[i], kq: kq[i] }); }
    return { diem: n ? Math.round(dung / n * 100) : 0, dung: dung, tong: n, tieng: tieng, nghe: String(nghe == null ? "" : nghe) };
  }
  function chamDoc(mau, nghe) {
    var ds = Object.prototype.toString.call(nghe) === "[object Array]" ? nghe : [nghe];
    var tot = null;
    for (var i = 0; i < ds.length; i++) { var k = chamMot(mau, ds[i]); if (!tot || k.dung > tot.dung) tot = k; }
    return tot || chamMot(mau, "");
  }

  var dangNghe = null; // { r, xong, loi, ds, tam, coLoi, hen }
  function mayNhanDang() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  function huyNghe() {
    var g = dangNghe; if (!g) return;
    g.huy = true;
    try { g.r.abort(); } catch (e) {}
  }
  function dungNghe() {
    var g = dangNghe; if (!g) return;
    try { g.r.stop(); } catch (e) {}
  }
  function ngheNhanDang(tuyChon) {
    tuyChon = tuyChon || {};
    if (!choMicro()) return Promise.reject({ ma: "khong-cho" });
    var May = mayNhanDang();
    if (!May) return Promise.reject({ ma: "khong-ho-tro" });
    huyNghe();
    return new Promise(function (xong, loi) {
      var r;
      try { r = new May(); } catch (e) { loi({ ma: "chung" }); return; }
      var lienTuc = tuyChon.lienTuc === true;
      var soTieng = soNguyen(tuyChon.soTieng || 10, 1, 400);
      r.lang = "vi-VN";
      r.interimResults = true;
      r.maxAlternatives = lienTuc ? 1 : 5;
      r.continuous = lienTuc;
      var g = { r: r, ds: [], tam: "", coLoi: null, huy: false, hen: 0 };
      dangNghe = g;
      g.hen = setTimeout(function () { try { r.stop(); } catch (e) {} }, Math.min(lienTuc ? 120000 : 20000, 5000 + soTieng * 900));
      r.onresult = function (ev) {
        var tam = "", i, j;
        for (i = ev.resultIndex; i < ev.results.length; i++) {
          var kq = ev.results[i];
          if (kq.isFinal) {
            if (lienTuc) g.ds.push(kq[0].transcript);
            else for (j = 0; j < kq.length; j++) g.ds.push(kq[j].transcript);
          } else tam += kq[0].transcript;
        }
        g.tam = tam;
        if (typeof tuyChon.moiLuc === "function") {
          try { tuyChon.moiLuc(lienTuc ? (g.ds.join(" ") + " " + tam).trim() : (tam || g.ds[0] || "")); } catch (e) {}
        }
      };
      r.onerror = function (ev) { g.coLoi = (ev && ev.error) || "chung"; };
      r.onend = function () {
        clearTimeout(g.hen);
        if (dangNghe === g) dangNghe = null;
        if (g.daXong) return;
        g.daXong = true;
        if (g.huy) { loi({ ma: "aborted" }); return; }
        var cacCach = lienTuc ? (g.ds.length || g.tam ? [(g.ds.join(" ") + " " + g.tam).trim()] : []) : g.ds.slice();
        if (!cacCach.length && g.tam) cacCach.push(g.tam);
        if (cacCach.length) { xong({ chu: cacCach[0], cacCach: cacCach }); return; }
        var ma = g.coLoi || "no-speech";
        if (["not-allowed", "service-not-allowed"].indexOf(ma) >= 0) ma = "not-allowed";
        else if (["no-speech", "audio-capture", "network", "aborted"].indexOf(ma) < 0) ma = "chung";
        loi({ ma: ma });
      };
      try { r.start(); } catch (e) { clearTimeout(g.hen); if (dangNghe === g) dangNghe = null; loi({ ma: "chung" }); }
    });
  }
  window.addEventListener("pagehide", huyNghe);

  // kq: { bai, hoatDong, soTroChoi, diem, diemToiDa, sao (0–3), thoiGianGiay, xong (true khi chơi hết trò), cau (không bắt buộc) }
  function ghiKetQua(kq) {
    kq = kq || {};
    var muc = gocHienTai();
    if (!muc || !trongKhung || cheDoHoc !== "hoc") return false;
    var bai = maSach(kq.bai, 40), hd = maSach(kq.hoatDong, 40);
    if (!bai || !hd) return false;
    var diemToiDa = soNguyen(kq.diemToiDa, 0, 1000);
    var tin = {
      loai: "ttv-ket-qua",
      chuongTrinh: muc.id,
      bai: bai,
      hoatDong: hd,
      soTroChoi: soNguyen(kq.soTroChoi || 1, 1, 50),
      diemToiDa: diemToiDa,
      diem: soNguyen(kq.diem, 0, diemToiDa),
      sao: soNguyen(kq.sao, 0, 3),
      thoiGianGiay: soNguyen(kq.thoiGianGiay, 0, 7200),
      ketQua: kq.xong === false ? "chua-xong" : "hoan-thanh"
    };
    var cau = lamSachCau(kq.cau);
    if (cau) tin.cau = cau;
    try { window.parent.postMessage(tin, CONG); return true; } catch (e) { return false; }
  }

  window.TTV = {
    __daChay: true,
    giong: { coGiongViet: coGiongViet, doc: docChu, phat: phat, dung: dungDoc, tenChuCai: tenChuCai, moKhoa: moKhoaGiong },
    phat: phat,           // TTV.phat({ tep, chu }) – như README; TTV.giong.phat là cùng một hàm
    ghiKetQua: ghiKetQua,
    // Micro cho đọc thơ (07-12-2026): TTV.choMicro() do cổng trả lời; TTV.nhanDang nghe – chấm bằng nhận dạng của trình duyệt
    choMicro: choMicro,
    nhanDang: { hoTro: function () { return !!mayNhanDang(); }, nghe: ngheNhanDang, dung: dungNghe, huy: huyNghe, cham: chamDoc, tachTieng: tachTiengND },
    loaiLoi: loaiLoi,
    danhSach: TTV_DANH_SACH,
    banQuyen: TTV_BAN_QUYEN,
    goc: function (id) {
      for (var i = 0; i < TTV_DANH_SACH.length; i++) if (TTV_DANH_SACH[i].id === id) return TTV_DANH_SACH[i];
      return null;
    },
    gocHienTai: gocHienTai,
    anh: anh,
    ngonNgu: function () { return ngonNgu; },
    datNgonNgu: datNgonNgu,
    taoTheGoc: taoTheGoc,
    gocCungNhom: gocCungNhom,   // TTV.gocCungNhom(id, cua) – ba con đường (30-11-2026)
    moSoTay: moSoTay,           // TTV.moSoTay(id) – mở thẻ #goc-<id> của Guide book
    moHuongDan: moHuongDan,     // TTV.moHuongDan(the) – mở thẻ #<the> bất kỳ của Guide book (01-12-2026)
    // Học thử: góc học một trang gọi trước khi mở một bài. Trả false (và mời đăng nhập) nếu khách mở bài khác bài thử.
    cheDoHoc: function () { return cheDoHoc; },
    // Đường tới trang đăng nhập (ky = true: mở thẳng phần Đăng ký), xong thì quay về góc học này trên cổng
    duongDangNhap: function (ky) {
      var muc = gocHienTai();
      var ve = encodeURIComponent("/#" + (muc ? muc.id : ""));
      return CONG + "/dang-nhap/?" + (ky ? "che-do=ky&" : "") + "ve=" + ve;
    },
    choPhepBai: function (maBai) {
      if (cheDoHoc !== "thu") return true;
      if (baiThu && maBai === baiThu) return true;
      var muc = gocHienTai(); if (muc) khoaGocHoc(muc, "thu");
      return false;
    },
    trangTriCanh: trangTriCanh,
    veBannerAnh: veBannerAnh,       // TTV.veBannerAnh() – chèn ảnh cho [data-ttv-banner]
    bieuTuong: bieuTuong,
    // Phản hồi theo loại lỗi (29-11-2026, D5): TTV.goiYLoi(TTV.loaiLoi(dapAn, traLoi)) → câu gợi ý ngắn,
    // nói về bài làm, không nói về con người (Hattie & Timperley, 2007). Không có loại lỗi → "Thử lại nhé".
    goiYLoi: function (loai, nn) {
      var en = (nn || ngonNgu) === "en";
      var G = {
        "dau-thanh": ["Gần đúng rồi! Các bạn chú ý dấu thanh nhé.", "Almost! Check the tone mark."],
        "dau-chu": ["Gần đúng rồi! Các bạn chú ý dấu của chữ (ă, â, ê, ô, ơ, ư, đ) nhé.", "Almost! Check the letter marks (ă, â, ê, ô, ơ, ư, đ)."],
        "trat-tu": ["Đủ từ rồi! Các bạn thử đổi thứ tự các từ nhé.", "All the words are there! Try a different word order."]
      };
      var g = G[loai];
      return g ? g[en ? 1 : 0] : (en ? "Try again!" : "Thử lại nhé");
    },           // TTV.bieuTuong("loa") → chuỗi <svg>
    ganBieuTuong: ganBieuTuong      // gắn lại cho phần trang vẽ sau (ví dụ màn chơi mới)
  };

  if (document.body) khoiDong();
  else document.addEventListener("DOMContentLoaded", khoiDong);
})();
