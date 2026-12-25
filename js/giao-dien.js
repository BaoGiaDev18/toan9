// =========================================================
// CÁC PHẦN GIAO DIỆN DÙNG CHUNG CHO NHIỀU TRANG
// Cần nạp data/curriculum.js và js/tien-do.js TRƯỚC file này.
// =========================================================

// Vẽ đầu trang vào thẻ <header id="dau-trang"></header>
// Gồm: logo, số sao, huy hiệu cấp, thanh XP
function veDauTrang() {
  var tongDiem = tinhTongDiem();
  var cap = tinhCap(tongDiem);
  var diemTrongCap = tongDiem % DIEM_MOI_CAP;          // điểm đã có trong cấp hiện tại
  var phanTram = diemTrongCap / DIEM_MOI_CAP * 100;

  document.getElementById("dau-trang").innerHTML =
    '<div class="khung">' +
      '<a class="logo" href="index.html">Toán<span>9</span>+</a>' +
      '<a class="nut nut-vien" href="chapters.html" style="padding: 6px 14px; font-size: 1rem">Chương</a>' +
      '<span class="huy-hieu huy-hieu-sao" title="Tổng số sao">⭐ ' + tinhTongSao() + '</span>' +
      '<span class="huy-hieu huy-hieu-cap">Cấp ' + cap + '</span>' +
      '<div class="xp-nho thanh-xp" title="Điểm để lên cấp ' + (cap + 1) + '">' +
        '<div class="thanh"><div class="thanh-day" style="width: ' + phanTram + '%"></div></div>' +
        '<span class="so">' + diemTrongCap + '/' + DIEM_MOI_CAP + '</span>' +
      '</div>' +
    '</div>';
}

// Tạo HTML cho một thẻ chương (dùng ở trang chủ và trang chọn chương)
function taoTheChuong(chuong) {
  var tongMan = chuong.man.length;
  var daQua = demManDaQua(chuong);
  var coGame = chuong.man.some(function (man) { return man.game; });

  // Cộng số sao của các màn trong chương
  var tienDo = docTienDo();
  var saoChuong = 0;
  chuong.man.forEach(function (man) {
    if (tienDo[man.id]) saoChuong += tienDo[man.id].sao;
  });

  // Dòng dưới cùng của thẻ: "2/4 màn" hoặc "Sắp có"
  var ghiChu = coGame ? daQua + "/" + tongMan + " màn" : "🚧 Sắp có";

  return '<a class="the-chuong' + (coGame ? '' : ' sap-co') + '" ' +
            'href="chapters.html?chuong=' + chuong.id + '" ' +
            'style="--mau: var(--c' + chuong.so + ')">' +
      '<div class="ghi-chu-the">' +
        '<span class="so-chuong">Chương ' + chuong.so + '</span>' +
        '<span class="bieu-tuong">' + chuong.bieuTuong + '</span>' +
      '</div>' +
      '<h3>' + chuong.ten + '</h3>' +
      '<div class="thanh"><div class="thanh-day" style="width: ' + (daQua / tongMan * 100) + '%"></div></div>' +
      '<div class="ghi-chu-the"><span>' + ghiChu + '</span><span>' + (saoChuong > 0 ? '⭐ ' + saoChuong : '') + '</span></div>' +
    '</a>';
}

// Vẽ lưới tất cả thẻ chương vào một phần tử
function veLuoiChuong(phanTu) {
  var html = "";
  layLop().chuong.forEach(function (chuong) {
    html += taoTheChuong(chuong);
  });
  phanTu.innerHTML = html;
}

// ---------------- Dùng cho các game ----------------

// Xáo trộn thứ tự một mảng (trả về mảng mới, không sửa mảng cũ)
function xaoTron(mang) {
  var ketQua = mang.slice();
  for (var i = ketQua.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tam = ketQua[i];
    ketQua[i] = ketQua[j];
    ketQua[j] = tam;
  }
  return ketQua;
}

// Vẽ hệ phương trình có dấu ngoặc nhọn { bằng KaTeX.
// he = ["x + y = 10", "x - y = 4"]  →  trả về HTML
function taoHePhuongTrinh(he) {
  // Nếu không tải được KaTeX (ví dụ mất mạng) thì viết kiểu chữ thường
  if (typeof katex === "undefined") {
    return "{ " + he.join(" ; ") + " }";
  }
  // Trong KaTeX: \begin{cases} dòng 1 \\ dòng 2 \end{cases}
  // Trong chuỗi JavaScript phải viết \\ thay cho \ nên trông hơi rối.
  var congThuc = "\\begin{cases} " + he.join(" \\\\ ") + " \\end{cases}";
  return katex.renderToString(congThuc, { throwOnError: false });
}

// Tính số sao theo tỉ lệ câu đúng: từ 90% là 3 sao, 70% là 2 sao, 50% là 1 sao
function tinhSao(soDung, tongCau) {
  var tiLe = soDung / tongCau;
  if (tiLe >= 0.9) return 3;
  if (tiLe >= 0.7) return 2;
  if (tiLe >= 0.5) return 1;
  return 0;
}
