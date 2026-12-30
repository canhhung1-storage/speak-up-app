# Bảng Theo Dõi Tiến Độ & Bàn Giao Phiên Làm Việc (`PROGRESS.md`)

> **Mục đích:** Dự án **vừa học vừa làm** dài hơi với lịch code ngắt quãng (**3–4 tiếng/buổi**). File này giúp bạn và AI chỉ mất **2 phút** để bắt nhịp lại sau bất kỳ khoảng nghỉ nào.

---

## Đang Dừng Ở Đâu & Việc Cần Làm Tiếp Theo

- **Cập nhật gần nhất:** 2026-12-30
- **Mốc vừa hoàn thành:** `Day 01` — Khởi tạo Monorepo (`pnpm`), gói `@speak-up/shared`, mạng Docker `speakup-net` (Nginx `:8080`, PostgreSQL `:15432`, Redis `:16379`, RabbitMQ `:15672` / UI `:25672`) và lệnh 1-click `pnpm dev` / `pnpm dev:down`.
- **Buổi tiếp theo cần làm:** [`Day 02 — Khởi tạo NestJS API, TypeORM Migrations & Swagger`](./roadmap/day-02.md)
- **Việc cần chuẩn bị trước buổi tới:**
  - Chỉ cần chạy `pnpm dev` là toàn bộ Docker `speakup-net` bật sẵn.
  - Đọc nhanh [`./architecture/02-backend-nestjs.md`](./architecture/02-backend-nestjs.md) trước khi scaffold `apps/api`.
- **Vướng mắc / Ghi chú mở:**
  - Chưa chốt thư viện UI cho Angular (Tailwind thuần vs Tailwind + PrimeNG) — sẽ chốt trước `Day 07`.

---

## Tổng Quan Tiến Độ 18 Buổi (Vừa Học Vừa Làm — Chuẩn Production)

**Tiến độ:** `1 / 18 buổi hoàn thành` (Đã xong `Day 00` & `Day 01`)

