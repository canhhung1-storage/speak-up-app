# Lộ Trình Triển Khai 18 Buổi — Speak Up App (Vừa Học Vừa Làm)

> Mỗi **"Ngày" (`day-XX.md`)** tương ứng với **1 buổi làm việc tập trung 3–4 tiếng**. Lộ trình đi theo nguyên tắc **Progressive Complexity**: dựng nền tảng `speakup-net` gọn sạch → hoàn thiện sản phẩm Deep Learning chạy thật → đi sâu tối ưu hạ tầng Production với **Redis (`Day 17`)** và **RabbitMQ (`Day 18`)**.

---

## Tổng Quan 6 Giai Đoạn

| Giai đoạn | Ngày | Mục tiêu buổi (3–4 tiếng) | Đầu ra chính (Deliverable) |
| :--- | :---: | :--- | :--- |
| **GĐ 1: Nền tảng & Docker** | [Day 01](./day-01.md) | Monorepo (`pnpm`), mạng Docker `speakup-net` (Nginx, Postgres, Redis, RabbitMQ) | 1 lệnh bật toàn bộ hạ tầng + Nginx Gateway `:80` |
| | [Day 02](./day-02.md) | NestJS API bootstrap, TypeORM + Migrations, Config, Swagger, Healthcheck | API chạy qua `http://localhost/api/v1/health` & `/api/docs` |
| | [Day 03](./day-03.md) | 7 Core TypeORM Entities & Migration đầu tiên | Toàn bộ bảng PostgreSQL được tạo qua Migration |
| **GĐ 2: Auth & Nội dung** | [Day 04](./day-04.md) | Google OAuth 2.0 + JWT (Access & Refresh Token), Guards, `/auth/me` | Đăng nhập Google & gọi API bảo mật thành công |
| | [Day 05](./day-05.md) | `MediaModule` (GitHub Audio URLs) + Script CLI Import `catalog-manifest.json` | Import bài học từ repo GitHub audio vào PostgreSQL |
| | [Day 06](./day-06.md) | REST API Khóa học, Bộ bài học & Audio Tracks | Toàn bộ Catalog API hoạt động & test trên Swagger |
| **GĐ 3: Khung Web Angular** | [Day 07](./day-07.md) | Khởi tạo Angular 19+ (Standalone, Signals, Tailwind), App Shell, HTTP | Khung Web responsive chạy qua Nginx `http://localhost/` |
| | [Day 08](./day-08.md) | Luồng Đăng nhập Google trên Web, Auth Signal Store, Guards, Dashboard | Đăng nhập/xuất mượt, tự refresh token Same-Origin |
| **GĐ 4: Deep Learning Core** | [Day 09](./day-09.md) | Thư viện khóa học & Chi tiết Bộ bài học (tiến độ 7 ngày) | Xem danh sách bài, chọn track, thấy Ngày X/7 |
| | [Day 10](./day-10.md) | Trình phát Audio Deep Learning v1 (Tua, Tốc độ, ±5s/10s, Phím tắt) | Nghe audio từ GitHub mượt, đổi track Main/Vocab/Mini-Story/POV |
| | [Day 11](./day-11.md) | Trình phát Audio v2 (A–B Loop, Mini-Story Pause, Transcript 3 chế độ) | Đủ công cụ luyện nghe sâu chuẩn Effortless English |
| | [Day 12](./day-12.md) | API & UI Chu kỳ 7 ngày, tự ghi nhận phút nghe (heartbeat), Streak | Dashboard hiển thị Streak & tiến độ Ngày X/7 thực tế |
| | [Day 13](./day-13.md) | Sổ Cụm Từ (Phrasebook) gắn mốc thời gian audio | Lưu cụm từ từ transcript & bấm nghe lại đúng đoạn |
| **GĐ 5: Hoàn thiện MVP** | [Day 14](./day-14.md) | Tối ưu Mobile Web, PWA & Media Session API (khóa màn hình) | Cài lên màn hình chính điện thoại & nghe nền |
| | [Day 15](./day-15.md) | Unit/E2E Tests, Error/Loading UX & bảo mật | Bộ test xanh cho Auth/Learning/Catalog |
| | [Day 16](./day-16.md) | Deploy Production (Docker + Nginx + Postgres + Angular) & chuẩn bị Mobile | App chạy thật online, sẵn sàng mời người học dùng |
| **GĐ 6: Hạ tầng nâng cao** | [Day 17](./day-17.md) | **Redis Cache & Rate Limit:** Cache-Aside, Invalidation, Token Store | Đo tốc độ HIT vs MISS, Rate Limit hoạt động |
| *(Vừa học vừa làm)* | [Day 18](./day-18.md) | **RabbitMQ Workers:** Topic Exchange, Async Streak/Sync/Reminder, Retry & DLQ | Quan sát queue & DLQ trực tiếp trên RabbitMQ UI `:15672` |
