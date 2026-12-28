// =========================================================
// NHÂN VẬT "VỊT NÓN CAM" 3D Ở TRANG CHỌN MÀN
// Lấy từ thiết kế Vịt Nón Cam 3D (dùng thư viện three.js).
//
// Dùng ở 2 chỗ:
//   - Trang chọn màn: vịt đứng cạnh nút màn đang chơi tới. Bấm màn thì vịt đi tới,
//     nhảy 1 cái rồi mới vào màn. Vừa mở khóa màn mới thì vịt đi sang màn mới.
//   - Trang chủ: vịt to đứng trên bục, tự diễn (nhảy, chào nón, xoay nón), bấm vào thì nhảy.
//
// File này là "module" (nạp bằng <script type="module">), nên phải mở web bằng Live Server.
// Khi tải xong, nó tạo biến window.nhanVat để trang dùng:
//   nhanVat.ganVaoLoTrinh(theLoTrinh, idManMoiMo)   (trang chọn màn)
//   nhanVat.ganVaoTrangChu(theChua)                  (trang chủ)
// =========================================================

import * as THREE from "../thu-vien/three/three.module.min.js";   // three.js 0.184.0, để sẵn trong web (không phụ thuộc CDN)

var RONG = 96;    // kích thước khung vẽ vịt nhỏ ở trang chọn màn (px)
var CAO = 116;

// ---------------- 1. DỰNG CON VỊT (đơn vị: cm, cuối cùng thu nhỏ 0.01 thành mét) ----------------
function taoConVit() {
  var vatLieu = {
    long:  new THREE.MeshStandardMaterial({ color: 0xfbf1c2, roughness: 0.85 }), // lông vàng kem
    mo:    new THREE.MeshStandardMaterial({ color: 0xf2ac45, roughness: 0.6 }),  // mỏ và chân
    mat:   new THREE.MeshStandardMaterial({ color: 0x1e1a17, roughness: 0.25 }), // mắt
    do:    new THREE.MeshStandardMaterial({ color: 0xe9705f, roughness: 0.5 }),  // nón đỏ cam
    trang: new THREE.MeshStandardMaterial({ color: 0xf7f3ec, roughness: 0.5 })   // sọc trắng
  };
  // Hình bầu dục = hình cầu bị kéo giãn theo 3 trục
  function bauDuc(vl, rx, ry, rz) {
    var o = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), vl);
    o.scale.set(rx, ry, rz);
    return o;
  }

  var goc = new THREE.Group();
  var khung = new THREE.Group();          // cả con vịt (di chuyển, xoay hướng)
  khung.rotation.order = "YXZ";
  goc.add(khung);
  var than = new THREE.Group();            // thân (co giãn khi thở, khi nhảy)
  khung.add(than);

  // Thân: xoay một đường cong quanh trục đứng (giống tiện gỗ)
  var duongCong = new THREE.SplineCurve([
    [0, 0], [3.6, 0.15], [4.6, 1.4], [4.85, 3.0], [4.55, 4.6], [3.95, 6.0],
    [3.35, 7.3], [2.5, 8.35], [1.3, 8.9], [0, 9.05]
  ].map(function (d) { return new THREE.Vector2(d[0], d[1]); }));
  than.add(new THREE.Mesh(new THREE.LatheGeometry(duongCong.getPoints(40), 48), vatLieu.long));

  // Mắt
  var hai_mat = new THREE.Group();
  hai_mat.position.set(0, 7.15, 0);
  than.add(hai_mat);
  [-1, 1].forEach(function (ben) {
    var a = ben * 0.27;
    var m = bauDuc(vatLieu.mat, 0.36, 0.42, 0.22);
    m.position.set(Math.sin(a) * 3.42, 0, Math.cos(a) * 3.42);
    m.rotation.y = a;
    hai_mat.add(m);
  });

  // Mỏ trên và mỏ dưới
  var mo = new THREE.Group();
  mo.position.set(0, 5.9, 3.55);
  var moTren = bauDuc(vatLieu.mo, 1.95, 0.72, 1.25); moTren.position.set(0, 0.32, 0.25);
  var moDuoi = bauDuc(vatLieu.mo, 1.6, 0.55, 1.05);  moDuoi.position.set(0, -0.45, 0.15);
  mo.add(moTren, moDuoi);
  than.add(mo);

  // Cánh (xoay quanh vai) và chân
  var canh = {}, chan = {};
  [-1, 1].forEach(function (ben) {
    var vai = new THREE.Group();
    vai.position.set(ben * 4.35, 4.9, -0.3);
    var c = bauDuc(vatLieu.long, 0.55, 1.7, 1.25);
    c.position.set(ben * 0.15, -1.35, 0); c.rotation.z = ben * 0.12;
    vai.add(c); than.add(vai); canh[ben] = vai;

    var hong = new THREE.Group();
    hong.position.set(ben * 2.0, 0.45, 2.4);
    var bc = bauDuc(vatLieu.mo, 1.05, 0.45, 1.45);
    bc.position.set(0, 0, 0.9); bc.rotation.y = ben * 0.15;
    hong.add(bc); khung.add(hong); chan[ben] = hong;
  });

  // Nón giao thông: đế + 3 khúc nón (đỏ, trắng, đỏ) + chóp tròn
  var non = new THREE.Group();
  non.position.set(0, 8.45, 0);
  non.rotation.set(0.04, 0, -0.07);
  than.add(non);
  var nonTrong = new THREE.Group();        // phần nón bay lên khi nhảy
  non.add(nonTrong);
  var de = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.9, 8.4), vatLieu.do);
  de.position.y = 0.45;
  nonTrong.add(de);
  var CAO_NON = 7.2, R0 = 2.55, R1 = 0.5, Y0 = 1.35;
  function banKinh(h) { return R0 - (R0 - R1) * (h / CAO_NON); }
  function khuc(h0, h1, vl) {
    var k = new THREE.Mesh(new THREE.CylinderGeometry(banKinh(h1), banKinh(h0), h1 - h0, 40, 1, true), vl);
    k.position.y = Y0 + (h0 + h1) / 2;
    nonTrong.add(k);
  }
  khuc(0, 2.7, vatLieu.do);
  khuc(2.7, 4.1, vatLieu.trang);
  khuc(4.1, CAO_NON, vatLieu.do);
  var chop = new THREE.Mesh(new THREE.SphereGeometry(R1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), vatLieu.do);
  chop.position.y = Y0 + CAO_NON;
  nonTrong.add(chop);

  goc.scale.setScalar(0.01);   // cm → m
  return { goc: goc, khung: khung, than: than, mat: hai_mat, canh: canh, chan: chan, non: nonTrong };
}

