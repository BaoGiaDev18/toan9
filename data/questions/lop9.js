// =========================================================
// CÂU HỎI LỚP 9
// Mỗi màn (theo id trong curriculum.js) là một danh sách câu hỏi.
//
// Có 2 kiểu câu hỏi:
//   kieu: "chon"  trắc nghiệm. dapAn = các lựa chọn, dung = vị trí đáp án đúng
//                 (đếm từ 0: 0 là lựa chọn thứ nhất). Game sẽ tự xáo thứ tự.
//   kieu: "nhap"  học sinh gõ một số. dung = con số đúng.
//                 sai: (không bắt buộc) các số sai hay gặp, dùng làm đáp án nhiễu.
//
// Mỗi lượt chơi bốc ngẫu nhiên 6 câu của màn (js/giao-dien.js, chonCauHoi), nên mỗi câu
// phải tự đủ nghĩa: đừng viết "tam giác trên", hãy nói rõ số liệu hoặc "ở hình".
//
// he: (không bắt buộc) hệ phương trình, mỗi phương trình một dòng.
//     Game sẽ vẽ dấu ngoặc nhọn { bằng KaTeX.
// hinh: (không bắt buộc) hình minh họa, vẽ bằng js/ve-hinh.js (game Thám tử hình học)
//       hoặc đồ vật trên bàn (game Tung xúc xắc). Ví dụ:
//       hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" }
//       Nhãn nào là "?" sẽ được tô cam: đó là thứ câu hỏi muốn tìm.
// loiGiai: hiện ra sau khi trả lời, để học sinh xem lại cách làm.
//
// Nguồn: noi-dung-chuong/chuong-01.md đến chuong-10.md (mục câu hỏi mẫu). Các câu có ghi "thêm" là câu soạn thêm.
// =========================================================

