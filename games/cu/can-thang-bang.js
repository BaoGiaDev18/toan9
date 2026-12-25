// =========================================================
// GAME "CÂN THĂNG BẰNG" (Chương 1: hệ hai phương trình bậc nhất hai ẩn)
//
// Ý tưởng: đĩa trái có hộp x và hộp y, đĩa phải là quả nặng.
// Lúc đầu cân bị lệch. Trả lời ĐÚNG thì cân thăng bằng, SAI thì cân lắc mạnh.
//
// Cách dùng (trong game.html):
//   batDauCanThangBang(thongTin, danhSachCau, khung, khiXong)
//     thongTin    : { chuong, man, viTri } lấy từ hàm timMan()
//     danhSachCau : mảng câu hỏi trong data/questions/lop9.js
//     khung       : thẻ HTML để vẽ game vào
//     khiXong     : hàm gọi khi chơi hết câu, nhận (soCauDung, tongSoCau)
// Phần hỏi đáp (câu hỏi, ô đáp án, lời giải) nằm ở js/hoi-dap.js.
// File này chỉ lo cái cân.
// =========================================================

// Hình cái cân vẽ bằng SVG. Phần trong <g id="don-can"> là đòn cân, sẽ xoay được.
var HINH_CAI_CAN =
  '<svg class="cai-can nghieng" id="cai-can" viewBox="0 0 300 175" role="img" aria-label="Cái cân">' +
    // chân đế và cột
    '<rect x="100" y="158" width="100" height="12" rx="6" fill="#7D6B70"/>' +
    '<rect x="144" y="50" width="12" height="110" rx="4" fill="#7D6B70"/>' +
    '<g id="don-can">' +
      // thanh ngang
      '<rect x="30" y="46" width="240" height="8" rx="4" fill="#3A3036"/>' +
      // dây treo và đĩa bên trái
      '<line x1="50" y1="50" x2="22" y2="110" stroke="#7D6B70" stroke-width="2"/>' +
      '<line x1="50" y1="50" x2="78" y2="110" stroke="#7D6B70" stroke-width="2"/>' +
      '<path d="M14,110 Q50,135 86,110 Z" fill="#F6EAE4" stroke="#7D6B70" stroke-width="2"/>' +
      // hộp x (xanh) và hộp y (cam) trên đĩa trái
      '<rect x="26" y="84" width="22" height="24" rx="4" fill="#3B5BFD"/>' +
      '<text x="37" y="101" text-anchor="middle" fill="#fff" font-weight="800" font-size="15">x</text>' +
      '<rect x="52" y="84" width="22" height="24" rx="4" fill="#FF8A00"/>' +
      '<text x="63" y="101" text-anchor="middle" fill="#3A3036" font-weight="800" font-size="15">y</text>' +
      // dây treo và đĩa bên phải
      '<line x1="250" y1="50" x2="222" y2="110" stroke="#7D6B70" stroke-width="2"/>' +
      '<line x1="250" y1="50" x2="278" y2="110" stroke="#7D6B70" stroke-width="2"/>' +
      '<path d="M214,110 Q250,135 286,110 Z" fill="#F6EAE4" stroke="#7D6B70" stroke-width="2"/>' +
      // ba quả nặng bên phải
      '<path d="M228,108 L232,92 L244,92 L248,108 Z" fill="#3A3036"/>' +
      '<path d="M252,108 L256,92 L268,92 L272,108 Z" fill="#3A3036"/>' +
      '<path d="M240,92 L244,78 L256,78 L260,92 Z" fill="#3A3036"/>' +
      // trục xoay ở giữa
      '<circle cx="150" cy="50" r="9" fill="#FFC531" stroke="#3A3036" stroke-width="2"/>' +
    '</g>' +
  '</svg>';

function batDauCanThangBang(thongTin, danhSachCau, khung, khiXong) {
  chayBoCauHoi(thongTin, danhSachCau, khung, khiXong, {
    canh: HINH_CAI_CAN,
    chuDung: "Chính xác! Cân đã thăng bằng ⚖️",
    chuSai: "Chưa đúng, cân vẫn lệch.",

    // Câu mới: cân lệch trở lại
    khiHienCau: function () {
      datTrangThaiCan("nghieng");
    },

    // Đúng thì cân thăng bằng, sai thì cân lắc mạnh
    khiTraLoi: function (dung) {
      datTrangThaiCan(dung ? "thang-bang" : "lac");
    }
  });

  // Đổi trạng thái cân: "nghieng" (lệch), "thang-bang", hoặc "lac" (lắc mạnh rồi lệch lại)
  function datTrangThaiCan(trangThai) {
    var caiCan = document.getElementById("cai-can");
    caiCan.classList.remove("nghieng", "thang-bang", "lac");
    void caiCan.offsetWidth;   // mẹo nhỏ để hiệu ứng chạy lại từ đầu
    caiCan.classList.add(trangThai);
  }
}
