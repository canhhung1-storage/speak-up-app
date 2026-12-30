# Day 12 — Theo Dõi Chu Kỳ 7 Ngày, Ghi Nhận Phút Nghe & Streak Dashboard

- **Giai đoạn:** GĐ 4 — Trải nghiệm Deep Learning Core
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Hoàn thiện trọn vẹn cả Backend (`LearningModule`) và Frontend (**Dashboard & Player Tracker**) để tự động ghi nhận thời gian nghe, lưu vị trí nghe dở, quản lý **Chu kỳ 7 ngày học sâu** và tính chuỗi ngày học liên tiếp (**Streak**).

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-11.md`](./day-11.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:30 | Backend `LearningModule` (NestJS):**
  - `POST /api/v1/learning/lessons/:id/heartbeat`: nhận `{ audioTrackId, listenedSecondsDelta, currentPositionSeconds }` (validate chặn delta bất thường, ví dụ 1–120s).
    - Cộng dồn `listened_seconds` vào `daily_study_logs` của ngày hôm nay.
    - Cập nhật `last_track_id`, `last_position_seconds`, `total_listened_seconds` trong `user_lesson_progress`.
    - Nếu tổng phút nghe hôm nay đạt `user.dailyGoalMinutes` (mặc định 15 phút) và chưa check-in hôm nay → tự động đánh dấu hoàn thành ngày học hôm nay (`completed_days += 1`).
  - `POST /api/v1/learning/lessons/:id/check-in`: cho phép người dùng tự bấm xác nhận hoàn thành ngày học hôm nay (idempotent — bấm nhiều lần trong 1 ngày chỉ tính 1 ngày).
  - `GET /api/v1/learning/dashboard`: trả về bài đang học gần nhất, `currentStreak`, `longestStreak`, `todayMinutes`, `weeklyMinutes` (7 ngày gần nhất), `dailyGoalMinutes`.
- [ ] **1:30 – 2:30 | Tích hợp Heartbeat vào Audio Player (Angular):**
  - Khi audio đang phát (`isPlaying() === true`), cứ mỗi **30 giây** (và khi bấm Pause / rời trang) gửi heartbeat lên API.
  - Khi mở lại bài học cũ, hiển thị gợi ý hoặc tự động tua tới `lastPositionSeconds` của `lastTrackId`.
  - Thêm nút **"Hoàn thành Ngày X/7 hôm nay"** ngay trong màn hình học.
- [ ] **2:30 – 3:15 | Xây dựng Trang Dashboard Cá Nhân (`/dashboard`):**
  - Thẻ nổi bật **"Tiếp tục bài đang học"** (tên bài, Ngày X/7, 1 bấm mở thẳng Player).
  - 3 thẻ chỉ số: **Streak (chuỗi ngày)**, **Phút nghe hôm nay / Mục tiêu**, **Tổng số bài đã hoàn thành 7/7**.
  - Biểu đồ cột đơn giản 7 ngày gần nhất (dùng Tailwind CSS thuần, chưa cần cài thư viện chart nặng).
- [ ] **3:15 – 3:30 | Kiểm thử & Bàn giao:**
  - Test nghe 1 phút → reload trang → kiểm tra phút nghe đã lưu trong DB, vị trí audio được nhớ, bấm check-in tăng từ `Ngày 0/7` lên `Ngày 1/7` và Streak tăng lên `1`.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 12` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/01-product-spec.md` (mục 3.4), `docs/02-architecture.md` và `docs/roadmap/day-12.md`. Triển khai `LearningModule` ở NestJS (heartbeat, check-in chu kỳ 7 ngày, tính streak, dashboard summary), tích hợp heartbeat 30s vào `AudioEngineService`, và dựng trang `/dashboard`."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Nghe audio tự động cập nhật số phút nghe và lưu vị trí đang nghe dở.
- Check-in hoàn thành ngày học hoạt động idempotent (1 ngày chỉ cộng tối đa 1 lần cho mỗi bài).
- Dashboard hiển thị đúng Streak, phút nghe hôm nay và nút tiếp tục học ngay.
- Đã commit `feat: implement 7-day deep learning tracker, study heartbeat, and dashboard`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 13`)*
