# 07 — Detail: Frontend Angular 19+, PWA & Hướng Mở Rộng Mobile

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Mục tiêu học tập:** Thành thạo kiến trúc Angular hiện đại (**Standalone Components + Signals + Control Flow mới**), xây dựng Audio Engine mượt mà chuẩn Deep Learning, tích hợp **Media Session API / PWA**, và thiết kế sẵn đường lên Mobile.

---

## 1. Kiến Trúc Frontend (Feature-First + Signal Stores)

```mermaid
flowchart LR
    subgraph Features["Lazy-Loaded Features"]
        Dash["Dashboard\n(Streak & Ngày X/7)"]
        Lib["Library\n(Khóa học & Bài học)"]
        Study["Deep Learning Player\n(A-B Loop, 3-Mode Transcript)"]
        Phrase["Phrasebook\n(Nghe lại đúng mốc giây)"]
    end

    subgraph Core["Core Singletons (Angular Signals)"]
        AuthStore["AuthStore\n(User, AccessToken)"]
        AudioEngine["AudioEngineService\n(HTML5 Audio + A-B Loop)"]
        ApiClient["ApiClient + Interceptor\n(Auto Refresh 401)"]
    end

    subgraph Platform["Trình duyệt & Hệ điều hành"]
        MediaAPI["Media Session API\n(Điều khiển màn hình khóa)"]
        PWA["PWA Service Worker\n(Cài ra màn hình chính)"]
        Gateway["Nginx Gateway\n(/api/v1/*)"]
        GitHubAudio["GitHub / CDN\n(Stream MP3)"]
    end

    Dash --> ApiClient
    Lib --> ApiClient
    Study --> AudioEngine
    Phrase --> AudioEngine
    ApiClient --> AuthStore
    ApiClient --> Gateway
    AudioEngine -->|"Heartbeat 30s"| ApiClient
    AudioEngine -->|"Stream MP3"| GitHubAudio
    AudioEngine --> MediaAPI
    Features -.-> PWA
```

```text
apps/web/src/app/
├── core/
│   ├── auth/          # AuthStore (Signals), authInterceptor (auto refresh 401), authGuard
│   ├── api/           # ApiClientService (gọi qua /api/v1 cùng origin Nginx)
│   └── audio/         # AudioEngineService (Singleton HTML5 Audio + A-B Loop + Media Session)
├── shared/
│   ├── components/    # UI tái sử dụng (ProgressDots7Days, EmptyState, Toast...)
│   ├── pipes/         # FormatDurationPipe (03:45)
│   └── layouts/       # MainLayout (Sidebar Desktop + Bottom Nav Mobile + Mini Player)
└── features/
    ├── auth/          # Login Google + Callback
    ├── dashboard/     # Tiếp tục bài đang học, Streak, phút nghe hôm nay
    ├── library/       # Khóa học & danh sách Lesson Sets
    ├── player/        # Deep Learning Study Room (Player + 3-mode Transcript + Quick Phrase)
    └── phrasebook/    # Sổ cụm từ & nút loa nghe lại đúng mốc giây
```

---

## 2. Thiết Kế `AudioEngineService` (Trái Tim Của App)

Đặt ở tầng `core/` (Singleton `providedIn: 'root'`) để **âm thanh không bị tắt khi người dùng chuyển từ trang Study sang xem Sổ Cụm Từ** (kết hợp Mini Player ở đáy màn hình):

- **Signals trạng thái:**
  - `currentTrack`, `isPlaying`, `currentTime`, `duration`, `playbackRate`
  - `loopStart`, `loopEnd`, `isLoopActive` *(tự động tua về `loopStart` khi `currentTime >= loopEnd`)*
  - `rewindOnResumeSeconds` *(tùy chọn tự lùi 2s khi Resume ở chế độ Mini-Story)*
- **Heartbeat tự động:** Khi `isPlaying()` là `true`, cứ mỗi 30 giây (và khi Pause) gửi delta giây đã nghe lên `POST /api/v1/learning/lessons/:id/heartbeat`.
- **Media Session API:** Đồng bộ tiêu đề bài học & nút `play / pause / seekbackward (-5s) / seekforward (+5s)` ra màn hình khóa điện thoại và tai nghe Bluetooth.

---

## 3. Lộ Trình Mở Rộng Sang Mobile (Phase 2 — v2.0)

Vì Angular Web đã thiết kế **Mobile-first** và toàn bộ API đã đi qua **NestJS REST API**:
1. **Bước 1 (Ngay trong MVP — `Day 14`):** Cài dạng **PWA (Add to Home Screen)** trên iOS/Android, có Media Session API nghe nền khá tốt.
2. **Bước 2 (v2.0 — Native App):** Tích hợp **Ionic Capacitor** bọc trực tiếp `apps/web` thành app iOS/Android native, tận dụng lại 80–90% code Angular và bổ sung plugin native cho tải MP3 nghe Offline.
