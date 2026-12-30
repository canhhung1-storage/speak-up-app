# 00 — Kiến Trúc Tổng Thể (Master Architecture) — `speak-up-app`

> **Cấp độ:** Master Blueprint (Level 0 — C4 Context & Container)
> **Mục tiêu:** Nhìn rõ toàn cảnh hệ thống `speak-up-app` trong mạng Docker `speakup-net`, cách từng thành phần giao tiếp với nhau và vai trò thực tế của từng công nghệ trong hành trình **vừa học vừa làm**.

---

## 1. Sơ Đồ Kiến Trúc Tổng Thể (`speakup-net`)

Toàn bộ dịch vụ chạy bên trong mạng nội bộ Docker (`speakup-net`) và chỉ mở **duy nhất 1 cổng ra ngoài (`Port 80` / `443`)** qua **Nginx Gateway**. File audio bài học được phát trực tiếp từ **GitHub / CDN** (không cần chạy thêm container MinIO ở giai đoạn hiện tại).

```mermaid
flowchart LR
    Client(["Client / Browser\n(Web & Mobile PWA)"]) -->|"Port 80 / HTTPS"| Nginx["Nginx Gateway\n(:80)"]
    Client -.->|"Stream Audio MP3\n(HTTP Range)"| GitHubMedia[("GitHub / CDN\n(Audio Media Source)")]

    subgraph DockerNet["Docker Internal Network (speakup-net)"]
        Nginx -->|"/api/*"| API["NestJS API\n(:3000)"]
        Nginx -->|"/*"| Web["Angular Web\n(:4200)"]

        API -->|"Publish / Consume"| RMQ["RabbitMQ Queue\n(:5672 / UI :15672)"]
        API -->|"SQL / TypeORM"| PG[("PostgreSQL\n(:5432)")]
        API -->|"Cache / Rate Limit"| Redis[("Redis Cache\n(:6379)")]
    end
```

---

## 2. Bản Đồ Thành Phần & Mục Tiêu Học Tập (Master → Detail)

Mỗi thành phần trong sơ đồ trên đều có **1 tài liệu Detail chuyên sâu** đi kèm. Khi làm tới phần nào, bạn mở đúng file Detail đó để nắm thiết kế và học các pattern Production thực tế:

| # | Thành phần | Port nội bộ (`speakup-net`) | Port Host (Local — Kiểu A) | Bài toán thật trong `speak-up-app` | Tài liệu Detail |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **01** | **Nginx Gateway** | `:80` | `:8080` (`http://localhost:8080`) | Cổng vào duy nhất: route `/api/*` → NestJS, `/*` → Angular; loại bỏ lỗi CORS & cookie khác domain | [01-gateway-nginx.md](./01-gateway-nginx.md) |
| **02** | **NestJS API** | `:3000` | *(Đi qua Nginx `:8080/api`)* | Modular Monolith xử lý nghiệp vụ: Google OAuth2 + JWT, Catalog, Deep Learning 7 ngày, Phrasebook | [02-backend-nestjs.md](./02-backend-nestjs.md) |
| **03** | **PostgreSQL** | `:5432` | `:15432` | Nguồn dữ liệu chính (Source of Truth) cho 7 bảng quan hệ, quản lý bằng TypeORM Migrations | [03-database-postgresql.md](./03-database-postgresql.md) |
| **04** | **Redis Cache** | `:6379` | `:16379` | Cache danh sách khóa học/bài học, lưu Refresh Token/Blacklist, Rate Limiting | [04-caching-redis.md](./04-caching-redis.md) |
| **05** | **RabbitMQ Queue** | `:5672` / UI `:15672` | `:15672` / UI `:25672` | Xử lý bất đồng bộ: tính Streak & thống kê, đồng bộ metadata bài học, nhắc học hằng ngày (Retry/DLQ) | [05-messaging-rabbitmq.md](./05-messaging-rabbitmq.md) |
| **06** | **Media Delivery** | External | External | Phát audio MP3 từ nguồn **GitHub đã upload sẵn** (hỗ trợ kiến trúc Strategy để sau này cắm R2/S3 nếu cần) | [06-storage-media-delivery.md](./06-storage-media-delivery.md) |
| **07** | **Angular Web / PWA** | `:4200` | *(Đi qua Nginx `:8080/`)* | Trình luyện Deep Learning (A–B Loop, Mini-Story, 3-mode Transcript), Signals, PWA & hướng lên Mobile | [07-frontend-angular-pwa.md](./07-frontend-angular-pwa.md) |

> **Quy tắc nhớ nhanh (Kiểu A):** Bên trong Docker giữ 100% port chuẩn quốc tế; ngoài máy Host chỉ cần nhớ **Nginx = `8080`** và **thêm số `1` đằng trước** cho DB/Cache/Queue (`15432`, `16379`, `15672` — riêng RabbitMQ UI đổi thành `25672` để không trùng). Toàn bộ cấu hình qua `.env`.

---

## 3. Luồng Dữ Liệu Đầu–Cuối Tiêu Biểu (End-to-End Flows)

