# Hướng dẫn đưa website lên Firebase

Đã có sẵn: cấu hình Firebase (js/config.js), 2 email quản trị, firestore.rules, firebase.json, .firebaserc.

## Bước 1 – Trên Firebase Console (project websitebenhvien)
1. **Firestore Database** → Create database → chọn **Production mode** → chọn khu vực (asia-southeast1).
2. **Authentication** → Sign-in method → bật **Email/Password** → tab Users → **Add user** cho 2 email:
   - viethoangmuvodich123@gmail.com (Quản trị viên)
   - nguyenviethoangmtp123@gmail.com (Nhân viên)
   Tự đặt mật khẩu cho từng người (không gửi mật khẩu cho ai).

## Bước 2 – Cài công cụ (một lần)
1. Cài Node.js bản LTS từ https://nodejs.org
2. Mở CMD/Terminal: `npm install -g firebase-tools`
3. `firebase login` (đăng nhập tài khoản Google đang sở hữu project)

## Bước 3 – Đưa web lên
Mở CMD trong thư mục WebsiteBenhVien_v2 rồi chạy:
```
firebase deploy --only firestore:rules,hosting
```
Kết thúc sẽ hiện địa chỉ: https://websitebenhvien.web.app (mở được trên mọi thiết bị).

## Bước 4 – Nạp dữ liệu mẫu (một lần)
1. Vào https://websitebenhvien.web.app/admin/login.html, đăng nhập bằng email quản trị.
2. Menu **Hệ thống** → bấm **Khôi phục dữ liệu nội dung mẫu** (đẩy khoa, bác sĩ, dịch vụ... lên Firebase).
3. (Tuỳ chọn) bấm **Tạo lịch hẹn mẫu** để thống kê có số liệu.

## Chạy thử trên máy (không cần Firebase)
Mở thư mục bằng VS Code → Live Server, hoặc `python -m http.server` rồi vào http://localhost:8000.
Nếu mở bằng localhost mà vẫn thấy Firebase hoạt động thì dữ liệu đang dùng chung; nếu không tải được Firebase, web tự chuyển sang LocalStorage
(đăng nhập thử: admin / admin123 hoặc nhanvien / nv123456).

## Lưu ý
- Số hotline và email trong web là số giả lập, không gọi thử.
- Ảnh tải lên trong trang quản trị được tự thu nhỏ để vừa giới hạn 1MB/tài liệu của Firestore.
- Người bệnh không nên nhập thông tin cá nhân thật khi thử trên web công khai.

## Tài khoản Lễ tân (đã cấu hình sẵn)
Email lễ tân: emlolichoido123@gmail.com (đã có trong config.js và firestore.rules).
Việc cần làm: Firebase Console → Authentication → Users → **Add user** với email này và mật khẩu tự đặt, rồi deploy lại rules + hosting.
Muốn thêm người khác: thêm vào ROLE_BY_EMAIL (config.js) và danh sách email trong firestore.rules, rồi deploy lại.

Vai trò: **admin** (toàn quyền, xem nhật ký, tài khoản), **staff** (lịch hẹn, chat, sửa nội dung), **reception** (lịch hẹn, tiếp đón, chat).

## Bảo mật nên làm
- Authentication → Settings → User actions: **tắt "Enable create (sign-up)"** để người ngoài không tự tạo tài khoản.
- Không dùng email của lễ tân trong config trước khi đã tạo tài khoản xong.
