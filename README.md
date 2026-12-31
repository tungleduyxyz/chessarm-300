# ChessArm 300

Robot SCARA gắp quân trên bàn 300 × 300 × 30 mm. Bản B là mô hình duyệt cơ khí. **Chưa dùng để in hoặc đặt gia công.**

[Checklist](PLAN.md) · [Mô hình GLB](Mechanics.glb) · [Tải trình xem và checklist](Review.html) · [Danh mục linh kiện](BOM.csv)

![Bố trí cơ khí](Review.png)

Mở Review.html trong Chrome sau khi tải xuống. Chọn cụm, kéo để xoay, dùng con lăn để phóng to. Checklist lưu cục bộ theo trình duyệt. Xuất PLAN.md rồi commit để đồng bộ với repo. Bản [mô phỏng nước đi](Simulation.html) dùng cơ cấu giản lược trước đây, chỉ để xem đường đi.

## Rev B · 17HS4401S 40 mm

M1, M2 và MZ cùng dùng động cơ 4 dây, bước 1,8°. Dòng 1,68 A/pha theo tin bán hàng. Tài liệu tham chiếu ghi 1,7 A. Đo lại động cơ thực tế trước khi in gá. Mặt 42 × 42, thân dài 40, gờ Ø22 cao 2, trục D Ø5 dài 23 ±0,5, mặt vát 4,5, bốn ren M3 cách tâm 31. Mô hình giản lược chiều dài vát, chưa gồm jack và dây.

| Vị trí | Cao độ mặt gá | Thân | Đầu trục | Kiểm tra danh định |
|---|---:|---:|---:|---|
| M1 | 286 | 246–286 | 309 | Đai cao 300, dư 9 từ tâm đai |
| M2 | 216 | 176–216 | 239 | Đai cao 231, dư 8 từ tâm đai. Khe P07 rộng 44, hở 1 mỗi bên |
| MZ | 400 | 400–440 | 377 | Khớp nối 5×8 dài 25, dải 363,5–388,5. Trục motor và vít T8 ngậm 11,5 mỗi phía, cách đầu 2 |

P06 và P08 có rãnh chỉnh, P03 có lỗ tròn. Cửa sườn P07 hạ 6 để đỡ P08. Hub puly nhỏ minh họa dạng thấp. Kiểm tra vị trí vít siết thực tế, nhất là ở M2, và hành trình của jack khi tăng đai. Chưa duyệt va chạm toàn bộ robot.

UNO điều khiển ba module TMC2209 độc lập bằng STEP/DIR. Dùng module có VIO 5 V, cấu hình standalone, kiểm tra giới hạn dòng liên tục và tản nhiệt theo bo thực. Không lấy dòng ghi trên motor đặt thẳng thành dòng RMS. PCA9685 chỉ phát tín hiệu cho servo kẹp. Nguồn 24 V dự kiến cấp các driver sau khi xác nhận định mức và bảo vệ. Nguồn 5 V riêng cho servo. Không cần mua thêm vi điều khiển.

## Mốc lắp và truyền động

Đơn vị mm. Nhìn từ người chơi, X dương sang phải, Z của file 3D hướng về người chơi, Y thẳng đứng. J1 ở (0,0) trên mặt phẳng ngang, mặt bàn cờ cao 0. Tâm bàn ở (0,210). Mép ngoài cách J1 60. Giả định viền 10, bước ô 35. Tâm A1 ở (-122,5 / 332,5). Tầm với 380, xa nhất 354,35. Tầm với chưa xét giới hạn khớp và va chạm.

| Cụm | Vị trí và giao diện dự kiến |
|---|---|
| J1 | M1 trên bàn trượt P04, lệch trái 74,13 và lùi 44 so với J1. Trục motor hướng lên. Mặt giữa đai cao 300 khi hạ. Puly lớn quay trục Ø12 xuyên P05, moay-ơ kẹp dưới gối truyền lực vào P07. |
| J2 | M2 nằm trong lòng P07, cách J1 103,79 dọc tay. Trục hướng lên. Mặt giữa đai cao 231. Puly lớn trên khuỷu, trục quay trong P05 gắn P07, đầu dưới kẹp P09. Motor và gối cùng quay theo J1. |
| Z | MZ trên P03, trục hướng xuống tại (0,−105), khớp nối 5×8 và vít T8 bước tiến 2 mm/vòng. Hai ray cách nhau 92, mỗi ray hai con trượt cách tâm 55. Khi nâng 70, cụm hai tay, M1 và M2 cùng đi lên. MZ đứng yên. |
| Kẹp | P10 dưới đầu P09. MG996R quay bánh răng giữa hai thanh răng ngược chiều. P11 mở danh định 19 giữa đệm, thay đổi theo cổ quân. Hướng kẹp quay theo tay hai. Phải đo quân thật, thêm dẫn hướng và kiểm tra lực kẹp. |

