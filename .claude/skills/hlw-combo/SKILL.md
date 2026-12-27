---
name: hlw-combo
description: Thêm, sửa, cân bằng hoặc kiểm tra combo và đòn đánh của võ sĩ trong HLW Fighter. Dùng khi người dùng muốn thêm combo, đổi sát thương/máu, chỉnh độ mượt khi nối đòn, thêm võ sĩ, hoặc trước khi merge thay đổi trong js/luat/ hoặc js/vo-si/.
---

# Combo của HLW Fighter

## Dữ liệu nằm ở đâu
Mỗi võ sĩ một file `js/vo-si/<tên>.js`; hàm dùng chung (`st`, `air`, `fin`, `UP`, `END`) ở `js/vo-si/_chung.js`; đòn cơ bản ở `js/luat/so-lieu.js`, luật ở các file còn lại trong `js/luat/`:
- `donNoi`: các đòn nối. `st(dáng, khởi động, hiệu lực, hồi, hộp đánh, sát thương, choáng, đẩy, thêm)`.
  - `nx: { P: 'a2', K: 'b2' }`: bấm Đấm/Đá khi đòn này vừa trúng thì ra đòn nào.
  - `UP(nx)`: đòn hất tung. `air(dáng, khởi động, nx)`: đòn đánh trên không. `fin(dáng)` và `END`: đòn kết, không nối tiếp được.
- `combo`: danh sách `[tên, phím, đòn mang tên]` cho tab Combo và bảng tạm dừng. Phím: `P` Đấm, `K` Đá, `S` Chiêu, `D` Ngồi + Chiêu, `X` Siêu.
- Dáng mới: thêm vào `P` trong `js/ve-chung/dang.js` (thế lấy đà khai báo ở `pre` trong `poseOf`); bản 3D dùng chung.

## Quy tắc phải giữ
- `nx` không được tạo vòng lặp. Mỗi combo chỉ hất tung một lần (`jg`), tối đa 20 đòn.
- `js/luat/` phải tất định: chỉ + - * /, không `Math.random`, không đụng DOM. Trường mới của người chơi phải khai báo trong `player()`.
- Đổi luật trong `js/luat/`, hoặc `chiSo`, `donNoi`, `combo` của võ sĩ, thì tăng `PRE` trong `js/luat/net.js` (bản cũ và mới không được vào chung phòng). Đổi file js/css nào cũng tăng `?v=` trong `index.html`.
- Thêm hơn 6 combo một người thì thêm `c6`... vào `TABS` trong `js/giao-dien/ho-so.js`; `Info.move` chỉ nhận tối đa `c9`.

## Các bước
1. Sửa `donNoi` và `combo` trong file võ sĩ.
2. Chạy `node .claude/skills/hlw-combo/scripts/check.js` (khoảng 15 giây). Chạy riêng một phần: thêm `combo`, `timing`, `do` (luật đỡ, gỡ quật, nhảy) hoặc `net`.
3. Đạt khi: không có `RƠI`, timing đủ hết, net `khớp`, tỉ lệ thắng 40–60%. Lệch thì chỉnh sát thương trước, rồi mới tới `hp`.
4. Mở game xem hình: Thông tin võ sĩ → Combo.
5. Cập nhật mục "Hiện trạng" và "Nhật ký" trong `CLAUDE.md`.
