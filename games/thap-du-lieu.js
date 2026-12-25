// =========================================================
// GAME "XÂY THÁP DỮ LIỆU" (chương 7: tần số, bảng và biểu đồ)
//
// Ý tưởng: các khối số liệu mang đáp án rơi từ trên xuống.
// Di chuyển xe hứng 🛒 (chuột, phím ← →, hoặc nút) để hứng khối mang đáp án ĐÚNG.
// Hứng nhầm khối sai là trả lời sai! Khối rơi xuống đất thì lại rơi từ trên xuống.
// Mỗi câu đúng làm một cột của BIỂU ĐỒ phía sau cao thêm: chơi xong màn là
// bạn đã dựng được biểu đồ cột kết quả của chính mình.
//
// Tính năng theo màn:
//   Màn 2 trở đi: khối rơi nhanh hơn.
//   Màn 3 (đọc biểu đồ): gió thổi, khối lắc qua lắc lại khi rơi.
//   Màn 4 (ghép nhóm): xe hứng nhỏ lại, phải hứng thật chính xác.
//
// Cách dùng giống mọi game:
//   batDauThapDuLieu(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var MAU_KHOI = ["#4F63C9", "#E8732A", "#2B8F84", "#CC4C8A"];

function batDauThapDuLieu(thongTin, danhSachCau, khung, khiXong) {
  var viTri = thongTin.viTri;
  var tocRoi = viTri >= 1 ? 75 : 55;     // px / giây
  var coGio = viTri >= 2;
  var rongXe = viTri >= 3 ? 70 : 110;

  var cacKhoi = [];     // { vat, x, xGoc, y, cho, luaChon, conSong }
  var xe = { vat: null, x: 0, mucTieu: 0 };
  var daHung = false;
  var thoiGian = 0;
  var soCot = danhSachCau.length;
  var cauSo = 0;        // đang ở câu thứ mấy (để biết cột nào của biểu đồ cao lên)

  var tinhNang = viTri === 3 ? "Xe hứng nhỏ lại. Hứng thật chính xác nhé!" :
                 viTri === 2 ? "Có gió 🌬️: khối lắc qua lắc lại khi rơi." :
                 viTri === 1 ? "Khối rơi nhanh hơn." : "";

  // Biểu đồ cột phía sau: mỗi câu một cột
  var htmlCot = "";
  for (var i = 0; i < soCot; i++) htmlCot += '<div class="cot-bieu-do"><div class="cot-day" id="cot-' + i + '"></div><span>Câu ' + (i + 1) + '</span></div>';

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    ten: "Xây tháp dữ liệu",
    bieuTuong: "📊",
    huongDan: "Khối số liệu mang đáp án rơi xuống. Di chuyển xe 🛒 để <b>hứng khối mang đáp án đúng</b>, " +
              "và tránh khối sai! Mỗi câu đúng, biểu đồ cột phía sau cao thêm một cột.",
    tinhNangMoi: tinhNang,
    lopSan: "san-thap",
    canhNen: '<div class="bieu-do-nen">' + htmlCot + '</div>',
    dieuKhien: '<div class="hang-nut" style="justify-content:center">' +
                 '<button class="nut nut-vien" id="nut-trai" type="button">◀ Trái</button>' +
                 '<button class="nut nut-vien" id="nut-phai" type="button">Phải ▶</button>' +
               '</div>' +
               '<p class="chu-phu goi-y-dieu-khien"><span class="chi-phim">Di chuột trên sân, hoặc phím ← →, để di chuyển xe.</span><span class="chi-cham">Kéo ngón tay trên sân, hoặc bấm ◀ ▶, để di chuyển xe.</span></p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  xe.vat = tc.taoVat("xe-hung", '<span>' + anh3D("xe") + '</span>');
  xe.vat.style.width = rongXe + "px";
  xe.x = xe.mucTieu = tc.rong() / 2;

  tc.san.addEventListener("mousemove", function (suKien) {
    var khung = tc.san.getBoundingClientRect();
    xe.mucTieu = suKien.clientX - khung.left;
  });
  tc.san.addEventListener("touchmove", function (suKien) {
    var khung = tc.san.getBoundingClientRect();
    xe.mucTieu = suKien.touches[0].clientX - khung.left;
    suKien.preventDefault();
  }, { passive: false });
  function nhich(buoc) { xe.mucTieu = Math.max(rongXe / 2, Math.min(tc.rong() - rongXe / 2, xe.mucTieu + buoc)); }
  document.getElementById("nut-trai").addEventListener("click", function () { nhich(-tc.rong() / 4); });
  document.getElementById("nut-phai").addEventListener("click", function () { nhich(tc.rong() / 4); });
  tc.ganPhim(function (suKien) {
    if (suKien.key === "ArrowLeft") { suKien.preventDefault(); nhich(-tc.rong() / 8); }
    if (suKien.key === "ArrowRight") { suKien.preventDefault(); nhich(tc.rong() / 8); }
  });

  function batDauCau(cau, luaChon, soThuTu) {
    cauSo = soThuTu;
    cacKhoi.forEach(function (k) { k.vat.remove(); });
    cacKhoi = [];
    daHung = false;
    var rong = tc.rong();
    var cacLan = xaoTron([0, 1, 2, 3]);
    luaChon.forEach(function (lc, i) {
      var vat = tc.taoVat("khoi-so-lieu", hienPhanSo(lc.chu));
      vat.style.background = MAU_KHOI[i % 4];
      cacKhoi.push({ vat: vat, luaChon: lc, conSong: true, xGoc: rong * (cacLan[i] + 0.5) / 4,
                     y: -40 - i * 90, lech: Math.random() * 6 });
    });
  }

  function capNhat(dt) {
    thoiGian += dt;
    var cao = tc.cao();
    var yXe = cao - 34;

    // Xe trượt tới chỗ chuột
    xe.mucTieu = Math.max(rongXe / 2, Math.min(tc.rong() - rongXe / 2, xe.mucTieu));
    xe.x += (xe.mucTieu - xe.x) * Math.min(1, dt * 12);
    datViTri(xe.vat, xe.x, yXe, " rotate(" + (xe.mucTieu - xe.x) * 0.05 + "deg)");

    cacKhoi.forEach(function (k) {
      if (!k.conSong) return;
      if (!k.dungYen) k.y += tocRoi * dt;
      k.x = k.xGoc + (coGio ? Math.sin(thoiGian * 1.6 + k.lech) * 45 : 0);
      if (k.y > cao + 30) {
        if (k.boQua) { k.conSong = false; k.vat.remove(); return; }
        k.y = -40;            // rơi xuống đất: lại rơi từ trên xuống
      }
      datViTri(k.vat, k.x, k.y, coGio ? " rotate(" + Math.sin(thoiGian * 1.6 + k.lech) * 10 + "deg)" : "");

      // Khối chạm xe?
      if (tc.dangChoi() && !daHung && !k.boQua && Math.abs(k.y - (yXe - 24)) < 14 && Math.abs(k.x - xe.x) < rongXe / 2 + 10) {
        hung(k);
      }
    });
  }

  function hung(k) {
    daHung = true;
    k.conSong = false;
    k.vat.remove();
    tc.amThanh("bam");
    if (k.luaChon.dung) {
      tc.no(xe.x, tc.cao() - 50, "#9CCB7E", 1.2);
      xe.vat.classList.remove("vui");
      void xe.vat.offsetWidth;
      xe.vat.classList.add("vui");
      // Cột biểu đồ của câu này cao lên
      document.getElementById("cot-" + cauSo).style.height = (45 + Math.random() * 45) + "%";
      cacKhoi.forEach(function (x) { x.boQua = true; });
      tc.traLoi(true);
    } else {
      tc.no(xe.x, tc.cao() - 50, "#C93D52", 0.9);
      tc.chuBay(xe.x, tc.cao() - 90, "Hứng nhầm!", "chu-trang");
      cacKhoi.forEach(function (x) {
        x.dungYen = true;
        if (x.luaChon.dung) {
          x.vat.classList.add("khoi-dung");
          if (x.y < 20 || x.y > tc.cao() - 80) x.y = tc.cao() / 2;
        }
      });
      tc.traLoi(false, "Hứng nhầm khối rồi!");
    }
  }
}