Chiều cao từ mặt kê đến đỉnh MZ khoảng 470. Cụm ray và động cơ chiếm nhiều chỗ hơn mô hình chuyển động. Thanh 2040 là nhôm mua sẵn. Đế P01 phải bắt cứng với mặt kê. Hai tay đặt lệch tầng, tâm cao 203 và 141 khi hạ.

### Hai bộ đai giống nhau

GT2 bước 2, rộng 6, vòng kín dài 300 (150 răng), puly mua sẵn 20T lỗ 5 và 100T lỗ 12. Tỉ số 5:1. Bán kính vòng chia 6,37 và 31,83. Khoảng tâm lý thuyết 86,21. Góc ôm puly nhỏ 145,6° (khoảng 8,1 răng). Dành rãnh trượt ±3 dọc đường tâm. Mặt motor chuẩn 31 × 31, 4 lỗ M3, gờ Ø22. Dự kiến khoét Ø22,6 kéo dài 6 và rãnh vít rộng 3,5 dài 9,5. Xác nhận chiều dài vít theo độ sâu ren thực tế.

### Mặt cắt dọc mỗi gối

Từ trên xuống gồm puly với moay-ơ kẹp, vòng chặn, 6001 trên, ống cách vòng trong dài 22, 6001 dưới, moay-ơ nối tay. Hai 6001 mỗi khớp, 12 × 28 × 8, cách tâm 30. Gối Ø42 cao 38, lắp vòng ngoài từ hai phía với vai ở giữa. Dự kiến nắp giữ vòng ngoài, căn shim cho vòng trong, tránh ép lệch và tránh tỳ lên phớt. Chưa chốt dung sai FDM. Dùng trục thép thay cho trục in. Bản xem vòng bi ẩn gối để lộ thứ tự các chi tiết.

## Danh mục in cho Kobra 2 Plus

| ID | SL | Cụm và kích thước bao dự kiến | Sợi |
|---|---:|---|---|
| P01 | 1 | Đế 190 × 190 × 20, 4 điểm neo cách 164 × 164 | PETG |
| P02 | 2 | Chân 2040, 37 × 55 × 36 | PETG |
| P03 | 1 | Cầu MZ 132 × 80 × 10 | PETG |
| P04 | 1 | Bàn trượt, cầu đỡ và bệ đai ốc, khoảng 170 × 110 × 104 | PETG |
| P05 | 2 | Gối Ø42 × 38 | PETG |
| P06 | 1 | Gá trượt M1, 60 × 60 × 6 | PETG |
| P07 | 1 | Tay trên 252 × 62 × 38, hai sườn 8, cửa M2 rộng 44 | PLA |
| P08 | 1 | Gá trượt M2, 58 × 60 × 6 | PETG |
| P09 | 1 | Tay dưới 239 × 49 × 30 | PLA |
| P10 | 1 bộ | Gá servo và bộ dẫn hướng, bao 50 × 38 × 70 | PETG |
| P11 | 2 | Ngón trái và phải, bề dày mỏ 3, đệm cao su dán rời | PETG |
| P12 | 2 | Nắp đai tháo rời, dự trù 150 × 80 × 22, chưa dựng | PETG |

PLA đề xuất cho mẫu là Creality Hyper PLA trắng. Đây là PLA, không mặc định tương đương PLA+. PETG Basic cho phần xanh. In thử với nozzle 0,4, lớp 0,2, 5–6 đường thành, 6 lớp mặt, gyroid 30–40%, tăng độ đặc quanh ổ và vít. In tay nằm ngang, trục lỗ đứng. Chọn nhiệt theo cuộn thực. Thử mẫu trước khi chốt vật liệu chịu tải.

## Phạm vi của bản B

Mô hình minh họa bao lắp. Các giao diện ghép còn chồng khối, đã trừ lỗ motor và rãnh chỉnh nhưng chưa làm đủ lỗ liên kết và ổ lắp, chưa tạo răng thật, ổ chặn vít me và nắp che. Cần kiểm tra riêng liên kết giữa motor và gá, căn puly, bề rộng cửa M2, lực xoắn P04, chặn chống rơi Z và đường dây. Không suy ra khả năng chịu lực từ ảnh.

## Dựng lại

Node 22 và three 0.180.0. Chạy npm install rồi npm run build. Chạy python3 check.py để kiểm tra hình học. Tùy chọn Blender 5 chạy blender -b --factory-startup -P render.py để tạo Review.png. File HTML nhúng Three.js cùng giấy phép MIT.

### Bản vẽ tham chiếu

- [17HS4401S · kích thước trang 2](https://handsontec.com/dataspecs/17HS4401S.pdf)
- [TMC2209 · Analog Devices](https://www.analog.com/en/products/tmc2209.html)
- [Vòng bi SKF 6001](https://www.skf.com/products/rolling-bearings/ball-bearings/deep-groove-ball-bearings/productid-6001)
- [Kobra 2 Plus](https://store.anycubic.com/products/kobra-2-plus)