```mermaid
sequenceDiagram
    participant C as Client / Browser
    participant N as Nginx (8080:80)
    participant A as NestJS API (:3000)
    participant R as Redis (:6379)
    participant P as PostgreSQL (:5432)
    participant Q as RabbitMQ (:5672)
    participant G as GitHub / CDN

    Note over C,G: Luồng A — Mở bài học & nghe Audio (Read-Heavy + Cache)
    C->>N: GET /api/v1/lessons/:id
    N->>A: Forward request
    A->>R: GET speakup:catalog:lesson:{id}
    alt Cache MISS
        A->>P: SELECT lesson + audio_tracks
        P-->>A: Dữ liệu bài học
        A->>R: SET cache (TTL 10m)
    end
    A-->>C: JSON bài học + GitHub audioUrl
    C->>G: Stream MP3 trực tiếp (HTTP Range)

    Note over C,Q: Luồng B — Check-in Ngày X/7 (Write + Async Event)
    C->>N: POST /api/v1/learning/lessons/:id/check-in
    N->>A: Forward request
    A->>P: Transaction cập nhật daily_study_logs + progress
    A->>Q: Publish event learning.day.completed
    A-->>C: 200 OK (Phản hồi ngay lập tức)
    Q-->>A: Consumer tính lại Streak + Xóa Redis Dashboard Cache
```

### Luồng A: Người học mở một Bộ bài học & nghe Audio (Read-Heavy + Cache)
1. Trình duyệt gửi `GET http://localhost:8080/api/v1/lessons/:id` tới **Nginx (`8080:80`)**.
2. **Nginx** chuyển tiếp vào **NestJS (`:3000`)**.
3. **NestJS** kiểm tra **Redis (`:6379`)** theo key `speakup:lesson:{id}`:
   - *Cache Hit:* Trả dữ liệu ngay trong vài ms.
   - *Cache Miss:* Query **PostgreSQL (`:5432`)**, lưu kết quả vào Redis (TTL 10 phút), rồi trả về Client.
4. **Angular** nhận danh sách track kèm `audioUrl` (trỏ tới nguồn GitHub/CDN) và phát audio trực tiếp trên trình duyệt (không đi qua băng thông NestJS).

### Luồng B: Người học hoàn thành ngày học 7-Day Cycle (Write + Async Event)
1. Angular gửi `POST /api/v1/learning/lessons/:id/check-in` qua Nginx → NestJS.
2. **NestJS** ghi nhận ngày học vào **PostgreSQL** (`daily_study_logs` + `user_lesson_progress`) trong 1 transaction và trả `200 OK` ngay lập tức cho người dùng.
3. Song song, NestJS bắn event `learning.day.completed` vào **RabbitMQ (`:5672`)**.
4. **Consumer Worker** nhận event từ RabbitMQ để tính toán lại Streak/thống kê tuần, xóa cache dashboard cũ trên **Redis**, và (tùy chọn) xếp lịch nhắc học cho ngày mai.

---

## 4. Ma Trận Giao Tiếp Trong Mạng `speakup-net`

| Nguồn (Caller) | Đích (Target) | Giao thức | Ghi chú bảo mật |
| :--- | :--- | :--- | :--- |
| Client / Browser | Nginx Gateway (`:80`) | HTTP / HTTPS | **Điểm vào duy nhất từ bên ngoài** |
| Nginx Gateway | Angular Web (`:4200`) | HTTP | Chỉ lộ nội bộ trong `speakup-net` |
| Nginx Gateway | NestJS API (`:3000`) | HTTP | Strip/forward `/api/*`, truyền `X-Real-IP` |
| NestJS API | PostgreSQL (`:5432`) | TCP (Postgres) | Không expose port 5432 ở Production |
| NestJS API | Redis (`:6379`) | TCP (RESP) | Password-protected ở Production |
| NestJS API | RabbitMQ (`:5672`) | AMQP 0-9-1 | Management UI (`:15672`) chỉ mở ở local |

---

## 5. Cách Tiếp Cận Học Tập (Progressive Complexity)

Vì dự án làm theo hướng **vừa học vừa làm** (3–4 tiếng/buổi):
1. **GĐ 1–4 (`Day 01` → `Day 13`):** Dựng mạng `speakup-net` (Nginx + Postgres + Redis + RabbitMQ sẵn sàng), tập trung hoàn thiện luồng nghiệp vụ cốt lõi: Auth Google → Import bài học từ GitHub → Deep Learning Player → 7-Day Tracker → Phrasebook.
2. **GĐ 5 (`Day 14` → `Day 16`):** Mobile Web/PWA, Testing và Deploy Production.
3. **GĐ 6 (`Day 17` → `Day 18` — Chuyên sâu Hạ tầng):** Tích hợp bài bản **Redis Cache + Rate Limit** (`Day 17`) và **RabbitMQ Async Workers + DLQ** (`Day 18`), đo đạc thực tế trước/sau khi có Cache và Queue.
