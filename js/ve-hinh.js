// =========================================================
// VẼ HÌNH MINH HỌA CHO CÂU HỎI (bằng SVG)
//
// Câu hỏi trong data/questions/lop9.js có thể có thêm trường "hinh", ví dụ:
//   hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" }
// Hàm veHinh(hinh) đọc "loai" rồi gọi hàm vẽ tương ứng, trả về chuỗi <svg>.
//
// Quy ước nhãn: chữ nào là "?" (hoặc có dấu ?) sẽ tô CAM cho nổi bật,
// đó là thứ câu hỏi muốn tìm.
//
// Muốn thêm loại hình mới: viết thêm một hàm veXxx(h) rồi thêm vào CAC_HINH.
// =========================================================

// Màu dùng trong hình (giống style.css)
var MAU_NET = "#3A3036";      // nét vẽ chính
var MAU_PHU = "#7D6B70";      // nét phụ, nét đứt
var MAU_HOI = "#E8732A";      // thứ cần tìm
var MAU_KINH = "rgba(255,255,255,0.55)";
var MAU_TO = "rgba(232,115,42,0.18)";   // tô cam nhạt

// Bảng tra: tên loại hình → hàm vẽ
var CAC_HINH = {
  "tam-giac-vuong": veTamGiacVuong,
  "diem-duong-tron": veDiemVaDuongTron,
  "duong-tron": veDuongTron,
  "goc-o-tam": veGocOTam,
  "hinh-quat": veHinhQuat,
  "vanh-khuyen": veVanhKhuyen,
  "duong-thang-duong-tron": veDuongThangVaDuongTron,
  "tiep-tuyen": veTiepTuyen,
  "hai-tiep-tuyen": veHaiTiepTuyen,
  "hai-duong-tron": veHaiDuongTron,
  "goc-noi-tiep": veGocNoiTiep,
  "tam-giac-noi-tiep": veTamGiacNoiTiep,
  "duong-tron-noi-tiep": veDuongTronNoiTiep,
  "tu-giac-noi-tiep": veTuGiacNoiTiep,
  "da-giac-deu": veDaGiacDeu,
  "parabol": veParabol,
  "day-so": veDaySo,
  "bieu-do-cot": veBieuDoCot,
  "bieu-do-quat": veBieuDoQuat,
  "tru": veHinhTru,
  "non": veHinhNon,
  "cau": veHinhCau
};

function veHinh(hinh) {
  var hamVe = CAC_HINH[hinh.loai];
  if (!hamVe) return "";
  return '<svg class="hinh-svg" viewBox="0 0 300 220" role="img" aria-label="Hình minh họa">' +
           hamVe(hinh) +
         '</svg>';
}

// ---------------- Các mảnh nhỏ dùng nhiều lần ----------------

// Chữ (nhãn). Chữ có dấu "?" thì tô cam, đậm hơn.
function chu(x, y, noiDung, canLe) {
  if (noiDung === undefined || noiDung === null || noiDung === "") return "";
  var laHoi = String(noiDung).indexOf("?") >= 0;
  return '<text x="' + x + '" y="' + y + '" text-anchor="' + (canLe || "middle") + '"' +
         ' class="' + (laHoi ? "nhan-hoi" : "nhan-hinh") + '">' + noiDung + '</text>';
}

// Đoạn thẳng. kieu: "" (nét liền), "dut" (nét đứt), "hoi" (cam, đậm)
function doan(x1, y1, x2, y2, kieu) {
  var mau = kieu === "hoi" ? MAU_HOI : kieu === "dut" ? MAU_PHU : MAU_NET;
  var day = kieu === "hoi" ? 3.5 : 2;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + mau + '"' +
         ' stroke-width="' + day + '" stroke-linecap="round"' + (kieu === "dut" ? ' stroke-dasharray="5 4"' : '') + '/>';
}

// Một điểm (chấm tròn) kèm tên điểm, lệch đi (dx, dy) cho khỏi đè nét
function diem(x, y, ten, dx, dy) {
  return '<circle cx="' + x + '" cy="' + y + '" r="3.5" fill="' + MAU_NET + '"/>' +
         chu(x + (dx || 0), y + (dy || 0), ten);
}

// Đường tròn tâm (x, y) bán kính r
function tron(x, y, r, toMau, kieu) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (toMau || MAU_KINH) + '"' +
         ' stroke="' + (kieu === "hoi" ? MAU_HOI : MAU_NET) + '" stroke-width="2"' +
         (kieu === "dut" ? ' stroke-dasharray="5 4"' : '') + '/>';
}

// Điểm trên đường tròn tâm (cx, cy) bán kính r, ở góc "goc" độ
// (0° là bên phải, 90° là phía trên, giống trên lớp)
function diemTren(cx, cy, r, goc) {
  var rad = goc * Math.PI / 180;
  return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
}

