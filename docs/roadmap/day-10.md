# Day 10 — Trình Phát Audio Deep Learning v1 (Core Engine)

- **Giai đoạn:** GĐ 4 — Trải nghiệm Deep Learning Core
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Xây dựng trái tim của ứng dụng: **`AudioEngineService` (Angular Signals)** và giao diện **Deep Learning Player v1** giúp nghe audio mượt mà, tua nhanh ±5s/±10s, chỉnh tốc độ, dùng phím tắt bàn phím và chuyển qua lại giữa các track trong cùng bộ bài học.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-09.md`](./day-09.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:15 | Xây dựng `AudioEngineService` (Core Singleton dùng Signals):**
  - Bọc `HTMLAudioElement` với Signals: `currentTrack`, `isPlaying`, `currentTime`, `duration`, `playbackRate`, `isBuffering`, `error`.
  - Methods: `loadTrack(track, startAtSeconds?)`, `play()`, `pause()`, `togglePlay()`, `seekTo(seconds)`, `skipBy(deltaSeconds)`, `setPlaybackRate(rate)`.
  - Đảm bảo cleanup event listeners sạch sẽ, không phát chồng 2 audio cùng lúc.
- [ ] **1:15 – 2:30 | Xây dựng Giao diện Deep Learning Player (`/lessons/:id/study`):**
  - Thanh chuyển nhanh Track dạng tabs/pills ở trên cùng: `Main` | `Vocabulary` | `Mini-Story` | `POV`.
  - Thanh tiến trình (Seek bar) hiển thị `mm:ss / mm:ss`, hỗ trợ kéo thả mượt.
  - Cụm nút điều khiển lớn, dễ bấm bằng 1 tay trên điện thoại: `-10s`, `-5s`, **Play/Pause**, `+5s`, `+10s`.
  - Bộ chọn tốc độ: `0.75x`, `0.9x`, `1.0x`, `1.15x`, `1.25x`, `1.5x` (lưu tốc độ yêu thích vào `localStorage`).
- [ ] **2:30 – 3:15 | Phím Tắt Bàn Phím (Desktop UX):**
  - `Space`: Play / Pause
  - `←` / `→`: Lùi / Tiến 5 giây (`Shift + ←/→`: ±10 giây)
  - `[` / `]`: Giảm / Tăng tốc độ nghe
  - Lưu ý không kích hoạt phím tắt khi người dùng đang gõ trong ô input/textarea.
- [ ] **3:15 – 3:30 | Kiểm thử & Bàn giao:**
  - Test nghe toàn bộ 4 track thật trên Chrome/Edge và Mobile viewport, test tua liên tục xem MinIO Range Request hoạt động mượt không.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 10` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/01-product-spec.md` (mục 3.3) và `docs/roadmap/day-10.md`. Xây dựng `AudioEngineService` bằng Angular Signals bọc HTML5 Audio, và giao diện Deep Learning Player v1 hỗ trợ chuyển track, tua ±5s/±10s, tốc độ 0.75x–1.5x và phím tắt bàn phím."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Phát audio mượt từ MinIO Presigned URL, tua đi tua lại không bị lỗi đứng hình.
- Đổi tốc độ nghe và chuyển track `Main ↔ Vocab ↔ Mini-Story ↔ POV` tức thì.
- Phím tắt `Space`, `←`, `→` hoạt động chuẩn xác trên máy tính.
- Đã commit `feat(web): build deep learning audio engine and player v1`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 11`)*
