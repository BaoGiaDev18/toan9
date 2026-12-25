// =========================================================
// GAME "CHÉM CĂN THỨC" (chương 3: căn bậc hai, căn bậc ba)
//
// Ý tưởng (kiểu game chém trái cây):
//   Trái cây mang đáp án được tung lên từ dưới, bay theo đường cong rồi rơi xuống.
//   Giữ chuột (hoặc ngón tay) rồi VUỐT qua trái mang đáp án đúng để chém.
//   Bấm thẳng vào trái hoặc phím số 1–4 cũng chém được.
//   Rơi khỏi màn hình thì trái lại được tung lên, nên cứ bình tĩnh.
//
// Tính năng theo màn:
//   Màn 3 trở đi: có BOM 💣 bay lẫn vào. Chém trúng bom thì mất combo.
//   Màn 5 trở đi: trái bay nhanh hơn và xoay tít.
//   Màn 6 (căn bậc BA): trái đúng bị chém thành BA mảnh.
//
// Cách dùng giống mọi game:
//   batDauChemCan(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var CAC_TRAI = [anh3D("dua"), anh3D("cam"), anh3D("tao"), anh3D("kiwi")];
var TRONG_LUC = 520;     // trọng lực kéo trái rơi xuống (px/giây²)

function batDauChemCan(thongTin, danhSachCau, khung, khiXong) {
  var viTri = thongTin.viTri;
  var coBom = viTri >= 2;
  var nhanh = viTri >= 4;
  var baManh = viTri === 5;

  var cacTrai = [];      // { vat, x, y, vx, vy, xoay, cho, luaChon, la: "trai" | "bom", conSong }
  var dangVuot = false;  // đang giữ chuột để vuốt
  var diemTruoc = null;  // vị trí chuột lần trước (để vẽ vệt dao)
  var dongBang = false;  // trả lời sai: mọi trái đứng yên cho học sinh xem

  var tinhNang = viTri === 5 ? "Căn bậc BA: trái đúng bị chém thành 3 mảnh! Bom và trái bay nhanh vẫn còn." :
                 viTri === 4 ? "Trái bay nhanh hơn và xoay tít!" :
                 viTri === 2 ? "Có bom 💣 bay lẫn vào. Chém trúng bom là mất combo!" : "";

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    ten: "Chém căn thức",
    bieuTuong: "🍉",
    huongDan: "Trái cây mang đáp án bay lên. <b>Giữ chuột rồi vuốt qua trái mang đáp án đúng</b> để chém " +
              "(bấm vào trái hoặc phím số 1–4 cũng được). Mỗi câu chỉ chém được một trái!",
    tinhNangMoi: tinhNang,
    lopSan: "san-bep",
    dieuKhien: '<p class="chu-phu goi-y-dieu-khien"><span class="chi-phim">Giữ chuột và vuốt qua trái cây · hoặc bấm vào trái · hoặc phím 1–4.</span><span class="chi-cham">Vuốt ngón tay qua trái cây, hoặc chạm vào trái.</span></p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  // ----- Vuốt chuột để chém -----
  tc.san.addEventListener("pointerdown", function (suKien) {
    if (suKien.target.closest(".lop-phu")) return;
    dangVuot = true;
    diemTruoc = toaDo(suKien);
    chemTai(diemTruoc.x, diemTruoc.y);
  });
  tc.san.addEventListener("pointermove", function (suKien) {
    if (!dangVuot) return;
    var p = toaDo(suKien);
    veVetDao(diemTruoc, p);
    // Kiểm tra vài điểm trên đoạn vừa vuốt, để vuốt nhanh cũng không "lọt" qua trái
    for (var t = 0.25; t <= 1; t += 0.25) {
      chemTai(diemTruoc.x + (p.x - diemTruoc.x) * t, diemTruoc.y + (p.y - diemTruoc.y) * t);
    }
    diemTruoc = p;
  });
  document.addEventListener("pointerup", function () { dangVuot = false; });

  tc.ganPhim(function (suKien) {
    var so = Number(suKien.key);
    var trai = cacTrai.filter(function (t) { return t.soPhim === so && t.conSong && t.y < tc.cao(); })[0];
    if (trai) chem(trai);
  });

  function toaDo(suKien) {
    var khung = tc.san.getBoundingClientRect();
    return { x: suKien.clientX - khung.left, y: suKien.clientY - khung.top };
  }

  // Có trái (hoặc bom) nào ở điểm (x, y) không?
  function chemTai(x, y) {
    cacTrai.forEach(function (t) {
      if (!t.conSong) return;
      var dx = t.x - x, dy = t.y - y;
      if (dx * dx + dy * dy < 46 * 46) chem(t);
    });
  }

  // Vệt dao: một đoạn thẳng sáng mờ dần
  function veVetDao(a, b) {
    var vet = tc.taoVat("vet-dao");
    var dai = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
    vet.style.width = dai + "px";
    vet.style.left = a.x + "px";
    vet.style.top = a.y + "px";
    vet.style.transform = "rotate(" + Math.atan2(b.y - a.y, b.x - a.x) + "rad)";
    setTimeout(function () { vet.remove(); }, 250);
  }

  // ----- Câu mới -----
  function batDauCau(cau, luaChon) {
    cacTrai.forEach(function (t) { t.vat.remove(); });
    cacTrai = [];
    dongBang = false;
    luaChon.forEach(function (lc, i) {
      var vat = tc.taoVat("trai-cay",
        '<span class="hinh-trai">' + CAC_TRAI[i % 4] + '</span>' +
        '<span class="nhan-trai"><b>' + (i + 1) + '</b>' + hienPhanSo(lc.chu) + '</span>');
      cacTrai.push({ vat: vat, la: "trai", luaChon: lc, soPhim: i + 1, conSong: true, cho: 0.2 + i * 0.7, y: 9999, xoay: 0 });
    });
    if (coBom) {
      var bom = tc.taoVat("trai-cay bom", '<span class="hinh-trai">' + anh3D("bom") + '</span>');
      cacTrai.push({ vat: bom, la: "bom", conSong: true, cho: 2.5, y: 9999, xoay: 0 });
    }
  }

  // Tung một trái lên từ dưới đáy
  function tung(t) {
    var rong = tc.rong(), cao = tc.cao();
    t.x = rong * (0.15 + Math.random() * 0.7);
    t.y = cao + 40;
    var doCao = cao * (0.55 + Math.random() * 0.25) * (nhanh ? 1.1 : 1);
    t.vy = -Math.sqrt(2 * TRONG_LUC * doCao);
    t.vx = (rong / 2 - t.x) * (0.25 + Math.random() * 0.3);   // hơi bay về giữa
    t.tocXoay = nhanh ? (Math.random() < 0.5 ? -1 : 1) * 300 : (Math.random() - 0.5) * 60;
  }

  function capNhat(dt) {
    if (dongBang) return;
    var cao = tc.cao();
    var g = TRONG_LUC * (nhanh ? 1.35 : 1);
    cacTrai.forEach(function (t) {
      if (!t.conSong) return;
      if (t.cho > 0) {             // đang chờ tới lượt được tung
        t.cho -= dt;
        if (t.cho <= 0) tung(t);
        else { datViTri(t.vat, -200, -200); return; }
      }
      t.vy += g * dt;
      t.x += t.vx * dt;
      t.y += t.vy * dt;
      t.xoay += t.tocXoay * dt;
      if (t.y > cao + 60 && t.vy > 0) {
        if (t.boQua) { t.conSong = false; t.vat.remove(); return; }   // đã trả lời: rơi luôn
        t.cho = 0.3 + Math.random() * 0.8;                            // chưa: tung lại
      }
      datViTri(t.vat, t.x, t.y);
      t.vat.querySelector(".hinh-trai").style.transform = "rotate(" + t.xoay + "deg)";
    });
  }

  // ----- Chém trúng -----
  function chem(t) {
    if (!tc.dangChoi() || !t.conSong) return;
    if (t.la === "bom") {
      t.conSong = false;
      t.vat.remove();
      tc.no(t.x, t.y, "#3A3036", 1.4);
      tc.amThanh("no");
      tc.rungMan();
      tc.matChuoi();
      tc.chuBay(t.x, t.y - 30, "BÙM! Mất combo", "chu-trang");
      t.cho = 3; t.conSong = true;      // bom sẽ quay lại sau 3 giây
      t.vat = tc.taoVat("trai-cay bom", '<span class="hinh-trai">' + anh3D("bom") + '</span>');
      return;
    }
    if (cacTrai.some(function (x) { return x.daChem; })) return;   // mỗi câu một nhát
    t.daChem = true;
    t.conSong = false;
    t.vat.remove();
    tc.amThanh("ban");
    taoManh(t, t.luaChon.dung && baManh ? 3 : 2);

    if (t.luaChon.dung) {
      tc.no(t.x, t.y, "#E8732A", 1.3);
      cacTrai.forEach(function (x) { x.boQua = true; });
      tc.traLoi(true);
    } else {
      tc.no(t.x, t.y, "#9A8F95", 0.7);
      tc.chuBay(t.x, t.y - 30, "Chém nhầm!", "chu-trang");
      // Đứng yên hết, trái đúng sáng lên
      dongBang = true;
      cacTrai.forEach(function (x) {
        if (x.luaChon && x.luaChon.dung) {
          x.vat.classList.add("la-dap-an");
          if (x.y > tc.cao() - 40 || x.cho > 0) { x.cho = 0; x.y = tc.cao() / 2; x.x = tc.rong() / 2; datViTri(x.vat, x.x, x.y); }
        }
      });
      tc.traLoi(false, "Chém nhầm trái rồi!");
    }
  }

  // Các mảnh trái văng ra hai (hoặc ba) phía rồi rơi
  function taoManh(t, soManh) {
    for (var i = 0; i < soManh; i++) {
      var manh = tc.taoVat("manh-trai", '<span>' + CAC_TRAI[(t.soPhim - 1) % 4] + '</span>');
      manh.style.left = t.x + "px";
      manh.style.top = t.y + "px";
      manh.style.setProperty("--dx", ((i - (soManh - 1) / 2) * 90) + "px");
      manh.style.setProperty("--xoay", ((i % 2 ? 1 : -1) * 200) + "deg");
      manh.style.clipPath = soManh === 2 ? (i === 0 ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)")
                                         : "inset(0 " + (66 - i * 33) + "% 0 " + (i * 33) + "%)";
      setTimeout(function (m) { m.remove(); }, 1000, manh);
    }
  }
}
