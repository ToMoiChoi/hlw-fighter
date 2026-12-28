# Kẹo Hay Đòn

Game đối kháng 3D chạy trên trình duyệt, không cần build. Chủ dự án dùng tiếng Việt; chữ trong game, chú thích và commit đều viết tiếng Việt.

- Bản online: https://tomoichoi.github.io/hlw-fighter/ (GitHub Pages tự cập nhật từ `main`)
- Chạy thử: `python -m http.server 8417 --bind 127.0.0.1` rồi mở http://127.0.0.1:8417/
- Kiểm tra luật đánh: `node .claude/skills/hlw-combo/scripts/check.js`
- Làm việc với combo, đòn đánh, cân bằng: dùng skill `hlw-combo`

## Các file
Xếp theo việc. Luồng chạy: `vo-si` (dữ liệu) → `luat` (tính trận) → `ve-2d`/`ve-3d` (vẽ); `giao-dien` và `main.js` điều khiển.

| File | Việc |
|---|---|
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

## Nhớ khi sửa
- Chiêu có hình riêng: `dien: '<võ sĩ>-<chiêu>'` trong `js/vo-si/`, dáng nhiều nhịp ở `js/ve-chung/dien-<võ sĩ>.js` (`DIEN`), hiệu ứng 3D ở `js/ve-3d/chieu-<võ sĩ>.js` (khung và chú giải ở `chieu-rieng.js`). Cơ chế riêng (`nhayDoi`, `moc`, `xe`, `hoi`, `cham`, `lag`, `giap`, `tung`, `nay`, `batTuong`, `du`, `kich`, `nap`/`giu`, `ghi`/`doiNo`, đạn `vo`/`nhip`/`tuong`/`toiDa`/`tron`) chú giải ở đầu `luat/so-lieu.js`. Bản 2D chỉ có dáng, chưa có hiệu ứng riêng.
- Mỗi nhóm file dùng chung một object: `G.Luat`, `G.Ve2`, `G.Ve3`, `G.GD` (giao diện). Biến bị gán lại và dùng ở nhiều file nằm trong `tt` của nhóm, khai báo ở `chung.js`. Thứ tự thẻ `<script>` trong `index.html` là thứ tự phụ thuộc.
- Đổi luật trong `js/luat/`, hoặc `chiSo`, `donNoi`, `combo` trong `js/vo-si/` → tăng `PRE` trong `js/luat/net.js`.
- Đổi js/css → tăng `?v=` trong `index.html`.

- `js/vendor/three.min.js` là bản cắt gọn: thiếu Dodecahedron, Octahedron, Shape… Khối nào chưa thấy dùng thì tìm tên trong file đó trước.
- Trang phục mới thêm vào cuối `trangPhuc`: đi ải chọn đồ của đối thủ theo số thứ tự (`mac` trong `di-ai.js`).
- Chiêu `ti`, `kh`, `s2` dùng thêm các trường `lao` (lao tới), `dap` (đạn lúc chạm đất), `tre` (khựng khi đáp đất), `theo`; chú giải ở đầu `luat/so-lieu.js`. Ba phần đi ải khai báo trong `PHAN` ở `di-ai.js`.
- Thêm sân: thêm tên vào `SAN` trong `js/giao-dien/chung.js`, hàm vẽ vào `js/ve-3d/san.js` (`DUNG`) và `js/ve-2d/san.js` (`stage`).
- Thêm võ sĩ: thêm câu thoại vào `GIONG` trong `js/giao-dien/cot-truyen.js` và `giong` trong `cot-truyen-3.js`, chép một file trong `js/vo-si/`, thêm `<script>` vào cuối nhóm vo-si trong `index.html` (thứ tự ở đó là số thứ tự võ sĩ). Hình khai báo hết trong `hinh` (chú giải ở `_chung.js`): dùng lại kiểu tóc `toc`, kiểu áo `ao` có sẵn thì không phải sửa file vẽ; muốn kiểu mới thì thêm một mục vào bảng trong `toc.js` hoặc `ao-goc.js` ở cả `ve-2d` và `ve-3d`. Đừng xét `id` võ sĩ trong file vẽ.
- Hiệu ứng, đạn mới: `lamNong` trong `js/ve-3d/khung-hinh.js` vẽ thử sẵn sau màn loading (lấy từ `MK` và `spawn`); hiệu ứng dựng ở chỗ khác thì thêm vào đó, kẻo lần hiện đầu tiên bị khựng.
- Chữ có nhắc tới phím thì lấy tên từ `G.GD.tenPhim` (trong `giao-dien/dien-thu.js` viết `{P}`, `{K}`…), đừng ghi cứng vì người chơi đổi phím được.
- Màn mới phải xem ở cả ba kiểu: máy tính, điện thoại ngang (844×390) và dọc (390×844). CSS dùng `calc(N*var(--h))` thay cho `cqh` vì cầm dọc đổi đơn vị; phần cho điện thoại ở `css/dien-thoai.css`, xếp theo `body[data-man]` (tên màn trong `show`).
- Khung hình 3D không cố định 16:9: cầm dọc cao hơn (`Ve2.tt.cao`, chữ to lên `Ve2.tt.chu` lần), cầm ngang tràn hai bên (`size()` trong `ve-3d/khung-hinh.js`).
- File tải sau thì khai báo ở `tai-sau.js`, không thêm thẻ `<script>`; hàm gọi từ ngoài phải có hàm giữ chỗ (`giuCho`).
- Thêm hoặc bớt file js trong `index.html` → sửa số file ở `TONG` cho thanh loading chạy đúng.

