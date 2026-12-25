// =========================================================
// BỘ HỎI ĐÁP DÙNG CHUNG CHO MỌI GAME
//
// Game nào cũng có phần giống nhau: thanh "câu 1/5", câu hỏi, 4 ô đáp án
// (hoặc ô nhập số), lời giải, nút "Câu tiếp". Phần đó viết MỘT lần ở đây.
// Mỗi game chỉ cần vẽ "cảnh" riêng (cái cân, đường đua, hồ sơ, xúc xắc...)
// và cho biết cảnh đổi thế nào khi trả lời đúng / sai.
//
// Cách dùng:
//   var boHoi = chayBoCauHoi(thongTin, danhSachCau, khung, khiXong, {
//     canh: "<div>...</div>",                 // HTML của cảnh, vẽ phía trên câu hỏi
//     khiHienCau: function (cau, soThuTu) {}, // gọi mỗi lần hiện câu mới
//     khiTraLoi: function (dung, cau) {},     // gọi sau khi trả lời (dung = true / false)
//     chuDung: "Chính xác!",                  // lời khen khi đúng
//     chuSai: "Chưa đúng."                    // lời nhắc khi sai
//   });
//   boHoi.hetGio();   // game có đồng hồ thì gọi hàm này khi hết giờ (tính là sai)
// =========================================================

