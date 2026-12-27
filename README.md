# 🎃 Kẹo Hay Đòn

Game đối kháng 3D chạy ngay trên trình duyệt, không cần cài đặt hay build. Gửi link là đánh nhau được liền.

**▶ Chơi ngay:** https://tomoichoi.github.io/hlw-fighter/ (GitHub Pages, tự cập nhật từ nhánh `main`)

## Chế độ chơi
- 🌐 **Chơi online với bạn**: tạo phòng, chép link mời, hai bên bấm sẵn sàng. Mạng dùng PeerJS với rollback netcode.
- 🏯 **Đi ải**: ba phần cốt truyện, mỗi phần 10 ải khó dần, cuối phần là trùm. Chấm sao và lưu tiến độ riêng cho từng võ sĩ.
- 🤖 **Đấu máy**: ba mức Dễ, Vừa, Khó.
- 🎰 **Gacha bựa**: đánh trận kiếm kẹo, quay dép tổ ong, nồi cơm điện, bồn cầu đội đầu… Không dùng tiền thật, không tăng sức mạnh.
- 🏅 **Thành tựu**: 11 mốc (đỡ chuẩn, combo dài, phá đảo…), thưởng kẹo, một số mở danh hiệu.
- 👥 **2 người chung máy**
- 🥊 **Luyện tập**
- 📖 **Thông tin võ sĩ**: hồ sơ 3D, diễn thử chiêu và combo.
- 4 sân: Căn bếp, Sân thượng, Nghĩa địa và Hang rồng lửa.
- Chơi được trên điện thoại (có nút cảm ứng).

## Võ sĩ
| Võ sĩ | Phong cách |
|---|---|
| Đá Xay | Đô vật, chậm mà trâu |
| Vịt | Bí ẩn, lướt xuyên người |
| Nhật Minh | Tốc độ, nhảy cao |
| Nam Tuấn | Đánh xa, khoa học |
| Mon | Cân bằng, dễ chơi |
| Tiến Đào | Tầm xa, đánh bật đạn |
| Linh Đậu | Áp sát, combo dồn dập |
| Pe | Kiểm soát khoảng cách |
| Urin | Ném quà, gài bẫy |
| Dền | Ngái ngủ, phá thế thủ |
| Cô Bảy | Bán trà đá, giữ khoảng cách |
| Tèo | Shipper, tốc độ, áp sát |
| Bà Tư | Cụ bà dưỡng sinh, quạt giấy, phản đòn |
| Bác Gang | Đầu bếp chậm mà chắc, đánh bật đạn |
| Ping | Game thủ nhanh, gài bẫy |

Mỗi người có 6 chiêu, trong đó 2 chiêu Siêu, và 6 combo riêng (3 ngắn, 3 dài đánh trên không), vài trang phục để chọn, 10 người đầu có thêm một bộ hoá trang nhân vật One Piece (Nam Tuấn có thêm Hoodie Bách Khoa, Mon có thêm Băng Thần, Tiến Đào có thêm Long Thần, Vịt có thêm Tử Thần và Vịt Vàng huyền thoại) và màn ăn mừng riêng khi thắng.

## Phím điều khiển
| Việc | Người chơi 1 | Người chơi 2 |
|---|---|---|
| Di chuyển / nhảy / ngồi | `A` `D` / `W` / `S` | `←` `→` / `↑` / `↓` |
| Đấm | `J` | `1` (phím số bên phải) |
| Đá | `K` | `2` |
| Chiêu | `L` | `3` |
| Siêu | `I` | `5` |

Đổi phím ở **Cài đặt phím** trên trang chủ hoặc trong bảng tạm dừng, bộ phím được lưu trên máy.

Trên điện thoại chơi được cả khi cầm ngang lẫn cầm dọc. Vào **Chỉnh nút bấm** để kéo nút, đổi cỡ và độ rõ.

`Esc` để tạm dừng. Ngồi + Chiêu cho chiêu độc nhất, Tiến + Chiêu và Nhảy + Chiêu cho hai chiêu nữa, Ngồi + Siêu cho siêu chiêu thứ hai. Đòn nối bằng cách bấm Đấm/Đá khi đòn trước vừa trúng.

## Chạy trên máy
```
python -m http.server 8417 --bind 127.0.0.1
```
Rồi mở http://127.0.0.1:8417/

Kiểm tra luật đánh (không có `RƠI`, timing đủ, net `khớp`, tỉ lệ thắng 40–60%):
```
node .claude/skills/hlw-combo/scripts/check.js
```

## Cấu trúc
Xếp theo việc. Luồng chạy: `vo-si` (dữ liệu) → `luat` (tính trận) → `ve-2d`/`ve-3d` (vẽ); `giao-dien` và `main.js` điều khiển.

