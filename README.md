# Toán 9+ (code web)

Web học Toán 9 qua minigame. HTML, CSS, JavaScript thuần. Điểm lưu trong `localStorage`; khi đã đăng nhập thì có thêm bản sao trên Firebase Firestore (xem **HUONG-DAN-FIREBASE.md** để bật đăng nhập và bảng xếp hạng).

## Cách mở bằng Live Server

1. Chép cả thư mục `web` về máy (có thể đổi tên thành `learning-web`).
2. Mở **VS Code** → **File → Open Folder...** → chọn thư mục `web` (chọn đúng thư mục có file `index.html` ở ngay bên trong).
3. Cài tiện ích **Live Server** (tác giả Ritwick Dey) nếu chưa có: bấm biểu tượng 4 ô vuông bên trái → gõ `Live Server` → Install.
4. Bấm chuột phải vào `index.html` → **Open with Live Server** (hoặc bấm nút **Go Live** ở góc dưới bên phải).
5. Trình duyệt mở `http://127.0.0.1:5500/index.html`. Sửa code rồi lưu (Ctrl + S) là trang tự tải lại.

Lưu ý:
- Cần có mạng để tải font chữ, KaTeX (vẽ hệ phương trình) và pháo giấy. Mất mạng thì game vẫn chạy, chỉ là hệ phương trình hiện dạng `{ x + y = 10 ; x - y = 4 }`.
- Muốn **xóa điểm để chơi lại từ đầu**: bấm F12 → tab **Console** → gõ `localStorage.clear()` → Enter → tải lại trang.
- Có lỗi thì bấm F12 → tab **Console** để xem dòng chữ đỏ.

## Các trang

| Trang | Làm gì |
|---|---|
| `index.html` | Trang chủ: nút "Chơi tiếp", tiến độ Lớp 9, lưới 10 chương |
| `chapters.html` | Danh sách chương. Thêm `?chuong=lop9-c1` thì hiện lộ trình màn của chương 1 (có ổ khóa) |
| `game.html?man=lop9-c1-m1` | Trang chơi chung cho mọi màn |

## Các thư mục

```
web/
├── index.html, chapters.html, game.html
├── login.html, profile.html, leaderboard.html   đăng nhập, trang cá nhân, bảng xếp hạng
├── firestore.rules          luật bảo vệ dữ liệu, dán vào Firebase console
├── css/style.css            màu, chữ, nút, kính mờ (phong cách "Kính hoàng hôn")
├── img/nen-nui.svg          ảnh nền núi low-poly hoàng hôn
├── data/
│   ├── curriculum.js        10 chương, 46 màn của Lớp 9 (chỉ dữ liệu)
│   └── questions/lop9.js    câu hỏi của cả 10 chương (46 màn, 460 câu, mỗi màn 10 câu)
├── js/
│   ├── tien-do.js           đọc/ghi điểm, sao, mở khóa màn (localStorage)
│   ├── firebase-config.js   cấu hình Firebase (để trống = chưa bật tài khoản)
│   ├── tai-khoan.js         đăng nhập, gộp và gửi điểm lên Firestore, lấy bảng xếp hạng
│   ├── giao-dien.js         vẽ đầu trang, thẻ chương, hàm dùng chung cho game
│   ├── tro-choi.js          khung chung cho MỌI game: đồng hồ, điểm, combo, bảng câu hỏi, sân chơi,
│   │                        nút Bắt đầu, thẻ lời giải, vụ nổ, âm thanh
│   ├── ve-hinh.js           vẽ hình minh họa bằng SVG (tam giác, đường tròn, biểu đồ, hình trụ...)
│   └── nhan-vat.js          Vịt Nón Cam 3D ở trang chọn màn (three.js): nhảy khi bấm màn, đi tới màn mới mở
└── games/                   mỗi chương một game
    ├── vit-vuot-cong.js     C1 Vịt vượt cổng
    ├── ban-may-bay.js       C2 Phi đội bắn máy bay
    ├── chem-can.js          C3 Chém căn thức
    ├── phao-thu.js          C4 Pháo thủ tam giác
    ├── tiem-pizza.js        C5 Tiệm pizza
    ├── ban-bong-bay.js      C6 Cung thủ bóng bay
    ├── thap-du-lieu.js      C7 Xây tháp dữ liệu
    ├── dap-chuot.js         C8 Đập chuột may mắn
    ├── mo-khoa.js           C9 Mở khóa mật thất
    ├── rot-nuoc.js          C10 Phòng thí nghiệm nước
    └── cu/                  4 game cũ (cân, đua, thám tử, xúc xắc), không còn dùng, giữ để tham khảo
├── thu-vien/                thư viện để sẵn (Firebase, KaTeX, three.js, pháo giấy, phông chữ): không sửa
├── tests/                   test tự động (xem mục "Chạy test")
├── cong-cu/doi-phien-ban.js đổi ?v= trong mọi file .html
└── package.json, firebase.json, .github/workflows/   chỉ dùng cho test, web không cần
```

