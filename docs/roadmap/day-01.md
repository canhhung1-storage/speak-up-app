# Day 01 — Khởi Tạo Monorepo & Mạng Docker `speakup-net`

- **Giai đoạn:** GĐ 1 — Nền tảng & Docker
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ✅ Xong (2026-12-30)
- **Tài liệu kiến trúc liên quan:** [`00-master-architecture.md`](../architecture/00-master-architecture.md), [`01-gateway-nginx.md`](../architecture/01-gateway-nginx.md)

---

## Mục Tiêu Buổi Làm Việc

Thiết lập khung **Monorepo (`pnpm workspace`)**, gói dùng chung `packages/shared`, và toàn bộ mạng Docker nội bộ **`speakup-net`** gồm **Nginx Gateway (`:80`), PostgreSQL (`:5432`), Redis (`:6379`) và RabbitMQ (`:5672` / UI `:15672`)** để làm quen ngay từ ngày đầu theo mô hình vừa học vừa làm.

## Điều Kiện Trước Khi Bắt Đầu

- Đã cài Node.js LTS (v20/22+), `pnpm` và Docker Desktop.
- Đã đọc [`../architecture/00-master-architecture.md`](../architecture/00-master-architecture.md) và [`../../AGENTS.md`](../../AGENTS.md).

## Checklist Công Việc (3–4 Tiếng)

- [x] **0:00 – 0:45 | Khởi tạo pnpm workspace & root config:**
  - Tạo `pnpm-workspace.yaml` khai báo `apps/*` và `packages/*`.
  - Tạo root `package.json` với scripts `dev`, `dev:down`, `infra:up`, `infra:down`, `infra:logs`, `shared:build`, `format`.
  - Cấu hình Prettier & EditorConfig thống nhất.
- [x] **0:45 – 2:00 | Thiết lập mạng `speakup-net` (`infra/docker-compose.yml` & `infra/nginx/default.conf`):**
  - Khai báo bridge network `speakup-net`.
  - Service `postgres` (PostgreSQL 16 Alpine, `15432:5432`, volume persistent, healthcheck).
  - Service `redis` (Redis 7 Alpine, `16379:6379`, volume persistent, healthcheck `redis-cli ping`).
  - Service `rabbitmq` (`rabbitmq:3-management-alpine`, AMQP `15672:5672` và Management UI `25672:15672`).
  - Service `nginx` (`nginx:alpine`, mount `infra/nginx/default.conf`, mở cổng `8080:80`, sẵn sàng proxy `/api/*` và `/*`, có `/healthz`).
  - Tạo `.env.example` đầy đủ biến cho Postgres, Redis, RabbitMQ, JWT, Google OAuth và tự động copy ra `.env` local qua `infra/scripts/dev-up.mjs`.
- [x] **2:00 – 2:45 | Khởi tạo `packages/shared`:**
  - Cấu hình TypeScript build cho `packages/shared`.
  - Tạo các enum cốt lõi: `UserRole`, `TrackType` (`MAIN`, `VOCABULARY`, `MINI_STORY`, `POV`, `COMMENTARY`), `MediaSourceType` (`GITHUB_URL`, `S3_KEY`), `LessonProgressStatus`.
- [x] **2:45 – 3:30 | Kiểm thử hạ tầng & Bàn giao:**
  - Chạy 1 lệnh `pnpm dev`, kiểm tra cả 4 container đều `healthy`.
  - Mở `http://localhost:25672` xem giao diện RabbitMQ Management UI (`200`), test `redis-cli ping` trả `PONG`, Nginx `:8080/healthz` trả `speakup-nginx-ok` và Postgres (`localhost:15432`) nhận kết nối thành công.
  - Cập nhật `docs/PROGRESS.md` và sẵn sàng commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình bắt đầu `Day 01` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/architecture/00-master-architecture.md`, `docs/architecture/01-gateway-nginx.md` và `docs/roadmap/day-01.md`. Khởi tạo pnpm workspace, `infra/docker-compose.yml` với mạng `speakup-net` (Nginx `:80`, PostgreSQL 16, Redis 7, RabbitMQ 3 Management), `infra/nginx/default.conf`, `.env.example`, và `packages/shared`."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- `docker compose -f infra/docker-compose.yml up -d` chạy xanh cả Nginx, PostgreSQL, Redis, RabbitMQ trong mạng `speakup-net`.
- Truy cập được RabbitMQ Management UI tại `http://localhost:25672` và Nginx tại `http://localhost:8080`.
- `pnpm --filter @speak-up/shared build` biên dịch không lỗi.
- `git status` không có `.env`; đã commit `chore(infra): initialize pnpm monorepo and speakup-net docker stack`.

## Ghi Chú Cuối Buổi

- **2026-12-30:** Hoàn thành 100% `Day 01` theo **Phương án 1 (Hybrid 1-lệnh `pnpm dev`)**. Bỏ `container_name` cứng trong `docker-compose.yml` để tránh đụng container cũ `speakup-redis` trên máy host. Cả 4 dịch vụ (`nginx`, `postgres`, `redis`, `rabbitmq`) đều `healthy`, `@speak-up/shared` build sạch. Buổi sau sang [`day-02.md`](./day-02.md) khởi tạo NestJS API trong `apps/api`.
