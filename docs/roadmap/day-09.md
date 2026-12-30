# Day 09 — Giao Diện Thư Viện Khóa Học & Chi Tiết Bộ Bài Học

- **Giai đoạn:** GĐ 4 — Trải nghiệm Deep Learning Core
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Xây dựng màn hình **Thư viện Khóa học (`/library`)** và **Chi tiết Bộ bài học (`/lessons/:id`)** hiển thị rõ danh sách bài, các track (`Main`, `Vocab`, `Mini-Story`, `POV`) và thanh tiến độ **Chu kỳ 7 ngày (Ngày X/7)** trực quan.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-08.md`](./day-08.md) — Angular đã đăng nhập được và gọi API có Bearer Token.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Tạo `CatalogApiService`:**
  - Kết nối 3 API từ `Day 06`: `getCourses()`, `getCourseLessons(slug)`, `getLessonDetail(id)` dùng types từ `@speak-up/shared`.
- [ ] **0:45 – 2:00 | Trang Thư Viện Khóa Học (`/library` & `/library/:slug`):**
  - Hiển thị thẻ khóa học (ảnh bìa, tên, mô tả, số bài học, tiến độ tổng).
  - Khi bấm vào khóa học: hiển thị danh sách **Lesson Sets** theo thứ tự `01, 02, 03...`, mỗi thẻ hiển thị rõ badge trạng thái:
    - `Chưa bắt đầu`
    - `Đang học — Ngày X/7` (kèm 7 chấm tròn tiến độ trực quan)
    - `Hoàn thành 7/7`
  - Bộ lọc nhanh: `Tất cả` | `Đang học` | `Chưa học` | `Đã xong`.
- [ ] **2:00 – 3:00 | Trang Chi Tiết Bộ Bài Học (`/lessons/:id`):**
  - Hiển thị tiêu đề bài, thanh 7 ngày học sâu, tổng thời lượng đã nghe.
  - Danh sách các **Audio Tracks** với badge loại bài rõ màu (`MAIN`, `VOCABULARY`, `MINI_STORY`, `POV`), hiển thị thời lượng từng track (`FormatDurationPipe`).
  - Nút hành động nổi bật: **"Bắt đầu luyện nghe ngay"** (mở Player ở `Day 10`).
- [ ] **3:00 – 3:30 | Skeleton Loading, Empty State & Bàn giao:**
  - Thêm loading skeleton khi tải danh sách, kiểm tra responsive trên mobile viewport.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 09` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/01-product-spec.md` (mục 3.2) và `docs/roadmap/day-09.md`. Xây dựng `CatalogApiService`, màn hình Thư viện Khóa học (`/library`, `/library/:slug`) với thanh tiến độ 7 chấm tròn cho mỗi bài, và trang Chi tiết Bộ bài học (`/lessons/:id`) hiển thị danh sách track theo từng loại."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Mở `/library` hiển thị đúng các khóa học và bộ bài học đã import từ `Day 05`.
- Bấm vào từng bộ bài học xem được đầy đủ danh sách track (`Main`, `Vocab`, `Mini-Story`, `POV`) kèm thời lượng chính xác.
- Giao diện gọn, đẹp trên cả Desktop lẫn Mobile.
- Đã commit `feat(web): build course library and lesson set detail views`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 10`)*
