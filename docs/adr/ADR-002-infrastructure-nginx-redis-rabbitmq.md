# ADR-002: Hạ Tầng Thực Chiến (Nginx, Redis, RabbitMQ) & Nguồn Audio GitHub

- **Trạng thái:** Đã chốt (Accepted)
- **Ngày quyết định:** 2026-12-30
- **Liên quan:** [`ADR-001`](./ADR-001-tech-stack-and-modular-monolith.md), [`00-master-architecture.md`](../architecture/00-master-architecture.md)

---

## 1. Bối Cảnh

Dự án `speak-up-app` có mục tiêu kép:
1. Xây dựng ứng dụng học tiếng Anh Deep Learning hoạt động thực tế.
2. **Vừa học vừa làm** các thành phần hạ tầng chuẩn Production trong một mạng Docker hoàn chỉnh (`speakup-net`).

Đồng thời, chủ dự án **đã upload sẵn các file audio bài học lên GitHub**.

---

## 2. Các Quyết Định Đã Chốt

### A. Đưa Nginx Gateway, Redis Cache và RabbitMQ vào mạng `speakup-net`
- **Nginx Gateway (`:80`):** Làm cổng duy nhất route `/api/*` → NestJS (`:3000`) và `/*` → Angular (`:4200`), giải quyết sạch vấn đề CORS & Same-Origin Cookie khi dùng Refresh Token.
- **Redis Cache (`:6379`):** Áp dụng thực chiến Cache-Aside cho Catalog/Dashboard, lưu Refresh Token/Blacklist và Distributed Rate Limiting.
- **RabbitMQ Queue (`:5672`):** Áp dụng kiến trúc Async Producer/Consumer cho tính Streak/thống kê, đồng bộ nội dung từ manifest GitHub và gửi nhắc học (kèm Retry & Dead Letter Queue).
- **Nhịp học (Progressive Complexity):** Dựng sẵn mạng Docker `speakup-net` từ `Day 01` để làm quen, tập trung hoàn thiện nghiệp vụ MVP trước (`Day 02`–`Day 16`), rồi đi sâu tối ưu với **Redis (`Day 17`)** và **RabbitMQ (`Day 18`)** để đo đạc sự khác biệt trước/sau.

### B. Không Cài MinIO Ở Giai Đoạn Hiện Tại — Dùng Nguồn Audio Từ GitHub
- **Lý do:** Nguồn file nghe đã được host sẵn trên GitHub → chạy thêm container MinIO lúc này gây thừa tài nguyên RAM và thêm bước đồng bộ không cần thiết.
- **Thiết kế mở rộng:** Bảng `audio_tracks` dùng cặp cột `source_type` (`GITHUB_URL` | `S3_KEY`) + `source_ref` kết hợp **Strategy Pattern** trong `MediaModule`. Khi nào cần bảo vệ link audio riêng tư hoặc vượt giới hạn dung lượng GitHub, chỉ cần cắm thêm `S3MediaProvider` (Cloudflare R2 / MinIO) mà không phải sửa Database hay Frontend.

---

## 3. Hệ Quả

- **Tích cực:** Mạng Docker `speakup-net` gọn gàng, khớp 100% mục tiêu học Production (Nginx + NestJS + Angular + Postgres + Redis + RabbitMQ), không lãng phí công sức setup MinIO thừa.
- **Ràng buộc:** Cần đảm bảo URL audio từ GitHub hỗ trợ **HTTP Range Requests** và CORS (dùng `raw.githubusercontent.com`, `cdn.jsdelivr.net`, hoặc GitHub Pages) để trình phát tua mượt và lặp đoạn A–B ổn định.
