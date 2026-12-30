# 00 — Quy Hoạch Cấu Trúc Thư Mục & Lưu Trữ (`speak-up-app`)

> **Nguyên tắc Docs-First:** Tài liệu này là **bản thiết kế quy hoạch tổng thể**. Ở `Day 00`, repo chỉ có `docs/` và các file gốc. Các thư mục `apps/`, `packages/`, `infra/` sẽ được tạo dần đúng lúc cần ở từng ngày (`Day 01`, `Day 02`, `Day 07`...).

---

## 1. Cấu Trúc Monorepo Tổng Thể (`pnpm workspace`)

```text
speak-up-app/
├── .github/                        # [GĐ 5] CI/CD workflows (lint, test, build)
│   └── workflows/
├── apps/
│   ├── api/                        # [Day 02] Backend NestJS (Modular Monolith + RabbitMQ Consumer)
│   └── web/                        # [Day 07] Frontend Angular 19+ (Standalone + Signals + PWA)
├── packages/
│   └── shared/                     # [Day 01] Types, Enums, DTO contracts dùng chung FE & BE
├── docs/                           # [Đã tạo — Day 00] Toàn bộ tài liệu chuẩn Vibe Coding
│   ├── adr/                        # Nhật ký quyết định kiến trúc (ADR-001, ADR-002...)
│   ├── architecture/               # Kiến trúc Master (00) -> Detail (01..07)
│   ├── roadmap/                    # Kế hoạch chi tiết từng ngày (day-01.md -> day-18.md)
│   ├── 00-folder-structure.md
│   ├── 01-product-spec.md
│   ├── 02-architecture.md
│   ├── 03-vibe-coding-workflow.md
│   ├── PROGRESS.md
│   └── README.md
├── infra/                          # [Day 01] Hạ tầng Docker mạng speakup-net
│   ├── docker-compose.yml          # Nginx (:80), PostgreSQL (:5432), Redis (:6379), RabbitMQ (:5672)
│   ├── nginx/
│   │   └── default.conf            # Reverse proxy /api/* -> API và /* -> Web
│   └── scripts/                    # Script CLI import catalog-manifest.json từ GitHub
├── .env.example                    # [Day 01] Mẫu biến môi trường (không chứa secret)
├── .gitignore                      # [Đã tạo — Day 00]
├── AGENTS.md                       # [Đã tạo — Day 00]
├── package.json                    # [Day 01] Root scripts
├── pnpm-workspace.yaml             # [Day 01] Khai báo workspace
└── README.md                       # [Đã tạo — Day 00]
```

---

## 2. Cấu Trúc Bên Trong `apps/api` (NestJS Modular Monolith)

```text
apps/api/
├── src/
│   ├── main.ts                     # Bootstrap, Global ValidationPipe, CookieParser, Swagger
│   ├── app.module.ts
│   ├── config/                     # Typed env config (DB, Redis, RabbitMQ, JWT, Google)
│   ├── common/                     # decorators/, filters/, guards/, interceptors/, dto/
│   ├── infrastructure/             # Kết nối hạ tầng dùng chung
│   │   ├── redis/                  # RedisModule & CacheService (Day 17)
│   │   └── rabbitmq/               # RabbitMQModule Producer/Consumer (Day 18)
│   ├── database/
│   │   ├── data-source.ts          # TypeORM DataSource cho CLI migrations
│   │   ├── migrations/             # Toàn bộ file migration
│   │   └── seeds/
│   └── modules/                    # 6 Domain Modules độc lập
│       ├── auth/                   # Google OAuth 2.0, JWT Access/Refresh
│       ├── users/                  # Hồ sơ & role người dùng
│       ├── catalog/                # Course, LessonSet, AudioTrack
│       ├── learning/               # Chu kỳ 7 ngày, DailyStudyLog, Streak
│       ├── phrasebook/             # SavedPhrase gắn mốc giây audio
│       └── media/                  # Strategy Pattern: GitHubMediaProvider (+ tùy chọn S3 sau này)
└── test/
```

---

## 3. Cấu Trúc Bên Trong `apps/web` (Angular 19+ Feature-First)

```text
apps/web/
├── public/                         # PWA icons, manifest.webmanifest
└── src/app/
    ├── core/                       # auth/, api/, audio/ (AudioEngineService)
    ├── shared/                     # components/, pipes/, layouts/ (MainLayout + Mini Player)
    └── features/                   # auth/, dashboard/, library/, player/, phrasebook/
```

---

## 4. Nguồn Lưu Trữ Bài Học (GitHub Audio Repo — Không Cần MinIO)

Vì các file nghe bài học đã được upload sẵn lên GitHub, repo `speak-up-app` **không lưu file `.mp3`**, mà chỉ import metadata qua file `catalog-manifest.json` trỏ tới URL bài học trên GitHub (chi tiết định dạng xem tại [`./architecture/06-storage-media-delivery.md`](./architecture/06-storage-media-delivery.md)).

---

## 5. Quy Ước Đặt Tên

- **File/Thư mục code:** `kebab-case` (ví dụ: `lesson-set.entity.ts`, `audio-player.component.ts`).
- **Slug khóa học / bài học:** `kebab-case`, không dấu tiếng Việt, pad 2 chữ số thứ tự (`01-a-kiss`, `02-a-day-for-the-dead`).
- **Redis Keys:** prefix `speakup:` ngăn cách bằng dấu `:` (ví dụ `speakup:catalog:courses`).
- **RabbitMQ Events:** `domain.entity.action` (ví dụ `learning.day.completed`).
