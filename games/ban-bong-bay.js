// =========================================================
// GAME "CUNG THỦ BÓNG BAY" (chương 4, 5, 7, 9, 10 và màn parabol chương 6: hình học, thống kê)
//
// Ý tưởng: hình vẽ của câu hỏi nằm trong bảng câu hỏi. Bóng bay mang đáp án
// bay lên từ dưới đất, lượn qua lại. Cây cung ở giữa xoay theo chuột.
// Bấm vào bóng (hoặc phím 1–4) để bắn tên. Trúng bóng ĐÚNG thì bóng nổ ra pháo hoa,
// trúng bóng SAI thì bóng xịt.
// Bóng bay lên khỏi màn hình thì lại xuất hiện ở dưới, nên cứ bình tĩnh mà nhắm.
//
// Câu gõ số cũng chơi được: game tự tạo thêm 3 đáp án sai gần giống.
//
// Tính năng theo màn:
//   Màn 2 trở đi: bóng được NÉM lên và bay theo đường PARABOL (như đồ thị y = ax²),
//                 để lại vệt chấm đánh dấu đường bay.
//   Màn 4 trở đi: bóng bay nhanh hơn.
//
// Cách dùng giống mọi game:
//   batDauBanBongBay(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var MAU_BONG = ["#E8732A", "#4F63C9", "#CC4C8A", "#2B8F84"];