// ---------------- 2. HÀM PHỤ CHO ĐỘNG TÁC ----------------
// Giá trị đi từ 0 lên 1 rồi về 0 trong khoảng [a, b]
function vom(t, a, b) {
  if (t <= a || t >= b) return 0;
  return Math.sin(Math.PI * (t - a) / (b - a));
}

// Thời gian mỗi động tác (giây)
var THOI_GIAN = { nhay: 0.9, chaoNon: 1.6, xoayNon: 1.4, vayCanh: 1.4 };

// ---------------- 3. TẠO MỘT CON VỊT CÓ KHUNG VẼ RIÊNG ----------------
// rong, cao: kích thước khung vẽ (px). Trả về object để điều khiển con vịt đó.
function taoVit(rong, cao) {
  var vit = taoConVit();
  var canh = new THREE.Scene();
  canh.add(vit.goc);
  canh.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 1.1));
  var den = new THREE.DirectionalLight(0xffffff, 2.0);
  den.position.set(2, 4, 5);
  canh.add(den);

  var mayQuay = new THREE.PerspectiveCamera(34, rong / cao, 0.01, 10);
  mayQuay.position.set(0.12, 0.2, 0.42);
  mayQuay.lookAt(0, 0.11, 0);

  var butVe = new THREE.WebGLRenderer({ antialias: true, alpha: true });   // alpha: nền trong suốt
  butVe.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  butVe.setSize(rong, cao);
  butVe.domElement.setAttribute("aria-hidden", "true");

  var conVit = {
    khungVe: butVe.domElement,
    dongTac: null,         // "nhay", "chaoNon", "xoayNon", "vayCanh", "di" hoặc null (đứng yên)
    batDauLuc: 0,
    huongNhin: 0,          // góc xoay người: 0 = nhìn thẳng, dương = quay sang phải
    huongMuonNhin: 0,
    lanChopMat: 2,

    // Làm một động tác, xong thì gọi khiXong
    dien: function (tenDongTac, khiXong) {
      conVit.dongTac = tenDongTac;
      conVit.batDauLuc = performance.now() / 1000;
      setTimeout(function () {
        if (conVit.dongTac === tenDongTac) conVit.dongTac = null;
        if (khiXong) khiXong();
      }, THOI_GIAN[tenDongTac] * 1000);
    },

    // Vẽ lại con vịt theo thời gian hiện tại (gọi liên tục mỗi khung hình)
    ve: function (bayGio) {
      // Tư thế đứng yên
      vit.khung.position.set(0, 0, 0);
      vit.khung.rotation.set(0, 0, 0);
      vit.non.position.set(0, 0, 0);
      vit.non.rotation.set(0, 0, 0);
      [-1, 1].forEach(function (b) { vit.canh[b].rotation.set(0, 0, 0); vit.chan[b].rotation.set(0, 0, 0); });

      // Thở nhẹ và lắc lư
      var tho = Math.sin(bayGio * 2.2);
      vit.than.scale.set(1 - tho * 0.008, 1 + tho * 0.015, 1 - tho * 0.008);
      vit.than.rotation.set(0, 0, Math.sin(bayGio * 1.1) * 0.025);

      // Chớp mắt
      var mat = 1;
      if (bayGio > conVit.lanChopMat) {
        var k = (bayGio - conVit.lanChopMat) / 0.14;
        if (k >= 1) conVit.lanChopMat = bayGio + 2.5 + Math.random() * 3;
        else mat = 1 - Math.sin(Math.PI * k) * 0.9;
      }
      vit.mat.scale.y = mat;

      // Quay người từ từ về hướng muốn nhìn
      conVit.huongNhin += (conVit.huongMuonNhin - conVit.huongNhin) * 0.15;
      vit.khung.rotation.y = conVit.huongNhin;

      var t = bayGio - conVit.batDauLuc;
      var u = conVit.dongTac ? Math.min(t / (THOI_GIAN[conVit.dongTac] || 1), 1) : 0;

      if (conVit.dongTac === "nhay") {
        var tren_khong = vom(u, 0.22, 0.78), lay_da = vom(u, 0, 0.24), cham_dat = vom(u, 0.76, 0.96);
        var nen = lay_da * 0.16 + cham_dat * 0.14 - tren_khong * 0.06;   // co người lại / giãn ra
        vit.than.scale.multiply(new THREE.Vector3(1 + nen * 0.6, 1 - nen, 1 + nen * 0.6));
        vit.khung.position.y = tren_khong * 6;
        vit.non.position.y = vom(u, 0.35, 0.92) * 1.6;
        vit.non.rotation.z = vom(u, 0.35, 0.92) * 0.12;
        var vo = tren_khong * Math.sin(t * 30) * 0.5 + tren_khong * 0.6;  // vỗ cánh
        vit.canh[1].rotation.z = vo; vit.canh[-1].rotation.z = -vo;
        vit.chan[1].rotation.x = vit.chan[-1].rotation.x = -tren_khong * 0.5;
      } else if (conVit.dongTac === "chaoNon") {
        // Nhấc nón lên chào, cúi người một chút
        var nhac = vom(u, 0.05, 0.9);
        vit.non.position.set(0, nhac * 3.2, nhac * 1.2);
        vit.non.rotation.x = nhac * 0.45;
        vit.than.rotation.x = vom(u, 0.25, 0.75) * 0.22;
        vit.canh[1].rotation.z = nhac * 1.3; vit.canh[1].rotation.x = -nhac * 0.6;
      } else if (conVit.dongTac === "xoayNon") {
        // Nón bay lên và xoay 2 vòng
        var len = vom(u, 0, 1);
        vit.non.position.y = len * 2.2;
        var muot = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        vit.non.rotation.y = muot * Math.PI * 4;
        vit.mat.scale.y = Math.min(vit.mat.scale.y, 1 - len * 0.5);   // nheo mắt
      } else if (conVit.dongTac === "vayCanh") {
        // Vẫy cánh trái chào
        var vay = vom(u, 0, 1);
        vit.canh[1].rotation.z = vay * (1.1 + Math.sin(t * 14) * 0.35);
      } else if (conVit.dongTac === "di") {
        var buoc = Math.sin(t * 12);                 // đi lạch bạch
        vit.khung.rotation.z = buoc * 0.16;
        vit.khung.position.y = Math.abs(buoc) * 0.5;
        vit.chan[1].rotation.x = buoc * 0.5; vit.chan[-1].rotation.x = -buoc * 0.5;
        vit.canh[1].rotation.z = 0.3 * Math.abs(buoc); vit.canh[-1].rotation.z = -0.3 * Math.abs(buoc);
      }

      butVe.render(canh, mayQuay);
    }
  };
  danhSachVit.push(conVit);
  return conVit;
}

