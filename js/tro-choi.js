// =========================================================
// KHUNG CHUNG CHO CÁC GAME HÀNH ĐỘNG
//
// Mọi game (bắn máy bay, vịt vượt cổng, bóng bay, đập chuột) đều cần:
//   - thanh "câu 1/5", đồng hồ, điểm, combo 🔥, nút bật/tắt âm thanh
//   - bảng câu hỏi (có hình vẽ nếu câu có "hinh")
//   - một "sân chơi" để vẽ máy bay, bóng bay... chạy bằng requestAnimationFrame
//   - màn hình "Bắt đầu", thẻ lời giải khi trả lời sai, hiệu ứng nổ, âm thanh
// Phần đó viết MỘT lần ở đây. Mỗi file game chỉ lo nhân vật và cách điều khiển.
//
// Cách dùng (trong file game):
//   var tc = taoTroChoi(thongTin, danhSachCau, khung, khiXong, {
//     ten: "Phi đội bắn máy bay", bieuTuong: "✈️",
//     huongDan: "Cách chơi ...",
//     lopSan: "san-bau-troi",          // class CSS của sân chơi (màu nền)
//     canhNen: "<div>...</div>",       // HTML trang trí nằm sẵn trong sân (mây, đồi...)
//     dieuKhien: "<form>...</form>",   // HTML bên dưới sân (ô gõ đáp án...)
//     giayMoiCau: 75,                  // số giây cho mỗi câu
//     tinhNangMoi: "Bom xuất hiện!",    // (không bắt buộc) điều mới ở màn này, hiện ở màn hình bắt đầu
//     khiBatDauCau: function (cau, luaChon, soThuTu) {},  // câu mới: tạo máy bay, bóng bay...
//     khiCapNhat: function (dt) {},    // gọi mỗi khung hình, dt = số giây từ lần trước
//     khiHetGio: function () {}        // (không bắt buộc) hết giờ thì làm gì. Mặc định: tính là sai
//   });
//   tc.traLoi(true)  hoặc  tc.traLoi(false, "Lời nhắn")   // game báo người chơi đúng / sai
//
// luaChon là mảng các ô đáp án [{ chu: "12", dung: true }, ...] đã xáo trộn.
// Câu kiểu "nhap" (gõ số) cũng có luaChon: 3 đáp án sai được tự tạo gần với đáp án đúng,
// để dùng cho game phải chọn (vịt, bóng bay, chuột).
// =========================================================

var GIAY_MAC_DINH = 75;

