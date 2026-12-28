// KIỂM TRA CÁC HÀM QUAN TRỌNG (không cần trình duyệt)
// Chạy: node tests/kiem-tra-ham.js
var t = require("./tien-ich");

// Giả trình duyệt vừa đủ để nạp file
var khoGia = {};
var hop = {
  localStorage: {
    getItem: function (k) { return k in khoGia ? khoGia[k] : null; },
    setItem: function (k, v) { khoGia[k] = String(v); },
    removeItem: function (k) { delete khoGia[k]; }
  },
  navigator: { userAgent: "" },
  document: { addEventListener: function () {}, getElementById: function () { return null; } },
  window: {}
};
var web = t.napFile(["js/tien-do.js", "js/tai-khoan.js", "js/giao-dien.js", "js/tro-choi.js"], hop);

// ---- kiemTraTen: tên hiển thị ----
["Bảo 9A1", "Nguyễn Văn Dũng", "Bảo Lớn", "Các bạn 9A", "Buổi sáng", "Đèo Cả", "Vĩnh Long", "Vy"].forEach(function (ten) {
  t.kiemTra(web.kiemTraTen(ten) === "", "kiemTraTen chặn nhầm tên tốt: " + ten);
});
["vcl", "VL quá", "đ.m", "Đ M", "D U M E", "thằng lồn", "Đụ", "www.abc.com", "<b>x</b>", "a", "x".repeat(31)].forEach(function (ten) {
  t.kiemTra(web.kiemTraTen(ten) !== "", "kiemTraTen để lọt tên xấu: " + ten);
});

// ---- taoDapAnSai: 3 số sai, khác nhau, không trùng đáp án, không âm khi đáp án không âm ----
[0, 1, 5, 2.5, 0.25, 120, -3, 36, 1000, 62.8].forEach(function (so) {
  for (var lan = 0; lan < 50; lan++) {
    var sai = web.taoDapAnSai(so);
    t.kiemTra(sai.length === 3, "taoDapAnSai(" + so + ") không đủ 3 số: " + sai);
    t.kiemTra(new Set(sai).size === 3, "taoDapAnSai(" + so + ") có số trùng: " + sai);
    t.kiemTra(sai.indexOf(so) < 0, "taoDapAnSai(" + so + ") chứa đáp án đúng");
    t.kiemTra(so < 0 || sai.every(function (x) { return x >= 0; }), "taoDapAnSai(" + so + ") ra số âm: " + sai);
  }
});
t.kiemTra(web.taoDapAnSai(12, [24, 6]).slice(0, 2).join() === "24,6", "taoDapAnSai không dùng sai[] viết sẵn");
// Đáp án đúng phải đứng ở mọi vị trí (không luôn ở giữa)
var viTri = [0, 0, 0, 0];
for (var i = 0; i < 2000; i++) {
  var day = [7].concat(web.taoDapAnSai(7)).sort(function (a, b) { return a - b; });
  viTri[day.indexOf(7)]++;
}
t.kiemTra(viTri.every(function (n) { return n > 300; }), "Đáp án đúng không trải đều các vị trí: " + viTri);

// ---- chonCauHoi: bốc 6 câu khác nhau ----
var kho = []; for (var k = 0; k < 10; k++) kho.push({ so: k });
var boc = web.chonCauHoi(kho);
t.kiemTra(boc.length === 6 && new Set(boc).size === 6, "chonCauHoi phải bốc 6 câu khác nhau");
t.kiemTra(web.chonCauHoi(kho.slice(0, 4)).length === 4, "chonCauHoi với kho 4 câu phải trả về 4 câu");

// ---- gopTienDo: gộp điểm máy + điểm mạng, lấy cao hơn ----
var gop = web.gopTienDo(
  { a: { diemCaoNhat: 50, sao: 3, daQua: true }, b: { diemCaoNhat: 10, sao: 0, daQua: false } },
  { b: { diemCaoNhat: 30, sao: 1, daQua: true }, c: { diemCaoNhat: 20, sao: 1, daQua: true } });
t.kiemTra(gop.a.diemCaoNhat === 50 && gop.b.diemCaoNhat === 30 && gop.b.daQua && gop.c.sao === 1, "gopTienDo gộp sai: " + JSON.stringify(gop));

// ---- layTrinhDuyetNhung: nhận ra Zalo, Messenger... ----
[["Mozilla/5.0 (Linux; Android 13) Chrome/120.0 Mobile Safari/537.36 Zalo android/12100676", "Zalo"],
 ["Mozilla/5.0 (iPhone; CPU iPhone OS 17_1) Mobile/15E148 [FBAN/MessengerForiOS;FBAV/440.0]", "Messenger"],
 ["Mozilla/5.0 (Linux; Android 13) Chrome/120.0 Mobile Safari/537.36", ""]].forEach(function (cap) {
  hop.navigator.userAgent = cap[0];
  t.kiemTra(web.layTrinhDuyetNhung() === cap[1], "layTrinhDuyetNhung nhận sai: " + cap[0]);
});

t.ketThuc("Các hàm");
