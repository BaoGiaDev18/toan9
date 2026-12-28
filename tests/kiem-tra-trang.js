// KIỂM TRA TRANG WEB BẰNG TRÌNH DUYỆT THẬT (Playwright + Chromium)
// Chạy: node tests/kiem-tra-trang.js   (lần đầu: npm install && npx playwright install chromium)
// Không cần mạng: test chặn mọi địa chỉ bên ngoài, nếu trang còn gọi ra ngoài là báo lỗi.
var playwright = require("playwright");
var t = require("./tien-ich");
var mayChu = require("./may-chu");

var CONG = 8799;
var GOC = "http://127.0.0.1:" + CONG + "/";
var web = t.napFile(["data/curriculum.js"]);
var ids = t.layIdMan(web.CURRICULUM);

async function taoTrang(trinhDuyet, tuyChon, tienDo) {
  var ngu = await trinhDuyet.newContext(tuyChon || { viewport: { width: 1280, height: 800 } });
  var goiRaNgoai = [];
  // Chặn mọi địa chỉ ngoài. Chỉ Firebase (googleapis.com, google.com) là được phép gọi ra ngoài.
  await ngu.route(/^https?:\/\/(?!127\.0\.0\.1)/, function (r) {
    var host = new URL(r.request().url()).host;
    var laFirebase = /(^|\.)googleapis\.com$|^www\.google\.com$/.test(host) && host !== "fonts.googleapis.com";
    if (!laFirebase) goiRaNgoai.push(r.request().url());
    r.abort();
  });
  if (tienDo) await ngu.addInitScript(function (s) { localStorage.setItem("toan9-tien-do", s); }, JSON.stringify(tienDo));
  var trang = await ngu.newPage();
  var loi = [];
  trang.on("pageerror", function (e) { loi.push(e.message); });
  trang.on("response", function (r) { if (r.status() >= 400) loi.push(r.status() + " " + r.url()); });
  return { ngu: ngu, trang: trang, loi: loi, goiRaNgoai: goiRaNgoai };
}

