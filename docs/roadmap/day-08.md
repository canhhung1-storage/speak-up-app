# Day 08 — Luồng Đăng Nhập Google Trên Web, Auth Signal Store & Guards

- **Giai đoạn:** GĐ 3 — Khung Web Angular
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Kết nối hoàn chỉnh luồng **Đăng nhập Google** giữa Angular và NestJS, quản lý trạng thái đăng nhập bằng **Angular Signals (`AuthStore`)**, tự động đính kèm Bearer Token & tự động refresh token khi hết hạn (`401`).

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-07.md`](./day-07.md) và [`day-04.md`](./day-04.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:00 | Xây dựng `AuthStore` (Angular Signals):**
  - State: `user = signal<UserProfile | null>(null)`, `accessToken = signal<string | null>(null)`, `isLoading = signal(true)`.
  - Computed: `isAuthenticated = computed(() => !!this.user())`, `isAdmin = computed(...)`.
  - Methods: `initSession()` (gọi `/auth/refresh` + `/auth/me` khi F5 trang), `loginWithGoogle()`, `logout()`.
- [ ] **1:00 – 2:00 | Auth Interceptor & Route Guards:**
  - `authInterceptor`: tự gắn header `Authorization: Bearer <token>` và `withCredentials: true`.
  - Xử lý tự động refresh token 1 lần khi gặp `401 Unauthorized` (tránh vòng lặp vô hạn nếu refresh cũng fail → chuyển về `/login`).
  - `authGuard` bảo vệ các route cần đăng nhập; `guestGuard` chuyển hướng khỏi `/login` nếu đã đăng nhập.
- [ ] **2:00 – 3:00 | Màn hình Login & Profile Header:**
  - Thiết kế trang `/login` sạch, chuyên nghiệp với nút **"Tiếp tục với Google"** và giới thiệu ngắn 3 bước Deep Learning.
  - Tạo route `/auth/callback` xử lý chuyển hướng về `/dashboard` sau khi Google OAuth thành công.
  - Hiển thị Avatar, Tên người dùng và nút Đăng xuất trong App Shell.
- [ ] **3:00 – 3:30 | Kiểm thử End-to-End Auth & Bàn giao:**
  - Test toàn bộ kịch bản: chưa login vào `/dashboard` bị đẩy về `/login` → login Google → vào `/dashboard` thấy tên & avatar → F5 trang vẫn giữ đăng nhập → bấm Đăng xuất về `/login`.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 08` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/02-architecture.md` (mục 3) và `docs/roadmap/day-08.md`. Triển khai `AuthStore` bằng Angular Signals, `authInterceptor` (tự gắn Bearer token + auto refresh khi 401), `authGuard`, màn hình `/login` với nút Google Sign-In và hiển thị avatar/logout trong App Shell."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Đăng nhập Google từ Angular Web hoạt động trọn vẹn, F5 giữ phiên đăng nhập.
- Token hết hạn được tự động refresh không văng người dùng ra ngoài.
- Đăng xuất xóa sạch state và cookie ở cả FE và BE.
- Đã commit `feat(web): implement google sign-in flow, signal auth store, and guards`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 09` — bắt đầu vào trái tim của app: Deep Learning!)*
