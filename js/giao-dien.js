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
      '<a class="nut nut-vien" href="leaderboard.html" style="padding: 6px 14px; font-size: 1rem" title="Bảng xếp hạng">🏆<span class="an-tren-dt"> Xếp hạng</span></a>' +
      '<span class="huy-hieu huy-hieu-sao" title="Tổng số sao">⭐ ' + tinhTongSao() + '</span>' +
      '<span class="huy-hieu huy-hieu-cap">Cấp ' + cap + '</span>' +
      '<div class="xp-nho thanh-xp" title="Điểm để lên cấp ' + (cap + 1) + '">' +
        '<div class="thanh"><div class="thanh-day" style="width: ' + phanTram + '%"></div></div>' +
        '<span class="so">' + diemTrongCap + '/' + DIEM_MOI_CAP + '</span>' +
      '</div>' +
      taoNutTaiKhoan() +
    '</div>';
}

// Nút tài khoản ở đầu trang: "Đăng nhập", hoặc tên người đang đăng nhập (bấm để xem trang cá nhân)
function taoNutTaiKhoan() {
  if (typeof coFirebase === "undefined" || !coFirebase) return "";   // chưa cài Firebase thì không hiện
  if (!daBietTaiKhoan) return '<span class="nut-tai-khoan chu-phu">…</span>';
  if (nguoiDung) {
    return '<a class="nut nut-vien nut-tai-khoan" href="profile.html" title="Trang cá nhân">👤 ' +
             thoatHtml(tenNguoiDung) + '</a>';
  }
  return '<a class="nut nut-cam nut-tai-khoan" href="login.html">Đăng nhập</a>';
}

// Tên do người dùng tự gõ, nên phải "thoát" các ký tự đặc biệt trước khi đưa vào HTML
// (nếu không, ai đó đặt tên là <script>... thì trang sẽ chạy code đó)
function thoatHtml(chu) {
  return String(chu)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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

// Vẽ con đường cong nối các nút màn trong lộ trình (trang chương).
// Đoạn đã đi qua (tới màn đã qua cuối cùng) tô xanh lá, đoạn còn lại là nét đứt mờ.
// Gọi lại khi đổi cỡ cửa sổ vì vị trí các nút thay đổi.
function veDuongNoi(loTrinh) {
  var cu = loTrinh.querySelector(".duong-noi");
  if (cu) cu.remove();
  var cacNut = loTrinh.querySelectorAll(".nut-man");
  if (cacNut.length < 2) return;

  var khung = loTrinh.getBoundingClientRect();
  var diem = [];           // tâm của từng nút, tính theo góc trên trái của lộ trình
  var soDaQua = 0;         // số nút liền nhau từ đầu đã qua
  cacNut.forEach(function (nut, i) {
    var o = nut.getBoundingClientRect();
    diem.push({ x: o.left - khung.left + o.width / 2, y: o.top - khung.top + o.height / 2 });
    if (nut.classList.contains("da-qua") && soDaQua === i) soDaQua++;
  });

  // Đường cong mềm: từ điểm này sang điểm kia uốn theo đường cong Bézier
  function taoDuong(tu, den) {
    var d = "M" + diem[tu].x + "," + diem[tu].y;
    for (var i = tu + 1; i <= den; i++) {
      var a = diem[i - 1], b = diem[i], giua = (a.y + b.y) / 2;
      d += " C" + a.x + "," + giua + " " + b.x + "," + giua + " " + b.x + "," + b.y;
    }
    return d;
  }
  // Đi qua hết các nút đã qua, rồi thêm một đoạn tới nút đang mở
  var denXanh = Math.min(soDaQua, diem.length - 1);

  var svg = '<svg class="duong-noi" width="' + khung.width + '" height="' + khung.height + '" aria-hidden="true">' +
    '<path class="duong-nen" d="' + taoDuong(0, diem.length - 1) + '"/>' +
    (soDaQua > 0 ? '<path class="duong-da-qua" d="' + taoDuong(0, denXanh) + '"/>' : '') +
  '</svg>';
  loTrinh.insertAdjacentHTML("beforeend", svg);   // để cuối, không làm lệch thứ tự ziczac (nth-child) của các màn
}

// ---------------- Dùng cho các game ----------------

// Mỗi lượt chơi lấy ngẫu nhiên vài câu trong kho câu của màn, thứ tự cũng ngẫu nhiên,
// để chơi lại không thể chỉ nhớ đáp án. Tối đa 6 câu (firestore.rules tính mỗi màn ≤ 60 điểm).
var SO_CAU_MOI_LUOT = 6;

function chonCauHoi(khoCau) {
  return xaoTron(khoCau).slice(0, SO_CAU_MOI_LUOT);
}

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
