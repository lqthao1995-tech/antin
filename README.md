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
- **Cài đặt**: thông tin công ty, nhập danh mục từ Excel (dán), chép danh mục ra Excel, sao lưu / khôi phục dữ liệu.

## Cấu trúc thư mục

```
an-tin-wms/
├── index.html        # Toàn bộ ứng dụng (HTML + CSS + JavaScript)
├── logo.png          # Logo An Tín
├── favicon.png       # Biểu tượng tab trình duyệt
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

Khi sửa code và đưa lên lại, hãy tăng số phiên bản trong `sw.js` (ví dụ `antin-wms-v2` → `antin-wms-v3`) để điện thoại tải bản mới.

## Dữ liệu được lưu ở đâu

Khi chạy ngoài Claude (GitHub Pages, máy cá nhân), app ở **chế độ độc lập**:

- Dữ liệu lưu trong **trình duyệt của từng máy** (localStorage). Lần đầu mở, app nạp `data/seed.json`.
- Mỗi máy / mỗi trình duyệt có dữ liệu riêng, **không tự đồng bộ** giữa nhiều người.
- Vào **Cài đặt → Sao lưu dữ liệu** để tải file `.json` thường xuyên, và dùng **Khôi phục từ file** để chuyển sang máy khác.
- Ảnh tải lên ở chế độ này được thu nhỏ và lưu trong trình duyệt (dung lượng trình duyệt khoảng 5 MB).

Phân quyền theo vai trò (Quản trị, Quản lý, Nhập xuất kho, Theo dõi), nhật ký theo người dùng và đồng bộ dữ liệu nhiều người cùng lúc chỉ hoạt động khi app chạy trong Claude, vì phần lưu trữ và tài khoản do Claude cung cấp. Muốn có các chức năng này trên web riêng, cần nối app với một hệ thống lưu trữ và đăng nhập (ví dụ Firebase hoặc Supabase).

## Lưu ý bảo mật

Repository **công khai** thì ai cũng xem được `data/seed.json` (danh mục, số lượng, nhà cung cấp) và ảnh sản phẩm. Nếu không muốn công khai, hãy để repository ở chế độ **Private** (GitHub Pages cho repo private cần gói trả phí), hoặc xoá bớt dữ liệu trong `seed.json` trước khi đưa lên.

## Thêm / sửa danh mục

- Trong app: **Kho hàng → Thêm**, hoặc **Cài đặt → Nhập danh mục từ Excel** (dán các cột: SKU, Tên tiếng Việt, Tên tiếng Anh, Model, Thương hiệu, HS Code, Nhóm hàng, Quy cách, Xuất xứ, Nhà cung cấp, ĐVT, Tồn tối thiểu).
- Hoặc sửa trực tiếp `data/seed.json`, thêm ảnh vào `images/` và ghi đường dẫn `"image": "images/TEN.jpg"`. Dữ liệu mẫu chỉ được nạp khi trình duyệt chưa có dữ liệu – bấm **Cài đặt → Về dữ liệu mẫu ban đầu** để nạp lại.
