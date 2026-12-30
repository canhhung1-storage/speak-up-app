# Day 04 — Xác Thực Google OAuth 2.0 & JWT (Access/Refresh Token)

- **Giai đoạn:** GĐ 2 — Đăng nhập & Nguồn bài học
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Xây dựng hoàn chỉnh `AuthModule` và `UsersModule` trong NestJS hỗ trợ **Đăng nhập Google (OAuth 2.0)**, phát hành **JWT Access Token + Refresh Token**, bảo vệ route bằng Guard và phân quyền `learner`/`admin`.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-03.md`](./day-03.md).
- Tạo sẵn OAuth 2.0 Client ID trên **Google Cloud Console** (Authorized redirect URI: `http://localhost:3000/api/v1/auth/google/callback`) và điền vào `.env` local.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Cài đặt & thiết kế `UsersModule`:**
  - Cài `@nestjs/passport`, `passport`, `passport-google-oauth20`, `@nestjs/jwt`, `passport-jwt`, `cookie-parser`.
  - Viết `UsersService` với hàm `findOrCreateByGoogleProfile(...)` và `findById(...)` (export ra để `AuthModule` dùng — tuân thủ Modular Monolith).
  - Bổ sung bảng/cột lưu Refresh Token hash (hoặc entity `refresh_tokens` kèm migration nhỏ) để hỗ trợ thu hồi token khi logout.
- [ ] **0:45 – 2:15 | Xây dựng `AuthModule`:**
  - `GoogleStrategy` xác thực với Google và trả profile.
  - `JwtStrategy` xác thực Bearer Access Token.
  - Các endpoints:
    - `GET /api/v1/auth/google` — redirect sang Google.
    - `GET /api/v1/auth/google/callback` — cấp Refresh Token (HttpOnly cookie) và redirect về Frontend kèm mã/token trao đổi an toàn.
    - `POST /api/v1/auth/refresh` — cấp Access Token mới.
    - `POST /api/v1/auth/logout` — xóa cookie & thu hồi Refresh Token.
    - `GET /api/v1/auth/me` — trả thông tin user đang đăng nhập.
- [ ] **2:15 – 3:00 | Guards & Decorators dùng chung:**
  - Tạo `@Public()`, `@CurrentUser()`, `@Roles(UserRole.ADMIN)`.
  - Cấu hình `JwtAuthGuard` và `RolesGuard`.
- [ ] **3:00 – 3:30 | Kiểm thử luồng thật & Bàn giao:**
  - Test đăng nhập bằng tài khoản Google thật trên trình duyệt → lấy Access Token → test `GET /api/v1/auth/me` và `POST /api/v1/auth/refresh` trên Swagger.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 04` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/02-architecture.md` (phần Auth) và `docs/roadmap/day-04.md`. Triển khai `UsersModule` và `AuthModule` với Google OAuth 2.0, JWT Access Token (15m), Refresh Token lưu HttpOnly cookie, `@CurrentUser()`, `@Roles()` và endpoint `/api/v1/auth/me`."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Đăng nhập thành công qua Google OAuth 2.0 tạo được bản ghi mới trong bảng `users`.
- `GET /api/v1/auth/me` trả về `401` khi không có token và trả về `200` + thông tin user khi có Bearer Token.
- `POST /api/v1/auth/refresh` và `logout` hoạt động chính xác.
- Đã commit `feat(api): implement google oauth2 login and jwt refresh token auth`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 05`)*
