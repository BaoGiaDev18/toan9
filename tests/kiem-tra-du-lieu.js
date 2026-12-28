// KIỂM TRA DỮ LIỆU: curriculum.js, câu hỏi lop9.js, hình vẽ, và danh sách màn trong firestore.rules
// Chạy: node tests/kiem-tra-du-lieu.js
var fs = require("fs");
var path = require("path");
var t = require("./tien-ich");

var web = t.napFile(["data/curriculum.js", "data/questions/lop9.js", "js/ve-hinh.js"]);
var ids = t.layIdMan(web.CURRICULUM);
var Q = web.QUESTIONS;

// 1. Màn nào cũng có câu hỏi, và không có câu hỏi của màn lạ
ids.forEach(function (id) {
  t.kiemTra(Q[id], id + ": chưa có câu hỏi");
  if (Q[id]) t.kiemTra(Q[id].length >= 10, id + ": chỉ có " + Q[id].length + " câu (cần ít nhất 10 để chơi lại không nhớ đáp án)");
});
Object.keys(Q).forEach(function (id) { t.kiemTra(ids.indexOf(id) >= 0, id + ": có câu hỏi nhưng không có trong curriculum.js"); });

// 2. Từng câu hỏi đúng dạng
var loaiHinhChuong8 = ["xuc-xac", "dong-xu", "the", "hop-bong"];   // đồ vật, game Đập chuột tự vẽ
var demViTri = [0, 0, 0, 0, 0];
Object.keys(Q).forEach(function (id) {
  Q[id].forEach(function (cau, i) {
    var ten = id + " câu " + (i + 1);
    t.kiemTra(typeof cau.cauHoi === "string" && cau.cauHoi.length > 3, ten + ": thiếu cauHoi");
    t.kiemTra(typeof cau.loiGiai === "string" && cau.loiGiai.length > 3, ten + ": thiếu loiGiai");
    t.kiemTra(!/(tam giác|dãy|biểu đồ)( điểm)? (trên|đó)\b/i.test(cau.cauHoi), ten + ": câu nhắc tới câu trước (\"... trên\"), nhưng câu được bốc ngẫu nhiên");
    if (cau.kieu === "chon") {
      t.kiemTra(Array.isArray(cau.dapAn) && cau.dapAn.length >= 2, ten + ": dapAn phải có ít nhất 2 lựa chọn");
      t.kiemTra(Number.isInteger(cau.dung) && cau.dung >= 0 && cau.dung < cau.dapAn.length, ten + ": dung ngoài khoảng");
      t.kiemTra(new Set(cau.dapAn).size === cau.dapAn.length, ten + ": có hai lựa chọn giống nhau");
      demViTri[cau.dung]++;
    } else if (cau.kieu === "nhap") {
      t.kiemTra(typeof cau.dung === "number" && isFinite(cau.dung), ten + ": dung phải là một số");
      if (cau.sai) t.kiemTra(cau.sai.indexOf(cau.dung) < 0, ten + ": sai[] chứa luôn đáp án đúng");
    } else {
      t.kiemTra(false, ten + ": kieu phải là \"chon\" hoặc \"nhap\"");
    }
    if (cau.hinh) {
      if (loaiHinhChuong8.indexOf(cau.hinh.loai) >= 0) return;
      t.kiemTra(web.CAC_HINH[cau.hinh.loai], ten + ": không có loại hình \"" + cau.hinh.loai + "\" trong ve-hinh.js");
      var svg = web.CAC_HINH[cau.hinh.loai] ? web.veHinh(cau.hinh) : "";
      t.kiemTra(!/NaN|undefined/.test(svg), ten + ": hình vẽ ra có NaN/undefined");
    }
  });
});

// 3. Đáp án đúng của câu trắc nghiệm không dồn vào một vị trí
var tong = demViTri.reduce(function (a, b) { return a + b; }, 0);
t.kiemTra(demViTri[0] < tong * 0.4, "Quá nhiều câu có đáp án đúng ở vị trí đầu: " + demViTri[0] + "/" + tong);

// 4. firestore.rules phải liệt kê đúng các id màn (thêm màn mà quên sửa luật thì không lưu được điểm)
var luat = fs.readFileSync(path.join(t.GOC, "firestore.rules"), "utf8");
var idTrongLuat = (luat.match(/'lop\d+-c\d+-m\d+'/g) || []).map(function (s) { return s.slice(1, -1); });
ids.forEach(function (id) { t.kiemTra(idTrongLuat.indexOf(id) >= 0, "firestore.rules thiếu màn " + id + " (hàm cacMan)"); });
idTrongLuat.forEach(function (id) { t.kiemTra(ids.indexOf(id) >= 0, "firestore.rules có màn lạ " + id); });

t.ketThuc("Dữ liệu (" + ids.length + " màn, " + Object.keys(Q).reduce(function (s, k) { return s + Q[k].length; }, 0) + " câu)");
