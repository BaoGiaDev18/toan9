// =========================================================
// TÀI KHOẢN VÀ BẢNG XẾP HẠNG (Firebase Authentication + Firestore)
// Cần nạp TRƯỚC file này: 3 file Firebase (app, auth, firestore),
// js/firebase-config.js và js/tien-do.js.
//
// Cách làm cho dễ hiểu:
// - Điểm vẫn lưu trong localStorage như cũ (js/tien-do.js), nên mọi trang
//   vẫn đọc điểm ngay lập tức, không phải chờ mạng.
// - Khi đã đăng nhập, mỗi lần chơi xong thì gửi bản sao điểm lên Firestore.
// - Khi vừa đăng nhập, gộp điểm trên máy với điểm trên Firestore
//   (màn nào lấy điểm cao hơn), nên điểm chơi lúc chưa đăng nhập không mất.
// - Đăng xuất thì xóa điểm trên máy, để bạn khác dùng chung máy bắt đầu từ đầu.
//
// Dữ liệu trên Firestore: mỗi học sinh là một tài liệu users/{uid}
// {
//   tenHienThi: "Bảo",
//   tongDiem: 320, tongSao: 14, soManQua: 6,
//   tienDo: { "lop9-c1-m1": { diemCaoNhat: 50, sao: 2, daQua: true }, ... },
//   capNhat: (thời điểm lưu)
// }
// Bảng xếp hạng = 10 tài liệu có tongDiem lớn nhất.
// =========================================================

// Đã điền cấu hình và tải được Firebase chưa?
var coFirebase = typeof firebase !== "undefined" &&
                 typeof CAU_HINH_FIREBASE !== "undefined" &&
                 CAU_HINH_FIREBASE.apiKey !== "";

var auth = null;            // phần đăng nhập
var db = null;              // phần cơ sở dữ liệu Firestore
var nguoiDung = null;       // người đang đăng nhập (null = chưa đăng nhập)
var tenNguoiDung = "";      // tên hiện trên bảng xếp hạng
var daBietTaiKhoan = false; // đã hỏi xong Firebase "ai đang đăng nhập" chưa
var daGopXong = false;      // đã gộp điểm máy + Firestore xong chưa (chưa xong thì KHÔNG ghi lên, kẻo mất điểm cũ)
var tenChoDangKy = "";      // tên bạn gõ lúc đăng ký, giữ tạm cho tới khi tạo xong tài khoản

if (coFirebase) {
  firebase.initializeApp(CAU_HINH_FIREBASE);
  auth = firebase.auth();
  db = firebase.firestore();
  auth.languageCode = "vi";   // cửa sổ đăng nhập Google hiện tiếng Việt

  // Firebase gọi hàm này mỗi khi trạng thái đăng nhập thay đổi
  // (lúc mở trang, lúc đăng nhập, lúc đăng xuất).
  auth.onAuthStateChanged(function (user) {
    nguoiDung = user;
    daBietTaiKhoan = false;
    daGopXong = false;
    if (!user) {
      daBietTaiKhoan = true;
      baoTaiKhoanDoi();
      return;
    }
    // Đọc điểm trên Firestore rồi gộp với điểm trên máy
    db.collection("users").doc(user.uid).get().then(function (taiLieu) {
      var duLieu = taiLieu.exists ? taiLieu.data() : {};
      tenNguoiDung = duLieu.tenHienThi || tenChoDangKy || user.displayName || "Học sinh";
      if (kiemTraTen(tenNguoiDung) !== "") tenNguoiDung = "Học sinh";   // tên Google không hợp lệ

      var tienDoMay = layDiemMayDeGop(user);
      var tienDoGop = gopTienDo(tienDoMay, duLieu.tienDo || {});
      var mayDaDoi = JSON.stringify(tienDoGop) !== JSON.stringify(tienDoMay);
      luuTienDo(tienDoGop);
      localStorage.setItem(KHOA_CHU_DIEM, user.uid);   // điểm trên máy giờ là của tài khoản này

      daBietTaiKhoan = true;
      daGopXong = true;
      guiTienDoLenMay();       // để Firestore có cả điểm vừa chơi lúc chưa đăng nhập
      baoTaiKhoanDoi();
      // Điểm trên máy vừa thay đổi: báo cho trang vẽ lại các con số
      if (mayDaDoi) document.dispatchEvent(new Event("tien-do-doi"));
    }).catch(function (loi) {
      console.log("Không đọc được điểm trên Firestore:", loi);
      tenNguoiDung = user.displayName || "Học sinh";
      daBietTaiKhoan = true;
      baoTaiKhoanDoi();
    });
  });
} else {
  daBietTaiKhoan = true;
}

