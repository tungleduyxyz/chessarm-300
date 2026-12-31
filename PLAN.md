# ChessArm 300 · Kế hoạch cơ khí

Bản B dùng để duyệt bố trí. Chiều dài tính bằng mm. Xem [bản vẽ và danh mục](README.md) trước khi mua. Mở Review.html ngoài trình duyệt GitHub để đánh dấu và xuất lại PLAN.md.

## 01 · Mua sắm và kiểm kê

- [x] Chốt bàn 300 × 300 × 30, đường kính quân 17, cao 26–55.
- [x] Đã có UNO, PCA9685, MG996R và nguồn servo 5 V 10 A. Chỉ dùng một servo cho kẹp.
- [x] Chọn 3 × 17HS4401S 40 mm cho M1/M2/MZ và 3 × TMC2209 STEP/DIR với UNO.
- [ ] Đo thân, trục nhô, jack và puly thật. Kiểm tra khe M2 và chiều sâu kẹp trục MZ.
- [ ] Đo viền, mặt bàn khi mở, cổ quân nhỏ nhất, đầu quân lớn nhất, cân quân và đo lực nhấc nếu có nam châm.
- [ ] Đối chiếu bản vẽ puly, moay-ơ Ø12, đai và trục với BOM trước khi đặt.
- [ ] Mua trước một bộ thử J1 gồm motor, driver, puly, đai, trục, hai vòng bi và phụ kiện khóa.
- [ ] Sau khi duyệt tải và hành trình, mua nốt bộ J2, cụm Z, phụ kiện điện và ốc theo BOM.

## 02 · Hai vật liệu

- [x] Chia vật liệu theo chức năng. PLA cứng cho P07/P09, PETG cho các gá, gối và kẹp.
- [ ] Xác nhận đúng loại sợi 1,75 mm, trọng lượng và có lõi cuộn. Mẫu đề xuất dùng Hyper PLA và PETG Basic.
- [ ] In mẫu lỗ Ø28 cho vòng bi, Ø12 cho trục và mẫu bắt ốc trên đúng máy Kobra 2 Plus. Lưu sai lệch cho từng nhựa.
- [ ] Kiểm tra độ cứng PLA và nhiệt tại gá motor sau 30 phút. Đổi sang gá nhôm nếu gá nhựa biến dạng.

## 03 · Review 3D

- [x] Dựng bố trí M1, M2, MZ, hai bộ đai và bốn vòng bi. Tách lớp quan sát.
- [x] Kiểm tra tầm với hình học 64 tâm ô ở viền 0–20 và chiều dài đai lý thuyết.
- [ ] Duyệt tay 190 + 190, hành trình 70 và chiều cao tổng thể mới với cụm nâng.
- [ ] Kiểm tra quét va chạm ở cả hai nhánh khuỷu, góc gập, dây, khay, đai, gá M1 và trụ. Chọn giới hạn mềm.
- [ ] Tính mômen từ khối lượng thật, tải lệch tâm trên ray và lực giữ Z khi mất điện.
- [ ] Chốt CAD chế tạo, mặt chuẩn, khe hở, chặn dọc trục, vít, che đai, đường dây, xuất STEP/STL và duyệt slicer.

## 04 · In 3D

- [ ] In một P05, P06 và gá thử đai. Kiểm tra đồng trục và độ căng trước khi in hàng loạt.
- [ ] In P01–P04 và P05 thứ hai. Kiểm tra độ vuông cụm Z.
- [ ] In P07, P09 nằm ngang riêng từng tay. Đo tâm lỗ 190 sau nguội.
- [ ] In P08, P10, cặp P11 và hai nắp P12 sau khi đã thử khớp.

## 05 · Lắp và nghiệm thu

- [ ] Cố định đế, kiểm tra hành trình bằng tay khi chưa cấp điện, lắp chặn Z, che đai và dừng khẩn.
- [ ] Chạy từng trục chậm có giám sát sau khi cho phép kết nối. Kiểm tra chiều homing và giới hạn.
- [ ] Đo độ võng bổ sung dưới tải khi duỗi, mục tiêu dưới 1 mm. Đo sai số lặp 20 chu kỳ ở tâm và bốn góc.
- [ ] Thử gắp giữa tám quân, nâng vượt quân 55 mm, thử ăn quân rồi kiểm tra video. Ghi lỗi và sửa trước khi chạy lặp.
