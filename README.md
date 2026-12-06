# Atelier Forma — Architecture & Interior Design Landing Page

Landing page cho studio kiến trúc & thiết kế nội thất, xây bằng **React + Vite** (không dùng thư viện UI/router ngoài React).

## Tính năng

- **Trang chủ:** Hero, dự án tiêu biểu, About/Philosophy, Dịch vụ, Quy trình 5 bước, Testimonial/đối tác, CTA + Footer.
- **Dự án (Portfolio):** danh sách dự án với bộ lọc danh mục (Residential/Commercial/Hospitality/Interior/Renovation) + năm + địa điểm.
- **Chi tiết dự án:** gallery ảnh (lightbox phóng to), metadata (khách hàng, địa điểm, diện tích, năm, phạm vi, kiến trúc sư), câu chuyện thiết kế/vật liệu, dự án liên quan.
- **Studio:** lịch sử, giá trị cốt lõi, đội ngũ, nút tải hồ sơ năng lực.
- **Liên hệ:** form tư vấn (họ tên, liên hệ, loại công trình, ngân sách, diện tích, thời gian, mô tả) + thông tin văn phòng + bản đồ.
- **Dark mode:** nút chuyển Sáng/Tối trên navbar, lưu lựa chọn bằng `localStorage`.
- **Responsive:** desktop / tablet / mobile.
- **SEO cơ bản:** meta title/description/OG trong `index.html`.

## Công nghệ

- React 18
- Vite 5
- CSS thuần (design tokens, không framework CSS)

## Chạy dự án

Yêu cầu: Node.js (khuyến nghị 18+).

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra (thường là `http://localhost:5173`).

Build production:

```bash
npm run build
npm run preview
```

Tự kiểm tra nhanh nội dung bắt buộc:

```bash
node scripts/selfcheck.mjs
```

## Cấu trúc

```text
.
├── index.html
├── package.json
├── vite.config.js
├── scripts/
│   └── selfcheck.mjs
└── src/
    ├── main.jsx
    ├── App.jsx
    └── index.css
```

## Ghi chú

- Ảnh minh họa dùng Unsplash (URL ngoài) nên cần kết nối mạng khi xem.
- Form liên hệ và dữ liệu dự án là **demo phía client** (chưa có backend/API lưu trữ).
- Đây là mã nguồn giao diện mẫu; nội dung/hình ảnh/brand có thể thay theo dự án thực tế.
