# Day 17 — Redis Production: Cache-Aside, Token Store & Rate Limiting

- **Giai đoạn:** GĐ 6 — Hạ tầng Production Nâng cao (Vừa Học Vừa Làm)
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm
- **Tài liệu kiến trúc liên quan:** [`04-caching-redis.md`](../architecture/04-caching-redis.md)

---

## Mục Tiêu Buổi Làm Việc

Biến container **Redis (`:6379`)** trong mạng `speakup-net` thành công cụ tăng tốc & bảo vệ hệ thống thực sự: triển khai **Cache-Aside + Invalidation** cho Catalog & Dashboard, chuyển lưu **Refresh Token/Blacklist** sang Redis, và gắn **Distributed Rate Limiting**.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành MVP cơ bản (ít nhất qua `Day 12`; tốt nhất sau `Day 15`/`Day 16`).
- Đã đọc kỹ [`../architecture/04-caching-redis.md`](../architecture/04-caching-redis.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Xây dựng `RedisModule` dùng chung (`apps/api/src/infrastructure/redis/`):**
  - Cài `ioredis`, cấu hình kết nối tới `redis:6379` với prefix `speakup:`.
  - Viết `CacheService` (`getJson`, `setJson`, `del`, `delByPattern`) có xử lý **fail-open** (nếu Redis tạm mất kết nối, log warning và fallback về DB).
- [ ] **0:45 – 1:45 | Áp dụng Cache-Aside & Invalidation:**
  - `CatalogService`: cache `GET /courses` (`speakup:catalog:courses`, TTL 30m) và `GET /lessons/:id` (`speakup:catalog:lesson:{id}`, TTL 10m).
  - `LearningService`: cache `GET /learning/dashboard` (`speakup:dashboard:{userId}`, TTL 5m) và **xóa ngay cache** khi user gọi `check-in` hoặc `heartbeat` cập nhật tiến độ.
  - Gắn header debug `X-Cache: HIT | MISS` ở môi trường dev để quan sát trực tiếp!
- [ ] **1:45 – 2:45 | Redis Token Store & Distributed Rate Limiting:**
  - Lưu Refresh Token / Token Blacklist khi logout vào Redis với TTL khớp thời hạn token.
  - Cấu hình `@nestjs/throttler` dùng Redis Storage để giới hạn request trên `/auth/*` và `/heartbeat`.
- [ ] **2:45 – 3:30 | Thực hành Đo Đạc & Quan Sát (Learning Lab):**
  - Dùng `redis-cli` trong container kiểm tra keys & TTL (`TTL speakup:catalog:courses`).
  - So sánh thời gian phản hồi giữa lần gọi 1 (`X-Cache: MISS`) và lần gọi 2 (`X-Cache: HIT`).
  - Test gọi `/auth/refresh` vượt ngưỡng Rate Limit nhận về `429 Too Many Requests`.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 17` (vừa học vừa làm Redis). Hãy đọc `AGENTS.md`, `docs/architecture/04-caching-redis.md` và `docs/roadmap/day-17.md`. Tạo `RedisModule` dùng `ioredis` với cơ chế fail-open, áp dụng Cache-Aside + Invalidation cho `CatalogService` và `LearningService` (có header `X-Cache: HIT/MISS`), lưu Refresh Token/Blacklist trên Redis và gắn Throttler Redis store."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- `GET /api/v1/courses` lần 1 trả `X-Cache: MISS`, lần 2 trả `X-Cache: HIT` nhanh hơn rõ rệt.
- Khi check-in hoàn thành ngày học, cache `speakup:dashboard:{userId}` được xóa tức thì.
- Gọi vượt ngưỡng Rate Limit trả về `429 Too Many Requests`.
- Đã commit `feat(api): integrate redis cache-aside, token store, and rate limiting`.

## Ghi Chú Cuối Buổi

- *(Ghi lại số liệu đo thời gian HIT vs MISS và bài học rút ra về Redis)*
