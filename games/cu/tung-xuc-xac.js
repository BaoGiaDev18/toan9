// =========================================================
// GAME "TUNG XÚC XẮC" (chương 8: xác suất)
//
// Ý tưởng: trên bàn có xúc xắc, đồng xu, thẻ số hoặc hộp bóng (tùy câu).
// Mỗi câu mới, đồ vật được "tung" một lần cho vui mắt. Nút "Tung thử"
// cho học sinh tung bao nhiêu lần cũng được để cảm nhận sự ngẫu nhiên.
// Trả lời ĐÚNG thì đồ vật nảy lên mừng, SAI thì rung.
//
// Đồ vật lấy từ trường "hinh" của câu hỏi:
//   { loai: "xuc-xac", so: 2 }             2 con xúc xắc
//   { loai: "dong-xu", so: 2 }             2 đồng xu (S = sấp, N = ngửa)
//   { loai: "the", so: 20 }                thẻ đánh số 1 đến 20
//   { loai: "the", nhan: ["An", "Bình"] }  thẻ ghi tên
//   { loai: "hop-bong", do: 3, xanh: 5, vang: 0 }   hộp bóng màu
//
// Cách dùng giống mọi game:
//   batDauTungXucXac(thongTin, danhSachCau, khung, khiXong)
// =========================================================

// Vị trí các chấm trên mặt xúc xắc (lưới 3 × 3, ô 0 đến 8)
var CHAM_XUC_XAC = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

function batDauTungXucXac(thongTin, danhSachCau, khung, khiXong) {
  var hinhHienTai = null;   // đồ vật của câu đang chơi
  var dangTung = null;      // mã setInterval khi đang tung

  var canh =
    '<div class="ban-choi">' +
      '<div class="tren-ban" id="tren-ban"></div>' +
      '<div class="ket-qua-tung chu-phu" id="ket-qua-tung" aria-live="polite"></div>' +
      '<button class="nut nut-vien nut-nho" id="nut-tung" type="button">🎲 Tung thử</button>' +
    '</div>';

  chayBoCauHoi(thongTin, danhSachCau, khung, khiXong, {
    canh: canh,
    chuDung: "Chính xác! May mắn không bằng hiểu bài 🍀",
    chuSai: "Chưa đúng, thử đếm lại các kết quả nhé.",

    khiHienCau: function (cau) {
      hinhHienTai = cau.hinh || { loai: "xuc-xac", so: 1 };
      tung();
    },

    khiTraLoi: function (dung) {
      var ban = document.getElementById("tren-ban");
      ban.classList.remove("mung", "buon");
      void ban.offsetWidth;
      ban.classList.add(dung ? "mung" : "buon");
    }
  });

  document.getElementById("nut-tung").addEventListener("click", tung);

  // Tung: đổi mặt liên tục trong 0,8 giây rồi dừng ở kết quả ngẫu nhiên
  function tung() {
    clearInterval(dangTung);
    var ban = document.getElementById("tren-ban");
    ban.classList.remove("mung", "buon");
    ban.classList.add("dang-tung");
    document.getElementById("ket-qua-tung").textContent = "";
    var soLan = 0;
    dangTung = setInterval(function () {
      if (!document.getElementById("tren-ban")) { clearInterval(dangTung); return; }
      var ketQua = veDoVat(hinhHienTai);
      soLan++;
      if (soLan >= 8) {
        clearInterval(dangTung);
        ban.classList.remove("dang-tung");
        document.getElementById("ket-qua-tung").textContent = "Kết quả lần tung này: " + ketQua;
      }
    }, 100);
  }

  // Vẽ đồ vật với một kết quả ngẫu nhiên, trả về kết quả dạng chữ
  function veDoVat(hinh) {
    var ban = document.getElementById("tren-ban");
    var html = "", cacKetQua = [];
    var soLuong = hinh.so || 1;

    if (hinh.loai === "xuc-xac") {
      for (var i = 0; i < soLuong; i++) {
        var mat = ngauNhien(1, 6);
        cacKetQua.push(mat);
        html += veMatXucXac(mat);
      }
      return gan(ban, html, cacKetQua.join(" và ") + " chấm" + (soLuong > 1 ? " (tổng " + (cacKetQua.reduce(function (a, b) { return a + b; })) + ")" : ""));
    }

    if (hinh.loai === "dong-xu") {
      for (var j = 0; j < soLuong; j++) {
        var sap = Math.random() < 0.5;
        cacKetQua.push(sap ? "Sấp" : "Ngửa");
        html += '<span class="dong-xu ' + (sap ? "sap" : "ngua") + '">' + (sap ? "S" : "N") + '</span>';
      }
      return gan(ban, html, cacKetQua.join(", "));
    }

    if (hinh.loai === "the") {
      var cacThe = hinh.nhan || [];
      if (!hinh.nhan) for (var k = 1; k <= hinh.so; k++) cacThe.push(k);
      var chon = ngauNhien(0, cacThe.length - 1);
      cacThe.forEach(function (ten, viTri) {
        html += '<span class="the-so' + (viTri === chon ? " duoc-chon" : "") + '">' + ten + '</span>';
      });
      return gan(ban, '<div class="xap-the">' + html + '</div>', "rút được thẻ " + cacThe[chon]);
    }

    if (hinh.loai === "hop-bong") {
      var cacBong = [];
      ["do", "xanh", "vang"].forEach(function (mau) {
        for (var m = 0; m < (hinh[mau] || 0); m++) cacBong.push(mau);
      });
      var bongChon = ngauNhien(0, cacBong.length - 1);
      var tenMau = { do: "đỏ", xanh: "xanh", vang: "vàng" };
      cacBong.forEach(function (mau, viTri) {
        html += '<span class="bong bong-' + mau + (viTri === bongChon ? " duoc-chon" : "") + '"></span>';
      });
      return gan(ban, '<div class="hop-bong">' + html + '</div>', "lấy được bóng " + tenMau[cacBong[bongChon]]);
    }
    return "";
  }

  function gan(ban, html, ketQua) {
    ban.innerHTML = html;
    return ketQua;
  }
}

// Một mặt xúc xắc: ô vuông kính có các chấm
function veMatXucXac(mat) {
  var html = '<span class="xuc-xac" aria-label="Mặt ' + mat + ' chấm">';
  for (var o = 0; o < 9; o++) {
    html += CHAM_XUC_XAC[mat].indexOf(o) >= 0 ? '<i class="cham"></i>' : '<i></i>';
  }
  return html + '</span>';
}

// Số nguyên ngẫu nhiên từ a đến b
function ngauNhien(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}
