// =========================================================
// GAME "THÁM TỬ HÌNH HỌC" (chương 4, 5, 7, 9, 10 và màn parabol chương 6)
//
// Ý tưởng: mỗi câu là một "hồ sơ vụ án". Hình vẽ là hiện trường, chỗ tô cam
// có dấu "?" là manh mối cần tìm. Kính lúp 🔍 lượn trên hình.
// Trả lời ĐÚNG thì đóng dấu xanh "ĐÃ PHÁ ÁN", SAI thì dấu đỏ "CHƯA PHÁ ĐƯỢC".
//
// Hình vẽ lấy từ trường "hinh" của câu hỏi, vẽ bằng hàm veHinh() trong js/ve-hinh.js.
// Câu không có "hinh" thì hiện một tấm thẻ có biểu tượng chương.
//
// Cách dùng giống mọi game:
//   batDauThamTuHinh(thongTin, danhSachCau, khung, khiXong)
// =========================================================

function batDauThamTuHinh(thongTin, danhSachCau, khung, khiXong) {
  var canh =
    '<div class="ho-so">' +
      '<span class="nhan-ho-so" id="nhan-ho-so">🗂️ Hồ sơ số 1</span>' +
      '<div class="hien-truong" id="hien-truong"></div>' +
      '<span class="kinh-lup" aria-hidden="true">🔍</span>' +
      '<span class="con-dau an" id="con-dau"></span>' +
    '</div>';

  chayBoCauHoi(thongTin, danhSachCau, khung, khiXong, {
    canh: canh,
    chuDung: "Chính xác! Vụ án đã được phá 🕵️",
    chuSai: "Chưa đúng, manh mối chưa khớp.",

    // Câu mới: mở hồ sơ mới, vẽ hình của câu
    khiHienCau: function (cau, soThuTu) {
      document.getElementById("nhan-ho-so").textContent = "🗂️ Hồ sơ số " + (soThuTu + 1);
      var hienTruong = document.getElementById("hien-truong");
      if (cau.hinh) {
        hienTruong.innerHTML = veHinh(cau.hinh);
      } else {
        // Không có hình: tấm thẻ có biểu tượng chương và dấu hỏi to
        hienTruong.innerHTML =
          '<div class="the-bi-an"><span>' + thongTin.chuong.bieuTuong + '</span><b>?</b></div>';
      }
      hienTruong.classList.remove("da-pha", "chua-pha");
      document.getElementById("con-dau").classList.add("an");
    },

    // Đóng dấu lên hồ sơ
    khiTraLoi: function (dung) {
      var conDau = document.getElementById("con-dau");
      conDau.textContent = dung ? "ĐÃ PHÁ ÁN ✔" : "CHƯA PHÁ ĐƯỢC";
      conDau.className = "con-dau " + (dung ? "dau-xanh" : "dau-do");
      document.getElementById("hien-truong").classList.add(dung ? "da-pha" : "chua-pha");
    }
  });
}
