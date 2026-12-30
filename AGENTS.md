# AGENTS.md — Quy Chuẩn & Ngữ Cảnh Cho AI Vibe Coding (`speak-up-app`)

> **Dành cho mọi AI Coding Agent (Antigravity, Cursor, Claude Code, Copilot...):**
> Đọc kỹ file này **trước khi viết hoặc sửa bất kỳ dòng code nào** trong repository `speak-up-app`.

---

## 1. Bối Cảnh Dự Án

- **Tên dự án:** `speak-up-app`
- **Mục tiêu:** Ứng dụng học tiếng Anh đa người dùng theo phương pháp **Deep Learning (Effortless English)** — chu kỳ 7 ngày/bài học, nghe lặp, Mini-Story hỏi–đáp, ẩn/hiện transcript, sổ cụm từ.
- **Nhịp phát triển:** Dự án dài hơi, lập trình viên làm việc ngắt quãng theo từng buổi **3–4 tiếng** (mỗi buổi tương ứng 1 file trong `docs/roadmap/day-XX.md`).
- **Ngôn ngữ giao tiếp & tài liệu:** Tiếng Việt (giữ nguyên thuật ngữ kỹ thuật chuẩn tiếng Anh). Code, tên biến, tên file, tên bảng DB, commit message dùng **tiếng Anh**.

---

## 2. Nghi Thức Đầu Phiên & Cuối Phiên (Bắt Buộc)

### Khi bắt đầu một buổi làm việc mới:
1. Đọc [`docs/PROGRESS.md`](./docs/PROGRESS.md) để nắm chính xác trạng thái hiện tại và ghi chú bàn giao của buổi trước.
2. Đọc file kế hoạch của ngày hiện tại trong `docs/roadmap/day-XX.md`.
3. Chỉ triển khai đúng phạm vi của ngày đó (không tự ý mở rộng sang ngày sau khi chưa được yêu cầu).

### Khi kết thúc một buổi làm việc:
1. Chạy kiểm tra (lint / build / test tương ứng của ngày đó) để xác nhận không có lỗi.
2. Cập nhật checkbox trong `docs/roadmap/day-XX.md` và ghi tóm tắt ngắn vào mục **Ghi chú cuối buổi**.
3. Cập nhật trạng thái và mục **"Đang dừng ở đâu & Việc cần làm tiếp theo"** trong [`docs/PROGRESS.md`](./docs/PROGRESS.md).
4. Đề xuất commit message theo chuẩn **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).

---

## 3. Tech Stack & Ràng Buộc Kiến Trúc

Chi tiết xem tại [`docs/adr/ADR-001-tech-stack-and-modular-monolith.md`](./docs/adr/ADR-001-tech-stack-and-modular-monolith.md), [`docs/adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md`](./docs/adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md) và [`docs/architecture/00-master-architecture.md`](./docs/architecture/00-master-architecture.md).

- **Repo:** Monorepo nhẹ bằng `pnpm workspace` (`apps/api`, `apps/web`, `packages/shared`, `infra/`, `docs/`).
- **Gateway (`infra/nginx/`):** Nginx Reverse Proxy (`:80`) định tuyến `/api/*` → NestJS và `/*` → Angular trong mạng Docker `speakup-net`.
- **Backend (`apps/api`):** NestJS + TypeScript + PostgreSQL + TypeORM + Swagger/OpenAPI + Redis (Cache/Rate Limit) + RabbitMQ (Async Workers).
- **Frontend (`apps/web`):** Angular 19+ (Standalone Components, Signals, Tailwind CSS, PWA-ready).
- **Audio Media:** Dùng nguồn audio đã upload trên **GitHub** qua `MediaModule` (Strategy Pattern — không cần MinIO ở hiện tại, sẵn sàng mở rộng Cloudflare R2/S3 sau này).

---

## 4. Quy Chuẩn Code Bắt Buộc

### Quy tắc Modular Monolith (Backend — NestJS)
- Mỗi nghiệp vụ là một Domain Module độc lập trong `apps/api/src/modules/` (`auth`, `users`, `catalog`, `learning`, `phrasebook`, `media`).
- **CẤM** import trực tiếp `Repository` hoặc query bảng của module khác. Nếu cần dữ liệu từ module khác, chỉ gọi qua `Service` đã được export của module đó.
- Luôn đi theo luồng: `Controller` (nhận & validate DTO) → `Service` (nghiệp vụ) → `Repository/Entity` (truy cập DB).
- Mọi request payload đều phải có DTO với `class-validator` + `class-transformer` và bật `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`.
- Mọi endpoint đều phải có decorator Swagger (`@ApiTags`, `@ApiOperation`, `@ApiBearerAuth`).

### Quy tắc Database & TypeORM
- **KHÔNG BAO GIỜ** bật `synchronize: true` ở production (và ưu tiên dùng **TypeORM Migrations** ngay cả ở local để không bị lệch schema).
- Tên bảng: `snake_case`, số nhiều (ví dụ: `users`, `lesson_sets`, `audio_tracks`, `daily_study_logs`).
- Tên cột: `snake_case` trong DB, map sang `camelCase` trong TypeScript Entity.
- Khóa chính dùng `uuid` (hoặc `bigserial` thống nhất — chuẩn dự án này dùng **`uuid`** để dễ đồng bộ Mobile offline sau này).
- Mọi bảng đều có `created_at` và `updated_at` (`timestamptz`).

### Quy tắc Frontend (Angular 19+)
- **100% Standalone Components** (không tạo `NgModule`).
- Ưu tiên **Angular Signals** (`signal`, `computed`, `effect`, `input`, `output`) cho state UI; dùng RxJS cho HTTP streams và async phức tạp.
- Dùng control flow mới của Angular (`@if`, `@for`, `@switch`), không dùng `*ngIf`/`*ngFor`.
- Component chỉ tập trung hiển thị & phát sự kiện; logic gọi API và quản lý audio đặt trong `Service` / `Store`.
- Thiết kế **Mobile-first responsive** ngay từ đầu (vì người dùng hay nghe trên điện thoại và sau này đóng gói Mobile).

### Quy tắc Bảo mật & Dữ liệu
- **KHÔNG BAO GIỜ** commit file `.env`, Google OAuth secret, JWT secret, hay file MP3/PDF bài học lên Git.
- Toàn bộ file bài học gốc đặt trong `data/import-staging/` (đã được ignore trong `.gitignore`).

---

## 5. Quy Ước Đặt Tên & Git

- **File/Thư mục:** `kebab-case` (ví dụ: `lesson-set.entity.ts`, `audio-player.component.ts`).
- **Branch:** `main` (ổn định), `feat/day-XX-mo-ta-ngan` (hoặc làm trực tiếp trên `main` theo từng commit sạch nếu code 1 mình).
- **Commit (Conventional Commits):**
  - `docs: ...` — tài liệu, kế hoạch
  - `feat(api|web|shared): ...` — tính năng mới
  - `fix(api|web): ...` — sửa lỗi
  - `chore(infra|repo): ...` — cấu hình, docker, dependencies
  - `test(api|web): ...` — bổ sung kiểm thử
