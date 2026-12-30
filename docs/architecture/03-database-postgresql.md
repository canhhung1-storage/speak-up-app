# 03 — Detail: Cơ Sở Dữ Liệu PostgreSQL & TypeORM

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Mục tiêu học tập:** Thiết kế schema quan hệ chặt chẽ, đánh Index đúng chỗ theo truy vấn thực tế, sử dụng `JSONB` hợp lý và vận hành TypeORM Migrations an toàn như môi trường Production.

---

## 1. Sơ Đồ Quan Hệ (ERD)

```mermaid
erDiagram
    USERS ||--o{ USER_LESSON_PROGRESS : tracks
    USERS ||--o{ DAILY_STUDY_LOGS : logs
    USERS ||--o{ SAVED_PHRASES : saves
    COURSES ||--o{ LESSON_SETS : contains
    LESSON_SETS ||--o{ AUDIO_TRACKS : has
    LESSON_SETS ||--o{ USER_LESSON_PROGRESS : tracked_by
    AUDIO_TRACKS ||--o{ DAILY_STUDY_LOGS : listened_in
    AUDIO_TRACKS ||--o{ SAVED_PHRASES : referenced_by

    USERS {
        uuid id PK
        string email UK
        string google_id UK
        string full_name
        string avatar_url
        enum role "learner | admin"
        int daily_goal_minutes "default 15"
        timestamptz created_at
        timestamptz updated_at
    }

    COURSES {
        uuid id PK
        string slug UK
        string title
        text description
        string level
        string cover_url
        int sort_order
        boolean is_published
        timestamptz created_at
        timestamptz updated_at
    }

    LESSON_SETS {
        uuid id PK
        uuid course_id FK
        string slug UK
        string title
        text description
        int sort_order
        int default_target_days "default 7"
        boolean is_published
        timestamptz created_at
        timestamptz updated_at
    }

    AUDIO_TRACKS {
        uuid id PK
        uuid lesson_set_id FK
        enum track_type "MAIN | VOCABULARY | MINI_STORY | POV | COMMENTARY"
        string title
        string source_type "GITHUB_URL | S3_KEY"
        text source_ref "URL file trên GitHub hoặc S3 object key"
        int duration_seconds
        jsonb transcript_json
        int sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    USER_LESSON_PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid lesson_set_id FK
        enum status "NOT_STARTED | IN_PROGRESS | COMPLETED"
        int target_days "default 7"
        int completed_days
        int total_listened_seconds
        uuid last_track_id
        int last_position_seconds
        date last_studied_date
        timestamptz started_at
        timestamptz completed_at
        timestamptz updated_at
    }

    DAILY_STUDY_LOGS {
        uuid id PK
        uuid user_id FK
        uuid lesson_set_id FK
        uuid audio_track_id FK
        date study_date
        int listened_seconds
        boolean day_checked_in
        timestamptz created_at
        timestamptz updated_at
    }

    SAVED_PHRASES {
        uuid id PK
        uuid user_id FK
        uuid lesson_set_id FK
        uuid audio_track_id FK
        text phrase_text
        text meaning_note
        text example_sentence
        int timestamp_seconds
        timestamptz created_at
        timestamptz updated_at
    }
```

---

## 2. Thiết Kế Cột Quan Trọng & Ràng Buộc (Constraints)

- **`audio_tracks.source_type` + `source_ref`:** Tách rõ nguồn lưu trữ (`GITHUB_URL` hiện tại vs `S3_KEY` tương lai) để không bao giờ phải sửa schema khi đổi nơi lưu audio.
- **`audio_tracks.transcript_json` (`jsonb`):** Lưu linh hoạt cả đoạn text thuần (`{ "mode": "plain", "text": "..." }`) lẫn câu có mốc thời gian (`{ "mode": "synced", "segments": [{ "start": 0, "end": 4.2, "text": "..." }] }`).
- **Unique Constraints chống trùng dữ liệu:**
  - `user_lesson_progress`: `UNIQUE(user_id, lesson_set_id)`
  - `daily_study_logs`: `UNIQUE(user_id, lesson_set_id, study_date)`

---

## 3. Chiến Lược Đánh Index (Học Cách Tối Ưu Truy Vấn)

| Bảng | Index đề xuất | Truy vấn được tăng tốc |
| :--- | :--- | :--- |
| `lesson_sets` | `(course_id, sort_order)` | Lấy danh sách bài theo thứ tự trong 1 khóa học |
| `audio_tracks` | `(lesson_set_id, sort_order)` | Lấy danh sách track của 1 bộ bài học |
| `daily_study_logs` | `(user_id, study_date DESC)` | Tính Streak & biểu đồ 7 ngày gần nhất trên Dashboard |
| `saved_phrases` | `(user_id, created_at DESC)` | Hiển thị Sổ Cụm Từ mới nhất của người học |
| `saved_phrases` | `(user_id, lesson_set_id)` | Lọc cụm từ theo từng bài học |

---

## 4. Quy Chuẩn TypeORM Migrations

1. **Luôn đặt `synchronize: false`** ở mọi môi trường (kể cả local dev sau khi đã thiết lập xong `Day 02`).
2. Mọi thay đổi Entity đều chạy `pnpm --filter @speak-up/api migration:generate src/database/migrations/<TenThayDoi>`.
3. Luôn đọc lại câu SQL trong file migration trước khi chạy `migration:run` để chắc chắn không vô tình `DROP COLUMN` làm mất dữ liệu.
