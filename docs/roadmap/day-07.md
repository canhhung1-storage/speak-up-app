# Day 07 — Khởi Tạo Angular 19+ Web App, Tailwind & App Shell

- **Giai đoạn:** GĐ 3 — Khung Web Angular
- **Thời lượng dự kiến:** 3–4 tiếng
- **Trạng thái:** ⬜ Chưa làm

---

## Mục Tiêu Buổi Làm Việc

Khởi tạo ứng dụng Frontend **Angular 19+ (Standalone Components + Signals)** trong `apps/web`, tích hợp **Tailwind CSS** (và thư viện UI đã chốt), dựng **App Shell responsive** (Sidebar trên Desktop + Bottom Navigation trên Mobile) và kết nối HTTP tới NestJS API.

## Điều Kiện Trước Khi Bắt Đầu

- Hoàn thành [`day-06.md`](./day-06.md) — Backend Auth & Catalog API đã sẵn sàng.
- Chốt lựa chọn UI kit (Tailwind thuần hoặc Tailwind + PrimeNG).

## Checklist Công Việc (3–4 Tiếng)

- [ ] **0:00 – 1:00 | Scaffold Angular App (`apps/web`):**
  - Tạo Angular 19+ app trong `apps/web` (Standalone, CSS, Routing, không NgModule).
  - Liên kết `@speak-up/shared` để import trực tiếp types từ Monorepo.
  - Cài và cấu hình **Tailwind CSS** (+ PrimeNG nếu chọn), thiết lập bảng màu hiện đại, dễ chịu cho mắt khi học lâu (hỗ trợ Dark/Light hoặc tone dịu mắt).
- [ ] **1:00 – 2:00 | Cấu hình Core HTTP & Environments:**
  - Tạo `environment.ts` (`apiBaseUrl: 'http://localhost:3000/api/v1'`) và `environment.prod.ts`.
  - Tạo `api.service.ts` base wrapper và `httpErrorInterceptor`.
  - Tạo `proxy.conf.json` (tuỳ chọn) để dev local mượt mà với HttpOnly cookie.
- [ ] **2:00 – 3:00 | Dựng App Shell Layout Responsive:**
  - Tạo `MainLayoutComponent` gồm:
    - **Desktop:** Sidebar trái gọn gàng (Dashboard, Thư viện, Sổ cụm từ, Hồ sơ).
    - **Mobile:** Top header nhỏ + Bottom Navigation Bar 3–4 tab chuẩn trải nghiệm app điện thoại.
  - Cấu hình `app.routes.ts` với lazy-loading placeholder cho `dashboard`, `library`, `player`, `phrasebook`, `login`.
- [ ] **3:00 – 3:30 | Kiểm thử & Bàn giao:**
  - Chạy song song API + Web, test giao diện ở cả màn hình Desktop và Mobile DevTools (390x844).
  - Cập nhật `docs/PROGRESS.md` và commit.

## Mẫu Prompt Khởi Động Phiên Vibe Coding

> *"Hôm nay mình làm `Day 07` của `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/00-folder-structure.md` (mục 3) và `docs/roadmap/day-07.md`. Khởi tạo Angular 19+ Standalone/Signals trong `apps/web`, cấu hình Tailwind CSS, liên kết `@speak-up/shared`, tạo HTTP config và dựng `MainLayoutComponent` responsive (Sidebar desktop + Bottom Nav mobile)."*

## Tiêu Chí Hoàn Thành (Definition of Done)

- `pnpm --filter @speak-up/web start` chạy tại `http://localhost:4200` không lỗi.
- Chuyển đổi qua lại các tab Dashboard / Thư viện / Sổ cụm từ hoạt động mượt trên cả Desktop và Mobile viewport.
- Import được type từ `@speak-up/shared` trong Angular component mà không lỗi build.
- Đã commit `feat(web): bootstrap angular standalone app with tailwind and responsive shell`.

## Ghi Chú Cuối Buổi

- *(Điền tóm tắt kết quả, lựa chọn UI kit đã chốt và ghi chú cho `Day 08`)*