Thứ tự thẻ `<script>` trong mỗi trang là quan trọng, vì các file dùng chung biến của nhau:
`data/` → `thu-vien/firebase` → `firebase-config.js` → `tien-do.js` → `tai-khoan.js` → `giao-dien.js` → `tro-choi.js` → `ve-hinh.js` → `anh-3d.js` → `games/`.
Đổi thứ tự là có thể hỏng (lỗi "... is not defined"). `npm test` sẽ bắt được lỗi này.

## Luật chơi hiện tại

- Mỗi câu đúng **+10 điểm**. Điểm của một màn = điểm cao nhất từng đạt.
- Sao: đúng từ 90% câu là ⭐⭐⭐, từ 70% là ⭐⭐, từ 50% là ⭐. Có ít nhất 1 sao là **qua màn** và mở màn sau.
- Cứ **100 điểm lên 1 cấp**.
- Cả 10 chương đều chơi được. Màn nào để `game: null` trong `curriculum.js` thì web hiện "Sắp có".

## Mười game (mỗi chương một game, có animation và âm thanh)

Mỗi game đọc `thongTin.viTri` (màn thứ mấy trong chương) để bật thêm tính năng ở các màn sau. Màn hình "Bắt đầu" hiện dòng **✨ Mới ở màn này** khi màn có tính năng mới.

| Chương | Game | Chơi thế nào | Tính năng thêm theo màn |
|---|---|---|---|
| 1 | 🦆 Vịt vượt cổng | Đổi làn (↑ ↓, 1–4, chạm) để vịt chạy qua cổng đúng, Space để lao tới | M2 đồng xu 🪙 · M3 đá lăn 🪨 phải né · M4 chạy đêm 🌙 |
| 2 | ✈️ Phi đội bắn máy bay | Gõ đáp án rồi Enter để bắn, hoặc bấm máy bay mang đáp án | M2 địch lượn zíc zắc · M4 mây đen che khuất · M5 trùm cuối có thanh máu |
| 3 | 🍉 Chém căn thức | Giữ chuột vuốt qua trái cây mang đáp án đúng (hoặc phím 1–4) | M3 có bom 💣 (mất combo) · M5 trái bay nhanh, xoay tít · M6 trái đúng vỡ 3 mảnh (căn bậc ba) |
| 4 | 💣 Pháo thủ tam giác | Chọn bia, pháo vẽ tam giác vuông ngắm bắn (góc α, cạnh kề, cạnh đối) rồi bắn | M3 bia trôi lên xuống · M5 có gió, đạn bay cong |
| 5 | 🍕 Tiệm pizza | Dao chạy quanh bánh, bấm Space đúng lúc dao ở miếng đúng | M2 miếng to nhỏ khác nhau · M3 dao nhanh hơn · M4 dao đổi chiều · M5 bánh tự xoay |
| 6 | 🎈 Cung thủ bóng bay | Bắn tên vào bóng mang đáp án đúng | M2 bóng bay theo đường parabol, có vệt chấm · M4 nhanh hơn |
| 7 | 📊 Xây tháp dữ liệu | Di xe 🛒 hứng khối mang đáp án đúng, tránh khối sai. Câu đúng làm cột biểu đồ phía sau cao lên | M2 rơi nhanh hơn · M3 gió lắc khối · M4 xe nhỏ lại |
| 8 | 🔨 Đập chuột may mắn | Đập chuột giơ biển đáp án đúng | M2 chuột nhanh hơn · M3 chuột đội mũ ⛑️ phải đập 2 lần · M4 tới 4 con cùng lúc |
| 9 | 🔐 Mở khóa mật thất | Xoay vòng khóa (đáp án ở đỉnh đa giác đều) cho đáp án đúng tới ▼ rồi Mở | M3 vòng khóa tự trôi · M4 vòng tự quay, bấm Mở đúng lúc |
| 10 | 🧪 Phòng thí nghiệm nước | Chọn bình (trụ, nón, cầu) mang đáp án đúng để rót nước | M3 vòi tự chạy, bấm Rót đúng lúc · M4 vòi nhanh hơn |

