// =========================================================
// TIẾN ĐỘ HỌC SINH (lưu tạm trong localStorage của trình duyệt)
// Khi đã đăng nhập, js/tai-khoan.js gửi thêm một bản sao lên Firestore.
//
// Dữ liệu lưu có dạng:
// {
//   "lop9-c1-m1": { diemCaoNhat: 50, sao: 2, daQua: true },
//   "lop9-c1-m2": { diemCaoNhat: 20, sao: 0, daQua: false }
// }
// =========================================================

var KHOA_LUU = "toan9-tien-do";   // tên "ngăn kéo" trong localStorage
var DIEM_MOI_CAP = 100;           // cứ 100 điểm thì lên 1 cấp

// Đọc tiến độ. Chưa có gì thì trả về object rỗng {}
function docTienDo() {
  try {
    var chu = localStorage.getItem(KHOA_LUU);
    if (chu) return JSON.parse(chu);
  } catch (loi) {
    console.log("Không đọc được tiến độ:", loi);
  }
  return {};
}

// Lưu tiến độ
function luuTienDo(tienDo) {
  try {
    localStorage.setItem(KHOA_LUU, JSON.stringify(tienDo));
  } catch (loi) {
    console.log("Không lưu được tiến độ:", loi);
  }
}

// Ghi kết quả một lần chơi. Chỉ giữ điểm và sao CAO NHẤT.
// Trả về số điểm tăng thêm so với lần tốt nhất trước đó (để hiện "+XP").
function ghiKetQua(idMan, diem, sao) {
  var tienDo = docTienDo();
  var cu = tienDo[idMan] || { diemCaoNhat: 0, sao: 0, daQua: false };
  var tangThem = Math.max(0, diem - cu.diemCaoNhat);

  tienDo[idMan] = {
    diemCaoNhat: Math.max(cu.diemCaoNhat, diem),
    sao: Math.max(cu.sao, sao),
    daQua: cu.daQua || sao >= 1
  };
  luuTienDo(tienDo);
  // Đã đăng nhập thì gửi điểm lên Firestore (hàm này ở js/tai-khoan.js)
  if (typeof guiTienDoLenMay === "function") guiTienDoLenMay();
  return tangThem;
}

// Tổng điểm = cộng điểm cao nhất của mọi màn (trên Firestore là tongDiem)
function tinhTongDiem() {
  var tienDo = docTienDo();
  var tong = 0;
  for (var id in tienDo) tong += tienDo[id].diemCaoNhat;
  return tong;
}

function tinhTongSao() {
  var tienDo = docTienDo();
  var tong = 0;
  for (var id in tienDo) tong += tienDo[id].sao;
  return tong;
}

// Cấp độ: 0-99 điểm là cấp 1, 100-199 là cấp 2, ...
function tinhCap(tongDiem) {
  return Math.floor(tongDiem / DIEM_MOI_CAP) + 1;
}

// ---------- Tìm dữ liệu trong CURRICULUM (data/curriculum.js) ----------

// Lấy lớp đang học. Hiện chỉ có Lớp 9 nên lấy lớp đầu tiên.
function layLop() {
  return CURRICULUM[0];
}

function timChuong(idChuong) {
  var lop = layLop();
  for (var i = 0; i < lop.chuong.length; i++) {
    if (lop.chuong[i].id === idChuong) return lop.chuong[i];
  }
  return null;
}

// Tìm màn theo id. Trả về { chuong, man, viTri } hoặc null
function timMan(idMan) {
  var lop = layLop();
  for (var i = 0; i < lop.chuong.length; i++) {
    var chuong = lop.chuong[i];
    for (var j = 0; j < chuong.man.length; j++) {
      if (chuong.man[j].id === idMan) {
        return { chuong: chuong, man: chuong.man[j], viTri: j };
      }
    }
  }
  return null;
}

// Màn đã mở chưa? Màn đầu của chương luôn mở; màn sau mở khi đã qua màn trước.
function daMoKhoa(chuong, viTri) {
  if (viTri === 0) return true;
  var tienDo = docTienDo();
  var manTruoc = chuong.man[viTri - 1];
  return Boolean(tienDo[manTruoc.id] && tienDo[manTruoc.id].daQua);
}

// Đếm số màn đã qua trong một chương
function demManDaQua(chuong) {
  var tienDo = docTienDo();
  var dem = 0;
  chuong.man.forEach(function (man) {
    if (tienDo[man.id] && tienDo[man.id].daQua) dem++;
  });
  return dem;
}

// Màn nên chơi tiếp: màn đầu tiên đã mở, có game, mà chưa qua
function timManChoiTiep() {
  var lop = layLop();
  var tienDo = docTienDo();
  var manDauTien = null;
  for (var i = 0; i < lop.chuong.length; i++) {
    var chuong = lop.chuong[i];
    for (var j = 0; j < chuong.man.length; j++) {
      var man = chuong.man[j];
      if (!man.game) continue;                 // chưa có game thì bỏ qua
      if (!manDauTien) manDauTien = man;
      var daQua = tienDo[man.id] && tienDo[man.id].daQua;
      if (!daQua && daMoKhoa(chuong, j)) return man;
    }
  }
  return manDauTien;   // qua hết rồi thì chơi lại màn đầu
}
