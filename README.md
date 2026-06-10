# Rosie Skin - Website Skincare

Rosie Skin là website bán mỹ phẩm skincare được xây dựng bằng HTML, CSS và JavaScript thuần. Giao diện dùng Bootstrap 5, Bootstrap Icons và dữ liệu demo được quản lý ở phía trình duyệt bằng `localStorage`.

## Chức năng chính

- Trang chủ giới thiệu thương hiệu, banner, danh mục và sản phẩm nổi bật.
- Danh sách sản phẩm, lọc/tìm kiếm sản phẩm và trang chi tiết sản phẩm.
- Giỏ hàng, wishlist và thanh toán đơn hàng.
- Đăng ký, đăng nhập, đăng xuất và theo dõi đơn hàng.
- Tư vấn loại da, xây dựng routine skincare và trang blog kiến thức làm đẹp.
- Khu vực admin để quản lý sản phẩm, đơn hàng, tài khoản, thương hiệu, bài viết, loại da và vấn đề da.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- LocalStorage/SessionStorage

## Cấu trúc thư mục

```text
skincare-website/
├── admin/                  # Các trang quản trị
├── css/                    # File giao diện
├── images/                 # Logo, banner, ảnh sản phẩm
├── js/                     # JavaScript xử lý dữ liệu và chức năng
├── index.html              # Trang chủ
├── products.html           # Trang danh sách sản phẩm
├── product-detail.html     # Trang chi tiết sản phẩm
├── cart.html               # Giỏ hàng
├── checkout.html           # Thanh toán
├── wishlist.html           # Sản phẩm yêu thích
├── skin-quiz.html          # Tư vấn da
├── routine-builder.html    # Xây dựng routine skincare
├── blog.html               # Blog
└── contact.html            # Liên hệ
```

## Cách clone source code từ GitHub

Yêu cầu máy đã cài Git. Mở Terminal, Command Prompt hoặc PowerShell rồi chạy:

```bash
git clone <URL_REPOSITORY_GITHUB>
```

Ví dụ:

```bash
git clone https://github.com/your-username/skincare-website.git
```

Sau đó di chuyển vào thư mục dự án:

```bash
cd skincare-website
```

## Cách chạy website

Dự án là website tĩnh nên không cần cài thư viện backend. Có thể chạy bằng Python HTTP server:

```bash
python -m http.server 8000
```

Sau đó mở trình duyệt và truy cập:

```text
http://localhost:8000
```

Trang admin:

```text
http://localhost:8000/admin/
```

Nếu máy dùng `python3` thay vì `python`, chạy:

```bash
python3 -m http.server 8000
```

## Ghi chú

- Website dùng Bootstrap qua CDN, nên cần có kết nối internet để tải đầy đủ CSS và icon.
- Dữ liệu giỏ hàng, tài khoản, wishlist và đơn hàng được lưu trong trình duyệt bằng `localStorage`/`sessionStorage`.
- Nếu muốn reset dữ liệu demo trên trình duyệt, có thể xóa site data hoặc clear localStorage trong DevTools.
