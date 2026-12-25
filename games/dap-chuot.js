// =========================================================
// GAME "ĐẬP CHUỘT MAY MẮN" (chương 8: xác suất)
//
// Ý tưởng: sáu cái hang trên bãi cỏ. Chuột chũi thò lên, mỗi con giơ một tấm biển
// ghi một đáp án, rồi lại thụt xuống. Đập trúng con mang đáp án ĐÚNG thì được điểm,
// đập nhầm con sai thì nó lè lưỡi chọc tức.
// Đồ vật của câu (xúc xắc, đồng xu, thẻ, hộp bóng) vẽ trong bảng câu hỏi.
//
// Câu gõ số cũng chơi được: game tự tạo thêm 3 đáp án sai gần giống.
//
// Tính năng theo màn:
//   Màn 2 trở đi: chuột thụt xuống nhanh hơn.
//   Màn 3 trở đi: có chuột đội mũ bảo hiểm ⛑️, phải đập 2 lần (lần đầu chỉ làm rơi mũ).
//   Màn 4: tới 4 con chuột thò lên cùng lúc.
//
// Cách dùng giống mọi game:
//   batDauDapChuot(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var SO_HANG = 6;

// Vị trí các chấm trên mặt xúc xắc (lưới 3 × 3, ô 0 đến 8)
var CHAM_XUC_XAC = {
  1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]
};

function batDauDapChuot(thongTin, danhSachCau, khung, khiXong) {
  var cacHang = [];         // { vat, chuot, luaChon, len, conLai }
  var luaChonCau = [];      // các đáp án của câu hiện tại
  var hangDoi = [];         // thứ tự đáp án sẽ thò lên
  var choThoLen = 0;        // còn bao lâu nữa thì một con chuột thò lên
  var daDap = false;
  var bua = null;

  var viTri = thongTin.viTri;
  var thoiGianLen = viTri >= 1 ? 1.7 : 2.2;    // chuột đứng trên bao lâu (giây)
  var toiDa = viTri >= 3 ? 4 : 3;               // tối đa mấy con cùng lúc

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    tinhNangMoi: viTri === 3 ? "Tới 4 con chuột thò lên cùng lúc! Chuột đội mũ ⛑️ vẫn còn." :
                 viTri === 2 ? "Có chuột đội mũ bảo hiểm ⛑️: phải đập 2 lần, lần đầu chỉ làm rơi mũ." :
                 viTri === 1 ? "Chuột thụt xuống nhanh hơn!" : "",
    ten: "Đập chuột may mắn",
    bieuTuong: "🔨",
    huongDan: "Chuột chũi giơ biển đáp án rồi thụt xuống rất nhanh. " +
              "Tính xác suất trước, rồi <b>đập con chuột mang đáp án đúng</b>. Mỗi câu chỉ được đập một lần!",
    lopSan: "san-co",
    dieuKhien: '<p class="chu-phu goi-y-dieu-khien">Chạm vào chuột để đập<span class="chi-phim">, hoặc phím 1–6 (theo số trên hang)</span>.</p>',
    giayMoiCau: 75,
    veHinhCau: function (cau) { return veDoVatXacSuat(cau.hinh); },
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  // Sáu cái hang, 2 hàng × 3 cột
  for (var i = 0; i < SO_HANG; i++) {
    var vat = tc.taoVat("hang-chuot",
      '<div class="lo-hang"></div>' +
      '<div class="chuot"><div class="bien-chuot"></div><span class="mu-chuot">⛑️</span><span class="mat-chuot">' + anh3D("chuot") + '</span></div>' +
      '<div class="mieng-hang"><b>' + (i + 1) + '</b></div>');
    var hang = { vat: vat, chuot: vat.querySelector(".chuot"), luaChon: null, len: false, conLai: 0, so: i };
    vat.addEventListener("click", dapHang.bind(null, hang));
    cacHang.push(hang);
  }

  // Cây búa đi theo chuột máy tính
  bua = tc.taoVat("cai-bua", anh3D("bua"));
  tc.san.addEventListener("mousemove", function (suKien) {
    var khung = tc.san.getBoundingClientRect();
    bua.style.left = (suKien.clientX - khung.left) + "px";
    bua.style.top = (suKien.clientY - khung.top) + "px";
  });

  tc.ganPhim(function (suKien) {
    var so = Number(suKien.key);
    if (so >= 1 && so <= SO_HANG) dapHang(cacHang[so - 1]);
  });

  function batDauCau(cau, luaChon) {
    luaChonCau = luaChon;
    hangDoi = [];
    daDap = false;
    choThoLen = 0.6;
    cacHang.forEach(function (h) { thutXuong(h); h.vat.classList.remove("dung", "sai"); });
  }

  // Lấy đáp án tiếp theo cho chuột: xáo trộn cả bộ, dùng hết thì xáo lại
  function layDapAnTiep() {
    if (hangDoi.length === 0) hangDoi = xaoTron(luaChonCau);
    return hangDoi.pop();
  }

  function capNhat(dt) {
    // Bố trí hang theo kích thước sân
    var rong = tc.rong(), cao = tc.cao();
    cacHang.forEach(function (h, i) {
      var cot = i % 3, hang = Math.floor(i / 3);
      h.x = rong * (cot + 0.5) / 3;
      h.y = hang === 0 ? cao * 0.36 : Math.min(cao * 0.8, cao - 78);   // hàng dưới không lọt khỏi đáy sân
      datViTri(h.vat, h.x, h.y);
    });

    if (!tc.dangChoi() || daDap) return;

    // Chuột đang ở trên: đếm ngược rồi thụt xuống
    var soDangLen = 0;
    cacHang.forEach(function (h) {
      if (!h.len) return;
      h.conLai -= dt;
      if (h.conLai <= 0) thutXuong(h);
      else soDangLen++;
    });

    // Thỉnh thoảng cho một con mới thò lên (tối đa 3 con cùng lúc)
    choThoLen -= dt;
    if (choThoLen <= 0 && soDangLen < toiDa) {
      choThoLen = 0.7 + Math.random() * 0.5;
      var cacHangTrong = cacHang.filter(function (h) { return !h.len; });
      var hang = cacHangTrong[Math.floor(Math.random() * cacHangTrong.length)];
      thoLen(hang, layDapAnTiep());
    }
  }

  function thoLen(hang, luaChon) {
    hang.luaChon = luaChon;
    hang.len = true;
    hang.conLai = thoiGianLen + Math.random() * 0.8;
    hang.mu = viTri >= 2 && Math.random() < 0.5;   // đội mũ: phải đập 2 lần
    hang.vat.classList.toggle("co-mu", hang.mu);
    hang.vat.querySelector(".bien-chuot").innerHTML = hienPhanSo(luaChon.chu);
    hang.vat.classList.remove("bi-dap");
    hang.vat.classList.add("len");
  }

  function thutXuong(hang) {
    hang.len = false;
    hang.vat.classList.remove("len");
  }

  function dapHang(hang) {
    // Búa đập xuống
    bua.classList.remove("dap");
    void bua.offsetWidth;
    bua.classList.add("dap");

    if (daDap || !tc.dangChoi() || !hang.len) return;
    if (hang.mu) {
      // Lần đập đầu chỉ làm rơi mũ
      hang.mu = false;
      hang.vat.classList.remove("co-mu");
      hang.conLai += 1;
      tc.amThanh("tich");
      tc.chuBay(hang.x, hang.y - 70, "Rơi mũ! Đập nữa!", "chu-trang");
      return;
    }
    daDap = true;
    hang.vat.classList.add("bi-dap");
    hang.conLai = 99;      // đứng yên cho người chơi nhìn
    var x = hang.x, y = hang.y - 40;

    if (hang.luaChon.dung) {
      hang.vat.classList.add("dung");
      hang.vat.querySelector(".mat-chuot").innerHTML = anh3D("chuot") + '<i class="cam-xuc">💫</i>';
      tc.no(x, y, "#F5B83D", 1.3);
      tc.amThanh("no");
      cacHang.forEach(function (h) { if (h !== hang) thutXuong(h); });
      tc.traLoi(true);
    } else {
      hang.vat.classList.add("sai");
      hang.vat.querySelector(".mat-chuot").innerHTML = anh3D("chuot") + '<i class="cam-xuc">😜</i>';
      tc.chuBay(x, y - 20, "Hụt rồi!", "chu-trang");
      cacHang.forEach(function (h) { if (h !== hang) thutXuong(h); });
      tc.traLoi(false, "Đập nhầm chuột rồi!");
    }
    // Chuột hiện lại mặt bình thường ở câu sau
    setTimeout(function () { hang.vat.querySelector(".mat-chuot").innerHTML = anh3D("chuot"); }, 1400);
  }
}

