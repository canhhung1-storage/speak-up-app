# Day 03 — Thiết Kế 7 Core TypeORM Entities & Migration Đầu Tiên

- **Giai đoạn:** GĐ 1 — Nền tảng & Hạ tầng
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Chuyển hóa toàn bộ sơ đồ ERD trong [`../02-architecture.md`](../02-architecture.md) thành **7 TypeORM Entities** đặt đúng trong từng Domain Module của Modular Monolith, sinh Migration đầu tiên và áp dụng thành công lên PostgreSQL.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-02.md`](./day-02.md) — NestJS & TypeORM CLI hoạt động.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Tạo khung các Domain Module & Base Entity:**
  - Tạo `BaseEntity` dùng chung (khóa chính `uuid`, `created_at`, `updated_at` kiểu `timestamptz`).
  - Tạo cấu trúc thư mục các module: `users`, `catalog`, `learning`, `phrasebook`.
- [ ] **0:45 – 2:00 | Viết 7 Entities chuẩn naming (`snake_case` DB ↔ `camelCase` TS):**
  - `users/entities/user.entity.ts` (`users`)
  - `catalog/entities/course.entity.ts` (`courses`)
  - `catalog/entities/lesson-set.entity.ts` (`lesson_sets`)
  - `catalog/entities/audio-track.entity.ts` (`audio_tracks` với cột `transcript_json` kiểu `jsonb`)
  - `learning/entities/user-lesson-progress.entity.ts` (`user_lesson_progress`, `UNIQUE(user_id, lesson_set_id)`)
  - `learning/entities/daily-study-log.entity.ts` (`daily_study_logs`, `UNIQUE(user_id, lesson_set_id, study_date)`)
  - `phrasebook/entities/saved-phrase.entity.ts` (`saved_phrases`)
- [ ] **2:00 – 3:00 | Sinh Migration, Review SQL & Chạy Migration:**
  - Chạy `migration:generate` tạo `InitialSchema`.
  - **Review kỹ file SQL sinh ra:** kiểm tra indexes, foreign keys (`ON DELETE CASCADE` hợp lý), unique constraints.
  - Chạy `migration:run`, sau đó test `migration:revert` và `migration:run` lại để chắc chắn migration chạy 2 chiều sạch sẽ.
- [ ] **3:00 – 3:30 | Kiểm tra DB & Bàn giao:**
  - Kiểm tra trực tiếp 7 bảng trong PostgreSQL (`\dt` qua docker exec psql).
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 03` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/02-architecture.md` (phần ERD) và `docs/roadmap/day-03.md`. Tạo 7 TypeORM Entities đặt đúng từng Domain Module, cấu hình đầy đủ unique constraints và indexes, rồi sinh file migration `InitialSchema` để mình review trước khi chạy."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- 7 bảng tồn tại trong PostgreSQL với đúng tên cột `snake_case`, khóa ngoại và unique constraints.
- `migration:run` và `migration:revert` chạy thành công không lỗi.
- `apps/api` build xanh (`pnpm --filter @speak-up/api build`).
- Đã commit `feat(api): add core typeorm entities and initial database migration`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả và ghi chú cho `Day 04`)*
