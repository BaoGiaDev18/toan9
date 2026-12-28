// Máy chủ web tí hon để chạy test (chỉ dùng Node có sẵn, không cần cài thêm gì).
// Dùng: var mayChu = require("./may-chu"); mayChu.bat(8765).then(...); mayChu.tat();
var http = require("http");
var fs = require("fs");
var path = require("path");

var GOC = path.join(__dirname, "..");   // thư mục gốc của web
var KIEU = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json"
};
var mayChu = null;

function bat(cong) {
  mayChu = http.createServer(function (yeuCau, traLoi) {
    var duongDan = decodeURIComponent(yeuCau.url.split("?")[0]);
    if (duongDan.endsWith("/")) duongDan += "index.html";
    var file = path.join(GOC, duongDan);
    if (!file.startsWith(GOC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      // Giống GitHub Pages: địa chỉ không có thật thì trả về trang 404.html
      traLoi.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      traLoi.end(fs.readFileSync(path.join(GOC, "404.html"))); return;
    }
    traLoi.writeHead(200, { "Content-Type": KIEU[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(traLoi);
  });
  return new Promise(function (xong) { mayChu.listen(cong, "127.0.0.1", xong); });
}

function tat() { if (mayChu) mayChu.close(); }

module.exports = { bat: bat, tat: tat };
