# Bật đăng nhập và bảng xếp hạng (Firebase)

Code đã có sẵn. Bạn chỉ cần tạo một dự án Firebase (miễn phí, gói **Spark**) rồi dán cấu hình vào `js/firebase-config.js`. Mất khoảng 10 phút.

Chưa làm các bước này thì web vẫn chạy như cũ: điểm lưu trên máy, chưa có nút Đăng nhập.

## 1. Tạo dự án

1. Vào https://console.firebase.google.com, đăng nhập bằng tài khoản Google.
2. Bấm **Create a project** (Tạo dự án), đặt tên ví dụ `toan9`. Tắt Google Analytics cũng được. Bấm **Create**.

## 2. Thêm ứng dụng web và lấy cấu hình

1. Trong trang dự án, bấm biểu tượng **`</>`** (Web).
2. Đặt tên ví dụ `toan9-web`, **không** cần tick Firebase Hosting (mình dùng GitHub Pages). Bấm **Register app**.
3. Firebase hiện một đoạn code có `const firebaseConfig = { apiKey: "...", ... }`.
4. Chép 6 giá trị đó vào `js/firebase-config.js` (giữ nguyên tên `CAU_HINH_FIREBASE`).

Các giá trị này không phải mật khẩu. Đưa lên GitHub công khai là bình thường; dữ liệu được bảo vệ bằng Rules ở bước 5.

## 3. Bật cách đăng nhập

**Build → Authentication → Get started → Sign-in method**:

- **Google**: bấm vào, gạt **Enable**, chọn email hỗ trợ (email của bạn), **Save**.
- **Email/Password**: bấm vào, gạt **Enable** (dòng đầu tiên), **Save**.

## 4. Cho phép trang GitHub Pages đăng nhập

**Authentication → Settings → Authorized domains → Add domain**, thêm:

```
baogiadev18.github.io
```

(`localhost` và `127.0.0.1` thường có sẵn, nên chạy bằng Live Server cũng đăng nhập được.)

## 5. Tạo cơ sở dữ liệu Firestore

1. **Build → Firestore Database → Create database**.
2. Chọn vị trí gần Việt Nam: **asia-southeast1 (Singapore)**. Không đổi được sau này.
3. Chọn **Start in production mode** → **Create**.
4. Mở tab **Rules**, xóa hết, dán toàn bộ nội dung file `firestore.rules` vào, bấm **Publish**.
   Push lên GitHub KHÔNG tự cập nhật Rules: mỗi lần file `firestore.rules` đổi, phải dán lại và Publish.

## 6. Thử

1. Đẩy code lên GitHub (hoặc mở bằng Live Server).
2. Mở web → góc trên có nút **Đăng nhập** → đăng nhập bằng Google.
3. Chơi một màn → mở **🏆 Xếp hạng**, thấy tên mình là xong.
4. Trong Firebase console → Firestore Database → Data sẽ thấy `users` → tài liệu của bạn.

## Dữ liệu lưu thế nào

Mỗi học sinh là một tài liệu `users/{uid}`:

| Trường | Ý nghĩa |
|---|---|
| `tenHienThi` | Tên hiện trên bảng xếp hạng (đổi được ở trang cá nhân) |
| `tongDiem` | Cộng điểm cao nhất của mọi màn |
| `tongSao`, `soManQua` | Tổng sao, số màn đã qua |
| `tienDo` | Điểm từng màn, giống hệt dữ liệu trong `localStorage` |
| `capNhat` | Lần lưu gần nhất |

Không lưu email trong Firestore (email chỉ nằm trong phần Authentication, người khác không xem được).

## Lỗi hay gặp

| Thông báo | Cách sửa |
|---|---|
| "Trang web này chưa được thêm vào Authorized domains" | Làm lại bước 4 |
| "Cách đăng nhập này chưa được bật" | Làm lại bước 3 |
| Bảng xếp hạng báo "Không tải được" | Kiểm tra đã tạo Firestore và Publish Rules (bước 5) |
| Đăng nhập được nhưng điểm không lên bảng | Mở F12 → Console xem lỗi "permission-denied": Rules chưa dán đúng |

## Giới hạn

- Gói miễn phí: 50.000 lượt đọc và 20.000 lượt ghi mỗi ngày, quá đủ cho một lớp hay một trường.
- Điểm do trình duyệt tự tính rồi gửi lên, nên một bạn rành máy tính vẫn có thể sửa điểm. Rules chặn những kiểu dễ nhất: id màn giả, tổng điểm quá 60 × số màn, và điểm tăng nhanh hơn 60 điểm mỗi 15 giây. Muốn chặn hẳn phải để máy chủ (Cloud Functions) chấm điểm.
- Tên hiển thị được kiểm tra từ tục và link ở trình duyệt (hàm `kiemTraTen` trong `js/tai-khoan.js`, thêm từ vào `TU_CAM`).
- Đăng nhập trên máy đang có điểm chơi lúc chưa đăng nhập thì web hỏi có gộp không (máy dùng chung). Đăng xuất khi điểm mới nhất chưa lên mạng thì web hỏi lại trước khi xóa.