// Một vòng lặp chung vẽ lại mọi con vịt ~60 lần mỗi giây
var danhSachVit = [];
function veMoiKhungHinh() {
  var bayGio = performance.now() / 1000;
  danhSachVit.forEach(function (v) {
    if (v.khungVe.isConnected) v.ve(bayGio);   // vịt không còn trên trang thì khỏi vẽ
  });
  requestAnimationFrame(veMoiKhungHinh);
}
requestAnimationFrame(veMoiKhungHinh);

// ---------------- 4. TRANG CHỌN MÀN: VỊT ĐỨNG CẠNH NÚT ----------------
var vitNho = null;        // tạo khi cần
var theLoTrinh = null;
var nutDangDung = null;   // nút màn mà vịt đang đứng cạnh

// Tính vị trí (left, top) để vịt đứng bên trái nút, chân ngang đáy nút
function viTriCanh(nut) {
  var khungNgoai = theLoTrinh.getBoundingClientRect();
  var o = nut.getBoundingClientRect();
  return {
    trai: o.left - khungNgoai.left - RONG + 2,   // đứng sát bên trái nút, không đè lên nút
    tren: o.bottom - khungNgoai.top - CAO + 8
  };
}

function datCanh(nut) {
  var vt = viTriCanh(nut);
  vitNho.khungVe.style.left = vt.trai + "px";
  vitNho.khungVe.style.top = vt.tren + "px";
  nutDangDung = nut;
}

