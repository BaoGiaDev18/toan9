// KIỂM TRA LUẬT FIRESTORE (firestore.rules) trên Firestore giả lập, không đụng tới dữ liệu thật.
// Chạy: npm run test:luat   (cần Java; lần đầu tải bộ giả lập khoảng 60 MB)
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import fs from "fs";

const env = await initializeTestEnvironment({
  projectId: "demo-toan9",
  firestore: { rules: fs.readFileSync(new URL("../firestore.rules", import.meta.url), "utf8"), host: "127.0.0.1", port: 8089 }
});
const MAN = ["lop9-c1-m1", "lop9-c1-m2", "lop9-c1-m3", "lop9-c1-m4", "lop9-c2-m1"];
const tienDo = (n) => Object.fromEntries(MAN.slice(0, n).map((k) => [k, { diemCaoNhat: 50, sao: 3, daQua: true }]));
const duLieu = (diem, n, them = {}) => ({ tenHienThi: "Bảo", tongDiem: diem, tongSao: Math.min(3 * n, 3), soManQua: Math.min(n, 1),
  tienDo: tienDo(n), capNhat: serverTimestamp(), ...them });
const db = (uid) => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();

let sai = 0;
async function thu(moTa, viec, phaiDuoc) {
  try { await (phaiDuoc ? assertSucceeds : assertFails)(viec); console.log("  ✓ " + moTa); }
  catch (e) { sai++; console.log("  ✗ " + moTa + " (" + (phaiDuoc ? "bị chặn" : "lọt qua") + ")"); }
}

await thu("Tạo tài khoản hợp lệ", setDoc(doc(db("u1"), "users/u1"), duLieu(50, 1)), true);
await thu("Ghi vào tài khoản người khác", setDoc(doc(db("u1"), "users/u2"), duLieu(50, 1)), false);
await thu("Khách chưa đăng nhập ghi", setDoc(doc(db(null), "users/u3"), duLieu(10, 1)), false);
await thu("Ai cũng đọc được (bảng xếp hạng)", getDoc(doc(db(null), "users/u1")), true);
await thu("Chơi thêm một màn (+60 điểm)", setDoc(doc(db("u1"), "users/u1"), duLieu(110, 2)), true);
await thu("Tăng 200 điểm ngay lập tức", setDoc(doc(db("u1"), "users/u1"), duLieu(240, 4)), false);
await thu("Đổi tên (điểm giữ nguyên)", setDoc(doc(db("u1"), "users/u1"), duLieu(110, 2, { tenHienThi: "Bảo 9A1" })), true);
await thu("Màn giả trong tienDo", setDoc(doc(db("u1"), "users/u1"), duLieu(110, 2, { tienDo: { ...tienDo(2), hack: { diemCaoNhat: 1 } } })), false);
await thu("Điểm vượt 60 × số màn", setDoc(doc(db("u1"), "users/u1"), duLieu(130, 2)), false);
await thu("Tạo mới với 9999 điểm", setDoc(doc(db("u4"), "users/u4"), duLieu(9999, 5)), false);
await thu("Thêm trường lạ", setDoc(doc(db("u1"), "users/u1"), duLieu(110, 2, { laAdmin: true })), false);
await thu("Xóa tài khoản", env.authenticatedContext("u1").firestore().doc("users/u1").delete(), false);
// Lần lưu trước cách đây 10 phút: được tăng nhiều (gộp điểm chơi lúc chưa đăng nhập)
await env.withSecurityRulesDisabled(async (c) => {
  await setDoc(doc(c.firestore(), "users/u5"), { ...duLieu(0, 0), capNhat: Timestamp.fromMillis(Date.now() - 600000) });
});
await thu("Gộp 250 điểm sau 10 phút", setDoc(doc(db("u5"), "users/u5"), duLieu(250, 5)), true);

await env.cleanup();
console.log((sai === 0 ? "✓ " : "✗ ") + "Luật Firestore: " + sai + " sai");
process.exit(sai === 0 ? 0 : 1);
