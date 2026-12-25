// =========================================================
// GAME "TIỆM PIZZA" (chương 5: đường tròn, cung, dây, hình quạt)
//
// Ý tưởng: chiếc pizza tròn được chia thành các miếng (hình quạt), mỗi miếng
// ghi một đáp án. Con dao 🔪 chạy vòng quanh mép bánh. Khách đang chờ miếng đúng.
// Bấm phím Cách (Space), nút "🔪 Cắt!" hoặc bấm vào bánh đúng lúc con dao
// nằm trên miếng mang đáp án đúng. Miếng đó trượt ra đĩa của khách.
//
// Tính năng theo màn:
//   Màn 2 (cung và dây): các miếng to nhỏ khác nhau (cung dài ngắn khác nhau).
//   Màn 3 trở đi: dao chạy nhanh hơn.
//   Màn 4 trở đi: dao bất ngờ đổi chiều.
//   Màn 5 (hai đường tròn): chiếc bánh cũng tự xoay ngược chiều dao.
//
// Cách dùng giống mọi game:
//   batDauTiemPizza(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var MAU_MIENG = ["#F2B33D", "#E8732A", "#F6C978", "#E59A4F"];

function batDauTiemPizza(thongTin, danhSachCau, khung, khiXong) {
  var viTri = thongTin.viTri;
  var mieng = [];         // { tu, den, luaChon }  (góc tính bằng độ, 0° là hướng lên, theo chiều kim đồng hồ)
  var gocDao = 0;         // vị trí con dao (độ)
  var chieu = 1;          // 1: chiều kim đồng hồ, -1: ngược lại
  var gocBanh = 0;        // chiếc bánh tự xoay (màn 5)
  var tocDo = viTri >= 2 ? 105 : 70;   // độ / giây
  var choDoiChieu = 2;
  var daCat = false;

  var tinhNang = viTri === 4 ? "Chiếc bánh tự xoay ngược chiều con dao!" :
                 viTri === 3 ? "Con dao bất ngờ đổi chiều. Để ý nhé!" :
                 viTri === 2 ? "Dao chạy nhanh hơn." :
                 viTri === 1 ? "Các miếng bánh to nhỏ khác nhau, giống như cung lớn và cung nhỏ." : "";

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    ten: "Tiệm pizza",
    bieuTuong: "🍕",
    huongDan: "Khách muốn miếng pizza ghi <b>đáp án đúng</b>. Con dao chạy vòng quanh bánh: " +
              "bấm <b>phím Cách (Space)</b>, nút <b>🔪 Cắt!</b> hoặc bấm vào bánh đúng lúc dao nằm trên miếng đó. Chỉ được cắt một lần!",
    tinhNangMoi: tinhNang,
    lopSan: "san-pizza",
    canhNen: '<div class="ban-go"></div>',
    dieuKhien: '<button class="nut nut-cam" id="nut-cat" type="button">🔪 Cắt!</button>' +
               '<p class="chu-phu goi-y-dieu-khien"><span class="chi-phim">Phím Cách (Space) hoặc </span>Chạm vào bánh hoặc bấm 🔪 Cắt! để cắt.</p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  var banh = tc.taoVat("chiec-banh", '<svg viewBox="-110 -110 220 220" class="svg-banh" id="svg-banh"></svg>');
  var dao = tc.taoVat("con-dao", '<span>' + anh3D("dao") + '</span>');
  var khach = tc.taoVat("vi-khach", '<div class="loi-khach" id="loi-khach">Cho tôi một miếng!</div><div class="mat-khach" id="mat-khach">' + anh3D("bep") + '</div><div class="dia-khach">🍽️</div>');

  document.getElementById("nut-cat").addEventListener("click", cat);
  banh.addEventListener("click", cat);
  tc.ganPhim(function (suKien) {
    if (suKien.key === " " || suKien.key === "Enter") { suKien.preventDefault(); cat(); }
  });

  // Sân hẹp (điện thoại): khách đứng góc trên bên phải, bánh dịch xuống dưới cho khỏi đè nhau
  function sanHep() { return tc.rong() < 500; }
  function banKinh() { return Math.min(150, tc.cao() * (sanHep() ? 0.3 : 0.38), tc.rong() * 0.3); }
  function tam() { return sanHep() ? { x: tc.rong() * 0.4, y: tc.cao() * 0.6 } : { x: tc.rong() * 0.38, y: tc.cao() / 2 }; }
  function viTriKhach() { return sanHep() ? { x: tc.rong() - 58, y: tc.cao() * 0.24 } : { x: tc.rong() * 0.82, y: tc.cao() / 2 }; }

  function batDauCau(cau, luaChon) {
    daCat = false;
    gocBanh = 0;
    // Chia góc cho các miếng: đều nhau, hoặc to nhỏ khác nhau từ màn 2
    var cacGoc = luaChon.map(function () { return viTri >= 1 ? 0.8 + Math.random() * 0.6 : 1; });
    var tong = cacGoc.reduce(function (a, b) { return a + b; }, 0);
    var batDau = Math.random() * 360;
    mieng = luaChon.map(function (lc, i) {
      var m = { tu: batDau, den: batDau + cacGoc[i] / tong * 360, luaChon: lc, so: i };
      batDau = m.den;
      return m;
    });
    gocDao = mieng[0].tu - 40;
    veBanh();
    document.getElementById("mat-khach").innerHTML = anh3D("bep");
    document.getElementById("loi-khach").textContent = "Cho tôi miếng đúng nhé!";
  }

  // Vẽ chiếc bánh bằng SVG: mỗi miếng là một hình quạt có chữ và vài lát xúc xích
  // Vẽ chiếc bánh bằng SVG. Vẽ TẤT CẢ miếng trước, rồi mới vẽ chữ lên trên,
  // để miếng bên cạnh không đè lên chữ. Chữ dài thì tự xuống dòng và co nhỏ cho vừa miếng.
  function veBanh() {
    var lopMieng = '<circle r="106" fill="#C98A3E"/>';   // viền bánh
    var lopChu = "";
    mieng.forEach(function (m) {
      var a = diemQuat(100, m.tu), b = diemQuat(100, m.den);
      var lon = m.den - m.tu > 180 ? 1 : 0;
      var giua = (m.tu + m.den) / 2;
      lopMieng += '<g class="mieng-banh" id="mieng-' + m.so + '">' +
        '<path d="M0,0 L' + a[0] + ',' + a[1] + ' A100,100 0 ' + lon + ',1 ' + b[0] + ',' + b[1] + ' Z" ' +
          'fill="' + MAU_MIENG[m.so % 4] + '" stroke="#FFF4D6" stroke-width="3"/>';
      // vài lát xúc xích sát mép bánh (không nằm dưới chữ)
      [0.25, 0.75].forEach(function (t) {
        var p = diemQuat(88, m.tu + (m.den - m.tu) * t);
        lopMieng += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#C93D52" opacity="0.85"/>';
      });
      lopMieng += '</g>';

      // Chữ: chia dòng, tính cỡ chữ vừa với bề ngang của miếng
      var dong = chiaDong(m.luaChon.chu, 11);
      var dongDaiNhat = Math.max.apply(null, dong.map(function (d) { return d.length; }));
      var banKinhChu = m.den - m.tu >= 170 ? 45 : 56;
      var rongCo = 2 * banKinhChu * Math.sin(Math.min(m.den - m.tu, 120) / 2 * Math.PI / 180) - 8;
      var co = Math.max(8, Math.min(16, rongCo / (dongDaiNhat * 0.58), 70 / (dong.length * 1.15)));
      var chuO = diemQuat(banKinhChu, giua);
      var tspan = dong.map(function (d, i) {
        return '<tspan x="' + chuO[0] + '" dy="' + (i === 0 ? -(dong.length - 1) * 0.55 : 1.1) + 'em">' + d + '</tspan>';
      }).join("");
      lopChu += '<g class="mieng-banh" id="chu-' + m.so + '"><text x="' + chuO[0] + '" y="' + chuO[1] + '" class="chu-mieng" ' +
                'style="font-size:' + co.toFixed(1) + 'px">' + tspan + '</text></g>';
    });
    document.getElementById("svg-banh").innerHTML = lopMieng + lopChu;
  }

  // Chia chữ thành các dòng, mỗi dòng tối đa khoảng "toiDa" ký tự (không cắt giữa một từ)
  function chiaDong(chu, toiDa) {
    var cacDong = [], dong = "";
    chu.split(" ").forEach(function (tu) {
      if (dong && (dong + " " + tu).length > toiDa) { cacDong.push(dong); dong = tu; }
      else dong = dong ? dong + " " + tu : tu;
    });
    cacDong.push(dong);
    return cacDong;
  }

  // Điểm trên đường tròn bán kính r, tại góc (độ, 0° hướng lên, theo chiều kim đồng hồ)
  function diemQuat(r, goc) {
    var rad = goc * Math.PI / 180;
    return [(r * Math.sin(rad)).toFixed(1), (-r * Math.cos(rad)).toFixed(1)];
  }

  function capNhat(dt) {
    var t = tam(), r = banKinh();
    banh.style.width = banh.style.height = (2 * r) + "px";
    datViTri(banh, t.x, t.y, " rotate(" + gocBanh + "deg)");
    if (viTri >= 4) {
      // bánh xoay nhưng chữ vẫn đứng thẳng cho dễ đọc
      banh.querySelectorAll(".chu-mieng").forEach(function (chu) {
        chu.setAttribute("transform", "rotate(" + (-gocBanh) + " " + chu.getAttribute("x") + " " + chu.getAttribute("y") + ")");
      });
    }
    datViTri(khach, viTriKhach().x, viTriKhach().y);

    if (tc.dangChoi() && !daCat) {
      gocDao += chieu * tocDo * dt;
      if (viTri >= 4) gocBanh -= 25 * dt;
      if (viTri >= 3) {
        choDoiChieu -= dt;
        if (choDoiChieu <= 0) {
          chieu = -chieu;
          choDoiChieu = 1.5 + Math.random() * 2.5;
          tc.chuBay(t.x, t.y - r - 20, "Đổi chiều!", "chu-trang");
        }
      }
    }
    // Con dao nằm ở mép bánh, mũi dao chĩa vào tâm
    var p = diemQuat(r + 22, gocDao);
    datViTri(dao, t.x + Number(p[0]), t.y + Number(p[1]), " rotate(" + (gocDao - 135) + "deg)");
  }

  // Miếng nào đang nằm dưới con dao? (tính cả góc bánh đã tự xoay)
  function miengDuoiDao() {
    var g = (((gocDao - gocBanh) % 360) + 360) % 360;
    return mieng.filter(function (m) {
      var tu = ((m.tu % 360) + 360) % 360;
      var dai = m.den - m.tu;
      var lech = ((g - tu) % 360 + 360) % 360;
      return lech < dai;
    })[0];
  }

  function cat() {
    if (daCat || !tc.dangChoi()) return;
    daCat = true;
    var m = miengDuoiDao();
    var huong = diemQuat(30, (m.tu + m.den) / 2);
    ["mieng-", "chu-"].forEach(function (ten) {   // miếng bánh và chữ trên nó cùng trượt ra
      var nhom = document.getElementById(ten + m.so);
      nhom.style.transform = "translate(" + huong[0] + "px," + huong[1] + "px)";
      nhom.classList.add("da-cat");
    });
    tc.amThanh("ban");
    var t = tam();

    if (m.luaChon.dung) {
      document.getElementById("mat-khach").innerHTML = anh3D("bep") + '<i class="cam-xuc">😋</i>';
      document.getElementById("loi-khach").textContent = "Ngon tuyệt! Đúng miếng tôi cần!";
      tc.no(viTriKhach().x, viTriKhach().y, "#F5B83D", 1.2);
      tc.chuBay(viTriKhach().x, viTriKhach().y - 70, "❤️❤️❤️", "");
      tc.traLoi(true);
    } else {
      document.getElementById("mat-khach").innerHTML = anh3D("bep") + '<i class="cam-xuc">😠</i>';
      document.getElementById("loi-khach").textContent = "Không phải miếng này!";
      tc.chuBay(t.x, t.y, "Cắt nhầm!", "chu-trang");
      mieng.forEach(function (x) {
        if (x.luaChon.dung) document.getElementById("mieng-" + x.so).classList.add("mieng-dung");
      });
      tc.traLoi(false, "Cắt nhầm miếng rồi!");
    }
  }
}
