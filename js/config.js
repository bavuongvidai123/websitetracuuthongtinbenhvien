// ===== CẤU HÌNH CHUNG =====
const HOSPITAL = {
  name: "Bệnh viện Đa khoa Quốc tế An Lão",
  short: "BVĐK Quốc tế An Lão",
  address: "Thôn Câu Hạ A, xã An Quang, TP. Hải Phòng",
  hotline: "0225 3825 888",
  emergency: "0225 3825 888",   // cấp cứu 24/7
  booking: "0225 3825 888",     // đặt lịch khám
  email: "bvquocteanlao@gmail.com",
  hours: "Thứ 2 - Thứ 7: 07:00 - 17:00 · Cấp cứu 24/7"
};

// ===== FIREBASE =====
// Dán đoạn firebaseConfig (từ Firebase Console) vào đây để web chạy online dùng chung nhiều thiết bị.
// Để null thì web tự lưu dữ liệu trong trình duyệt (LocalStorage).
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAiG0Cs6pNzOx3FABYFbKjjwjZzB_N9OYk",
  authDomain: "websitebenhvien.firebaseapp.com",
  projectId: "websitebenhvien",
  storageBucket: "websitebenhvien.firebasestorage.app",
  messagingSenderId: "232642936649",
  appId: "1:232642936649:web:ff31420cb97bac63986498"
};
/* Ví dụ:
const FIREBASE_CONFIG = {
  apiKey: "...", authDomain: "xxx.firebaseapp.com", projectId: "xxx",
  storageBucket: "xxx.appspot.com", messagingSenderId: "...", appId: "..."
};
*/
// Email đăng nhập (đã tạo ở Firebase Authentication) và vai trò: "admin" hoặc "staff"
const ROLE_BY_EMAIL = {
  "viethoangmuvodich123@gmail.com": "admin",
  "nguyenviethoangmtp123@gmail.com": "staff",
  "emlolichoido123@gmail.com": "reception"
};