function batDauBanBongBay(thongTin, danhSachCau, khung, khiXong) {
  var cacBong = [];    // { vat, x, xGoc, y, tocDo, lech, luaChon, conSong }
  var mui = null;      // mũi tên đang bay: { vat, x, y, bong }
  var cung = null;
  var gocCung = 0;     // góc xoay của cung (độ)
  var thoiGian = 0;
  var daBan = false;

  var canhNen = '<div class="may-troi m1"></div><div class="may-troi m2"></div><div class="co-xanh"></div>';

  var viTri = thongTin.viTri;
  var parabol = viTri >= 1;
  var trongLuc = viTri >= 3 ? 150 : 95;   // kéo bóng rơi xuống (chỉ khi bay parabol)
  var choCham = 0;

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    tinhNangMoi: viTri === 3 ? "Bóng bay theo parabol nhanh hơn!" :
                 viTri === 1 ? "Bóng được ném lên và bay theo đường PARABOL, giống đồ thị y = ax²!" : "",
    ten: "Cung thủ bóng bay",
    bieuTuong: "🎈",
    huongDan: "Nhìn hình, giải bài, rồi <b>bắn vào quả bóng mang đáp án đúng</b>. " +
              "Bấm vào quả bóng hoặc bấm phím số ghi trên bóng. Mỗi câu chỉ có một mũi tên!",
    lopSan: "san-bau-troi san-bong",
    canhNen: canhNen,
    dieuKhien: '<p class="chu-phu goi-y-dieu-khien">Bấm vào quả bóng<span class="chi-phim">, hoặc phím 1–4</span>. Bóng bay khỏi màn hình sẽ quay lại.</p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  cung = tc.taoVat("cay-cung", '<span class="hinh-cung">' + anh3D("cung") + '</span>');

  // Cung xoay theo chuột
  tc.san.addEventListener("mousemove", function (suKien) {
    var khung = tc.san.getBoundingClientRect();
    var dx = suKien.clientX - khung.left - tc.rong() / 2;
    var dy = suKien.clientY - khung.top - (tc.cao() - 40);
    gocCung = Math.atan2(dy, dx) * 180 / Math.PI;
  });

  tc.ganPhim(function (suKien) {
    var so = Number(suKien.key);
    var bong = cacBong.filter(function (b) { return b.soPhim === so; })[0];
    if (bong) ban(bong);
  });

  function batDauCau(cau, luaChon) {
    cacBong.forEach(function (b) { b.vat.remove(); });
    cacBong = [];
    daBan = false;
    var rong = tc.rong();
    luaChon.forEach(function (lc, i) {
      var vat = tc.taoVat("qua-bong" + (lc.chu.length > 9 ? " chu-dai" : ""),
        '<div class="bong-tron" style="--mau-bong:' + MAU_BONG[i % 4] + '">' + anh3D("bong" + (i % 4)) +
          '<b class="so-bong">' + (i + 1) + '</b><span>' + hienPhanSo(lc.chu) + '</span>' +
        '</div><div class="day-bong"></div>');
      var bong = {
        vat: vat, soPhim: i + 1, luaChon: lc, conSong: true,
        xGoc: rong * (i + 0.5) / luaChon.length,
        y: tc.cao() - 30 + Math.random() * 120,   // xuất phát lệch nhau cho tự nhiên
        tocDo: 32 + Math.random() * 18,
        lech: Math.random() * 6
      };
      vat.addEventListener("click", function () { ban(bong); });
      if (parabol) { bong.cho = i * 0.9; bong.y = 9999; }
      cacBong.push(bong);
    });
  }

  // Ném bóng lên từ dưới đáy, bay theo parabol
  function nemBong(b) {
    var cao = tc.cao(), rong = tc.rong();
    b.y = cao + 70;
    b.xGoc = rong * (0.12 + Math.random() * 0.76);
    var doCao = cao * (0.6 + Math.random() * 0.25);
    b.vy = -Math.sqrt(2 * trongLuc * doCao);
    b.vx = (rong / 2 - b.xGoc) * 0.12 + (Math.random() - 0.5) * 40;
  }

  function ban(bong) {
    if (daBan || !tc.dangChoi() || !bong.conSong) return;
    daBan = true;
    tc.amThanh("ban");
    mui = { vat: tc.taoVat("mui-ten"), x: tc.rong() / 2, y: tc.cao() - 40, bong: bong };
  }

  function capNhat(dt) {
    thoiGian += dt;
    var cao = tc.cao();

    // Bóng bay lên, lượn qua lại. Bay khỏi màn hình thì quay lại từ dưới.
    // Bay theo parabol: chấm vệt đường bay
    choCham -= dt;
    var veCham = parabol && choCham <= 0;
    if (veCham) choCham = 0.12;

    cacBong.forEach(function (b) {
      if (!b.conSong) return;
      if (parabol && !b.bayMat && !b.dungYen) {
        if (b.cho > 0) { b.cho -= dt; if (b.cho <= 0) nemBong(b); else { datViTri(b.vat, -300, -300); return; } }
        b.vy += trongLuc * dt;
        b.y += b.vy * dt;
        b.xGoc += b.vx * dt;
        if (b.y > cao + 80 && b.vy > 0) b.cho = 0.3 + Math.random() * 0.6;
        if (veCham) {
          var cham = tc.taoVat("cham-parabol");
          cham.style.left = b.xGoc + "px";
          cham.style.top = (b.y + 60) + "px";
          setTimeout(function (c) { c.remove(); }, 1600, cham);
        }
        b.x = b.xGoc;
        datViTri(b.vat, b.x, b.y, " rotate(" + b.vx * 0.1 + "deg)");
        return;
      }
      if (b.bayMat) b.y -= 260 * dt;               // sau khi trả lời: bay vụt đi
      else if (!b.dungYen) b.y -= b.tocDo * dt;
      if (b.y < -70 && !b.bayMat) b.y = cao + 70;
      b.x = b.xGoc + Math.sin(thoiGian * 1.3 + b.lech) * 18;
      b.x = Math.max(42, Math.min(tc.rong() - 42, b.x));   // không lắc ra ngoài mép sân
      datViTri(b.vat, b.x, b.y, " rotate(" + Math.sin(thoiGian * 1.3 + b.lech) * 6 + "deg)");
    });

    // Cung ở giữa, dưới cùng
    datViTri(cung, tc.rong() / 2, cao - 34, " rotate(" + (gocCung + 45) + "deg)");

    // Mũi tên bay thẳng tới quả bóng
    if (mui) {
      var dx = mui.bong.x - mui.x, dy = mui.bong.y - 10 - mui.y;
      var xa = Math.sqrt(dx * dx + dy * dy);
      gocCung = Math.atan2(dy, dx) * 180 / Math.PI;
      if (xa < 20) {
        mui.vat.remove();
        trungBong(mui.bong);
        mui = null;
      } else {
        mui.x += dx / xa * 900 * dt;
        mui.y += dy / xa * 900 * dt;
        datViTri(mui.vat, mui.x, mui.y, " rotate(" + (gocCung + 90) + "deg)");
      }
    }
  }

  function trungBong(bong) {
    bong.conSong = false;
    bong.vat.remove();
    if (bong.luaChon.dung) {
      tc.no(bong.x, bong.y, "#F5B83D", 1.5);
      tc.no(bong.x, bong.y, "#E8732A", 1);
      tc.amThanh("no");
      cacBong.forEach(function (b) { b.bayMat = true; });
      tc.traLoi(true);
    } else {
      tc.no(bong.x, bong.y, "#9A8F95", 0.7);
      tc.chuBay(bong.x, bong.y - 30, "Xịt! 💨", "chu-trang");
      // Bóng đúng dừng lại và sáng lên cho học sinh thấy
      cacBong.forEach(function (b) {
        if (b.luaChon.dung) {
          b.dungYen = true;
          if (b.y > tc.cao() - 60 || b.y < 60) b.y = tc.cao() / 2;
          b.vat.classList.add("la-dap-an");
        }
      });
      tc.traLoi(false, "Bắn nhầm bóng rồi!");
    }
  }
}
