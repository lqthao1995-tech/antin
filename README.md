# An Tín WMS – Quản lý kho hàng nhập khẩu

Ứng dụng web quản lý kho cho hàng nhập khẩu của Công ty TNHH Khoa học Kỹ thuật An Tín: nhập kho, xuất kho, tồn kho, kiểm kê, lịch sử và báo cáo. Giao diện tối ưu cho điện thoại, dùng tốt trên máy tính.

## Chức năng

- **Trang chủ**: Tổng nhập / Tổng xuất / Tồn kho (bấm vào xem chi tiết theo nhà cung cấp → nhóm hàng → model), thao tác nhanh, cảnh báo tồn kho, hoạt động gần đây.
- **Nhập xuất**: phiếu nhiều mặt hàng; nhập theo nhà cung cấp, số tờ khai, lô hàng; xuất cho khách hàng hoặc dự án. Số phiếu tự đánh (PN-/PX-). Không cho xuất quá tồn.
- **Quét mã**: dùng máy quét mã vạch USB (hoạt động như bàn phím) – quét SKU hoặc model vào ô "Quét mã" là thêm hàng vào phiếu.
- **Kho hàng**: danh mục có ảnh, nhóm hàng, lọc Còn hàng / Sắp hết / Hết hàng, thẻ chi tiết từng mặt hàng.
- **Lịch sử**: lọc theo loại phiếu, ngày, công ty, dự án, tờ khai; chép sang Excel.
- **Kiểm kê**: nhập số đếm thực tế, app tự tạo phiếu điều chỉnh.
- **Báo cáo**: theo tháng / quý / năm – xuất theo khách hàng, nhập theo nhà cung cấp, theo nhóm hàng, mặt hàng xuất nhiều nhất.
- **Cài đặt**: thông tin công ty, nhập danh mục từ Excel (dán), chép danh mục ra Excel, tài khoản và phân quyền.
- **Đăng nhập & phân quyền** (khi nối Firebase): mỗi người một tài khoản, dữ liệu đồng bộ giữa mọi điện thoại, quyền được Firebase kiểm soát.

## Cấu trúc thư mục

```
an-tin-wms/
├── index.html        # Toàn bộ ứng dụng (HTML + CSS + JavaScript)
├── logo.png          # Logo An Tín
├── favicon.png       # Biểu tượng tab trình duyệt
├── firebase-config.js # ĐIỀN cấu hình Firebase + email Quản trị chính
├── firestore.rules   # Luật bảo mật dán vào Firebase (phân quyền)
├── manifest.webmanifest, sw.js, icon-*.png, apple-touch-icon.png  # Cài lên điện thoại (PWA)
├── images/           # Ảnh sản phẩm (đặt tên theo model)
└── data/seed.json    # Dữ liệu ban đầu: 35 mặt hàng + 3 phiếu "Nhập lần 1"
```

Không cần cài đặt hay build. Thư viện biểu tượng (Lucide) và phông chữ (Be Vietnam Pro) tải từ CDN.

## Đưa lên GitHub và chạy bằng GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `an-tin-wms`).
2. Tải toàn bộ nội dung thư mục này lên (nút **Add file → Upload files**, kéo thả cả thư mục `images` và `data`), rồi bấm **Commit changes**.
3. Vào **Settings → Pages** → mục *Build and deployment* chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)` → **Save**.
4. Sau 1–2 phút, app chạy tại `https://<tên-tài-khoản>.github.io/an-tin-wms/`.

> Mở trực tiếp file `index.html` bằng cách nhấp đúp sẽ không nạp được dữ liệu mẫu (trình duyệt chặn đọc file cục bộ). Hãy chạy qua GitHub Pages, hoặc trên máy dùng lệnh `python -m http.server` trong thư mục này rồi mở `http://localhost:8000`.

## Cài lên điện thoại như một ứng dụng

App là PWA: cài được lên màn hình chính, mở toàn màn hình, có biểu tượng An Tín và mở được cả khi mất mạng.

- **iPhone / iPad (Safari)**: mở link GitHub Pages → bấm nút **Chia sẻ** → **Thêm vào MH chính** → **Thêm**.
- **Android (Chrome)**: mở link → menu **⋮** → **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**).

Khi sửa code hoặc `firebase-config.js` và đưa lên lại, hãy tăng số phiên bản trong `sw.js` (ví dụ `antin-wms-v3` → `antin-wms-v4`) để điện thoại tải bản mới.

## Hai chế độ chạy

| | Chưa điền `firebase-config.js` | Đã điền `firebase-config.js` |
|---|---|---|
| Đăng nhập | Không | Email + mật khẩu |
| Dữ liệu | Riêng từng máy (trình duyệt) | Dùng chung, đồng bộ mọi máy |
| Phân quyền | Không (ai mở cũng toàn quyền) | 4 vai trò, Firebase chặn quyền |

## Vai trò

| Vai trò | Số TK | Được làm |
|---|---|---|
| **Quản trị chính** | 1 | Toàn quyền + tạo tài khoản, cấp / đổi / khoá quyền người khác |
| **Quản lý** | 1 | Nhập xuất, kiểm kê, sửa / xoá hàng hoá và phiếu, báo cáo, cài đặt. **Không** phân quyền |
| **Nhập xuất kho** | 2 | Chỉ **tạo** phiếu nhập / xuất, xem tồn, lịch sử. **Không** sửa, **không** xoá |
| **Theo dõi** | 2 | Chỉ xem tồn kho, lịch sử, báo cáo |

