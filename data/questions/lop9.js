// =========================================================
// CÂU HỎI LỚP 9
// Mỗi màn (theo id trong curriculum.js) là một danh sách câu hỏi.
//
// Có 2 kiểu câu hỏi:
//   kieu: "chon"  trắc nghiệm. dapAn = các lựa chọn, dung = vị trí đáp án đúng
//                 (đếm từ 0: 0 là lựa chọn thứ nhất). Game sẽ tự xáo thứ tự.
//   kieu: "nhap"  học sinh gõ một số. dung = con số đúng.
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
      dapAn: ["2x − 3y = 5", "x² + y = 1", "xy = 4", "0x + 0y = 3"],
      dung: 0,
      loiGiai: "Có dạng ax + by = c với a = 2, b = −3 không đồng thời bằng 0. Các câu kia: có x², có tích xy, hoặc a = b = 0."
    },
    {
      kieu: "chon",
      cauHoi: "Cặp số nào là nghiệm của phương trình 2x + y = 7?",
      dapAn: ["(2; 3)", "(3; 2)", "(1; 4)", "(0; 5)"],
      dung: 0,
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
      dapAn: ["Có", "Không, chỉ đúng phương trình thứ nhất", "Không, chỉ đúng phương trình thứ hai", "Không đúng phương trình nào"],
      dung: 0,
      loiGiai: "1 + (−1) = 0 và 2·1 − (−1) = 3, đúng cả hai phương trình."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cặp số (0; −2) có là nghiệm của phương trình 3x − y = 2 không?",
      dapAn: ["Có", "Không"],
      dung: 0,
      loiGiai: "3·0 − (−2) = 0 + 2 = 2, đúng. Nhớ: trừ một số âm là cộng."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Cho phương trình x + 3y = 11. Tìm x khi y = 2.",
      dung: 5,
      loiGiai: "x + 3·2 = 11 ⇒ x + 6 = 11 ⇒ x = 5."
    }
  ],

  // ---------- CHƯƠNG 1, MÀN 2: Phương pháp thế ----------
  "lop9-c1-m2": [
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x = 2y", "x + y = 9"],
      dapAn: ["(6; 3)", "(3; 6)", "(4; 5)", "(18; 9)"],
      dung: 0,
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
      dapAn: ["(3; 2)", "(2; 3)", "(4; 3)", "(5; 4)"],
      dung: 0,
      loiGiai: "x = y + 1 ⇒ 3(y + 1) + 2y = 13 ⇒ 5y + 3 = 13 ⇒ y = 2, x = 3. Nhớ nhân 3 với cả y và 1."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x + y = 5", "y = x - 1"],
      dapAn: ["(3; 2)", "(2; 3)", "(4; 1)", "(3; 4)"],
      dung: 0,
      loiGiai: "Thế y = x − 1: x + x − 1 = 5 ⇒ 2x = 6 ⇒ x = 3, y = 2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Giải hệ phương trình sau. Tìm y.",
      he: ["x = 6 - y", "2x - y = 0"],
      dung: 4,
      loiGiai: "Thế x = 6 − y: 2(6 − y) − y = 0 ⇒ 12 − 3y = 0 ⇒ y = 4 (khi đó x = 2)."
    }
  ],

  // ---------- CHƯƠNG 1, MÀN 3: Cộng đại số ----------
  "lop9-c1-m3": [
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["x + y = 10", "x - y = 4"],
      dapAn: ["(7; 3)", "(3; 7)", "(6; 4)", "(14; −4)"],
      dung: 0,
      loiGiai: "Cộng hai phương trình: 2x = 14 ⇒ x = 7 ⇒ y = 3."
    },
    {
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["2x + 3y = 13", "2x - y = 1"],
      dapAn: ["(2; 3)", "(3; 2)", "(5; 1)", "(1; 1)"],
      dung: 0,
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
      dapAn: ["Một nghiệm", "Vô nghiệm", "Vô số nghiệm", "Hai nghiệm"],
      dung: 1,
      loiGiai: "Nhân phương trình đầu với 2 được 2x + 2y = 4, mâu thuẫn với 2x + 2y = 5. Hai đường thẳng song song nên hệ vô nghiệm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hệ phương trình sau có bao nhiêu nghiệm?",
      he: ["x - y = 1", "2x - 2y = 2"],
      dapAn: ["Một nghiệm", "Vô nghiệm", "Vô số nghiệm", "Hai nghiệm"],
      dung: 2,
      loiGiai: "Chia phương trình dưới cho 2 được đúng x − y = 1. Hai đường thẳng trùng nhau nên hệ có vô số nghiệm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải hệ phương trình:",
      he: ["2x + y = 7", "3x - y = 8"],
      dapAn: ["(3; 1)", "(1; 3)", "(3; −1)", "(2; 3)"],
      dung: 0,
      loiGiai: "Cộng hai phương trình (y và −y triệt tiêu): 5x = 15 ⇒ x = 3 ⇒ 6 + y = 7 ⇒ y = 1."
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
    }
  ],

  // ==================== CHƯƠNG 2: Phương trình và bất phương trình bậc nhất một ẩn ====================

  // ---------- CHƯƠNG 2, MÀN 1: Phương trình tích ----------
  "lop9-c2-m1": [
    {
      kieu: "chon",
      cauHoi: "Giải phương trình (x − 3)(2x + 4) = 0.",
      dapAn: ["x = 3; x = −2", "x = −3; x = 2", "x = 3; x = −4", "x = 3"],
      dung: 0,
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
      dapAn: ["x = 4", "x = 0; x = 4", "x = 0; x = −4", "x = 2; x = −2"],
      dung: 1,
      loiGiai: "x(x − 4) = 0 ⇒ x = 0 hoặc x = 4. Không được chia hai vế cho x."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải phương trình (2x − 1)(x + 3) = 0.",
      dapAn: ["x = 1/2; x = −3", "x = −1/2; x = 3", "x = 2; x = −3", "x = 1/2; x = 3"],
      dung: 0,
      loiGiai: "2x − 1 = 0 ⇒ x = 1/2; x + 3 = 0 ⇒ x = −3."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phương trình (x + 4)(x − 1) = 0 có nghiệm âm là bao nhiêu?",
      dung: -4,
      loiGiai: "x + 4 = 0 ⇒ x = −4; x − 1 = 0 ⇒ x = 1. Nghiệm âm là −4."
    }
  ],
  // ---------- CHƯƠNG 2, MÀN 2: Ẩn ở mẫu ----------
  "lop9-c2-m2": [
    {
      kieu: "chon",
      cauHoi: "Điều kiện xác định của phương trình (x + 1)/(x − 2) = 3 là:",
      dapAn: ["x ≠ 2", "x ≠ −1", "x ≠ 3", "x > 2"],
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
      dapAn: ["x = 1; x = −1", "x = −1", "x = 1", "Vô nghiệm"],
      dung: 1,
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
      dapAn: ["x ≠ 0 và x ≠ 3", "x ≠ 0", "x ≠ 3", "x ≠ −3"],
      dung: 0,
      loiGiai: "Cả hai mẫu x và x − 3 đều phải khác 0."
    }
  ],
  // ---------- CHƯƠNG 2, MÀN 3: Bất đẳng thức ----------
  "lop9-c2-m3": [
    {
      kieu: "chon",
      cauHoi: "Cho a > b. Khẳng định nào đúng?",
      dapAn: ["a + 3 > b + 3", "−2a > −2b", "a − 5 < b − 5", "−a > −b"],
      dung: 0,
      loiGiai: "Cộng cùng một số giữ nguyên chiều. Nhân với số âm thì đổi chiều nên B, D sai."
    },
    {
      kieu: "chon",
      cauHoi: "Cho a < b. So sánh −3a và −3b.",
      dapAn: ["−3a > −3b", "−3a < −3b", "−3a = −3b", "Không so sánh được"],
      dung: 0,
      loiGiai: "Nhân hai vế với −3 < 0 thì đổi chiều."
    },
    {
      kieu: "chon",
      cauHoi: "Nếu a > b và b > c thì:",
      dapAn: ["a > c", "a < c", "a = c", "c > b"],
      dung: 0,
      loiGiai: "Tính chất bắc cầu."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cho a ≥ b. Khẳng định nào đúng?",
      dapAn: ["2a ≥ 2b", "2a ≤ 2b", "−a ≥ −b", "a − 1 < b − 1"],
      dung: 0,
      loiGiai: "Nhân hai vế với số dương 2 thì giữ nguyên chiều."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cho x > 5. Khẳng định nào chắc chắn đúng?",
      dapAn: ["x + 2 > 7", "x + 2 < 7", "−x > −5", "2x < 10"],
      dung: 0,
      loiGiai: "Cộng 2 vào hai vế: x + 2 > 7."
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
      dapAn: ["x ≥ 3", "x ≤ 3", "x ≤ −3", "x ≥ −3"],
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
      dapAn: ["x ≤ 2", "x ≥ 2", "x ≤ 5/2", "x < 2"],
      dung: 0,
      loiGiai: "4x ≤ 8 ⇒ x ≤ 2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Số nguyên nhỏ nhất thỏa mãn 3x − 7 > 2 là bao nhiêu?",
      dung: 4,
      loiGiai: "3x > 9 ⇒ x > 3. Số nguyên nhỏ nhất lớn hơn 3 là 4."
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
    }
  ],

  // ==================== CHƯƠNG 3: Căn bậc hai và căn bậc ba ====================

  // ---------- CHƯƠNG 3, MÀN 1: Khai phương ----------
  "lop9-c3-m1": [
    {
      kieu: "chon",
      cauHoi: "√49 = ?",
      dapAn: ["7", "−7", "±7", "24,5"],
      dung: 0,
      loiGiai: "Căn bậc hai số học luôn ≥ 0, mà 7² = 49 nên √49 = 7."
    },
    {
      kieu: "chon",
      cauHoi: "Các căn bậc hai của 16 là:",
      dapAn: ["4", "−4", "4 và −4", "8"],
      dung: 2,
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
      dapAn: ["−9", "0", "9", "0,09"],
      dung: 0,
      loiGiai: "Số âm không có căn bậc hai vì bình phương của mọi số đều ≥ 0."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 2: Điều kiện và trị tuyệt đối ----------
  "lop9-c3-m2": [
    {
      kieu: "chon",
      cauHoi: "√(x − 3) xác định khi nào?",
      dapAn: ["x ≥ 3", "x > 3", "x ≤ 3", "x ≥ −3"],
      dung: 0,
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
      dapAn: ["2 − √5", "√5 − 2", "2 + √5", "−2 − √5"],
      dung: 1,
      loiGiai: "√5 ≈ 2,24 > 2 nên 2 − √5 < 0, do đó |2 − √5| = √5 − 2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "√(x + 2) xác định khi:",
      dapAn: ["x ≥ −2", "x ≥ 2", "x > −2", "x ≤ −2"],
      dung: 0,
      loiGiai: "x + 2 ≥ 0 ⇒ x ≥ −2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "√((3 − 7)²) = ?",
      dung: 4,
      loiGiai: "√(A²) = |A| = |3 − 7| = |−4| = 4."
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
      dapAn: ["12", "25", "7", "144"],
      dung: 0,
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
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 4: Rút gọn căn ----------
  "lop9-c3-m4": [
    {
      kieu: "chon",
      cauHoi: "Đưa thừa số ra ngoài dấu căn: √18 = ?",
      dapAn: ["3√2", "9√2", "2√3", "6√3"],
      dung: 0,
      loiGiai: "√18 = √(9·2) = 3√2."
    },
    {
      kieu: "chon",
      cauHoi: "√12 + √27 = ?",
      dapAn: ["5√3", "√39", "6√3", "13√3"],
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
      dapAn: ["3√2", "√42", "7√2", "3"],
      dung: 0,
      loiGiai: "5√2 − 2√2 = 3√2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Rút gọn 2√3 + 5√3 − √3.",
      dapAn: ["6√3", "7√3", "8√3", "6"],
      dung: 0,
      loiGiai: "(2 + 5 − 1)√3 = 6√3."
    }
  ],
  // ---------- CHƯƠNG 3, MÀN 5: Trục căn thức ----------
  "lop9-c3-m5": [
    {
      kieu: "chon",
      cauHoi: "Trục căn thức ở mẫu: 1/√2 = ?",
      dapAn: ["√2/2", "√2", "2/√2", "1/2"],
      dung: 0,
      loiGiai: "Nhân cả tử và mẫu với √2: √2/2."
    },
    {
      kieu: "chon",
      cauHoi: "6/√3 = ?",
      dapAn: ["2√3", "2", "3√3", "6√3"],
      dung: 0,
      loiGiai: "6√3/3 = 2√3."
    },
    {
      kieu: "chon",
      cauHoi: "2/(√3 − 1) = ?",
      dapAn: ["√3 + 1", "√3 − 1", "(√3 + 1)/2", "2√3 + 2"],
      dung: 0,
      loiGiai: "Nhân liên hợp √3 + 1: 2(√3 + 1)/(3 − 1) = √3 + 1."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "4/√2 = ?",
      dapAn: ["2√2", "4√2", "√2", "2"],
      dung: 0,
      loiGiai: "Nhân cả tử và mẫu với √2: 4√2/2 = 2√2."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "1/(√5 + 2) = ?",
      dapAn: ["√5 − 2", "√5 + 2", "(√5 − 2)/9", "2 − √5"],
      dung: 0,
      loiGiai: "Nhân liên hợp √5 − 2: (√5 − 2)/(5 − 4) = √5 − 2."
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
      dapAn: ["2", "−2", "Không xác định", "±2"],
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
    }
  ],

  // ==================== CHƯƠNG 4: Hệ thức lượng trong tam giác vuông ====================

  // ---------- CHƯƠNG 4, MÀN 1: Đối, kề, huyền ----------
  "lop9-c4-m1": [
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5. sin B = ?",
      dapAn: ["4/5", "3/5", "3/4", "4/3"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" },
      loiGiai: "Cạnh đối góc B là AC = 4, cạnh huyền BC = 5 ⇒ 4/5."
    },
    {
      kieu: "chon",
      cauHoi: "Cùng tam giác trên, cos B = ?",
      dapAn: ["3/5", "4/5", "3/4", "5/3"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocB: "?" },
      loiGiai: "Cạnh kề góc B là AB = 3 ⇒ 3/5."
    },
    {
      kieu: "chon",
      cauHoi: "Cùng tam giác trên, tan C = ?",
      dapAn: ["3/4", "4/3", "3/5", "4/5"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocC: "?" },
      loiGiai: "Đối góc C là AB = 3, kề góc C là AC = 4 ⇒ 3/4."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cũng tam giác đó, sin C = ?",
      dapAn: ["3/5", "4/5", "3/4", "4/3"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "3", AC: "4", BC: "5", gocC: "?" },
      loiGiai: "Cạnh đối góc C là AB = 3, cạnh huyền BC = 5 ⇒ 3/5."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Trong tam giác vuông, tan của một góc nhọn bằng:",
      dapAn: ["cạnh đối chia cạnh kề", "cạnh kề chia cạnh đối", "cạnh đối chia cạnh huyền", "cạnh kề chia cạnh huyền"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "kề", AC: "đối", BC: "huyền", gocB: "α" },
      loiGiai: "tan α = đối/kề (\"tan đoàn kết\")."
    }
  ],
  // ---------- CHƯƠNG 4, MÀN 2: Góc đặc biệt ----------
  "lop9-c4-m2": [
    {
      kieu: "chon",
      cauHoi: "sin 30° = ?",
      dapAn: ["1/2", "√3/2", "√2/2", "1"],
      dung: 0,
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
      dapAn: ["√3/2", "1/2", "√3", "√2/2"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", gocB: "60°" },
      loiGiai: "Xem bảng giá trị đặc biệt."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "cos 60° = ?",
      dapAn: ["1/2", "√3/2", "√3", "0"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "1", BC: "2", gocB: "60°" },
      loiGiai: "cos 60° = sin 30° = 1/2 (hai góc phụ nhau)."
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
      dapAn: ["5√3", "5", "10√3", "5√2"],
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
    }
  ],
  // ---------- CHƯƠNG 4, MÀN 4: Tìm góc ----------
  "lop9-c4-m4": [
    {
      kieu: "chon",
      cauHoi: "Tam giác ABC vuông tại A, AB = √3, AC = 1. Số đo góc B là:",
      dapAn: ["30°", "60°", "45°", "90°"],
      dung: 0,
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
      dapAn: ["60°", "30°", "45°", "90°"],
      dung: 0,
      hinh: { loai: "tam-giac-vuong", AB: "1", BC: "2", gocB: "?" },
      loiGiai: "cos B = AB/BC = 1/2 ⇒ B = 60°."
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
    }
  ],

  // ==================== CHƯƠNG 5: Đường tròn ====================

  // ---------- CHƯƠNG 5, MÀN 1: Trong, trên hay ngoài ----------
  "lop9-c5-m1": [
    {
      kieu: "chon",
      cauHoi: "Cho đường tròn (O; 5 cm) và điểm M với OM = 3 cm. Điểm M nằm ở đâu?",
      dapAn: ["Bên trong đường tròn", "Trên đường tròn", "Bên ngoài đường tròn", "Trùng tâm O"],
      dung: 0,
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
      dapAn: ["Vô số", "1", "2", "4"],
      dung: 0,
      hinh: { loai: "duong-tron", truc: true },
      loiGiai: "Mọi đường thẳng đi qua tâm đều là trục đối xứng."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Cho (O; 3 cm), OM = 3 cm. Điểm M nằm ở đâu?",
      dapAn: ["Trên đường tròn", "Bên trong đường tròn", "Bên ngoài đường tròn", "Trùng tâm O"],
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
      dapAn: ["Cách đều tâm", "Song song với nhau", "Vuông góc với nhau", "Cắt nhau tại tâm"],
      dung: 0,
      loiGiai: "Hai dây bằng nhau thì cách đều tâm (và ngược lại)."
    }
  ],
  // ---------- CHƯƠNG 5, MÀN 3: Cắt bánh pizza ----------
  "lop9-c5-m3": [
    {
      kieu: "chon",
      cauHoi: "Độ dài cung 60° của đường tròn bán kính 6 cm là:",
      dapAn: ["2π cm", "π cm", "6π cm", "4π cm"],
      dung: 0,
      hinh: { loai: "hinh-quat", goc: 60, R: "6 cm", chiCung: true },
      loiGiai: "l = π·6·60/180 = 2π."
    },
    {
      kieu: "chon",
      cauHoi: "Diện tích hình quạt tròn 90°, bán kính 6 cm là:",
      dapAn: ["9π cm²", "18π cm²", "36π cm²", "3π cm²"],
      dung: 0,
      hinh: { loai: "hinh-quat", goc: 90, R: "6 cm" },
      loiGiai: "S = π·36·90/360 = 9π."
    },
    {
      kieu: "chon",
      cauHoi: "Diện tích hình vành khuyên giữa hai đường tròn đồng tâm bán kính 5 cm và 3 cm là:",
      dapAn: ["16π cm²", "4π cm²", "34π cm²", "2π cm²"],
      dung: 0,
      hinh: { loai: "vanh-khuyen", R: 5, r: 3 },
      loiGiai: "π(25 − 9) = 16π. Không phải π(5 − 3)² = 4π."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Chu vi đường tròn bán kính 5 cm là:",
      dapAn: ["10π cm", "5π cm", "25π cm", "20π cm"],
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
      dapAn: ["Vuông góc với bán kính OA", "Song song với OA", "Đi qua tâm O", "Cắt đường tròn tại 2 điểm"],
      dung: 0,
      hinh: { loai: "tiep-tuyen" },
      loiGiai: "Tiếp tuyến vuông góc với bán kính tại tiếp điểm."
    }
  ],
  // ---------- CHƯƠNG 5, MÀN 5: Hai đường tròn ----------
  "lop9-c5-m5": [
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 8 cm. Vị trí tương đối?",
      dapAn: ["Tiếp xúc ngoài", "Tiếp xúc trong", "Cắt nhau", "Ở ngoài nhau"],
      dung: 0,
      hinh: { loai: "hai-duong-tron", R: 5, r: 3, d: 8 },
      loiGiai: "d = 8 = R + r."
    },
    {
      kieu: "chon",
      cauHoi: "Hai đường tròn (O; 5 cm), (O'; 3 cm), OO' = 2 cm. Vị trí tương đối?",
      dapAn: ["Tiếp xúc trong", "Tiếp xúc ngoài", "Cắt nhau", "Đựng nhau"],
      dung: 0,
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
      dapAn: ["Ở ngoài nhau", "Cắt nhau", "Tiếp xúc ngoài", "Đựng nhau"],
      dung: 0,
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
      dapAn: ["(2; −4)", "(2; 4)", "(−2; 4)", "(−4; 2)"],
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
      dapAn: ["Phía dưới trục hoành, O là điểm cao nhất", "Phía trên trục hoành, O là điểm thấp nhất", "Bên phải trục tung", "Bên trái trục tung"],
      dung: 0,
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
    }
  ],
  // ---------- CHƯƠNG 6, MÀN 2: Phương trình khuyết ----------
  "lop9-c6-m2": [
    {
      kieu: "chon",
      cauHoi: "Giải phương trình x² − 9 = 0.",
      dapAn: ["x = 3", "x = 3; x = −3", "x = 9", "Vô nghiệm"],
      dung: 1,
      loiGiai: "x² = 9 ⇒ x = ±3."
    },
    {
      kieu: "chon",
      cauHoi: "Giải phương trình 2x² − 8x = 0.",
      dapAn: ["x = 0; x = 4", "x = 4", "x = 0; x = −4", "x = 2; x = −2"],
      dung: 0,
      loiGiai: "2x(x − 4) = 0."
    },
    {
      kieu: "chon",
      cauHoi: "Phương trình x² + 4 = 0 có bao nhiêu nghiệm?",
      dapAn: ["0", "1", "2", "Vô số"],
      dung: 0,
      loiGiai: "x² = −4 < 0, không có số nào bình phương bằng số âm."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Giải phương trình 3x² = 12.",
      dapAn: ["x = 2; x = −2", "x = 2", "x = 4; x = −4", "x = 4"],
      dung: 0,
      loiGiai: "x² = 4 ⇒ x = ±2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phương trình (x − 1)² = 9 có nghiệm dương là bao nhiêu?",
      dung: 4,
      loiGiai: "x − 1 = 3 hoặc x − 1 = −3 ⇒ x = 4 hoặc x = −2."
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
      dapAn: ["x = 2; x = 3", "x = −2; x = −3", "x = 1; x = 6", "Vô nghiệm"],
      dung: 0,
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
      dapAn: ["0", "1", "2", "Vô số"],
      dung: 0,
      loiGiai: "Δ = 1 − 4 = −3 < 0."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Tính Δ' của phương trình x² − 6x + 5 = 0.",
      dung: 4,
      loiGiai: "b' = −3 ⇒ Δ' = (−3)² − 1·5 = 4."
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
      dapAn: ["x = 1; x = 3/2", "x = −1; x = −3/2", "x = 1; x = 3", "x = 2; x = 3"],
      dung: 0,
      loiGiai: "a + b + c = 2 − 5 + 3 = 0 ⇒ x₁ = 1, x₂ = c/a = 3/2."
    },
    {
      kieu: "chon",
      cauHoi: "Nhẩm nghiệm phương trình x² + 6x + 5 = 0.",
      dapAn: ["x = −1; x = −5", "x = 1; x = 5", "x = 1; x = −5", "x = −1; x = 5"],
      dung: 0,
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
    }
  ],
  // ---------- CHƯƠNG 6, MÀN 5: Tổng tích và bài toán ----------
  "lop9-c6-m5": [
    {
      kieu: "chon",
      cauHoi: "Tìm hai số có tổng bằng 9 và tích bằng 20.",
      dapAn: ["4 và 5", "2 và 10", "3 và 6", "−4 và −5"],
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
      dapAn: ["3 và −2", "−3 và 2", "6 và −1", "2 và 3"],
      dung: 0,
      loiGiai: "Hai số là nghiệm của x² − x − 6 = 0 ⇒ x = 3, x = −2."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Một mảnh vườn hình vuông, mỗi cạnh mở rộng thêm 2 m thì diện tích là 64 m². Cạnh ban đầu dài bao nhiêu mét?",
      dung: 6,
      loiGiai: "(x + 2)² = 64 ⇒ x + 2 = 8 (cạnh dương) ⇒ x = 6."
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
      cauHoi: "Trong dãy trên, điểm nào có tần số lớn nhất?",
      dapAn: ["7", "8", "10", "4"],
      dung: 0,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "7 xuất hiện 4 lần, nhiều nhất. \"4\" là tần số, không phải điểm."
    },
    {
      kieu: "nhap",
      cauHoi: "Tổng các tần số trong bảng tần số của dãy trên bằng bao nhiêu?",
      dung: 10,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "Tổng tần số bằng cỡ mẫu N = 10."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Trong dãy trên, có bao nhiêu giá trị khác nhau?",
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
    }
  ],
  // ---------- CHƯƠNG 7, MÀN 2: Tần số tương đối ----------
  "lop9-c7-m2": [
    {
      kieu: "nhap",
      cauHoi: "Trong dãy điểm trên, tần số tương đối của điểm 8 là bao nhiêu %?",
      dung: 30,
      hinh: { loai: "day-so", so: [7, 8, 7, 9, 6, 7, 8, 10, 7, 8] },
      loiGiai: "3/10 · 100% = 30%."
    },
    {
      kieu: "chon",
      cauHoi: "Lớp 9A có 40 học sinh, 10 bạn thích bóng đá. Tần số tương đối của \"thích bóng đá\" là:",
      dapAn: ["25%", "10%", "40%", "4%"],
      dung: 0,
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
      dapAn: ["Tần số chia cho cỡ mẫu", "Cỡ mẫu chia cho tần số", "Tần số nhân cỡ mẫu", "Tần số trừ cỡ mẫu"],
      dung: 0,
      loiGiai: "f = n/N (thường đổi ra %)."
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
      cauHoi: "Theo biểu đồ quạt tròn trên, phần Toán ứng với góc ở tâm bao nhiêu độ?",
      dung: 144,
      hinh: { loai: "bieu-do-quat", nhan: ["Toán", "Văn", "Tiếng Anh"], so: [40, 25, 35] },
      loiGiai: "40% · 360° = 144°."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Theo biểu đồ cột trên, số bạn đọc 1 quyển nhiều hơn số bạn đọc 0 quyển là bao nhiêu?",
      dung: 3,
      hinh: { loai: "bieu-do-cot", nhan: ["0 quyển", "1 quyển", "2 quyển"], so: [2, 5, 3] },
      loiGiai: "5 − 2 = 3 bạn."
    }
  ],
  // ---------- CHƯƠNG 7, MÀN 4: Ghép nhóm ----------
  "lop9-c7-m4": [
    {
      kieu: "chon",
      cauHoi: "Chiều cao 150 cm thuộc nhóm nào?",
      dapAn: ["[150; 155)", "[145; 150)", "Cả hai nhóm", "Không thuộc nhóm nào"],
      dung: 0,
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
      cauHoi: "Theo biểu đồ trên, nhóm [140; 150) chiếm bao nhiêu % số bạn?",
      dung: 25,
      hinh: { loai: "bieu-do-cot", nhan: ["[140; 150)", "[150; 160)", "[160; 170)"], so: [5, 12, 3] },
      loiGiai: "5/20 · 100% = 25%."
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
      dapAn: ["4", "3", "2", "6"],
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
      dapAn: ["{S; N}", "{S}", "{S; N; SN}", "{1; 2}"],
      dung: 0,
      hinh: { loai: "dong-xu", so: 1 },
      loiGiai: "Chỉ có 2 kết quả: Sấp (S) hoặc Ngửa (N)."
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
    }
  ],
  // ---------- CHƯƠNG 8, MÀN 3: Tính xác suất ----------
  "lop9-c8-m3": [
    {
      kieu: "chon",
      cauHoi: "Gieo một xúc xắc. Xác suất ra mặt chẵn chấm là:",
      dapAn: ["1/2", "1/3", "1/6", "2"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "3/6 = 1/2."
    },
    {
      kieu: "chon",
      cauHoi: "Hộp có 3 bóng đỏ và 5 bóng xanh, lấy ngẫu nhiên 1 bóng. Xác suất lấy được bóng đỏ là:",
      dapAn: ["3/8", "3/5", "5/8", "1/3"],
      dung: 0,
      hinh: { loai: "hop-bong", do: 3, xanh: 5 },
      loiGiai: "n(Ω) = 8, n(A) = 3 ⇒ 3/8. Chia cho tổng số bóng, không chia cho số bóng xanh."
    },
    {
      kieu: "chon",
      cauHoi: "Rút một thẻ từ 20 thẻ đánh số 1 đến 20. Xác suất rút được số chia hết cho 5 là:",
      dapAn: ["1/5", "1/4", "5/20", "4/5"],
      dung: 0,
      hinh: { loai: "the", so: 20 },
      loiGiai: "4/20 = 1/5."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Gieo một xúc xắc. Xác suất ra mặt 6 chấm là:",
      dapAn: ["1/6", "1/2", "6", "1/3"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 1 },
      loiGiai: "Có 1 kết quả thuận lợi trong 6 kết quả ⇒ 1/6."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hộp có 4 bóng đỏ và 6 bóng vàng. Lấy ngẫu nhiên 1 bóng. Xác suất lấy được bóng vàng là:",
      dapAn: ["3/5", "2/5", "2/3", "1/6"],
      dung: 0,
      hinh: { loai: "hop-bong", do: 4, vang: 6 },
      loiGiai: "6/10 = 3/5."
    }
  ],
  // ---------- CHƯƠNG 8, MÀN 4: Hai bước ----------
  "lop9-c8-m4": [
    {
      kieu: "chon",
      cauHoi: "Tung hai đồng xu. Xác suất được một sấp, một ngửa là:",
      dapAn: ["1/2", "1/3", "1/4", "2/3"],
      dung: 0,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "Thuận lợi: SN, NS ⇒ 2/4 = 1/2."
    },
    {
      kieu: "chon",
      cauHoi: "Gieo hai xúc xắc. Xác suất tổng số chấm bằng 7 là:",
      dapAn: ["1/6", "7/36", "1/12", "1/2"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6/36 = 1/6."
    },
    {
      kieu: "chon",
      cauHoi: "Chọn ngẫu nhiên 2 bạn từ 3 bạn An, Bình, Chi để trực nhật. Xác suất An được chọn là:",
      dapAn: ["2/3", "1/3", "1/2", "1"],
      dung: 0,
      hinh: { loai: "the", nhan: ["An", "Bình", "Chi"] },
      loiGiai: "Ω = {An-Bình; An-Chi; Bình-Chi}, có An trong 2 cách ⇒ 2/3."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Gieo hai xúc xắc. Xác suất hai mặt có số chấm giống nhau là:",
      dapAn: ["1/6", "1/36", "1/12", "1/3"],
      dung: 0,
      hinh: { loai: "xuc-xac", so: 2 },
      loiGiai: "6 kết quả thuận lợi trong 36 ⇒ 6/36 = 1/6."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tung hai đồng xu. Xác suất cả hai đều sấp là:",
      dapAn: ["1/4", "1/2", "1/3", "3/4"],
      dung: 0,
      hinh: { loai: "dong-xu", so: 2 },
      loiGiai: "Chỉ có SS trong 4 kết quả SS, SN, NS, NN ⇒ 1/4."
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
      dapAn: ["40°", "80°", "160°", "100°"],
      dung: 0,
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
      dapAn: ["90°", "45°", "22,5°", "135°"],
      dung: 0,
      hinh: { loai: "goc-noi-tiep", goc: 45, nhanGoc: "45°", nhanCung: "?" },
      loiGiai: "Cung bị chắn gấp đôi góc nội tiếp: 2·45° = 90°."
    }
  ],
  // ---------- CHƯƠNG 9, MÀN 2: Ngoại tiếp, nội tiếp tam giác ----------
  "lop9-c9-m2": [
    {
      kieu: "chon",
      cauHoi: "Tâm đường tròn ngoại tiếp tam giác là giao điểm của ba đường nào?",
      dapAn: ["Trung trực", "Phân giác", "Trung tuyến", "Đường cao"],
      dung: 0,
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
      dapAn: ["√3 cm", "√3/2 cm", "3√3 cm", "3/2 cm"],
      dung: 0,
      hinh: { loai: "da-giac-deu", n: 3, canh: "3 cm", banKinh: "?" },
      loiGiai: "R = a√3/3 = 3√3/3 = √3."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Tâm đường tròn nội tiếp tam giác là giao điểm của ba đường nào?",
      dapAn: ["Phân giác", "Trung trực", "Trung tuyến", "Đường cao"],
      dung: 0,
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
      dapAn: ["Hình chữ nhật", "Hình thoi", "Hình bình hành", "Hình thang vuông"],
      dung: 0,
      loiGiai: "Hình chữ nhật có hai góc đối bằng 90° + 90° = 180°."
    },
    {
      kieu: "chon",
      cauHoi: "Hình vuông cạnh 2 cm. Bán kính đường tròn ngoại tiếp là:",
      dapAn: ["√2 cm", "2√2 cm", "1 cm", "2 cm"],
      dung: 0,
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
      dapAn: ["Không, vì A + C ≠ 180°", "Có, vì A + C < 180°", "Có, vì góc C vuông", "Không đủ dữ kiện"],
      dung: 0,
      loiGiai: "Tứ giác nội tiếp thì hai góc đối có tổng 180°. Ở đây 80° + 90° = 170° nên không nội tiếp."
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
      dapAn: ["Hình vuông", "Hình thoi", "Hình chữ nhật", "Tam giác vuông cân"],
      dung: 0,
      loiGiai: "Hình vuông có các cạnh bằng nhau và các góc bằng nhau. Hình thoi có góc không bằng nhau."
    },
    {
      // thêm
      kieu: "nhap",
      cauHoi: "Phép quay tâm O với góc dương nhỏ nhất bao nhiêu độ thì biến hình vuông tâm O thành chính nó?",
      dung: 90,
      hinh: { loai: "da-giac-deu", n: 4, quay: "?" },
      loiGiai: "360°/4 = 90°."
    }
  ],

  // ==================== CHƯƠNG 10: Một số hình khối trong thực tiễn ====================

  // ---------- CHƯƠNG 10, MÀN 1: Hình trụ ----------
  "lop9-c10-m1": [
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 3 cm, h = 5 cm. Diện tích xung quanh là:",
      dapAn: ["30π cm²", "15π cm²", "45π cm²", "48π cm²"],
      dung: 0,
      hinh: { loai: "tru", r: "3 cm", h: "5 cm" },
      loiGiai: "2π·3·5 = 30π."
    },
    {
      kieu: "chon",
      cauHoi: "Hình trụ có r = 3 cm, h = 5 cm. Thể tích là:",
      dapAn: ["45π cm³", "30π cm³", "15π cm³", "75π cm³"],
      dung: 0,
      hinh: { loai: "tru", r: "3 cm", h: "5 cm" },
      loiGiai: "π·9·5 = 45π."
    },
    {
      kieu: "chon",
      cauHoi: "Một lon hình trụ có đường kính đáy 4 cm, cao 10 cm. Thể tích là:",
      dapAn: ["40π cm³", "160π cm³", "80π cm³", "20π cm³"],
      dung: 0,
      hinh: { loai: "tru", d: "4 cm", h: "10 cm" },
      loiGiai: "r = 2 ⇒ V = π·4·10 = 40π. Lấy r = 4 sẽ ra 160π (sai)."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hình trụ có r = 2 cm, h = 3 cm. Diện tích toàn phần là:",
      dapAn: ["20π cm²", "12π cm²", "16π cm²", "10π cm²"],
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
      dapAn: ["15π cm²", "12π cm²", "30π cm²", "24π cm²"],
      dung: 0,
      hinh: { loai: "non", r: "3", l: "5" },
      loiGiai: "π·3·5 = 15π."
    },
    {
      kieu: "chon",
      cauHoi: "Hình nón có r = 3 cm, h = 4 cm. Thể tích là:",
      dapAn: ["12π cm³", "36π cm³", "15π cm³", "4π cm³"],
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
      dapAn: ["96π cm³", "288π cm³", "48π cm³", "60π cm³"],
      dung: 0,
      hinh: { loai: "non", r: "6", h: "8" },
      loiGiai: "V = (1/3)·π·36·8 = 96π. Quên 1/3 sẽ ra 288π."
    }
  ],
  // ---------- CHƯƠNG 10, MÀN 3: Hình cầu ----------
  "lop9-c10-m3": [
    {
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 3 cm. Diện tích mặt cầu là:",
      dapAn: ["36π cm²", "9π cm²", "12π cm²", "108π cm²"],
      dung: 0,
      hinh: { loai: "cau", R: "3 cm" },
      loiGiai: "4π·9 = 36π."
    },
    {
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 3 cm. Thể tích là:",
      dapAn: ["36π cm³", "27π cm³", "108π cm³", "12π cm³"],
      dung: 0,
      hinh: { loai: "cau", R: "3 cm" },
      loiGiai: "(4/3)·π·27 = 36π."
    },
    {
      kieu: "chon",
      cauHoi: "Quả bóng có đường kính 10 cm. Diện tích mặt cầu là:",
      dapAn: ["100π cm²", "400π cm²", "25π cm²", "40π cm²"],
      dung: 0,
      hinh: { loai: "cau", d: "10 cm" },
      loiGiai: "R = 5 ⇒ 4π·25 = 100π."
    },
    {
      // thêm
      kieu: "chon",
      cauHoi: "Hình cầu bán kính 6 cm. Thể tích là:",
      dapAn: ["288π cm³", "144π cm³", "216π cm³", "48π cm³"],
      dung: 0,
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
    }
  ]
};