// Cung tròn từ góc "tu" tới góc "den" (đi ngược chiều kim đồng hồ)
function cung(cx, cy, r, tu, den, kieu) {
  var a = diemTren(cx, cy, r, tu), b = diemTren(cx, cy, r, den);
  var doLon = ((den - tu) % 360 + 360) % 360 > 180 ? 1 : 0;
  var mau = kieu === "hoi" ? MAU_HOI : MAU_NET;
  return '<path d="M' + a[0] + ',' + a[1] + ' A' + r + ',' + r + ' 0 ' + doLon + ',0 ' + b[0] + ',' + b[1] + '"' +
         ' fill="none" stroke="' + mau + '" stroke-width="' + (kieu === "hoi" ? 5 : 1.8) + '" stroke-linecap="round"/>';
}

// Góc vuông: ô vuông nhỏ ở đỉnh (x, y), hai cạnh đi theo hướng (ux, uy) và (vx, vy) (đã chia độ dài)
function gocVuong(x, y, ux, uy, vx, vy) {
  var k = 12;
  return '<path d="M' + (x + ux * k) + ',' + (y + uy * k) + ' L' + (x + ux * k + vx * k) + ',' + (y + uy * k + vy * k) +
         ' L' + (x + vx * k) + ',' + (y + vy * k) + '" fill="none" stroke="' + MAU_NET + '" stroke-width="1.5"/>';
}

// Hướng (đã chia độ dài) từ điểm p tới điểm q
function huong(p, q) {
  var dx = q[0] - p[0], dy = q[1] - p[1], dai = Math.sqrt(dx * dx + dy * dy);
  return [dx / dai, dy / dai];
}

// Góc (độ, kiểu trên lớp) của hướng từ p tới q
function gocCua(p, q) {
  return Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI;
}

// Đánh dấu góc ở đỉnh p, nằm giữa hai tia p→q1 và p→q2, kèm nhãn
function danhDauGoc(p, q1, q2, nhan, banKinh) {
  var g1 = gocCua(p, q1), g2 = gocCua(p, q2);
  // Luôn vẽ cung nhỏ hơn 180°
  var hieu = ((g2 - g1) % 360 + 360) % 360;
  if (hieu > 180) { var t = g1; g1 = g2; g2 = t; hieu = 360 - hieu; }
  var r = banKinh || 24;
  var giua = g1 + hieu / 2;
  var viTriChu = diemTren(p[0], p[1], r + 16, giua);
  var kieu = String(nhan || "").indexOf("?") >= 0 ? "hoi" : "";
  return cungNho(p, r, g1, g1 + hieu, kieu) + chu(viTriChu[0], viTriChu[1] + 5, nhan);
}
function cungNho(p, r, tu, den, kieu) {
  var a = diemTren(p[0], p[1], r, tu), b = diemTren(p[0], p[1], r, den);
  return '<path d="M' + a[0] + ',' + a[1] + ' A' + r + ',' + r + ' 0 0,0 ' + b[0] + ',' + b[1] + '"' +
         ' fill="none" stroke="' + (kieu === "hoi" ? MAU_HOI : MAU_NET) + '" stroke-width="' + (kieu === "hoi" ? 3 : 1.5) + '"/>';
}

// Nhãn đặt ở giữa đoạn p–q, đẩy ra ngoài một đoạn theo hướng (nx, ny)
function nhanCanh(p, q, noiDung, nx, ny) {
  return chu((p[0] + q[0]) / 2 + nx, (p[1] + q[1]) / 2 + ny + 5, noiDung);
}

// ---------------- CHƯƠNG 4: tam giác vuông ----------------
// h = { AB, AC, BC, gocB, gocC, dinh: ["A","B","C"], vat: "🌳" }
// A là đỉnh góc vuông (dưới trái), B dưới phải, C trên trái.
function veTamGiacVuong(h) {
  var A = [70, 180], B = [250, 180], C = [70, 45];
  var ten = h.dinh || ["A", "B", "C"];
  var kieuCanh = function (nhan) { return String(nhan || "").indexOf("?") >= 0 ? "hoi" : ""; };
  var s = '<polygon points="' + A + ' ' + B + ' ' + C + '" fill="' + MAU_KINH + '"/>';
  s += doan(A[0], A[1], B[0], B[1], kieuCanh(h.AB));
  s += doan(A[0], A[1], C[0], C[1], kieuCanh(h.AC));
  s += doan(B[0], B[1], C[0], C[1], kieuCanh(h.BC));
  s += gocVuong(A[0], A[1], 1, 0, 0, -1);
  s += nhanCanh(A, B, h.AB, 0, 20);
  s += chu(A[0] - 12, (A[1] + C[1]) / 2 + 5, h.AC, "end");
  s += nhanCanh(B, C, h.BC, 16, -12);
  if (h.gocB) s += danhDauGoc(B, A, C, h.gocB, 28);
  if (h.gocC) s += danhDauGoc(C, A, B, h.gocC, 24);
  s += chu(A[0] - 12, A[1] + 16, ten[0]) + chu(B[0] + 12, B[1] + 16, ten[1]) + chu(C[0] - 12, C[1] - 6, ten[2]);
  if (h.vat) s += '<text x="' + (C[0] + 30) + '" y="' + (C[1] + 4) + '" font-size="30">' + h.vat + '</text>';
  return s;
}

// ---------------- CHƯƠNG 5, 9: đường tròn ----------------
var O_X = 150, O_Y = 108, R_VE = 80;   // tâm và bán kính đường tròn trên hình

