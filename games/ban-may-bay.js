// =========================================================
// GAME "PHI ĐỘI BẮN MÁY BAY" (chương 2, 3, 6: tính toán, căn, phương trình)
//
// Ý tưởng (giống game gõ chữ bắn máy bay):
//   - Câu GÕ SỐ: một máy bay địch lớn từ từ bay xuống. Gõ đáp án rồi Enter:
//     tên lửa bay lên. Đúng thì máy bay nổ tung. Sai thì máy bay bắn trả.
//   - Câu TRẮC NGHIỆM: 2 đến 4 máy bay địch, mỗi chiếc mang một đáp án.
//     Bấm vào chiếc đúng (hoặc phím 1–4) để bắn.
//   - Máy bay địch chạm vạch đỏ (hết giờ) thì tính là sai.
//
// Tính năng theo màn:
//   Màn 2 trở đi: máy bay địch lượn zíc zắc mạnh hơn.
//   Màn 4 trở đi: mây đen bay ngang, che khuất máy bay địch trong chốc lát.
//   Màn 5: TRÙM CUỐI. Máy bay trùm khổng lồ có thanh máu, mỗi câu đúng làm nó mất một khúc máu.
//
// Cách dùng giống mọi game:
//   batDauBanMayBay(thongTin, danhSachCau, khung, khiXong)
// =========================================================

// Hình máy bay (SVG), mũi hướng LÊN. Máy bay địch thì xoay 180 độ cho mũi hướng xuống.
function hinhMayBay(mauThan, mauCanh) {
  return '<svg viewBox="0 0 80 80" class="hinh-may-bay">' +
    // cánh lớn và cánh đuôi
    '<path d="M40 30 L78 50 L78 58 L40 48 L2 58 L2 50 Z" fill="' + mauCanh + '"/>' +
    '<path d="M40 64 L58 74 L58 79 L40 74 L22 79 L22 74 Z" fill="' + mauCanh + '"/>' +
    // thân
    '<path d="M40 2 C47 12 48 30 47 74 L33 74 C32 30 33 12 40 2 Z" fill="' + mauThan + '"/>' +
    // buồng lái bằng kính
    '<ellipse cx="40" cy="24" rx="4.5" ry="9" fill="#BFE6FF" stroke="#fff" stroke-width="1"/>' +
  '</svg>';
}

