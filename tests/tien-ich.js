// Mấy hàm nhỏ dùng chung cho các file test
var fs = require("fs");
var path = require("path");

var GOC = path.join(__dirname, "..");
var soLoi = 0;
var soDung = 0;

// Nạp các file JS của web vào một "hộp" để test gọi được hàm bên trong (giống trình duyệt nạp <script>)
function napFile(cacFile, hop) {
  hop = hop || {};
  var code = cacFile.map(function (f) { return fs.readFileSync(path.join(GOC, f), "utf8"); }).join("\n;\n");
  var tenBien = Object.keys(hop);
  var ham = new Function(tenBien.join(","), code + "\n;return {" +
    "CURRICULUM: typeof CURRICULUM !== 'undefined' ? CURRICULUM : undefined," +
    "QUESTIONS: typeof QUESTIONS !== 'undefined' ? QUESTIONS : undefined," +
    "CAC_HINH: typeof CAC_HINH !== 'undefined' ? CAC_HINH : undefined," +
    "veHinh: typeof veHinh !== 'undefined' ? veHinh : undefined," +
    "kiemTraTen: typeof kiemTraTen !== 'undefined' ? kiemTraTen : undefined," +
    "taoDapAnSai: typeof taoDapAnSai !== 'undefined' ? taoDapAnSai : undefined," +
    "chonCauHoi: typeof chonCauHoi !== 'undefined' ? chonCauHoi : undefined," +
    "gopTienDo: typeof gopTienDo !== 'undefined' ? gopTienDo : undefined," +
    "layTrinhDuyetNhung: typeof layTrinhDuyetNhung !== 'undefined' ? layTrinhDuyetNhung : undefined" +
    "};");
  return ham.apply(null, tenBien.map(function (k) { return hop[k]; }));
}

// Kiểm tra một điều. Sai thì in ra và đếm lỗi, không dừng hẳn.
function kiemTra(dieuKien, moTa) {
  if (dieuKien) { soDung++; return; }
  soLoi++;
  console.log("  ✗ " + moTa);
}

function ketThuc(tenBo) {
  console.log((soLoi === 0 ? "✓ " : "✗ ") + tenBo + ": " + soDung + " đúng, " + soLoi + " sai");
  if (soLoi > 0) process.exitCode = 1;
}

// Danh sách id màn trong curriculum.js
function layIdMan(CURRICULUM) {
  var ids = [];
  CURRICULUM.forEach(function (lop) {
    lop.chuong.forEach(function (c) { c.man.forEach(function (m) { ids.push(m.id); }); });
  });
  return ids;
}

module.exports = { GOC: GOC, napFile: napFile, kiemTra: kiemTra, ketThuc: ketThuc, layIdMan: layIdMan };
