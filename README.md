# 🎃 Kẹo Hay Đòn

Game đối kháng 3D chạy ngay trên trình duyệt, không cần cài đặt hay build. Gửi link là đánh nhau được liền.

**▶ Chơi ngay:** https://tomoichoi.github.io/hlw-fighter/ (GitHub Pages, tự cập nhật từ nhánh `main`)

## Chế độ chơi
- 🌐 **Chơi online với bạn**: tạo phòng, chép link mời, hai bên bấm sẵn sàng. Mạng dùng PeerJS với rollback netcode.
- 🏯 **Đi ải**: hai phần cốt truyện, mỗi phần 10 ải khó dần, cuối phần là trùm. Chấm sao và lưu tiến độ riêng cho từng võ sĩ.
- 🤖 **Đấu máy**: ba mức Dễ, Vừa, Khó.
- 🎰 **Gacha bựa**: đánh trận kiếm kẹo, quay dép tổ ong, nồi cơm điện, bồn cầu đội đầu… Không dùng tiền thật, không tăng sức mạnh.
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
| File | Việc |
|---|---|
| `index.html`, `style.css` | Trang chính và giao diện |
| `js/vo-si/<tên>.js` | Mọi dữ liệu của một võ sĩ: chỉ số, chiêu, đòn nối, combo, mô tả, trang phục, ăn mừng |
| `js/vo-si/_chung.js` | Hàm dùng chung cho các file võ sĩ |
| `js/sim.js` | Luật đánh, đòn cơ bản, bảng chú giải tên viết tắt. Phải tất định vì online chạy rollback |
| `js/ai.js` | Máy chơi |
| `js/do-bua.js` | Danh sách đồ gacha và tỉ lệ từng bậc |
| `js/net.js` | Online: rollback và phòng PeerJS |
| `js/ve-2d/`, `js/render.js` | Bộ vẽ 2D dự phòng. `dang.js` (dáng đánh) và `hud.js` dùng chung cho cả bản 3D |
| `js/ve-3d/`, `js/render3d.js` | Bộ vẽ 3D (Three.js): người (đầu, mắt, tóc, mũ, áo, đồ cầm), sân, đạn, hiệu ứng; `render3d.js` ghép thành khung hình |
| `js/info.js` | Hồ sơ võ sĩ, diễn thử chiêu và combo |
| `js/audio.js` | Âm thanh |
| `js/giao-dien/` | Phím bấm, menu, đi ải, màn hồ sơ võ sĩ, phòng online |
| `js/main.js` | Vòng lặp 60Hz và khởi động |
| `js/vendor/` | Three.js, PeerJS |
| `.claude/skills/hlw-combo/` | Skill và script kiểm tra combo, cân bằng |

## Lưu ý khi sửa
- Đổi luật trong `sim.js`, hoặc `chiSo`, `donNoi`, `combo` trong `js/vo-si/` → tăng `PRE` trong `js/net.js` (bản cũ và mới không vào chung phòng).
- Đổi js/css → tăng `?v=` trong `index.html`.
- `sim.js` chỉ dùng + - * /, không `Math.random`, không đụng DOM.

## Hiện trạng
Phòng online `v11`, file `?v=26`. Tỉ lệ thắng máy đấu máy lần đo gần nhất (%):

| Đá Xay | Vịt | Nhật Minh | Nam Tuấn | Mon | Tiến Đào | Linh Đậu | Pe | Urin | Dền |
|---|---|---|---|---|---|---|---|---|---|
| 50 | 49 | 52 | 52 | 49 | 50 | 50 | 49 | 48 | 50 |

## Còn phải làm
- [ ] Đánh thử bằng tay để kiểm tra cảm giác nối đòn
- [ ] Thử online giữa hai máy thật
- [ ] Nhật Minh kỵ Mon (thắng khoảng 22%) nhưng khắc Tiến Đào (khoảng 67%) sau khi đổi luật đỡ, mới đo 40 trận mỗi kèo, theo dõi thêm
- [ ] Đánh tay để kiểm tra đỡ chuẩn và gỡ quật có vừa sức không

