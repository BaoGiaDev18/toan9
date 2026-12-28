// =========================================================
// GAME "PHÁO THỦ TAM GIÁC" (chương 4: hệ thức lượng trong tam giác vuông)
//
// Ý tưởng: khẩu pháo ở góc dưới bên trái. Bên phải có các bia 🎯 mang đáp án,
// đặt ở độ cao và khoảng cách khác nhau. Chọn bia (bấm vào bia hoặc phím 1–4):
// pháo vẽ TAM GIÁC VUÔNG ngắm bắn (cạnh kề = khoảng cách, cạnh đối = độ cao,
// góc bắn α), xoay nòng rồi bắn quả đạn bay theo đường cong.
// Trúng bia ĐÚNG thì bia nổ tung, trúng bia SAI thì bia chỉ vỡ.
//
// Tính năng theo màn:
//   Màn 3 trở đi: bia trôi lên xuống, tam giác ngắm đổi theo.
//   Màn 5 (đo đạc thực tế): có GIÓ. Pháo tự tính bù gió, đạn bay cong lệch hẳn.
//
// Cách dùng giống mọi game:
//   batDauPhaoThu(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var THOI_GIAN_BAY = 1.1;   // quả đạn bay hết bao nhiêu giây
var TRONG_LUC_DAN = 400;