## Hiện trạng
- 15 võ sĩ, mỗi người 6 combo (3 ngắn, 3 dài đánh trên không) theo nhịp riêng (số nút, tốc độ, đòn nhiều hit `n`, nhịp chờ `cho`; lời mô tả là mục thứ tư trong `combo`) và 6 chiêu: `sp` Chiêu, `un` Ngồi + Chiêu, `ti` Tiến + Chiêu, `kh` Nhảy + Chiêu, `su` Siêu, `s2` Ngồi + Siêu. Phòng online `v17`, file `?v=48`. Skin Noel của cả 12 người là bộ đặc biệt có chủ đề và tên chiêu riêng (`noel(...)` trong từng file võ sĩ); Cô Bảy có thêm 👑 Nữ Hoàng Trà Sữa, Tèo có 🔥 Shipper Hoả Tốc. Cô Bảy và Tèo chưa có bộ ☠️ One Piece, trong đi ải chỉ có mặt ở Phần 3.
- Đi ải 3 phần, mỗi phần 10 ải (`PHAN1`–`PHAN3` trong `di-ai.js`), tiến độ lưu riêng (`hlw-di-ai`, `hlw-di-ai-2`, `hlw-di-ai-3`). 11 thành tựu, lưu ở `hlw-thanh-tuu`, không đụng luật đánh.
- Trang phục (`trangPhuc`) và ăn mừng (`anMung`) khai báo ở `js/vo-si/<tên>.js`, chỉ là phần hình nên không cần tăng `PRE`.
- Trang phục có thể kèm bộ chiêu riêng (`chieu`, xem `_chung.js` và Băng Thần trong `moon.js`, Hoodie Bách Khoa trong `namtuan.js`, Long Thần trong `tiendao.js`, Tử Thần và Vịt Vàng trong `vit.js`, bộ ☠️ One Piece ở cuối `trangPhuc` của cả 10 người): chỉ đổi hình, tên, mô tả chiêu; sát thương và tầm đánh giữ nguyên.
- Tỉ lệ thắng máy đấu máy lần đo gần nhất: Đá Xay 50, Vịt 49, Nhật Minh 52, Nam Tuấn 52, Mon 49, Tiến Đào 50, Linh Đậu 50, Pe 49, Urin 48, Dền 50, Cô Bảy 51, Tèo 49 (%, ba số cuối đo lại ngày 2026-12-27; lần đo đó 10 người cũ từ 46 đến 54).

