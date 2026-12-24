# Trạm Nước

Web HTML, CSS và JavaScript cho đơn nước chung của văn phòng.

## Chạy thử

Từ thư mục dự án chạy `py -m http.server 8000` và mở `http://localhost:8000/?demo=1`. Dữ liệu thử lưu trong trình duyệt. Mở URL thiếu `?demo=1` để dùng Firebase.

## Cài menu

Giao diện nằm trong `index.html`, trình bày trong `style.css`, và menu cùng logic trong `app.js`. Thư mục `image/` có một thư mục con cho mỗi quán, ví dụ `image/tran-an/`.

Sửa bảng `tranAnMenu`, `myCoffeeMenu` hoặc `romMenu` trong `app.js` để cập nhật menu. Giá trong bảng tính theo nghìn đồng. Mỗi mã món tương ứng với tệp JPG cùng tên trong thư mục ảnh của quán dưới `image/`. Ảnh từng món là ảnh minh họa tạo theo tên và mô tả món. Phindi Hạnh Nhân pha máy đang chờ xác nhận giá vì ảnh menu ghi “999”.

## Bật đồng bộ cho văn phòng

1. Trong Firebase Console của dự án `trasuatrachiu`, tạo Cloud Firestore ở Native mode và bật Anonymous trong Authentication → Sign-in method.
2. Xem `firestore.rules` trước khi áp dụng. Nếu dự án có các collection khác, thêm khối `match /drinkRooms/{roomId}` vào rules hiện tại để giữ quyền của các collection đó. Với dự án dành riêng cho web này, có thể dùng `firebase deploy --project trasuatrachiu --only firestore:rules` sau khi đăng nhập Firebase CLI bằng tài khoản có quyền.
3. Đưa thư mục `order-drink` lên máy chủ HTTPS, hoặc dùng `firebase deploy --project trasuatrachiu --only hosting` nếu site Hosting dành riêng cho app này.
4. Mở web, chọn quán và bấm **Chốt quán**, sau đó bấm **Chia sẻ đơn** để gửi cùng một liên kết cho mọi người. Khay, quán và ảnh chung cập nhật trên các máy mở cùng liên kết.

Liên kết có mã phòng ngẫu nhiên. Bất kỳ ai có liên kết đều có quyền đọc và cập nhật đơn. Hãy chia sẻ trong nhóm văn phòng. Rules chặn liệt kê phòng và kiểm tra cấu trúc cơ bản của đơn. Đây là mô hình tin cậy theo nhóm, phù hợp khi các thành viên được phép đổi quán và hủy món của đơn cũ.

## Đặt món

Nhập tên, chọn dung tích nếu có, rồi kéo ảnh vào ô trống hoặc bấm **+**. Mỗi ô là một phần. Chỉnh số ô cạnh tiêu đề khay. Đổi quán khi đã có món sẽ hiện xác nhận hủy cả đơn cũ. Bấm **Chốt đơn** để dừng nhận món, rồi **Sao chép bill** để dán vào tin nhắn gửi quán. Tổng chỉ gồm tiền món. Sau khi gửi bill, bấm **Mở đơn mới** để dùng lại liên kết.

Với MY Coffee, bấm **Topping** trên ô món của bạn để thêm hoặc bỏ topping. Giá topping cộng vào món đó và xuất hiện trong bill gửi quán.

## Ảnh chung

Mọi người mở cùng liên kết phòng đều có thể xem và đăng ảnh kèm lời nhắn tối đa 240 ký tự. Có thể chọn tệp, bấm **Dán ảnh** hoặc dùng **Ctrl+V / ⌘V** khi đang ở khu Ảnh chung. Web nhận JPG, PNG, WebP và AVIF tối đa 15 MB, rồi thu nhỏ thành JPEG trước khi lưu trong Firestore dưới `drinkRooms/{roomId}/photos`. Ảnh chung đi theo phòng khi đổi quán hoặc mở đơn mới. Chế độ thử giữ tối đa 20 ảnh gần nhất trong trình duyệt.
