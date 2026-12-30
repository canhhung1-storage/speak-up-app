# ADR-003: Môi Trường Dev Hybrid 1-Lệnh (`pnpm dev`) & Quy Ước Port Kiểu A

- **Trạng thái:** Đã chốt (Accepted)
- **Ngày quyết định:** 2026-12-30
- **Liên quan:** [`ADR-002`](./ADR-002-infrastructure-nginx-redis-rabbitmq.md), [`00-master-architecture.md`](../architecture/00-master-architecture.md), [`day-01.md`](../roadmap/day-01.md)

---

## 1. Bối Cảnh

Dự án `speak-up-app` được phát triển trên máy **Windows** (repo nằm trên ổ NTFS `D:\`) theo lịch ngắt quãng **3–4 tiếng/buổi**. Cần một quy trình khởi động môi trường nhanh bằng **1 câu lệnh duy nhất**, không xung đột port với các dự án khác và vẫn giữ trải nghiệm code/hot-reload mượt mà.

---

## 2. Các Quyết Định Đã Chốt

### A. Môi trường Dev Hybrid 1-Lệnh (`pnpm dev`) thay vì Full Docker 100% lúc dev
- **Đã chọn (Phương án 1 — Hybrid):**
  - 4 dịch vụ hạ tầng (`nginx`, `postgres`, `redis`, `rabbitmq`) chạy trong mạng Docker `speakup-net`.
  - `apps/api` (NestJS) và `apps/web` (Angular) chạy trực tiếp trên host Windows và được Nginx proxy vào qua `host.docker.internal:3000` / `:4200`.
  - Toàn bộ được điều phối bằng **1 lệnh duy nhất** `pnpm dev` (`infra/scripts/dev-up.mjs`) và tắt gọn bằng `pnpm dev:down`.
- **Tại sao loại Full Docker 100% ở giai đoạn dev trên Windows:**
  - Mount source code từ ổ `D:\` vào Linux container cần bật file polling (`--poll=1000`), gây chậm hot-reload và tốn CPU.
  - Dễ xung đột native binary trong `node_modules` giữa Windows và Linux (ảnh hưởng IDE autocomplete & tốc độ chạy test/migration).
- **Mở rộng Production:** Khi deploy (`Day 16`) hoặc test đóng gói toàn phần, bổ sung `Dockerfile` và Docker Compose `profiles: ["fullstack"]` mà không đổi cấu trúc mạng `speakup-net`.

### B. Chuẩn Hóa Port Theo Quy Ước "Kiểu A" & Không Hardcode `container_name`
- **Port nội bộ Docker (`speakup-net`):** Giữ 100% port mặc định quốc tế (`80`, `3000`, `4200`, `5432`, `6379`, `5672`, `15672`).
- **Port Host trên Windows (cấu hình trong `.env`):**
  - Nginx Gateway: `8080:80`
  - PostgreSQL: `15432:5432`
  - Redis: `16379:6379`
  - RabbitMQ AMQP: `15672:5672` | Management UI: `25672:15672`
- **Không đặt cứng `container_name` trong `docker-compose.yml`:** Để Docker Compose tự gắn tiền tố theo tên project (`speak-up-app-*`), tránh lỗi trùng tên container với các dự án khác trên cùng máy.

---

## 3. Hệ Quả

- **Tích cực:** Khởi động cả hệ thống chỉ với 1 lệnh `pnpm dev` trong vài giây; hot-reload Angular/NestJS < 1s; không bao giờ đụng port hay đụng tên container với dự án khác.
- **Ràng buộc:** Máy dev cần cài sẵn Node.js LTS, `pnpm` và Docker Desktop.
