# Day 02 — Khởi Tạo NestJS API, TypeORM Migrations & Swagger

- **Giai đoạn:** GĐ 1 — Nền tảng & Hạ tầng
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Khởi tạo ứng dụng Backend **NestJS** trong `apps/api` với cấu trúc **Modular Monolith**, kết nối thành công PostgreSQL qua **TypeORM (chế độ Migrations)**, bật Swagger/OpenAPI và API Healthcheck.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-01.md`](./day-01.md) — Docker Postgres + MinIO chạy ổn định.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Scaffold `apps/api` (NestJS + TypeScript):**
  - Khởi tạo NestJS project trong `apps/api`, liên kết dependency tới `@speak-up/shared`.
  - Cấu hình global prefix `/api/v1`, CORS cho Angular (`http://localhost:4200`), và Global `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`).
- [ ] **0:45 – 1:45 | Cấu hình Typed Config & TypeORM + Migrations:**
  - Dùng `@nestjs/config` + validate biến môi trường (Joi hoặc class-validator) để fail-fast nếu thiếu `.env`.
  - Tạo `apps/api/src/database/data-source.ts` dùng riêng cho TypeORM CLI.
  - Cấu hình `TypeOrmModule.forRootAsync(...)` với **`synchronize: false`** bắt buộc.
  - Thêm scripts trong `apps/api/package.json`: `migration:generate`, `migration:run`, `migration:revert`.
- [ ] **1:45 – 2:45 | Common Layer, Swagger & Healthcheck:**
  - Tạo Global `HttpExceptionFilter` trả format lỗi JSON thống nhất.
  - Tích hợp `@nestjs/swagger` tại `/api/docs` (hỗ trợ Bearer Auth).
  - Tạo endpoint `GET /api/v1/health` kiểm tra trạng thái API và kết nối PostgreSQL (`SELECT 1`).
- [ ] **2:45 – 3:30 | Kiểm thử & Bàn giao:**
  - Chạy API dev mode, test `GET /api/v1/health` trả `200 OK` và mở `/api/docs` kiểm tra giao diện Swagger.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 02` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/PROGRESS.md`, `docs/02-architecture.md` và `docs/roadmap/day-02.md`. Khởi tạo NestJS trong `apps/api`, cấu hình `@nestjs/config`, TypeORM với `synchronize: false` + `data-source.ts` cho migrations, Swagger `/api/docs` và endpoint `GET /api/v1/health`."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- `pnpm --filter @speak-up/api start:dev` khởi động không lỗi.
- `GET http://localhost:3000/api/v1/health` trả về trạng thái `ok` cùng trạng thái DB `up`.
- Mở được `http://localhost:3000/api/docs` hiển thị Swagger UI.
- Đã commit `feat(api): bootstrap nestjs app with typeorm migrations, swagger, and healthcheck`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 03`)*
