# HLW Fighter

Game đối kháng 3D chạy trên trình duyệt, không cần build. Chủ dự án dùng tiếng Việt; chữ trong game, chú thích và commit đều viết tiếng Việt.

- Bản online: https://tomoichoi.github.io/hlw-fighter/ (GitHub Pages tự cập nhật từ `main`)
- Chạy thử: `python -m http.server 8417 --bind 127.0.0.1` rồi mở http://127.0.0.1:8417/
- Kiểm tra luật đánh: `node .claude/skills/hlw-combo/scripts/check.js`
- Làm việc với combo, đòn đánh, cân bằng: dùng skill `hlw-combo`

## Các file
| File | Việc |
|---|---|
| `js/sim.js` | Luật đánh, chỉ số võ sĩ, đòn, combo. Phải tất định vì online chạy rollback |
| `js/ai.js` | Máy chơi |
| `js/net.js` | Online: rollback và phòng PeerJS |
| `js/render.js` | Dáng đánh, HUD, bộ vẽ 2D dự phòng |
| `js/render3d.js` | Bộ vẽ 3D (Three.js) |
| `js/info.js` | Hồ sơ võ sĩ, diễn thử chiêu và combo |
| `js/main.js` | Menu, phím, vòng lặp |

## Nhớ khi sửa
- Đổi luật trong `sim.js` → tăng `PRE` trong `js/net.js`.
- Đổi js/css → tăng `?v=` trong `index.html`.

## Hiện trạng
- 10 võ sĩ, mỗi người 6 combo (3 ngắn, 3 dài đánh trên không). Phòng online `v6`, file `?v=8`.
- Trang phục (`SKINS`) và ăn mừng (`WIN`) khai báo ở `js/render.js`, chỉ là phần hình nên không cần tăng `PRE`.
- Tỉ lệ thắng máy đấu máy lần đo gần nhất: Đá Xay 54, Vịt 54, Nhật Minh 50, Nam Tuấn 43, Moon 47, Tiến Đào 46, Linh Đậu 48, Pe 53, Urin 53, Dền 51 (%).

## Còn phải làm
- [ ] Đánh thử bằng tay để kiểm tra cảm giác nối đòn
- [ ] Thử online giữa hai máy thật
- [ ] Nhật Minh khắc Moon (thắng khoảng 69%) nhưng kỵ Tiến Đào (khoảng 32%), theo dõi thêm
- [ ] Nam Tuấn và Linh Đậu đang thấp nhất (43%), theo dõi thêm

## Nhật ký
- 2026-12-25: Xuống dòng lại toàn bộ js cho dễ đọc, thêm bảng chú giải tên viết tắt ở đầu `sim.js`. Luật đánh không đổi.
- 2026-12-25: Thêm Urin (ném quà, gài bẫy) và Dền (ném gối, trùm chăn). Mỗi võ sĩ có 3 trang phục (gốc, ở nhà, Noel) và màn ăn mừng riêng khi thắng.
- 2026-12-24: Buff Nhật Minh 1040 → 1090 máu, tỉ lệ thắng khoảng 43% → 49%.
- 2026-12-24: Combo dài (PR #2): 24 combo 6–8 nút, hàng đợi phím, Vịt 960 → 910 máu.
- 2026-12-24: Combo riêng (PR #1): 24 combo ngắn, nối đòn mượt hơn, Linh Đậu 1050 → 1130 máu. Kèm chiêu độc nhất và hồ sơ võ sĩ 3D.
