# Day 13 — Sổ Cụm Từ (Phrasebook) Gắn Mốc Thời Gian Audio

- **Giai đoạn:** GĐ 4 — Trải nghiệm Deep Learning Core
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Xây dựng trọn vẹn tính năng **Sổ Cụm Từ (Phrasebook)** ở cả Backend (`PhrasebookModule`) và Frontend — đúng triết lý Effortless English: *luôn học cả cụm từ/câu hoàn chỉnh gắn liền với âm thanh thật*, cho phép bấm 1 nút là nghe lại đúng giây đó trong bài học.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-12.md`](./day-12.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:15 | Backend `PhrasebookModule` (NestJS):**
  - `GET /api/v1/phrases` — danh sách cụm từ của user hiện tại, hỗ trợ query lọc theo `lessonSetId` và tìm kiếm `q` (search trên `phraseText` & `meaningNote`). Trả kèm tên bài học, tên track và `audioUrl` (Presigned URL).
  - `POST /api/v1/phrases` — tạo cụm từ mới (`lessonSetId`, `audioTrackId`, `phraseText`, `meaningNote`, `exampleSentence`, `timestampSeconds`).
  - `PATCH /api/v1/phrases/:id` — sửa nghĩa/ghi chú (kiểm tra quyền sở hữu `userId`).
  - `DELETE /api/v1/phrases/:id` — xóa cụm từ (kiểm tra quyền sở hữu `userId`).
- [ ] **1:15 – 2:15 | Tích hợp "Lưu Cụm Từ Nhanh" ngay trong Deep Learning Player:**
  - Nút **"+ Lưu cụm từ"** ngay trên thanh công cụ Player (hoặc khi bôi đen đoạn text trong Transcript).
  - Mở modal/drawer gọn: tự động điền sẵn `timestampSeconds = Math.floor(audioEngine.currentTime())` (và text đang bôi đen nếu có), chỉ cần gõ nghĩa tiếng Việt rồi bấm Lưu — audio tự pause khi mở modal và resume khi đóng.
- [ ] **2:15 – 3:15 | Xây dựng Trang Sổ Cụm Từ (`/phrasebook`):**
  - Ô tìm kiếm nhanh + dropdown lọc theo bài học.
  - Danh sách thẻ cụm từ hiển thị: cụm từ tiếng Anh nổi bật, nghĩa/ghi chú, tên bài học, mốc thời gian (`02:14`).
  - Nút **Loa (Nghe lại ngữ cảnh):** phát trực tiếp đoạn audio bắt đầu từ `timestampSeconds - 2s` (tự dừng sau ~10s hoặc cho người dùng bấm dừng), kèm nút mở thẳng bài học tại mốc đó.
  - Hỗ trợ Sửa / Xóa cụm từ ngay trên giao diện.
- [ ] **3:15 – 3:30 | Kiểm thử & Bàn giao:**
  - Test luồng hoàn chỉnh: đang nghe Mini-Story ở giây 45 → bấm Lưu cụm từ → sang `/phrasebook` → tìm thấy cụm từ → bấm nút Loa nghe lại đúng đoạn giây 43–45.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 13` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/01-product-spec.md` (mục 3.5) và `docs/roadmap/day-13.md`. Triển khai CRUD `PhrasebookModule` ở NestJS (có kiểm tra quyền sở hữu user), nút lưu cụm từ nhanh tự bắt `timestampSeconds` trong Player, và trang `/phrasebook` có nút bấm nghe lại đúng ngữ cảnh audio."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Người dùng chỉ xem/sửa/xóa được cụm từ của chính mình (trả `404`/`403` nếu truy cập cụm từ người khác).
- Lưu cụm từ từ Player tự động gắn đúng `audioTrackId` và `timestampSeconds`.
- Trang `/phrasebook` tìm kiếm, lọc và phát lại đúng mốc thời gian audio hoạt động mượt.
- Đã commit `feat: implement phrasebook with audio timestamp replay`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 14` — sang giai đoạn hoàn thiện & chuẩn bị deploy!)*
