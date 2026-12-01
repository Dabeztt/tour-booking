# Tour Booking Web Application

Ứng dụng web đặt tour du lịch xây dựng bằng **MERN Stack** (MongoDB, Express.js, React, Node.js), tích hợp thanh toán **PayPal** và trang quản trị (Admin Dashboard).

## Tính năng chính

- **Người dùng (Client):**
  - Xem danh sách tour, tour nổi bật, tìm kiếm tour theo địa điểm / khoảng cách / số lượng khách.
  - Xem chi tiết tour, đánh giá (review) và xếp hạng sao.
  - Đăng ký, đăng nhập (xác thực JWT qua HTTP-only cookie), quản lý thông tin cá nhân.
  - Đặt tour và thanh toán trực tuyến qua PayPal SDK, xem lịch sử tour đã đặt.
- **Quản trị viên (Admin):**
  - Quản lý tour, người dùng, đơn đặt tour (booking) và đánh giá (review).

## Công nghệ sử dụng

- **Frontend:** React 18, React Router v6, Bootstrap 5, Reactstrap, PayPal JS SDK
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JSON Web Token (JWT), bcryptjs

## Cấu trúc thư mục

```text
tour-booking/
├── backend/              # REST API server (Express + MongoDB)
│   ├── controllers/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   └── index.js
├── frontend/             # React SPA client
│   ├── public/
│   ├── src/
│   └── .env.example
├── .gitignore
└── README.md
```

## Cài đặt & chạy dự án

### Yêu cầu môi trường

- [Node.js](https://nodejs.org/) (khuyến nghị v18+)
- Tài khoản [MongoDB Atlas](https://www.mongodb.com/atlas) hoặc MongoDB local
- Tài khoản [PayPal Developer](https://developer.paypal.com/) (lấy Sandbox Client ID để test thanh toán)

### 1. Cấu hình và chạy Backend

```bash
cd backend
npm install
```

Tạo file `.env` từ file mẫu:

```bash
cp .env.example .env
```

Cập nhật các giá trị trong `backend/.env`:

```env
PORT=4000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/tour_booking?retryWrites=true&w=majority
JWT_SECRET_KEY=your_jwt_secret_key_here
```

Khởi chạy server backend:

```bash
# Chạy chế độ phát triển (tự reload với nodemon)
npm run start-dev

# Hoặc chạy thông thường
npm start
```

Backend mặc định chạy tại `http://localhost:4000`.

### 2. Cấu hình và chạy Frontend

Mở terminal mới:

```bash
cd frontend
npm install
```

Tạo file `.env` từ file mẫu:

```bash
cp .env.example .env
```

Cập nhật các giá trị trong `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:4000/api/v1
REACT_APP_PAYPAL_CLIENT_ID=your_paypal_client_id_here
```

Khởi chạy ứng dụng frontend:

```bash
npm start
```

Frontend mặc định chạy tại `http://localhost:3000`.

## Ghi chú bảo mật

- Không bao giờ commit file `.env` chứa chuỗi kết nối database hoặc secret key lên Git.
- Để đăng nhập quyền Admin, hãy tạo tài khoản trong MongoDB có trường `role: "admin"`.
