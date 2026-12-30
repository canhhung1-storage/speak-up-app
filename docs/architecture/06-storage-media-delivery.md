# 06 — Detail: Chiến Lược Lưu Trữ & Phát Media (GitHub Audio Source & Tùy Chọn S3/R2)

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Quyết định thực tế:** Vì bạn **đã upload sẵn các file nghe bài học lên GitHub**, giai đoạn hiện tại **KHÔNG cần chạy thêm container MinIO** trong `speakup-net` — giúp tiết kiệm RAM và tập trung 100% vào bộ hạ tầng chính (Nginx, NestJS, Angular, PostgreSQL, Redis, RabbitMQ).

---

## 1. Kiến Trúc Media Abstraction (Strategy Pattern)

Thay vì hardcode URL GitHub khắp nơi, `MediaModule` dùng **Strategy Pattern** dựa trên 2 cột trong bảng `audio_tracks`:
- `source_type`: `'GITHUB_URL'` *(mặc định hiện tại)* hoặc `'S3_KEY'` *(mở rộng sau này)*.
- `source_ref`: Đường dẫn file trên GitHub/CDN hoặc Object Key trên S3/R2.

```mermaid
flowchart LR
    Catalog["CatalogService"] --> Media["MediaService\n(resolveAudioUrl)"]
    Media -->|"source_type = GITHUB_URL"| GH["GitHubMediaProvider\n(Trả URL trực tiếp / jsDelivr CDN)"]
    Media -.->|"source_type = S3_KEY (Tương lai)"| S3["S3MediaProvider\n(Cấp Presigned URL từ R2/MinIO)"]
```

---

## 2. Cách Dùng Nguồn Audio Đã Up Lên GitHub Hiệu Quả Nhất

### Lưu ý kỹ thuật quan trọng khi phát MP3 từ GitHub:
1. **Dùng link Raw hoặc CDN hỗ trợ HTTP Range Requests:**
   - **GitHub Raw (`https://raw.githubusercontent.com/<user>/<repo>/main/...`):** Hỗ trợ HTTP `Range` (tua audio mượt), phù hợp repo Public.
   - **jsDelivr CDN (`https://cdn.jsdelivr.net/gh/<user>/<repo>@main/...`):** Có CDN toàn cầu (rất nhanh ở Việt Nam), hỗ trợ CORS & Range tốt *(lưu ý giới hạn file < 20MB với jsDelivr — đa số MP3 Effortless English đều dưới 20MB)*.
   - **GitHub Pages:** Nếu bật GitHub Pages cho repo audio, tốc độ ổn định và URL rất đẹp.
2. **Nếu repo audio của bạn là Private:**
   - Trình duyệt không thể tự mở link raw private mà không có token.
   - Có 2 lựa chọn:
     - *(Đơn giản nhất)* Dùng GitHub Releases / chuyển repo audio hoặc sau này chuyển sang **Cloudflare R2** (10GB free, \$0 egress, có Presigned URL bảo mật).
     - *(Hoặc)* Tạo endpoint proxy stream nhẹ trong NestJS dùng GitHub Personal Access Token (ít khuyến nghị cho production nhiều người dùng vì tốn băng thông API).

---

## 3. Quy Trình Import Metadata Từ Repo Audio GitHub (`Day 05`)

Thay vì phải upload lại file MP3 nặng, bạn chỉ cần chuẩn bị 1 file **`catalog-manifest.json`** (đặt trên repo audio hoặc local) mô tả cấu trúc khóa học & link MP3:

```json
{
  "course": {
    "slug": "original-effortless-english",
    "title": "Original Effortless English",
    "level": "beginner"
  },
  "lessons": [
    {
      "slug": "01-a-kiss",
      "title": "01 - A Kiss",
      "sortOrder": 1,
      "tracks": [
        {
          "trackType": "MAIN",
          "title": "Main Audio",
          "sourceType": "GITHUB_URL",
          "sourceRef": "https://raw.githubusercontent.com/<user>/<audio-repo>/main/01-a-kiss/main.mp3",
          "durationSeconds": 245,
          "transcriptText": "Carlos buys a new car..."
        },
        {
          "trackType": "MINI_STORY",
          "title": "Mini-Story Q&A",
          "sourceType": "GITHUB_URL",
          "sourceRef": "https://raw.githubusercontent.com/<user>/<audio-repo>/main/01-a-kiss/mini-story.mp3",
          "durationSeconds": 910,
          "transcriptText": "Welcome to the mini-story for A Kiss..."
        }
      ]
    }
  ]
}
```

Script CLI (ở `Day 05`) hoặc RabbitMQ Consumer `content.sync` (ở `Day 18`) sẽ đọc file JSON này và **upsert** sạch sẽ vào PostgreSQL trong tích tắc!

---

## 4. Khi Nào Nên Cân Nhắc Chuyển Sang Cloudflare R2 / MinIO?

Chỉ cần bổ sung `S3MediaProvider` (không phải sửa Frontend hay Database Schema) khi gặp 1 trong 3 dấu hiệu:
1. Bạn muốn **giữ kín kho bài học** (chỉ user đăng nhập mới có Presigned URL tạm thời).
2. Tổng dung lượng audio vượt quá giới hạn khuyến nghị của GitHub (~1–2GB/repo).
3. Muốn thực hành thêm kỹ năng S3 / Presigned URL / Object Storage ở giai đoạn sau.
