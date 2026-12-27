// =========================================================
// CẤU HÌNH FIREBASE
// Lấy ở: Firebase console → ⚙️ Project settings → General → Your apps → SDK setup and configuration → "Config".
// Dán từng giá trị vào giữa dấu ngoặc kép. Xem HUONG-DAN-FIREBASE.md.
//
// Để trống apiKey thì web vẫn chạy như cũ: điểm chỉ lưu trên máy, không có đăng nhập.
// Các khóa này KHÔNG phải mật khẩu, để công khai trên GitHub là bình thường.
// Thứ bảo vệ dữ liệu là "Rules" của Firestore (file firestore.rules).
// =========================================================

var CAU_HINH_FIREBASE = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