// Điểm M so với đường tròn (O; R): h = { R: 5, OM: 3 }
function veDiemVaDuongTron(h) {
  var tiLe = 85 / Math.max(h.R, h.OM);        // đổi cm ra điểm ảnh cho vừa khung
  var r = h.R * tiLe;
  var M = diemTren(O_X, O_Y, h.OM * tiLe, 25);
  var Q = diemTren(O_X, O_Y, r, 200);
  return tron(O_X, O_Y, r) +
         doan(O_X, O_Y, Q[0], Q[1], "dut") + chu((O_X + Q[0]) / 2 - 4, (O_Y + Q[1]) / 2 + 18, "R = " + h.R) +
         doan(O_X, O_Y, M[0], M[1], "hoi") + chu((O_X + M[0]) / 2 - 6, (O_Y + M[1]) / 2 - 10, "OM = " + h.OM) +
         diem(O_X, O_Y, "O", -4, 18) + diem(M[0], M[1], "M", 12, -6);
}

// Đường tròn chung: h = { R: "4 cm", duongKinh: "?", truc: true, to: true, chuVi: true }
function veDuongTron(h) {
  var s = tron(O_X, O_Y, R_VE, h.to ? MAU_TO : MAU_KINH, h.chuVi ? "hoi" : "");
  if (h.truc) {
    [0, 45, 90, 135].forEach(function (g) {
      var a = diemTren(O_X, O_Y, R_VE + 18, g), b = diemTren(O_X, O_Y, R_VE + 18, g + 180);
      s += doan(a[0], a[1], b[0], b[1], "dut");
    });
  }
  if (h.R) {
    var P = diemTren(O_X, O_Y, R_VE, 35);
    s += doan(O_X, O_Y, P[0], P[1]) + chu((O_X + P[0]) / 2 - 10, (O_Y + P[1]) / 2 - 8, "R = " + h.R);
  }
  if (h.duongKinh) {
    s += doan(O_X - R_VE, O_Y, O_X + R_VE, O_Y, String(h.duongKinh).indexOf("?") >= 0 ? "hoi" : "");
    s += chu(O_X, O_Y + 22, "d = " + h.duongKinh);
  }
  return s + diem(O_X, O_Y, "O", 0, -10);
}

// Góc ở tâm: h = { goc: 70, nhanGoc: "70°", nhanCung: "?", cungLon: false }
function veGocOTam(h) {
  var gA = 90 + h.goc / 2, gB = 90 - h.goc / 2;
  var A = diemTren(O_X, O_Y, R_VE, gA), B = diemTren(O_X, O_Y, R_VE, gB);
  var s = tron(O_X, O_Y, R_VE);
  s += h.cungLon ? cung(O_X, O_Y, R_VE, gA, gB + 360, "hoi") : cung(O_X, O_Y, R_VE, gB, gA, "hoi");
  s += doan(O_X, O_Y, A[0], A[1]) + doan(O_X, O_Y, B[0], B[1]);
  s += danhDauGoc([O_X, O_Y], A, B, h.nhanGoc, 20);
  var viTriCung = h.cungLon ? diemTren(O_X, O_Y, R_VE + 16, 270) : diemTren(O_X, O_Y, R_VE + 14, 90);
  s += chu(viTriCung[0], viTriCung[1] + (h.cungLon ? 10 : 0), h.nhanCung ? "cung " + h.nhanCung : "");
  return s + diem(O_X, O_Y, "O", 0, 20) + diem(A[0], A[1], "A", -12, -4) + diem(B[0], B[1], "B", 12, -4);
}

// Hình quạt: h = { goc: 90, R: "6 cm", chiCung: true (chỉ tô cung, không tô quạt) }
function veHinhQuat(h) {
  var A = diemTren(O_X, O_Y, R_VE, 0), B = diemTren(O_X, O_Y, R_VE, h.goc);
  var s = tron(O_X, O_Y, R_VE);
  if (!h.chiCung) {
    s += '<path d="M' + O_X + ',' + O_Y + ' L' + A[0] + ',' + A[1] + ' A' + R_VE + ',' + R_VE + ' 0 ' +
         (h.goc > 180 ? 1 : 0) + ',0 ' + B[0] + ',' + B[1] + ' Z" fill="' + MAU_TO + '" stroke="' + MAU_HOI + '" stroke-width="2.5"/>';
  } else {
    s += cung(O_X, O_Y, R_VE, 0, h.goc, "hoi");
  }
  s += doan(O_X, O_Y, A[0], A[1]) + doan(O_X, O_Y, B[0], B[1]);
  s += danhDauGoc([O_X, O_Y], A, B, h.goc + "°", 18);
  s += chu((O_X + A[0]) / 2, O_Y + 18, "R = " + h.R);
  return s + diem(O_X, O_Y, "O", -12, 4);
}

