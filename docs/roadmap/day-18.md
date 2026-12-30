# Day 18 — RabbitMQ Production: Async Workers, Topic Exchange & Dead Letter Queue

- **Giai đoạn:** GĐ 6 — Hạ tầng Production Nâng cao (Vừa Học Vừa Làm)
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm
- **Tài liệu kiến trúc liên quan:** [`05-messaging-rabbitmq.md`](../architecture/05-messaging-rabbitmq.md)

---

## Mục Tiêu Buổi Làm Việc

Thực hành trọn vẹn kiến trúc **Event-Driven / Message Queue** với **RabbitMQ (`:5672`)** trong `speakup-net`: tách các tác vụ hậu trường ra Consumer bất đồng bộ, cấu hình **Topic Exchange**, **Manual Ack/Nack**, **Idempotency** và **Dead Letter Queue (DLQ)**.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-17.md`](./day-17.md).
- Đã đọc kỹ [`../architecture/05-messaging-rabbitmq.md`](../architecture/05-messaging-rabbitmq.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:00 | Xây dựng `RabbitMQModule` (`apps/api/src/infrastructure/rabbitmq/`):**
  - Cài `@golevelup/nestjs-rabbitmq` (hoặc `amqplib` wrapper gọn) kết nối tới `rabbitmq:5672`.
  - Khai báo tự động Topic Exchange `speakup.events` (`durable: true`) và Dead Letter Exchange `speakup.dlx` → Queue `speakup.dlq`.
  - Tạo `EventPublisherService.publish(routingKey, payload)` tự gắn `eventId` (UUID) và `occurredAt`.
- [ ] **1:00 – 2:00 | Luồng Async #1 — `learning.day.completed` (`learning.stats`):**
  - Trong `LearningService.checkIn(...)`, sau khi commit DB xong thì publish event `learning.day.completed`.
  - Viết `LearningStatsConsumer` lắng nghe queue `learning.stats`: tính toán lại thống kê tuần/streak, cập nhật/xóa cache Dashboard trên Redis, và đảm bảo **Idempotency** bằng `eventId` (lưu tạm trên Redis TTL 24h).
- [ ] **2:00 – 2:45 | Luồng Async #2 — `content.sync.requested` & Retry/DLQ:**
  - Tạo endpoint Admin `POST /api/v1/admin/catalog/sync` đẩy event `content.sync.requested` vào queue `content.sync` (trả `202 Accepted` ngay lập tức thay vì bắt HTTP chờ đồng bộ).
  - Cấu hình `x-dead-letter-exchange: speakup.dlx` cho queue để khi Consumer throw lỗi quá số lần thử, message tự động rơi vào `speakup.dlq`.
- [ ] **2:45 – 3:30 | Thực hành Quan Sát Trên RabbitMQ UI (`:25672`) & Bàn Giao:**
  - Mở `http://localhost:25672` quan sát Exchange `speakup.events`, Bindings và Message Rate khi bấm check-in học bài.
  - Cố tình giả lập lỗi 1 message để chứng kiến nó tự động chuyển sang **`speakup.dlq`** và cách đọc/xử lý lại message lỗi.
  - Cập nhật `docs/PROGRESS.md` (hoàn thành `18 / 18 buổi`!) và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 18` (vừa học vừa làm RabbitMQ). Hãy đọc `AGENTS.md`, `docs/architecture/05-messaging-rabbitmq.md` và `docs/roadmap/day-18.md`. Tạo `RabbitMQModule` với Topic Exchange `speakup.events`, Dead Letter Exchange `speakup.dlx` → `speakup.dlq`, viết Producer/Consumer cho `learning.day.completed` (idempotent + clear Redis cache) và `content.sync.requested` (endpoint trả 202 Accepted)."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- RabbitMQ UI (`http://localhost:25672`) hiển thị đầy đủ Exchange `speakup.events`, các Queue `learning.stats`, `content.sync`, và `speakup.dlq`.
- Bấm check-in trên app bắn event thành công, Consumer xử lý & `ack` sạch sẽ.
- Giả lập lỗi message đẩy thành công vào `speakup.dlq` (không bị kẹt vòng lặp vô hạn).
- Đã commit `feat(api): add rabbitmq async workers, idempotent consumers, and dlq`.

## Ghi Chú Cuối Buổi

- *(Chúc mừng hoàn thành trọn bộ 18 buổi vừa học vừa làm! Ghi lại những kiến thức tâm đắc nhất về kiến trúc Production)*