| File | Việc |
|---|---|
| `index.html` | Trang chính |
| `js/vo-si/<tên>.js` | Mọi dữ liệu của một võ sĩ: chỉ số, chiêu, đòn nối, combo, mô tả, trang phục, ăn mừng |
| `js/vo-si/_chung.js` | Hàm dùng chung cho các file võ sĩ |
| `js/luat/` | Luật đánh, phải tất định vì online chạy rollback: `so-lieu.js` (số chỉnh, đòn cơ bản, **bảng chú giải tên viết tắt**), `trang-thai.js`, `ra-don.js`, `va-cham.js`, `di-chuyen.js`, `sim.js` (một khung hình, xuất `G.Sim`). Dùng chung `G.Luat` |
| `js/luat/ai.js` | Máy chơi |
| `js/luat/net.js` | Online: rollback và phòng PeerJS |
| `js/giao-dien/tai-sau.js` | Tải sau cốt truyện (`cot-truyen-3.js`, `cot-truyen.js`), máy gacha (`gacha.js`) và cảnh mở quà (`ve-3d/mo-qua.js`) khi người chơi mở tới. `keo.js` giữ kẹo và đồ đang đeo, có ngay từ đầu |
| `css/` | Giao diện, chia theo màn. Thứ tự `<link>` trong `index.html` quyết định đè nhau; `dien-thoai.css` luôn cuối |
| `js/du-lieu/do-bua.js` | Danh sách đồ gacha, tỉ lệ từng bậc. Khối 3D của đồ đội đầu ở `js/ve-3d/do-bua.js`; cảnh mở quà 3D ở `js/ve-3d/mo-qua.js` (`CANH`, cùng thứ tự với `KICH`); máy quay, lời thoại mở quà (`KICH`), kẹo, kho đồ ở `js/giao-dien/gacha.js` |
| `js/ve-chung/` | `dang.js` (dáng đánh, ăn mừng) và `hud.js` (thanh máu, đồng hồ), cả 2D lẫn 3D cùng dùng. Gắn vào `G.Ve2` |
| `js/ve-2d/` | Bộ vẽ 2D dự phòng, các file vẽ người trùng tên với bản 3D; `khung-hinh.js` ghép thành khung hình |
| `js/ve-3d/` | Bộ vẽ 3D (Three.js): người (`nguoi.js` ghép từ `dau.js`, `mat.js` mắt miệng, `toc.js` kiểu tóc, `mu.js` mũ/tai/sừng, `than.js` áo theo thông số, `ao-goc.js` áo gốc riêng, `do-cam.js` đồ cầm), sân, đạn (`dan.js` cho đạn bay, khối ở `dan-*.js`), hiệu ứng (`hieu-ung*.js`, `su-kien.js`); chất liệu và ánh sáng viền của người ở `chatNguoi` trong `nguoi.js`; `khung-hinh.js` ghép thành khung hình |
| `js/giao-dien/` | Phím bấm (`phim.js`: phím gốc `GOC`, bộ phím người chơi tự đổi, tên phím `tenPhim`; `cai-dat.js`: màn đổi phím; `cam-ung.js`: nút cảm ứng và màn chỉnh nút), menu, đi ải (`di-ai.js`: danh sách ải, độ khó, tiến độ; `cot-truyen.js`: lời thoại Phần 1, 2 (`CHUONG`, `CHUONG2`), câu riêng từng võ sĩ `GIONG`; `cot-truyen-3.js`: thoại và câu riêng Phần 3), thành tựu (`thanh-tuu.js`: danh sách `DS`, theo dõi sự kiện trận, thưởng kẹo, mở danh hiệu `t-*` khai ở `du-lieu/do-bua.js`, không ra từ máy gacha), màn hồ sơ võ sĩ (`ho-so.js`; `dien-thu.js`: lời mô tả và diễn thử chiêu, combo), phòng online, `am-thanh.js` |
| `js/main.js` | Vòng lặp 60Hz và khởi động. Vào trận thì gọi `Render.chuanBi` để dựng dần sân, võ sĩ sau màn loading (`taiMan` trong `index.html`) |
| `js/vendor/` | Three.js, PeerJS |
| `.claude/skills/hlw-combo/` | Skill và script kiểm tra combo, cân bằng |

## Lưu ý khi sửa
- Đổi luật trong `js/luat/`, hoặc `chiSo`, `donNoi`, `combo` trong `js/vo-si/` → tăng `PRE` trong `js/luat/net.js` (bản cũ và mới không vào chung phòng).
- Đổi js/css → tăng `?v=` trong `index.html`.
- `js/luat/` chỉ dùng + - * /, không `Math.random`, không đụng DOM.

Hiện trạng, việc còn phải làm và nhật ký thay đổi: xem [CLAUDE.md](CLAUDE.md).