(async function () {
  await mayChu.bat(CONG);
  var trinhDuyet = await playwright.chromium.launch();
  try {
    // 1. Các trang mở được, không lỗi JavaScript, không file 404, không gọi ra ngoài
    var p = await taoTrang(trinhDuyet);
    var cacTrang = ["index.html", "chapters.html", "chapters.html?chuong=lop9-c1", "leaderboard.html", "login.html", "profile.html",
                    "game.html?man=lop9-c1-m1", "game.html?man=khong-co", "game.html?man=lop9-c10-m4"];
    for (var i = 0; i < cacTrang.length; i++) {
      await p.trang.goto(GOC + cacTrang[i]);
      await p.trang.waitForTimeout(600);
      var coDauTrang = await p.trang.evaluate(function () { return document.querySelector(".dau-trang .logo") !== null; });
      t.kiemTra(coDauTrang, cacTrang[i] + ": không vẽ được đầu trang");
    }
    t.kiemTra(await p.trang.locator("text=chưa mở").count() > 0, "Màn chưa mở khóa vẫn cho chơi");
    t.kiemTra(p.loi.length === 0, "Có lỗi khi mở trang: " + p.loi.join(" | "));
    t.kiemTra(p.goiRaNgoai.length === 0, "Trang còn tải từ bên ngoài: " + p.goiRaNgoai.join(", "));
    await p.ngu.close();

    // 2. Cả 46 màn đều bắt đầu chơi được, mỗi lượt 6 câu
    var moHet = {};
    ids.forEach(function (id) { moHet[id] = { diemCaoNhat: 10, sao: 1, daQua: true }; });
    p = await taoTrang(trinhDuyet, null, moHet);
    for (var j = 0; j < ids.length; j++) {
      await p.trang.goto(GOC + "game.html?man=" + ids[j]);
      var nut = p.trang.locator("#nut-bat-dau");
      var coNut = await nut.count() > 0;
      t.kiemTra(coNut, ids[j] + ": không có nút Bắt đầu");
      if (!coNut) continue;
      await nut.click();
      await p.trang.waitForTimeout(250);
      var chu = await p.trang.locator("#khung-game").innerText();
      t.kiemTra(/1\/6/.test(chu), ids[j] + ": không hiện câu 1/6");
    }
    // Chơi xong: màn kết thúc hiện đúng điểm và lưu tiến độ
    await p.trang.goto(GOC + "game.html?man=lop9-c3-m2");
    await p.trang.evaluate(function () { ketThucMan(6, 6); });
    var ketQua = await p.trang.locator(".ket-thuc").innerText();
    t.kiemTra(/6\/6/.test(ketQua) && /60 điểm/.test(ketQua), "Màn kết thúc hiện sai: " + ketQua);
    var luu = await p.trang.evaluate(function () { return JSON.parse(localStorage.getItem("toan9-tien-do"))["lop9-c3-m2"]; });
    t.kiemTra(luu.diemCaoNhat === 60 && luu.sao === 3, "Không lưu điểm sau khi chơi: " + JSON.stringify(luu));
    t.kiemTra(p.loi.length === 0, "Có lỗi khi chơi: " + p.loi.join(" | "));
    await p.ngu.close();

    // 3. Điện thoại: không trang nào bị cuộn ngang
    p = await taoTrang(trinhDuyet, { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }, moHet);
    for (var k = 0; k < cacTrang.length; k++) {
      await p.trang.goto(GOC + cacTrang[k]);
      await p.trang.waitForTimeout(300);
      var tran = await p.trang.evaluate(function () { return document.documentElement.scrollWidth - window.innerWidth; });
      t.kiemTra(tran <= 1, cacTrang[k] + ": tràn ngang " + tran + "px trên điện thoại");
    }
    await p.ngu.close();

    // 4. Địa chỉ sai (kể cả nằm sâu nhiều thư mục) hiện trang 404 có đủ giao diện và nút về trang chủ
    p = await taoTrang(trinhDuyet);
    await p.trang.goto(GOC + "thu-muc/khong/co-trang-nay");
    t.kiemTra(await p.trang.locator("text=Không tìm thấy trang").count() > 0, "Địa chỉ sai không hiện trang 404");
    var nenTrang = await p.trang.evaluate(function () { return getComputedStyle(document.body, "::before").backgroundImage; });
    t.kiemTra(/nen-nui/.test(nenTrang), "Trang 404 không tải được CSS (đường dẫn sai)");
    await p.trang.click("text=Về trang chủ");
    t.kiemTra(/\/index\.html$/.test(p.trang.url()), "Nút Về trang chủ ở trang 404 dẫn sai: " + p.trang.url());
    await p.ngu.close();

    // 5. Trang nào cũng có ảnh xem trước khi gửi link (Zalo, Facebook) và biểu tượng
    var fs = require("fs");
    fs.readdirSync(t.GOC).filter(function (f) { return f.endsWith(".html") && f !== "404.html"; }).forEach(function (f) {
      var html = fs.readFileSync(require("path").join(t.GOC, f), "utf8");
      t.kiemTra(/property="og:image" content="https:\/\//.test(html), f + ": thiếu og:image");
      t.kiemTra(/name="description"/.test(html), f + ": thiếu meta description");
      t.kiemTra(/rel="icon"/.test(html), f + ": thiếu biểu tượng (favicon)");
    });

    // 6. Mở từ Zalo: trang đăng nhập hướng dẫn mở bằng trình duyệt
    p = await taoTrang(trinhDuyet, { viewport: { width: 375, height: 740 }, isMobile: true,
      userAgent: "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120.0 Mobile Safari/537.36 Zalo android/12100676" });
    await p.trang.goto(GOC + "login.html");
    await p.trang.waitForTimeout(400);
    t.kiemTra(await p.trang.locator("#bao-trinh-duyet").isVisible(), "Mở từ Zalo mà không hiện hướng dẫn");
    t.kiemTra(await p.trang.locator("#nut-google").isDisabled(), "Mở từ Zalo mà nút Google vẫn bấm được");
    await p.ngu.close();
  } finally {
    await trinhDuyet.close();
    mayChu.tat();
  }
  t.ketThuc("Trang web");
})().catch(function (e) { console.error(e); process.exitCode = 1; mayChu.tat(); });