// Hình vành khuyên giữa hai đường tròn đồng tâm: h = { R: 5, r: 3 }
function veVanhKhuyen(h) {
  var r = R_VE * h.r / h.R;
  var s = '<path fill-rule="evenodd" fill="' + MAU_TO + '" stroke="' + MAU_NET + '" stroke-width="2" d="' +
          'M' + (O_X - R_VE) + ',' + O_Y + ' a' + R_VE + ',' + R_VE + ' 0 1,0 ' + (2 * R_VE) + ',0 a' + R_VE + ',' + R_VE + ' 0 1,0 ' + (-2 * R_VE) + ',0 ' +
          'M' + (O_X - r) + ',' + O_Y + ' a' + r + ',' + r + ' 0 1,0 ' + (2 * r) + ',0 a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0"/>';
  var P = diemTren(O_X, O_Y, R_VE, 40), Q = diemTren(O_X, O_Y, r, 160);
  s += doan(O_X, O_Y, P[0], P[1]) + chu(P[0] + 4, P[1] - 6, "R = " + h.R);
  s += doan(O_X, O_Y, Q[0], Q[1]) + chu((O_X + Q[0]) / 2, (O_Y + Q[1]) / 2 - 8, "r = " + h.r);
  return s + diem(O_X, O_Y, "O", 0, 20);
}

// Đường thẳng a cách tâm O một khoảng d: h = { R: 5, d: 3 }
function veDuongThangVaDuongTron(h) {
  var tiLe = 70 / h.R;
  var r = h.R * tiLe, y = O_Y - 10 + h.d * tiLe, oy = O_Y - 10;
  var P = diemTren(O_X, oy, r, 150);
  return tron(O_X, oy, r) +
         doan(10, y, 290, y, "hoi") + chu(282, y - 8, "a") +
         doan(O_X, oy, O_X, y, "dut") + chu(O_X + 8, (oy + y) / 2 + 5, "d = " + h.d, "start") +
         gocVuong(O_X, y, 1, 0, 0, -1) +
         doan(O_X, oy, P[0], P[1]) + chu((O_X + P[0]) / 2 - 4, (oy + P[1]) / 2 - 14, "R = " + h.R, "end") +
         diem(O_X, oy, "O", 14, 4);
}

// Tiếp tuyến MA (vuông góc với bán kính OA): h = { OA: "3", OM: "5", MA: "?" }
function veTiepTuyen(h) {
  var O = [95, 120], r = 62, M = [260, 120];
  var OM = M[0] - O[0];
  var goc = Math.acos(r / OM) * 180 / Math.PI;     // góc AOM
  var A = diemTren(O[0], O[1], r, goc);
  var kieu = function (nhan) { return String(nhan || "").indexOf("?") >= 0 ? "hoi" : ""; };
  var uAO = huong(A, O), uAM = huong(A, M);
  return tron(O[0], O[1], r) +
         doan(O[0], O[1], A[0], A[1], kieu(h.OA)) + doan(O[0], O[1], M[0], M[1], kieu(h.OM)) +
         doan(A[0], A[1], M[0], M[1], kieu(h.MA)) +
         gocVuong(A[0], A[1], uAO[0], uAO[1], uAM[0], uAM[1]) +
         chu((O[0] + A[0]) / 2 - 12, (O[1] + A[1]) / 2, h.OA) +
         chu((O[0] + M[0]) / 2 + 20, O[1] + 20, h.OM) +
         chu((A[0] + M[0]) / 2 + 12, (A[1] + M[1]) / 2 - 8, h.MA) +
         diem(O[0], O[1], "O", -12, 4) + diem(A[0], A[1], "A", -4, -10) + diem(M[0], M[1], "M", 12, 4);
}

// Hai tiếp tuyến MA, MB từ cùng một điểm M: h = { MA: "7", MB: "?" }
function veHaiTiepTuyen(h) {
  var O = [95, 110], r = 58, M = [262, 110];
  var goc = Math.acos(r / (M[0] - O[0])) * 180 / Math.PI;
  var A = diemTren(O[0], O[1], r, goc), B = diemTren(O[0], O[1], r, -goc);
  var kieu = function (nhan) { return String(nhan || "").indexOf("?") >= 0 ? "hoi" : ""; };
  return tron(O[0], O[1], r) +
         doan(A[0], A[1], M[0], M[1], kieu(h.MA)) + doan(B[0], B[1], M[0], M[1], kieu(h.MB)) +
         doan(O[0], O[1], A[0], A[1], "dut") + doan(O[0], O[1], B[0], B[1], "dut") +
         chu((A[0] + M[0]) / 2 + 6, (A[1] + M[1]) / 2 - 10, h.MA) +
         chu((B[0] + M[0]) / 2 + 6, (B[1] + M[1]) / 2 + 22, h.MB) +
         diem(O[0], O[1], "O", -12, 4) + diem(A[0], A[1], "A", -2, -10) + diem(B[0], B[1], "B", -2, 20) +
         diem(M[0], M[1], "M", 14, 4);
}

