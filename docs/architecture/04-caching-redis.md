# 04 — Detail: Caching & Rate Limiting Với Redis (`:6379`)

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Mục tiêu học tập:** Áp dụng Redis đúng chỗ bằng các pattern kinh điển: **Cache-Aside**, **Cache Invalidation**, **TTL**, **Token/Session Store**, và **Distributed Rate Limiting**.

---

## 1. Redis Giải Quyết 4 Bài Toán Thật Trong `speak-up-app`

| # | Bài toán | Kiểu dữ liệu Redis | Quy ước Key | TTL |
| :---: | :--- | :--- | :--- | :---: |
| **1** | Cache danh sách Khóa học & Chi tiết Bộ bài học (đọc cực nhiều, hiếm khi sửa) | `STRING` (JSON) | `speakup:catalog:courses`<br/>`speakup:catalog:lesson:{id}` | 10–30 phút |
| **2** | Cache thống kê Dashboard (Streak, phút nghe tuần) để mở app lên tức thì | `STRING` (JSON) | `speakup:dashboard:{userId}` | 5 phút *(xóa ngay khi check-in)* |
| **3** | Lưu Refresh Token hợp lệ / Blacklist token đã logout | `STRING` / `SET` | `speakup:auth:rt:{userId}:{jti}` | 30 ngày (khớp Refresh Token) |
| **4** | Rate Limiting chống spam `/auth/*` và `/heartbeat` | `STRING` (Counter) | `speakup:throttle:{ip}:{route}` | 60 giây |

---

## 2. Sơ Đồ Luồng Cache-Aside & Invalidation

```mermaid
sequenceDiagram
    participant API as NestJS CatalogService
    participant R as Redis (:6379)
    participant PG as PostgreSQL (:5432)

    Note over API,PG: 1. Luồng Đọc (Cache-Aside)
    API->>R: GET speakup:catalog:lesson:{id}
    alt Cache HIT
        R-->>API: Trả JSON bài học (~1-2ms)
    else Cache MISS
        API->>PG: SELECT lesson + audio_tracks
        PG-->>API: Trả dữ liệu từ DB
        API->>R: SET speakup:catalog:lesson:{id} (EX 600s)
    end

    Note over API,PG: 2. Luồng Ghi (Cache Invalidation)
    API->>PG: UPDATE lesson_set / import mới
    API->>R: DEL speakup:catalog:lesson:{id} & speakup:catalog:courses
```

---

## 3. Các Điểm Kỹ Thuật Cần Nắm Khi Triển Khai (`Day 17`)

- **Prefix thống nhất (`speakup:`):** Dễ quan sát trong Redis CLI (`KEYS speakup:*` ở local) và không đụng key nếu sau này chạy chung Redis với dự án khác.
- **Không dùng `KEYS *` ở Production:** Khi cần xóa nhiều key theo nhóm, dùng `SCAN` hoặc quản lý danh sách key rõ ràng.
- **Fail-Open cho Cache đọc:** Nếu Redis tạm thời gặp sự cố kết nối, `CatalogService` vẫn fallback về PostgreSQL thay vì làm sập toàn bộ API (ghi log warning để kiểm tra).
- **Đo đạc thực tế để học:** Khi làm `Day 17`, bạn sẽ so sánh thời gian phản hồi (`X-Response-Time`) của `GET /api/v1/courses` và `GET /api/v1/lessons/:id` giữa **Cache MISS** và **Cache HIT** để thấy rõ giá trị của Redis!
