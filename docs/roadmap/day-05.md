# Day 05 — `MediaModule` (Nguồn Audio GitHub) & Script Import `catalog-manifest.json`

- **Giai đoạn:** GĐ 2 — Auth & Nội dung
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm
- **Tài liệu kiến trúc liên quan:** [`06-storage-media-delivery.md`](../architecture/06-storage-media-delivery.md)

---

## Mục Tiêu Buổi Làm Việc

Xây dựng `MediaModule` theo **Strategy Pattern** (hỗ trợ trực tiếp nguồn audio bạn đã upload lên GitHub, đồng thời mở sẵn interface để cắm thêm S3/R2 sau này) và viết **Script CLI Import** đọc `catalog-manifest.json` upsert khóa học, bài học, track và transcript vào PostgreSQL.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-04.md`](./day-04.md).
- Có sẵn danh sách link raw/CDN từ repo GitHub chứa các file nghe bài học của bạn.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:00 | Xây dựng `MediaModule` (Strategy Pattern):**
  - Định nghĩa interface `MediaUrlProvider` (`resolveUrl(sourceRef: string): Promise<string>`).
  - Triển khai `GitHubMediaProvider`: chuẩn hóa & trả về URL phát audio trực tiếp (hỗ trợ cấu hình base URL `raw.githubusercontent.com` hoặc `cdn.jsdelivr.net`).
  - Viết `MediaService.resolveTrackUrl(sourceType, sourceRef)` để `CatalogModule` gọi mà không phụ thuộc nhà cung cấp cụ thể.
- [ ] **1:00 – 2:30 | Viết Script CLI Import (`infra/scripts/import-catalog.ts`):**
  - Định nghĩa JSON Schema / DTO validate cho `catalog-manifest.json` (đúng cấu trúc trong [`06-storage-media-delivery.md`](../architecture/06-storage-media-delivery.md)).
  - Hỗ trợ đọc manifest từ file local hoặc trực tiếp từ URL raw trên GitHub.
  - Tự động **upsert** `courses`, `lesson_sets`, `audio_tracks` vào PostgreSQL theo `slug` + `sort_order` (chạy lại nhiều lần không tạo bản ghi trùng).
  - Kiểm tra thử `HEAD` request tới từng URL MP3 để báo sớm nếu có link bị 404 hoặc không hỗ trợ `Accept-Ranges: bytes`.
- [ ] **2:30 – 3:30 | Chạy Import Dữ Liệu Thật & Kiểm Tra:**
  - Tạo file `catalog-manifest.json` mẫu cho 1–2 bộ bài học thật từ repo GitHub của bạn và chạy lệnh import.
  - Kiểm tra dữ liệu trong PostgreSQL và mở thử 1 URL audio trên trình duyệt xem tua nhanh mượt không.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 05` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/architecture/06-storage-media-delivery.md` và `docs/roadmap/day-05.md`. Xây dựng `MediaModule` theo Strategy Pattern với `GitHubMediaProvider`, và viết script CLI `infra/scripts/import-catalog.ts` đọc `catalog-manifest.json` (có kiểm tra HTTP HEAD/Range) rồi upsert vào PostgreSQL."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Import thành công ít nhất 1 bộ bài học đầy đủ (Main, Vocab, Mini-Story, POV) từ link GitHub vào PostgreSQL.
- Chạy lại script import lần 2 là idempotent (không sinh bản ghi trùng).
- Xác nhận link audio trả về header `Accept-Ranges: bytes` (hỗ trợ tua mượt & A–B Loop).
- Đã commit `feat(api): add media strategy module and github catalog manifest importer`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả, link/cấu trúc repo audio thực tế và ghi chú cho `Day 06`)*
