# ADR-001: Lựa Chọn Tech Stack & Kiến Trúc Modular Monolith

- **Trạng thái:** Đã chốt (Accepted) — *Phần lưu trữ Audio đã được cập nhật bởi [`ADR-002`](./ADR-002-infrastructure-nginx-redis-rabbitmq.md)*
- **Ngày quyết định:** 2026-12-30
- **Người quyết định:** Chủ dự án (`speak-up-app`)

---

## 1. Bối Cảnh

Dự án `speak-up-app` là ứng dụng học tiếng Anh đa người dùng theo phương pháp **Deep Learning (Effortless English)**:
- Chạy **Web trước**, mở rộng **Mobile sau**.
- Có **Google Sign-In** cho nhiều người học, lưu tiến độ chu kỳ 7 ngày và sổ cụm từ.
- Nguồn bài học (Audio + Transcript) đã có sẵn, đặc thù là **nghe lặp lại nhiều lần**.
- Phát triển bởi **1 lập trình viên** theo hướng **Vibe Coding**, nhịp **3–4 tiếng/buổi** không liên tục trong thời gian dài.
- Lập trình viên đã thành thạo **Angular, NestJS, PostgreSQL, TypeORM**.

---

## 2. Các Phương Án Đã Cân Nhắc

### Về Kiến trúc Backend
1. **Microservices:** Tách riêng Auth Service, Catalog Service, Learning Service, Media Service...
   - *Loại bỏ vì:* Chi phí vận hành, cấu hình hạ tầng, debug xuyên service và quản lý ngữ cảnh cho AI quá lớn đối với đội ngũ 1 người làm bán thời gian.
2. **Modular Monolith (NestJS):** *(Đã chọn)*
   - 1 ứng dụng NestJS duy nhất nhưng phân chia ranh giới Domain Module chặt chẽ (`auth`, `users`, `catalog`, `learning`, `phrasebook`, `storage`), cấm truy cập chéo repository.
   - Đủ đơn giản để phát triển nhanh và rẻ, nhưng đủ sạch để tách riêng module nặng (ví dụ AI Speech Scoring bằng Python ở v2.0) thành service độc lập khi thực sự cần.

### Về Tech Stack
1. **Next.js + Supabase:** Nhanh ở giai đoạn khởi tạo, nhưng lập trình viên chưa quen bằng Angular/NestJS và sẽ tốn công học stack mới khi debug sâu hoặc review code AI.
2. **Angular 19+ (Standalone/Signals) + NestJS + PostgreSQL + TypeORM + MinIO/Cloudflare R2:** *(Đã chọn)*
   - Tận dụng 100% thế mạnh sẵn có của lập trình viên để kiểm soát chất lượng Vibe Coding.
   - NestJS API tách biệt giúp mở rộng Mobile dễ dàng (bọc Angular bằng **Capacitor** hoặc viết app riêng dùng chung API).
   - **Cloudflare R2** miễn phí băng thông tải audio (egress = \$0), cực kỳ tối ưu cho đặc thù nghe lặp đi lặp lại của Deep Learning; **MinIO** ở local đảm bảo tương thích 100% chuẩn S3 API.

### Về Tổ Chức Repository
- Chọn **Monorepo nhẹ (`pnpm workspace`)** để AI đọc chung ngữ cảnh Frontend + Backend + Shared Types + Tài liệu trong cùng 1 repo `speak-up-app`.
- Áp dụng **Docs-First**: khởi tạo toàn bộ `docs/` ở `Day 00`, chỉ tạo thư mục code/infra khi bước vào từng ngày tương ứng.

---

## 3. Hệ Quả & Ràng Buộc Phải Tuân Thủ

- **Tích cực:** Tốc độ phát triển ổn định, chi phí vận hành cực thấp, độ tin cậy cao khi review code AI, dễ quay lại sau nhiều tuần nghỉ.
- **Ràng buộc cần giữ kỷ luật:**
  - Tuyệt đối không bật `synchronize: true` của TypeORM ở production — mọi thay đổi DB đi qua Migration.
  - Không phá vỡ ranh giới giữa các module trong NestJS.
  - Không commit file audio/transcript bản quyền lên Git (chặn bằng `.gitignore` và lưu ở Object Storage).
