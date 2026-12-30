# Speak Up App — Ứng Dụng Luyện Tiếng Anh Theo Phương Pháp Deep Learning

**Speak Up App** là ứng dụng học tiếng Anh đa người dùng theo phương pháp **Deep Learning (phong cách Effortless English)**, được thiết kế với mục tiêu kép: xây dựng một sản phẩm học tiếng Anh thực thụ và **vừa học vừa làm kiến trúc Production chuẩn chỉnh** (Nginx Gateway, NestJS Modular Monolith, Angular 19+, PostgreSQL, Redis Cache, RabbitMQ Queue).

Dự án áp dụng chuẩn **Vibe Coding (Docs-First)** — chia lộ trình **18 buổi (3–4 tiếng/buổi)** với hệ thống tài liệu **Master → Detail** để dù nghỉ vài tuần quay lại vẫn bắt nhịp ngay trong 2 phút.

---

## Kiến Trúc & Tech Stack Chính (`speakup-net`)

| Hạng mục | Công nghệ |
| :--- | :--- |
| **Gateway / Reverse Proxy** | **Nginx (`:80`)** — định tuyến `/api/*` → NestJS và `/*` → Angular |
| **Backend API** | **NestJS (`:3000`)** — Modular Monolith, REST API, Swagger/OpenAPI |
| **Frontend Web** | **Angular 19+ (`:4200`)** — Standalone Components, Signals, Tailwind CSS, PWA |
| **Database & ORM** | **PostgreSQL (`:5432`)** + **TypeORM** (Migrations) |
| **Caching & Rate Limit** | **Redis (`:6379`)** — Cache-Aside, Token Store, Throttler |
| **Async Messaging** | **RabbitMQ (`:5672`)** — Topic Exchange, Async Workers, Retry & DLQ |
| **Audio Media Source** | **GitHub Audio Repo** (Strategy Pattern, sẵn sàng mở rộng Cloudflare R2/S3) |
| **Mobile (Phase 2)** | **Capacitor** (bọc Angular) hoặc app riêng dùng chung NestJS API |

---

## Bản Đồ Tài Liệu (`docs/`)

> **Bắt đầu một buổi code mới?** Mở ngay [`docs/PROGRESS.md`](./docs/PROGRESS.md) để xem đang dừng ở đâu và file `day-XX.md` cần làm tiếp theo.

| Tài liệu | Mục đích |
| :--- | :--- |
| [docs/README.md](./docs/README.md) | Chỉ mục toàn bộ tài liệu & thứ tự đọc nhanh |
| [docs/PROGRESS.md](./docs/PROGRESS.md) | Bảng theo dõi tiến độ 18 buổi & nhật ký bàn giao |
| [docs/architecture/00-master-architecture.md](./docs/architecture/00-master-architecture.md) | **Kiến trúc Master → Detail** (`00` tổng thể → `01`..`07` chi tiết từng thành phần) |
| [docs/00-folder-structure.md](./docs/00-folder-structure.md) | Quy hoạch cấu trúc Monorepo (`pnpm workspace`) |
| [docs/01-product-spec.md](./docs/01-product-spec.md) | Đặc tả sản phẩm (PRD) — nghiệp vụ Deep Learning 7 ngày |
| [docs/03-vibe-coding-workflow.md](./docs/03-vibe-coding-workflow.md) | Cẩm nang Vibe Coding cho lịch 3–4h/buổi & mẫu Prompt |
| [docs/adr/ADR-001-tech-stack-and-modular-monolith.md](./docs/adr/ADR-001-tech-stack-and-modular-monolith.md) | ADR-001: Tech Stack & Modular Monolith |
| [docs/adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md](./docs/adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md) | ADR-002: Nginx, Redis, RabbitMQ & Nguồn Audio GitHub |
| [docs/adr/ADR-003-hybrid-dev-env-and-port-convention.md](./docs/adr/ADR-003-hybrid-dev-env-and-port-convention.md) | ADR-003: Môi trường Hybrid 1-lệnh `pnpm dev` & Port Kiểu A |
| [docs/roadmap/README.md](./docs/roadmap/README.md) | Lộ trình tổng quan 18 buổi (6 giai đoạn) |
| [AGENTS.md](./AGENTS.md) | Quy chuẩn & ngữ cảnh bắt buộc cho AI Coding Agent |

---

## Trạng Thái Hiện Tại

- **Giai đoạn hiện tại:** `Day 00 — Docs-First & Master/Detail Architecture` (Đã hoàn tất)
- **Bước tiếp theo:** Bắt đầu [`docs/roadmap/day-01.md`](./docs/roadmap/day-01.md) — Khởi tạo Monorepo & mạng Docker `speakup-net`.
