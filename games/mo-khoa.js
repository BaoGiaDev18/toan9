// =========================================================
// GAME "MỞ KHÓA MẬT THẤT" (chương 9: góc nội tiếp, đường tròn ngoại tiếp/nội tiếp, đa giác đều)
//
// Ý tưởng: bạn bị nhốt trong mật thất. Cánh cửa có một vòng khóa tròn,
// các đáp án nằm ở các đỉnh của một ĐA GIÁC ĐỀU nội tiếp vòng khóa.
// Xoay vòng khóa (phím ← →, nút, hoặc bấm vào đáp án) cho đáp án đúng nằm dưới
// mũi tên ▼ rồi bấm "🔓 Mở" (hoặc Enter). Đúng thì cửa mở, sai thì còi báo động.
//
// Tính năng theo màn:
//   Màn 3 trở đi: vòng khóa có lò xo, tự trôi chậm. Phải bấm Mở khi đáp án còn khớp mũi tên.
//   Màn 4 (phép quay): vòng khóa tự quay liên tục, không xoay tay được nữa.
//                       Bấm Mở đúng lúc đáp án đúng đi qua mũi tên!
//
// Cách dùng giống mọi game:
//   batDauMoKhoa(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var DO_KHOP = 22;   // lệch bao nhiêu độ so với mũi tên thì vẫn tính là khớp