var QUESTIONS = {

  // ---------- CHƯƠNG 1, MÀN 1: Nghiệm là gì? ----------
  "lop9-c1-m1": [
    {
      kieu: "chon",
      cauHoi: "Phương trình nào là phương trình bậc nhất hai ẩn?",
      dapAn: ["0x + 0y = 3", "xy = 4", "2x − 3y = 5", "x² + y = 1"],
      dung: 2,
      loiGiai: "Có dạng ax + by = c với a = 2, b = −3 không đồng thời bằng 0. Các câu kia: có x², có tích xy, hoặc a = b = 0."
    },
    {
      kieu: "chon",
      cauHoi: "Cặp số nào là nghiệm của phương trình 2x + y = 7?",
      dapAn: ["(3; 2)", "(2; 3)", "(0; 5)", "(1; 4)"],
      dung: 1,
      loiGiai: "Thay x = 2, y = 3: 2·2 + 3 = 7, đúng. Cặp (3; 2) cho 2·3 + 2 = 8, sai."
    },
    {
      kieu: "nhap",
      cauHoi: "Tìm y để cặp số (3; y) là nghiệm của phương trình x − 2y = −1.",
      dung: 2,
      loiGiai: "3 − 2y = −1 ⇒ 2y = 4 ⇒ y = 2."
    },
    {
      kieu: "chon",
      cauHoi: "Cặp số (1; −1) có phải là nghiệm của hệ sau không?",
      he: ["x + y = 0", "2x - y = 3"],
      dapAn: ["Có", "Không, chỉ đúng phương trình thứ nhất", "Không đúng phương trình nào", "Không, chỉ đúng phương trình thứ hai"],
      dung: 0,
      loiGiai: "1 + (−1) = 0 và 2·1 − (−1) = 3, đúng cả hai phương trình."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cặp số (0; −2) có là nghiệm của phương trình 3x − y = 2 không?",
      dapAn: ["Không", "Có"],
      dung: 1,
      loiGiai: "3·0 − (−2) = 0 + 2 = 2, đúng. Nhớ: trừ một số âm là cộng."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Cho phương trình x + 3y = 11. Tìm x khi y = 2.",
      dung: 5,
      loiGiai: "x + 3·2 = 11 ⇒ x + 6 = 11 ⇒ x = 5."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Cặp số nào là nghiệm của phương trình x − y = 4?",
      dapAn: ["(1; 5)", "(2; 6)", "(5; 1)", "(4; 4)"],
      dung: 2,
      loiGiai: "Thay x = 5, y = 1: 5 − 1 = 4, đúng. Cặp (1; 5) cho 1 − 5 = −4, sai."
    },
    {
      kieu: "nhap",
      cauHoi: "Tìm x để cặp số (x; 1) là nghiệm của phương trình 2x + 3y = 11.",
      dung: 4,
      sai: [7, 5],
      loiGiai: "Thay y = 1: 2x + 3 = 11 ⇒ 2x = 8 ⇒ x = 4."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình nào KHÔNG phải là phương trình bậc nhất hai ẩn?",
      dapAn: ["x + y = 0", "x² − y = 3", "−x + 4y = 1", "3x = 6 − y"],
      dung: 1,
      loiGiai: "x² − y = 3 có x², nên không phải bậc nhất. Các phương trình còn lại đều đưa được về ax + by = c."
    },
    {
      kieu: "chon",
      cauHoi: "Cặp số (2; 1) là nghiệm của hệ nào?",
      dapAn: ["x + y = 2 và x − y = 1", "x + y = 3 và x − y = 1", "x + y = 3 và x − y = 3", "x + 2y = 5 và x − y = 2"],
      dung: 1,
      loiGiai: "2 + 1 = 3 và 2 − 1 = 1: thỏa cả hai phương trình."
    }
  ],

  // ---------- CHƯƠNG 1, MÀN 2: Phương pháp thế ----------
  "lop9-c1-m2": [
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x = 2y", "x + y = 9"],
      dapAn: ["(4; 5)", "(3; 6)", "(18; 9)", "(6; 3)"],
      dung: 3,
      loiGiai: "Thế x = 2y vào phương trình dưới: 2y + y = 9 ⇒ y = 3 ⇒ x = 6. Nghiệm (6; 3), viết x trước, y sau."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm x.",
      he: ["y = x + 1", "2x + y = 7"],
      dung: 2,
      loiGiai: "Thế y = x + 1: 2x + x + 1 = 7 ⇒ 3x = 6 ⇒ x = 2 (khi đó y = 3)."
    },
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x - y = 1", "3x + 2y = 13"],
      dapAn: ["(2; 3)", "(4; 3)", "(3; 2)", "(5; 4)"],
      dung: 2,
      loiGiai: "x = y + 1 ⇒ 3(y + 1) + 2y = 13 ⇒ 5y + 3 = 13 ⇒ y = 2, x = 3. Nhớ nhân 3 với cả y và 1."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x + y = 5", "y = x - 1"],
      dapAn: ["(3; 4)", "(2; 3)", "(4; 1)", "(3; 2)"],
      dung: 3,
      loiGiai: "Thế y = x − 1: x + x − 1 = 5 ⇒ 2x = 6 ⇒ x = 3, y = 2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm y.",
      he: ["x = 6 - y", "2x - y = 0"],
      dung: 4,
      loiGiai: "Thế x = 6 − y: 2(6 − y) − y = 0 ⇒ 12 − 3y = 0 ⇒ y = 4 (khi đó x = 2)."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["y = 2x", "x + y = 12"],
      dapAn: ["(6; 6)", "(4; 8)", "(8; 4)", "(3; 6)"],
      dung: 1,
      loiGiai: "Thế y = 2x: x + 2x = 12 ⇒ x = 4, y = 8."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm x.",
      he: ["x = y + 3", "2x + y = 12"],
      dung: 5,
      sai: [2, 3],
      loiGiai: "Thế x = y + 3: 2(y + 3) + y = 12 ⇒ 3y = 6 ⇒ y = 2, x = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x + 2y = 7", "y = x - 1"],
      dapAn: ["(1; 3)", "(5; 1)", "(3; 2)", "(2; 3)"],
      dung: 2,
      loiGiai: "Thế y = x − 1: x + 2(x − 1) = 7 ⇒ 3x = 9 ⇒ x = 3, y = 2."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm y.",
      he: ["x = 2y - 1", "3x - y = 7"],
      dung: 2,
      sai: [3, -2],
      loiGiai: "Thế x = 2y − 1: 3(2y − 1) − y = 7 ⇒ 5y = 10 ⇒ y = 2 (x = 3)."
    },
    {
      kieu: "chon",
      cauHoi: "Dùng phương pháp thế cho hệ x + y = 6 và 2x − y = 3, ta rút y từ phương trình thứ nhất được:",
      dapAn: ["y = 6 + x", "y = x − 6", "y = 2x − 3", "y = 6 − x"],
      dung: 3,
      loiGiai: "Từ x + y = 6, chuyển x sang vế phải: y = 6 − x."
    }
  ],

  // ---------- CHƯƠNG 1, MÀN 3: Cộng đại số ----------
  "lop9-c1-m3": [
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x + y = 10", "x - y = 4"],
      dapAn: ["(14; −4)", "(7; 3)", "(6; 4)", "(3; 7)"],
      dung: 1,
      loiGiai: "Cộng hai phương trình: 2x = 14 ⇒ x = 7 ⇒ y = 3."
    },
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["2x + 3y = 13", "2x - y = 1"],
      dapAn: ["(1; 1)", "(5; 1)", "(3; 2)", "(2; 3)"],
      dung: 3,
      loiGiai: "Trừ vế theo vế: 3y − (−y) = 4y = 12 ⇒ y = 3 ⇒ 2x = 4 ⇒ x = 2."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm y.",
      he: ["3x + 2y = 8", "x - 2y = 0"],
      dung: 1,
      loiGiai: "Cộng hai phương trình: 4x = 8 ⇒ x = 2 ⇒ 2 − 2y = 0 ⇒ y = 1."
    },
    {
      kieu: "chon",
      cauHoi: "Hệ phương trình sau có bao nhiêu nghiệm?",
      he: ["x + y = 2", "2x + 2y = 5"],
      dapAn: ["Một nghiệm", "Vô số nghiệm", "Vô nghiệm", "Hai nghiệm"],
      dung: 2,
      loiGiai: "Nhân phương trình đầu với 2 được 2x + 2y = 4, mâu thuẫn với 2x + 2y = 5. Hai đường thẳng song song nên hệ vô nghiệm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hệ phương trình sau có bao nhiêu nghiệm?",
      he: ["x - y = 1", "2x - 2y = 2"],
      dapAn: ["Vô nghiệm", "Hai nghiệm", "Một nghiệm", "Vô số nghiệm"],
      dung: 3,
      loiGiai: "Chia phương trình dưới cho 2 được đúng x − y = 1. Hai đường thẳng trùng nhau nên hệ có vô số nghiệm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["2x + y = 7", "3x - y = 8"],
      dapAn: ["(3; 1)", "(3; −1)", "(2; 3)", "(1; 3)"],
      dung: 0,
      loiGiai: "Cộng hai phương trình (y và −y triệt tiêu): 5x = 15 ⇒ x = 3 ⇒ 6 + y = 7 ⇒ y = 1."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x + y = 8", "x - y = 2"],
      dapAn: ["(3; 5)", "(6; 2)", "(5; 3)", "(4; 4)"],
      dung: 2,
      loiGiai: "Cộng hai phương trình: 2x = 10 ⇒ x = 5, y = 3."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm x.",
      he: ["3x + y = 11", "x - y = 1"],
      dung: 3,
      sai: [2, 4],
      loiGiai: "Cộng hai phương trình: 4x = 12 ⇒ x = 3 (y = 2)."
    },
    {
      kieu: "chon",
      cauHoi: "Hệ phương trình sau có bao nhiêu nghiệm?",
      he: ["x + 2y = 3", "2x - y = 1"],
      dapAn: ["Hai nghiệm", "Vô số nghiệm", "Vô nghiệm", "Một nghiệm duy nhất"],
      dung: 3,
      loiGiai: "Hệ số không tỉ lệ (1/2 ≠ 2/(−1)), nên hệ có đúng một nghiệm: (1; 1)."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm y.",
      he: ["2x + 3y = 12", "2x + y = 8"],
      dung: 2,
      sai: [3, 4],
      loiGiai: "Trừ vế theo vế: 2y = 4 ⇒ y = 2 (x = 3)."
    }
  ],

  // ---------- CHƯƠNG 1, MÀN 4: Giải toán bằng hệ ----------
  "lop9-c1-m4": [
    {
      kieu: "nhap",
      cauHoi: "Tổng hai số là 30, hiệu của chúng là 6. Tìm số lớn.",
      dung: 18,
      loiGiai: "Gọi số lớn là x, số nhỏ là y: x + y = 30, x − y = 6 ⇒ 2x = 36 ⇒ x = 18."
    },
    {
      kieu: "nhap",
      cauHoi: "Vừa gà vừa chó có 36 con, tổng cộng 100 chân. Có bao nhiêu con gà?",
      dung: 22,
      loiGiai: "Gọi x là số gà, y là số chó: x + y = 36, 2x + 4y = 100 ⇒ y = 14 (chó), x = 22 (gà). Đề hỏi số gà nên trả lời 22."
    },
    {
      kieu: "nhap",
      cauHoi: "Mua 2 bút và 3 vở hết 34 nghìn đồng; mua 1 bút và 1 vở hết 13 nghìn đồng. Giá một quyển vở là bao nhiêu nghìn đồng?",
      dung: 8,
      loiGiai: "2b + 3v = 34 và b + v = 13 ⇒ 2b + 2v = 26. Trừ vế theo vế: v = 8 (bút giá 5 nghìn)."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Một lớp có 42 học sinh, số bạn nữ nhiều hơn số bạn nam là 6. Lớp có bao nhiêu bạn nữ?",
      dung: 24,
      loiGiai: "Gọi n là số nữ, m là số nam: n + m = 42, n − m = 6 ⇒ 2n = 48 ⇒ n = 24."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Hai xe khởi hành cùng lúc từ A và B cách nhau 150 km, đi ngược chiều và gặp nhau sau 2 giờ. Xe đi từ A nhanh hơn xe đi từ B 5 km/h. Vận tốc xe đi từ A là bao nhiêu km/h?",
      dung: 40,
      loiGiai: "Gọi a, b là vận tốc hai xe: 2a + 2b = 150 ⇒ a + b = 75, và a − b = 5 ⇒ 2a = 80 ⇒ a = 40."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tổng hai số là 50, số lớn hơn số bé 14. Tìm số bé.",
      dung: 18,
      sai: [32, 36],
      loiGiai: "x + y = 50, x − y = 14 ⇒ x = 32, y = 18."
    },
    {
      kieu: "nhap",
      cauHoi: "Một hình chữ nhật có chu vi 40 m, chiều dài hơn chiều rộng 4 m. Chiều dài là bao nhiêu mét?",
      dung: 12,
      sai: [8, 22],
      loiGiai: "Dài + rộng = 20, dài − rộng = 4 ⇒ dài = 12, rộng = 8."
    },
    {
      kieu: "nhap",
      cauHoi: "Mua 3 kg táo và 2 kg cam hết 140 nghìn đồng; 1 kg táo đắt hơn 1 kg cam 10 nghìn đồng. Giá 1 kg táo là bao nhiêu nghìn đồng?",
      dung: 32,
      sai: [22, 28],
      loiGiai: "3t + 2c = 140, t − c = 10 ⇒ 3t + 2(t − 10) = 140 ⇒ 5t = 160 ⇒ t = 32."
    },
    {
      kieu: "nhap",
      cauHoi: "Một trang trại có 20 con vừa gà vừa thỏ, tổng cộng 56 chân. Có bao nhiêu con thỏ?",
      dung: 8,
      sai: [12, 10],
      loiGiai: "g + t = 20, 2g + 4t = 56 ⇒ 2t = 16 ⇒ t = 8 (gà 12)."
    },
    {
      kieu: "nhap",
      cauHoi: "Hai lớp có tất cả 80 học sinh. Nếu chuyển 5 bạn từ lớp A sang lớp B thì hai lớp bằng nhau. Lớp A có bao nhiêu học sinh?",
      dung: 45,
      sai: [35, 40],
      loiGiai: "A + B = 80, A − 5 = B + 5 ⇒ A − B = 10 ⇒ A = 45."
    }
  ],

  // ==================== CHƯƠNG 2: Phương trình và bất phương trình bậc nhất một ẩn ====================

  // ---------- CHƯƠNG 2, MÀN 1: Phương trình tích ----------
  "lop9-c2-m1": [
    {
      kieu: "chon",
      cauHoi: "Giải phương trình (x − 3)(2x + 4) = 0.",
      dapAn: ["x = 3; x = −4", "x = 3; x = −2", "x = −3; x = 2", "x = 3"],
      dung: 1,
      loiGiai: "x − 3 = 0 ⇒ x = 3; 2x + 4 = 0 ⇒ x = −2."
    },
    {
      kieu: "nhap",
      cauHoi: "Nghiệm lớn nhất của phương trình x(x − 5) = 0 là bao nhiêu?",
      dung: 5,
      loiGiai: "x = 0 hoặc x = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² − 4x = 0.",
      dapAn: ["x = 2; x = −2", "x = 0; x = −4", "x = 0; x = 4", "x = 4"],
      dung: 2,
      loiGiai: "x(x − 4) = 0 ⇒ x = 0 hoặc x = 4. Không được chia hai vế cho x."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải phương trình (2x − 1)(x + 3) = 0.",
      dapAn: ["x = 1/2; x = −3", "x = 2; x = −3", "x = −1/2; x = 3", "x = 1/2; x = 3"],
      dung: 0,
      loiGiai: "2x − 1 = 0 ⇒ x = 1/2; x + 3 = 0 ⇒ x = −3."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phương trình (x + 4)(x − 1) = 0 có nghiệm âm là bao nhiêu?",
      dung: -4,
      loiGiai: "x + 4 = 0 ⇒ x = −4; x − 1 = 0 ⇒ x = 1. Nghiệm âm là −4."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Giải phương trình (x + 2)(x − 6) = 0.",
      dapAn: ["x = 2; x = 6", "x = −2; x = 6", "x = 2; x = −6", "x = −2; x = −6"],
      dung: 1,
      loiGiai: "x + 2 = 0 ⇒ x = −2, hoặc x − 6 = 0 ⇒ x = 6."
    },
    {
      kieu: "nhap",
      cauHoi: "Nghiệm khác 0 của phương trình x² + 7x = 0 là bao nhiêu?",
      dung: -7,
      sai: [7],
      loiGiai: "x(x + 7) = 0 ⇒ x = 0 hoặc x = −7."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình (3x − 6)(x + 1) = 0.",
      dapAn: ["x = 2; x = −1", "x = 3; x = −1", "x = −2; x = 1", "x = 6; x = −1"],
      dung: 0,
      loiGiai: "3x − 6 = 0 ⇒ x = 2, hoặc x + 1 = 0 ⇒ x = −1."
    },
    {
      kieu: "nhap",
      cauHoi: "Tổng các nghiệm của phương trình (x − 5)(x + 2) = 0 là bao nhiêu?",
      dung: 3,
      sai: [7, -3],
      loiGiai: "Hai nghiệm là 5 và −2, tổng 5 + (−2) = 3."
    },
    {
      kieu: "chon",
      cauHoi: "Đưa phương trình x² − 9 = 0 về dạng tích, ta được:",
      dapAn: ["x(x − 9) = 0", "(x − 3)² = 0", "(x − 3)(x + 3) = 0", "(x − 9)(x + 1) = 0"],
      dung: 2,
      loiGiai: "Hằng đẳng thức a² − b² = (a − b)(a + b): x² − 9 = (x − 3)(x + 3)."
    }
  ],
  // ---------- CHƯƠNG 2, MÀN 2: Ẩn ở mẫu ----------
  "lop9-c2-m2": [
    {
      kieu: "chon",
      cauHoi: "Điều kiện xác định của phương trình (x + 1)/(x − 2) = 3 là:",
      dapAn: ["x ≠ 2", "x > 2", "x ≠ 3", "x ≠ −1"],
      dung: 0,
      loiGiai: "Mẫu x − 2 ≠ 0 ⇒ x ≠ 2."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải phương trình 3/(x − 1) = 1.",
      dung: 4,
      loiGiai: "ĐKXĐ x ≠ 1. x − 1 = 3 ⇒ x = 4 (thỏa mãn)."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x²/(x − 1) = 1/(x − 1).",
      dapAn: ["x = 1", "Vô nghiệm", "x = 1; x = −1", "x = −1"],
      dung: 3,
      loiGiai: "ĐKXĐ x ≠ 1. Khử mẫu: x² = 1 ⇒ x = ±1. Loại x = 1, còn x = −1."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Giải phương trình 2/(x + 1) = 1.",
      dung: 1,
      loiGiai: "ĐKXĐ x ≠ −1. x + 1 = 2 ⇒ x = 1 (thỏa mãn)."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Điều kiện xác định của phương trình 1/x + 2/(x − 3) = 0 là:",
      dapAn: ["x ≠ 0 và x ≠ 3", "x ≠ 3", "x ≠ 0", "x ≠ −3"],
      dung: 0,
      loiGiai: "Cả hai mẫu x và x − 3 đều phải khác 0."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Giải phương trình 6/(x + 2) = 2.",
      dung: 1,
      sai: [4, 3],
      loiGiai: "ĐKXĐ x ≠ −2. 6 = 2(x + 2) ⇒ x + 2 = 3 ⇒ x = 1 (thỏa)."
    },
    {
      kieu: "chon",
      cauHoi: "Điều kiện xác định của phương trình 3/(x + 5) = x là:",
      dapAn: ["x ≠ 3", "x ≠ 5", "x ≠ −5", "x ≠ 0"],
      dung: 2,
      loiGiai: "Mẫu x + 5 ≠ 0 ⇒ x ≠ −5."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải phương trình (x + 3)/(x − 1) = 2.",
      dung: 5,
      sai: [1, -5],
      loiGiai: "ĐKXĐ x ≠ 1. x + 3 = 2(x − 1) ⇒ x + 3 = 2x − 2 ⇒ x = 5 (thỏa)."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình (x − 2)/(x − 2) = 1 có tập nghiệm là:",
      dapAn: ["x = 2", "Vô nghiệm", "Mọi x ≠ 2", "Mọi số thực x"],
      dung: 2,
      loiGiai: "Với x ≠ 2, vế trái luôn bằng 1. Tại x = 2 phương trình không xác định."
    },
    {
      kieu: "nhap",
      cauHoi: "Giải phương trình 1/x + 1/(2x) = 3/4.",
      dung: 2,
      sai: [4, 1],
      loiGiai: "ĐKXĐ x ≠ 0. Quy đồng mẫu 4x: 4 + 2 = 3x ⇒ x = 2 (thỏa)."
    }
  ],
  // ---------- CHƯƠNG 2, MÀN 3: Bất đẳng thức ----------
  "lop9-c2-m3": [
    {
      kieu: "chon",
      cauHoi: "Cho a > b. Khẳng định nào đúng?",
      dapAn: ["−a > −b", "a + 3 > b + 3", "a − 5 < b − 5", "−2a > −2b"],
      dung: 1,
      loiGiai: "Cộng cùng một số giữ nguyên chiều. Nhân với số âm thì đổi chiều nên B, D sai."
    },
    {
      kieu: "chon",
      cauHoi: "Cho a < b. So sánh −3a và −3b.",
      dapAn: ["Không so sánh được", "−3a < −3b", "−3a > −3b", "−3a = −3b"],
      dung: 2,
      loiGiai: "Nhân hai vế với −3 < 0 thì đổi chiều."
    },
    {
      kieu: "chon",
      cauHoi: "Nếu a > b và b > c thì:",
      dapAn: ["c > b", "a < c", "a > c", "a = c"],
      dung: 2,
      loiGiai: "Tính chất bắc cầu."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cho a ≥ b. Khẳng định nào đúng?",
      dapAn: ["−a ≥ −b", "2a ≤ 2b", "a − 1 < b − 1", "2a ≥ 2b"],
      dung: 3,
      loiGiai: "Nhân hai vế với số dương 2 thì giữ nguyên chiều."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cho x > 5. Khẳng định nào chắc chắn đúng?",
      dapAn: ["x + 2 < 7", "2x < 10", "−x > −5", "x + 2 > 7"],
      dung: 3,
      loiGiai: "Cộng 2 vào hai vế: x + 2 > 7."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Cho a > b. Khẳng định nào SAI?",
      dapAn: ["a + 5 > b + 5", "−2a > −2b", "3a > 3b", "a − 1 > b − 1"],
      dung: 1,
      loiGiai: "Nhân với số âm −2 thì đổi chiều: −2a < −2b."
    },
    {
      kieu: "chon",
      cauHoi: "Cho 2x < 2y. Suy ra:",
      dapAn: ["x = y", "Không so sánh được", "x > y", "x < y"],
      dung: 3,
      loiGiai: "Chia hai vế cho 2 > 0, giữ chiều: x < y."
    },
    {
      kieu: "chon",
      cauHoi: "Cho a < b. So sánh 5 − a và 5 − b.",
      dapAn: ["5 − a > 5 − b", "Không so sánh được", "5 − a = 5 − b", "5 − a < 5 − b"],
      dung: 0,
      loiGiai: "a < b ⇒ −a > −b ⇒ 5 − a > 5 − b."
    },
    {
      kieu: "chon",
      cauHoi: "Bất đẳng thức nào đúng với mọi số thực x?",
      dapAn: ["x² + 1 > 0", "x + 1 > x²", "x² > 0", "2x > x"],
      dung: 0,
      loiGiai: "x² ≥ 0 nên x² + 1 ≥ 1 > 0. x² > 0 sai khi x = 0; 2x > x sai khi x ≤ 0."
    },
    {
      kieu: "chon",
      cauHoi: "Cho x ≤ 3. Khẳng định nào đúng?",
      dapAn: ["2x ≥ 6", "−x ≥ −3", "−x ≤ −3", "x + 1 ≥ 4"],
      dung: 1,
      loiGiai: "Nhân hai vế với −1 thì đổi chiều: −x ≥ −3."
    }
  ],
  // ---------- CHƯƠNG 2, MÀN 4: Giải bất phương trình ----------
  "lop9-c2-m4": [
    {
      kieu: "chon",
      cauHoi: "Giải bất phương trình 2x − 6 > 0.",
      dapAn: ["x > 3", "x < 3", "x > −3", "x > 6"],
      dung: 0,
      loiGiai: "2x > 6 ⇒ x > 3."
    },
    {
      kieu: "chon",
      cauHoi: "Giải bất phương trình −3x + 9 ≥ 0.",
      dapAn: ["x ≤ −3", "x ≤ 3", "x ≥ −3", "x ≥ 3"],
      dung: 1,
      loiGiai: "−3x ≥ −9. Chia cho −3 (số âm) thì đổi chiều: x ≤ 3."
    },
    {
      kieu: "nhap",
      cauHoi: "Số nguyên lớn nhất thỏa mãn 5x − 2 < 13 là bao nhiêu?",
      dung: 2,
      loiGiai: "5x < 15 ⇒ x < 3. Số nguyên lớn nhất nhỏ hơn 3 là 2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải bất phương trình 4x + 1 ≤ 9.",
      dapAn: ["x < 2", "x ≤ 2", "x ≥ 2", "x ≤ 5/2"],
      dung: 1,
      loiGiai: "4x ≤ 8 ⇒ x ≤ 2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Số nguyên nhỏ nhất thỏa mãn 3x − 7 > 2 là bao nhiêu?",
      dung: 4,
      loiGiai: "3x > 9 ⇒ x > 3. Số nguyên nhỏ nhất lớn hơn 3 là 4."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Giải bất phương trình 3x + 4 < 10.",
      dapAn: ["x > 2", "x < 2", "x < 14/3", "x < 6"],
      dung: 1,
      loiGiai: "3x < 6 ⇒ x < 2."
    },
    {
      kieu: "chon",
      cauHoi: "Giải bất phương trình −2x − 4 > 0.",
      dapAn: ["x > 2", "x < −2", "x > −2", "x < 2"],
      dung: 1,
      loiGiai: "−2x > 4. Chia cho −2 và đổi chiều: x < −2."
    },
    {
      kieu: "nhap",
      cauHoi: "Số nguyên lớn nhất thỏa mãn 2x + 3 ≤ 11 là bao nhiêu?",
      dung: 4,
      sai: [3, 7],
      loiGiai: "2x ≤ 8 ⇒ x ≤ 4. Số nguyên lớn nhất là 4."
    },
    {
      kieu: "nhap",
      cauHoi: "Có bao nhiêu số nguyên dương x thỏa mãn 4x − 1 < 15?",
      dung: 3,
      sai: [4, 2],
      loiGiai: "4x < 16 ⇒ x < 4. Các số nguyên dương: 1, 2, 3, tức 3 số."
    },
    {
      kieu: "chon",
      cauHoi: "Giải bất phương trình 5 − x ≥ 2.",
      dapAn: ["x ≥ 7", "x ≤ 3", "x ≤ −3", "x ≥ 3"],
      dung: 1,
      loiGiai: "−x ≥ −3 ⇒ x ≤ 3 (đổi chiều khi nhân −1)."
    }
  ],
  // ---------- CHƯƠNG 2, MÀN 5: Bất phương trình thực tế ----------
  "lop9-c2-m5": [
    {
      kieu: "nhap",
      cauHoi: "Bạn Lan có 100 nghìn đồng, muốn mua vở giá 8 nghìn đồng/quyển và còn lại ít nhất 20 nghìn đồng. Lan mua được nhiều nhất bao nhiêu quyển?",
      dung: 10,
      loiGiai: "100 − 8x ≥ 20 ⇒ 8x ≤ 80 ⇒ x ≤ 10."
    },
    {
      kieu: "nhap",
      cauHoi: "An được 7 và 8 điểm ở hai bài kiểm tra. Bài thứ ba An cần ít nhất bao nhiêu điểm để điểm trung bình ba bài ít nhất là 8?",
      dung: 9,
      loiGiai: "(7 + 8 + x)/3 ≥ 8 ⇒ 15 + x ≥ 24 ⇒ x ≥ 9."
    },
    {
      kieu: "nhap",
      cauHoi: "Một taxi tính 12 nghìn đồng cho km đầu tiên và 10 nghìn đồng mỗi km tiếp theo. Với 102 nghìn đồng, đi được tối đa bao nhiêu km?",
      dung: 10,
      loiGiai: "12 + 10(x − 1) ≤ 102 ⇒ 10(x − 1) ≤ 90 ⇒ x ≤ 10."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Thang máy chở tối đa 600 kg. Người điều khiển nặng 60 kg, mỗi thùng hàng nặng 45 kg. Thang chở được nhiều nhất bao nhiêu thùng cùng người điều khiển?",
      dung: 12,
      loiGiai: "60 + 45x ≤ 600 ⇒ 45x ≤ 540 ⇒ x ≤ 12."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Gói cước điện thoại 50 nghìn đồng/tháng, cộng thêm 1 nghìn đồng mỗi phút gọi. Muốn trả không quá 120 nghìn đồng thì gọi được nhiều nhất bao nhiêu phút?",
      dung: 70,
      loiGiai: "50 + x ≤ 120 ⇒ x ≤ 70."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Một vé xem phim giá 60 nghìn đồng. Nhóm bạn có 400 nghìn đồng và phải giữ lại 50 nghìn đồng tiền nước. Mua được nhiều nhất bao nhiêu vé?",
      dung: 5,
      sai: [6, 7],
      loiGiai: "60x ≤ 400 − 50 = 350 ⇒ x ≤ 5,83. Nhiều nhất 5 vé."
    },
    {
      kieu: "nhap",
      cauHoi: "Bình tiết kiệm 30 nghìn đồng mỗi tuần, hiện đã có 50 nghìn đồng. Cần ít nhất bao nhiêu tuần để có từ 320 nghìn đồng trở lên?",
      dung: 9,
      sai: [10, 11],
      loiGiai: "50 + 30x ≥ 320 ⇒ 30x ≥ 270 ⇒ x ≥ 9."
    },
    {
      kieu: "nhap",
      cauHoi: "Một xe tải chở tối đa 5 tấn (5000 kg). Xe đã chở 1400 kg gạo, mỗi bao xi măng nặng 50 kg. Xe chở thêm được nhiều nhất bao nhiêu bao xi măng?",
      dung: 72,
      sai: [100, 128],
      loiGiai: "1400 + 50x ≤ 5000 ⇒ 50x ≤ 3600 ⇒ x ≤ 72."
    },
    {
      kieu: "nhap",
      cauHoi: "Một bài thi có 20 câu, đúng được 5 điểm, sai bị trừ 2 điểm (làm hết các câu). Cần đúng ít nhất bao nhiêu câu để đạt từ 65 điểm?",
      dung: 15,
      sai: [13, 14],
      loiGiai: "5x − 2(20 − x) ≥ 65 ⇒ 7x ≥ 105 ⇒ x ≥ 15."
    },
    {
      kieu: "nhap",
      cauHoi: "Nhà Minh dùng gói Internet 180 nghìn đồng/tháng. Gói khác giá 100 nghìn đồng/tháng cộng 20 nghìn đồng phí lắp một lần. Dùng gói rẻ hơn ít nhất bao nhiêu tháng thì tiết kiệm được từ 300 nghìn đồng?",
      dung: 4,
      sai: [3, 5],
      loiGiai: "Tiết kiệm sau x tháng: 80x − 20 ≥ 300 ⇒ 80x ≥ 320 ⇒ x ≥ 4."
    }
  ],

  // ==================== CHƯƠNG 3: Căn bậc hai và căn bậc ba ====================

  // ---------- CHƯƠNG 3, MÀN 1: Khai phương ----------
  "lop9-c3-m1": [
    {
      kieu: "chon",
      cauHoi: "√49 = ?",
      dapAn: ["24,5", "7", "±7", "−7"],
      dung: 1,
      loiGiai: "Căn bậc hai số học luôn ≥ 0, mà 7² = 49 nên √49 = 7."
    },
    {
      kieu: "chon",
      cauHoi: "Các căn bậc hai của 16 là:",
      dapAn: ["4 và −4", "8", "4", "−4"],
      dung: 0,
      loiGiai: "4² = 16 và (−4)² = 16. Số dương có đúng hai căn bậc hai."
    },
    {
      kieu: "nhap",
      cauHoi: "√144 = ?",
      dung: 12,
      loiGiai: "12² = 144."
    },
    {
      kieu: "nhap",
      cauHoi: "√0,25 = ?",
      dung: 0.5,
      loiGiai: "0,5² = 0,25."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Số nào KHÔNG có căn bậc hai?",
      dapAn: ["9", "−9", "0,09", "0"],
      dung: 1,
      loiGiai: "Số âm không có căn bậc hai vì bình phương của mọi số đều ≥ 0."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "√81 = ?",
      dung: 9,
      sai: [-9, 40.5],
      loiGiai: "9² = 81 và 9 ≥ 0, nên √81 = 9."
    },
    {
      kieu: "chon",
      cauHoi: "So sánh 5 và √24.",
      dapAn: ["5 < √24", "5 = √24", "5 > √24", "Không so sánh được"],
      dung: 2,
      loiGiai: "5 = √25 và 25 > 24, nên √25 > √24."
    },
    {
      kieu: "nhap",
      cauHoi: "√1,44 = ?",
      dung: 1.2,
      sai: [0.12, 12],
      loiGiai: "1,2² = 1,44, nên √1,44 = 1,2."
    },
    {
      kieu: "chon",
      cauHoi: "Các căn bậc hai của 0,36 là:",
      dapAn: ["0,06 và −0,06", "0,6 và −0,6", "0,18 và −0,18", "0,6"],
      dung: 1,
      loiGiai: "0,6² = (−0,6)² = 0,36. Số dương có hai căn bậc hai đối nhau."
    },
    {
      kieu: "nhap",
      cauHoi: "Tìm x ≥ 0 biết √x = 6.",
      dung: 36,
      sai: [12, 3],
      loiGiai: "√x = 6 ⇒ x = 6² = 36."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 2: Điều kiện và trị tuyệt đối ----------
  "lop9-c3-m2": [
    {
      kieu: "chon",
      cauHoi: "√(x − 3) xác định khi nào?",
      dapAn: ["x ≥ −3", "x ≤ 3", "x > 3", "x ≥ 3"],
      dung: 3,
      loiGiai: "Cần x − 3 ≥ 0 ⇒ x ≥ 3. Tại x = 3, √0 = 0 vẫn xác định."
    },
    {
      kieu: "nhap",
      cauHoi: "√((−5)²) = ?",
      dung: 5,
      loiGiai: "√(A²) = |A| = |−5| = 5."
    },
    {
      kieu: "chon",
      cauHoi: "√((2 − √5)²) = ?",
      dapAn: ["−2 − √5", "2 − √5", "√5 − 2", "2 + √5"],
      dung: 2,
      loiGiai: "√5 ≈ 2,24 > 2 nên 2 − √5 < 0, do đó |2 − √5| = √5 − 2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "√(x + 2) xác định khi:",
      dapAn: ["x ≥ 2", "x ≥ −2", "x ≤ −2", "x > −2"],
      dung: 1,
      loiGiai: "x + 2 ≥ 0 ⇒ x ≥ −2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "√((3 − 7)²) = ?",
      dung: 4,
      loiGiai: "√(A²) = |A| = |3 − 7| = |−4| = 4."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "√(2x − 4) xác định khi:",
      dapAn: ["x ≥ 4", "x > −2", "x ≤ 2", "x ≥ 2"],
      dung: 3,
      loiGiai: "2x − 4 ≥ 0 ⇒ x ≥ 2."
    },
    {
      kieu: "nhap",
      cauHoi: "√((−8)²) = ?",
      dung: 8,
      sai: [-8, 64],
      loiGiai: "√(A²) = |A| = |−8| = 8."
    },
    {
      kieu: "chon",
      cauHoi: "√((√3 − 2)²) = ?",
      dapAn: ["2 − √3", "√3 + 2", "√3 − 2", "1"],
      dung: 0,
      loiGiai: "√3 ≈ 1,73 < 2 nên √3 − 2 < 0. |√3 − 2| = 2 − √3."
    },
    {
      kieu: "chon",
      cauHoi: "√(5 − x) xác định khi:",
      dapAn: ["x < 5", "x ≤ 5", "x ≥ −5", "x ≥ 5"],
      dung: 1,
      loiGiai: "5 − x ≥ 0 ⇒ x ≤ 5."
    },
    {
      kieu: "chon",
      cauHoi: "Với x < 0, √(x²) bằng:",
      dapAn: ["−x", "|x|²", "x²", "x"],
      dung: 0,
      loiGiai: "√(x²) = |x|, mà x < 0 nên |x| = −x."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 3: Nhân chia căn ----------
  "lop9-c3-m3": [
    {
      kieu: "nhap",
      cauHoi: "√12 · √3 = ?",
      dung: 6,
      loiGiai: "√12·√3 = √36 = 6."
    },
    {
      kieu: "nhap",
      cauHoi: "√50 / √2 = ?",
      dung: 5,
      loiGiai: "√(50/2) = √25 = 5."
    },
    {
      kieu: "chon",
      cauHoi: "√(9 · 16) = ?",
      dapAn: ["7", "25", "12", "144"],
      dung: 2,
      loiGiai: "√9·√16 = 3·4 = 12."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "√2 · √8 = ?",
      dung: 4,
      loiGiai: "√2·√8 = √16 = 4."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "√(0,09 · 100) = ?",
      dung: 3,
      loiGiai: "√0,09 · √100 = 0,3 · 10 = 3."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "√5 · √20 = ?",
      dung: 10,
      sai: [100, 25],
      loiGiai: "√(5 · 20) = √100 = 10."
    },
    {
      kieu: "nhap",
      cauHoi: "√72 / √8 = ?",
      dung: 3,
      sai: [9, 8],
      loiGiai: "√(72 : 8) = √9 = 3."
    },
    {
      kieu: "chon",
      cauHoi: "√(25 · 36) = ?",
      dapAn: ["11", "30", "61", "900"],
      dung: 1,
      loiGiai: "√25 · √36 = 5 · 6 = 30."
    },
    {
      kieu: "nhap",
      cauHoi: "√3 · √27 = ?",
      dung: 9,
      sai: [81, 3],
      loiGiai: "√(3 · 27) = √81 = 9."
    },
    {
      kieu: "chon",
      cauHoi: "√(16/49) = ?",
      dapAn: ["16/7", "4/7", "4/49", "2/7"],
      dung: 1,
      loiGiai: "√16 / √49 = 4/7."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 4: Rút gọn căn ----------
  "lop9-c3-m4": [
    {
      kieu: "chon",
      cauHoi: "Đưa thừa số ra ngoài dấu căn: √18 = ?",
      dapAn: ["9√2", "2√3", "6√3", "3√2"],
      dung: 3,
      loiGiai: "√18 = √(9·2) = 3√2."
    },
    {
      kieu: "chon",
      cauHoi: "√12 + √27 = ?",
      dapAn: ["5√3", "13√3", "√39", "6√3"],
      dung: 0,
      loiGiai: "√12 = 2√3, √27 = 3√3 ⇒ tổng 5√3."
    },
    {
      kieu: "nhap",
      cauHoi: "√9 + √16 = ?",
      dung: 7,
      loiGiai: "3 + 4 = 7. Không được gộp thành √25."
    },
    {
      kieu: "chon",
      cauHoi: "√50 − √8 = ?",
      dapAn: ["√42", "3√2", "7√2", "3"],
      dung: 1,
      loiGiai: "5√2 − 2√2 = 3√2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Rút gọn 2√3 + 5√3 − √3.",
      dapAn: ["6", "7√3", "8√3", "6√3"],
      dung: 3,
      loiGiai: "(2 + 5 − 1)√3 = 6√3."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Đưa thừa số ra ngoài dấu căn: √75 = ?",
      dapAn: ["15√5", "25√3", "5√3", "3√5"],
      dung: 2,
      loiGiai: "75 = 25 · 3 ⇒ √75 = 5√3."
    },
    {
      kieu: "chon",
      cauHoi: "√8 + √32 = ?",
      dapAn: ["√40", "4√2", "6√2", "8√2"],
      dung: 2,
      loiGiai: "2√2 + 4√2 = 6√2. Không được cộng dưới dấu căn thành √40."
    },
    {
      kieu: "chon",
      cauHoi: "Đưa thừa số vào trong dấu căn: 3√2 = ?",
      dapAn: ["√18", "√12", "√6", "√36"],
      dung: 0,
      loiGiai: "3√2 = √(3² · 2) = √18."
    },
    {
      kieu: "chon",
      cauHoi: "√45 − √20 = ?",
      dapAn: ["2√5", "√5", "5", "√25"],
      dung: 1,
      loiGiai: "3√5 − 2√5 = √5."
    },
    {
      kieu: "nhap",
      cauHoi: "√25 − √9 + √4 = ?",
      dung: 4,
      sai: [6, 8],
      loiGiai: "5 − 3 + 2 = 4."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 5: Trục căn thức ----------
  "lop9-c3-m5": [
    {
      kieu: "chon",
      cauHoi: "Trục căn thức ở mẫu: 1/√2 = ?",
      dapAn: ["2/√2", "1/2", "√2/2", "√2"],
      dung: 2,
      loiGiai: "Nhân cả tử và mẫu với √2: √2/2."
    },
    {
      kieu: "chon",
      cauHoi: "6/√3 = ?",
      dapAn: ["2√3", "3√3", "2", "6√3"],
      dung: 0,
      loiGiai: "6√3/3 = 2√3."
    },
    {
      kieu: "chon",
      cauHoi: "2/(√3 − 1) = ?",
      dapAn: ["2√3 + 2", "√3 + 1", "√3 − 1", "(√3 + 1)/2"],
      dung: 1,
      loiGiai: "Nhân liên hợp √3 + 1: 2(√3 + 1)/(3 − 1) = √3 + 1."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "4/√2 = ?",
      dapAn: ["4√2", "2", "2√2", "√2"],
      dung: 2,
      loiGiai: "Nhân cả tử và mẫu với √2: 4√2/2 = 2√2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "1/(√5 + 2) = ?",
      dapAn: ["√5 + 2", "(√5 − 2)/9", "√5 − 2", "2 − √5"],
      dung: 2,
      loiGiai: "Nhân liên hợp √5 − 2: (√5 − 2)/(5 − 4) = √5 − 2."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Trục căn thức ở mẫu: 3/√3 = ?",
      dapAn: ["3√3", "√3/3", "√3", "1"],
      dung: 2,
      loiGiai: "3/√3 = 3√3/3 = √3."
    },
    {
      kieu: "chon",
      cauHoi: "10/√5 = ?",
      dapAn: ["2√5", "5√2", "√5/2", "10√5"],
      dung: 0,
      loiGiai: "10√5/5 = 2√5."
    },
    {
      kieu: "chon",
      cauHoi: "1/(√2 + 1) = ?",
      dapAn: ["(√2 + 1)/3", "√2 + 1", "1 − √2", "√2 − 1"],
      dung: 3,
      loiGiai: "Nhân tử và mẫu với √2 − 1: mẫu (√2)² − 1 = 1, còn √2 − 1."
    },
    {
      kieu: "chon",
      cauHoi: "4/(√5 − 1) = ?",
      dapAn: ["4(√5 + 1)", "2(√5 + 1)", "√5 − 1", "√5 + 1"],
      dung: 3,
      loiGiai: "4(√5 + 1)/(5 − 1) = √5 + 1."
    },
    {
      kieu: "chon",
      cauHoi: "Biểu thức liên hợp của √7 − √3 là:",
      dapAn: ["√7 − √3", "√10", "√3 − √7", "√7 + √3"],
      dung: 3,
      loiGiai: "Liên hợp của √a − √b là √a + √b, vì tích của chúng là a − b."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 6: Căn bậc ba ----------
  "lop9-c3-m6": [
    {
      kieu: "nhap",
      cauHoi: "∛27 = ?",
      dung: 3,
      loiGiai: "3³ = 27."
    },
    {
      kieu: "chon",
      cauHoi: "∛(−8) = ?",
      dapAn: ["Không xác định", "−2", "±2", "2"],
      dung: 1,
      loiGiai: "(−2)³ = −8. Mọi số đều có đúng một căn bậc ba."
    },
    {
      kieu: "nhap",
      cauHoi: "∛64 + √64 = ?",
      dung: 12,
      loiGiai: "∛64 = 4, √64 = 8 ⇒ 12."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "∛125 = ?",
      dung: 5,
      loiGiai: "5³ = 125."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "∛(−27) + ∛8 = ?",
      dung: -1,
      loiGiai: "∛(−27) = −3, ∛8 = 2 ⇒ −3 + 2 = −1."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "∛1000 = ?",
      dung: 10,
      sai: [100, 333],
      loiGiai: "10³ = 1000."
    },
    {
      kieu: "chon",
      cauHoi: "∛(−64) = ?",
      dapAn: ["−4", "4", "−8", "Không xác định"],
      dung: 0,
      loiGiai: "(−4)³ = −64. Căn bậc ba của số âm vẫn xác định và là số âm."
    },
    {
      kieu: "nhap",
      cauHoi: "∛8 · ∛27 = ?",
      dung: 6,
      sai: [5, 216],
      loiGiai: "2 · 3 = 6 (hoặc ∛216 = 6)."
    },
    {
      kieu: "nhap",
      cauHoi: "Tìm x biết ∛x = 4.",
      dung: 64,
      sai: [12, 16],
      loiGiai: "x = 4³ = 64."
    },
    {
      kieu: "nhap",
      cauHoi: "∛(−1) + ∛125 = ?",
      dung: 4,
      sai: [6, -6],
      loiGiai: "−1 + 5 = 4."
    }
  ],

  // ==================== CHƯƠNG 4: Hệ thức lượng trong tam giác vuông ====================

  // ---------- CHƯƠNG 4, MÀN 1: Đối, kề, huyền ----------
  "lop9-c4-m1": [
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5. sin B = ?",
      dapAn: ["3/5", "4/5", "4/3", "3/4"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" },
      loiGiai: "Cạnh đối góc B là AC = 4, cạnh huyền BC = 5 ⇒ 4/5."
    },
    {
      kieu: "chon",
      cauHoi: "Với tam giác ABC ở hình (AB = 3, AC = 4, BC = 5), cos B = ?",
      dapAn: ["3/4", "3/5", "5/3", "4/5"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" },
      loiGiai: "Cạnh kề góc B là AB = 3 ⇒ 3/5."
    },
    {
      kieu: "chon",
      cauHoi: "Với tam giác ABC ở hình (AB = 3, AC = 4, BC = 5), tan C = ?",
      dapAn: ["3/5", "4/3", "4/5", "3/4"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocC: "?" },
      loiGiai: "Đối góc C là AB = 3, kề góc C là AC = 4 ⇒ 3/4."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Với tam giác ABC ở hình (AB = 3, AC = 4, BC = 5), sin C = ?",
      dapAn: ["3/5", "3/4", "4/3", "4/5"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocC: "?" },
      loiGiai: "Cạnh đối góc C là AB = 3, cạnh huyền BC = 5 ⇒ 3/5."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Trong tam giác vuông, tan của một góc nhọn bằng:",
      dapAn: ["cạnh kề chia cạnh huyền", "cạnh đối chia cạnh kề", "cạnh kề chia cạnh đối", "cạnh đối chia cạnh huyền"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "kề", AC: "đối", BC: "huyền", gocB: "α" },
      loiGiai: "tan α = đối/kề (\"tan đoàn kết\")."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 6, AC = 8, BC = 10. sin B = ?",
      dapAn: ["4/5", "3/4", "3/5", "4/3"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "6", AC: "8", BC: "10", gocB: "?" },
      loiGiai: "sin B = đối/huyền = AC/BC = 8/10 = 4/5."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 6, AC = 8, BC = 10. tan B = ?",
      dapAn: ["3/5", "4/3", "3/4", "4/5"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "6", AC: "8", BC: "10", gocB: "?" },
      loiGiai: "tan B = đối/kề = AC/AB = 8/6 = 4/3."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 5, AC = 12, BC = 13. cos C = ?",
      dapAn: ["12/13", "12/5", "5/12", "5/13"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "5", AC: "12", BC: "13", gocC: "?" },
      loiGiai: "Với góc C: cạnh kề là AC = 12, huyền BC = 13 ⇒ cos C = 12/13."
    },
    {
      kieu: "chon",
      cauHoi: "Trong tam giác vuông, sin của một góc nhọn bằng:",
      dapAn: ["cạnh kề chia cạnh đối", "cạnh đối chia cạnh huyền", "cạnh kề chia cạnh huyền", "cạnh đối chia cạnh kề"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "kề", AC: "đối", BC: "huyền", gocB: "α" },
      loiGiai: "sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 5, AC = 12, BC = 13. tan C = ?",
      dapAn: ["12/13", "12/5", "5/13", "5/12"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", AB: "5", AC: "12", BC: "13", gocC: "?" },
      loiGiai: "Với góc C: đối là AB = 5, kề là AC = 12 ⇒ tan C = 5/12."
    }
  ],
  // ---------- CHƯƠNG 4, MÀN 2: Góc đặc biệt ----------
  "lop9-c4-m2": [
    {
      kieu: "chon",
      cauHoi: "sin 30° = ?",
      dapAn: ["√2/2", "1", "√3/2", "1/2"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", AC: "1", BC: "2", gocB: "30°" },
      loiGiai: "Xem bảng giá trị đặc biệt."
    },
    {
      kieu: "nhap",
      cauHoi: "tan 45° = ?",
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "1", AC: "1", gocB: "45°" },
      loiGiai: "Tam giác vuông cân có hai cạnh góc vuông bằng nhau ⇒ tan 45° = 1."
    },
    {
      kieu: "nhap",
      cauHoi: "sin 35° = cos ...°? Điền số đo góc.",
      dung: 55,
      hinh: { loai: "tam-giac-vuong", gocB: "35°", gocC: "?" },
      loiGiai: "Hai góc phụ nhau: sin α = cos(90° − α) ⇒ 90 − 35 = 55."
    },
    {
      kieu: "chon",
      cauHoi: "sin 60° = ?",
      dapAn: ["√2/2", "√3/2", "1/2", "√3"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", gocB: "60°" },
      loiGiai: "Xem bảng giá trị đặc biệt."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "cos 60° = ?",
      dapAn: ["√3/2", "0", "√3", "1/2"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", AB: "1", BC: "2", gocB: "60°" },
      loiGiai: "cos 60° = sin 30° = 1/2 (hai góc phụ nhau)."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "cos 30° = ?",
      dapAn: ["1/2", "√2/2", "√3", "√3/2"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", gocB: "30°" },
      loiGiai: "cos 30° = √3/2 (bằng sin 60°)."
    },
    {
      kieu: "chon",
      cauHoi: "sin 45° = ?",
      dapAn: ["1/2", "1", "√3/2", "√2/2"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", AB: "1", AC: "1", gocB: "45°" },
      loiGiai: "Tam giác vuông cân cạnh 1 có huyền √2 ⇒ sin 45° = 1/√2 = √2/2."
    },
    {
      kieu: "chon",
      cauHoi: "tan 60° = ?",
      dapAn: ["√3/2", "√3", "√3/3", "1/2"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", gocB: "60°" },
      loiGiai: "tan 60° = sin 60° / cos 60° = (√3/2) : (1/2) = √3."
    },
    {
      kieu: "nhap",
      cauHoi: "cos 20° = sin ...°? Điền số đo góc.",
      dung: 70,
      sai: [20, 160],
      hinh: { loai: "tam-giac-vuong", gocB: "20°", gocC: "?" },
      loiGiai: "Hai góc phụ nhau: cos α = sin(90° − α) ⇒ cos 20° = sin 70°."
    },
    {
      kieu: "nhap",
      cauHoi: "sin 30° + cos 60° = ?",
      dung: 1,
      sai: [0.5, 2],
      hinh: { loai: "tam-giac-vuong", gocB: "30°", gocC: "60°" },
      loiGiai: "1/2 + 1/2 = 1."
    }
  ],
  // ---------- CHƯƠNG 4, MÀN 3: Tìm cạnh ----------
  "lop9-c4-m3": [
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 10, góc B = 30°. Tính AC.",
      dung: 5,
      hinh: { loai: "tam-giac-vuong", BC: "10", AC: "?", gocB: "30°" },
      loiGiai: "AC = BC·sin B = 10·1/2 = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, BC = 10, góc B = 30°. Tính AB.",
      dapAn: ["5√3", "5√2", "5", "10√3"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", BC: "10", AB: "?", gocB: "30°" },
      loiGiai: "AB = BC·cos B = 10·√3/2 = 5√3."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, AB = 6, góc B = 45°. Tính AC.",
      dung: 6,
      hinh: { loai: "tam-giac-vuong", AB: "6", AC: "?", gocB: "45°" },
      loiGiai: "AC = AB·tan B = 6·1 = 6."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 12, góc C = 30°. Tính AB.",
      dung: 6,
      hinh: { loai: "tam-giac-vuong", AB: "?", BC: "12", gocC: "30°" },
      loiGiai: "AB là cạnh đối góc C: AB = BC·sin C = 12·1/2 = 6."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, AC = 5, góc B = 45°. Tính AB.",
      dung: 5,
      hinh: { loai: "tam-giac-vuong", AB: "?", AC: "5", gocB: "45°" },
      loiGiai: "tan B = AC/AB ⇒ AB = AC/tan 45° = 5/1 = 5."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 8, góc B = 30°. Tính AC.",
      dung: 4,
      sai: [8, 2],
      hinh: { loai: "tam-giac-vuong", BC: "8", AC: "?", gocB: "30°" },
      loiGiai: "AC đối diện góc B: AC = BC · sin 30° = 8 · 1/2 = 4."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 14, góc B = 60°. Tính AB.",
      dung: 7,
      sai: [14, 12],
      hinh: { loai: "tam-giac-vuong", BC: "14", AB: "?", gocB: "60°" },
      loiGiai: "AB kề góc B: AB = BC · cos 60° = 14 · 1/2 = 7."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 4, góc B = 60°. Tính AC.",
      dapAn: ["8", "4√3", "2", "4√3/3"],
      dung: 1,
      hinh: { loai: "tam-giac-vuong", AB: "4", AC: "?", gocB: "60°" },
      loiGiai: "AC = AB · tan 60° = 4√3."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, AB = 9, góc C = 45°. Tính AC.",
      dung: 9,
      sai: [18, 4.5],
      hinh: { loai: "tam-giac-vuong", AB: "9", AC: "?", gocC: "45°" },
      loiGiai: "Góc C = 45° nên tam giác vuông cân: AC = AB = 9."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AC = 3, góc B = 30°. Tính BC.",
      dapAn: ["3/2", "3√3", "6", "2√3"],
      dung: 2,
      hinh: { loai: "tam-giac-vuong", AC: "3", BC: "?", gocB: "30°" },
      loiGiai: "AC = BC · sin 30° ⇒ BC = 3 : 1/2 = 6."
    }
  ],
  // ---------- CHƯƠNG 4, MÀN 4: Tìm góc ----------
  "lop9-c4-m4": [
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = √3, AC = 1. Số đo góc B là:",
      dapAn: ["45°", "60°", "30°", "90°"],
      dung: 2,
      hinh: { loai: "tam-giac-vuong", AB: "√3", AC: "1", gocB: "?" },
      loiGiai: "tan B = AC/AB = 1/√3 = √3/3 ⇒ B = 30°."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A có AB = AC. Góc B bằng bao nhiêu độ?",
      dung: 45,
      hinh: { loai: "tam-giac-vuong", AB: "a", AC: "a", gocB: "?" },
      loiGiai: "Tam giác vuông cân ⇒ tan B = 1 ⇒ B = 45°."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 8, AC = 4. Góc B bằng bao nhiêu độ?",
      dung: 30,
      hinh: { loai: "tam-giac-vuong", BC: "8", AC: "4", gocB: "?" },
      loiGiai: "sin B = AC/BC = 4/8 = 1/2 ⇒ B = 30°."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, góc B = 35°. Góc C bằng bao nhiêu độ?",
      dung: 55,
      hinh: { loai: "tam-giac-vuong", gocB: "35°", gocC: "?" },
      loiGiai: "B + C = 90° ⇒ C = 90° − 35° = 55°."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 1, BC = 2. Góc B bằng:",
      dapAn: ["60°", "90°", "45°", "30°"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "1", BC: "2", gocB: "?" },
      loiGiai: "cos B = AB/BC = 1/2 ⇒ B = 60°."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, góc C = 62°. Góc B bằng bao nhiêu độ?",
      dung: 28,
      sai: [118, 38],
      hinh: { loai: "tam-giac-vuong", gocC: "62°", gocB: "?" },
      loiGiai: "B + C = 90° ⇒ B = 90° − 62° = 28°."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 6, AB = 3. Góc B bằng bao nhiêu độ?",
      dung: 60,
      sai: [30, 45],
      hinh: { loai: "tam-giac-vuong", BC: "6", AB: "3", gocB: "?" },
      loiGiai: "cos B = AB/BC = 3/6 = 1/2 ⇒ B = 60°."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 1, AC = √3. Số đo góc B là:",
      dapAn: ["90°", "45°", "30°", "60°"],
      dung: 3,
      hinh: { loai: "tam-giac-vuong", AB: "1", AC: "√3", gocB: "?" },
      loiGiai: "tan B = AC/AB = √3 ⇒ B = 60°."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A, BC = 10, AC = 5. Góc C bằng bao nhiêu độ?",
      dung: 60,
      sai: [30, 45],
      hinh: { loai: "tam-giac-vuong", BC: "10", AC: "5", gocC: "?" },
      loiGiai: "AC kề góc C: cos C = 5/10 = 1/2 ⇒ C = 60°."
    },
    {
      kieu: "chon",
      cauHoi: "Biết sin α = 0,5 (α nhọn). Vậy α bằng:",
      dapAn: ["50°", "60°", "30°", "45°"],
      dung: 2,
      hinh: { loai: "tam-giac-vuong", AC: "1", BC: "2", gocB: "α" },
      loiGiai: "sin 30° = 1/2 = 0,5 ⇒ α = 30°."
    }
  ],
  // ---------- CHƯƠNG 4, MÀN 5: Đo đạc thực tế ----------
  "lop9-c4-m5": [
    {
      kieu: "nhap",
      cauHoi: "Một cái thang dài 4 m dựa vào tường, tạo với mặt đất góc 60°. Chân thang cách tường bao nhiêu mét?",
      dung: 2,
      hinh: { loai: "tam-giac-vuong", BC: "4 m", AB: "?", gocB: "60°", dinh: ["", "", ""], vat: "🪜" },
      loiGiai: "Khoảng cách = 4·cos 60° = 4·1/2 = 2 m."
    },
    {
      kieu: "nhap",
      cauHoi: "Bóng của một cái cây trên mặt đất dài 10 m, tia nắng tạo với mặt đất góc 45°. Cây cao bao nhiêu mét?",
      dung: 10,
      hinh: { loai: "tam-giac-vuong", AB: "10 m", AC: "?", gocB: "45°", dinh: ["", "", ""], vat: "🌳" },
      loiGiai: "Chiều cao = 10·tan 45° = 10 m."
    },
    {
      kieu: "nhap",
      cauHoi: "Bóng của một cột cờ dài 12 m, tia nắng tạo với mặt đất góc 30°. Cột cờ cao bao nhiêu mét (làm tròn đến hàng phần mười)?",
      dung: 6.9,
      hinh: { loai: "tam-giac-vuong", AB: "12 m", AC: "?", gocB: "30°", dinh: ["", "", ""], vat: "🚩" },
      loiGiai: "h = 12·tan 30° = 12·√3/3 = 4√3 ≈ 6,93 ≈ 6,9 m."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Một con diều bay với dây dài 20 m, dây tạo với mặt đất góc 30°. Diều cao bao nhiêu mét so với tay người cầm dây?",
      dung: 10,
      hinh: { loai: "tam-giac-vuong", BC: "20 m", AC: "?", gocB: "30°", dinh: ["", "", ""], vat: "🪁" },
      loiGiai: "h = 20·sin 30° = 20·1/2 = 10 m."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Từ nóc tòa nhà cao 30 m, bạn Nam nhìn xuống một chiếc xe, tia nhìn tạo với mặt đất góc 45°. Xe cách chân tòa nhà bao nhiêu mét?",
      dung: 30,
      hinh: { loai: "tam-giac-vuong", AC: "30 m", AB: "?", gocB: "45°", dinh: ["", "", ""], vat: "🏢" },
      loiGiai: "Góc 45° ⇒ tam giác vuông cân ⇒ khoảng cách = chiều cao = 30 m."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Một con dốc dài 50 m, nghiêng với mặt đất góc 30°. Lên hết dốc thì cao hơn chân dốc bao nhiêu mét?",
      dung: 25,
      sai: [50, 43.3],
      hinh: { loai: "tam-giac-vuong", BC: "50 m", AC: "?", gocB: "30°", dinh: ["", "", ""], vat: "⛰️" },
      loiGiai: "Độ cao = 50 · sin 30° = 25 m."
    },
    {
      kieu: "nhap",
      cauHoi: "Thang dài 6 m dựa vào tường, chân thang cách tường 3 m. Thang tạo với mặt đất góc bao nhiêu độ?",
      dung: 60,
      sai: [30, 45],
      hinh: { loai: "tam-giac-vuong", BC: "6 m", AB: "3 m", gocB: "?", dinh: ["", "", ""], vat: "🪜" },
      loiGiai: "cos góc = 3/6 = 1/2 ⇒ góc = 60°."
    },
    {
      kieu: "nhap",
      cauHoi: "Bóng một tòa tháp dài 20 m, tia nắng tạo với mặt đất góc 60°. Tháp cao bao nhiêu mét (làm tròn đến hàng phần mười)?",
      dung: 34.6,
      sai: [11.5, 17.3],
      hinh: { loai: "tam-giac-vuong", AB: "20 m", AC: "?", gocB: "60°", dinh: ["", "", ""], vat: "🗼" },
      loiGiai: "Chiều cao = 20 · tan 60° = 20√3 ≈ 34,6 m."
    },
    {
      kieu: "nhap",
      cauHoi: "Máy bay cất cánh theo đường thẳng tạo với mặt đất góc 30°. Bay được 2000 m trên đường đó thì máy bay cao bao nhiêu mét?",
      dung: 1000,
      sai: [2000, 1732],
      hinh: { loai: "tam-giac-vuong", BC: "2000 m", AC: "?", gocB: "30°", dinh: ["", "", ""], vat: "✈️" },
      loiGiai: "Độ cao = 2000 · sin 30° = 1000 m."
    },
    {
      kieu: "nhap",
      cauHoi: "Đứng cách chân cột điện 8 m, nhìn lên đỉnh cột thấy tia nhìn tạo với mặt đất góc 45°. Cột cao bao nhiêu mét (bỏ qua chiều cao người)?",
      dung: 8,
      sai: [16, 4],
      hinh: { loai: "tam-giac-vuong", AB: "8 m", AC: "?", gocB: "45°", dinh: ["", "", ""], vat: "🗼" },
      loiGiai: "Chiều cao = 8 · tan 45° = 8 m."
    }
  ],

  // ==================== CHƯƠNG 5: Đường tròn ====================

  // ---------- CHƯƠNG 5, MÀN 1: Trong, trên hay ngoài ----------
  "lop9-c5-m1": [
    {
      kieu: "chon",
      cauHoi: "Cho đường tròn (O; 5 cm) và điểm M với OM = 3 cm. Điểm M nằm ở đâu?",
      dapAn: ["Trên đường tròn", "Bên ngoài đường tròn", "Bên trong đường tròn", "Trùng tâm O"],
      dung: 2,
      hinh: { loai: "diem-duong-tron", R: 5, OM: 3 },
      loiGiai: "OM = 3 < R = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Cho (O; 4 cm), OM = 6 cm. Điểm M nằm ở đâu?",
      dapAn: ["Bên ngoài", "Bên trong", "Trên đường tròn", "Không xác định"],
      dung: 0,
      hinh: { loai: "diem-duong-tron", R: 4, OM: 6 },
      loiGiai: "6 > 4."
    },
    {
      kieu: "chon",
      cauHoi: "Đường tròn có bao nhiêu trục đối xứng?",
      dapAn: ["4", "Vô số", "2", "1"],
      dung: 1,
      hinh: { loai: "duong-tron", truc: true },
      loiGiai: "Mọi đường thẳng đi qua tâm đều là trục đối xứng."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cho (O; 3 cm), OM = 3 cm. Điểm M nằm ở đâu?",
      dapAn: ["Trên đường tròn", "Bên ngoài đường tròn", "Bên trong đường tròn", "Trùng tâm O"],
      dung: 0,
      hinh: { loai: "diem-duong-tron", R: 3, OM: 3 },
      loiGiai: "OM = R = 3 nên M nằm trên đường tròn."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Đường tròn có đường kính 10 cm thì bán kính bằng bao nhiêu cm?",
      dung: 5,
      hinh: { loai: "duong-tron", duongKinh: "10 cm" },
      loiGiai: "R = d/2 = 10/2 = 5 cm."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Cho (O; 6 cm), OM = 4 cm. Điểm M nằm ở đâu?",
      dapAn: ["Bên trong đường tròn", "Bên ngoài đường tròn", "Trên đường tròn", "Không xác định được"],
      dung: 0,
      hinh: { loai: "diem-duong-tron", R: 6, OM: 4 },
      loiGiai: "OM = 4 < R = 6 ⇒ M nằm bên trong."
    },
    {
      kieu: "chon",
      cauHoi: "Cho (O; 2 cm), OM = 5 cm. Điểm M nằm ở đâu?",
      dapAn: ["Tại tâm O", "Trên đường tròn", "Bên ngoài đường tròn", "Bên trong đường tròn"],
      dung: 2,
      hinh: { loai: "diem-duong-tron", R: 2, OM: 5 },
      loiGiai: "OM = 5 > R = 2 ⇒ M nằm bên ngoài."
    },
    {
      kieu: "chon",
      cauHoi: "Tâm đối xứng của đường tròn là:",
      dapAn: ["Trung điểm một bán kính", "Không có", "Tâm của đường tròn", "Một điểm bất kỳ trên đường tròn"],
      dung: 2,
      hinh: { loai: "duong-tron" },
      loiGiai: "Đường tròn đối xứng qua tâm của nó."
    },
    {
      kieu: "nhap",
      cauHoi: "Đường tròn bán kính 7 cm thì đường kính bằng bao nhiêu cm?",
      dung: 14,
      sai: [3.5, 49],
      hinh: { loai: "duong-tron", R: "7 cm", duongKinh: "?" },
      loiGiai: "Đường kính = 2R = 14 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Điểm M nằm trên (O; R) khi và chỉ khi:",
      dapAn: ["OM > R", "OM = 2R", "OM < R", "OM = R"],
      dung: 3,
      hinh: { loai: "diem-duong-tron", R: 3, OM: 3 },
      loiGiai: "Điểm cách tâm đúng bằng bán kính thì nằm trên đường tròn."
    }
  ],
  // ---------- CHƯƠNG 5, MÀN 2: Cung và dây ----------
  "lop9-c5-m2": [
    {
      kieu: "nhap",
      cauHoi: "Góc ở tâm AOB = 70°. Số đo cung nhỏ AB là bao nhiêu độ?",
      dung: 70,
      hinh: { loai: "goc-o-tam", goc: 70, nhanGoc: "70°", nhanCung: "?" },
      loiGiai: "Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó."
    },
    {
      kieu: "nhap",
      cauHoi: "Góc ở tâm AOB = 70°. Số đo cung lớn AB là bao nhiêu độ?",
      dung: 290,
      hinh: { loai: "goc-o-tam", goc: 70, nhanGoc: "70°", nhanCung: "?", cungLon: true },
      loiGiai: "360° − 70° = 290°."
    },
    {
      kieu: "nhap",
      cauHoi: "Đường tròn bán kính 4 cm. Dây dài nhất có độ dài bao nhiêu cm?",
      dung: 8,
      hinh: { loai: "duong-tron", R: "4 cm", duongKinh: "?" },
      loiGiai: "Dây lớn nhất là đường kính = 2R = 8 cm."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Cung nhỏ AB có số đo 120°. Góc ở tâm AOB bằng bao nhiêu độ?",
      dung: 120,
      hinh: { loai: "goc-o-tam", goc: 120, nhanGoc: "?", nhanCung: "120°" },
      loiGiai: "Góc ở tâm bằng số đo cung bị chắn."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Trong một đường tròn, hai dây bằng nhau thì:",
      dapAn: ["Cách đều tâm", "Cắt nhau tại tâm", "Vuông góc với nhau", "Song song với nhau"],
      dung: 0,
      loiGiai: "Hai dây bằng nhau thì cách đều tâm (và ngược lại)."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Góc ở tâm AOB = 50°. Số đo cung nhỏ AB là bao nhiêu độ?",
      dung: 50,
      sai: [100, 25],
      hinh: { loai: "goc-o-tam", goc: 50, nhanGoc: "50°", nhanCung: "?" },
      loiGiai: "Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó: 50°."
    },
    {
      kieu: "nhap",
      cauHoi: "Góc ở tâm AOB = 100°. Số đo cung lớn AB là bao nhiêu độ?",
      dung: 260,
      sai: [100, 80],
      hinh: { loai: "goc-o-tam", goc: 100, nhanGoc: "100°", nhanCung: "?", cungLon: true },
      loiGiai: "Cung lớn = 360° − 100° = 260°."
    },
    {
      kieu: "nhap",
      cauHoi: "Cung lớn AB có số đo 240°. Góc ở tâm AOB (chắn cung nhỏ) bằng bao nhiêu độ?",
      dung: 120,
      sai: [240, 60],
      hinh: { loai: "goc-o-tam", goc: 120, nhanGoc: "?", nhanCung: "240°", cungLon: true },
      loiGiai: "Cung nhỏ = 360° − 240° = 120° ⇒ góc AOB = 120°."
    },
    {
      kieu: "chon",
      cauHoi: "Trong một đường tròn, dây lớn hơn thì:",
      dapAn: ["Xa tâm hơn", "Cách tâm như nhau", "Gần tâm hơn", "Luôn đi qua tâm"],
      dung: 2,
      loiGiai: "Dây càng lớn càng gần tâm; dây lớn nhất là đường kính, đi qua tâm."
    },
    {
      kieu: "nhap",
      cauHoi: "Dây AB của (O) có AB = OA = OB. Góc ở tâm AOB bằng bao nhiêu độ?",
      dung: 60,
      sai: [90, 120],
      hinh: { loai: "goc-o-tam", goc: 60, nhanGoc: "?", nhanCung: "" },
      loiGiai: "Tam giác OAB đều ⇒ góc AOB = 60°."
    }
  ],
  // ---------- CHƯƠNG 5, MÀN 3: Cắt bánh pizza ----------
  "lop9-c5-m3": [
    {
      kieu: "chon",
      cauHoi: "Độ dài cung 60° của đường tròn bán kính 6 cm là:",
      dapAn: ["4π cm", "π cm", "6π cm", "2π cm"],
      dung: 3,
      hinh: { loai: "hinh-quat", goc: 60, R: "6 cm", chiCung: true },
      loiGiai: "l = π·6·60/180 = 2π."
    },
    {
      kieu: "chon",
      cauHoi: "Diện tích hình quạt tròn 90°, bán kính 6 cm là:",
      dapAn: ["36π cm²", "9π cm²", "3π cm²", "18π cm²"],
      dung: 1,
      hinh: { loai: "hinh-quat", goc: 90, R: "6 cm" },
      loiGiai: "S = π·36·90/360 = 9π."
    },
    {
      kieu: "chon",
      cauHoi: "Diện tích hình vành khuyên giữa hai đường tròn đồng tâm bán kính 5 cm và 3 cm là:",
      dapAn: ["16π cm²", "34π cm²", "4π cm²", "2π cm²"],
      dung: 0,
      hinh: { loai: "vanh-khuyen", R: 5, r: 3 },
      loiGiai: "π(25 − 9) = 16π. Không phải π(5 − 3)² = 4π."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Chu vi đường tròn bán kính 5 cm là:",
      dapAn: ["10π cm", "25π cm", "20π cm", "5π cm"],
      dung: 0,
      hinh: { loai: "duong-tron", R: "5 cm", chuVi: true },
      loiGiai: "C = 2πR = 2π·5 = 10π cm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Diện tích hình tròn bán kính 4 cm là:",
      dapAn: ["16π cm²", "8π cm²", "4π cm²", "64π cm²"],
      dung: 0,
      hinh: { loai: "duong-tron", R: "4 cm", to: true },
      loiGiai: "S = πR² = π·16 = 16π cm²."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Độ dài cung 90° của đường tròn bán kính 4 cm là:",
      dapAn: ["π cm", "2π cm", "8π cm", "4π cm"],
      dung: 1,
      hinh: { loai: "hinh-quat", goc: 90, R: "4 cm", chiCung: true },
      loiGiai: "l = πRn/180 = π · 4 · 90/180 = 2π cm."
    },
    {
      kieu: "chon",
      cauHoi: "Diện tích hình quạt tròn 60°, bán kính 6 cm là:",
      dapAn: ["12π cm²", "6π cm²", "36π cm²", "2π cm²"],
      dung: 1,
      hinh: { loai: "hinh-quat", goc: 60, R: "6 cm" },
      loiGiai: "S = πR²n/360 = π · 36 · 60/360 = 6π cm²."
    },
    {
      kieu: "chon",
      cauHoi: "Chu vi đường tròn đường kính 8 cm là:",
      dapAn: ["16π cm", "8π cm", "64π cm", "4π cm"],
      dung: 1,
      hinh: { loai: "duong-tron", duongKinh: "8 cm", chuVi: true },
      loiGiai: "C = πd = 8π cm."
    },
    {
      kieu: "chon",
      cauHoi: "Diện tích hình vành khuyên giữa hai đường tròn đồng tâm bán kính 4 cm và 2 cm là:",
      dapAn: ["12π cm²", "4π cm²", "8π cm²", "20π cm²"],
      dung: 0,
      hinh: { loai: "vanh-khuyen", R: 4, r: 2 },
      loiGiai: "S = π(4² − 2²) = 12π cm²."
    },
    {
      kieu: "chon",
      cauHoi: "Một chiếc pizza bán kính 10 cm cắt thành 8 miếng bằng nhau. Diện tích một miếng là:",
      dapAn: ["12,5π cm²", "100π cm²", "25π cm²", "10π cm²"],
      dung: 0,
      hinh: { loai: "hinh-quat", goc: 45, R: "10 cm" },
      loiGiai: "Cả bánh 100π cm², chia 8: 12,5π cm²."
    }
  ],
  // ---------- CHƯƠNG 5, MÀN 4: Tiếp tuyến ----------
  "lop9-c5-m4": [
    {
      kieu: "nhap",
      cauHoi: "Đường tròn (O; 5 cm), khoảng cách từ O đến đường thẳng a là 3 cm. Đường thẳng a và đường tròn có bao nhiêu điểm chung?",
      dung: 2,
      hinh: { loai: "duong-thang-duong-tron", R: 5, d: 3 },
      loiGiai: "d = 3 < R = 5 nên cắt nhau."
    },
    {
      kieu: "nhap",
      cauHoi: "MA là tiếp tuyến của (O) tại A, OA = 3 cm, OM = 5 cm. Tính MA.",
      dung: 4,
      hinh: { loai: "tiep-tuyen", OA: "3", OM: "5", MA: "?" },
      loiGiai: "OA ⊥ MA ⇒ MA² = 5² − 3² = 16 ⇒ MA = 4."
    },
    {
      kieu: "nhap",
      cauHoi: "Từ M kẻ hai tiếp tuyến MA, MB tới (O), MA = 7 cm. MB bằng bao nhiêu cm?",
      dung: 7,
      hinh: { loai: "hai-tiep-tuyen", MA: "7", MB: "?" },
      loiGiai: "Hai tiếp tuyến cắt nhau thì MA = MB."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Đường tròn (O; 4 cm), khoảng cách từ O đến đường thẳng a là 4 cm. Đường thẳng a và đường tròn có bao nhiêu điểm chung?",
      dung: 1,
      hinh: { loai: "duong-thang-duong-tron", R: 4, d: 4 },
      loiGiai: "d = R nên a tiếp xúc với đường tròn (a là tiếp tuyến)."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tiếp tuyến của đường tròn (O) tại điểm A thì:",
      dapAn: ["Cắt đường tròn tại 2 điểm", "Song song với OA", "Đi qua tâm O", "Vuông góc với bán kính OA"],
      dung: 3,
      hinh: { loai: "tiep-tuyen" },
      loiGiai: "Tiếp tuyến vuông góc với bán kính tại tiếp điểm."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Đường tròn (O; 3 cm), khoảng cách từ O đến đường thẳng a là 5 cm. Đường thẳng a và đường tròn có bao nhiêu điểm chung?",
      dung: 0,
      sai: [1, 2],
      hinh: { loai: "duong-thang-duong-tron", R: 3, d: 5 },
      loiGiai: "d = 5 > R = 3 ⇒ không giao nhau, 0 điểm chung."
    },
    {
      kieu: "nhap",
      cauHoi: "MA là tiếp tuyến của (O) tại A, OA = 6 cm, MA = 8 cm. Tính OM.",
      dung: 10,
      sai: [14, 2],
      hinh: { loai: "tiep-tuyen", OA: "6", MA: "8", OM: "?" },
      loiGiai: "OA ⊥ MA ⇒ OM² = 6² + 8² = 100 ⇒ OM = 10 cm."
    },
    {
      kieu: "nhap",
      cauHoi: "MA là tiếp tuyến của (O) tại A, OA = 5 cm, OM = 13 cm. Tính MA.",
      dung: 12,
      sai: [8, 18],
      hinh: { loai: "tiep-tuyen", OA: "5", OM: "13", MA: "?" },
      loiGiai: "MA² = 13² − 5² = 144 ⇒ MA = 12 cm."
    },
    {
      kieu: "nhap",
      cauHoi: "Từ M kẻ hai tiếp tuyến MA, MB tới (O). Biết MA = 9 cm. Tổng MA + MB bằng bao nhiêu cm?",
      dung: 18,
      sai: [9, 81],
      hinh: { loai: "hai-tiep-tuyen", MA: "9", MB: "?" },
      loiGiai: "Hai tiếp tuyến cắt nhau thì MA = MB = 9 ⇒ tổng 18 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Đường thẳng a tiếp xúc với (O; R) khi khoảng cách d từ O đến a thỏa mãn:",
      dapAn: ["d < R", "d = 2R", "d = R", "d > R"],
      dung: 2,
      hinh: { loai: "duong-thang-duong-tron", R: 4, d: 4 },
      loiGiai: "d = R: một điểm chung (tiếp xúc). d < R: cắt nhau. d > R: không giao."
    }
  ],
  // ---------- CHƯƠNG 5, MÀN 5: Hai đường tròn ----------
  "lop9-c5-m5": [
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 8 cm. Vị trí tương đối?",
      dapAn: ["Tiếp xúc trong", "Ở ngoài nhau", "Cắt nhau", "Tiếp xúc ngoài"],
      dung: 3,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 8 },
      loiGiai: "d = 8 = R + r."
    },
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 2 cm. Vị trí tương đối?",
      dapAn: ["Tiếp xúc ngoài", "Đựng nhau", "Cắt nhau", "Tiếp xúc trong"],
      dung: 3,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 2 },
      loiGiai: "d = 2 = R − r."
    },
    {
      kieu: "nhap",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 4 cm. Chúng có bao nhiêu điểm chung?",
      dung: 2,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 4 },
      loiGiai: "R − r = 2 < 4 < 8 = R + r nên cắt nhau."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 10 cm. Vị trí tương đối?",
      dapAn: ["Đựng nhau", "Ở ngoài nhau", "Tiếp xúc ngoài", "Cắt nhau"],
      dung: 1,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 10 },
      loiGiai: "d = 10 > R + r = 8 nên hai đường tròn ở ngoài nhau."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Hai đường tròn tiếp xúc ngoài có bao nhiêu điểm chung?",
      dung: 1,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 8 },
      loiGiai: "Tiếp xúc nghĩa là chỉ có đúng 1 điểm chung."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 4 cm), (O'; 2 cm), OO' = 6 cm. Vị trí tương đối?",
      dapAn: ["Ở ngoài nhau", "Tiếp xúc trong", "Tiếp xúc ngoài", "Cắt nhau"],
      dung: 2,
      hinh: { loai: "hai-duong-tron", R: 4, r: 2, d: 6 },
      loiGiai: "OO' = 6 = R + r ⇒ tiếp xúc ngoài."
    },
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 4 cm), (O'; 2 cm), OO' = 3 cm. Vị trí tương đối?",
      dapAn: ["Đựng nhau", "Tiếp xúc ngoài", "Cắt nhau", "Tiếp xúc trong"],
      dung: 2,
      hinh: { loai: "hai-duong-tron", R: 4, r: 2, d: 3 },
      loiGiai: "R − r = 2 < 3 < R + r = 6 ⇒ cắt nhau."
    },
    {
      kieu: "nhap",
      cauHoi: "Hai đường tròn (O; 6 cm), (O'; 2 cm) tiếp xúc trong. OO' bằng bao nhiêu cm?",
      dung: 4,
      sai: [8, 3],
      hinh: { loai: "hai-duong-tron", R: 6, r: 2, d: 4 },
      loiGiai: "Tiếp xúc trong: OO' = R − r = 4 cm."
    },
    {
      kieu: "nhap",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 12 cm. Chúng có bao nhiêu điểm chung?",
      dung: 0,
      sai: [1, 2],
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 12 },
      loiGiai: "OO' = 12 > R + r = 8 ⇒ ở ngoài nhau, không có điểm chung."
    },
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn cắt nhau có bao nhiêu điểm chung?",
      dapAn: ["0", "1", "2", "Vô số"],
      dung: 2,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 4 },
      loiGiai: "Cắt nhau là có đúng 2 điểm chung."
    }
  ],

  // ==================== CHƯƠNG 6: Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn ====================

  // ---------- CHƯƠNG 6, MÀN 1: Parabol ----------
  "lop9-c6-m1": [
    {
      kieu: "nhap",
      cauHoi: "Cho y = 2x². Tính y khi x = −3.",
      dung: 18,
      hinh: { loai: "parabol", a: 2, diem: [-3, 18], nhanDiem: "(−3; ?)" },
      loiGiai: "y = 2·(−3)² = 2·9 = 18."
    },
    {
      kieu: "chon",
      cauHoi: "Điểm nào thuộc đồ thị hàm số y = −x²?",
      dapAn: ["(2; −4)", "(−2; 4)", "(2; 4)", "(−4; 2)"],
      dung: 0,
      hinh: { loai: "parabol", a: -1 },
      loiGiai: "−(2)² = −4."
    },
    {
      kieu: "nhap",
      cauHoi: "Đồ thị y = ax² đi qua điểm (1; 3). Tìm a.",
      dung: 3,
      hinh: { loai: "parabol", a: 3, diem: [1, 3], nhanHam: "y = ?x²" },
      loiGiai: "3 = a·1² ⇒ a = 3."
    },
    {
      kieu: "chon",
      cauHoi: "Đồ thị hàm số y = −3x² nằm ở đâu?",
      dapAn: ["Bên trái trục tung", "Bên phải trục tung", "Phía trên trục hoành, O là điểm thấp nhất", "Phía dưới trục hoành, O là điểm cao nhất"],
      dung: 3,
      hinh: { loai: "parabol", a: -3 },
      loiGiai: "a = −3 < 0."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Cho y = x². Tính y khi x = 4.",
      dung: 16,
      hinh: { loai: "parabol", a: 1, diem: [4, 16], nhanDiem: "(4; ?)" },
      loiGiai: "y = 4² = 16."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Cho y = 3x². Tính y khi x = 2.",
      dung: 12,
      sai: [36, 6],
      hinh: { loai: "parabol", a: 3, diem: [2, 12], nhanDiem: "(2; ?)" },
      loiGiai: "y = 3 · 2² = 3 · 4 = 12."
    },
    {
      kieu: "nhap",
      cauHoi: "Cho y = −x². Tính y khi x = −2.",
      dung: -4,
      sai: [4, -2],
      hinh: { loai: "parabol", a: -1, diem: [-2, -4], nhanDiem: "(−2; ?)" },
      loiGiai: "y = −(−2)² = −4. Bình phương trước, rồi mới đổi dấu."
    },
    {
      kieu: "chon",
      cauHoi: "Điểm nào thuộc đồ thị hàm số y = 2x²?",
      dapAn: ["(2; 4)", "(−2; −8)", "(−1; 2)", "(1; −2)"],
      dung: 2,
      hinh: { loai: "parabol", a: 2 },
      loiGiai: "x = −1 ⇒ y = 2 · 1 = 2. Đồ thị y = 2x² chỉ có điểm với y ≥ 0."
    },
    {
      kieu: "nhap",
      cauHoi: "Đồ thị y = ax² đi qua điểm (2; 2). Tìm a.",
      dung: 0.5,
      sai: [1, 2],
      hinh: { loai: "parabol", a: 0.5, diem: [2, 2], nhanHam: "y = ?x²" },
      loiGiai: "2 = a · 2² ⇒ a = 2/4 = 0,5."
    },
    {
      kieu: "chon",
      cauHoi: "Đồ thị hàm số y = ax² (a ≠ 0) luôn nhận đường nào làm trục đối xứng?",
      dapAn: ["Không có trục đối xứng", "Trục hoành Ox", "Trục tung Oy", "Đường y = x"],
      dung: 2,
      hinh: { loai: "parabol", a: 1 },
      loiGiai: "x và −x cho cùng giá trị y, nên đồ thị đối xứng qua trục Oy."
    }
  ],
  // ---------- CHƯƠNG 6, MÀN 2: Phương trình khuyết ----------
  "lop9-c6-m2": [
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² − 9 = 0.",
      dapAn: ["Vô nghiệm", "x = 3; x = −3", "x = 3", "x = 9"],
      dung: 1,
      loiGiai: "x² = 9 ⇒ x = ±3."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình 2x² − 8x = 0.",
      dapAn: ["x = 0; x = −4", "x = 4", "x = 2; x = −2", "x = 0; x = 4"],
      dung: 3,
      loiGiai: "2x(x − 4) = 0."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình x² + 4 = 0 có bao nhiêu nghiệm?",
      dapAn: ["2", "1", "Vô số", "0"],
      dung: 3,
      loiGiai: "x² = −4 < 0, không có số nào bình phương bằng số âm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải phương trình 3x² = 12.",
      dapAn: ["x = 2; x = −2", "x = 4; x = −4", "x = 4", "x = 2"],
      dung: 0,
      loiGiai: "x² = 4 ⇒ x = ±2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phương trình (x − 1)² = 9 có nghiệm dương là bao nhiêu?",
      dung: 4,
      loiGiai: "x − 1 = 3 hoặc x − 1 = −3 ⇒ x = 4 hoặc x = −2."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² − 25 = 0.",
      dapAn: ["Vô nghiệm", "x = 25", "x = 5", "x = 5; x = −5"],
      dung: 3,
      loiGiai: "x² = 25 ⇒ x = ±5."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² + 3x = 0.",
      dapAn: ["x = 0; x = 3", "x = −3", "x = 3", "x = 0; x = −3"],
      dung: 3,
      loiGiai: "x(x + 3) = 0 ⇒ x = 0 hoặc x = −3."
    },
    {
      kieu: "nhap",
      cauHoi: "Nghiệm dương của phương trình 2x² − 18 = 0 là bao nhiêu?",
      dung: 3,
      sai: [9, 6],
      loiGiai: "2x² = 18 ⇒ x² = 9 ⇒ x = ±3. Nghiệm dương: 3."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình 5x² = 0 có nghiệm là:",
      dapAn: ["x = ±5", "x = 0 (nghiệm kép)", "x = 5", "Vô nghiệm"],
      dung: 1,
      loiGiai: "x² = 0 ⇒ x = 0."
    },
    {
      kieu: "nhap",
      cauHoi: "Phương trình (x + 2)² = 16 có nghiệm âm là bao nhiêu?",
      dung: -6,
      sai: [2, -2],
      loiGiai: "x + 2 = ±4 ⇒ x = 2 hoặc x = −6. Nghiệm âm: −6."
    }
  ],
  // ---------- CHƯƠNG 6, MÀN 3: Công thức nghiệm ----------
  "lop9-c6-m3": [
    {
      kieu: "nhap",
      cauHoi: "Tính Δ của phương trình 2x² + 3x − 2 = 0.",
      dung: 25,
      loiGiai: "Δ = 3² − 4·2·(−2) = 9 + 16 = 25."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² − 5x + 6 = 0.",
      dapAn: ["Vô nghiệm", "x = 1; x = 6", "x = 2; x = 3", "x = −2; x = −3"],
      dung: 2,
      loiGiai: "Δ = 25 − 24 = 1 ⇒ x = (5 ± 1)/2 ⇒ 3 và 2."
    },
    {
      kieu: "nhap",
      cauHoi: "Phương trình x² − 4x + 4 = 0 có nghiệm kép bằng bao nhiêu?",
      dung: 2,
      loiGiai: "Δ' = 4 − 4 = 0 ⇒ x = −b'/a = 2."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình x² + x + 1 = 0 có bao nhiêu nghiệm?",
      dapAn: ["Vô số", "1", "2", "0"],
      dung: 3,
      loiGiai: "Δ = 1 − 4 = −3 < 0."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tính Δ' của phương trình x² − 6x + 5 = 0.",
      dung: 4,
      loiGiai: "b' = −3 ⇒ Δ' = (−3)² − 1·5 = 4."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tính Δ của phương trình x² − 3x − 4 = 0.",
      dung: 25,
      sai: [-7, 7],
      loiGiai: "Δ = b² − 4ac = 9 − 4 · 1 · (−4) = 9 + 16 = 25."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² − 7x + 12 = 0.",
      dapAn: ["x = −3; x = −4", "x = 3; x = 4", "x = 1; x = 12", "x = 2; x = 6"],
      dung: 1,
      loiGiai: "Δ = 49 − 48 = 1 ⇒ x = (7 ± 1)/2 ⇒ x = 4 hoặc x = 3."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình 2x² − 4x + 5 = 0 có bao nhiêu nghiệm?",
      dapAn: ["0", "1", "2", "Vô số"],
      dung: 0,
      loiGiai: "Δ' = 4 − 10 = −6 < 0 ⇒ vô nghiệm."
    },
    {
      kieu: "nhap",
      cauHoi: "Phương trình x² + 6x + 9 = 0 có nghiệm kép bằng bao nhiêu?",
      dung: -3,
      sai: [3, -6],
      loiGiai: "(x + 3)² = 0 ⇒ x = −3 (hoặc x = −b/2a = −6/2)."
    },
    {
      kieu: "nhap",
      cauHoi: "Nghiệm lớn hơn của phương trình 2x² − 5x + 2 = 0 là bao nhiêu?",
      dung: 2,
      sai: [0.5, 2.5],
      loiGiai: "Δ = 25 − 16 = 9 ⇒ x = (5 ± 3)/4 ⇒ x = 2 hoặc x = 0,5."
    }
  ],
  // ---------- CHƯƠNG 6, MÀN 4: Định lí Viète ----------
  "lop9-c6-m4": [
    {
      kieu: "nhap",
      cauHoi: "Phương trình x² − 7x + 10 = 0 có hai nghiệm x₁, x₂. Tính x₁ + x₂.",
      dung: 7,
      loiGiai: "x₁ + x₂ = −b/a = −(−7)/1 = 7 (tích bằng 10)."
    },
    {
      kieu: "chon",
      cauHoi: "Nhẩm nghiệm phương trình 2x² − 5x + 3 = 0.",
      dapAn: ["x = −1; x = −3/2", "x = 1; x = 3/2", "x = 1; x = 3", "x = 2; x = 3"],
      dung: 1,
      loiGiai: "a + b + c = 2 − 5 + 3 = 0 ⇒ x₁ = 1, x₂ = c/a = 3/2."
    },
    {
      kieu: "chon",
      cauHoi: "Nhẩm nghiệm phương trình x² + 6x + 5 = 0.",
      dapAn: ["x = 1; x = 5", "x = −1; x = 5", "x = −1; x = −5", "x = 1; x = −5"],
      dung: 2,
      loiGiai: "a − b + c = 1 − 6 + 5 = 0 ⇒ x₁ = −1, x₂ = −c/a = −5."
    },
    {
      kieu: "nhap",
      cauHoi: "Phương trình x² − 3x − 10 = 0 có nghiệm x₁ = 5. Tìm x₂.",
      dung: -2,
      loiGiai: "x₁ + x₂ = 3 ⇒ x₂ = −2 (kiểm tra: tích 5·(−2) = −10)."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phương trình x² − 7x + 10 = 0 có hai nghiệm x₁, x₂. Tính x₁·x₂.",
      dung: 10,
      loiGiai: "x₁·x₂ = c/a = 10/1 = 10."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Phương trình x² − 9x + 14 = 0 có hai nghiệm x₁, x₂. Tính x₁ + x₂.",
      dung: 9,
      sai: [-9, 14],
      loiGiai: "Viète: x₁ + x₂ = −b/a = 9."
    },
    {
      kieu: "nhap",
      cauHoi: "Phương trình 2x² + 6x − 8 = 0 có hai nghiệm x₁, x₂. Tính x₁·x₂.",
      dung: -4,
      sai: [-8, 4],
      loiGiai: "x₁·x₂ = c/a = −8/2 = −4."
    },
    {
      kieu: "chon",
      cauHoi: "Nhẩm nghiệm phương trình x² − 6x + 5 = 0.",
      dapAn: ["x = −1; x = −5", "x = 2; x = 3", "x = 1; x = 5", "x = 1; x = −5"],
      dung: 2,
      loiGiai: "a + b + c = 1 − 6 + 5 = 0 ⇒ x₁ = 1, x₂ = c/a = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Nhẩm nghiệm phương trình 3x² + 2x − 1 = 0.",
      dapAn: ["x = 1; x = −1/3", "x = 1; x = 1/3", "x = −1; x = −1/3", "x = −1; x = 1/3"],
      dung: 3,
      loiGiai: "a − b + c = 3 − 2 − 1 = 0 ⇒ x₁ = −1, x₂ = −c/a = 1/3."
    },
    {
      kieu: "nhap",
      cauHoi: "Phương trình x² + 2x − 15 = 0 có nghiệm x₁ = 3. Tìm x₂.",
      dung: -5,
      sai: [5, -3],
      loiGiai: "x₁ + x₂ = −2 ⇒ x₂ = −2 − 3 = −5 (kiểm tra: 3 · (−5) = −15)."
    }
  ],
  // ---------- CHƯƠNG 6, MÀN 5: Tổng tích và bài toán ----------
  "lop9-c6-m5": [
    {
      kieu: "chon",
      cauHoi: "Tìm hai số có tổng bằng 9 và tích bằng 20.",
      dapAn: ["4 và 5", "2 và 10", "−4 và −5", "3 và 6"],
      dung: 0,
      loiGiai: "Hai số là nghiệm của x² − 9x + 20 = 0 ⇒ x = 4, x = 5."
    },
    {
      kieu: "nhap",
      cauHoi: "Một hình chữ nhật có chu vi 28 m và diện tích 48 m². Chiều dài là bao nhiêu mét?",
      dung: 8,
      loiGiai: "Dài + rộng = 14, dài·rộng = 48 ⇒ x² − 14x + 48 = 0 ⇒ 8 và 6."
    },
    {
      kieu: "nhap",
      cauHoi: "Tìm số dương x biết bình phương của nó lớn hơn chính nó 12 đơn vị.",
      dung: 4,
      loiGiai: "x² − x − 12 = 0 ⇒ x = 4 hoặc x = −3; loại −3 vì x > 0."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tìm hai số có tổng bằng 1 và tích bằng −6.",
      dapAn: ["3 và −2", "2 và 3", "−3 và 2", "6 và −1"],
      dung: 0,
      loiGiai: "Hai số là nghiệm của x² − x − 6 = 0 ⇒ x = 3, x = −2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Một mảnh vườn hình vuông, mỗi cạnh mở rộng thêm 2 m thì diện tích là 64 m². Cạnh ban đầu dài bao nhiêu mét?",
      dung: 6,
      loiGiai: "(x + 2)² = 64 ⇒ x + 2 = 8 (cạnh dương) ⇒ x = 6."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Tìm hai số có tổng bằng 11 và tích bằng 28.",
      dapAn: ["3 và 8", "4 và 7", "2 và 14", "Không có"],
      dung: 1,
      loiGiai: "Hai số là nghiệm của x² − 11x + 28 = 0 ⇒ x = 4 hoặc x = 7."
    },
    {
      kieu: "nhap",
      cauHoi: "Một hình chữ nhật có diện tích 60 m², chiều dài hơn chiều rộng 7 m. Chiều rộng là bao nhiêu mét?",
      dung: 5,
      sai: [12, 7],
      loiGiai: "x(x + 7) = 60 ⇒ x² + 7x − 60 = 0 ⇒ x = 5 (loại −12)."
    },
    {
      kieu: "nhap",
      cauHoi: "Tích của hai số tự nhiên liên tiếp là 56. Số lớn là bao nhiêu?",
      dung: 8,
      sai: [7, 28],
      loiGiai: "x(x + 1) = 56 ⇒ x² + x − 56 = 0 ⇒ x = 7. Số lớn là 8."
    },
    {
      kieu: "chon",
      cauHoi: "Tìm hai số có tổng bằng −2 và tích bằng −8.",
      dapAn: ["2 và −4", "1 và −8", "−1 và 8", "−2 và 4"],
      dung: 0,
      loiGiai: "x² + 2x − 8 = 0 ⇒ x = 2 hoặc x = −4. Kiểm tra: 2 + (−4) = −2, 2 · (−4) = −8."
    },
    {
      kieu: "nhap",
      cauHoi: "Một quả bóng ném lên có độ cao h = 20t − 5t² (mét) sau t giây. Sau bao nhiêu giây thì bóng rơi chạm đất (t > 0)?",
      dung: 4,
      sai: [2, 5],
      loiGiai: "20t − 5t² = 0 ⇒ 5t(4 − t) = 0 ⇒ t = 4 (bỏ t = 0)."
    }
  ],

  // ==================== CHƯƠNG 7: Tần số và tần số tương đối ====================

  // ---------- CHƯƠNG 7, MÀN 1: Đếm tần số ----------
  "lop9-c7-m1": [
    {
      kieu: "nhap",
      cauHoi: "Điểm của 10 bạn: 7, 8, 7, 9, 6, 7, 8, 10, 7, 8. Tần số của điểm 7 là bao nhiêu?",
      dung: 4,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "Điểm 7 xuất hiện 4 lần."
    },
    {
      kieu: "chon",
      cauHoi: "Trong dãy điểm ở hình, điểm nào có tần số lớn nhất?",
      dapAn: ["10", "8", "7", "4"],
      dung: 2,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "7 xuất hiện 4 lần, nhiều nhất. \"4\" là tần số, không phải điểm."
    },
    {
      kieu: "nhap",
      cauHoi: "Tổng các tần số trong bảng tần số của dãy điểm ở hình bằng bao nhiêu?",
      dung: 10,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "Tổng tần số bằng cỡ mẫu N = 10."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Trong dãy điểm ở hình, có bao nhiêu giá trị khác nhau?",
      dung: 5,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "Các giá trị: 6, 7, 8, 9, 10."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tần số của điểm 10 là bao nhiêu?",
      dung: 1,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "Điểm 10 chỉ xuất hiện 1 lần."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Số con trong mỗi gia đình của 12 hộ: 2, 1, 3, 2, 2, 0, 1, 2, 3, 1, 2, 4. Tần số của giá trị 2 là bao nhiêu?",
      dung: 5,
      sai: [4, 6],
      hinh: { loai: "day-so", so: [2, 1, 3, 2, 2, 0, 1, 2, 3, 1, 2, 4] },
      loiGiai: "Đếm số 2 trong dãy: có 5 lần."
    },
    {
      kieu: "nhap",
      cauHoi: "Trong dãy số con ở hình, tần số của giá trị 1 là bao nhiêu?",
      dung: 3,
      sai: [2, 4],
      hinh: { loai: "day-so", so: [2, 1, 3, 2, 2, 0, 1, 2, 3, 1, 2, 4] },
      loiGiai: "Số 1 xuất hiện 3 lần."
    },
    {
      kieu: "chon",
      cauHoi: "Trong dãy số con ở hình, giá trị nào có tần số bằng 1?",
      dapAn: ["1 và 3", "2", "3 và 4", "0 và 4"],
      dung: 3,
      hinh: { loai: "day-so", so: [2, 1, 3, 2, 2, 0, 1, 2, 3, 1, 2, 4] },
      loiGiai: "0 và 4 mỗi giá trị chỉ xuất hiện một lần."
    },
    {
      kieu: "nhap",
      cauHoi: "Cỡ mẫu (số giá trị) của dãy số con ở hình là bao nhiêu?",
      dung: 12,
      sai: [5, 11],
      hinh: { loai: "day-so", so: [2, 1, 3, 2, 2, 0, 1, 2, 3, 1, 2, 4] },
      loiGiai: "Dãy có 12 số liệu (12 hộ gia đình)."
    },
    {
      kieu: "nhap",
      cauHoi: "Màu áo yêu thích của 8 bạn được ghi bằng số: 1 = đỏ, 2 = xanh, 3 = vàng: 2, 1, 2, 3, 2, 1, 2, 3. Tần số của màu xanh (2) là bao nhiêu?",
      dung: 4,
      sai: [3, 2],
      hinh: { loai: "day-so", so: [2, 1, 2, 3, 2, 1, 2, 3] },
      loiGiai: "Số 2 xuất hiện 4 lần."
    }
  ],
  // ---------- CHƯƠNG 7, MÀN 2: Tần số tương đối ----------
  "lop9-c7-m2": [
    {
      kieu: "nhap",
      cauHoi: "Trong dãy điểm ở hình, tần số tương đối của điểm 8 là bao nhiêu %?",
      dung: 30,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "3/10 · 100% = 30%."
    },
    {
      kieu: "chon",
      cauHoi: "Lớp 9A có 40 học sinh, 10 bạn thích bóng đá. Tần số tương đối của \"thích bóng đá\" là:",
      dapAn: ["10%", "4%", "25%", "40%"],
      dung: 2,
      loiGiai: "10/40 · 100% = 25%."
    },
    {
      kieu: "nhap",
      cauHoi: "Tổng các tần số tương đối trong một bảng bằng bao nhiêu %?",
      dung: 100,
      loiGiai: "Luôn bằng 100%."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Gieo một xúc xắc 50 lần, mặt 6 xuất hiện 10 lần. Tần số tương đối của mặt 6 là bao nhiêu %?",
      dung: 20,
      loiGiai: "10/50 · 100% = 20%."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tần số tương đối của một giá trị được tính bằng:",
      dapAn: ["Cỡ mẫu chia cho tần số", "Tần số chia cho cỡ mẫu", "Tần số trừ cỡ mẫu", "Tần số nhân cỡ mẫu"],
      dung: 1,
      loiGiai: "f = n/N (thường đổi ra %)."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Khảo sát 25 bạn, có 5 bạn đi học bằng xe buýt. Tần số tương đối của \"đi xe buýt\" là bao nhiêu %?",
      dung: 20,
      sai: [5, 25],
      loiGiai: "5/25 = 0,2 = 20%."
    },
    {
      kieu: "nhap",
      cauHoi: "Tung đồng xu 80 lần, mặt sấp xuất hiện 36 lần. Tần số tương đối của mặt sấp là bao nhiêu %?",
      dung: 45,
      sai: [36, 55],
      loiGiai: "36/80 = 0,45 = 45%."
    },
    {
      kieu: "chon",
      cauHoi: "Một bảng có ba giá trị với tần số tương đối 30%, 45% và x%. Tìm x.",
      dapAn: ["30", "75", "15", "25"],
      dung: 3,
      loiGiai: "Tổng các tần số tương đối bằng 100% ⇒ x = 100 − 30 − 45 = 25."
    },
    {
      kieu: "nhap",
      cauHoi: "Lớp có 40 bạn, tần số tương đối của nhóm \"thích đọc truyện\" là 35%. Có bao nhiêu bạn thích đọc truyện?",
      dung: 14,
      sai: [35, 12],
      loiGiai: "40 · 35% = 40 · 0,35 = 14."
    },
    {
      kieu: "nhap",
      cauHoi: "Trong dãy ở hình, tần số tương đối của giá trị 3 là bao nhiêu %?",
      dung: 25,
      sai: [2, 20],
      hinh: { loai: "day-so", so: [1, 3, 2, 3, 1, 2, 2, 1] },
      loiGiai: "Có 8 giá trị, số 3 xuất hiện 2 lần ⇒ 2/8 = 25%."
    }
  ],
  // ---------- CHƯƠNG 7, MÀN 3: Đọc biểu đồ ----------
  "lop9-c7-m3": [
    {
      kieu: "nhap",
      cauHoi: "Trên biểu đồ quạt tròn, phần chiếm 25% ứng với góc ở tâm bao nhiêu độ?",
      dung: 90,
      hinh: { loai: "bieu-do-quat", nhan: ["Phần A", "Còn lại"], so: [25, 75] },
      loiGiai: "25% · 360° = 90°."
    },
    {
      kieu: "nhap",
      cauHoi: "Biểu đồ quạt tròn về môn học yêu thích của 40 bạn: Toán 40%, Văn 25%, Tiếng Anh 35%. Có bao nhiêu bạn thích Tiếng Anh?",
      dung: 14,
      hinh: { loai: "bieu-do-quat", nhan: ["Toán", "Văn", "Tiếng Anh"], so: [40, 25, 35] },
      loiGiai: "35% · 40 = 14 bạn."
    },
    {
      kieu: "nhap",
      cauHoi: "Biểu đồ cột: số sách đọc trong tháng của tổ 1 có các cột 0 quyển: 2 bạn, 1 quyển: 5 bạn, 2 quyển: 3 bạn. Tổ 1 có bao nhiêu bạn?",
      dung: 10,
      hinh: { loai: "bieu-do-cot", nhan: ["0 quyển", "1 quyển", "2 quyển"], so: [2, 5, 3] },
      loiGiai: "2 + 5 + 3 = 10."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Theo biểu đồ quạt tròn ở hình (40 bạn), phần Toán ứng với góc ở tâm bao nhiêu độ?",
      dung: 144,
      hinh: { loai: "bieu-do-quat", nhan: ["Toán", "Văn", "Tiếng Anh"], so: [40, 25, 35] },
      loiGiai: "40% · 360° = 144°."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Theo biểu đồ cột ở hình, số bạn đọc 1 quyển nhiều hơn số bạn đọc 0 quyển là bao nhiêu?",
      dung: 3,
      hinh: { loai: "bieu-do-cot", nhan: ["0 quyển", "1 quyển", "2 quyển"], so: [2, 5, 3] },
      loiGiai: "5 − 2 = 3 bạn."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Trên biểu đồ quạt tròn, phần chiếm 50% ứng với góc ở tâm bao nhiêu độ?",
      dung: 180,
      sai: [50, 90],
      hinh: { loai: "bieu-do-quat", nhan: ["Phần A", "Còn lại"], so: [50, 50] },
      loiGiai: "50% · 360° = 180°."
    },
    {
      kieu: "nhap",
      cauHoi: "Biểu đồ quạt về cách đi học của 60 bạn: Đi bộ 20%, Xe đạp 45%, Xe buýt 35%. Có bao nhiêu bạn đi xe đạp?",
      dung: 27,
      sai: [45, 21],
      hinh: { loai: "bieu-do-quat", nhan: ["Đi bộ", "Xe đạp", "Xe buýt"], so: [20, 45, 35] },
      loiGiai: "60 · 45% = 27 bạn."
    },
    {
      kieu: "nhap",
      cauHoi: "Theo biểu đồ cột ở hình (số bàn thắng mỗi trận), tổng số bàn thắng trong 4 trận là bao nhiêu?",
      dung: 9,
      sai: [4, 3],
      hinh: { loai: "bieu-do-cot", nhan: ["Trận 1", "Trận 2", "Trận 3", "Trận 4"], so: [2, 3, 1, 3] },
      loiGiai: "2 + 3 + 1 + 3 = 9 bàn."
    },
    {
      kieu: "nhap",
      cauHoi: "Theo biểu đồ quạt ở hình, phần Đi bộ ứng với góc ở tâm bao nhiêu độ?",
      dung: 72,
      sai: [20, 120],
      hinh: { loai: "bieu-do-quat", nhan: ["Đi bộ", "Xe đạp", "Xe buýt"], so: [20, 45, 35] },
      loiGiai: "20% · 360° = 72°."
    },
    {
      kieu: "nhap",
      cauHoi: "Theo biểu đồ cột ở hình (số sách mượn thư viện), lớp mượn nhiều nhất hơn lớp mượn ít nhất bao nhiêu quyển?",
      dung: 15,
      sai: [10, 25],
      hinh: { loai: "bieu-do-cot", nhan: ["9A", "9B", "9C"], so: [20, 35, 25] },
      loiGiai: "Nhiều nhất 9B: 35, ít nhất 9A: 20 ⇒ 35 − 20 = 15."
    }
  ],
  // ---------- CHƯƠNG 7, MÀN 4: Ghép nhóm ----------
  "lop9-c7-m4": [
    {
      kieu: "chon",
      cauHoi: "Chiều cao 150 cm thuộc nhóm nào?",
      dapAn: ["[145; 150)", "[150; 155)", "Không thuộc nhóm nào", "Cả hai nhóm"],
      dung: 1,
      loiGiai: "[a; b) gồm a, không gồm b, nên 150 thuộc [150; 155)."
    },
    {
      kieu: "nhap",
      cauHoi: "Giá trị đại diện của nhóm [150; 155) là bao nhiêu?",
      dung: 152.5,
      loiGiai: "(150 + 155)/2 = 152,5."
    },
    {
      kieu: "nhap",
      cauHoi: "Chiều cao 20 bạn chia nhóm: [140; 150): 5 bạn, [150; 160): 12 bạn, [160; 170): 3 bạn. Tần số tương đối của nhóm [150; 160) là bao nhiêu %?",
      dung: 60,
      hinh: { loai: "bieu-do-cot", nhan: ["[140; 150)", "[150; 160)", "[160; 170)"], so: [5, 12, 3] },
      loiGiai: "12/20 · 100% = 60%."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Giá trị đại diện của nhóm [140; 150) là bao nhiêu?",
      dung: 145,
      loiGiai: "(140 + 150)/2 = 145."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Theo biểu đồ ở hình, nhóm [140; 150) chiếm bao nhiêu % số bạn?",
      dung: 25,
      hinh: { loai: "bieu-do-cot", nhan: ["[140; 150)", "[150; 160)", "[160; 170)"], so: [5, 12, 3] },
      loiGiai: "5/20 · 100% = 25%."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Giá trị đại diện của nhóm [20; 30) là bao nhiêu?",
      dung: 25,
      sai: [20, 30],
      loiGiai: "Giá trị đại diện là trung điểm: (20 + 30)/2 = 25."
    },
    {
      kieu: "chon",
      cauHoi: "Cân nặng 45 kg thuộc nhóm nào?",
      dapAn: ["[40; 45)", "Không thuộc nhóm nào", "Cả hai nhóm", "[45; 50)"],
      dung: 3,
      loiGiai: "Nhóm [a; b) lấy đầu a, không lấy đầu b. Nên 45 thuộc [45; 50)."
    },
    {
      kieu: "nhap",
      cauHoi: "Thời gian tự học của 40 bạn: [0; 1) giờ: 6 bạn, [1; 2): 18 bạn, [2; 3): 16 bạn. Tần số tương đối của nhóm [2; 3) là bao nhiêu %?",
      dung: 40,
      sai: [16, 45],
      hinh: { loai: "bieu-do-cot", nhan: ["[0; 1)", "[1; 2)", "[2; 3)"], so: [6, 18, 16] },
      loiGiai: "16/40 = 40%."
    },
    {
      kieu: "nhap",
      cauHoi: "Độ dài mỗi nhóm của [30; 35), [35; 40), [40; 45) là bao nhiêu?",
      dung: 5,
      sai: [10, 3],
      loiGiai: "35 − 30 = 5. Các nhóm có cùng độ dài 5."
    },
    {
      kieu: "nhap",
      cauHoi: "Theo biểu đồ ở hình (thời gian tự học), nhóm [1; 2) giờ có tần số tương đối bao nhiêu %?",
      dung: 45,
      sai: [18, 40],
      hinh: { loai: "bieu-do-cot", nhan: ["[0; 1)", "[1; 2)", "[2; 3)"], so: [6, 18, 16] },
      loiGiai: "Cỡ mẫu 6 + 18 + 16 = 40 ⇒ 18/40 = 45%."
    }
  ],

  // ==================== CHƯƠNG 8: Xác suất của biến cố trong một số mô hình xác suất đơn giản ====================

  // ---------- CHƯƠNG 8, MÀN 1: Không gian mẫu ----------
  "lop9-c8-m1": [
    {
      kieu: "nhap",
      cauHoi: "Gieo một con xúc xắc. Không gian mẫu có bao nhiêu phần tử?",
      dung: 6,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "Ω = {1; 2; 3; 4; 5; 6}."
    },
    {
      kieu: "chon",
      cauHoi: "Tung hai đồng xu. Không gian mẫu có bao nhiêu phần tử?",
      dapAn: ["4", "6", "2", "3"],
      dung: 0,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "Ω = {SS; SN; NS; NN}."
    },
    {
      kieu: "nhap",
      cauHoi: "Gieo hai con xúc xắc. Không gian mẫu có bao nhiêu phần tử?",
      dung: 36,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "Lập bảng 6 × 6 = 36."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Rút một thẻ từ hộp có các thẻ đánh số 1 đến 10. Không gian mẫu có bao nhiêu phần tử?",
      dung: 10,
      hinh: { loai: "the", so: 10 },
      loiGiai: "Ω = {1; 2; …; 10} có 10 phần tử."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tung một đồng xu. Không gian mẫu là:",
      dapAn: ["{S; N; SN}", "{1; 2}", "{S; N}", "{S}"],
      dung: 2,
      hinh: { loai: "dong-xu", so: 1 },
      loiGiai: "Chỉ có 2 kết quả: Sấp (S) hoặc Ngửa (N)."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tung ba đồng xu. Không gian mẫu có bao nhiêu phần tử?",
      dung: 8,
      sai: [6, 3],
      hinh: { loai: "dong-xu", so: 3 },
      loiGiai: "Mỗi đồng 2 kết quả ⇒ 2 · 2 · 2 = 8."
    },
    {
      kieu: "nhap",
      cauHoi: "Rút một thẻ từ hộp có các thẻ đánh số 1 đến 15. Không gian mẫu có bao nhiêu phần tử?",
      dung: 15,
      sai: [14, 16],
      hinh: { loai: "the", so: 15 },
      loiGiai: "Mỗi thẻ là một kết quả: 15 phần tử."
    },
    {
      kieu: "chon",
      cauHoi: "Chọn ngẫu nhiên 1 bạn trong 4 bạn An, Bình, Chi, Dũng. Không gian mẫu là:",
      dapAn: ["{An; Bình; Chi; Dũng}", "{An}", "4", "{An; Bình}"],
      dung: 0,
      hinh: { loai: "the", nhan: ["An", "Bình", "Chi", "Dũng"] },
      loiGiai: "Không gian mẫu là tập hợp mọi kết quả có thể xảy ra."
    },
    {
      kieu: "nhap",
      cauHoi: "Gieo một xúc xắc rồi tung một đồng xu. Không gian mẫu có bao nhiêu phần tử?",
      dung: 12,
      sai: [8, 6],
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "6 mặt xúc xắc × 2 mặt đồng xu = 12."
    },
    {
      kieu: "chon",
      cauHoi: "Hộp có 2 bóng đỏ và 3 bóng xanh, lấy ngẫu nhiên 1 bóng (các bóng khác nhau). Không gian mẫu có bao nhiêu phần tử?",
      dapAn: ["2", "5", "6", "3"],
      dung: 1,
      hinh: { loai: "hop-bong", do: 2, xanh: 3 },
      loiGiai: "Mỗi quả bóng là một kết quả: 2 + 3 = 5."
    }
  ],
  // ---------- CHƯƠNG 8, MÀN 2: Kết quả thuận lợi ----------
  "lop9-c8-m2": [
    {
      kieu: "nhap",
      cauHoi: "Gieo một xúc xắc. Có bao nhiêu kết quả thuận lợi cho biến cố \"ra mặt chẵn chấm\"?",
      dung: 3,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "{2; 4; 6}."
    },
    {
      kieu: "nhap",
      cauHoi: "Rút một thẻ từ hộp có các thẻ đánh số 1 đến 20. Có bao nhiêu kết quả thuận lợi cho \"số chia hết cho 5\"?",
      dung: 4,
      hinh: { loai: "the", so: 20 },
      loiGiai: "{5; 10; 15; 20}."
    },
    {
      kieu: "nhap",
      cauHoi: "Gieo một xúc xắc. Có bao nhiêu kết quả thuận lợi cho \"ra số lớn hơn 4\"?",
      dung: 2,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "{5; 6}. Không tính 4."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tung hai đồng xu. Có bao nhiêu kết quả thuận lợi cho biến cố \"cả hai đồng đều ngửa\"?",
      dung: 1,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "Chỉ có kết quả NN."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Gieo hai xúc xắc. Có bao nhiêu kết quả thuận lợi cho \"hai mặt có số chấm giống nhau\"?",
      dung: 6,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Gieo một xúc xắc. Có bao nhiêu kết quả thuận lợi cho \"ra số nguyên tố\"?",
      dung: 3,
      sai: [4, 2],
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "Các số nguyên tố từ 1 đến 6: 2, 3, 5. Có 3 kết quả (1 không phải số nguyên tố)."
    },
    {
      kieu: "nhap",
      cauHoi: "Rút một thẻ từ các thẻ số 1 đến 20. Có bao nhiêu kết quả thuận lợi cho \"số chia hết cho 3\"?",
      dung: 6,
      sai: [7, 5],
      hinh: { loai: "the", so: 20 },
      loiGiai: "3, 6, 9, 12, 15, 18: 6 số."
    },
    {
      kieu: "nhap",
      cauHoi: "Tung hai đồng xu. Có bao nhiêu kết quả thuận lợi cho \"có ít nhất một mặt sấp\"?",
      dung: 3,
      sai: [2, 1],
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "SS, SN, NS: 3 kết quả (chỉ NN không thỏa)."
    },
    {
      kieu: "nhap",
      cauHoi: "Gieo hai xúc xắc. Có bao nhiêu kết quả thuận lợi cho \"tổng số chấm bằng 5\"?",
      dung: 4,
      sai: [5, 3],
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "(1;4), (2;3), (3;2), (4;1): 4 kết quả."
    },
    {
      kieu: "nhap",
      cauHoi: "Hộp có 4 bóng đỏ, 3 bóng xanh, 2 bóng vàng. Lấy 1 bóng. Có bao nhiêu kết quả thuận lợi cho \"không phải bóng đỏ\"?",
      dung: 5,
      sai: [4, 9],
      hinh: { loai: "hop-bong", do: 4, xanh: 3, vang: 2 },
      loiGiai: "Bóng xanh hoặc vàng: 3 + 2 = 5."
    }
  ],
  // ---------- CHƯƠNG 8, MÀN 3: Tính xác suất ----------
  "lop9-c8-m3": [
    {
      kieu: "chon",
      cauHoi: "Gieo một xúc xắc. Xác suất ra mặt chẵn chấm là:",
      dapAn: ["2", "1/2", "1/6", "1/3"],
      dung: 1,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "3/6 = 1/2."
    },
    {
      kieu: "chon",
      cauHoi: "Hộp có 3 bóng đỏ và 5 bóng xanh, lấy ngẫu nhiên 1 bóng. Xác suất lấy được bóng đỏ là:",
      dapAn: ["5/8", "3/5", "3/8", "1/3"],
      dung: 2,
      hinh: { loai: "hop-bong", do: 3, xanh: 5 },
      loiGiai: "n(Ω) = 8, n(A) = 3 ⇒ 3/8. Chia cho tổng số bóng, không chia cho số bóng xanh."
    },
    {
      kieu: "chon",
      cauHoi: "Rút một thẻ từ 20 thẻ đánh số 1 đến 20. Xác suất rút được số chia hết cho 5 là:",
      dapAn: ["5/20", "1/5", "4/5", "1/4"],
      dung: 1,
      hinh: { loai: "the", so: 20 },
      loiGiai: "4/20 = 1/5."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Gieo một xúc xắc. Xác suất ra mặt 6 chấm là:",
      dapAn: ["1/2", "1/6", "1/3", "6"],
      dung: 1,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "Có 1 kết quả thuận lợi trong 6 kết quả ⇒ 1/6."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hộp có 4 bóng đỏ và 6 bóng vàng. Lấy ngẫu nhiên 1 bóng. Xác suất lấy được bóng vàng là:",
      dapAn: ["2/3", "2/5", "1/6", "3/5"],
      dung: 3,
      hinh: { loai: "hop-bong", do: 4, vang: 6 },
      loiGiai: "6/10 = 3/5."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Gieo một xúc xắc. Xác suất ra số lớn hơn 4 là:",
      dapAn: ["1/3", "1/2", "2/3", "1/6"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "Mặt 5 và 6: 2/6 = 1/3."
    },
    {
      kieu: "chon",
      cauHoi: "Hộp có 2 bóng đỏ, 3 bóng xanh, 5 bóng vàng. Lấy 1 bóng. Xác suất lấy được bóng xanh là:",
      dapAn: ["3/7", "1/3", "3/10", "3/5"],
      dung: 2,
      hinh: { loai: "hop-bong", do: 2, xanh: 3, vang: 5 },
      loiGiai: "Có 10 bóng, 3 bóng xanh ⇒ 3/10."
    },
    {
      kieu: "chon",
      cauHoi: "Rút một thẻ từ các thẻ số 1 đến 10. Xác suất rút được số chẵn là:",
      dapAn: ["1/5", "1/2", "2/5", "3/5"],
      dung: 1,
      hinh: { loai: "the", so: 10 },
      loiGiai: "Số chẵn: 2, 4, 6, 8, 10 ⇒ 5/10 = 1/2."
    },
    {
      kieu: "chon",
      cauHoi: "Gieo một xúc xắc. Xác suất ra mặt 7 chấm là:",
      dapAn: ["1/7", "1", "0", "1/6"],
      dung: 2,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "Không có mặt 7 chấm: biến cố không thể, xác suất bằng 0."
    },
    {
      kieu: "chon",
      cauHoi: "Rút một thẻ từ các thẻ số 1 đến 12. Xác suất rút được số chia hết cho 4 là:",
      dapAn: ["1/12", "1/3", "1/6", "1/4"],
      dung: 3,
      hinh: { loai: "the", so: 12 },
      loiGiai: "4, 8, 12: 3/12 = 1/4."
    }
  ],
  // ---------- CHƯƠNG 8, MÀN 4: Hai bước ----------
  "lop9-c8-m4": [
    {
      kieu: "chon",
      cauHoi: "Tung hai đồng xu. Xác suất được một sấp, một ngửa là:",
      dapAn: ["1/4", "1/3", "2/3", "1/2"],
      dung: 3,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "Thuận lợi: SN, NS ⇒ 2/4 = 1/2."
    },
    {
      kieu: "chon",
      cauHoi: "Gieo hai xúc xắc. Xác suất tổng số chấm bằng 7 là:",
      dapAn: ["7/36", "1/2", "1/6", "1/12"],
      dung: 2,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6/36 = 1/6."
    },
    {
      kieu: "chon",
      cauHoi: "Chọn ngẫu nhiên 2 bạn từ 3 bạn An, Bình, Chi để trực nhật. Xác suất An được chọn là:",
      dapAn: ["1", "1/2", "2/3", "1/3"],
      dung: 2,
      hinh: { loai: "the", nhan: ["An", "Bình", "Chi"] },
      loiGiai: "Ω = {An-Bình; An-Chi; Bình-Chi}, có An trong 2 cách ⇒ 2/3."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Gieo hai xúc xắc. Xác suất hai mặt có số chấm giống nhau là:",
      dapAn: ["1/6", "1/36", "1/3", "1/12"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "6 kết quả thuận lợi trong 36 ⇒ 6/36 = 1/6."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tung hai đồng xu. Xác suất cả hai đều sấp là:",
      dapAn: ["3/4", "1/3", "1/2", "1/4"],
      dung: 3,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "Chỉ có SS trong 4 kết quả SS, SN, NS, NN ⇒ 1/4."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Gieo hai xúc xắc. Xác suất tổng số chấm bằng 12 là:",
      dapAn: ["1/6", "1/18", "1/12", "1/36"],
      dung: 3,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "Chỉ có (6; 6): 1/36."
    },
    {
      kieu: "chon",
      cauHoi: "Tung hai đồng xu. Xác suất có ít nhất một mặt ngửa là:",
      dapAn: ["2/3", "3/4", "1/2", "1/4"],
      dung: 1,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "SN, NS, NN: 3/4 (chỉ SS không thỏa)."
    },
    {
      kieu: "chon",
      cauHoi: "Gieo hai xúc xắc. Xác suất tổng số chấm bằng 4 là:",
      dapAn: ["1/36", "1/9", "1/12", "1/6"],
      dung: 2,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "(1;3), (2;2), (3;1): 3/36 = 1/12."
    },
    {
      kieu: "chon",
      cauHoi: "Chọn ngẫu nhiên 2 bạn từ 4 bạn An, Bình, Chi, Dũng. Xác suất chọn được cả An và Bình là:",
      dapAn: ["1/6", "1/2", "1/12", "1/4"],
      dung: 0,
      hinh: { loai: "the", nhan: ["An", "Bình", "Chi", "Dũng"] },
      loiGiai: "Có 6 cặp: AB, AC, AD, BC, BD, CD. Chỉ 1 cặp AB ⇒ 1/6."
    },
    {
      kieu: "chon",
      cauHoi: "Tung một đồng xu rồi gieo một xúc xắc. Xác suất được mặt sấp và số chấm chẵn là:",
      dapAn: ["1/4", "1/12", "1/3", "1/2"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "12 kết quả, thuận lợi: S2, S4, S6 ⇒ 3/12 = 1/4."
    }
  ],

  // ==================== CHƯƠNG 9: Đường tròn ngoại tiếp và đường tròn nội tiếp ====================

  // ---------- CHƯƠNG 9, MÀN 1: Góc nội tiếp ----------
  "lop9-c9-m1": [
    {
      kieu: "nhap",
      cauHoi: "Góc nội tiếp chắn cung có số đo 100°. Góc nội tiếp bằng bao nhiêu độ?",
      dung: 50,
      hinh: { loai: "goc-noi-tiep", goc: 50, nhanGoc: "?", nhanCung: "100°" },
      loiGiai: "Bằng nửa số đo cung bị chắn."
    },
    {
      kieu: "nhap",
      cauHoi: "Góc nội tiếp chắn nửa đường tròn bằng bao nhiêu độ?",
      dung: 90,
      hinh: { loai: "goc-noi-tiep", goc: 90, nhanGoc: "?", nhanCung: "180°" },
      loiGiai: "Nửa đường tròn = 180° ⇒ góc = 90°."
    },
    {
      kieu: "chon",
      cauHoi: "Góc ở tâm AOB = 80°. Góc nội tiếp ACB chắn cung nhỏ AB bằng:",
      dapAn: ["100°", "80°", "40°", "160°"],
      dung: 2,
      hinh: { loai: "goc-noi-tiep", goc: 40, nhanGoc: "?", gocTam: "80°" },
      loiGiai: "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung."
    },
    {
      kieu: "nhap",
      cauHoi: "Hai góc nội tiếp ACB và ADB cùng chắn cung AB, góc ACB = 35°. Góc ADB bằng bao nhiêu độ?",
      dung: 35,
      hinh: { loai: "goc-noi-tiep", goc: 35, nhanGoc: "35°", haiGoc: true, nhanGoc2: "?" },
      loiGiai: "Cùng chắn một cung thì bằng nhau."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Góc nội tiếp có số đo 45° thì cung bị chắn có số đo:",
      dapAn: ["135°", "90°", "22,5°", "45°"],
      dung: 1,
      hinh: { loai: "goc-noi-tiep", goc: 45, nhanGoc: "45°", nhanCung: "?" },
      loiGiai: "Cung bị chắn gấp đôi góc nội tiếp: 2·45° = 90°."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Góc nội tiếp chắn cung có số đo 140°. Góc nội tiếp bằng bao nhiêu độ?",
      dung: 70,
      sai: [140, 280],
      hinh: { loai: "goc-noi-tiep", goc: 70, nhanGoc: "?", nhanCung: "140°" },
      loiGiai: "Góc nội tiếp bằng nửa số đo cung bị chắn: 140° : 2 = 70°."
    },
    {
      kieu: "nhap",
      cauHoi: "Góc nội tiếp ACB = 30°. Cung bị chắn AB có số đo bao nhiêu độ?",
      dung: 60,
      sai: [30, 15],
      hinh: { loai: "goc-noi-tiep", goc: 30, nhanGoc: "30°", nhanCung: "?" },
      loiGiai: "Cung bị chắn gấp đôi góc nội tiếp: 2 · 30° = 60°."
    },
    {
      kieu: "chon",
      cauHoi: "Góc ở tâm AOB = 120°. Góc nội tiếp ACB chắn cung nhỏ AB bằng:",
      dapAn: ["120°", "60°", "30°", "240°"],
      dung: 1,
      hinh: { loai: "goc-noi-tiep", goc: 60, nhanGoc: "?", gocTam: "120°" },
      loiGiai: "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung: 60°."
    },
    {
      kieu: "nhap",
      cauHoi: "AB là đường kính, C nằm trên đường tròn, góc CAB = 40°. Góc CBA bằng bao nhiêu độ?",
      dung: 50,
      sai: [40, 140],
      hinh: { loai: "goc-noi-tiep", goc: 90, nhanGoc: "90°", nhanCung: "180°" },
      loiGiai: "Góc ACB chắn nửa đường tròn nên bằng 90°. Vậy CBA = 180° − 90° − 40° = 50°."
    },
    {
      kieu: "chon",
      cauHoi: "Hai góc nội tiếp cùng chắn một cung thì:",
      dapAn: ["Bù nhau", "Phụ nhau", "Góc này gấp đôi góc kia", "Bằng nhau"],
      dung: 3,
      hinh: { loai: "goc-noi-tiep", goc: 40, nhanGoc: "40°", haiGoc: true, nhanGoc2: "?" },
      loiGiai: "Cùng bằng nửa số đo cung bị chắn, nên bằng nhau."
    }
  ],
  // ---------- CHƯƠNG 9, MÀN 2: Ngoại tiếp, nội tiếp tam giác ----------
  "lop9-c9-m2": [
    {
      kieu: "chon",
      cauHoi: "Tâm đường tròn ngoại tiếp tam giác là giao điểm của ba đường nào?",
      dapAn: ["Đường cao", "Trung tuyến", "Trung trực", "Phân giác"],
      dung: 2,
      hinh: { loai: "tam-giac-noi-tiep", trungTruc: true },
      loiGiai: "Tâm cách đều 3 đỉnh nên nằm trên trung trực của các cạnh."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Bán kính đường tròn ngoại tiếp là bao nhiêu cm?",
      dung: 5,
      hinh: { loai: "tam-giac-noi-tiep", vuong: true, AB: "6", AC: "8" },
      loiGiai: "Cạnh huyền = √(36 + 64) = 10 ⇒ R = 10/2 = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác đều cạnh 3 cm. Bán kính đường tròn ngoại tiếp là:",
      dapAn: ["3/2 cm", "√3/2 cm", "3√3 cm", "√3 cm"],
      dung: 3,
      hinh: { loai: "da-giac-deu", n: 3, canh: "3 cm", banKinh: "?" },
      loiGiai: "R = a√3/3 = 3√3/3 = √3."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tâm đường tròn nội tiếp tam giác là giao điểm của ba đường nào?",
      dapAn: ["Trung trực", "Phân giác", "Trung tuyến", "Đường cao"],
      dung: 1,
      hinh: { loai: "duong-tron-noi-tiep" },
      loiGiai: "Tâm cách đều ba cạnh nên nằm trên ba đường phân giác."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tam giác vuông có cạnh huyền 14 cm. Bán kính đường tròn ngoại tiếp là bao nhiêu cm?",
      dung: 7,
      hinh: { loai: "tam-giac-noi-tiep", vuong: true, BC: "14" },
      loiGiai: "Tâm là trung điểm cạnh huyền ⇒ R = 14/2 = 7."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tam giác vuông có hai cạnh góc vuông 5 cm và 12 cm. Bán kính đường tròn ngoại tiếp là bao nhiêu cm?",
      dung: 6.5,
      sai: [13, 6],
      hinh: { loai: "tam-giac-noi-tiep", vuong: true, AB: "5", AC: "12" },
      loiGiai: "Cạnh huyền √(25 + 144) = 13. Tâm là trung điểm cạnh huyền ⇒ R = 6,5 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Tâm đường tròn ngoại tiếp tam giác vuông nằm ở đâu?",
      dapAn: ["Trọng tâm tam giác", "Bên ngoài tam giác", "Trung điểm cạnh huyền", "Đỉnh góc vuông"],
      dung: 2,
      hinh: { loai: "tam-giac-noi-tiep", vuong: true },
      loiGiai: "Góc vuông nội tiếp chắn nửa đường tròn, nên cạnh huyền là đường kính."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác đều cạnh 6 cm. Bán kính đường tròn ngoại tiếp là:",
      dapAn: ["√3 cm", "3√3 cm", "3 cm", "2√3 cm"],
      dung: 3,
      hinh: { loai: "da-giac-deu", n: 3, canh: "6 cm", banKinh: "?" },
      loiGiai: "R = a/√3 = 6/√3 = 2√3 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Tam giác đều cạnh 6 cm. Bán kính đường tròn nội tiếp là:",
      dapAn: ["√3 cm", "3 cm", "2√3 cm", "2 cm"],
      dung: 0,
      hinh: { loai: "duong-tron-noi-tiep" },
      loiGiai: "Trong tam giác đều r = R/2 = 2√3/2 = √3 cm (r = a√3/6)."
    },
    {
      kieu: "nhap",
      cauHoi: "Tam giác ABC vuông tại A nội tiếp đường tròn bán kính 5 cm. Cạnh BC dài bao nhiêu cm?",
      dung: 10,
      sai: [5, 2.5],
      hinh: { loai: "tam-giac-noi-tiep", vuong: true, BC: "?" },
      loiGiai: "BC là đường kính: BC = 2R = 10 cm."
    }
  ],
  // ---------- CHƯƠNG 9, MÀN 3: Tứ giác nội tiếp ----------
  "lop9-c9-m3": [
    {
      kieu: "nhap",
      cauHoi: "Tứ giác ABCD nội tiếp đường tròn, góc A = 70°. Góc C bằng bao nhiêu độ?",
      dung: 110,
      hinh: { loai: "tu-giac-noi-tiep", A: "70°", C: "?" },
      loiGiai: "A và C là hai góc đối ⇒ C = 180° − 70° = 110°."
    },
    {
      kieu: "chon",
      cauHoi: "Tứ giác nào sau đây luôn nội tiếp được đường tròn?",
      dapAn: ["Hình thoi", "Hình thang vuông", "Hình chữ nhật", "Hình bình hành"],
      dung: 2,
      loiGiai: "Hình chữ nhật có hai góc đối bằng 90° + 90° = 180°."
    },
    {
      kieu: "chon",
      cauHoi: "Hình vuông cạnh 2 cm. Bán kính đường tròn ngoại tiếp là:",
      dapAn: ["2 cm", "√2 cm", "1 cm", "2√2 cm"],
      dung: 1,
      hinh: { loai: "da-giac-deu", n: 4, canh: "2 cm", banKinh: "?" },
      loiGiai: "Đường chéo = 2√2 ⇒ R = √2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tứ giác ABCD nội tiếp đường tròn, góc B = 95°. Góc D bằng bao nhiêu độ?",
      dung: 85,
      hinh: { loai: "tu-giac-noi-tiep", B: "95°", D: "?" },
      loiGiai: "B và D là hai góc đối ⇒ D = 180° − 95° = 85°."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tứ giác ABCD có góc A = 80°, góc C = 90°. Tứ giác có nội tiếp được đường tròn không?",
      dapAn: ["Không đủ dữ kiện", "Không, vì A + C ≠ 180°", "Có, vì A + C < 180°", "Có, vì góc C vuông"],
      dung: 1,
      loiGiai: "Tứ giác nội tiếp thì hai góc đối có tổng 180°. Ở đây 80° + 90° = 170° nên không nội tiếp."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Tứ giác ABCD nội tiếp đường tròn, góc A = 105°. Góc C bằng bao nhiêu độ?",
      dung: 75,
      sai: [105, 255],
      hinh: { loai: "tu-giac-noi-tiep", A: "105°", C: "?" },
      loiGiai: "Tổng hai góc đối bằng 180°: C = 180° − 105° = 75°."
    },
    {
      kieu: "nhap",
      cauHoi: "Tứ giác ABCD nội tiếp, góc D = 62°. Góc B bằng bao nhiêu độ?",
      dung: 118,
      sai: [62, 28],
      hinh: { loai: "tu-giac-noi-tiep", D: "62°", B: "?" },
      loiGiai: "B = 180° − 62° = 118°."
    },
    {
      kieu: "chon",
      cauHoi: "Tứ giác nào sau đây KHÔNG phải lúc nào cũng nội tiếp được đường tròn?",
      dapAn: ["Hình vuông", "Hình thang cân", "Hình thoi", "Hình chữ nhật"],
      dung: 2,
      loiGiai: "Hình thoi có hai góc đối bằng nhau nhưng tổng không nhất thiết bằng 180° (trừ khi là hình vuông)."
    },
    {
      kieu: "chon",
      cauHoi: "Hình chữ nhật có hai cạnh 6 cm và 8 cm. Bán kính đường tròn ngoại tiếp là:",
      dapAn: ["10 cm", "7 cm", "4 cm", "5 cm"],
      dung: 3,
      hinh: { loai: "tu-giac-noi-tiep" },
      loiGiai: "Đường chéo √(36 + 64) = 10 là đường kính ⇒ R = 5 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Tứ giác ABCD có góc A = 75°, góc C = 105°. Tứ giác có nội tiếp được đường tròn không?",
      dapAn: ["Không đủ dữ kiện", "Có, vì A < C", "Không, vì A ≠ C", "Có, vì A + C = 180°"],
      dung: 3,
      hinh: { loai: "tu-giac-noi-tiep", A: "75°", C: "105°" },
      loiGiai: "Tứ giác có tổng hai góc đối bằng 180° thì nội tiếp được."
    }
  ],
  // ---------- CHƯƠNG 9, MÀN 4: Đa giác đều và phép quay ----------
  "lop9-c9-m4": [
    {
      kieu: "nhap",
      cauHoi: "Mỗi góc của lục giác đều bằng bao nhiêu độ?",
      dung: 120,
      hinh: { loai: "da-giac-deu", n: 6, gocTrong: "?" },
      loiGiai: "(6 − 2)·180°/6 = 120°."
    },
    {
      kieu: "nhap",
      cauHoi: "Mỗi góc của ngũ giác đều bằng bao nhiêu độ?",
      dung: 108,
      hinh: { loai: "da-giac-deu", n: 5, gocTrong: "?" },
      loiGiai: "(5 − 2)·180°/5 = 108°."
    },
    {
      kieu: "nhap",
      cauHoi: "Phép quay tâm O (tâm tam giác đều ABC) với góc dương nhỏ nhất bao nhiêu độ thì biến tam giác thành chính nó?",
      dung: 120,
      hinh: { loai: "da-giac-deu", n: 3, quay: "?" },
      loiGiai: "360°/3 = 120°."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nào là đa giác đều?",
      dapAn: ["Hình thoi", "Hình chữ nhật", "Tam giác vuông cân", "Hình vuông"],
      dung: 3,
      loiGiai: "Hình vuông có các cạnh bằng nhau và các góc bằng nhau. Hình thoi có góc không bằng nhau."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phép quay tâm O với góc dương nhỏ nhất bao nhiêu độ thì biến hình vuông tâm O thành chính nó?",
      dung: 90,
      hinh: { loai: "da-giac-deu", n: 4, quay: "?" },
      loiGiai: "360°/4 = 90°."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Mỗi góc của bát giác đều (8 cạnh) bằng bao nhiêu độ?",
      dung: 135,
      sai: [45, 120],
      hinh: { loai: "da-giac-deu", n: 8, gocTrong: "?" },
      loiGiai: "(8 − 2) · 180° : 8 = 1080° : 8 = 135°."
    },
    {
      kieu: "nhap",
      cauHoi: "Phép quay tâm O với góc dương nhỏ nhất bao nhiêu độ thì biến lục giác đều tâm O thành chính nó?",
      dung: 60,
      sai: [120, 30],
      hinh: { loai: "da-giac-deu", n: 6, quay: "?" },
      loiGiai: "360° : 6 = 60°."
    },
    {
      kieu: "nhap",
      cauHoi: "Tổng các góc trong của ngũ giác đều bằng bao nhiêu độ?",
      dung: 540,
      sai: [360, 108],
      hinh: { loai: "da-giac-deu", n: 5 },
      loiGiai: "(5 − 2) · 180° = 540°."
    },
    {
      kieu: "nhap",
      cauHoi: "Lục giác đều nội tiếp đường tròn bán kính 4 cm. Cạnh lục giác dài bao nhiêu cm?",
      dung: 4,
      sai: [8, 2],
      hinh: { loai: "da-giac-deu", n: 6, banKinh: "4 cm", canh: "?" },
      loiGiai: "Lục giác đều gồm 6 tam giác đều cạnh R, nên cạnh = R = 4 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Phép quay 90° tâm O biến hình vuông ABCD (tâm O) thành:",
      dapAn: ["Một hình thoi không vuông", "Một tam giác", "Chính nó", "Một hình chữ nhật khác"],
      dung: 2,
      hinh: { loai: "da-giac-deu", n: 4, quay: "90°" },
      loiGiai: "Hình vuông có 4 đỉnh cách đều quanh tâm, quay 360° : 4 = 90° thì trùng chính nó."
    }
  ],

  // ==================== CHƯƠNG 10: Một số hình khối trong thực tiễn ====================

  // ---------- CHƯƠNG 10, MÀN 1: Hình trụ ----------
  "lop9-c10-m1": [
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 3 cm, h = 5 cm. Diện tích xung quanh là:",
      dapAn: ["15π cm²", "30π cm²", "45π cm²", "48π cm²"],
      dung: 1,
      hinh: { loai: "tru", r: "3 cm", h: "5 cm" },
      loiGiai: "2π·3·5 = 30π."
    },
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 3 cm, h = 5 cm. Thể tích là:",
      dapAn: ["45π cm³", "75π cm³", "30π cm³", "15π cm³"],
      dung: 0,
      hinh: { loai: "tru", r: "3 cm", h: "5 cm" },
      loiGiai: "π·9·5 = 45π."
    },
    {
      kieu: "chon",
      cauHoi: "Một lon hình trụ có đường kính đáy 4 cm, cao 10 cm. Thể tích là:",
      dapAn: ["80π cm³", "40π cm³", "20π cm³", "160π cm³"],
      dung: 1,
      hinh: { loai: "tru", d: "4 cm", h: "10 cm" },
      loiGiai: "r = 2 ⇒ V = π·4·10 = 40π. Lấy r = 4 sẽ ra 160π (sai)."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hình trụ có r = 2 cm, h = 3 cm. Diện tích toàn phần là:",
      dapAn: ["20π cm²", "10π cm²", "16π cm²", "12π cm²"],
      dung: 0,
      hinh: { loai: "tru", r: "2 cm", h: "3 cm" },
      loiGiai: "S = 2πrh + 2πr² = 12π + 8π = 20π cm²."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Hình trụ có thể tích 50π cm³ và bán kính đáy 5 cm. Chiều cao bằng bao nhiêu cm?",
      dung: 2,
      hinh: { loai: "tru", r: "5 cm", h: "?" },
      loiGiai: "V = πr²h ⇒ 25π·h = 50π ⇒ h = 2."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 2 cm, h = 6 cm. Diện tích xung quanh là:",
      dapAn: ["48π cm²", "24π cm²", "12π cm²", "32π cm²"],
      dung: 1,
      hinh: { loai: "tru", r: "2 cm", h: "6 cm" },
      loiGiai: "Sxq = 2πrh = 2π · 2 · 6 = 24π cm²."
    },
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 4 cm, h = 5 cm. Thể tích là:",
      dapAn: ["80π cm³", "40π cm³", "100π cm³", "20π cm³"],
      dung: 0,
      hinh: { loai: "tru", r: "4 cm", h: "5 cm" },
      loiGiai: "V = πr²h = π · 16 · 5 = 80π cm³."
    },
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 3 cm, h = 7 cm. Diện tích toàn phần là:",
      dapAn: ["42π cm²", "63π cm²", "60π cm²", "51π cm²"],
      dung: 2,
      hinh: { loai: "tru", r: "3 cm", h: "7 cm" },
      loiGiai: "Stp = 2πrh + 2πr² = 42π + 18π = 60π cm²."
    },
    {
      kieu: "nhap",
      cauHoi: "Hình trụ có diện tích xung quanh 40π cm² và chiều cao 5 cm. Bán kính đáy bằng bao nhiêu cm?",
      dung: 4,
      sai: [8, 2],
      hinh: { loai: "tru", r: "?", h: "5 cm" },
      loiGiai: "2πr · 5 = 40π ⇒ r = 4 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Giữ nguyên chiều cao, tăng bán kính đáy hình trụ lên gấp đôi thì thể tích:",
      dapAn: ["Gấp 4 lần", "Gấp 8 lần", "Không đổi", "Gấp 2 lần"],
      dung: 0,
      hinh: { loai: "tru", r: "2r", h: "h" },
      loiGiai: "V = πr²h, r gấp đôi thì r² gấp 4 ⇒ V gấp 4."
    }
  ],
  // ---------- CHƯƠNG 10, MÀN 2: Hình nón ----------
  "lop9-c10-m2": [
    {
      kieu: "nhap",
      cauHoi: "Hình nón có r = 3 cm, h = 4 cm. Đường sinh dài bao nhiêu cm?",
      dung: 5,
      hinh: { loai: "non", r: "3", h: "4", l: "?" },
      loiGiai: "l = √(9 + 16) = 5."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nón có r = 3 cm, l = 5 cm. Diện tích xung quanh là:",
      dapAn: ["30π cm²", "12π cm²", "24π cm²", "15π cm²"],
      dung: 3,
      hinh: { loai: "non", r: "3", l: "5" },
      loiGiai: "π·3·5 = 15π."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nón có r = 3 cm, h = 4 cm. Thể tích là:",
      dapAn: ["12π cm³", "15π cm³", "36π cm³", "4π cm³"],
      dung: 0,
      hinh: { loai: "non", r: "3", h: "4" },
      loiGiai: "(1/3)·π·9·4 = 12π. Quên 1/3 sẽ ra 36π."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Hình nón có r = 6 cm, h = 8 cm. Đường sinh dài bao nhiêu cm?",
      dung: 10,
      hinh: { loai: "non", r: "6", h: "8", l: "?" },
      loiGiai: "l = √(36 + 64) = √100 = 10."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hình nón có r = 6 cm, h = 8 cm. Thể tích là:",
      dapAn: ["288π cm³", "96π cm³", "48π cm³", "60π cm³"],
      dung: 1,
      hinh: { loai: "non", r: "6", h: "8" },
      loiGiai: "V = (1/3)·π·36·8 = 96π. Quên 1/3 sẽ ra 288π."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Hình nón có r = 5 cm, h = 12 cm. Đường sinh dài bao nhiêu cm?",
      dung: 13,
      sai: [17, 7],
      hinh: { loai: "non", r: "5", h: "12", l: "?" },
      loiGiai: "l = √(r² + h²) = √(25 + 144) = 13 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nón có r = 5 cm, l = 13 cm. Diện tích xung quanh là:",
      dapAn: ["60π cm²", "130π cm²", "90π cm²", "65π cm²"],
      dung: 3,
      hinh: { loai: "non", r: "5", l: "13" },
      loiGiai: "Sxq = πrl = π · 5 · 13 = 65π cm²."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nón có r = 5 cm, h = 12 cm. Thể tích là:",
      dapAn: ["300π cm³", "65π cm³", "100π cm³", "60π cm³"],
      dung: 2,
      hinh: { loai: "non", r: "5", h: "12" },
      loiGiai: "V = (1/3)πr²h = (1/3) · π · 25 · 12 = 100π cm³."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nón có r = 4 cm, l = 6 cm. Diện tích toàn phần là:",
      dapAn: ["40π cm²", "16π cm²", "48π cm²", "24π cm²"],
      dung: 0,
      hinh: { loai: "non", r: "4", l: "6" },
      loiGiai: "Stp = πrl + πr² = 24π + 16π = 40π cm²."
    },
    {
      kieu: "nhap",
      cauHoi: "Hình nón có thể tích 12π cm³ và bán kính đáy 3 cm. Chiều cao bằng bao nhiêu cm?",
      dung: 4,
      sai: [12, 1.33],
      hinh: { loai: "non", r: "3", h: "?" },
      loiGiai: "(1/3)π · 9 · h = 12π ⇒ 3h = 12 ⇒ h = 4 cm."
    }
  ],
  // ---------- CHƯƠNG 10, MÀN 3: Hình cầu ----------
  "lop9-c10-m3": [
    {
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 3 cm. Diện tích mặt cầu là:",
      dapAn: ["9π cm²", "12π cm²", "108π cm²", "36π cm²"],
      dung: 3,
      hinh: { loai: "cau", R: "3 cm" },
      loiGiai: "4π·9 = 36π."
    },
    {
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 3 cm. Thể tích là:",
      dapAn: ["12π cm³", "36π cm³", "108π cm³", "27π cm³"],
      dung: 1,
      hinh: { loai: "cau", R: "3 cm" },
      loiGiai: "(4/3)·π·27 = 36π."
    },
    {
      kieu: "chon",
      cauHoi: "Quả bóng có đường kính 10 cm. Diện tích mặt cầu là:",
      dapAn: ["100π cm²", "25π cm²", "40π cm²", "400π cm²"],
      dung: 0,
      hinh: { loai: "cau", d: "10 cm" },
      loiGiai: "R = 5 ⇒ 4π·25 = 100π."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 6 cm. Thể tích là:",
      dapAn: ["48π cm³", "288π cm³", "144π cm³", "216π cm³"],
      dung: 1,
      hinh: { loai: "cau", R: "6 cm" },
      loiGiai: "V = (4/3)·π·216 = 288π cm³."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Mặt cầu có diện tích 64π cm². Bán kính bằng bao nhiêu cm?",
      dung: 4,
      hinh: { loai: "cau", R: "?" },
      loiGiai: "4πR² = 64π ⇒ R² = 16 ⇒ R = 4."
    },
    // thêm 2026-12-28
    {
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 5 cm. Diện tích mặt cầu là:",
      dapAn: ["100π cm²", "25π cm²", "500π/3 cm²", "50π cm²"],
      dung: 0,
      hinh: { loai: "cau", R: "5 cm" },
      loiGiai: "S = 4πR² = 4π · 25 = 100π cm²."
    },
    {
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 1 cm. Thể tích là:",
      dapAn: ["4π/3 cm³", "π cm³", "4π cm³", "2π cm³"],
      dung: 0,
      hinh: { loai: "cau", R: "1 cm" },
      loiGiai: "V = (4/3)πR³ = (4/3)π cm³."
    },
    {
      kieu: "chon",
      cauHoi: "Quả bóng có đường kính 6 cm. Thể tích là:",
      dapAn: ["12π cm³", "288π cm³", "36π cm³", "72π cm³"],
      dung: 2,
      hinh: { loai: "cau", d: "6 cm" },
      loiGiai: "R = 3 ⇒ V = (4/3)π · 27 = 36π cm³. Nhớ chia đường kính cho 2."
    },
    {
      kieu: "nhap",
      cauHoi: "Mặt cầu có diện tích 36π cm². Bán kính bằng bao nhiêu cm?",
      dung: 3,
      sai: [9, 6],
      hinh: { loai: "cau", R: "?" },
      loiGiai: "4πR² = 36π ⇒ R² = 9 ⇒ R = 3 cm."
    },
    {
      kieu: "chon",
      cauHoi: "Bán kính hình cầu tăng gấp đôi thì thể tích:",
      dapAn: ["Gấp 8 lần", "Gấp 2 lần", "Gấp 4 lần", "Gấp 6 lần"],
      dung: 0,
      hinh: { loai: "cau", R: "2R" },
      loiGiai: "V = (4/3)πR³, R gấp đôi thì R³ gấp 2³ = 8."
    }
  ],
  // ---------- CHƯƠNG 10, MÀN 4: Đổ nước vào bình ----------
  "lop9-c10-m4": [
    {
      kieu: "nhap",
      cauHoi: "Bể nước hình trụ có bán kính đáy 1 m, cao 2 m. Bể chứa được bao nhiêu m³ nước (lấy π ≈ 3,14)?",
      dung: 6.28,
      hinh: { loai: "tru", r: "1 m", h: "2 m", nuoc: true },
      loiGiai: "V = 3,14·1²·2 = 6,28 m³."
    },
    {
      kieu: "nhap",
      cauHoi: "Bình hình trụ bán kính đáy 5 cm đang chứa nước. Thả chìm một viên bi hình cầu bán kính 3 cm. Mực nước dâng lên bao nhiêu cm?",
      dung: 1.44,
      hinh: { loai: "tru", r: "5 cm", nuoc: true, bi: true },
      loiGiai: "Thể tích bi = 36π cm³. Nước dâng = 36π/(π·25) = 1,44 cm."
    },
    {
      kieu: "nhap",
      cauHoi: "Một hộp sữa hình trụ có thể tích 1000 cm³. Hộp chứa bao nhiêu lít?",
      dung: 1,
      hinh: { loai: "tru", nuoc: true },
      loiGiai: "1000 cm³ = 1 dm³ = 1 lít."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Một cốc hình nón và một bình hình trụ có cùng bán kính đáy và cùng chiều cao. Phải đổ đầy cốc nón bao nhiêu lần thì đầy bình trụ?",
      dung: 3,
      loiGiai: "V nón = 1/3 V trụ nên cần đổ 3 lần."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Quả bóng bàn hình cầu bán kính 2 cm. Thể tích bằng bao nhiêu cm³ (lấy π ≈ 3)?",
      dung: 32,
      hinh: { loai: "cau", R: "2 cm" },
      loiGiai: "V = (4/3)·3·2³ = 4·8 = 32 cm³."
    },
    // thêm 2026-12-28
    {
      kieu: "nhap",
      cauHoi: "Thùng nước hình trụ bán kính đáy 2 dm, cao 5 dm. Thùng chứa được bao nhiêu lít (lấy π ≈ 3,14)?",
      dung: 62.8,
      sai: [31.4, 20],
      hinh: { loai: "tru", r: "2 dm", h: "5 dm", nuoc: true },
      loiGiai: "V = π · 4 · 5 = 20π ≈ 62,8 dm³ = 62,8 lít (1 dm³ = 1 lít)."
    },
    {
      kieu: "nhap",
      cauHoi: "Đổ 2 lít nước vào bình. 2 lít bằng bao nhiêu cm³?",
      dung: 2000,
      sai: [200, 20],
      hinh: { loai: "tru", nuoc: true },
      loiGiai: "1 lít = 1 dm³ = 1000 cm³ ⇒ 2 lít = 2000 cm³."
    },
    {
      kieu: "nhap",
      cauHoi: "Một cốc nón chứa đầy được 150 ml. Bình hình trụ có cùng bán kính đáy và chiều cao chứa được bao nhiêu ml?",
      dung: 450,
      sai: [300, 50],
      hinh: { loai: "non", r: "r", h: "h" },
      loiGiai: "Thể tích trụ gấp 3 lần thể tích nón cùng đáy, cùng cao: 3 · 150 = 450 ml."
    },
    {
      kieu: "nhap",
      cauHoi: "Bình trụ bán kính đáy 10 cm đang có nước. Thả chìm một hòn đá thể tích 314 cm³. Nước dâng lên bao nhiêu cm (lấy π ≈ 3,14)?",
      dung: 1,
      sai: [3.14, 10],
      hinh: { loai: "tru", r: "10 cm", nuoc: true, bi: true },
      loiGiai: "Phần nước dâng có thể tích 314 = 3,14 · 100 · h ⇒ h = 1 cm."
    },
    {
      kieu: "nhap",
      cauHoi: "Bể cá hình trụ bán kính 3 dm, cao 4 dm, đổ nước đến một nửa chiều cao. Bể có bao nhiêu lít nước (lấy π ≈ 3,14)?",
      dung: 56.52,
      sai: [113.04, 28.26],
      hinh: { loai: "tru", r: "3 dm", h: "4 dm", nuoc: true },
      loiGiai: "Nước cao 2 dm: V = 3,14 · 9 · 2 = 56,52 dm³ = 56,52 lít."
    }
  ]
};