function batDauBanMayBay(thongTin, danhSachCau, khung, khiXong) {
  var cacDich = [];    // máy bay địch: { vat, x, y, luaChon, lech, conSong }
  var cacDan = [];     // tên lửa và đạn: { vat, x, y, dich, tocDo, khiToi }
  var cauNay = null;
  var daBan = false;   // mỗi câu chỉ được bắn một lần
  var thoiGian = 0;    // để máy bay lượn qua lại
  var ta = { vat: null, x: 0, mucTieuX: 0 };

  // Mây trôi xuống cho cảm giác đang bay lên
  var canhNen =
    '<div class="may-troi m1"></div><div class="may-troi m2"></div><div class="may-troi m3"></div>' +
    '<div class="vach-do"><span>VẠCH ĐỎ</span></div>';

  var dieuKhien =
    '<form class="buong-lai an" id="buong-lai" autocomplete="off">' +
      '<button class="nut nut-vien nut-doi-dau" id="nut-doi-dau" type="button" aria-label="Đổi dấu âm dương">±</button>' +
      '<input id="o-ban" inputmode="decimal" placeholder="Đáp án..." aria-label="Đáp án">' +
      '<button class="nut nut-cam" type="submit">🚀 Bắn</button>' +
    '</form>' +
    '<p class="chu-phu goi-y-dieu-khien" id="goi-y"></p>';

  var viTri = thongTin.viTri;
  var mauTrum = danhSachCau.length;   // máu của trùm cuối (màn 5)

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    tinhNangMoi: viTri === 4 ? "TRÙM CUỐI 👾! Mỗi câu đúng làm trùm mất một khúc máu. Hạ được trùm không?" :
                 viTri === 3 ? "Mây đen ☁️ bay ngang, che khuất máy bay địch trong chốc lát." :
                 viTri === 1 ? "Máy bay địch lượn zíc zắc mạnh hơn." : "",
    ten: "Phi đội bắn máy bay",
    bieuTuong: "✈️",
    huongDan: "Máy bay địch đang lao tới! <b>Câu điền số:</b> gõ đáp án rồi bấm Enter để bắn tên lửa. " +
              "<b>Câu trắc nghiệm:</b> bấm vào máy bay mang đáp án đúng (hoặc phím 1, 2, 3, 4). " +
              "Mỗi câu chỉ có một phát bắn. Đừng để địch chạm vạch đỏ!",
    lopSan: "san-bau-troi",
    canhNen: canhNen,
    dieuKhien: dieuKhien,
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat,
    khiHetGio: hetGio
  });

  // Trùm cuối (màn 5) và mây đen (màn 4 trở đi)
  var trum = null;
  if (viTri === 4) {
    trum = tc.taoVat("trum-cuoi", '<div class="than-trum">' + hinhMayBay("#3A3036", "#C93D52") + '</div>' +
                     '<div class="mau-trum"><div class="mau-day" id="mau-trum"></div></div>');
  }
  var mayDen = viTri >= 3 ? tc.taoVat("may-den") : null;
  var xMayDen = -300;

  // Máy bay của mình, ở dưới cùng
  ta.vat = tc.taoVat("may-bay-ta", hinhMayBay("#E8732A", "#B4501A") + '<span class="lua-duoi"></span>');
  ta.x = tc.rong() / 2;
  ta.mucTieuX = ta.x;

  // Bắn bằng ô gõ đáp án
  var oBan = document.getElementById("o-ban");
  // Nút ± : thêm hoặc bỏ dấu trừ (bàn phím số trên điện thoại thường không có dấu trừ)
  document.getElementById("nut-doi-dau").addEventListener("click", function () {
    var chu = oBan.value.trim();
    oBan.value = (chu.charAt(0) === "-" || chu.charAt(0) === "−") ? chu.slice(1) : "-" + chu;
    oBan.focus();
  });
  document.getElementById("buong-lai").addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    if (daBan || !tc.dangChoi() || cauNay.kieu !== "nhap") return;
    var chu = oBan.value.trim().replace(/−/g, "-").replace(",", ".");
    if (chu === "" || isNaN(Number(chu))) {
      tc.chuBay(ta.x, tc.cao() - 90, "Gõ một số nhé!", "chu-trang");
      return;
    }
    var dich = cacDich[0];
    banVao(dich, Number(chu) === cauNay.dung, vietSo(Number(chu)));
  });

  // Bắn bằng phím 1–4 (câu trắc nghiệm)
  tc.ganPhim(function (suKien) {
    if (!cauNay || cauNay.kieu !== "chon" || daBan || !tc.dangChoi()) return;
    var so = Number(suKien.key);
    if (so >= 1 && so <= cacDich.length) banVao(cacDich[so - 1], cacDich[so - 1].luaChon.dung, cacDich[so - 1].luaChon.chu);
  });

  // ----- Câu mới: dọn sân, cho máy bay địch xuất hiện -----
  function batDauCau(cau, luaChon) {
    cauNay = cau;
    daBan = false;
    cacDich.forEach(function (d) { d.vat.remove(); });
    cacDan.forEach(function (d) { d.vat.remove(); });
    cacDich = [];
    cacDan = [];

    var form = document.getElementById("buong-lai");
    var goiY = document.getElementById("goi-y");
    if (cau.kieu === "nhap") {
      // Một máy bay lớn, mang dấu "?"
      themDich(tc.rong() / 2, { chu: "?", dung: true }, "dich-lon", 0);
      form.classList.remove("an");
      oBan.value = "";
      oBan.disabled = false;
      oBan.focus({ preventScroll: true });
      goiY.innerHTML = "Gõ đáp án rồi bấm <span class=\"chi-phim\">Enter hoặc </span>🚀 Bắn. Số âm thì bấm ±.";
    } else {
      // Mỗi đáp án một máy bay, xếp hàng ngang
      var rong = tc.rong();
      luaChon.forEach(function (lc, i) {
        var x = rong * (i + 0.5) / luaChon.length;
        themDich(x, lc, "", i + 1);
      });
      form.classList.add("an");
      goiY.innerHTML = "Chạm vào máy bay mang đáp án đúng<span class=\"chi-phim\">, hoặc bấm phím 1 đến " + luaChon.length + "</span>.";
    }
  }

  function themDich(x, luaChon, lop, soPhim) {
    var bien = soPhim
      ? '<div class="bien-dap-an"><b>' + soPhim + '</b>' + luaChon.chu + '</div>'
      : '<div class="bien-dap-an bien-hoi">?</div>';
    var vat = tc.taoVat("may-bay-dich " + lop, '<div class="than-dich">' + hinhMayBay("#6B4E9B", "#3A3036") + '</div>' + bien);
    var dich = { vat: vat, x: x, xGoc: x, y: -60, soPhim: soPhim, luaChon: luaChon, lech: Math.random() * 6, conSong: true };
    vat.addEventListener("click", function () {
      if (cauNay.kieu === "chon" && !daBan && tc.dangChoi()) banVao(dich, luaChon.dung, luaChon.chu);
    });
    cacDich.push(dich);
  }

  // ----- Bắn tên lửa vào một máy bay địch -----
  function banVao(dich, dung, chuDaChon) {
    daBan = true;
    oBan.disabled = true;
    ta.mucTieuX = dich.x;      // máy bay mình lượn tới dưới mục tiêu
    tc.amThanh("ban");
    var tenLua = tc.taoVat("ten-lua");
    cacDan.push({
      vat: tenLua, x: ta.x, y: tc.cao() - 60, dich: dich, tocDo: 650,
      khiToi: function () {
        if (dung) {
          // Trúng! Nổ to, máy bay khác bỏ chạy
          dich.conSong = false;
          dich.vat.remove();
          tc.no(dich.x, dich.y, "#E8732A", 1.6);
          tc.amThanh("no");
          cacDich.forEach(function (d) { d.boChay = true; });
          if (trum) danhTrum();
          tc.traLoi(true);
        } else {
          // Sai: nổ nhỏ màu xám, máy bay đúng sáng lên, địch bắn trả
          tc.no(dich.x, dich.y, "#9A8F95", 0.6);
          tc.chuBay(dich.x, dich.y - 40, "Trượt! (" + chuDaChon + ")", "chu-trang");
          if (cauNay.kieu === "chon") {
            dich.conSong = false;
            dich.vat.remove();
          }
          cacDich.forEach(function (d) { if (d.luaChon.dung) d.vat.classList.add("la-dap-an"); });
          dichBanTra(dich);
          tc.traLoi(false, "Bắn trượt rồi!");
        }
      }
    });
  }

  // Trùm mất một khúc máu; hết máu thì nổ tung
  function danhTrum() {
    mauTrum--;
    document.getElementById("mau-trum").style.width = (mauTrum / danhSachCau.length * 100) + "%";
    var x = 80, y = 46;
    tc.no(x + (Math.random() - 0.5) * 80, y, "#C93D52", 0.9);
    trum.classList.remove("trung-dan");
    void trum.offsetWidth;
    trum.classList.add("trung-dan");
    if (mauTrum <= 0) {
      setTimeout(function () {
        tc.no(x, y, "#E8732A", 2.5);
        tc.no(x, y, "#F5B83D", 1.8);
        tc.amThanh("no");
        tc.chuBay(x, y + 60, "HẠ GỤC TRÙM! 🏆", "chu-cam to");
        trum.remove();
      }, 400);
    }
  }

  // Địch bắn một viên đạn xuống máy bay mình
  function dichBanTra(dich) {
    var dan = tc.taoVat("dan-dich");
    cacDan.push({
      vat: dan, x: dich.x, y: dich.y + 30, dich: ta, tocDo: 500,
      khiToi: function () {
        tc.no(ta.x, tc.cao() - 50, "#C93D52", 0.8);
        tc.amThanh("no");
        ta.vat.classList.remove("trung-dan");
        void ta.vat.offsetWidth;
        ta.vat.classList.add("trung-dan");
      }
    });
  }

  // Hết giờ: mọi máy bay địch cùng bắn xuống
  function hetGio() {
    daBan = true;
    oBan.disabled = true;
    cacDich.forEach(function (d) {
      if (d.luaChon.dung) d.vat.classList.add("la-dap-an");
      dichBanTra(d);
    });
    tc.traLoi(false, "Hết giờ! Địch đã chạm vạch đỏ.");
  }

  // ----- Mỗi khung hình: di chuyển máy bay, tên lửa -----
  function capNhat(dt) {
    thoiGian += dt;
    var cao = tc.cao();
    var yVach = cao - 120;    // vạch đỏ

    // Máy bay mình lượn tới mục tiêu, và lắc nhẹ
    ta.x += (ta.mucTieuX - ta.x) * Math.min(1, dt * 6);
    datViTri(ta.vat, ta.x, cao - 45, " rotate(" + ((ta.mucTieuX - ta.x) * 0.15) + "deg)");

    // Máy bay địch: càng gần hết giờ càng xuống thấp
    var tienDo = 1 - tc.conLai() / tc.giayMoiCau;     // 0 lúc đầu, 1 lúc hết giờ
    cacDich.forEach(function (d) {
      if (!d.conSong) return;
      if (d.boChay) {
        d.y -= 300 * dt;                              // bay vụt lên khỏi màn hình
      } else {
        var yDau = cacDich.length > 1 ? 50 : 80;     // máy bay lớn thì bắt đầu thấp hơn chút cho khỏi bị khuất
        var yMucTieu = yDau + (yVach - yDau) * tienDo;
        // Sân hẹp (điện thoại): máy bay chẵn bay thấp hơn một chút để biển đáp án không đè lên nhau
        if (cacDich.length > 1 && tc.rong() < 500 && d.soPhim % 2 === 0) yMucTieu = Math.min(yMucTieu + 55, yVach);
        d.y += (yMucTieu - d.y) * Math.min(1, dt * 3);
        var bienDo = cacDich.length > 1 ? (viTri >= 1 ? 34 : 14) : tc.rong() * (viTri >= 1 ? 0.32 : 0.25);
        if (cacDich.length > 1 && tc.rong() < 500) bienDo = Math.min(bienDo, 12);
        var nhip = viTri >= 1 ? 1.6 : 0.9;
        d.x = (cacDich.length > 1 ? d.xGoc : tc.rong() / 2) + Math.sin(thoiGian * nhip + d.lech) * bienDo;
        d.x = Math.max(40, Math.min(tc.rong() - 40, d.x));   // biển đáp án không lọt ra ngoài mép sân
      }
      datViTri(d.vat, d.x, d.y, " rotate(" + Math.cos(thoiGian * 0.9 + d.lech) * 6 + "deg)");
    });

    if (trum) datViTri(trum, 80, 46 + Math.sin(thoiGian) * 6);
    if (mayDen) {
      xMayDen += 70 * dt;
      if (xMayDen > tc.rong() + 300) xMayDen = -300 - Math.random() * 300;
      datViTri(mayDen, xMayDen, 110);
    }

    // Tên lửa / đạn bay thẳng về mục tiêu (mục tiêu có thể đang di chuyển)
    cacDan = cacDan.filter(function (dan) {
      var dichX = dan.dich.x;
      var dichY = dan.dich === ta ? cao - 50 : dan.dich.y;
      var dx = dichX - dan.x, dy = dichY - dan.y;
      var xa = Math.sqrt(dx * dx + dy * dy);
      if (xa < 18) {
        dan.vat.remove();
        dan.khiToi();
        return false;
      }
      dan.x += dx / xa * dan.tocDo * dt;
      dan.y += dy / xa * dan.tocDo * dt;
      var goc = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      datViTri(dan.vat, dan.x, dan.y, " rotate(" + goc + "deg)");
      return true;
    });
  }
}
