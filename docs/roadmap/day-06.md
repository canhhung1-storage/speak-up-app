# Day 06 — REST API Khóa Học, Bộ Bài Học & Audio Tracks

- **Giai đoạn:** GĐ 2 — Đăng nhập & Nguồn bài học
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Hoàn thiện `CatalogModule` cung cấp toàn bộ API đọc danh sách khóa học, danh sách bộ bài học kèm trạng thái học 7 ngày của user, chi tiết bài học kèm **Presigned Audio URLs & Transcripts**, và chuẩn hóa response types trong `packages/shared`.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-05.md`](./day-05.md) — đã có dữ liệu bài học mẫu trong PostgreSQL và MinIO.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Định nghĩa Shared DTO Interfaces (`packages/shared`):**
  - Tạo các interfaces: `CourseSummaryDto`, `LessonSetSummaryDto`, `LessonSetDetailDto`, `AudioTrackDto`, `TranscriptPayload`.
- [ ] **0:45 – 2:15 | Xây dựng `CatalogModule` Endpoints:**
  - `GET /api/v1/courses` — danh sách khóa học đã publish, kèm số lượng bộ bài học.
  - `GET /api/v1/courses/:slug/lessons` — danh sách bộ bài học theo thứ tự `sortOrder`, kèm tiến độ chu kỳ 7 ngày (`status`, `completedDays`, `targetDays`) của user hiện tại.
  - `GET /api/v1/lessons/:id` — chi tiết bộ bài học, danh sách `audioTracks` đã gắn sẵn `audioUrl` (Presigned URL hết hạn 3h) và `transcript`.
  - *(Tuỳ chọn Admin)* `PATCH /api/v1/admin/courses/:id/publish` để ẩn/hiện khóa học bằng `@Roles(UserRole.ADMIN)`.
- [ ] **2:15 – 3:00 | Tối ưu Query & Swagger Docs:**
  - Tránh N+1 query bằng `relations` / `QueryBuilder` gọn gàng.
  - Gắn đầy đủ `@ApiTags('Catalog')`, `@ApiOperation`, `@ApiOkResponse`.
- [ ] **3:00 – 3:30 | Kiểm thử trên Swagger & Bàn giao:**
  - Dùng Bearer Token từ Google Login test toàn bộ 3 API trên Swagger.
  - Xác nhận lấy được `audioUrl` và phát được ngay trên trình duyệt.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 06` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/02-architecture.md` và `docs/roadmap/day-06.md`. Khai báo shared response types trong `packages/shared`, rồi triển khai `CatalogModule` với 3 API chính (`GET /courses`, `GET /courses/:slug/lessons`, `GET /lessons/:id` kèm Presigned Audio URL từ `StorageService`)."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- 3 API Catalog trả về dữ liệu khớp hoàn toàn với types trong `packages/shared`.
- `GET /api/v1/lessons/:id` trả về đủ các track theo đúng thứ tự kèm `audioUrl` hoạt động được.
- Swagger `/api/docs` hiển thị đầy đủ schema và test được trực tiếp.
- Đã commit `feat(api): implement catalog endpoints for courses, lessons, and audio tracks`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 07` — chuẩn bị sang phần Frontend Angular!)*