| Giai đoạn | Ngày | Trọng tâm (3–4h/buổi) | Trạng thái | Ngày xong |
| :--- | :---: | :--- | :---: | :---: |
| **GĐ 0: Blueprint** | `Day 00` | Docs-First, Kiến trúc Master → Detail (`00`–`07`), `ADR-001`, `ADR-002` | ✅ Xong | 2026-12-30 |
| **GĐ 1: Nền tảng** | [`Day 01`](./roadmap/day-01.md) | Monorepo (`pnpm`), Docker `speakup-net` (Nginx, Postgres, Redis, RabbitMQ) | ✅ Xong | 2026-12-30 |
| | [`Day 02`](./roadmap/day-02.md) | NestJS bootstrap, TypeORM + Migrations, Config, Swagger, Healthcheck | ⬜ Chưa làm | — |
| | [`Day 03`](./roadmap/day-03.md) | Core TypeORM Entities & Migration đầu tiên (7 bảng cốt lõi) | ⬜ Chưa làm | — |
| **GĐ 2: Auth & Nội dung** | [`Day 04`](./roadmap/day-04.md) | Google OAuth 2.0 + JWT (Access/Refresh) qua Nginx Same-Origin | ⬜ Chưa làm | — |
| | [`Day 05`](./roadmap/day-05.md) | `MediaModule` (GitHub Audio URLs) & Script CLI Import `catalog-manifest.json` | ⬜ Chưa làm | — |
| | [`Day 06`](./roadmap/day-06.md) | REST API Khóa học, Bộ bài học & Audio Tracks + Swagger test | ⬜ Chưa làm | — |
| **GĐ 3: Khung Web** | [`Day 07`](./roadmap/day-07.md) | Khởi tạo Angular 19+ (Standalone, Signals, Tailwind), App Shell, HTTP | ⬜ Chưa làm | — |
| | [`Day 08`](./roadmap/day-08.md) | Đăng nhập Google trên Web, Auth Signal Store, Guards, Dashboard shell | ⬜ Chưa làm | — |
| **GĐ 4: Deep Learning** | [`Day 09`](./roadmap/day-09.md) | Thư viện khóa học & Chi tiết Bộ bài học (tiến độ 7 ngày) | ⬜ Chưa làm | — |
| | [`Day 10`](./roadmap/day-10.md) | Trình phát Audio Deep Learning v1 (Tua, Tốc độ, Phím tắt, Đổi track) | ⬜ Chưa làm | — |
| | [`Day 11`](./roadmap/day-11.md) | Trình phát Audio v2 (A–B Loop, Mini-Story Pause, Transcript 3 chế độ) | ⬜ Chưa làm | — |
| | [`Day 12`](./roadmap/day-12.md) | API & UI Chu kỳ 7 ngày, tự ghi nhận phút nghe, Streak Dashboard | ⬜ Chưa làm | — |
| | [`Day 13`](./roadmap/day-13.md) | Sổ Cụm Từ (Phrasebook) gắn mốc thời gian audio nghe lại ngữ cảnh | ⬜ Chưa làm | — |
| **GĐ 5: Hoàn thiện MVP** | [`Day 14`](./roadmap/day-14.md) | Tối ưu Mobile Web, PWA & Media Session API (khóa màn hình) | ⬜ Chưa làm | — |
| | [`Day 15`](./roadmap/day-15.md) | Unit/E2E Tests, xử lý lỗi, loading states & bảo mật | ⬜ Chưa làm | — |
| | [`Day 16`](./roadmap/day-16.md) | Deploy Production (Docker + Nginx + Postgres + Angular) & Mobile handoff | ⬜ Chưa làm | — |
| **GĐ 6: Hạ tầng nâng cao** | [`Day 17`](./roadmap/day-17.md) | **Redis Production:** Cache-Aside (Catalog/Dashboard), Token Store & Rate Limit | ⬜ Chưa làm | — |
| *(Vừa học vừa làm)* | [`Day 18`](./roadmap/day-18.md) | **RabbitMQ Production:** Async Workers (Streak, Sync, Reminder) + Retry & DLQ | ⬜ Chưa làm | — |

**Ký hiệu trạng thái:** `⬜ Chưa làm` · `🔄 Đang làm dở` · `✅ Xong` · `⏸️ Tạm hoãn`

---

## Nhật Ký Phiên Làm Việc (Session Log)

### 2026-12-30 — Day 01: Monorepo, `@speak-up/shared` & 1-Command `pnpm dev` (`speakup-net`)
- **Đã làm:** Khởi tạo `pnpm-workspace.yaml`, root `package.json`, `.prettierrc`, `.editorconfig`, `.env.example`, `infra/docker-compose.yml`, `infra/nginx/default.conf`, script 1-lệnh `infra/scripts/dev-up.mjs` (Hybrid Phương án 1) và gói `@speak-up/shared` với 4 enum cốt lõi.
- **Kiểm chứng:** `pnpm dev` tự tạo `.env`, bật 4 container `healthy` (Nginx `:8080/healthz`, PostgreSQL `:15432`, Redis `:16379`, RabbitMQ UI `:25672`) và build sạch `@speak-up/shared`.
- **Bước tiếp theo:** Bắt đầu [`Day 02`](./roadmap/day-02.md) — khởi tạo NestJS API trong `apps/api`.

### 2026-12-30 — Day 00: Tài liệu Docs-First & Kiến trúc Master → Detail
- **Đã làm:** Chốt phương pháp Deep Learning, chốt kiến trúc Modular Monolith & mạng Docker `speakup-net` (Nginx Gateway + Angular + NestJS + PostgreSQL + Redis + RabbitMQ), bỏ MinIO vì đã host sẵn file nghe trên GitHub, viết đầy đủ bộ `docs/architecture/00..07`, `ADR-001`, `ADR-002` và lộ trình 18 buổi.
- **Bước tiếp theo:** Bắt đầu [`Day 01`](./roadmap/day-01.md).