function taoTroChoi(thongTin, danhSachCau, khung, khiXong, game) {
  var soCau = danhSachCau.length;
  var cauHienTai = -1;
  var soDung = 0;
  var chuoi = 0;              // số câu đúng liên tiếp (combo)
  var giayMoiCau = game.giayMoiCau || GIAY_MAC_DINH;
  var conLai = giayMoiCau;    // số giây còn lại của câu đang chơi
  var lanTruoc = 0;           // thời điểm khung hình trước (để tính dt)
  var giayDaBip = 99;         // để kêu "tích" mỗi giây khi sắp hết giờ

  // trangThai: "cho-bat-dau" → "dang-choi" → ("het-gio") → "da-tra-loi" → "dang-choi" ...
  var trangThai = "cho-bat-dau";

  khung.classList.add("man-hanh-dong");
  khung.innerHTML =
    '<div class="tren">' +
      '<span class="huy-hieu huy-hieu-cap" style="background: var(--c' + thongTin.chuong.so + ')">' +
        'C' + thongTin.chuong.so + ' · Màn ' + (thongTin.viTri + 1) + '</span>' +
      '<div class="cham-cau" id="cham-cau" aria-hidden="true">' + "<i></i>".repeat(soCau) + '</div>' +
      '<span class="so" id="dem-cau">1/' + soCau + '</span>' +
    '</div>' +
    '<div class="hud">' +
      '<span class="hud-o so" id="hud-gio">⏱ ' + giayMoiCau + '</span>' +
      '<div class="thanh thanh-gio"><div class="thanh-day" id="thanh-gio"></div></div>' +
      '<span class="hud-o so" id="hud-diem">⭐ 0</span>' +
      '<span class="hud-o so chuoi-lua" id="hud-chuoi"></span>' +
      '<button class="nut-am" id="nut-am" type="button" aria-label="Bật hoặc tắt âm thanh"></button>' +
    '</div>' +
    '<div class="bang-cau-hoi" id="bang-cau-hoi">' +
      '<div class="noi-dung-cau cau-hoi" id="noi-dung-cau">' + thongTin.man.ten + '</div>' +
      '<div class="hinh-cau an" id="hinh-cau"></div>' +
    '</div>' +
    '<div class="san-choi ' + (game.lopSan || "") + '" id="san-choi">' +
      (game.canhNen || "") +
      '<div class="lop-phu" id="lop-phu"></div>' +
    '</div>' +
    '<div class="dieu-khien" id="dieu-khien">' + (game.dieuKhien || "") + '</div>';

  // Nút "← Về chương" (nằm ngay trên khung game) được dời vào hàng trên cùng của khung
  // cho gọn, để sân chơi và các nút điều khiển vừa một màn hình laptop.
  var nutVe = khung.previousElementSibling;
  if (nutVe && nutVe.tagName === "A") {
    nutVe.className = "nut-ve";
    nutVe.textContent = "←";
    nutVe.title = "Về chương";
    nutVe.setAttribute("aria-label", "Về chương");
    khung.querySelector(".tren").prepend(nutVe);
  }
  var chamCau = document.getElementById("cham-cau").children;   // mỗi câu một chấm

  var san = document.getElementById("san-choi");
  var lopPhu = document.getElementById("lop-phu");

  // ----- Nút âm thanh -----
  var nutAm = document.getElementById("nut-am");
  veNutAm();
  nutAm.addEventListener("click", function () {
    AM_THANH.bat = !AM_THANH.bat;
    localStorage.setItem("toan9-am-thanh", AM_THANH.bat ? "bat" : "tat");
    veNutAm();
  });
  function veNutAm() { nutAm.textContent = AM_THANH.bat ? "🔊" : "🔇"; }

  // ----- Màn hình bắt đầu -----
  hienLopPhu(
    '<div class="the-phu">' +
      '<div class="bieu-tuong-to">' + (game.bieuTuong || "🎮") + '</div>' +
      '<h3>' + game.ten + '</h3>' +
      '<p>' + game.huongDan + '</p>' +
      (game.tinhNangMoi ? '<p class="tinh-nang-moi">✨ <b>Mới ở màn này:</b> ' + game.tinhNangMoi + '</p>' : '') +
      '<p class="chu-phu">' + soCau + ' câu · mỗi câu ' + giayMoiCau + ' giây</p>' +
      '<button class="nut nut-cam" id="nut-bat-dau" type="button">Bắt đầu ▶</button>' +
    '</div>'
  );
  var nutBatDau = document.getElementById("nut-bat-dau");
  nutBatDau.focus({ preventScroll: true });   // không tự cuộn thẻ xuống nút (điện thoại sẽ mất phần chữ phía trên)
  nutBatDau.addEventListener("click", function () {
    amThanh("bam");      // trình duyệt chỉ cho phát âm thanh sau khi người chơi bấm
    anLopPhu();
    cauTiep();
    // Trên điện thoại: cuộn cho khung game lên đầu màn hình, để thấy cả câu hỏi lẫn sân chơi
    if (window.innerWidth <= 600) khung.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  requestAnimationFrame(vongLap);

  // ----- Vòng lặp chính: chạy khoảng 60 lần mỗi giây -----
  function vongLap(thoiGian) {
    if (!document.body.contains(san)) return;   // người chơi đã rời trang: dừng hẳn
    var dt = lanTruoc ? Math.min((thoiGian - lanTruoc) / 1000, 0.05) : 0;
    lanTruoc = thoiGian;

    if (trangThai === "dang-choi") {
      conLai -= dt;
      veDongHo();
      if (conLai <= 0) {
        conLai = 0;
        trangThai = "het-gio";
        if (game.khiHetGio) game.khiHetGio();
        else traLoi(false, "Hết giờ!");
      }
    }
    if (game.khiCapNhat) game.khiCapNhat(dt);
    requestAnimationFrame(vongLap);
  }

  function veDongHo() {
    var giay = Math.ceil(conLai);
    var chu = document.getElementById("hud-gio");
    chu.textContent = "⏱ " + giay;
    chu.classList.toggle("gap", giay <= 10);
    document.getElementById("thanh-gio").parentNode.classList.toggle("gap", giay <= 10);   // thanh chuyển đỏ khi sắp hết giờ
    document.getElementById("thanh-gio").style.width = (conLai / giayMoiCau * 100) + "%";
    if (giay <= 5 && giay !== giayDaBip) {   // 5 giây cuối: kêu tích tắc
      giayDaBip = giay;
      amThanh("tich");
    }
  }

  // ----- Sang câu tiếp theo (hoặc kết thúc) -----
  function cauTiep() {
    if (!document.body.contains(san)) return;   // người chơi đã rời trang (hẹn giờ cũ còn sót)
    cauHienTai++;
    if (cauHienTai >= soCau) {
      trangThai = "xong";
      khiXong(soDung, soCau);
      return;
    }
    var cau = danhSachCau[cauHienTai];
    document.getElementById("dem-cau").textContent = (cauHienTai + 1) + "/" + soCau;
    chamCau[cauHienTai].classList.add("dang");   // chấm của câu đang làm sáng lên

    // Bảng câu hỏi
    var html = cau.cauHoi;
    if (cau.he) html += '<span class="he-pt">' + taoHePhuongTrinh(cau.he) + '</span>';
    var bang = document.getElementById("bang-cau-hoi");
    document.getElementById("noi-dung-cau").innerHTML = html;
    var hinh = game.veHinhCau ? game.veHinhCau(cau) : (cau.hinh ? veHinh(cau.hinh) : "");
    var oHinh = document.getElementById("hinh-cau");
    oHinh.innerHTML = hinh;
    oHinh.classList.toggle("an", !hinh);
    bang.classList.remove("hien-ra");
    void bang.offsetWidth;          // mẹo nhỏ để hiệu ứng chạy lại từ đầu
    bang.classList.add("hien-ra");

    conLai = giayMoiCau;
    giayDaBip = 99;
    trangThai = "dang-choi";
    game.khiBatDauCau(cau, taoLuaChon(cau), cauHienTai);
  }

  // ----- Game báo: người chơi trả lời đúng hay sai -----
  function traLoi(dung, loiNhan) {
    if (trangThai !== "dang-choi" && trangThai !== "het-gio") return;   // không chấm 2 lần
    trangThai = "da-tra-loi";
    var cau = danhSachCau[cauHienTai];
    chamCau[cauHienTai].className = dung ? "dung" : "sai";   // chấm xanh = đúng, đỏ = sai

    if (dung) {
      soDung++;
      chuoi++;
      amThanh("dung");
      document.getElementById("hud-diem").textContent = "⭐ " + soDung * 10;
      chuBay(san.clientWidth / 2, san.clientHeight / 2 - 30, "+10", "chu-cam to");
      if (chuoi >= 2) chuBay(san.clientWidth / 2, san.clientHeight / 2 + 10, "COMBO x" + chuoi + " 🔥", "chu-vang");
      veChuoi();
      setTimeout(cauTiep, 1500);
    } else {
      chuoi = 0;
      amThanh("sai");
      rungMan();
      veChuoi();
      setTimeout(function () { hienLoiGiai(cau, loiNhan); }, 1000);
    }
  }

  function veChuoi() {
    var chu = document.getElementById("hud-chuoi");
    chu.textContent = chuoi >= 2 ? "🔥 x" + chuoi : "";
  }

  // Thẻ lời giải hiện đè lên sân chơi khi trả lời sai
  function hienLoiGiai(cau, loiNhan) {
    if (!document.body.contains(san)) return;
    hienLopPhu(
      '<div class="the-phu the-loi-giai">' +
        '<h3>😵 ' + (loiNhan || "Chưa đúng rồi!") + '</h3>' +
        '<p>Đáp án đúng: <b class="dap-an-dung">' + chuDapAnDung(cau) + '</b></p>' +
        '<div class="loi-giai"><b>Lời giải:</b> ' + cau.loiGiai + '</div>' +
        '<button class="nut nut-cam" id="nut-choi-tiep" type="button">' +
          (cauHienTai + 1 < soCau ? "Chơi tiếp ▶" : "Xem kết quả 🏁") + '</button>' +
      '</div>'
    );
    var nut = document.getElementById("nut-choi-tiep");
    nut.focus({ preventScroll: true });
    nut.addEventListener("click", function () {
      anLopPhu();
      cauTiep();
    });
  }

  function hienLopPhu(html) {
    lopPhu.innerHTML = html;
    lopPhu.classList.add("hien");
  }
  function anLopPhu() {
    lopPhu.classList.remove("hien");
    lopPhu.innerHTML = "";
  }

  // ----- Hiệu ứng -----

  // Tạo một vật (máy bay, bóng bay...) trong sân chơi
  function taoVat(lop, html) {
    var vat = document.createElement("div");
    vat.className = "vat " + lop;
    vat.innerHTML = html || "";
    san.insertBefore(vat, lopPhu);   // nằm dưới lớp phủ
    return vat;
  }

  // Vụ nổ: một vòng sáng + nhiều hạt bắn ra xung quanh
  function no(x, y, mau, to) {
    to = to || 1;
    var vong = taoVat("vong-no");
    vong.style.left = x + "px";
    vong.style.top = y + "px";
    vong.style.setProperty("--mau", mau);
    vong.style.setProperty("--to", to);
    setTimeout(function () { vong.remove(); }, 600);

    var soHat = Math.round(14 * to);
    for (var i = 0; i < soHat; i++) {
      var hat = taoVat("hat-no");
      var goc = Math.random() * Math.PI * 2;
      var xa = (40 + Math.random() * 60) * to;
      hat.style.left = x + "px";
      hat.style.top = y + "px";
      hat.style.background = i % 3 === 0 ? "#FFE08A" : mau;
      hat.style.setProperty("--dx", Math.cos(goc) * xa + "px");
      hat.style.setProperty("--dy", Math.sin(goc) * xa + "px");
      setTimeout(function (h) { h.remove(); }, 800, hat);
    }
  }

  // Chữ bay lên rồi mờ dần ("+10", "Trượt!"...)
  function chuBay(x, y, noiDung, lop) {
    var chu = taoVat("chu-bay " + (lop || ""), noiDung);
    chu.style.left = x + "px";
    chu.style.top = y + "px";
    setTimeout(function () { chu.remove(); }, 1200);
  }

  function rungMan() {
    san.classList.remove("rung-man");
    void san.offsetWidth;
    san.classList.add("rung-man");
  }

  // Bắt phím. Tự gỡ khi người chơi rời trang.
  function ganPhim(hamXuLy) {
    document.addEventListener("keydown", function nghe(suKien) {
      if (!document.body.contains(san)) {
        document.removeEventListener("keydown", nghe);
        return;
      }
      if (lopPhu.classList.contains("hien")) return;   // đang hiện bảng: không điều khiển
      hamXuLy(suKien);
    });
  }

  // Những thứ game được dùng
  return {
    san: san,
    viTri: thongTin.viTri,       // màn thứ mấy trong chương (0 = màn 1): game dùng để thêm tính năng
    soCau: soCau,
    rong: function () { return san.clientWidth; },
    cao: function () { return san.clientHeight; },
    conLai: function () { return conLai; },
    giayMoiCau: giayMoiCau,
    // đang chờ người chơi trả lời (kể cả vừa hết giờ)
    dangChoi: function () { return trangThai === "dang-choi" || trangThai === "het-gio"; },
    traLoi: traLoi,
    matChuoi: function () { chuoi = 0; veChuoi(); },   // mất combo (ví dụ chém trúng bom)
    taoVat: taoVat,
    no: no,
    chuBay: chuBay,
    rungMan: rungMan,
    ganPhim: ganPhim,
    amThanh: amThanh
  };
}

// Đặt vật tại (x, y) tính từ góc trên trái của sân. "them" là phép xoay/phóng to thêm.
function datViTri(vat, x, y, them) {
  vat.style.transform = "translate(" + x + "px, " + y + "px) translate(-50%, -50%)" + (them || "");
}

// Chữ của đáp án đúng
function chuDapAnDung(cau) {
  return cau.kieu === "chon" ? cau.dapAn[cau.dung] : vietSo(cau.dung);
}

// ----- Tạo các ô đáp án cho một câu -----
function taoLuaChon(cau) {
  var luaChon = [];
  if (cau.kieu === "chon") {
    cau.dapAn.forEach(function (chu, viTri) {
      luaChon.push({ chu: chu, dung: viTri === cau.dung });
    });
  } else {
    luaChon.push({ chu: vietSo(cau.dung), dung: true });
    taoDapAnSai(cau.dung, cau.sai).forEach(function (so) {
      luaChon.push({ chu: vietSo(so), dung: false });
    });
  }
  return xaoTron(luaChon);
}

// 3 số sai cho câu "nhap".
// - Câu có "sai: [..]" (lỗi hay gặp do người soạn viết sẵn) thì dùng các số đó trước.
// - Còn thiếu thì tự tạo: một dãy cách đều có đáp án đúng nằm ở vị trí NGẪU NHIÊN
//   (không phải lúc nào cũng ở giữa), nên không đoán được bằng mẹo "chọn số ở giữa".
function taoDapAnSai(so, saiCoSan) {
  var soLe = (String(so).split(".")[1] || "").length;   // số chữ số sau dấu phẩy
  var buoc = Math.pow(10, -soLe);                        // 1; 0,1; 0,01...
  if (soLe === 0 && Math.abs(so) >= 50) buoc = Math.pow(10, Math.floor(Math.log10(Math.abs(so))) - 1);   // 120 → bước 10
  var ketQua = [];

  function them(x) {
    x = Number(Number(x).toFixed(soLe));                 // bỏ lỗi làm tròn kiểu 0,30000000004
    if (ketQua.length < 3 && x !== so && ketQua.indexOf(x) < 0 && !(so >= 0 && x < 0)) ketQua.push(x);
  }

  (saiCoSan || []).forEach(them);

  // Đáp án đúng đứng thứ "viTri" (0..3) trong dãy 4 số cách đều
  var viTri = Math.floor(Math.random() * 4);
  for (var i = 0; i < 4; i++) them(so + (i - viTri) * buoc);
  // Bị loại vì âm (đáp án nhỏ): lấp bằng các số lớn hơn
  for (var k = 1; ketQua.length < 3; k++) them(so + (3 - viTri + k) * buoc);
  return ketQua;
}

// ----- Âm thanh tự tạo bằng Web Audio (không cần file mp3) -----
var AM_THANH = { bat: localStorage.getItem("toan9-am-thanh") !== "tat", boAm: null };

function amThanh(loai) {
  if (!AM_THANH.bat) return;
  try {
    if (!AM_THANH.boAm) AM_THANH.boAm = new (window.AudioContext || window.webkitAudioContext)();
  } catch (loi) {
    return;   // trình duyệt không hỗ trợ: im lặng
  }
  var am = AM_THANH.boAm;
  var bayGio = am.currentTime;

  // Phát một nốt: tần số (Hz), bắt đầu sau bao lâu, dài bao lâu, kiểu sóng
  function not(tanSo, sau, dai, kieuSong, tanSoCuoi) {
    var dao = am.createOscillator();
    var to = am.createGain();
    dao.type = kieuSong || "sine";
    dao.frequency.setValueAtTime(tanSo, bayGio + sau);
    if (tanSoCuoi) dao.frequency.exponentialRampToValueAtTime(tanSoCuoi, bayGio + sau + dai);
    to.gain.setValueAtTime(0.18, bayGio + sau);
    to.gain.exponentialRampToValueAtTime(0.001, bayGio + sau + dai);
    dao.connect(to);
    to.connect(am.destination);
    dao.start(bayGio + sau);
    dao.stop(bayGio + sau + dai);
  }

  if (loai === "ban") not(900, 0, 0.18, "square", 200);              // pew!
  if (loai === "bam") not(660, 0, 0.06, "triangle");
  if (loai === "tich") not(1200, 0, 0.05, "square");
  if (loai === "nhay") not(300, 0, 0.15, "triangle", 700);
  if (loai === "dung") { not(523, 0, 0.12, "triangle"); not(659, 0.1, 0.12, "triangle"); not(784, 0.2, 0.25, "triangle"); }
  if (loai === "sai") { not(240, 0, 0.18, "sawtooth"); not(170, 0.15, 0.3, "sawtooth"); }
  if (loai === "no") {
    // Tiếng nổ = tiếng ồn trắng nhỏ dần
    var doDai = 0.5;
    var bo = am.createBuffer(1, am.sampleRate * doDai, am.sampleRate);
    var du = bo.getChannelData(0);
    for (var i = 0; i < du.length; i++) du[i] = (Math.random() * 2 - 1) * (1 - i / du.length);
    var nguon = am.createBufferSource();
    var to = am.createGain();
    nguon.buffer = bo;
    to.gain.value = 0.3;
    nguon.connect(to);
    to.connect(am.destination);
    nguon.start(bayGio);
  }
}

// Viết số kiểu Việt Nam: 6.9 → "6,9", -2 → "−2"
function vietSo(so) {
  return String(so).replace(".", ",").replace("-", "−");
}

// ----- Hiện phân số trong đáp án giống sách giáo khoa (tử ở trên, mẫu ở dưới) -----
// "3/4" → ¾ dạng dọc, "√3/2" → căn 3 trên 2, "(√5 − 2)/9" → (√5 − 2) trên 9.
// Chữ khác giữ nguyên. Không tải được KaTeX thì trả lại chữ cũ.
function hienPhanSo(chu) {
  if (typeof katex === "undefined" || String(chu).indexOf("/") < 0) return chu;
  // tử số: (…) hoặc √số hoặc số (dấu trừ đứng trước thì để ngoài phân số) ; mẫu số: √số hoặc số
  return String(chu).replace(/(\([^()]+\)|√?\d+)\/(√?\d+)/g, function (ca, tu, mau) {
    function sangTex(x) {
      return x.replace(/^\((.*)\)$/, "$1").replace(/−/g, "-").replace(/√(\d+)/g, "\\sqrt{$1}");
    }
    return '<span class="phan-so">' +
      katex.renderToString("\\dfrac{" + sangTex(tu) + "}{" + sangTex(mau) + "}", { throwOnError: false }) +
      '</span>';
  });
}