// Hai đường tròn (O; R) và (O'; r), OO' = d: h = { R: 5, r: 3, d: 8 }
function veHaiDuongTron(h) {
  var tiLe = Math.min(250 / Math.max(h.R + h.d + h.r, 2 * h.R), 190 / (2 * h.R));
  var R = h.R * tiLe, r = h.r * tiLe;
  var rong = Math.max(h.R + h.d + h.r, 2 * h.R) * tiLe;
  var Ox = 150 - rong / 2 + R, O2x = Ox + h.d * tiLe, y = 105;
  return tron(Ox, y, R) + tron(O2x, y, r, MAU_TO) +
         doan(Ox, y, O2x, y, "dut") + chu((Ox + O2x) / 2, 212, "R = " + h.R + ", r = " + h.r + ", OO' = " + h.d) +
         diem(Ox, y, "O", 0, -10) + diem(O2x, y, "O'", 0, -10);
}

// Góc nội tiếp ACB chắn cung AB:
// h = { goc: 50, nhanGoc: "?", nhanCung: "100°", gocTam: "80°" (vẽ thêm góc ở tâm), haiGoc: true (thêm góc ADB) }
function veGocNoiTiep(h) {
  // A, B đối xứng qua đáy đường tròn; góc ở tâm AOB = 2 × góc nội tiếp
  var A = diemTren(O_X, O_Y, R_VE, 270 - h.goc), B = diemTren(O_X, O_Y, R_VE, 270 + h.goc);
  var C = diemTren(O_X, O_Y, R_VE, 75);
  var s = tron(O_X, O_Y, R_VE) + cung(O_X, O_Y, R_VE, 270 - h.goc, 270 + h.goc, "hoi");
  s += doan(C[0], C[1], A[0], A[1]) + doan(C[0], C[1], B[0], B[1]);
  if (h.goc !== 90) s += doan(A[0], A[1], B[0], B[1], "dut");
  s += danhDauGoc(C, A, B, h.nhanGoc, 22);
  if (h.haiGoc) {
    var D = diemTren(O_X, O_Y, R_VE, 145);
    s += doan(D[0], D[1], A[0], A[1]) + doan(D[0], D[1], B[0], B[1]) + danhDauGoc(D, A, B, h.nhanGoc2, 22);
    s += diem(D[0], D[1], "D", -12, -4);
  }
  if (h.gocTam) {
    s += doan(O_X, O_Y, A[0], A[1], "dut") + doan(O_X, O_Y, B[0], B[1], "dut");
    s += danhDauGoc([O_X, O_Y], A, B, h.gocTam, 16);
  }
  var viTriCung = diemTren(O_X, O_Y, R_VE + 14, 270);
  if (h.nhanCung) s += chu(viTriCung[0], viTriCung[1] + 6, "cung " + h.nhanCung);
  return s + diem(O_X, O_Y, "", 0, 0) + diem(A[0], A[1], "A", -12, 8) + diem(B[0], B[1], "B", 12, 8) + diem(C[0], C[1], "C", 4, -10);
}

// Tam giác ABC nội tiếp đường tròn (O):
// h = { vuong: true (góc A vuông, BC là đường kính), AB, AC, BC, trungTruc: true }
function veTamGiacNoiTiep(h) {
  var A, B, C;
  if (h.vuong) {
    A = diemTren(O_X, O_Y, R_VE, 62); B = diemTren(O_X, O_Y, R_VE, 180); C = diemTren(O_X, O_Y, R_VE, 0);
  } else {
    A = diemTren(O_X, O_Y, R_VE, 100); B = diemTren(O_X, O_Y, R_VE, 215); C = diemTren(O_X, O_Y, R_VE, 325);
  }
  var s = tron(O_X, O_Y, R_VE, MAU_TO, "hoi");
  s += '<polygon points="' + A + ' ' + B + ' ' + C + '" fill="' + MAU_KINH + '" stroke="' + MAU_NET + '" stroke-width="2"/>';
  if (h.vuong) {
    var u = huong(A, B), v = huong(A, C);
    s += gocVuong(A[0], A[1], u[0], u[1], v[0], v[1]);
  }
  if (h.trungTruc) {
    [[A, B], [B, C], [C, A]].forEach(function (cap) {
      var giua = [(cap[0][0] + cap[1][0]) / 2, (cap[0][1] + cap[1][1]) / 2];
      var u = huong([O_X, O_Y], giua);
      s += doan(O_X - u[0] * 15, O_Y - u[1] * 15, giua[0] + u[0] * 25, giua[1] + u[1] * 25, "dut");
    });
  }
  s += nhanCanh(A, B, h.AB, -14, -6) + nhanCanh(A, C, h.AC, 14, -6) + nhanCanh(B, C, h.BC, 0, h.vuong ? 16 : 18);
  return s + diem(O_X, O_Y, "O", 0, h.vuong ? -8 : 18) +
         diem(A[0], A[1], "A", 0, -10) + diem(B[0], B[1], "B", -12, 8) + diem(C[0], C[1], "C", 12, 8);
}

