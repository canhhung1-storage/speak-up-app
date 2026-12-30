# 02 — Detail: Backend NestJS (Modular Monolith & Auth)

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Mục tiêu học tập:** Nắm vững thiết kế Modular Monolith trong NestJS, Request Lifecycle, Google OAuth 2.0 + JWT Refresh Token an toàn, và tích hợp sạch sẽ với Redis & RabbitMQ.

---

## 1. Ranh Giới 6 Domain Modules

```mermaid
flowchart TB
    subgraph API["NestJS Modular Monolith (apps/api)"]
        Auth["AuthModule\n(Google OAuth2 + JWT)"]
        Users["UsersModule\n(Hồ sơ & Role)"]
        Catalog["CatalogModule\n(Courses, Lessons, Tracks)"]
        Learning["LearningModule\n(7-Day Cycle, Logs, Streak)"]
        Phrase["PhrasebookModule\n(Saved Phrases)"]
        Media["MediaModule\n(Strategy: GitHub / S3)"]
    end

    Auth -->|"UsersService"| Users
    Catalog -->|"MediaService"| Media
    Learning -->|"CatalogService"| Catalog
    Phrase -->|"MediaService"| Media
```

Trong `apps/api/src/modules/`, mỗi module là một "mini-service" nội bộ có ranh giới rõ ràng:

| Module | Trách nhiệm duy nhất | Export cho module khác |
| :--- | :--- | :--- |
| **`auth`** | Google OAuth 2.0, cấp/làm mới/thu hồi JWT Token, Guards | `JwtAuthGuard`, `RolesGuard` |
| **`users`** | Quản lý thông tin tài khoản, `role` (`learner`/`admin`), `dailyGoalMinutes` | `UsersService` |
| **`catalog`** | Quản lý `Course`, `LessonSet`, `AudioTrack` & Transcript | `CatalogService` |
| **`learning`** | Chu kỳ Deep Learning 7 ngày, `DailyStudyLog`, Heartbeat, Streak | `LearningService` |
| **`phrasebook`** | CRUD `SavedPhrase` gắn mốc thời gian audio | `PhrasebookService` |
| **`media`** | Giải quyết nguồn phát audio (`GitHubMediaProvider`, sẵn sàng mở rộng `S3MediaProvider`) | `MediaService` |

> **Luật cứng Modular Monolith:** Module A **tuyệt đối không** inject `@InjectRepository(EntityCuaModuleB)`. Chỉ giao tiếp qua `Service` đã export hoặc qua sự kiện RabbitMQ.

---

## 2. NestJS Request Lifecycle Chuẩn

Mọi HTTP request đi vào `NestJS (:3000)` đều qua đúng đường ống sau:

```text
Request (từ Nginx)
  → CookieParser / Helmet Middleware
  → JwtAuthGuard (trừ route gắn @Public())
  → RolesGuard (nếu route gắn @Roles(UserRole.ADMIN))
  → ValidationPipe (whitelist + forbidNonWhitelisted + transform DTO)
  → Controller (chỉ nhận input & trả output, KHÔNG viết business logic)
  → Service (xử lý nghiệp vụ, gọi Redis / TypeORM / RabbitMQ)
  → HttpExceptionFilter (bắt lỗi chuẩn hóa JSON response)
```

---

## 3. Luồng Xác Thực Google OAuth 2.0 + JWT

```mermaid
sequenceDiagram
    participant B as Browser (Angular)
    participant N as Nginx (:80)
    participant A as NestJS AuthModule
    participant G as Google OAuth
    participant DB as PostgreSQL / Redis

    B->>N: GET /api/v1/auth/google
    N->>A: Forward request
    A-->>B: 302 Redirect sang Google Consent
    B->>G: Người dùng chọn tài khoản Google
    G-->>B: 302 Redirect /api/v1/auth/google/callback?code=...
    B->>N: GET /api/v1/auth/google/callback?code=...
    N->>A: Forward callback
    A->>G: Đổi code lấy Profile (googleId, email, name, avatar)
    A->>DB: Upsert User + Lưu Refresh Token (hash)
    A-->>B: Set HttpOnly Cookie (refresh_token) + Redirect /auth/callback
    B->>N: POST /api/v1/auth/refresh (tự gửi kèm Cookie)
    N->>A: Xác thực Refresh Token
    A-->>B: 200 OK { accessToken (15m), user }
```

### Tại sao thiết kế như trên?
- **Không bao giờ gắn `accessToken` lên URL query string** (tránh lộ token vào browser history/server logs).
- `refresh_token` nằm trong `HttpOnly` cookie (JS không đọc được → chống XSS), còn `access_token` sống ngắn (15 phút) giữ trong bộ nhớ (Angular Signal).
- **Sẵn sàng cho Mobile:** Mobile app sau này có thể gửi header/body để nhận cặp token theo chuẩn Bearer mà vẫn dùng chung logic `AuthService`.

---

## 4. Nhóm REST Endpoints Chính (`/api/v1`)

| Nhóm | Endpoint | Quyền |
| :--- | :--- | :--- |
| **System** | `GET /api/v1/health` | Public |
| **Auth** | `GET /auth/google`, `GET /auth/google/callback`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me` | Mixed |
| **Catalog** | `GET /courses`, `GET /courses/:slug/lessons`, `GET /lessons/:id` | Authenticated |
| **Learning** | `GET /learning/dashboard`, `POST /learning/lessons/:id/heartbeat`, `POST /learning/lessons/:id/check-in` | Authenticated |
| **Phrasebook** | `GET /phrases`, `POST /phrases`, `PATCH /phrases/:id`, `DELETE /phrases/:id` | Authenticated (Owner) |
