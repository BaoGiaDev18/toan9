// =========================================================
// GAME "VỊT VƯỢT CỔNG" (chương 1 và chương 2 màn 1–2: phương trình, hệ phương trình)
//
// Ý tưởng (kiểu game chạy vô tận):
//   Vịt chạy trên đường có 4 làn. Một dãy cổng lao tới, mỗi cổng mang một đáp án.
//   Bấm ↑ ↓ (hoặc phím 1–4, hoặc chạm vào làn) để đổi làn.
//   Chạy qua cổng ĐÚNG thì được tăng tốc, đâm vào cổng SAI thì ngã.
//   Lúc đầu vịt đứng giữa hai làn: không chọn làn thì đâm vào cột!
//   Giải xong sớm thì bấm phím Cách (Space) hoặc nút "⚡ Lao tới" để cổng tới nhanh.
//
// Câu gõ số cũng chơi được: game tự tạo thêm 3 đáp án sai gần giống.
//
// Tính năng theo màn:
//   Màn 2 trở đi: có đồng xu 🪙 trên đường, đổi làn để ăn xu.
//   Màn 3 trở đi: có hòn đá 🪨 lăn tới, đổi làn để né (vấp đá thì vịt loạng choạng).
//   Màn 4: chạy đêm 🌙, cổng phát sáng.
//
// Cách dùng giống mọi game:
//   batDauVitVuotCong(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var SO_LAN_DUONG = 4;

