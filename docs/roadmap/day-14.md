# Day 14 — Tối Ưu Mobile Web, PWA & Media Session API (Khóa Màn Hình)

- **Giai đoạn:** GĐ 5 — Hoàn thiện & Triển khai
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Biến phiên bản Web thành trải nghiệm **gần như Mobile App thật** trên trình duyệt điện thoại: tối ưu thao tác 1 tay, cấu hình **PWA (Add to Home Screen)** và tích hợp **Media Session API** để điều khiển Play/Pause/Tua ngay trên màn hình khóa điện thoại hoặc tai nghe Bluetooth.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-13.md`](./day-13.md) — toàn bộ tính năng lõi MVP đã hoạt động.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:15 | Tích hợp Media Session API vào `AudioEngineService`:**
  - Cập nhật `navigator.mediaSession.metadata` với tên track, tên bài học, tên khóa học, ảnh bìa (artwork).
  - Đăng ký action handlers: `play`, `pause`, `seekbackward` (-5s), `seekforward` (+5s), `seekto`, `previoustrack`, `nexttrack`.
  - Đồng bộ `setPositionState` để thanh tiến trình trên màn hình khóa điện thoại chạy chính xác.
- [ ] **1:15 – 2:15 | Cấu hình PWA (`manifest.webmanifest` & Service Worker):**
  - Thêm `@angular/pwa` hoặc cấu hình `manifest.webmanifest` (tên `Speak Up`, theme color, `display: standalone`, bộ icon 192x192 & 512x512).
  - Cấu hình `ngsw-config.json` cache vỏ ứng dụng (app shell) — **lưu ý không cache bừa bãi API auth/presigned URL**.
- [ ] **2:15 – 3:15 | Tinh chỉnh Mobile UX (Thao tác 1 tay):**
  - Kiểm tra toàn bộ các màn hình (`/login`, `/dashboard`, `/library`, `/lessons/:id`, `/study`, `/phrasebook`) trên kích thước iPhone/Android (375px – 430px).
  - Sửa mọi lỗi tràn ngang (`overflow-x`), tăng vùng chạm tối thiểu `44x44px` cho các nút Player, thêm `safe-area-inset-bottom` cho thanh Bottom Nav.
  - Thêm **Mini Player bar** dính đáy khi người dùng tạm rời màn hình Study sang xem Sổ Cụm Từ mà audio vẫn đang chạy.
- [ ] **3:15 – 3:30 | Kiểm thử trên điện thoại thật (hoặc mạng LAN) & Bàn giao:**
  - Chạy dev server mở qua IP LAN, dùng điện thoại mở thử, khóa màn hình và test nút Play/Pause/±5s trên màn hình khóa.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 14` của `speak-up-app`. Hãy đọc `AGENTS.md` và `docs/roadmap/day-14.md`. Tích hợp Media Session API vào `AudioEngineService`, cấu hình PWA manifest + icons cho `apps/web`, thêm Mini Player bar khi chuyển trang, và rà soát tối ưu responsive mobile cho toàn bộ màn hình."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Mở trên điện thoại hiện thanh điều khiển bài học trên màn hình khóa (có tên bài + nút tua ±5s).
- Cài được ứng dụng ra màn hình chính điện thoại (PWA Standalone mode).
- Không có màn hình nào bị vỡ layout hoặc tràn ngang ở viewport 375px.
- Đã commit `feat(web): add pwa support, media session api, and mobile ux polish`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 15`)*