## Nhật ký
- 2026-12-26: Thêm 10 trang phục nhân vật One Piece (☠️), ghép theo lối đánh, có tóc, mặt, râu, quần áo, tên chiêu, đạn và câu ăn mừng riêng: Mon – Luffy, Vịt – Brook, Nam Tuấn – Franky, Urin – Nico Robin, Đá Xay – Jinbe, Nhật Minh – Carrot, Tiến Đào – Kaido, Linh Đậu – Nami, Pe – Kalifa, Dền – Perona. Chỉ đổi hình, luật đánh không đổi.
- 2026-12-26: Đi ải có Phần 2 "Bí Kíp Thất Truyền": 10 chương mới, trùm cuối là chính mình lúc mộng du, tiến độ lưu riêng.
- 2026-12-26: Mỗi võ sĩ thêm 3 chiêu: Tiến + Chiêu, Nhảy + Chiêu, Ngồi + Siêu (siêu thứ hai). Máy cũng biết dùng. Cân bằng lại Pe 970 → 1005, Vịt 910 → 940, Đá Xay 1060 → 1045 máu. Phòng online lên `v11`.
- 2026-12-25: Cấu trúc lại phần vẽ nhân vật. Kiểu tóc, kiểu áo, nét mặt và các nét riêng của mỗi võ sĩ khai báo trong `hinh` ở `js/vo-si/<tên>.js`, không còn xét theo tên võ sĩ trong file vẽ. Tách đầu, tóc, mặt, mũ, áo gốc, đồ cầm thành file riêng, bản 2D và 3D trùng tên file. Hình và luật đánh không đổi.
- 2026-12-25: Thêm màn loading khi mở game và khi vào trận; ảnh võ sĩ, sân đấu và thư viện online chỉ tải khi cần nên đỡ khựng.
- 2026-12-25: Nhân vật 3D sắc nét hơn cho cả 10 võ sĩ: mắt, miệng kiểu anime, tóc từng lọn, viền và ánh sáng viền, độ phân giải cao hơn. Luật đánh không đổi.
- 2026-12-25: Đi ải có cốt truyện "Ai trộm Hũ Kẹo?": 10 chương, thoại trước và sau mỗi trận, mỗi ải một manh mối, sổ tay xem lại. Câu mở đầu và câu kết riêng cho từng võ sĩ. Luật đánh không đổi.
- 2026-12-25: Đỡ đòn hiệu quả hơn. Đỡ chuẩn (bấm lùi trong 8 khung trước lúc đòn chạm): không mất máu, người đánh gần bị khựng. Quật ra chậm hơn (4 → 7 khung) và gỡ được bằng đấm + đá. Đỡ thường hồi sớm hơn, thêm nộ, ít bị đẩy lùi; chiêu bào 12% → 5%. Cân bằng lại Tiến Đào, Pe, Nam Tuấn, Đá Xay, Nhật Minh. Phòng online lên `v8`.
- 2026-12-25: Máy gacha có ô nhập mã quà. Mã `VITVANG` cho 9.999.999 kẹo, mỗi máy dùng một lần. Danh sách mã ở `MA_QUA` trong `js/giao-dien/gacha.js`.
- 2026-12-25: Gộp gacha thành một máy và một kho chung 46 món. Màn mở quà 3D: võ sĩ tự tay đập quà, 6 kịch bản (hộp la làng, vịt đẻ trứng, bồn cầu tràn, dép phang, chó tha quà, thầy bói hoá ếch), có cú lừa hộp rỗng, vịt thần rơi xuống khi ra huyền thoại, lật từng thẻ và đeo thử ngay.
- 2026-12-25: Thêm Gacha bựa: 4 máy quay, 46 món (đồ đội đầu, vật bay quanh, câu hô, danh hiệu). Quay bằng kẹo kiếm từ đánh trận, không có tiền thật. Chỉ để làm trò, luật đánh không đổi.
- 2026-12-25: Thêm hai sân Nghĩa địa và Hang rồng lửa. Vịt có thêm trang phục đặc biệt Tử Thần (cánh dơi, lưỡi hái, mắt đỏ) và trang phục huyền thoại Vịt Vàng (đồ con vịt, siêu chiêu gọi đàn vịt con). Chỉ đổi hình và tên chiêu.
- 2026-12-25: Thêm chế độ Đi ải: 10 ải khó dần, 3 ải cuối là trùm mặc trang phục đặc biệt, chấm 1–3 sao, lưu tiến độ riêng từng võ sĩ trên máy. Luật đánh không đổi.
- 2026-12-25: Tiến Đào có thêm trang phục đặc biệt Long Thần: sừng rồng, gậy vàng, ngọc rồng và rồng lửa. Chỉ đổi hình và tên chiêu.
- 2026-12-25: Hoodie Bách Khoa thành trang phục đặc biệt: mũ tốt nghiệp, bánh răng sau lưng, chiêu sét và bánh răng. Chỉ đổi hình và tên chiêu.
- 2026-12-25: Tiến Đào mạnh hơn: chiêu độc nhất mới Bóng Lửa (hất tung), HOME RUN đánh thêm sao chổi bay hết sân, tăng nhẹ sát thương. Tỉ lệ thắng khoảng 43% → 57%. Phòng online lên `v7`.
- 2026-12-25: Mon có thêm trang phục Băng Thần: chữ V đổi thành sao băng, khiên hoa tuyết và vương miện băng. Chỉ đổi hình và tên chiêu, luật đánh không đổi.
- 2026-12-25: Đổi tên võ sĩ Moon thành Mon. Mã trong code (`id`, tên file) vẫn là `moon`.
- 2026-12-25: Đổi trang phục Áo Bách Khoa của Nam Tuấn thành Hoodie Bách Khoa.
- 2026-12-25: Tách `render.js`, `render3d.js`, `main.js` thành các file nhỏ trong `js/ve-2d/`, `js/ve-3d/`, `js/giao-dien/`. Thiếu file js khi tải trang thì báo tải lại. Hình và luật đánh không đổi.
- 2026-12-25: Mỗi võ sĩ có nét nhận diện riêng (kiểu tóc, màu tóc, gọng kính, tai mèo, búi tóc, băng đô). Nam Tuấn có thêm trang phục Áo Bách Khoa. Chỉ đổi hình.
- 2026-12-25: Gom dữ liệu mỗi võ sĩ về một file trong `js/vo-si/`. Luật đánh và số liệu không đổi.
- 2026-12-25: Xuống dòng lại toàn bộ js cho dễ đọc, thêm bảng chú giải tên viết tắt ở đầu `sim.js`. Luật đánh không đổi.
- 2026-12-25: Thêm Urin (ném quà, gài bẫy) và Dền (ném gối, trùm chăn). Mỗi võ sĩ có 3 trang phục (gốc, ở nhà, Noel) và màn ăn mừng riêng khi thắng.
- 2026-12-24: Buff Nhật Minh 1040 → 1090 máu, tỉ lệ thắng khoảng 43% → 49%.
- 2026-12-24: Combo dài (PR #2): 24 combo 6–8 nút, hàng đợi phím, Vịt 960 → 910 máu.
- 2026-12-24: Combo riêng (PR #1): 24 combo ngắn, nối đòn mượt hơn, Linh Đậu 1050 → 1130 máu. Kèm chiêu độc nhất và hồ sơ võ sĩ 3D.
