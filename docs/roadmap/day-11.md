# Day 11 — Trình Phát Audio v2 (A–B Loop, Mini-Story Pause & Transcript 3 Chế Độ)

- **Giai đoạn:** GĐ 4 — Trải nghiệm Deep Learning Core
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Nâng cấp Deep Learning Player với 3 "vũ khí bí mật" làm nên sự khác biệt của phương pháp Effortless English: **Lặp đoạn A–B**, **chế độ hỗ trợ phản xạ Mini-Story**, và **Transcript 3 chế độ (Listen-First)**.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-10.md`](./day-10.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:15 | Tính năng Lặp Đoạn A–B (A–B Loop):**
  - Mở rộng `AudioEngineService` với signals: `loopStart = signal<number | null>(null)`, `loopEnd = signal<number | null>(null)`, `isLoopActive`.
  - Khi `currentTime >= loopEnd`, tự động tua lại `loopStart`.
  - Giao diện nút **Đặt điểm A → Đặt điểm B → Xóa lặp** (kèm phím tắt `A`, `B`, `C`), tô màu vùng `[A, B]` ngay trên thanh tiến trình.
- [ ] **1:15 – 2:00 | Chế độ Hỗ Trợ Mini-Story Q&A:**
  - Khi đang nghe track `MINI_STORY`, hiển thị nút lớn dễ bấm **"Tạm dừng để trả lời"** (hoặc bấm `Space`).
  - Tùy chọn bật/tắt **"Lùi nhẹ 2 giây khi tiếp tục"** (tự lùi lại 2s mỗi khi bấm Play lại sau khi pause để bắt trọn nhịp câu hỏi/đáp án).
- [ ] **2:00 – 3:00 | Transcript 3 Chế Độ (Listen-First):**
  - Xây dựng `TranscriptViewerComponent` hỗ trợ 3 chế độ chuyển đổi nhanh:
    1. **Ẩn hoàn toàn** *(mặc định — giữ đúng nguyên tắc học qua tai)*
    2. **Xem nhanh (Peek)** — làm mờ chữ (blur), bấm/giữ để hé xem đoạn khó nghe
    3. **Hiện đầy đủ** — hiển thị rõ ràng, chỉnh cỡ chữ dễ đọc trên điện thoại
  - Hỗ trợ hiển thị tốt cả transcript dạng đoạn văn thuần lẫn dạng mảng câu (nếu có timestamps).
- [ ] **3:00 – 3:30 | Kiểm thử trải nghiệm học thật & Bàn giao:**
  - Tự đóng vai người học ngồi luyện thử 10 phút 1 bài Mini-Story thật để tinh chỉnh độ nhạy nút bấm và bố cục.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 11` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/01-product-spec.md` (mục 3.3) và `docs/roadmap/day-11.md`. Bổ sung 3 tính năng Deep Learning cho Player: (1) Lặp đoạn A–B có highlight trên thanh seek, (2) Chế độ hỗ trợ Mini-Story (tùy chọn tự lùi 2s khi resume), và (3) `TranscriptViewerComponent` 3 chế độ: Ẩn / Xem nhanh (blur) / Hiện đầy đủ."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Đặt điểm A và B lặp lại đoạn khó chính xác, xóa lặp trả về phát bình thường.
- Chế độ Transcript 3 trạng thái hoạt động mượt, mặc định là `Ẩn hoàn toàn`.
- Chế độ lùi nhẹ 2s khi resume trên Mini-Story hoạt động tự nhiên, không giật.
- Đã commit `feat(web): add ab-loop, mini-story pause helper, and 3-mode transcript viewer`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 12`)*
