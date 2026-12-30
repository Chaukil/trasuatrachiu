# Trạm Nước

Web HTML, CSS và JavaScript cho đơn nước chung của văn phòng.

## Chạy thử

Từ thư mục dự án chạy `py -m http.server 8000` và mở `http://localhost:8000/?demo=1`. Dữ liệu thử lưu trong trình duyệt. Mở URL thiếu `?demo=1` để dùng Firebase.

## Cài menu

Giao diện nằm trong `index.html`, trình bày trong `style.css`, và menu cùng logic trong `app.js`. Thư mục `image/` có một thư mục con cho mỗi quán, ví dụ `image/tran-an/`.

Sửa bảng `tranAnMenu`, `myCoffeeMenu` hoặc `romMenu` trong `app.js` để cập nhật menu. Giá trong bảng tính theo nghìn đồng. Mỗi mã món tương ứng với tệp JPG cùng tên trong thư mục ảnh của quán dưới `image/`. Ảnh từng món là ảnh minh họa tạo theo tên và mô tả món. Phindi Hạnh Nhân pha máy đang chờ xác nhận giá vì ảnh menu ghi “999”.

## Bật đồng bộ cho văn phòng

1. Trong Firebase Console của dự án `trasuatrachiu`, tạo Cloud Firestore ở Native mode và bật Anonymous trong Authentication → Sign-in method.
2. Áp dụng `firestore.rules` trước khi cập nhật web. Nếu dự án có các collection khác, thay khối `match /drinkRooms/{roomId}` cũ bằng khối `match /drinkRooms/office` trong rules hiện tại để giữ quyền của các collection khác. Với dự án dành riêng cho web này, có thể dùng `firebase deploy --project trasuatrachiu --only firestore:rules` sau khi đăng nhập Firebase CLI bằng tài khoản có quyền.
3. Đưa thư mục `order-drink` lên máy chủ HTTPS, hoặc dùng `firebase deploy --project trasuatrachiu --only hosting` nếu site Hosting dành riêng cho app này.
4. Mở trang chủ trên máy tính hoặc điện thoại. Mọi thiết bị dùng chung phòng `drinkRooms/office`. Link từ nút **Chia sẻ đơn** cũng mở cùng trang.

Quán, khay và ảnh cập nhật trong cùng phòng qua Firestore. Nếu hai người thả vào cùng ô, giao dịch đã lưu trước giữ ô đó. Người còn lại có thể chọn ô khác.

Firebase đăng nhập ẩn danh, nên bất kỳ ai truy cập được web đều có thể xem phòng và tham gia đặt món khi phòng mở. Dữ liệu ở các phòng theo mã cũ vẫn nằm trong Firestore và chưa được chuyển vào phòng chung mới.

## Đặt món

Nhập tên, chọn dung tích nếu có, rồi kéo ảnh vào ô trống hoặc bấm **+**. Mỗi ô là một phần. Chỉnh số ô cạnh tiêu đề khay. Đổi quán khi đã có món sẽ hiện xác nhận hủy cả đơn cũ. Bấm **Chốt đơn** để khóa phòng với bill vẫn xem và sao chép được. Sau khi gửi bill, bấm **Mở đơn mới** để dọn khay và mở lại cùng phòng.

Với MY Coffee, bấm **Topping** trên ô món của bạn để thêm hoặc bỏ topping. Giá topping cộng vào món đó và xuất hiện trong bill gửi quán.

Trong hóa đơn, chọn giảm giá theo **Số tiền (₫)** hoặc **Phần trăm (%)**, nhập mức giảm rồi bấm **Lưu**. Khoản giảm được chia đều theo số ly hoặc phần trong khay. Mức giảm tối đa bằng giá món. Phần dư được chia cho các món còn có thể nhận giảm. Cột **Thành tiền** hiện giá từng dòng món sau giảm. Chọn **Không giảm** để bỏ giảm giá ngay.

## Thông tin giao nước

Ở tab **Gửi quán**, bấm **Lưu thông tin giao** để đồng bộ địa chỉ, số điện thoại và giờ giao qua Firestore. Thông tin đã lưu được điền sẵn trên thiết bị khác và khi mở đơn mới. Người truy cập được web có thể xem thông tin này trong phòng chung.

## Ảnh chung

Bất kỳ ai truy cập được khu **Ảnh chung** đều có thể bấm **Xóa ảnh**, kể cả với ảnh người khác đăng hoặc ảnh cũ. Web hỏi xác nhận trước khi xóa.

Mọi người có thể xem và đăng ảnh kèm lời nhắn tối đa 240 ký tự, kể cả khi phòng đặt món đã đóng. Khu Ảnh chung luôn tải từ `drinkRooms/office/photos` trong Firestore và giữ ảnh qua các đơn. Có thể chọn tệp, bấm **Dán ảnh** hoặc dùng **Ctrl+V / ⌘V**. Web nhận JPG, PNG, WebP và AVIF tối đa 15 MB, rồi thu nhỏ thành JPEG trước khi lưu. Chế độ thử giữ tối đa 20 ảnh gần nhất trong trình duyệt.
