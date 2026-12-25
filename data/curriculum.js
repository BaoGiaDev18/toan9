// =========================================================
// CHƯƠNG TRÌNH HỌC: lớp → chương → màn
// Chỉ có DỮ LIỆU, không có code. Muốn thêm chương / màn / lớp thì sửa ở đây.
//
// Mỗi màn có:
//   id   : mã màn, dạng lop9-c1-m2 = Lớp 9, chương 1, màn 2 (không bao giờ đổi,
//          vì điểm của học sinh được lưu theo mã này)
//   ten  : tên màn hiện trên web
//   game : loại game dùng cho màn này (tên file trong thư mục games/)
//          null = chưa có game, web sẽ hiện "Sắp có"
//          Mỗi chương một game: c1 vit-vuot-cong, c2 ban-may-bay, c3 chem-can, c4 phao-thu,
//          c5 tiem-pizza, c6 ban-bong-bay, c7 thap-du-lieu, c8 dap-chuot, c9 mo-khoa, c10 rot-nuoc
// Câu hỏi của màn nằm trong data/questions/lop9.js, cùng mã id.
// =========================================================

var CURRICULUM = [
  {
    id: "lop9",
    ten: "Lớp 9",
    chuong: [
      {
        id: "lop9-c1",
        so: 1,
        ten: "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
        bieuTuong: "⚖️",
        man: [
          { id: "lop9-c1-m1", ten: "Nghiệm là gì?", game: "vit-vuot-cong" },
          { id: "lop9-c1-m2", ten: "Phương pháp thế", game: "vit-vuot-cong" },
          { id: "lop9-c1-m3", ten: "Cộng đại số", game: "vit-vuot-cong" },
          { id: "lop9-c1-m4", ten: "Giải toán bằng hệ", game: "vit-vuot-cong" }
        ]
      },
      {
        id: "lop9-c2",
        so: 2,
        ten: "Phương trình và bất phương trình bậc nhất một ẩn",
        bieuTuong: "📏",
        man: [
          { id: "lop9-c2-m1", ten: "Phương trình tích", game: "ban-may-bay" },
          { id: "lop9-c2-m2", ten: "Ẩn ở mẫu", game: "ban-may-bay" },
          { id: "lop9-c2-m3", ten: "Bất đẳng thức", game: "ban-may-bay" },
          { id: "lop9-c2-m4", ten: "Giải bất phương trình", game: "ban-may-bay" },
          { id: "lop9-c2-m5", ten: "Bất phương trình thực tế", game: "ban-may-bay" }
        ]
      },
      {
        id: "lop9-c3",
        so: 3,
        ten: "Căn bậc hai và căn bậc ba",
        bieuTuong: "√",
        man: [
          { id: "lop9-c3-m1", ten: "Khai phương", game: "chem-can" },
          { id: "lop9-c3-m2", ten: "Điều kiện và trị tuyệt đối", game: "chem-can" },
          { id: "lop9-c3-m3", ten: "Nhân chia căn", game: "chem-can" },
          { id: "lop9-c3-m4", ten: "Rút gọn căn", game: "chem-can" },
          { id: "lop9-c3-m5", ten: "Trục căn thức", game: "chem-can" },
          { id: "lop9-c3-m6", ten: "Căn bậc ba", game: "chem-can" }
        ]
      },
      {
        id: "lop9-c4",
        so: 4,
        ten: "Hệ thức lượng trong tam giác vuông",
        bieuTuong: "📐",
        man: [
          { id: "lop9-c4-m1", ten: "Đối, kề, huyền", game: "phao-thu" },
          { id: "lop9-c4-m2", ten: "Góc đặc biệt", game: "phao-thu" },
          { id: "lop9-c4-m3", ten: "Tìm cạnh", game: "phao-thu" },
          { id: "lop9-c4-m4", ten: "Tìm góc", game: "phao-thu" },
          { id: "lop9-c4-m5", ten: "Đo đạc thực tế", game: "phao-thu" }
        ]
      },
      {
        id: "lop9-c5",
        so: 5,
        ten: "Đường tròn",
        bieuTuong: "⭕",
        man: [
          { id: "lop9-c5-m1", ten: "Trong, trên hay ngoài", game: "tiem-pizza" },
          { id: "lop9-c5-m2", ten: "Cung và dây", game: "tiem-pizza" },
          { id: "lop9-c5-m3", ten: "Cắt bánh pizza", game: "tiem-pizza" },
          { id: "lop9-c5-m4", ten: "Tiếp tuyến", game: "tiem-pizza" },
          { id: "lop9-c5-m5", ten: "Hai đường tròn", game: "tiem-pizza" }
        ]
      },
      {
        id: "lop9-c6",
        so: 6,
        ten: "Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn",
        bieuTuong: "📈",
        man: [
          { id: "lop9-c6-m1", ten: "Parabol", game: "ban-bong-bay" },
          { id: "lop9-c6-m2", ten: "Phương trình khuyết", game: "ban-bong-bay" },
          { id: "lop9-c6-m3", ten: "Công thức nghiệm", game: "ban-bong-bay" },
          { id: "lop9-c6-m4", ten: "Định lí Viète", game: "ban-bong-bay" },
          { id: "lop9-c6-m5", ten: "Tổng tích và bài toán", game: "ban-bong-bay" }
        ]
      },
      {
        id: "lop9-c7",
        so: 7,
        ten: "Tần số và tần số tương đối",
        bieuTuong: "📊",
        man: [
          { id: "lop9-c7-m1", ten: "Đếm tần số", game: "thap-du-lieu" },
          { id: "lop9-c7-m2", ten: "Tần số tương đối", game: "thap-du-lieu" },
          { id: "lop9-c7-m3", ten: "Đọc biểu đồ", game: "thap-du-lieu" },
          { id: "lop9-c7-m4", ten: "Ghép nhóm", game: "thap-du-lieu" }
        ]
      },
      {
        id: "lop9-c8",
        so: 8,
        ten: "Xác suất của biến cố trong một số mô hình xác suất đơn giản",
        bieuTuong: "🎲",
        man: [
          { id: "lop9-c8-m1", ten: "Không gian mẫu", game: "dap-chuot" },
          { id: "lop9-c8-m2", ten: "Kết quả thuận lợi", game: "dap-chuot" },
          { id: "lop9-c8-m3", ten: "Tính xác suất", game: "dap-chuot" },
          { id: "lop9-c8-m4", ten: "Hai bước", game: "dap-chuot" }
        ]
      },
      {
        id: "lop9-c9",
        so: 9,
        ten: "Đường tròn ngoại tiếp và đường tròn nội tiếp",
        bieuTuong: "🎯",
        man: [
          { id: "lop9-c9-m1", ten: "Góc nội tiếp", game: "mo-khoa" },
          { id: "lop9-c9-m2", ten: "Ngoại tiếp, nội tiếp tam giác", game: "mo-khoa" },
          { id: "lop9-c9-m3", ten: "Tứ giác nội tiếp", game: "mo-khoa" },
          { id: "lop9-c9-m4", ten: "Đa giác đều và phép quay", game: "mo-khoa" }
        ]
      },
      {
        id: "lop9-c10",
        so: 10,
        ten: "Một số hình khối trong thực tiễn",
        bieuTuong: "🥫",
        man: [
          { id: "lop9-c10-m1", ten: "Hình trụ", game: "rot-nuoc" },
          { id: "lop9-c10-m2", ten: "Hình nón", game: "rot-nuoc" },
          { id: "lop9-c10-m3", ten: "Hình cầu", game: "rot-nuoc" },
          { id: "lop9-c10-m4", ten: "Đổ nước vào bình", game: "rot-nuoc" }
        ]
      }
    ]
  }
  // Sau này thêm lớp 8: { id: "lop8", ten: "Lớp 8", chuong: [ ... ] }
];