// Đi lạch bạch tới cạnh một nút khác, đến nơi thì gọi khiXong
function diToi(nut, khiXong) {
  var tu = viTriCanh(nutDangDung), den_ = viTriCanh(nut);
  var quangDuong = Math.hypot(den_.trai - tu.trai, den_.tren - tu.tren);
  var thoiGian = Math.min(1.4, 0.4 + quangDuong / 250);   // giây

  vitNho.dongTac = "di";
  vitNho.batDauLuc = performance.now() / 1000;
  vitNho.huongMuonNhin = den_.trai >= tu.trai ? 0.9 : -0.9;   // quay mặt về phía đang đi
  vitNho.khungVe.style.transition = "left " + thoiGian + "s linear, top " + thoiGian + "s linear";
  datCanh(nut);

  setTimeout(function () {
    vitNho.dongTac = null;
    vitNho.huongMuonNhin = 0;          // tới nơi thì quay mặt ra
    vitNho.khungVe.style.transition = "";
    if (khiXong) khiXong();
  }, thoiGian * 1000);
}

// Gắn vịt vào lộ trình màn. idManMoiMo: màn vừa mở khóa (có thể không có)
function ganVaoLoTrinh(loTrinh, idManMoiMo) {
  if (!vitNho) {
    vitNho = taoVit(RONG, CAO);
    vitNho.khungVe.className = "nhan-vat";
  }
  theLoTrinh = loTrinh;
  loTrinh.appendChild(vitNho.khungVe);

  // Chọn nút để vịt đứng: màn hiện tại, nếu không có thì màn đã qua cuối cùng, hoặc màn đầu
  var cacNut = loTrinh.querySelectorAll("a.nut-man");
  if (cacNut.length === 0) { vitNho.khungVe.remove(); return; }   // chương chưa có game
  var daQua = loTrinh.querySelectorAll("a.nut-man.da-qua");
  var nutDich = loTrinh.querySelector("a.nut-man.hien-tai") || daQua[daQua.length - 1] || cacNut[0];

  var nutMoi = loTrinh.querySelector("a.nut-man.mo-khoa");
  if (nutMoi) {
    // Vừa mở màn mới: đứng ở màn ngay trước, chờ hiệu ứng mở khóa xong rồi đi sang
    var viTriMoi = Array.prototype.indexOf.call(cacNut, nutMoi);
    datCanh(cacNut[Math.max(0, viTriMoi - 1)]);
    setTimeout(function () { diToi(nutMoi); }, 700);
  } else {
    datCanh(nutDich);
  }

  // Bấm vào màn: đi tới (nếu cần), nhảy 1 cái, rồi mới mở màn
  cacNut.forEach(function (nut) {
    nut.addEventListener("click", function (suKien) {
      suKien.preventDefault();
      if (vitNho.dongTac) return;            // đang diễn thì bỏ qua
      var moMan = function () { location.href = nut.href; };
      if (nut === nutDangDung) vitNho.dien("nhay", moMan);
      else diToi(nut, function () { vitNho.dien("nhay", moMan); });
    });
  });
}

