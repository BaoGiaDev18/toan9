// =========================================================
// ẢNH ĐỒ VẬT 3D DÙNG CHUNG CHO CÁC GAME
// Mỗi ảnh là một file webp nhỏ trong thư mục img/3d/. Để riêng từng file thì trình duyệt
// tải song song và lưu lại cho lần sau (trước đây ảnh nhúng thẳng vào file này nên rất nặng).
// Dùng: anh3D("vit") trả về thẻ <img class="anh-3d anh-vit">.
// =========================================================

// Tạo bằng Tripo AI (tripo3d.ai), chụp thành ảnh nền trong suốt. Muốn đổi hình nào thì thay ảnh đó.
var ANH_3D = {
 "ta": "img/3d/ta.webp",
 "dich": "img/3d/dich.webp",
 "trum": "img/3d/trum.webp",
 "tenlua": "img/3d/tenlua.webp",
 "xu": "img/3d/xu.webp",
 "da": "img/3d/da.webp",
 "cung": "img/3d/cung.webp",
 "chuot": "img/3d/chuot.webp",
 "bua": "img/3d/bua.webp",
 "bom": "img/3d/bom.webp",
 "phao_a": "img/3d/phao_a.webp",
 "dua": "img/3d/dua.webp",
 "cam": "img/3d/cam.webp",
 "tao": "img/3d/tao.webp",
 "kiwi": "img/3d/kiwi.webp",
 "bia": "img/3d/bia.webp",
 "xe": "img/3d/xe.webp",
 "dao": "img/3d/dao.webp",
 "voi": "img/3d/voi.webp",
 "bep": "img/3d/bep.webp",
 "vit": "img/3d/vit.webp",
 "bong0": "img/3d/bong0.webp",
 "bong1": "img/3d/bong1.webp",
 "bong2": "img/3d/bong2.webp",
 "bong3": "img/3d/bong3.webp"
};
function anh3D(ten, lop) {
  return '<img class="anh-3d anh-' + ten.replace("_", "-") + ' ' + (lop || "") + '" src="' + ANH_3D[ten] + '" alt="" draggable="false">';
}

// Tải trước tất cả ảnh ngay khi mở trang game, để lúc đồ vật xuất hiện là có hình luôn
Object.keys(ANH_3D).forEach(function (ten) {
  new Image().src = ANH_3D[ten];
});
