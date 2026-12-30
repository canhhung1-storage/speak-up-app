# Day 15 — Kiểm Thử Tự Động (Tests) & Nâng Chất Lượng Hệ Thống

- **Giai đoạn:** GĐ 5 — Hoàn thiện & Triển khai
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Viết bộ **Unit & E2E Tests** cho các luồng nghiệp vụ quan trọng nhất (Auth, Chu kỳ 7 ngày, Streak, Phrasebook), rà soát bảo mật cơ bản và xử lý trọn vẹn các trạng thái lỗi/mất mạng trước khi đưa lên Production.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-14.md`](./day-14.md).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:30 | Backend Unit Tests (Jest — NestJS):**
  - Test `LearningService`:
    - Heartbeat cộng dồn thời gian nghe chính xác.
    - Check-in idempotent (gọi 2 lần trong cùng 1 ngày chỉ cộng 1 ngày).
    - Tính `currentStreak` và `longestStreak` qua các mốc chuyển ngày / bị đứt chuỗi.
  - Test `PhrasebookService`: kiểm tra chặn người dùng A sửa/xóa cụm từ của người dùng B.
  - Test `AuthService`: phát hành & làm mới JWT token, từ chối refresh token đã thu hồi.
- [ ] **1:30 – 2:15 | Backend E2E Tests (Supertest):**
  - Test các route bảo vệ trả `401` khi thiếu token.
  - Test luồng Catalog + Learning + Phrasebook với user mock token.
- [ ] **2:15 – 3:00 | Hardening Bảo Mật & UX Xử Lý Lỗi:**
  - Bật `helmet` và `@nestjs/throttler` (rate limiting cho `/auth/*` và `/heartbeat`).
  - Rà soát CORS chỉ cho phép domain Frontend hợp lệ.
  - Trên Angular: thêm Toast thông báo thân thiện khi mất mạng, lỗi API, hoặc khi Presigned Audio URL hết hạn (tự động gọi lại API lấy URL mới).
- [ ] **3:00 – 3:30 | Chạy toàn bộ Build + Lint + Test & Bàn giao:**
  - Chạy `pnpm lint`, `pnpm test`, `pnpm build` trên toàn Monorepo (cả `shared`, `api`, `web`) đảm bảo **0 error**.
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 15` của `speak-up-app`. Hãy đọc `AGENTS.md` và `docs/roadmap/day-15.md`. Viết unit tests cho `LearningService` (chu kỳ 7 ngày & streak), `PhrasebookService` (quyền sở hữu) và `AuthService`; bổ sung `helmet` + rate limiting cho NestJS; và hoàn thiện toast xử lý lỗi + tự làm mới presigned audio URL khi hết hạn ở Angular."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Toàn bộ Unit Tests & E2E Tests của `apps/api` chạy **PASS 100%**.
- `pnpm build` cho cả `packages/shared`, `apps/api` và `apps/web` thành công không lỗi.
- Đã bật `helmet`, rate limiting và xử lý lỗi mạng thân thiện trên Web.
- Đã commit `test: add core backend unit/e2e tests and security/ux hardening`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 16` — ngày đưa sản phẩm lên Production!)*
