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

      var tienDoMay = docTienDo();
      var tienDoGop = gopTienDo(tienDoMay, duLieu.tienDo || {});
      var mayDaDoi = JSON.stringify(tienDoGop) !== JSON.stringify(tienDoMay);
      luuTienDo(tienDoGop);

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
function guiTienDoLenMay() {
  if (!coFirebase || !nguoiDung || !daGopXong) return Promise.resolve();
  return db.collection("users").doc(nguoiDung.uid).set({
    tenHienThi: tenNguoiDung,
    tongDiem: tinhTongDiem(),
    tongSao: tinhTongSao(),
    soManQua: demTongManQua(),
    tienDo: docTienDo(),
    capNhat: firebase.firestore.FieldValue.serverTimestamp()
  }).catch(function (loi) {
    console.log("Không lưu được điểm lên Firestore:", loi);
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
  return auth.signOut().then(function () {
    localStorage.removeItem(KHOA_LUU);   // xóa điểm trên máy (đã có bản trên Firestore)
    location.href = "index.html";
  });
}

// Đổi tên hiện trên bảng xếp hạng
function doiTen(tenMoi) {
  tenNguoiDung = tenMoi;
  return guiTienDoLenMay().then(baoTaiKhoanDoi);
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
    "auth/operation-not-allowed": "Cách đăng nhập này chưa được bật trong Firebase."
  };
  return bang[loi.code] || ("Có lỗi: " + loi.message);
}