// Điểm trên máy là của ai? Lưu uid ở đây. Trống = điểm chơi lúc chưa đăng nhập.
var KHOA_CHU_DIEM = "toan9-chu-diem";
// "1" = có điểm mới chưa lưu được lên Firestore (mất mạng, lỗi...). Đăng xuất lúc này sẽ mất điểm.
var KHOA_CHUA_GUI = "toan9-chua-gui";

// Lấy điểm trên máy để gộp vào tài khoản vừa đăng nhập.
// Máy dùng chung: điểm trên máy có thể là của bạn khác, nên phải hỏi trước khi gộp.
function layDiemMayDeGop(user) {
  var tienDoMay = docTienDo();
  var soMan = Object.keys(tienDoMay).length;
  var chu = localStorage.getItem(KHOA_CHU_DIEM) || "";

  if (soMan === 0 || chu === user.uid) return tienDoMay;   // không có gì, hoặc đúng là của mình
  if (chu !== "") return {};                                // điểm của tài khoản khác: bỏ

  // Điểm chơi lúc chưa đăng nhập: hỏi
  var dongY = confirm(
    "Máy này đang có " + tinhTongDiem() + " điểm (" + soMan + " màn) chơi lúc chưa đăng nhập.\n\n" +
    "Gộp số điểm này vào tài khoản của bạn?\n" +
    "Bấm Hủy nếu đó là điểm của bạn khác dùng chung máy."
  );
  return dongY ? tienDoMay : {};
}

// Vẽ lại đầu trang và báo cho trang biết (trang nào cần thì nghe sự kiện "tai-khoan-doi")
function baoTaiKhoanDoi() {
  if (document.getElementById("dau-trang") && typeof veDauTrang === "function") veDauTrang();
  document.dispatchEvent(new Event("tai-khoan-doi"));
}

// Gộp hai bản tiến độ: màn nào cũng lấy điểm cao hơn, sao nhiều hơn
function gopTienDo(a, b) {
  var ketQua = {};
  var id;
  for (id in a) ketQua[id] = a[id];
  for (id in b) {
    var cu = ketQua[id];
    if (!cu) { ketQua[id] = b[id]; continue; }
    ketQua[id] = {
      diemCaoNhat: Math.max(cu.diemCaoNhat, b[id].diemCaoNhat),
      sao: Math.max(cu.sao, b[id].sao),
      daQua: cu.daQua || b[id].daQua
    };
  }
  return ketQua;
}

// Đếm số màn đã qua trong cả lớp
function demTongManQua() {
  var tienDo = docTienDo();
  var dem = 0;
  for (var id in tienDo) if (tienDo[id].daQua) dem++;
  return dem;
}

// Gửi điểm trên máy lên Firestore. js/tien-do.js gọi hàm này sau mỗi lần chơi xong.
// Trả về Promise: true = đã lưu xong, false = chưa lưu được.
function guiTienDoLenMay() {
  if (!coFirebase || !nguoiDung) return Promise.resolve(false);
  localStorage.setItem(KHOA_CHUA_GUI, "1");   // đánh dấu trước, gửi được rồi mới xóa
  if (!daGopXong) return Promise.resolve(false);
  return db.collection("users").doc(nguoiDung.uid).set({
    tenHienThi: tenNguoiDung,
    tongDiem: tinhTongDiem(),
    tongSao: tinhTongSao(),
    soManQua: demTongManQua(),
    tienDo: docTienDo(),
    capNhat: firebase.firestore.FieldValue.serverTimestamp()
  }).then(function () {
    localStorage.removeItem(KHOA_CHUA_GUI);
    return true;
  }).catch(function (loi) {
    console.log("Không lưu được điểm lên Firestore:", loi);
    return false;
  });
}