// ----- Vẽ đồ vật của câu xác suất (đứng yên, trong bảng câu hỏi) -----
//   { loai: "xuc-xac", so: 2 }   { loai: "dong-xu", so: 2 }
//   { loai: "the", so: 20 } hoặc { loai: "the", nhan: ["An", "Bình"] }
//   { loai: "hop-bong", do: 3, xanh: 5, vang: 0 }
function veDoVatXacSuat(hinh) {
  if (!hinh) return "";
  var html = "";
  var soLuong = hinh.so || 1;
  if (hinh.loai === "xuc-xac") {
    for (var i = 0; i < soLuong; i++) html += veMatXucXac(i === 0 ? 5 : 3);
  }
  if (hinh.loai === "dong-xu") {
    for (var j = 0; j < soLuong; j++) {
      html += j % 2 === 0 ? '<span class="dong-xu sap">S</span>' : '<span class="dong-xu ngua">N</span>';
    }
  }
  if (hinh.loai === "the") {
    var cacThe = hinh.nhan || [];
    if (!hinh.nhan) for (var k = 1; k <= Math.min(hinh.so, 12); k++) cacThe.push(k);
    if (!hinh.nhan && hinh.so > 12) cacThe.push("… " + hinh.so);
    html = '<div class="xap-the">' + cacThe.map(function (t) { return '<span class="the-so">' + t + '</span>'; }).join("") + '</div>';
  }
  if (hinh.loai === "hop-bong") {
    ["do", "xanh", "vang"].forEach(function (mau) {
      for (var m = 0; m < (hinh[mau] || 0); m++) html += '<span class="bong bong-' + mau + '"></span>';
    });
    html = '<div class="hop-bong">' + html + '</div>';
  }
  return html ? '<div class="do-vat-xac-suat">' + html + '</div>' : "";
}

// Một mặt xúc xắc: ô vuông kính có các chấm
function veMatXucXac(mat) {
  var html = '<span class="xuc-xac" aria-label="Mặt ' + mat + ' chấm">';
  for (var o = 0; o < 9; o++) {
    html += CHAM_XUC_XAC[mat].indexOf(o) >= 0 ? '<i class="cham"></i>' : '<i></i>';
  }
  return html + '</span>';
}