function batDauMoKhoa(thongTin, danhSachCau, khung, khiXong) {
  var viTri = thongTin.viTri;
  var troi = viTri === 2 ? 14 : 0;          // độ / giây (lò xo kéo trôi)
  var tuQuay = viTri >= 3 ? 55 : 0;         // độ / giây (phép quay)

  var cacO = [];         // { luaChon, goc }  goc = vị trí trên vòng khóa (độ)
  var gocVong = 0;       // vòng khóa đang xoay bao nhiêu độ
  var gocMucTieu = 0;    // xoay tay tới đâu
  var daMo = false;

  var tinhNang = viTri === 3 ? "Phép quay: vòng khóa tự quay liên tục! Bấm Mở đúng lúc đáp án đúng đi qua mũi tên ▼." :
                 viTri === 2 ? "Vòng khóa có lò xo, tự trôi chậm. Xoay xong là bấm Mở ngay nhé!" : "";

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    ten: "Mở khóa mật thất",
    bieuTuong: "🔐",
    huongDan: "Cửa mật thất có vòng khóa tròn, các đáp án nằm ở các đỉnh của một đa giác đều. " +
              "<b>Xoay đáp án đúng tới mũi tên ▼</b> (phím ← →, hoặc bấm vào đáp án) rồi bấm <b>🔓 Mở</b> (Enter).",
    tinhNangMoi: tinhNang,
    lopSan: "san-mat-that",
    canhNen: '<div class="duoc-sang trai"></div><div class="duoc-sang phai"></div>',
    dieuKhien: '<div class="hang-nut" style="justify-content:center">' +
                 (tuQuay ? '' : '<button class="nut nut-vien" id="nut-xoay-trai" type="button">⟲ Xoay</button>') +
                 '<button class="nut nut-cam" id="nut-mo" type="button">🔓 Mở</button>' +
                 (tuQuay ? '' : '<button class="nut nut-vien" id="nut-xoay-phai" type="button">Xoay ⟳</button>') +
               '</div>' +
               '<p class="chu-phu goi-y-dieu-khien">' + (tuQuay ? '<span class="chi-phim">Phím Enter hoặc Cách (Space) để mở.</span><span class="chi-cham">Bấm 🔓 Mở khi đáp án đúng ở dưới mũi tên.</span>' : '<span class="chi-phim">Phím ← → để xoay · Enter để mở.</span><span class="chi-cham">Chạm vào đáp án hoặc bấm Xoay, rồi bấm 🔓 Mở.</span>') + '</p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  var cua = tc.taoVat("canh-cua",
    '<div class="nua-cua trai"></div><div class="nua-cua phai"></div>' +
    '<div class="sau-cua">🏆</div>' +
    '<div class="mui-ten-khoa">▼</div>' +
    '<svg class="vong-khoa" id="vong-khoa" viewBox="-120 -120 240 240"></svg>');

  if (!tuQuay) {
    document.getElementById("nut-xoay-trai").addEventListener("click", function () { xoay(-1); });
    document.getElementById("nut-xoay-phai").addEventListener("click", function () { xoay(1); });
  }
  document.getElementById("nut-mo").addEventListener("click", mo);
  tc.ganPhim(function (suKien) {
    if (suKien.key === "ArrowLeft" && !tuQuay) { suKien.preventDefault(); xoay(-1); }
    if (suKien.key === "ArrowRight" && !tuQuay) { suKien.preventDefault(); xoay(1); }
    if (suKien.key === "Enter" || suKien.key === " ") { suKien.preventDefault(); mo(); }
  });

  // Xoay sang đỉnh kế bên
  function xoay(huong) {
    if (!tc.dangChoi() || daMo) return;
    gocMucTieu -= huong * 360 / cacO.length;
    tc.amThanh("tich");
  }

  function batDauCau(cau, luaChon) {
    daMo = false;
    cua.classList.remove("bao-dong", "hien-vong", "dap-cua");
    if (cua.classList.contains("mo-cua")) {
      // Cửa đang mở: đóng cửa trước (vòng khóa ẩn), đóng xong mới hiện vòng khóa mới
      cua.classList.add("dang-dong");
      cua.classList.remove("mo-cua");
      setTimeout(function () {
        if (!document.body.contains(cua)) return;
        tc.amThanh("tich");
        cua.classList.remove("dang-dong");
        cua.classList.add("dap-cua", "hien-vong");
      }, 560);
    }
    var n = luaChon.length;
    cacO = luaChon.map(function (lc, i) { return { luaChon: lc, goc: i * 360 / n }; });
    // Lúc đầu cho một đáp án SAI nằm ở mũi tên (để không ai "ăn may")
    var cacSai = cacO.filter(function (o) { return !o.luaChon.dung; });
    var lechDau = -cacSai[Math.floor(Math.random() * cacSai.length)].goc + (tuQuay ? 180 / n : 0);
    gocVong = gocMucTieu = lechDau;   // lúc đầu chưa có đáp án nào ở mũi tên... hoặc có, nhưng chưa chắc đúng
    veVong();
  }

  // Vẽ vòng khóa: đường tròn, đa giác đều nội tiếp, đáp án ở các đỉnh
  function veVong() {
    var n = cacO.length;
    var dinh = cacO.map(function (o) { return diemTron(78, o.goc); });
    var html = '<circle r="112" class="vanh-khoa"/><circle r="78" class="duong-tron-khoa"/>';
    if (n >= 3) html += '<polygon points="' + dinh.map(function (d) { return d.join(","); }).join(" ") + '" class="da-giac-khoa"/>';
    else html += '<line x1="' + dinh[0][0] + '" y1="' + dinh[0][1] + '" x2="' + dinh[1][0] + '" y2="' + dinh[1][1] + '" class="da-giac-khoa"/>';
    // vạch chia trên vành
    for (var g = 0; g < 360; g += 15) {
      var a = diemTron(104, g), b = diemTron(112, g);
      html += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="vach-khoa"/>';
    }
    cacO.forEach(function (o, i) {
      var p = diemTron(78, o.goc);
      html += '<g class="o-khoa" data-so="' + i + '" transform="translate(' + p[0] + ',' + p[1] + ')">' +
                '<g class="xoay-nguoc"><circle r="26"/><text>' + o.luaChon.chu + '</text></g></g>';
    });
    html += '<circle r="16" class="nut-giua-khoa"/>';
    var svg = document.getElementById("vong-khoa");
    svg.innerHTML = html;
    svg.querySelectorAll(".o-khoa").forEach(function (o) {
      o.addEventListener("click", function () {
        if (!tc.dangChoi() || daMo || tuQuay) return;
        // Xoay sao cho đỉnh này về mũi tên (góc 0), đi đường ngắn nhất
        var can = -cacO[Number(o.dataset.so)].goc;
        var lech = ((can - gocMucTieu) % 360 + 540) % 360 - 180;
        gocMucTieu += lech;
        tc.amThanh("tich");
      });
    });
  }

  function diemTron(r, goc) {
    var rad = goc * Math.PI / 180;
    return [(r * Math.sin(rad)).toFixed(1), (-r * Math.cos(rad)).toFixed(1)];
  }

  function capNhat(dt) {
    var co = Math.min(tc.rong() * 0.9, tc.cao() * 0.95, 380);
    cua.style.width = cua.style.height = co + "px";
    datViTri(cua, tc.rong() / 2, tc.cao() / 2);
    if (!cacO.length) return;

    if (tc.dangChoi() && !daMo) {
      if (tuQuay) gocMucTieu += tuQuay * dt;
      else if (troi) gocMucTieu += troi * dt;
    }
    gocVong += (gocMucTieu - gocVong) * Math.min(1, dt * (tuQuay ? 30 : 10));
    var svg = document.getElementById("vong-khoa");
    svg.style.transform = "rotate(" + gocVong + "deg)";
    // chữ luôn đứng thẳng
    svg.querySelectorAll(".xoay-nguoc").forEach(function (g) { g.setAttribute("transform", "rotate(" + (-gocVong) + ")"); });
    // tô sáng đáp án đang ở mũi tên
    var o = oOMuiTen();
    svg.querySelectorAll(".o-khoa").forEach(function (g) { g.classList.toggle("khop", o !== null && Number(g.dataset.so) === o.so); });
  }

  // Đáp án nào đang nằm dưới mũi tên (trong khoảng DO_KHOP độ)?
  function oOMuiTen() {
    var tot = null;
    cacO.forEach(function (o, i) {
      var lech = Math.abs((((o.goc + gocVong) % 360) + 540) % 360 - 180);
      if (lech <= DO_KHOP) tot = { o: o, so: i };
    });
    return tot;
  }

  function mo() {
    if (daMo || !tc.dangChoi()) return;
    var khop = oOMuiTen();
    if (!khop) {
      tc.chuBay(tc.rong() / 2, 40, "Chưa khớp mũi tên ▼", "chu-trang");
      tc.amThanh("sai");
      return;                       // chưa tính là trả lời, xoay tiếp đi
    }
    daMo = true;
    gocMucTieu = gocVong = -khop.o.goc;   // khớp hẳn vào mũi tên
    if (khop.o.luaChon.dung) {
      cua.classList.add("mo-cua");
      tc.amThanh("dung");
      tc.no(tc.rong() / 2, tc.cao() / 2, "#F5B83D", 1.6);
      tc.traLoi(true);
    } else {
      cua.classList.add("bao-dong");
      tc.chuBay(tc.rong() / 2, tc.cao() / 2, "🚨 Sai mật mã!", "chu-trang");
      document.querySelectorAll("#vong-khoa .o-khoa").forEach(function (g) {
        if (cacO[Number(g.dataset.so)].luaChon.dung) g.classList.add("la-dap-an-khoa");
      });
      tc.traLoi(false, "Sai mật mã, cửa vẫn khóa!");
    }
  }
}
