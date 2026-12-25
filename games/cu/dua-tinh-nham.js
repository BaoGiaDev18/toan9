// =========================================================
// GAME "ĐUA TÍNH NHẨM" (chương 2, 3, 6: bất phương trình, căn, phương trình bậc hai)
//
// Ý tưởng: Vịt chạy trên đường đua tới vạch đích 🏁.
// Mỗi câu có đồng hồ đếm ngược. Trả lời ĐÚNG thì vịt chạy lên một đoạn,
// đúng liền nhiều câu thì có "chuỗi lửa" 🔥. Hết giờ hoặc SAI thì vịt đứng yên.
//
// Cách dùng giống mọi game:
//   batDauDuaTinhNham(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var GIAY_MOI_CAU = 45;   // mỗi câu được nghĩ 45 giây

function batDauDuaTinhNham(thongTin, danhSachCau, khung, khiXong) {
  var soCau = danhSachCau.length;
  var soDung = 0;      // để biết vịt đã chạy được bao xa
  var chuoi = 0;       // số câu đúng liên tiếp
  var dongHo = null;   // mã của setInterval, để dừng đồng hồ
  var conLai = 0;      // số giây còn lại của câu hiện tại

  // Cảnh: đường đua kính, vịt ở vạch xuất phát, cờ ở đích, đồng hồ bên dưới
  var canh =
    '<div class="duong-dua">' +
      '<div class="lan-dua">' +
        '<span class="vach-dich" aria-hidden="true">🏁</span>' +
        '<span class="xe-vit" id="xe-vit" aria-hidden="true">🦆</span>' +
      '</div>' +
      '<div class="hang-dong-ho">' +
        '<span class="dong-ho so" id="dong-ho">⏱ ' + GIAY_MOI_CAU + 's</span>' +
        '<div class="thanh thanh-gio"><div class="thanh-day" id="thanh-gio"></div></div>' +
        '<span class="chuoi-lua so" id="chuoi-lua"></span>' +
      '</div>' +
    '</div>';

  var boHoi = chayBoCauHoi(thongTin, danhSachCau, khung, function (dung, tong) {
    clearInterval(dongHo);   // xong màn thì tắt đồng hồ
    khiXong(dung, tong);
  }, {
    canh: canh,
    chuDung: "Chính xác! Vịt tăng tốc 💨",
    chuSai: "Chưa đúng, vịt khựng lại.",

    // Câu mới: đặt lại đồng hồ
    khiHienCau: function () {
      batDauDemNguoc();
    },

    khiTraLoi: function (dung) {
      clearInterval(dongHo);
      var xe = document.getElementById("xe-vit");
      if (dung) {
        soDung++;
        chuoi++;
        // Vịt chạy tới vị trí mới: đúng hết thì chạm vạch đích (88%)
        xe.style.left = (soDung / soCau * 88) + "%";
        xe.classList.remove("chay");
        void xe.offsetWidth;
        xe.classList.add("chay");
      } else {
        chuoi = 0;
        xe.classList.remove("chay");
        void xe.offsetWidth;
        xe.classList.add("khung-lai");
      }
      veChuoi();
    }
  });

  // Đếm ngược từ GIAY_MOI_CAU về 0
  function batDauDemNguoc() {
    clearInterval(dongHo);
    conLai = GIAY_MOI_CAU;
    document.getElementById("xe-vit").classList.remove("khung-lai");
    veDongHo();
    dongHo = setInterval(function () {
      // Người chơi đã rời trang (khung game bị xóa) thì tắt đồng hồ
      if (!document.getElementById("dong-ho")) {
        clearInterval(dongHo);
        return;
      }
      conLai--;
      veDongHo();
      if (conLai <= 0) {
        clearInterval(dongHo);
        boHoi.hetGio();
      }
    }, 1000);
  }

  function veDongHo() {
    var chu = document.getElementById("dong-ho");
    chu.textContent = "⏱ " + conLai + "s";
    chu.classList.toggle("gap", conLai <= 10);   // còn 10 giây thì đổi màu đỏ
    document.getElementById("thanh-gio").style.width = (conLai / GIAY_MOI_CAU * 100) + "%";
  }

  function veChuoi() {
    var chu = document.getElementById("chuoi-lua");
    chu.textContent = chuoi >= 2 ? "🔥 " + chuoi + " câu liền" : "";
    chu.classList.remove("nay-len");
    void chu.offsetWidth;
    if (chuoi >= 2) chu.classList.add("nay-len");
  }
}
