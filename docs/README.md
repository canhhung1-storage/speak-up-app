# Chỉ Mục Tài Liệu (`docs/`) — Speak Up App

Thư mục `docs/` là **nguồn chân lý duy nhất (Single Source of Truth)** cho cả lập trình viên và AI trong suốt vòng đời dự án `speak-up-app`.

## Thứ Tự Đọc Nhanh (Khi Quay Lại Dự Án Sau Vài Tuần Nghỉ)

1. **[PROGRESS.md](./PROGRESS.md)** *(Đọc đầu tiên — 1 phút)*: Xem đang hoàn thành tới ngày nào, buổi trước dừng ở đâu, có vấn đề gì tồn đọng.
2. **[architecture/00-master-architecture.md](./architecture/00-master-architecture.md)** *(2 phút)*: Nhìn lại sơ đồ tổng thể `speakup-net` (Master) và mở file Detail tương ứng với buổi hôm nay.
3. **[roadmap/README.md](./roadmap/README.md)** *(1 phút)*: Mở đúng file `day-XX.md` của buổi hôm nay.
4. **[../AGENTS.md](../AGENTS.md)** *(Cho AI đọc)*: Quy chuẩn code, quy tắc Modular Monolith và nghi thức đầu/cuối phiên.

---

## Danh Sách Toàn Bộ Tài Liệu

| File / Thư mục | Nội dung chính | Khi nào cần xem |
| :--- | :--- | :--- |
| [00-folder-structure.md](./00-folder-structure.md) | Quy hoạch thư mục Monorepo & cấu trúc manifest bài học | Trước khi tạo thư mục/module mới |
| [01-product-spec.md](./01-product-spec.md) | Đặc tả sản phẩm (PRD): nghiệp vụ Deep Learning 7 ngày, MVP vs v2.0 | Khi cần chốt logic tính năng & luồng UI |
| [architecture/00-master-architecture.md](./architecture/00-master-architecture.md) | **Kiến trúc Tổng thể (Master → Detail):** Nginx, NestJS, Angular, Postgres, Redis, RabbitMQ, GitHub Media | Khi thiết kế hoặc học sâu từng thành phần hạ tầng |
| [03-vibe-coding-workflow.md](./03-vibe-coding-workflow.md) | Quy trình làm việc 3–4 tiếng/buổi, mẫu Prompt Vibe Coding, quy ước Git | Khi muốn tối ưu tốc độ phối hợp với AI |
| [PROGRESS.md](./PROGRESS.md) | Bảng tiến độ sống 18 ngày & nhật ký bàn giao giữa các buổi | **Đầu và cuối MỌI buổi code** |
| [adr/ADR-001-tech-stack-and-modular-monolith.md](./adr/ADR-001-tech-stack-and-modular-monolith.md) | Quyết định #001: Angular, NestJS Modular Monolith, PostgreSQL, TypeORM | Khi cân nhắc kiến trúc ứng dụng |
| [adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md](./adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md) | Quyết định #002: Nginx, Redis, RabbitMQ & dùng nguồn Audio từ GitHub | Khi cấu hình hạ tầng Docker & Media |
| [adr/ADR-003-hybrid-dev-env-and-port-convention.md](./adr/ADR-003-hybrid-dev-env-and-port-convention.md) | Quyết định #003: Môi trường Hybrid 1-lệnh `pnpm dev` & Port Kiểu A | Khi khởi chạy hoặc sửa cấu hình dev local |
| [roadmap/README.md](./roadmap/README.md) | Lộ trình 18 buổi (6 giai đoạn) — vừa học vừa làm chuẩn Production | Chọn bài tập cho buổi rảnh 3–4 tiếng |