- 2026-12-27 thêm ba võ sĩ Bà Tư (`batu`), Bác Gang (`bacgang`), Ping (`ping`): tỉ lệ thắng 45–47%, chưa có bộ One Piece, Tết, đi biển và chưa xuất hiện trong đi ải. 12 võ sĩ cũ có thêm hai trang phục Tết và đi biển.

## Còn phải làm
- [ ] Đánh tay thử đợt 3: máy gài/bấm nổ (Urin) và né vũng dầu (Bác Gang) còn vụng; Bà Tư lệch kèo mạnh, chưa rõ nạp khí có đáng dùng
- [ ] Đánh tay thử đợt 2: khung bấm khi Tiến Đào tung bóng, đòn túm của Đá Xay (máy không biết né), trụ điện của Nam Tuấn (đang yếu)
- [ ] Đánh tay thử cơ chế mới, nhất là siêu 2 của Vịt (khó né hơn) và lag của Ping
- [ ] Thử trên điện thoại thật (mới thử bằng chế độ giả lập của Chrome), nhất là iPhone
- [ ] Đánh thử bằng tay để kiểm tra cảm giác nối đòn
- [ ] Thử online giữa hai máy thật
- [ ] Nhật Minh kỵ Mon (thắng khoảng 22%) nhưng khắc Tiến Đào (khoảng 67%) sau khi đổi luật đỡ, mới đo 40 trận mỗi kèo, theo dõi thêm
- [ ] Đánh tay để kiểm tra đỡ chuẩn và gỡ quật có vừa sức không (số chỉnh `CHUAN`, `GO_QUAT`, `KHUNG`… ở `js/luat/so-lieu.js`)