// Đường tròn nội tiếp tam giác (tiếp xúc 3 cạnh), tâm là giao 3 đường phân giác
function veDuongTronNoiTiep() {
  var A = [150, 20], B = [40, 195], C = [265, 195];
  var a = khoangCach(B, C), b = khoangCach(A, C), c = khoangCach(A, B);
  var I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
  var p = (a + b + c) / 2;
  var r = Math.sqrt((p - a) * (p - b) * (p - c) / p);
  var s = '<polygon points="' + A + ' ' + B + ' ' + C + '" fill="' + MAU_KINH + '" stroke="' + MAU_NET + '" stroke-width="2"/>';
  s += tron(I[0], I[1], r, MAU_TO, "hoi");
  [A, B, C].forEach(function (dinh) { s += doan(dinh[0], dinh[1], I[0], I[1], "dut"); });
  return s + diem(I[0], I[1], "I", 10, -6) + chu(A[0], A[1] - 6, "A") + chu(B[0] - 10, B[1] + 14, "B") + chu(C[0] + 10, C[1] + 14, "C");
}
function khoangCach(p, q) {
  return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]));
}

// Tứ giác ABCD nội tiếp: h = { A: "70°", B: "", C: "?", D: "" } (nhãn góc ở mỗi đỉnh)
function veTuGiacNoiTiep(h) {
  var cacGoc = { A: 140, B: 215, C: 310, D: 35 };
  var P = {};
  Object.keys(cacGoc).forEach(function (ten) { P[ten] = diemTren(O_X, O_Y, R_VE, cacGoc[ten]); });
  var s = tron(O_X, O_Y, R_VE);
  s += '<polygon points="' + P.A + ' ' + P.B + ' ' + P.C + ' ' + P.D + '" fill="' + MAU_KINH + '" stroke="' + MAU_NET + '" stroke-width="2"/>';
  var ke = { A: ["D", "B"], B: ["A", "C"], C: ["B", "D"], D: ["C", "A"] };
  Object.keys(cacGoc).forEach(function (ten) {
    if (h[ten]) s += danhDauGoc(P[ten], P[ke[ten][0]], P[ke[ten][1]], h[ten], 20);
    var ngoai = diemTren(O_X, O_Y, R_VE + 14, cacGoc[ten]);
    s += diem(P[ten][0], P[ten][1], "", 0, 0) + chu(ngoai[0], ngoai[1] + 5, ten);
  });
  return s;
}

// Đa giác đều n cạnh: h = { n: 6, canh: "3 cm", banKinh: "?", gocTrong: "?", quay: "?" }
function veDaGiacDeu(h) {
  var n = h.n, r = 85, cx = 150, cy = 112;
  var batDau = n % 2 === 0 ? 90 + 180 / n : 90;   // để cạnh dưới nằm ngang
  var P = [];
  for (var i = 0; i < n; i++) P.push(diemTren(cx, cy, r, batDau + i * 360 / n));
  var s = '';
  if (h.banKinh) s += tron(cx, cy, r, "none", "dut");
  s += '<polygon points="' + P.join(" ") + '" fill="' + MAU_TO + '" stroke="' + MAU_NET + '" stroke-width="2"/>';
  if (h.canh) {
    // nhãn cạnh: cạnh nằm thấp nhất
    var k = Math.floor(n / 2) - (n % 2 === 0 ? 1 : 0);
    if (n === 3) k = 1;
    var giua = [(P[k][0] + P[k + 1][0]) / 2, (P[k][1] + P[k + 1][1]) / 2];
    var u = huong([cx, cy], giua);
    s += chu(giua[0] + u[0] * 18, giua[1] + u[1] * 18 + 5, h.canh);
  }
  if (h.banKinh) {
    s += doan(cx, cy, P[0][0], P[0][1], String(h.banKinh).indexOf("?") >= 0 ? "hoi" : "");
    s += chu((cx + P[0][0]) / 2 + 14, (cy + P[0][1]) / 2, "R = " + h.banKinh, "start");
  }
  if (h.gocTrong) s += danhDauGoc(P[0], P[n - 1], P[1], h.gocTrong, 20);
  if (h.quay) {
    // mũi tên cong quanh tâm: phép quay
    s += '<path d="M' + (cx + 26) + ',' + cy + ' A26,26 0 1,0 ' + cx + ',' + (cy + 26) + '" fill="none" stroke="' + MAU_HOI + '" stroke-width="2.5"/>' +
         '<path d="M' + (cx - 6) + ',' + (cy + 20) + ' L' + cx + ',' + (cy + 26) + ' L' + (cx - 6) + ',' + (cy + 32) + '" fill="none" stroke="' + MAU_HOI + '" stroke-width="2.5"/>' +
         chu(cx, cy - 34, "quay " + h.quay);
  }
  return s + diem(cx, cy, "O", 10, 16);
}