function batDauPhaoThu(thongTin, danhSachCau, khung, khiXong) {
  var viTri = thongTin.viTri;
  var biaTroi = viTri >= 2;
  var gio = viTri >= 4 ? -140 : 0;   // gió thổi ngược (px/giây²)

  var cacBia = [];     // { vat, x, y, yGoc, lech, luaChon, soPhim, conSong }
  var dan = null;      // { vat, x, y, vx, vy, bia }
  var daBan = false;
  var thoiGian = 0;
  var gocNong = -30;   // góc nòng pháo (độ, âm là chĩa lên)
  var biaDangNgam = null;

  var tinhNang = viTri === 4 ? "Có gió thổi ngược ⬅️! Đạn bay cong lệch, nhưng pháo đã tự tính bù gió." :
                 viTri === 2 ? "Bia trôi lên xuống. Tam giác ngắm bắn thay đổi theo bia." : "";

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    ten: "Pháo thủ tam giác",
    bieuTuong: "💣",
    huongDan: "Giải bài toán, rồi <b>bắn vào bia mang đáp án đúng</b>: bấm vào bia hoặc phím số 1–4. " +
              "Pháo sẽ vẽ tam giác vuông ngắm bắn với góc bắn α. Mỗi câu chỉ có một quả đạn!",
    tinhNangMoi: tinhNang,
    lopSan: "san-phao",
    canhNen: '<div class="doi-phao"></div>' + (gio ? '<div class="co-gio">🚩 Gió ⬅️</div>' : '') +
             '<svg class="tam-giac-ngam" id="tam-giac-ngam"></svg>' +
             '<svg class="tam-giac-ngam nhan-ngam" id="nhan-ngam"></svg>',   // lớp chữ riêng, nằm TRÊN bia để không bị che
    dieuKhien: '<p class="chu-phu goi-y-dieu-khien"><span class="chi-phim">Bấm vào bia hoặc phím 1–4 để bắn. Di chuột lên bia để ngắm thử.</span><span class="chi-cham">Chạm vào bia để bắn.</span></p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  var phao = tc.taoVat("khau-phao", '<div class="nong-phao" id="nong-phao">' + anh3D("phao_a") + '</div>');
  var svgNgam = document.getElementById("tam-giac-ngam");   // tam giác (nằm dưới bia)
  var svgNhan = document.getElementById("nhan-ngam");       // chữ α, cạnh kề, cạnh đối (nằm trên bia)

  tc.ganPhim(function (suKien) {
    var so = Number(suKien.key);
    var bia = cacBia.filter(function (b) { return b.soPhim === so; })[0];
    if (bia) ban(bia);
  });

  function goc() { return { x: 70, y: tc.cao() - 60 }; }   // miệng pháo

  function batDauCau(cau, luaChon) {
    cacBia.forEach(function (b) { b.vat.remove(); });
    cacBia = [];
    daBan = false;
    biaDangNgam = null;
    var rong = tc.rong(), cao = tc.cao();
    // Xếp bia so le: gần - xa, thấp - cao
    var cacCho = xaoTron([[0.42, 0.55], [0.58, 0.25], [0.74, 0.62], [0.9, 0.3]]).slice(0, luaChon.length);
    luaChon.forEach(function (lc, i) {
      var vat = tc.taoVat("bia", '<div class="hinh-bia">' + anh3D("bia") + '</div><div class="nhan-bia"><b>' + (i + 1) + '</b>' + hienPhanSo(lc.chu) + '</div>');
      var bia = { vat: vat, x: Math.min(rong * cacCho[i][0], rong - 50), yGoc: cao * cacCho[i][1], lech: Math.random() * 6,
                  luaChon: lc, soPhim: i + 1, conSong: true };
      bia.y = bia.yGoc;
      vat.addEventListener("click", function () { ban(bia); });
      vat.addEventListener("mouseenter", function () { if (!daBan) biaDangNgam = bia; });
      cacBia.push(bia);
    });
  }

  function ban(bia) {
    if (daBan || !tc.dangChoi() || !bia.conSong) return;
    daBan = true;
    biaDangNgam = bia;
    // Tính vận tốc để đạn tới bia sau đúng THOI_GIAN_BAY giây (có tính trọng lực và gió)
    var p = goc(), T = THOI_GIAN_BAY;
    var yToi = biaTroi ? bia.yGoc + Math.sin((thoiGian + T) * 1.2 + bia.lech) * 30 : bia.y;
    var vx = (bia.x - p.x - 0.5 * gio * T * T) / T;
    var vy = (yToi - p.y - 0.5 * TRONG_LUC_DAN * T * T) / T;
    gocNong = Math.atan2(vy, vx) * 180 / Math.PI;
    tc.amThanh("no");
    tc.no(p.x + 30, p.y - 20, "#C9C2C6", 0.5);     // khói ở miệng nòng
    phao.classList.remove("giat");
    void phao.offsetWidth;
    phao.classList.add("giat");
    dan = { vat: tc.taoVat("qua-dan"), x: p.x, y: p.y, vx: vx, vy: vy, bia: bia, bay: 0 };
  }

  function capNhat(dt) {
    thoiGian += dt;
    var p = goc();
    datViTri(phao, 52, tc.cao() - 44);

    // Bia trôi lên xuống
    cacBia.forEach(function (b) {
      if (!b.conSong) return;
      if (biaTroi && !b.dungYen) b.y = b.yGoc + Math.sin(thoiGian * 1.2 + b.lech) * 30;
      datViTri(b.vat, b.x, b.y);
    });

    // Nòng pháo xoay về phía bia đang ngắm
    if (biaDangNgam && !dan) {
      var gocMucTieu = Math.atan2(biaDangNgam.y - p.y, biaDangNgam.x - p.x) * 180 / Math.PI;
      if (!daBan) gocNong += (gocMucTieu - gocNong) * Math.min(1, dt * 8);
    }
    document.getElementById("nong-phao").style.transform = "rotate(" + gocNong + "deg)";
    veTamGiac();

    // Quả đạn bay theo đường cong, để lại vệt khói
    if (dan) {
      dan.vy += TRONG_LUC_DAN * dt;
      dan.vx += gio * dt;
      dan.x += dan.vx * dt;
      dan.y += dan.vy * dt;
      dan.bay += dt;
      datViTri(dan.vat, dan.x, dan.y);
      if (Math.random() < 0.6) {
        var khoi = tc.taoVat("khoi-dan");
        khoi.style.left = dan.x + "px";
        khoi.style.top = dan.y + "px";
        setTimeout(function (k) { k.remove(); }, 700, khoi);
      }
      if (dan.bay >= THOI_GIAN_BAY) {
        dan.vat.remove();
        trungBia(dan.bia);
        dan = null;
      }
    }
  }

  // Tam giác vuông ngắm bắn: miệng pháo → chân bia → bia
  function veTamGiac() {
    var b = biaDangNgam;
    if (!b || !b.conSong) { svgNgam.innerHTML = ""; svgNhan.innerHTML = ""; return; }
    var p = goc();
    var alpha = Math.round(Math.atan2(p.y - b.y, b.x - p.x) * 180 / Math.PI);
    svgNgam.innerHTML =
      '<polygon points="' + p.x + ',' + p.y + ' ' + b.x + ',' + p.y + ' ' + b.x + ',' + b.y + '" />' +
      '<rect x="' + (b.x - 12) + '" y="' + (p.y - 12) + '" width="12" height="12" class="goc-vuong-ngam"/>';
    // "cạnh đối" đặt bên TRÁI đường thẳng đứng (phía trong tam giác), vì bên phải thường có bia khác
    svgNhan.innerHTML =
      '<text x="' + (p.x + 46) + '" y="' + (p.y - 8) + '">α ≈ ' + alpha + '°</text>' +
      '<text x="' + ((p.x + b.x) / 2) + '" y="' + (p.y + 18) + '" class="nhan-canh">cạnh kề</text>' +
      '<text x="' + (b.x - 8) + '" y="' + ((p.y + b.y) / 2) + '" class="nhan-canh" text-anchor="end">cạnh đối</text>';
  }

  function trungBia(bia) {
    if (bia.luaChon.dung) {
      bia.conSong = false;
      bia.vat.remove();
      tc.no(bia.x, bia.y, "#E8732A", 1.6);
      tc.no(bia.x, bia.y, "#F5B83D", 1);
      tc.amThanh("no");
      biaDangNgam = null;
      tc.traLoi(true);
    } else {
      bia.vat.classList.add("bia-vo");
      tc.no(bia.x, bia.y, "#9A8F95", 0.6);
      tc.chuBay(bia.x, bia.y - 40, "Bia sai!", "chu-trang");
      cacBia.forEach(function (b) {
        b.dungYen = true;
        if (b.luaChon.dung) b.vat.classList.add("la-dap-an");
      });
      tc.traLoi(false, "Bắn trúng bia sai rồi!");
    }
  }
}