function chayBoCauHoi(thongTin, danhSachCau, khung, khiXong, game) {
  var soCau = danhSachCau.length;
  var cauHienTai = 0;     // đang ở câu thứ mấy (đếm từ 0)
  var soDung = 0;         // số câu trả lời đúng
  var daTraLoi = false;   // câu này đã trả lời chưa (để không chấm 2 lần)

  // ----- Vẽ khung game một lần -----
  khung.innerHTML =
    '<div class="tren">' +
      '<span class="huy-hieu huy-hieu-cap" style="background: var(--c' + thongTin.chuong.so + ')">' +
        'C' + thongTin.chuong.so + ' · Màn ' + (thongTin.viTri + 1) + '</span>' +
      '<div class="thanh"><div class="thanh-day" id="thanh-cau" style="width: 0%"></div></div>' +
      '<span class="so" id="dem-cau">1/' + soCau + '</span>' +
    '</div>' +
    '<h3 style="text-align:center; margin:0">' + thongTin.man.ten + '</h3>' +
    '<div class="canh">' + (game.canh || "") + '</div>' +
    '<div class="cau-hoi" id="cau-hoi"></div>' +
    '<div id="vung-tra-loi"></div>' +
    '<div class="phan-hoi" id="phan-hoi" aria-live="polite"></div>' +
    '<div class="loi-giai an" id="loi-giai"></div>' +
    '<button class="nut nut-xanh an" id="nut-tiep" type="button">Câu tiếp ▶</button>' +
    '<span class="xp-bay" id="xp-bay"></span>';

  var nutTiep = document.getElementById("nut-tiep");
  var phanHoi = document.getElementById("phan-hoi");

  nutTiep.addEventListener("click", function () {
    cauHienTai++;
    if (cauHienTai < soCau) {
      hienCau();
    } else {
      khiXong(soDung, soCau);   // hết câu: sang màn hình kết thúc
    }
  });

  hienCau();

  // ----- Hiện câu hỏi số cauHienTai -----
  function hienCau() {
    var cau = danhSachCau[cauHienTai];
    daTraLoi = false;

    document.getElementById("dem-cau").textContent = (cauHienTai + 1) + "/" + soCau;
    document.getElementById("thanh-cau").style.width = (cauHienTai / soCau * 100) + "%";

    phanHoi.textContent = "";
    document.getElementById("loi-giai").classList.add("an");
    nutTiep.classList.add("an");

    // Nội dung câu hỏi (kèm hệ phương trình nếu có)
    var htmlCauHoi = cau.cauHoi;
    if (cau.he) {
      htmlCauHoi += '<span class="he-pt">' + taoHePhuongTrinh(cau.he) + '</span>';
    }
    document.getElementById("cau-hoi").innerHTML = htmlCauHoi;

    if (cau.kieu === "chon") {
      veOChon(cau);
    } else {
      veONhap(cau);
    }

    // Báo cho game biết để đổi cảnh (cân lệch lại, đồng hồ chạy lại...)
    if (game.khiHienCau) game.khiHienCau(cau, cauHienTai);
  }

  // ----- Kiểu trắc nghiệm: 4 ô đáp án -----
  function veOChon(cau) {
    var luoi = document.createElement("div");
    luoi.className = "luoi-dap-an";

    // Đáp án dài thì xếp 1 cột cho dễ đọc
    var coDapAnDai = cau.dapAn.some(function (chu) { return chu.length > 12; });
    if (coDapAnDai) luoi.classList.add("chu-dai");

    // Ghi nhớ vị trí gốc rồi xáo trộn, để đáp án đúng không luôn nằm ở ô đầu
    var cacViTri = cau.dapAn.map(function (chu, viTri) { return viTri; });
    xaoTron(cacViTri).forEach(function (viTriGoc) {
      var o = document.createElement("button");
      o.type = "button";
      o.className = "o-dap-an";
      o.textContent = cau.dapAn[viTriGoc];
      o.dataset.dung = viTriGoc === cau.dung ? "1" : "";
      o.addEventListener("click", function () {
        if (daTraLoi) return;
        if (o.dataset.dung) {
          o.classList.add("dung");
          traLoi(true, cau, "");
        } else {
          o.classList.add("sai");
          traLoi(false, cau, "");
        }
      });
      luoi.appendChild(o);
    });

    var vung = document.getElementById("vung-tra-loi");
    vung.innerHTML = "";
    vung.appendChild(luoi);
  }

  // ----- Kiểu nhập số: ô nhập + nút Kiểm tra -----
  function veONhap(cau) {
    document.getElementById("vung-tra-loi").innerHTML =
      '<form class="nhap-so" id="form-nhap">' +
        '<input id="o-nhap" inputmode="decimal" autocomplete="off" placeholder="?" aria-label="Đáp án">' +
        '<button class="nut nut-la" type="submit">Kiểm tra</button>' +
      '</form>';

    var oNhap = document.getElementById("o-nhap");
    oNhap.focus();

    // Dùng <form> để bấm Enter cũng là kiểm tra
    document.getElementById("form-nhap").addEventListener("submit", function (suKien) {
      suKien.preventDefault();   // không cho trang tải lại
      if (daTraLoi) return;

      // Đổi dấu trừ "−" thành "-", dấu phẩy thành dấu chấm, rồi đổi chữ sang số
      var chu = oNhap.value.trim().replace(/−/g, "-").replace(",", ".");
      if (chu === "" || isNaN(Number(chu))) {
        phanHoi.textContent = "Hãy nhập một số nhé.";
        phanHoi.style.color = "var(--chu-phu)";
        return;
      }

      if (Number(chu) === cau.dung) {
        oNhap.classList.add("dung");
        traLoi(true, cau, "");
      } else {
        oNhap.classList.add("sai");
        traLoi(false, cau, " Đáp án đúng là " + vietSo(cau.dung) + ".");
      }
    });
  }

  // ----- Chấm một câu (dùng chung cho cả 2 kiểu) -----
  function traLoi(dung, cau, themChu) {
    daTraLoi = true;
    khoaOTraLoi();

    if (dung) {
      soDung++;
      phanHoi.textContent = game.chuDung || "Chính xác!";
      phanHoi.style.color = "var(--la-dam)";

      // Chữ "+10" bay lên
      var bay = document.getElementById("xp-bay");
      bay.textContent = "+10";
      bay.classList.remove("bay-len");
      void bay.offsetWidth;          // mẹo nhỏ để hiệu ứng chạy lại từ đầu
      bay.classList.add("bay-len");
    } else {
      // Tô xanh ô đúng để học sinh thấy đáp án
      var oDung = document.querySelector('.o-dap-an[data-dung="1"]');
      if (oDung) oDung.classList.add("dung");
      phanHoi.textContent = (game.chuSai || "Chưa đúng.") + themChu;
      phanHoi.style.color = "var(--do)";
    }

    if (game.khiTraLoi) game.khiTraLoi(dung, cau);

    // Hiện lời giải và nút "Câu tiếp"
    var oLoiGiai = document.getElementById("loi-giai");
    oLoiGiai.innerHTML = "<b>Lời giải:</b> " + cau.loiGiai;
    oLoiGiai.classList.remove("an");
    document.getElementById("thanh-cau").style.width = ((cauHienTai + 1) / soCau * 100) + "%";
    nutTiep.textContent = cauHienTai + 1 < soCau ? "Câu tiếp ▶" : "Xem kết quả 🏁";
    nutTiep.classList.remove("an");
    nutTiep.focus();
  }

  // Khóa mọi ô đáp án, ô nhập, nút Kiểm tra để không bấm được nữa
  function khoaOTraLoi() {
    document.querySelectorAll("#vung-tra-loi button, #vung-tra-loi input").forEach(function (o) {
      o.disabled = true;
    });
  }

  // Những hàm game được phép gọi từ bên ngoài
  return {
    // Hết giờ mà chưa trả lời: tính là sai
    hetGio: function () {
      if (daTraLoi) return;
      var cau = danhSachCau[cauHienTai];
      var themChu = cau.kieu === "nhap" ? " Đáp án đúng là " + vietSo(cau.dung) + "." : "";
      traLoi(false, cau, " Hết giờ!" + themChu);
    },
    daTraLoi: function () { return daTraLoi; }
  };
}

// Viết số kiểu Việt Nam: 6.9 → "6,9", -2 → "−2"
function vietSo(so) {
  return String(so).replace(".", ",").replace("-", "−");
}