function batDauVitVuotCong(thongTin, danhSachCau, khung, khiXong) {
  var vit = { vat: null, lan: 1.5, lanMucTieu: 1.5, nga: 0 };   // lan 1.5 = đứng giữa làn 1 và 2
  var cacCong = [];      // các cổng của câu hiện tại: { vat, lan, luaChon }
  var xCong = 0;         // vị trí ngang của dãy cổng
  var lao = false;       // đang "lao tới"
  var daQuaCong = false; // dãy cổng đã chạm vịt chưa
  var quangDuong = 0;    // để vạch kẻ đường trôi
  var tocDoNen = 160;    // tốc độ trôi của đường (px/giây)
  var hatBui = 0;

  var canhNen =
    '<div class="doi-xa"></div>' +
    '<div class="mat-duong" id="mat-duong">' +
      '<div class="lan-duong"></div><div class="lan-duong"></div><div class="lan-duong"></div><div class="lan-duong"></div>' +
    '</div>';

  var dieuKhien =
    '<div class="hang-nut" style="justify-content:center">' +
      '<button class="nut nut-vien" id="nut-len" type="button">▲ Lên</button>' +
      '<button class="nut nut-vien" id="nut-xuong" type="button">▼ Xuống</button>' +
      '<button class="nut nut-cam" id="nut-lao" type="button">⚡ Lao tới</button>' +
    '</div>' +
    '<p class="chu-phu goi-y-dieu-khien"><span class="chi-phim">Phím ↑ ↓ hoặc 1–4 để đổi làn · phím Cách (Space) để lao tới · hoặc chạm vào làn.</span><span class="chi-cham">Chạm vào làn hoặc bấm ▲ ▼ để đổi làn.</span></p>';

  var viTri = thongTin.viTri;
  var cacVatDuong = [];  // xu và đá trên đường: { vat, lan, x, la: "xu" | "da" }
  var choXu = 1.5, choDa = 4;
  var soXu = 0;

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    tinhNangMoi: viTri === 3 ? "Chạy đêm 🌙! Vẫn có xu và đá trên đường." :
                 viTri === 2 ? "Có hòn đá 🪨 lăn tới. Đổi làn để né!" :
                 viTri === 1 ? "Có đồng xu 🪙 trên đường. Đổi làn để ăn xu!" : "",
    ten: "Vịt vượt cổng",
    bieuTuong: anh3D("vit"),   // vịt nón cam (ảnh 3D), giống con vịt trong game
    huongDan: "Giải bài toán, rồi đưa vịt sang làn có <b>cổng mang đáp án đúng</b> trước khi cổng lao tới. " +
              "Vịt đang đứng giữa hai làn, không chọn là đâm vào cột đó! Giải xong sớm thì bấm <b>⚡ Lao tới</b>.",
    lopSan: "san-duong-dua",
    canhNen: canhNen,
    dieuKhien: dieuKhien,
    giayMoiCau: 90,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat,
    khiHetGio: function () { lao = true; }   // hết giờ: cổng lao tới ngay
  });

  if (viTri === 3) tc.san.classList.add("chay-dem");
  var oXu = viTri >= 1 ? tc.taoVat("dem-xu", anh3D("xu") + " 0") : null;
  vit.vat = tc.taoVat("con-vit", '<span class="than-vit">' + anh3D("vit") + '</span><span class="bong-vit"></span>');

  // ----- Điều khiển -----
  function doiLan(buoc) {
    if (!tc.dangChoi() || daQuaCong) return;
    var lanMoi = buoc > 0 ? Math.floor(vit.lanMucTieu + 1) : Math.ceil(vit.lanMucTieu - 1);
    vit.lanMucTieu = Math.max(0, Math.min(SO_LAN_DUONG - 1, lanMoi));
    tc.amThanh("nhay");
  }
  function chonLan(lan) {
    if (!tc.dangChoi() || daQuaCong) return;
    vit.lanMucTieu = lan;
    tc.amThanh("nhay");
  }
  function laoToi() {
    if (!tc.dangChoi() || lao) return;
    lao = true;
    tc.amThanh("ban");
  }

  document.getElementById("nut-len").addEventListener("click", function () { doiLan(-1); });
  document.getElementById("nut-xuong").addEventListener("click", function () { doiLan(1); });
  document.getElementById("nut-lao").addEventListener("click", laoToi);
  tc.ganPhim(function (suKien) {
    if (suKien.key === "ArrowUp" || suKien.key === "w") { suKien.preventDefault(); doiLan(-1); }
    if (suKien.key === "ArrowDown" || suKien.key === "s") { suKien.preventDefault(); doiLan(1); }
    if (suKien.key === " ") { suKien.preventDefault(); laoToi(); }
    var so = Number(suKien.key);
    if (so >= 1 && so <= SO_LAN_DUONG) chonLan(so - 1);
  });
  // Chạm vào sân: chọn làn ở chỗ chạm
  tc.san.addEventListener("click", function (suKien) {
    // Bấm nút "Bắt đầu", "Chơi tiếp" (nút đã biến mất khỏi sân) thì bỏ qua
    if (!tc.san.contains(suKien.target) || suKien.target.closest(".lop-phu")) return;
    var khung = tc.san.getBoundingClientRect();
    var lan = Math.floor((suKien.clientY - khung.top - dauDuong()) / caoLan());
    if (lan >= 0 && lan < SO_LAN_DUONG) chonLan(lan);
  });

  // Kích thước làn: trên cùng chừa 70px cho bầu trời
  function dauDuong() { return 70; }
  function caoLan() { return (tc.cao() - dauDuong()) / SO_LAN_DUONG; }
  function yCuaLan(lan) { return dauDuong() + caoLan() * (lan + 0.5); }
  function xVit() { return Math.min(110, tc.rong() * 0.16); }

  // ----- Câu mới: dựng dãy cổng ở bên phải -----
  function batDauCau(cau, luaChon) {
    cacCong.forEach(function (c) { c.vat.remove(); });
    cacCong = [];
    lao = false;
    daQuaCong = false;
    vit.nga = 0;
    vit.lan = vit.lanMucTieu = 1.5;   // về giữa đường
    vit.vat.classList.remove("nga", "vui");

    // Câu chỉ có 2 đáp án (Có / Không...) thì dùng làn 1 và 2 ... vẫn đủ 4 cổng: cổng thừa là tường
    var lanCuaDapAn = xaoTron([0, 1, 2, 3]).slice(0, luaChon.length);
    for (var lan = 0; lan < SO_LAN_DUONG; lan++) {
      var viTri = lanCuaDapAn.indexOf(lan);
      var lc = viTri >= 0 ? luaChon[viTri] : null;
      var vat = tc.taoVat("cong" + (lc ? "" : " cong-tuong"),
        lc ? '<b class="so-cong">' + (lan + 1) + '</b><span class="chu-cong">' + hienPhanSo(lc.chu) + '</span>' : '<span class="chu-cong">🧱</span>');
      cacCong.push({ vat: vat, lan: lan, luaChon: lc });
    }
    xCong = tc.rong() + 20;
  }

  // ----- Mỗi khung hình -----
  function capNhat(dt) {
    var rong = tc.rong();
    var xDich = xVit() + 40;       // cổng chạm vịt ở đây

    // Dãy cổng tiến lại: theo đồng hồ, hoặc thật nhanh nếu đang "lao tới"
    if (cacCong.length) {
      if (!daQuaCong) {
        // Lúc đầu cổng trượt vào mép phải (để thấy đáp án ngay), rồi nhích dần về phía vịt
        var xDau = rong - Math.min(170, rong * 0.3) - 16;
        var xTheoGio = xDich + (xDau - xDich) * (tc.conLai() / tc.giayMoiCau);
        xCong = lao ? xCong - 700 * dt : Math.min(xCong - (xCong - xTheoGio) * Math.min(1, dt * 4), xCong);
        if (xCong <= xDich && tc.dangChoi()) {
          xCong = xDich;
          quaCong();
        }
      } else {
        xCong -= tocDoNen * 1.6 * dt;   // qua rồi thì cổng trôi về bên trái
      }
      var rongCong = Math.min(170, rong * 0.3);
      cacCong.forEach(function (c) {
        c.vat.style.width = rongCong + "px";
        c.vat.style.height = (caoLan() - 8) + "px";
        datViTri(c.vat, xCong + rongCong / 2, yCuaLan(c.lan));
      });
    }

    // Đường trôi, nhanh hơn khi lao tới
    var tocDo = lao && !daQuaCong ? 700 : tocDoNen;
    quangDuong += tocDo * dt;
    tc.san.style.setProperty("--troi-gan", -quangDuong + "px");        // vạch kẻ làn
    tc.san.style.setProperty("--troi-xa", -quangDuong * 0.15 + "px");  // đồi phía xa trôi chậm hơn

    // Xu và đá trên đường (từ màn 2, màn 3)
    if (tc.dangChoi() && !daQuaCong) {
      choXu -= dt;
      choDa -= dt;
      if (viTri >= 1 && choXu <= 0) { choXu = 1.2 + Math.random(); themVatDuong("xu", anh3D("xu")); }
      if (viTri >= 2 && choDa <= 0) { choDa = 3.5 + Math.random() * 2; themVatDuong("da", anh3D("da")); }
    }
    cacVatDuong = cacVatDuong.filter(function (v) {
      v.x -= tocDo * dt * (v.la === "da" ? 1.4 : 1);
      v.xoay -= tocDo * dt * 2;
      datViTri(v.vat, v.x, yCuaLan(v.lan), v.la === "da" ? " rotate(" + v.xoay + "deg)" : "");
      var cungLan = Math.abs(vit.lan - v.lan) < 0.4;
      if (cungLan && Math.abs(v.x - xVit()) < 28 && vit.nga <= 0) {
        if (v.la === "xu") {
          soXu++;
          oXu.innerHTML = anh3D("xu") + " " + soXu;
          tc.amThanh("bam");
          tc.chuBay(xVit(), yCuaLan(v.lan) - 30, "+" + anh3D("xu"), "chu-vang");
        } else {
          vit.nga = 0.6;
          vit.vat.classList.remove("vap");
          void vit.vat.offsetWidth;
          vit.vat.classList.add("vap");
          tc.chuBay(xVit(), yCuaLan(v.lan) - 30, "Vấp đá!", "chu-trang");
        }
        v.vat.remove();
        return false;
      }
      if (v.x < -40) { v.vat.remove(); return false; }
      return true;
    });

    // Vịt trượt dần sang làn mới, nảy lên xuống khi chạy
    vit.lan += (vit.lanMucTieu - vit.lan) * Math.min(1, dt * 10);
    var nay = vit.nga > 0 ? 0 : Math.abs(Math.sin(quangDuong / 40)) * -8;
    if (vit.nga > 0) vit.nga -= dt;
    datViTri(vit.vat, xVit(), yCuaLan(vit.lan) + nay);

    // Bụi bay sau chân vịt
    hatBui -= dt;
    if (hatBui <= 0 && vit.nga <= 0) {
      hatBui = lao ? 0.04 : 0.15;
      var bui = tc.taoVat("bui");
      bui.style.left = (xVit() - 22) + "px";
      bui.style.top = (yCuaLan(vit.lan) + 14) + "px";
      setTimeout(function () { bui.remove(); }, 600);
    }
  }

  function themVatDuong(la, hinh) {
    var vat = tc.taoVat("vat-duong " + la, hinh);
    cacVatDuong.push({ vat: vat, la: la, lan: Math.floor(Math.random() * SO_LAN_DUONG), x: tc.rong() + 30, xoay: 0 });
  }

  // Dãy cổng chạm vịt: xem vịt đang ở làn nào
  function quaCong() {
    daQuaCong = true;
    var lanVit = vit.lanMucTieu;
    var x = xVit() + 40, y = yCuaLan(vit.lan);
    var cong = cacCong.filter(function (c) { return c.lan === lanVit; })[0];

    if (cong && cong.luaChon && cong.luaChon.dung) {
      cong.vat.classList.add("cong-dung");
      vit.vat.classList.add("vui");
      tc.no(x, y, "#9CCB7E", 1.2);
      tc.chuBay(x + 60, y - 30, "Tăng tốc! 💨", "chu-trang");
      tc.traLoi(true);
    } else {
      if (cong) cong.vat.classList.add("cong-sai");
      cacCong.forEach(function (c) { if (c.luaChon && c.luaChon.dung) c.vat.classList.add("cong-dung"); });
      vit.nga = 1;
      vit.vat.classList.add("nga");
      tc.no(x, y, "#C93D52", 0.9);
      tc.amThanh("no");
      var loiNhan = !cong ? "Vịt đâm vào cột rồi! Nhớ chọn một làn nhé." :
                    !cong.luaChon ? "Vịt đâm vào tường!" :
                    (tc.conLai() <= 0 ? "Hết giờ! " : "") + "Cổng " + cong.luaChon.chu + " là cổng sai.";
      tc.traLoi(false, loiNhan);
    }
  }
}