// Đổi cỡ cửa sổ thì đặt lại vị trí vịt cho đúng
window.addEventListener("resize", function () {
  if (nutDangDung && nutDangDung.isConnected) datCanh(nutDangDung);
});

// ---------------- 5. TRANG CHỦ: VỊT TO TỰ DIỄN ----------------
var LOI_NOI = ["Leo cấp nào! 🚀", "Giải hệ dễ ợt!", "x + y = vui", "Cố lên nhé! ⭐", "Hôm nay học gì?", "Quạc quạc! 🦆"];

// theChua: thẻ HTML chứa vịt. Trong thẻ có thể có .bong-bong (bong bóng lời nói)
function ganVaoTrangChu(theChua) {
  var vitTo = taoVit(300, 345);
  vitTo.khungVe.className = "vit-to";
  theChua.appendChild(vitTo.khungVe);
  var bongBong = theChua.querySelector(".bong-bong");

  function noi() {
    if (!bongBong) return;
    bongBong.textContent = LOI_NOI[Math.floor(Math.random() * LOI_NOI.length)];
    bongBong.classList.remove("hien"); void bongBong.offsetWidth;
    bongBong.classList.add("hien");
  }

  // Bấm vào vịt: nhảy và nói một câu
  theChua.addEventListener("click", function () {
    if (vitTo.dongTac) return;
    vitTo.dien("nhay");
    noi();
  });

  // Vừa vào trang: vẫy cánh chào. Sau đó cứ vài giây tự diễn một động tác
  setTimeout(function () { vitTo.dien("vayCanh"); noi(); }, 600);
  var cacDongTac = ["nhay", "chaoNon", "xoayNon", "vayCanh"];
  setInterval(function () {
    if (!vitTo.dongTac && document.visibilityState === "visible") {
      vitTo.dien(cacDongTac[Math.floor(Math.random() * cacDongTac.length)]);
    }
  }, 4500);
}

// Cho trang dùng, và báo là đã sẵn sàng
window.nhanVat = { ganVaoLoTrinh: ganVaoLoTrinh, ganVaoTrangChu: ganVaoTrangChu };
document.dispatchEvent(new Event("nhan-vat-san-sang"));