// ---------------- Đăng nhập, đăng ký, đăng xuất ----------------

function dangNhapGoogle() {
  var nhaCungCap = new firebase.auth.GoogleAuthProvider();
  return auth.signInWithPopup(nhaCungCap);
}

function dangNhapEmail(email, matKhau) {
  return auth.signInWithEmailAndPassword(email, matKhau);
}

function dangKyEmail(ten, email, matKhau) {
  tenChoDangKy = ten;
  return auth.createUserWithEmailAndPassword(email, matKhau).then(function (ketQua) {
    return ketQua.user.updateProfile({ displayName: ten });
  });
}

function dangXuat() {
  // Còn điểm chưa lên Firestore thì thử gửi lại một lần trước khi xóa
  var guiLai = localStorage.getItem(KHOA_CHUA_GUI) === "1" ? guiTienDoLenMay() : Promise.resolve(true);
  return guiLai.then(function (daLuu) {
    if (!daLuu && !confirm(
      "Điểm mới nhất của bạn CHƯA lưu được lên mạng (có thể do mất mạng).\n\n" +
      "Đăng xuất bây giờ sẽ mất số điểm đó. Vẫn đăng xuất?")) {
      return;
    }
    return auth.signOut().then(function () {
      // Xóa điểm trên máy (đã có bản trên Firestore), để bạn khác dùng chung máy bắt đầu từ đầu
      localStorage.removeItem(KHOA_LUU);
      localStorage.removeItem(KHOA_CHU_DIEM);
      localStorage.removeItem(KHOA_CHUA_GUI);
      location.href = "index.html";
    });
  });
}

// Đổi tên hiện trên bảng xếp hạng. Tên không hợp lệ hoặc lưu lỗi thì Promise báo lỗi.
function doiTen(tenMoi) {
  var loiTen = kiemTraTen(tenMoi);
  if (loiTen) return Promise.reject(new Error(loiTen));
  var tenCu = tenNguoiDung;
  tenNguoiDung = tenMoi;
  return guiTienDoLenMay().then(function (daLuu) {
    if (!daLuu) {
      tenNguoiDung = tenCu;
      throw new Error("Chưa lưu được tên. Kiểm tra mạng rồi thử lại nhé.");
    }
    baoTaiKhoanDoi();
  });
}

// ---------------- Kiểm tra tên hiển thị ----------------
// Tên hiện công khai cho mọi học sinh, nên chặn từ tục và link.
// Trả về "" nếu tên dùng được, hoặc câu báo lỗi.

// Từ bị chặn, viết CÓ DẤU: chỉ chặn khi đúng cả dấu, để "Lớn", "Các", "Buổi", "Đèo" vẫn dùng được.
var TU_CAM_CO_DAU = ["địt", "lồn", "cặc", "buồi", "đụ", "đéo", "đĩ", "điếm"];
// Từ bị chặn, viết không dấu (kiểu viết tắt trên mạng).
var TU_CAM = [
  "dit", "dm", "dmm", "dcm", "dkm", "vcl", "vkl", "vl", "clm", "cmm", "loz", "lol",
  "dume", "duma", "occho", "oc cho", "cho chet", "sex", "fuck", "fck", "shit", "bitch", "dick", "porn"
];