## Nhật ký
- 2026-12-28: Sửa phòng online: chủ phòng rớt mạng một nhịp (chuyển app gửi link) không còn mất phòng; khách vào hụt rồi thử lại không bị báo đủ 2 người; khách tự thử lại 20 giây khi chủ phòng đang nối lại; tải lại trang thì bên kia được báo ngay. File `?v=48`. Luật đánh không đổi.
- 2026-12-27: Trả độ nét và bóng đổ trên điện thoại về như cũ; thay vào đó bỏ việc tính vị trí cho vật thể 3D đang ẩn (khoảng 9/10 cảnh). File `?v=47`. Luật đánh không đổi.
- 2026-12-27: Nhẹ máy cho điện thoại: vẽ ở tỉ lệ 1.5 thay vì 2, bóng đổ 512, trận nền sau menu vẽ 30 hình/giây. Máy tính giữ nguyên. File `?v=46`. Luật đánh không đổi.
- 2026-12-27: Sửa lỗi bấm vào Ping ở màn chọn không ăn (bộ `chieu` gốc không có `ten`). Đỡ rung màn hình: chiêu Bà Tư rung quá tay, máy cảm ứng rung nhẹ một nửa. Đồ hoạ không còn tụt quá sâu khi điện thoại bị giới hạn 30 hình/giây. File `?v=45`. Luật đánh không đổi.
- 2026-12-27: Đòn nối mỗi người một nhịp (Đá Xay ít mà nặng, Linh Đậu dài tới 8 nút, Ping đánh theo đợt…). Đòn nối nhiều hit phải trúng đủ mới nối; thêm `cho` để tạo nhịp chờ. Phòng online lên `v17`.
- 2026-12-27: Đợt 3 chiêu riêng: Pe (đu lụa, kéo đối thủ), Urin (gài hộp quà rồi bấm nổ), Cô Bảy (ghi nợ, đòi nợ), Bà Tư (hít thở nạp khí, bỏ phản đòn), Bác Gang (đổ dầu, châm lửa). Cả 15 võ sĩ đã có chiêu riêng. Phòng online lên `v16`.
- 2026-12-27: Đợt 2 chiêu riêng: Đá Xay (giáp, túm quật), Nam Tuấn (sét, trụ điện), Mon (khiên dội đạn, bỏ phản đòn), Tiến Đào (tung bóng rồi bấm đấm hoặc đá để vụt), Linh Đậu (mèo bật nhảy, đạp tường). Phòng online lên `v15`.
- 2026-12-27: Đợt 1 chiêu riêng: Vịt (cắm bóng rồi đổi chỗ), Nhật Minh (nhảy hai lần, thỏ và trăng), Dền (ngủ hồi máu, làm chậm), Tèo (xe máy), Ping (gây lag). Mỗi người 6 chiêu có dáng và hiệu ứng 3D riêng. Máy đấu máy 46–56%. Phòng online lên `v14`.
- 2026-12-27: Thêm Bà Tư, Bác Gang, Ping (mỗi người 3 trang phục chọn thêm) và 24 trang phục Tết, đi biển cho 12 võ sĩ cũ. Màn chọn võ sĩ 8 cột. Phòng online lên `v13`.
- 2026-12-27: Thêm 11 thành tựu (nút 🏅 ở trang chủ, thưởng kẹo, 6 danh hiệu riêng) và Đi ải Phần 3 "Trong Hũ Kẹo" 10 chương, trùm cuối Vua Sâu Răng. File `?v=39`. Luật đánh không đổi.
- 2026-12-27: Tách `sim.js`, `dan.js`, `hieu-ung-chieu.js` và `style.css` (thành `css/`); cốt truyện, gacha, cảnh mở quà chuyển sang tải sau. Đã đối chiếu: 132 trận máy đấu máy cho kết quả y hệt từng khung hình, khối đạn và hiệu ứng không đổi.
- 2026-12-27: Sắp xếp lại thư mục `js/`: `luat/` (sim, ai, net), `du-lieu/`, `ve-chung/`, mỗi bộ vẽ gom `khung-hinh.js` vào thư mục của nó, âm thanh và diễn thử vào `giao-dien/`. Luật đánh và hình không đổi. Nhật ký cũ bên dưới dùng đường dẫn cũ.
- 2026-12-27: Skin Noel không còn trùng mũ, phụ kiện, đạn, đồ ăn mừng. 7 skin đặc biệt (Tử Thần, Vịt Vàng, Băng Thần, Long Thần, Bách Khoa, Trà Sữa, Hoả Tốc) có dáng thắng và cảnh ăn mừng riêng (`p`, `hop`, `bay`, `fx` trong `anMung`; cảnh ở `CANH` trong `js/ve-2d/dang.js`). Chỉ đổi hình.
- 2026-12-27: Làm lại skin Noel cho cả 12 võ sĩ (mỗi người một chủ đề, phụ kiện, tên chiêu, đạn và câu ăn mừng riêng), thêm skin đặc biệt cho Cô Bảy và Tèo. Chỉ đổi hình và tên chiêu.
- 2026-12-27: Thêm hai võ sĩ Cô Bảy (bán trà đá, giữ khoảng cách) và Tèo (shipper, áp sát, có xe máy), mỗi người 3 trang phục. Bãi đá của Cô Bảy là loại vật nằm sàn mới `da` trong `sim.js`; đạn có thêm `truot` (ngã trượt dài) và `kep` (kẹp hai bên), chú giải ở đầu `sim.js`. Màn chọn võ sĩ thành 6 cột. Phòng online lên `v12`.
- 2026-12-27: Đổi phím gốc: người chơi 1 `A S W D` + `J K L I`, người chơi 2 phím mũi tên + số `1 2 3 5` bên phải. Ai đã tự đổi phím thì giữ bộ đã lưu. Luật đánh không đổi.
- 2026-12-26: Cốt truyện đổi tên xóm từ "Xóm HLW" thành "Xóm Kẹo".
- 2026-12-26: Đổi tên game từ HLW Fighter thành Kẹo Hay Đòn. Đường dẫn, mã phòng và dữ liệu lưu trên máy giữ tên cũ `hlw`. Luật đánh không đổi.
- 2026-12-26: Sửa lỗi trên iPhone bấm dồn một nút thì trang tự phóng to (chặn chạm đúp và chụm ngón ở `cam-ung.js`). Luật đánh không đổi.
- 2026-12-26: Thêm 10 trang phục nhân vật One Piece (☠️), ghép theo lối đánh, có tóc, mặt, râu, quần áo, tên chiêu, đạn và câu ăn mừng riêng: Mon – Luffy, Vịt – Brook, Nam Tuấn – Franky, Urin – Nico Robin, Đá Xay – Jinbe, Nhật Minh – Carrot, Tiến Đào – Kaido, Linh Đậu – Nami, Pe – Kalifa, Dền – Perona. Chỉ đổi hình, luật đánh không đổi.
- 2026-12-26: Đi ải có Phần 2 "Bí Kíp Thất Truyền": 10 chương mới, trùm cuối là chính mình lúc mộng du, tiến độ lưu riêng.
- 2026-12-26: Mỗi võ sĩ thêm 3 chiêu: Tiến + Chiêu, Nhảy + Chiêu, Ngồi + Siêu (siêu thứ hai). Máy cũng biết dùng. Cân bằng lại Pe 970 → 1005, Vịt 910 → 940, Đá Xay 1060 → 1045 máu. Phòng online lên `v11`.
- 2026-12-26: Chơi online mượt hơn khi ping cao: đoán trước 12 khung (trước là 9), không gửi lại gói mất (sửa một dòng trong `js/vendor/peerjs.min.js`), ping từ 150 ms thì phím trễ thêm 1 khung, từ 250 ms thêm 2 khung. Luật đánh không đổi. Phòng online lên `v10`.
- 2026-12-25: Thêm nút QUẬT cho điện thoại (bằng đấm + đá cùng lúc, dùng cả để gỡ quật), dời và chỉnh được như các nút khác. Luật đánh không đổi.
- 2026-12-25: Tối ưu cho điện thoại. Cầm dọc chơi được luôn: sân đấu ở trên, võ sĩ to hơn, nút ở dưới, menu dùng cả màn hình. Cầm ngang sân đấu tràn hai bên. Thêm màn Chỉnh nút bấm: kéo thả từng nút, đổi cỡ, độ rõ, đổi tay, nhớ riêng cho dọc và ngang. Luật đánh không đổi.
- 2026-12-25: Thêm màn Cài đặt phím: đổi từng phím cho cả hai người chơi, trùng thì hai ô đổi chỗ, lưu trên máy, có nút về phím gốc. Mở từ trang chủ, Cách chơi hoặc bảng tạm dừng. Tên phím trong Cách chơi và Thông tin võ sĩ đổi theo. Luật đánh không đổi.
- 2026-12-25: Sửa lỗi khi nhảy: nhảy vào người không còn bị giật ngang, nhảy qua đầu thì tự quay lại nên đòn trên không không đánh ngược, bấm nhảy sớm một chút (10 khung) vẫn được nhớ. Hiệu ứng nạp sẵn trong màn loading nên combo đầu trận hết khựng (khung chậm nhất khoảng 400 → 19 ms). Phòng online lên `v9`.
- 2026-12-25: Cấu trúc lại phần vẽ nhân vật. Kiểu tóc, kiểu áo, nét mặt và các nét riêng của mỗi võ sĩ khai báo trong `hinh` ở `js/vo-si/<tên>.js`, không còn xét theo tên võ sĩ trong file vẽ. Tách đầu, tóc, mặt, mũ, áo gốc, đồ cầm thành file riêng, bản 2D và 3D trùng tên file. Hình và luật đánh không đổi.
- 2026-12-25: Thêm màn loading có thanh tiến độ khi mở game và khi vào trận. Không dựng hết một lần nữa: ảnh võ sĩ vẽ lần lượt, sân và võ sĩ dựng khi cần, thư viện online chỉ tải khi chơi online. Luật đánh không đổi.
- 2026-12-25: Nhân vật 3D sắc nét hơn cho cả 10 võ sĩ: mắt, miệng vẽ nét kiểu anime, mỗi người một màu mắt; tóc từng lọn có vệt bóng; đầu liền khối, nắm tay có ngón, giày có đế; viền ngả theo màu, thêm ánh sáng viền; hình vẽ ở độ phân giải cao hơn, máy yếu tự hạ. Luật đánh không đổi.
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
