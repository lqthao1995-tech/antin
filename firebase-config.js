// ============================================================
//  CẤU HÌNH FIREBASE CHO AN TÍN WMS
//  Làm theo mục "Bật đăng nhập & dùng chung dữ liệu" trong README.md
// ============================================================

// 1) Dán đoạn cấu hình Firebase của em vào đây, thay cho null.
//    (Firebase Console → Project settings → Your apps → Web app → SDK setup and configuration → Config)
//    Ví dụ:
//    window.FIREBASE_CONFIG = {
//      apiKey: "AIza....",
//      authDomain: "an-tin-wms.firebaseapp.com",
//      projectId: "an-tin-wms",
//      storageBucket: "an-tin-wms.appspot.com",
//      messagingSenderId: "1234567890",
//      appId: "1:1234567890:web:abcdef"
//    };
//    Để null thì app chạy chế độ "lưu trên máy", không cần đăng nhập.
window.FIREBASE_CONFIG = null;

// 2) Email của tài khoản Quản trị chính (người duy nhất được cấp quyền cho người khác).
//    Phải giống hệt email trong file firestore.rules.
window.OWNER_EMAIL = "quantri@antin.vn";
