# Thư viện để sẵn trong web

Các thư viện này được chép từ npm vào đây, để web không phụ thuộc CDN bên ngoài
(mạng trường học hay chặn jsdelivr, unpkg, gstatic, Google Fonts). Không sửa các file này.

| Thư mục / file | Thư viện | Phiên bản | Giấy phép |
| --- | --- | --- | --- |
| `firebase/` | Firebase JS SDK (bản compat: app, auth, firestore) | 13.5.1 | Apache-2.0 |
| `katex/` | KaTeX (chỉ giữ font .woff2) | 0.16.11 | MIT (`katex/LICENSE`) |
| `three/` | three.js (bản .min) | 0.184.0 | MIT (`three/LICENSE`) |
| `confetti.browser.js` | canvas-confetti | 1.9.3 | ISC |
| `phong-chu/` | Phông Lexend và Be Vietnam Pro (@fontsource, chỉ Latin + tiếng Việt) | 6.0.1 | OFL-1.1 |

Muốn nâng phiên bản: `npm pack <ten>@<phien-ban>`, giải nén, chép đúng các file trên vào đây,
rồi đổi số phiên bản trong bảng này.
