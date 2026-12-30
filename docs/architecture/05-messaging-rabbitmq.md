# 05 — Detail: Xử Lý Bất Đồng Bộ Với RabbitMQ (`:5672`)

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Mục tiêu học tập:** Thực hành bài bản kiến trúc **Event-Driven / Async Worker** với RabbitMQ: Topic Exchange, Routing Key, Manual Ack/Nack, Idempotency, và **Dead Letter Queue (DLQ)**.

---

## 1. Tại Sao Dùng RabbitMQ Trong `speak-up-app`?

Nếu mọi tác vụ phụ (tính lại thống kê tuần, xóa cache, đồng bộ metadata bài học, gửi email nhắc học) đều chạy đồng bộ ngay trong HTTP request thì API sẽ chậm và dễ lỗi dây chuyền. **RabbitMQ** tách phần "phản hồi nhanh cho người dùng" khỏi phần "xử lý hậu trường":

```mermaid
flowchart LR
    API["NestJS Producer\n(HTTP Request)"] -->|"Publish Event"| EX{"Topic Exchange\nspeakup.events"}
    EX -->|"learning.day.completed"| Q1["Queue:\nlearning.stats"]
    EX -->|"content.sync.requested"| Q2["Queue:\ncontent.sync"]
    EX -->|"notification.reminder"| Q3["Queue:\nnotifications.email"]

    Q1 --> C1["Stats Consumer\n(Tính Streak + Clear Redis)"]
    Q2 --> C2["Sync Consumer\n(Đọc GitHub Manifest)"]
    Q3 --> C3["Email Consumer\n(Nhắc học hằng ngày)"]

    Q1 -.->|"Failed > 3 retries"| DLQ["Dead Letter Queue\n(speakup.dlq)"]
    Q3 -.->|"Failed > 3 retries"| DLQ
```

---

## 2. Thiết Kế Exchange, Queues & Events

- **Exchange chính:** `speakup.events` (loại `topic`, `durable: true` để không mất cấu trúc khi restart container).
- **Dead Letter Exchange:** `speakup.dlx` → đẩy các message lỗi quá số lần thử vào `speakup.dlq` để kiểm tra & xử lý lại.

| Event / Routing Key | Queue đích | Producer | Consumer làm gì? |
| :--- | :--- | :--- | :--- |
| `learning.day.completed` | `learning.stats` | `LearningService` (khi user check-in) | Tính lại Streak/thống kê tuần, cập nhật cache hoặc xóa key `speakup:dashboard:{userId}` trên Redis |
| `content.sync.requested` | `content.sync` | `AdminCatalogController` | Tải `manifest.json` từ repo GitHub bài học và upsert các `courses` / `lesson_sets` / `audio_tracks` vào PostgreSQL |
| `notification.reminder` | `notifications.email` | Cron Job hằng ngày | Gửi email/thông báo nhắc các user chưa học hôm nay để không bị đứt chuỗi 7 ngày |

---

## 3. Cấu Trúc Message Chuẩn & An Toàn (Idempotency)

Mọi message đẩy lên RabbitMQ đều theo 1 envelope chuẩn để dễ trace và chống xử lý trùng:

```json
{
  "eventId": "550e8400-e29b-41d4-a716-446655440000",
  "eventType": "learning.day.completed",
  "occurredAt": "2026-12-30T14:30:00.000Z",
  "payload": {
    "userId": "uuid-user",
    "lessonSetId": "uuid-lesson",
    "studyDate": "2026-12-30"
  }
}
```

### Quy tắc học Production với RabbitMQ (`Day 18`)
1. **Manual Ack (`noAck: false`):** Chỉ gọi `channel.ack(msg)` sau khi Consumer xử lý xong hoàn toàn; nếu lỗi thì `nack` kèm cơ chế retry có giới hạn rồi đẩy sang `DLQ`.
2. **Idempotency:** Giả định một message có thể bị giao 2 lần (At-Least-Once Delivery) — Consumer phải viết sao cho chạy 2 lần vẫn ra kết quả đúng (ví dụ dùng `eventId` kiểm tra trên Redis hoặc query tính lại trạng thái cuối thay vì cộng dồn mù).
3. **Quan sát trực quan:** Mở **RabbitMQ Management UI** tại `http://localhost:25672` (ánh xạ `25672:15672`) để xem trực tiếp message rate, hàng đợi và DLQ khi test!