// "Đồ Ngốc!!" -> "do ngoc": bỏ dấu, chữ thường, chỉ giữ chữ và số
function boDau(chu) {
  return chu.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function kiemTraTen(ten) {
  ten = (ten || "").trim();
  if (ten.length < 2) return "Tên cần ít nhất 2 ký tự.";
  if (ten.length > 30) return "Tên dài tối đa 30 ký tự.";
  if (/https?:|www\.|\.com|\.vn|[<>]/i.test(ten)) return "Tên không được chứa link hay ký tự < >.";
  var coDau = " " + ten.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ") + " ";
  for (var j = 0; j < TU_CAM_CO_DAU.length; j++) {
    if (coDau.indexOf(" " + TU_CAM_CO_DAU[j] + " ") >= 0) return "Tên này có từ không phù hợp. Chọn tên khác nhé.";
  }
  var chuan = " " + boDau(ten) + " ";
  var lienNhau = boDau(ten).replace(/ /g, "");   // bắt kiểu viết tách "đ.m" hay "v c l"
  for (var i = 0; i < TU_CAM.length; i++) {
    var tu = TU_CAM[i];
    // Từ ngắn (như "dm", "vl") chỉ chặn khi đứng riêng, để không chặn nhầm "Nguyễn", "Vĩnh Long"...
    if (chuan.indexOf(" " + tu + " ") >= 0) return "Tên này có từ không phù hợp. Chọn tên khác nhé.";
    if (lienNhau === tu.replace(/ /g, "") || (tu.length >= 4 && tu.indexOf(" ") < 0 && lienNhau.indexOf(tu) >= 0)) {
      return "Tên này có từ không phù hợp. Chọn tên khác nhé.";
    }
  }
  return "";
}

// Lấy những người điểm cao nhất. Trả về Promise với mảng [{ uid, tenHienThi, tongDiem, ... }]
function layBangXepHang(soNguoi) {
  return db.collection("users").orderBy("tongDiem", "desc").limit(soNguoi).get()
    .then(function (ketQua) {
      var danhSach = [];
      ketQua.forEach(function (taiLieu) {
        var duLieu = taiLieu.data();
        duLieu.uid = taiLieu.id;
        danhSach.push(duLieu);
      });
      return danhSach;
    });
}

// Web đang mở trong trình duyệt "nhúng" của một ứng dụng (Zalo, Messenger...) không?
// Google chặn đăng nhập trong các trình duyệt này (lỗi 403 disallowed_useragent).
// Trả về tên ứng dụng, hoặc "" nếu là trình duyệt bình thường.
function layTrinhDuyetNhung() {
  var ua = navigator.userAgent || "";
  if (/Zalo/i.test(ua)) return "Zalo";
  if (/Messenger|FB_IAB\/MESSENGER/i.test(ua)) return "Messenger";
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "Facebook";
  if (/Instagram/i.test(ua)) return "Instagram";
  if (/TikTok|musical_ly|Bytedance/i.test(ua)) return "TikTok";
  if (/\bLine\//i.test(ua)) return "Line";
  return "";
}

// Đổi mã lỗi của Firebase thành câu tiếng Việt dễ hiểu
function dichLoi(loi) {
  var bang = {
    "auth/invalid-email": "Email chưa đúng dạng, ví dụ: ban@gmail.com",
    "auth/missing-password": "Bạn chưa nhập mật khẩu.",
    "auth/weak-password": "Mật khẩu cần ít nhất 6 ký tự.",
    "auth/email-already-in-use": "Email này đã có tài khoản. Hãy chọn Đăng nhập.",
    "auth/invalid-credential": "Sai email hoặc mật khẩu.",
    "auth/wrong-password": "Sai email hoặc mật khẩu.",
    "auth/user-not-found": "Sai email hoặc mật khẩu.",
    "auth/too-many-requests": "Bạn thử sai nhiều lần quá. Đợi vài phút rồi thử lại nhé.",
    "auth/popup-closed-by-user": "Bạn đã đóng cửa sổ đăng nhập Google.",
    "auth/popup-blocked": "Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi thử lại.",
    "auth/network-request-failed": "Không có mạng. Kiểm tra kết nối rồi thử lại.",
    "auth/unauthorized-domain": "Trang web này chưa được thêm vào Authorized domains trong Firebase.",
    "auth/operation-not-allowed": "Cách đăng nhập này chưa được bật trong Firebase.",
    "auth/operation-not-supported-in-this-environment": "Trình duyệt này không hỗ trợ đăng nhập Google. Hãy mở web bằng Chrome hoặc Safari.",
    "auth/web-storage-unsupported": "Trình duyệt đang chặn lưu dữ liệu (chế độ ẩn danh?). Hãy mở bằng Chrome hoặc Safari thường."
  };
  return bang[loi.code] || ("Có lỗi: " + loi.message);
}