// ---------------- CHƯƠNG 6: parabol y = ax² ----------------
// h = { a: 2, diem: [-3, 18] }  thêm nhanDiem: "(−3; ?)" hoặc nhanHam: "y = ?x²" để giấu đáp án
function veParabol(h) {
  var xMax = Math.max(3, h.diem ? Math.abs(h.diem[0]) + 1 : 3);
  var yMax = Math.abs(h.a) * xMax * xMax;
  var trai = 30, phai = 270, tren = 15, duoi = 205;
  var gocY = h.a > 0 ? duoi - 15 : tren + 15;            // vị trí trục Ox
  var tiLeX = (phai - trai) / (2 * xMax), tiLeY = (duoi - tren - 30) / yMax;
  var doiX = function (x) { return 150 + x * tiLeX; };
  var doiY = function (y) { return gocY - y * tiLeY; };
  var s = doan(trai - 10, gocY, phai + 15, gocY, "dut") + doan(150, tren - 5, 150, duoi + 8, "dut");
  s += chu(phai + 18, gocY - 6, "x") + chu(160, tren + 4, "y");
  var duong = "";
  for (var x = -xMax; x <= xMax + 0.001; x += xMax / 30) {
    duong += (duong ? " L" : "M") + doiX(x).toFixed(1) + "," + doiY(h.a * x * x).toFixed(1);
  }
  s += '<path d="' + duong + '" fill="none" stroke="' + MAU_HOI + '" stroke-width="3"/>';
  // nhanHam / nhanDiem (không bắt buộc): chữ thay cho nhãn tự động, để hình không làm lộ đáp án
  s += chu(235, h.a > 0 ? 40 : 200, h.nhanHam || ("y = " + (h.a === 1 ? "" : h.a === -1 ? "−" : vietSoHinh(h.a)) + "x²"));
  if (h.diem) {
    var px = doiX(h.diem[0]), py = doiY(h.diem[1]);
    s += doan(px, py, px, gocY, "dut") + doan(px, py, 150, py, "dut");
    var nhan = h.nhanDiem || "(" + vietSoHinh(h.diem[0]) + "; " + vietSoHinh(h.diem[1]) + ")";
    s += diem(px, py, nhan, h.diem[0] < 0 ? -10 : 10, h.a > 0 ? -10 : 20);
  }
  return s + chu(140, gocY + (h.a > 0 ? 16 : -6), "O");
}
function vietSoHinh(so) { return String(so).replace("-", "−").replace(".", ","); }

// ---------------- CHƯƠNG 7: số liệu, biểu đồ ----------------

// Dãy số liệu: h = { so: [7, 8, 7, 9, ...] }  (mỗi số một ô kính)
function veDaySo(h) {
  var moiHang = 5, s = "";
  h.so.forEach(function (gt, i) {
    var x = 30 + (i % moiHang) * 50, y = 40 + Math.floor(i / moiHang) * 70;
    s += '<rect x="' + x + '" y="' + y + '" width="42" height="50" rx="10" fill="' + MAU_KINH + '" stroke="#fff" stroke-width="1.5"/>' +
         '<text x="' + (x + 21) + '" y="' + (y + 33) + '" text-anchor="middle" class="so-hinh">' + gt + '</text>';
  });
  return s;
}

// Biểu đồ cột: h = { nhan: ["0 quyển", "1 quyển"], so: [2, 5] }
function veBieuDoCot(h) {
  var lon = Math.max.apply(null, h.so);
  var rong = 220 / h.so.length;
  var s = doan(40, 180, 285, 180) + doan(40, 180, 40, 15);
  h.so.forEach(function (gt, i) {
    var cao = gt / lon * 140, x = 40 + i * rong + rong * 0.2;
    s += '<rect x="' + x + '" y="' + (180 - cao) + '" width="' + (rong * 0.6) + '" height="' + cao + '" rx="6"' +
         ' fill="var(--c' + (i * 3 % 10 + 1) + ', #E8732A)" opacity="0.85"/>' +
         chu(x + rong * 0.3, 175 - cao, gt) +
         '<text x="' + (x + rong * 0.3) + '" y="200" text-anchor="middle" class="nhan-nho">' + h.nhan[i] + '</text>';
  });
  return s;
}

// Biểu đồ quạt tròn: h = { nhan: ["Toán", "Văn"], so: [40, 25] }  (số là phần trăm)
function veBieuDoQuat(h) {
  var cx = 105, cy = 110, r = 85, gocDau = 90, s = "";
  var mau = ["#E8732A", "#4F63C9", "#5E9447", "#F5B83D", "#C93D52"];
  h.so.forEach(function (phanTram, i) {
    var gocCuoi = gocDau - phanTram * 3.6;    // đi theo chiều kim đồng hồ
    var a = diemTren(cx, cy, r, gocDau), b = diemTren(cx, cy, r, gocCuoi);
    s += '<path d="M' + cx + ',' + cy + ' L' + a[0] + ',' + a[1] + ' A' + r + ',' + r + ' 0 ' + (phanTram > 50 ? 1 : 0) + ',1 ' +
         b[0] + ',' + b[1] + ' Z" fill="' + mau[i % mau.length] + '" opacity="0.85" stroke="#fff" stroke-width="2"/>';
    var giua = diemTren(cx, cy, r * 0.62, (gocDau + gocCuoi) / 2);
    s += '<text x="' + giua[0] + '" y="' + (giua[1] + 5) + '" text-anchor="middle" class="nhan-trang">' + phanTram + '%</text>';
    // chú thích bên phải
    s += '<rect x="205" y="' + (60 + i * 30) + '" width="16" height="16" rx="4" fill="' + mau[i % mau.length] + '"/>' +
         chu(227, 73 + i * 30, h.nhan[i], "start");
    gocDau = gocCuoi;
  });
  return s;
}

