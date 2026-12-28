// ĐỔI SỐ PHIÊN BẢN "?v=..." trong mọi file .html, để trình duyệt tải lại CSS/JS mới.
// Chạy sau mỗi lần sửa CSS hoặc JS:  npm run phien-ban   (hoặc: node cong-cu/doi-phien-ban.js)
// Phiên bản mới có dạng NămThángNgày + chữ cái, ví dụ 20261228a, 20261228b...
var fs = require("fs");
var path = require("path");

var GOC = path.join(__dirname, "..");
var cacFile = fs.readdirSync(GOC).filter(function (f) { return f.endsWith(".html"); });

var homNay = new Date().toISOString().slice(0, 10).replace(/-/g, "");
// Tìm chữ cái lớn nhất đã dùng hôm nay, rồi lấy chữ kế tiếp
var chuCuoi = "";
cacFile.forEach(function (f) {
  var khop = fs.readFileSync(path.join(GOC, f), "utf8").match(new RegExp("\\?v=" + homNay + "([a-z])", "g")) || [];
  khop.forEach(function (k) { var c = k.slice(-1); if (c > chuCuoi) chuCuoi = c; });
});
var chuMoi = chuCuoi ? String.fromCharCode(chuCuoi.charCodeAt(0) + 1) : "a";
var phienBan = homNay + chuMoi;

cacFile.forEach(function (f) {
  var file = path.join(GOC, f);
  var cu = fs.readFileSync(file, "utf8");
  var moi = cu.replace(/\?v=\d{8}[a-z]/g, "?v=" + phienBan);
  if (moi !== cu) fs.writeFileSync(file, moi);
});
console.log("Đã đổi phiên bản thành " + phienBan + " trong " + cacFile.length + " file .html");