Quyền được kiểm tra hai lớp: app ẩn nút không được dùng, và luật `firestore.rules` trên máy chủ Firebase từ chối mọi thao tác vượt quyền (kể cả khi ai đó cố sửa code trên máy mình).

## Bật đăng nhập & dùng chung dữ liệu (Firebase – miễn phí)

Làm một lần, khoảng 15 phút, trên máy tính.

**1. Tạo dự án**
- Vào https://console.firebase.google.com → **Create a project** → đặt tên (ví dụ `an-tin-wms`) → có thể tắt Google Analytics → **Create**.

**2. Bật đăng nhập bằng email**
- Menu trái **Build → Authentication → Get started** → tab **Sign-in method** → **Email/Password** → bật **Enable** (dòng đầu) → **Save**.
- Tab **Users → Add user**: nhập email và mật khẩu của **Quản trị chính** (ví dụ `quantri@antin.vn`). Đây là tài khoản duy nhất được cấp quyền.
- Tab **Settings → Authorized domains → Add domain**: thêm `<tên-tài-khoản-github>.github.io`.

**3. Tạo cơ sở dữ liệu**
- **Build → Firestore Database → Create database** → chọn vị trí `asia-southeast1 (Singapore)` → **Start in production mode** → **Create**.
- Mở tab **Rules**, xoá hết nội dung cũ. Mở file `firestore.rules`, **sửa email ở dòng `OWNER_EMAIL`** thành email Quản trị chính ở bước 2, rồi dán toàn bộ vào → **Publish**.

**4. Lấy cấu hình cho app**
- Bấm bánh răng ⚙ → **Project settings** → kéo xuống **Your apps** → bấm biểu tượng **`</>`** (Web) → đặt tên → **Register app**.
- Firebase hiện một đoạn `const firebaseConfig = { apiKey: ..., authDomain: ..., projectId: ..., ... }`. Sao chép phần trong ngoặc `{ ... }`.
- Mở `firebase-config.js`, thay `window.FIREBASE_CONFIG = null;` bằng `window.FIREBASE_CONFIG = { ...dán vào đây... };` và sửa `window.OWNER_EMAIL` thành email Quản trị chính.
  (Trên GitHub có thể sửa trực tiếp: mở file → biểu tượng bút chì → sửa → **Commit changes**.)

**5. Đăng nhập lần đầu**
- Mở app, đăng nhập bằng tài khoản Quản trị chính. Lần đầu app tự nạp dữ liệu ban đầu (35 mặt hàng, 3 phiếu nhập) lên Firebase.
- Vào **Cài đặt → Phân quyền sử dụng → Tạo tài khoản mới**: nhập họ tên, email, mật khẩu ban đầu, chọn vai trò. Tạo 5 tài khoản: 2 Nhập xuất kho, 2 Theo dõi, 1 Quản lý.
- Gửi email + mật khẩu ban đầu cho từng người. Họ có thể tự đổi mật khẩu ở **Cài đặt → Tài khoản của bạn → Đổi mật khẩu** (Firebase gửi email đổi mật khẩu).

**Quản lý tài khoản về sau**
- Đổi vai trò: chọn lại trong danh sách **Người dùng**.
- Thu hồi quyền: chọn **Khoá – không vào được** (người đó đăng nhập sẽ thấy "Đang chờ cấp quyền").
- Quên mật khẩu: bấm **Gửi email đặt lại mật khẩu** cạnh tên người đó, hoặc họ bấm **Quên mật khẩu?** ở màn hình đăng nhập.
- Xoá hẳn tài khoản: Firebase Console → Authentication → Users → ⋮ → Delete account.

**Chi phí**: gói miễn phí (Spark) của Firebase đủ cho 6 người dùng một kho (giới hạn 50.000 lượt đọc, 20.000 lượt ghi mỗi ngày, 1 GB dữ liệu). Không cần thẻ thanh toán.

`apiKey` trong `firebase-config.js` được phép công khai – đó là mã nhận diện dự án, không phải mật khẩu. Bảo mật nằm ở `firestore.rules`.

## Dữ liệu khi chưa nối Firebase

- Dữ liệu lưu trong **trình duyệt của từng máy** (localStorage). Lần đầu mở, app nạp `data/seed.json`.
- Mỗi máy có dữ liệu riêng, không đồng bộ. Dùng **Cài đặt → Sao lưu dữ liệu** để tải / khôi phục file `.json`.
- Dữ liệu đã nhập ở chế độ này **không tự chuyển** sang Firebase.

## Lưu ý bảo mật

Repository **công khai** thì ai cũng xem được `data/seed.json` (danh mục, số lượng, nhà cung cấp) và ảnh sản phẩm. Nếu không muốn công khai, hãy để repository ở chế độ **Private** (GitHub Pages cho repo private cần gói trả phí), hoặc xoá bớt dữ liệu trong `seed.json` trước khi đưa lên.

## Thêm / sửa danh mục

- Trong app: **Kho hàng → Thêm**, hoặc **Cài đặt → Nhập danh mục từ Excel** (dán các cột: SKU, Tên tiếng Việt, Tên tiếng Anh, Model, Thương hiệu, HS Code, Nhóm hàng, Quy cách, Xuất xứ, Nhà cung cấp, ĐVT, Tồn tối thiểu).
- Hoặc sửa trực tiếp `data/seed.json`, thêm ảnh vào `images/` và ghi đường dẫn `"image": "images/TEN.jpg"`. Dữ liệu mẫu chỉ được nạp một lần (lần đầu Quản trị chính đăng nhập, hoặc khi trình duyệt chưa có dữ liệu ở chế độ không Firebase).
