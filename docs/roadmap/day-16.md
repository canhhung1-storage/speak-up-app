# Day 16 — Triển Khai Production & Tài Liệu Mở Rộng Mobile (v2.0)

- **Giai đoạn:** GĐ 5 — Hoàn thiện & Triển khai
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Đưa **Speak Up App (MVP v1.0)** lên môi trường Production thật để bạn và nhiều người học khác đăng nhập Google học hàng ngày, import bộ bài học lên **Cloudflare R2**, và ghi lại lộ trình sẵn sàng cho **Phase 2 (Mobile App)**.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-15.md`](./day-15.md) — toàn bộ build & test đều xanh.
- Chuẩn bị tài khoản các dịch vụ triển khai (gợi ý tiết kiệm/miễn phí):
  - **Audio Storage:** Cloudflare R2 (free 10GB, \$0 egress).
  - **Database:** Neon / Supabase Postgres / Railway Postgres.
  - **Backend API:** Render / Railway / Fly.io hoặc VPS chạy Docker.
  - **Frontend Web:** Cloudflare Pages / Vercel / Netlify.

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 0:45 | Chuẩn bị Docker Production & Tài Liệu Deploy:**
  - Tạo multi-stage `Dockerfile` tối ưu dung lượng cho `apps/api`.
  - Tạo `docs/04-deployment-guide.md` ghi rõ toàn bộ biến môi trường production và quy trình chạy `migration:run` khi deploy.
- [ ] **0:45 – 1:45 | Thiết lập Cloudflare R2 & Deploy Backend + PostgreSQL:**
  - Tạo bucket `speak-up-media` trên Cloudflare R2, cấu hình CORS cho phép domain Web phát audio.
  - Deploy `apps/api`, trỏ `DATABASE_URL` về Postgres Production, chạy TypeORM `migration:run`.
  - Chạy script CLI Import (`Day 05`) trỏ sang biến môi trường Production để đẩy bộ bài học thật lên Cloudflare R2 + Postgres Production.
- [ ] **1:45 – 2:30 | Deploy Frontend Angular & Cấu hình Google OAuth Production:**
  - Cập nhật `environment.prod.ts` trỏ về URL API Production.
  - Deploy `apps/web` lên Cloudflare Pages / Vercel (cấu hình SPA fallback `/* -> /index.html`).
  - Thêm domain Production và callback URL vào **Google Cloud Console** (Authorized JavaScript origins & Authorized redirect URIs).
- [ ] **2:30 – 3:30 | Smoke Test Production & Chốt Mốc MVP v1.0:**
  - Mở domain thật trên cả máy tính và điện thoại (4G/Wi-Fi):
    - Đăng nhập Google bằng 2 tài khoản khác nhau để kiểm tra dữ liệu tách biệt hoàn toàn.
    - Nghe thử 1 bài Mini-Story, test A–B Loop, lưu 1 cụm từ, check-in `Ngày 1/7`, cài PWA ra màn hình chính.
  - Tạo tag Git `v1.0.0`, cập nhật `docs/PROGRESS.md` hoàn thành `16 / 16 buổi` và ghi chú bước tiếp theo cho **v2.0 (Capacitor Mobile App, Voice Shadowing, Synced Transcript)**.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay là `Day 16` — đưa `speak-up-app` lên Production! Hãy đọc `AGENTS.md`, `docs/PROGRESS.md` và `docs/roadmap/day-16.md`. Tạo multi-stage `Dockerfile` cho `apps/api`, viết `docs/04-deployment-guide.md` chi tiết cho Cloudflare R2 + Postgres + NestJS + Angular Web, và kiểm tra lại cấu hình CORS/cookie cho môi trường HTTPS production."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- Ứng dụng chạy ổn định trên HTTPS Production với Google Sign-In thật.
- Audio phát mượt từ Cloudflare R2 (hỗ trợ tua nhanh & A–B Loop).
- 2 tài khoản Google khác nhau có tiến độ 7 ngày và sổ cụm từ tách biệt hoàn toàn.
- Đã commit `chore(deploy): add production dockerfile and deployment guide` và gắn tag `v1.0.0`.

## Ghi Chú Cuối Buổi

- *(Chúc mừng hoàn thành MVP v1.0! Ghi lại URL Production, bài học rút ra và ý tưởng ưu tiên cho v2.0)*