// ---------------- CHƯƠNG 10: hình trụ, nón, cầu ----------------

// Hình trụ: h = { r: "3 cm", h: "5 cm", d: "4 cm", nuoc: true, bi: true }
function veHinhTru(h) {
  var cx = 150, rx = 70, ry = 18, tren = 35, duoi = 180;
  var s = '';
  if (h.nuoc) {
    var mat = 85;
    s += '<path d="M' + (cx - rx) + ',' + mat + ' L' + (cx - rx) + ',' + duoi + ' A' + rx + ',' + ry + ' 0 0,0 ' + (cx + rx) + ',' + duoi +
         ' L' + (cx + rx) + ',' + mat + ' Z" fill="rgba(79,99,201,0.25)"/>' +
         '<ellipse cx="' + cx + '" cy="' + mat + '" rx="' + rx + '" ry="' + ry + '" fill="rgba(79,99,201,0.3)" stroke="#4F63C9" stroke-width="1.5"/>';
  }
  if (h.bi) s += tron(cx, duoi - 28, 26, "rgba(232,115,42,0.55)") + chu(cx, duoi - 24, "bi");
  s += '<path d="M' + (cx - rx) + ',' + tren + ' L' + (cx - rx) + ',' + duoi + ' A' + rx + ',' + ry + ' 0 0,0 ' + (cx + rx) + ',' + duoi +
       ' L' + (cx + rx) + ',' + tren + '" fill="' + (h.nuoc ? "none" : MAU_KINH) + '" stroke="' + MAU_NET + '" stroke-width="2"/>';
  s += '<path d="M' + (cx - rx) + ',' + duoi + ' A' + rx + ',' + ry + ' 0 0,1 ' + (cx + rx) + ',' + duoi + '" fill="none" stroke="' + MAU_PHU + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
  s += '<ellipse cx="' + cx + '" cy="' + tren + '" rx="' + rx + '" ry="' + ry + '" fill="rgba(255,255,255,0.7)" stroke="' + MAU_NET + '" stroke-width="2"/>';
  if (h.r) s += doan(cx, tren, cx + rx, tren, kieuNhan(h.r)) + chu(cx + rx / 2, tren + 11, "r = " + h.r);
  if (h.d) s += doan(cx - rx, tren, cx + rx, tren, kieuNhan(h.d)) + chu(cx, tren + 11, "d = " + h.d);
  if (h.h) s += doan(cx + rx + 14, tren, cx + rx + 14, duoi, kieuNhan(h.h)) + chu(cx + rx + 20, (tren + duoi) / 2, "h = " + h.h, "start");
  return s + diem(cx, tren, "", 0, 0);
}

// Hình nón: h = { r: "3 cm", h: "4 cm", l: "?" }
function veHinhNon(h) {
  var cx = 150, dinh = 22, day = 175, rx = 80, ry = 20;
  var s = '<path d="M' + (cx - rx) + ',' + day + ' L' + cx + ',' + dinh + ' L' + (cx + rx) + ',' + day +
          ' A' + rx + ',' + ry + ' 0 0,1 ' + (cx - rx) + ',' + day + '" fill="' + MAU_KINH + '" stroke="' + MAU_NET + '" stroke-width="2"/>';
  s += '<path d="M' + (cx - rx) + ',' + day + ' A' + rx + ',' + ry + ' 0 0,1 ' + (cx + rx) + ',' + day + '" fill="none" stroke="' + MAU_PHU + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
  if (h.h) s += doan(cx, dinh, cx, day, h.h.indexOf("?") >= 0 ? "hoi" : "dut") + chu(cx + 6, (dinh + day) / 2 + 30, "h = " + h.h, "start");
  if (h.r) s += doan(cx, day, cx + rx, day, kieuNhan(h.r) || "dut") + chu(cx + rx / 2, day - 6, "r = " + h.r);
  if (h.l) s += doan(cx, dinh, cx + rx, day, kieuNhan(h.l)) + chu(cx + rx / 2 + 14, (dinh + day) / 2 - 4, "l = " + h.l, "start");
  if (h.r && h.h) s += gocVuong(cx, day, 1, 0, 0, -1);
  return s + diem(cx, day, "", 0, 0);
}

// Hình cầu: h = { R: "3 cm", d: "10 cm" }
function veHinhCau(h) {
  var cx = 150, cy = 110, r = 88;
  var s = '<defs><radialGradient id="bong-cau" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/>' +
          '<stop offset="1" stop-color="rgba(232,115,42,0.35)"/></radialGradient></defs>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#bong-cau)" stroke="' + MAU_NET + '" stroke-width="2"/>';
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="22" fill="none" stroke="' + MAU_PHU + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
  if (h.R) s += doan(cx, cy, cx + r, cy, kieuNhan(h.R)) + chu(cx + r / 2, cy - 8, "R = " + h.R);
  if (h.d) s += doan(cx - r, cy, cx + r, cy, kieuNhan(h.d)) + chu(cx, cy - 8, "d = " + h.d);
  return s + diem(cx, cy, "O", -10, 18);
}

function kieuNhan(nhan) {
  return String(nhan || "").indexOf("?") >= 0 ? "hoi" : "";
}