- Mỗi câu chỉ được trả lời **một lần** (một phát bắn, một nhát chém, một lần rót...).
- Trả lời sai hoặc hết giờ thì game dừng lại, hiện đáp án đúng và lời giải, bấm "Chơi tiếp".
- Câu kiểu "nhap" (gõ số) trong game phải chọn sẽ có thêm 3 đáp án sai: lấy từ `sai: [..]` nếu có (lỗi hay gặp), còn thiếu thì tự tạo (hàm `taoDapAnSai` trong `js/tro-choi.js`).
- Mỗi lượt chơi bốc ngẫu nhiên 6 câu trong kho câu của màn, thứ tự ngẫu nhiên (`chonCauHoi` trong `js/giao-dien.js`). Mỗi màn nên có từ 10 câu để chơi lại không nhớ đáp án. Đừng tăng quá 6 câu một lượt: `firestore.rules` tính mỗi màn tối đa 60 điểm.
- Nút 🔊 để tắt/bật âm thanh (tự tạo bằng Web Audio, không cần file mp3).

## Muốn thêm câu hỏi

Mở `data/questions/lop9.js`, chép một câu có sẵn rồi sửa. Hai kiểu câu:

```js
{ kieu: "chon", cauHoi: "...", dapAn: ["đúng", "sai 1", "sai 2", "sai 3"], dung: 0, loiGiai: "..." }
{ kieu: "nhap", cauHoi: "...", dung: 18, sai: [12, 36], loiGiai: "..." }   // sai: không bắt buộc
```

Thêm `he: ["x + y = 10", "x - y = 4"]` nếu câu có hệ phương trình (viết dấu trừ bằng phím `-`).

Thêm `hinh: {...}` nếu muốn có hình minh họa. Nhãn nào là `"?"` sẽ được tô cam. Ví dụ:

```js
hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" }   // tam giác vuông tại A
hinh: { loai: "goc-o-tam", goc: 70, nhanGoc: "70°", nhanCung: "?" }    // góc ở tâm
hinh: { loai: "bieu-do-cot", nhan: ["0 quyển", "1 quyển"], so: [2, 5] }
hinh: { loai: "xuc-xac", so: 2 }                                       // game Tung xúc xắc: 2 con xúc xắc
```

Danh sách đủ các loại hình nằm ở đầu file `js/ve-hinh.js` (biến `CAC_HINH`).

## Muốn thêm game cho chương khác

1. Đặt tên game cho màn trong `data/curriculum.js` (ví dụ `game: "cau-ca"`).
2. Viết `games/cau-ca.js` có hàm `batDauCauCa(thongTin, danhSachCau, khung, khiXong)`. Bên trong gọi `taoTroChoi(...)` (xem hướng dẫn ở đầu `js/tro-choi.js`), rồi chỉ cần lo: tạo nhân vật khi có câu mới (`khiBatDauCau`), cho chúng chuyển động (`khiCapNhat`), và gọi `tc.traLoi(true)` hoặc `tc.traLoi(false)`. Mẫu ngắn nhất là `games/ban-bong-bay.js`.
3. Trong `game.html`: thêm thẻ `<script src="games/cau-ca.js">` và một dòng `"cau-ca": batDauCauCa` vào bảng `CAC_GAME`.

## Cập nhật trang mà trình duyệt vẫn hiện bản cũ?
Các file CSS/JS được gọi kèm `?v=...` (ví dụ `css/style.css?v=20261228a`) trong mọi file `.html`.
Mỗi lần sửa CSS/JS, chạy `npm run phien-ban` (hoặc `node cong-cu/doi-phien-ban.js`): lệnh này tự đổi `?v=` ở mọi trang
để trình duyệt tải file mới thay vì dùng bản cũ đã lưu.

## Chạy test
Lần đầu: `npm install` rồi `npx playwright install chromium`.

- `npm test`: kiểm tra dữ liệu câu hỏi (đủ 10 câu mỗi màn, đáp án hợp lệ, có lời giải, hình vẽ được, danh sách màn trong `firestore.rules` khớp `curriculum.js`),
  các hàm quan trọng (lọc tên, đáp án nhiễu, bốc câu, gộp điểm), và mở web bằng trình duyệt thật (mọi trang không lỗi, cả 46 màn chơi được,
  không tràn ngang trên điện thoại, không tải gì từ bên ngoài ngoài Firebase).
- `npm run test:luat`: kiểm tra `firestore.rules` trên Firestore giả lập (cần Java và `firebase-tools`).

Trên GitHub, test tự chạy cho mỗi pull request (tab **Actions**). Dấu ✓ xanh là an toàn để merge.

## Đồ vật 3D
Ảnh đồ vật trong các game (máy bay, vịt, trái cây, chuột, búa, pháo, bia, vòi nước...) nằm trong `js/anh-3d.js` (biến `ANH_3D`, hàm `anh3D("ten")`). Ảnh tạo bằng Tripo AI, lưu dạng webp nhúng sẵn. File này phải nạp TRƯỚC các file trong `games/`.
