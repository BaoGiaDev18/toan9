// =========================================================
// GAME "PHÒNG THÍ NGHIỆM NƯỚC" (chương 10: hình trụ, hình nón, hình cầu)
//
// Ý tưởng: trên kệ có các bình thủy tinh hình TRỤ, NÓN, CẦU, mỗi bình dán nhãn
// một đáp án. Vòi nước chạy trên thanh ray phía trên.
// Chọn bình mang đáp án đúng (bấm vào bình hoặc phím 1–4): vòi chạy tới và rót.
// Đúng thì nước dâng vừa khít miệng bình, lấp lánh. Sai thì nước tràn lênh láng!
//
// Tính năng theo màn:
//   Màn 3 trở đi: vòi tự chạy qua chạy lại. Bấm "💧 Rót" (hoặc phím Cách) khi vòi
//                 đang ở trên bình đúng.
//   Màn 4 (đổ nước vào bình): vòi chạy nhanh hơn nữa.
//
// Cách dùng giống mọi game:
//   batDauRotNuoc(thongTin, danhSachCau, khung, khiXong)
// =========================================================

var CAC_HINH_BINH = ["tru", "non", "cau", "tru"];

function batDauRotNuoc(thongTin, danhSachCau, khung, khiXong) {
  var viTri = thongTin.viTri;
  var voiTuChay = viTri >= 2;
  var tocVoi = viTri >= 3 ? 230 : 140;   // px / giây

  var cacBinh = [];    // { vat, x, luaChon, hinh, muc }
  var voi = { vat: null, x: 60, mucTieu: 60, huong: 1 };
  var binhDangRot = null;
  var daRot = false;
  var demBinh = 0;     // để mỗi bình có id riêng cho <clipPath>

  var tinhNang = viTri === 3 ? "Vòi chạy nhanh hơn nữa!" :
                 viTri === 2 ? "Vòi tự chạy qua lại. Bấm 💧 Rót đúng lúc vòi ở trên bình đúng!" : "";

  var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
    ten: "Phòng thí nghiệm nước",
    bieuTuong: "🧪",
    huongDan: "Mỗi bình (trụ, nón, cầu) dán nhãn một đáp án. " +
              (voiTuChay ? "Vòi tự chạy qua lại: bấm <b>💧 Rót</b> (phím Cách) khi vòi ở trên <b>bình mang đáp án đúng</b>."
                         : "<b>Bấm vào bình mang đáp án đúng</b> (hoặc phím 1–4) để vòi rót nước vào.") +
              " Sai là nước tràn đó!",
    tinhNangMoi: tinhNang,
    lopSan: "san-thi-nghiem",
    canhNen: '<div class="ray-voi"></div><div class="ke-binh"></div>',
    dieuKhien: (voiTuChay ? '<button class="nut nut-cam" id="nut-rot" type="button">💧 Rót</button>' : '') +
               '<p class="chu-phu goi-y-dieu-khien">' + (voiTuChay ? '<span class="chi-phim">Phím Cách (Space) để rót.</span><span class="chi-cham">Bấm 💧 Rót khi vòi ở trên bình đúng.</span>' : 'Chạm vào bình<span class="chi-phim">, hoặc phím 1–4</span>.') + '</p>',
    giayMoiCau: 75,
    khiBatDauCau: batDauCau,
    khiCapNhat: capNhat
  });

  // Vòi nước vẽ bằng SVG: thân vòi, cổ cong xuống, tay vặn đỏ
  var HINH_VOI = '<svg viewBox="0 0 60 44" class="than-voi">' +
    '<rect x="4" y="2" width="10" height="16" rx="3" fill="#8A9AA6"/>' +
    '<path d="M8 12 H38 Q48 12 48 22 V34 H38 V24 Q38 22 36 22 H8 Z" fill="#B8C4CC" stroke="#6E7E8A" stroke-width="2"/>' +
    '<rect x="22" y="2" width="16" height="6" rx="3" fill="#C93D52"/><rect x="28" y="6" width="4" height="7" fill="#6E7E8A"/>' +
    '<rect x="36" y="32" width="14" height="5" rx="2" fill="#6E7E8A"/></svg>';
  voi.vat = tc.taoVat("voi-nuoc", HINH_VOI + '<div class="dong-nuoc" id="dong-nuoc"></div>');

  if (voiTuChay) document.getElementById("nut-rot").addEventListener("click", rotDuoiVoi);
  tc.ganPhim(function (suKien) {
    if (voiTuChay && (suKien.key === " " || suKien.key === "Enter")) { suKien.preventDefault(); rotDuoiVoi(); }
    var so = Number(suKien.key);
    if (!voiTuChay && so >= 1 && so <= cacBinh.length) chon(cacBinh[so - 1]);
  });

  function yKe() { return tc.cao() - 40; }

  function batDauCau(cau, luaChon) {
    cacBinh.forEach(function (b) { b.vat.remove(); });
    cacBinh = [];
    daRot = false;
    binhDangRot = null;
    document.getElementById("dong-nuoc").classList.remove("chay");
    var hinhXao = xaoTron(CAC_HINH_BINH);
    luaChon.forEach(function (lc, i) {
      demBinh++;
      var hinh = hinhXao[i];
      var vat = tc.taoVat("binh-nuoc", veBinh(hinh, "binh" + demBinh) +
        '<div class="nhan-binh"><b>' + (i + 1) + '</b>' + lc.chu + '</div><div class="nuoc-tran"></div>');
      var binh = { vat: vat, luaChon: lc, hinh: hinh, muc: 0, id: "binh" + demBinh, so: i };
      vat.addEventListener("click", function () { if (!voiTuChay) chon(binh); });
      cacBinh.push(binh);
    });
  }

  // Vẽ bình bằng SVG. Nước là một hình chữ nhật dâng từ đáy lên, bị cắt theo hình bình (clipPath).
  function veBinh(hinh, id) {
    var vo = hinh === "tru" ? '<path d="M15,10 L15,100 Q50,112 85,100 L85,10" />'
           : hinh === "non" ? '<path d="M10,10 L50,105 L90,10" />'
           : '<circle cx="50" cy="60" r="42"/><rect x="40" y="2" width="20" height="18"/>';
    var cat = hinh === "tru" ? '<path d="M15,10 L15,100 Q50,112 85,100 L85,10 Z" />'
            : hinh === "non" ? '<path d="M10,10 L50,105 L90,10 Z" />'
            : '<circle cx="50" cy="60" r="42"/><rect x="40" y="2" width="20" height="20"/>';
    return '<svg viewBox="0 0 100 115" class="svg-binh">' +
      '<defs><clipPath id="cat-' + id + '">' + cat + '</clipPath></defs>' +
      '<rect class="nuoc" id="nuoc-' + id + '" x="0" y="115" width="100" height="115" clip-path="url(#cat-' + id + ')"/>' +
      '<g class="vo-binh">' + vo + '</g>' +
      (hinh === "tru" ? '<ellipse cx="50" cy="10" rx="35" ry="7" class="mieng-binh"/>' : '') +
      (hinh === "non" ? '<ellipse cx="50" cy="10" rx="40" ry="7" class="mieng-binh"/>' : '') +
    '</svg>';
  }

  function capNhat(dt) {
    var rong = tc.rong();
    cacBinh.forEach(function (b, i) {
      b.x = rong * (i + 0.5) / cacBinh.length;
      datViTri(b.vat, b.x, yKe() - 70);
    });

    // Vòi: tự chạy qua lại, hoặc chạy tới bình đã chọn
    if (voiTuChay && !daRot && tc.dangChoi()) {
      voi.x += voi.huong * tocVoi * dt;
      if (voi.x > rong - 40) { voi.x = rong - 40; voi.huong = -1; }
      if (voi.x < 40) { voi.x = 40; voi.huong = 1; }
    } else {
      voi.x += (voi.mucTieu - voi.x) * Math.min(1, dt * 6);
    }
    datViTri(voi.vat, voi.x - 13, 52);   // lệch 13px để miệng vòi nằm đúng trên x

    // Vòi tới nơi thì bắt đầu rót
    if (binhDangRot && !binhDangRot.dangRot && Math.abs(voi.x - binhDangRot.x) < 6) {
      binhDangRot.dangRot = true;
      document.getElementById("dong-nuoc").classList.add("chay");
      tc.amThanh("nhay");
    }
    // Nước dâng lên
    if (binhDangRot && binhDangRot.dangRot) {
      var b = binhDangRot;
      var mucCuoi = b.luaChon.dung ? 1 : 1.15;
      b.muc = Math.min(mucCuoi, b.muc + dt * 0.7);
      document.getElementById("nuoc-" + b.id).setAttribute("y", 115 - 105 * Math.min(1, b.muc) - 10 * Math.max(0, b.muc - 1));
      if (b.muc >= mucCuoi && !b.xong) {
        b.xong = true;
        document.getElementById("dong-nuoc").classList.remove("chay");
        ketQua(b);
      }
    }
  }

  // Màn 1–2: chọn bình, vòi chạy tới
  function chon(binh) {
    if (daRot || !tc.dangChoi()) return;
    daRot = true;
    binhDangRot = binh;
    voi.mucTieu = binh.x;
  }

  // Màn 3–4: rót vào bình đang ở dưới vòi
  function rotDuoiVoi() {
    if (daRot || !tc.dangChoi()) return;
    var duoi = cacBinh.filter(function (b) { return Math.abs(b.x - voi.x) < 45; })[0];
    if (!duoi) {
      tc.chuBay(voi.x, 110, "Không có bình nào dưới vòi!", "chu-trang");
      return;
    }
    chon(duoi);
  }

  function ketQua(b) {
    if (b.luaChon.dung) {
      b.vat.classList.add("binh-day");
      tc.no(b.x, yKe() - 110, "#7FC4F0", 1.2);
      tc.chuBay(b.x, yKe() - 160, "Vừa khít! ✨", "chu-trang");
      tc.traLoi(true);
    } else {
      b.vat.classList.add("binh-tran");
      tc.amThanh("no");
      tc.chuBay(b.x, yKe() - 160, "Tràn rồi! 💦", "chu-trang");
      cacBinh.forEach(function (x) { if (x.luaChon.dung) x.vat.classList.add("la-dap-an"); });
      tc.traLoi(false, "Rót nhầm bình, nước tràn mất rồi!");
    }
  }
}
