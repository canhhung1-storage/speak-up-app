# 03 — Cẩm Nang Vibe Coding Cho Dự Án Dài Hơi (`speak-up-app`)

> Dự án này không làm cấp tốc trong 1 cuối tuần mà đi đường dài theo nhịp **3–4 tiếng mỗi buổi rảnh**. Cẩm nang này giúp bạn giữ chất lượng code ở mức chuyên nghiệp và **không bao giờ bị mất đà** dù nghỉ vài tuần.

---

## 1. Nhịp Làm Việc Chuẩn Cho 1 Buổi Code (3–4 Tiếng)

| Khung giờ | Thời lượng | Việc cần làm |
| :--- | :---: | :--- |
| **1. Định hướng (Orient)** | 15 phút | Mở `docs/PROGRESS.md` + `docs/roadmap/day-XX.md`. Cho AI đọc 2 file này + `AGENTS.md` để đồng bộ ngữ cảnh. |
| **2. Chốt kế hoạch nhỏ** | 15 phút | Yêu cầu AI tóm tắt các file sẽ tạo/sửa trong buổi hôm nay. Review nhanh trước khi cho AI viết code. |
| **3. Xây dựng (Build)** | 2 – 2.5 giờ | Triển khai theo từng **lát cắt nhỏ (vertical slice)** trong checklist của `day-XX.md`. Xong từng mục chạy thử ngay (Swagger / UI / Migration). |
| **4. Kiểm thử & Review** | 30 phút | Tự review lại code AI viết (nhờ bạn đã rành Angular/NestJS/TypeORM), chạy `lint`, `build`, test các luồng chính. |
| **5. Bàn giao & Commit** | 15 phút | Yêu cầu AI cập nhật checkbox `day-XX.md`, cập nhật `docs/PROGRESS.md` ("Đang dừng ở đâu"), commit gọn gàng và push lên GitHub. |

---

## 2. Bộ Mẫu Prompt Thực Chiến

### Mẫu 1: Khởi động buổi mới (hoặc quay lại sau vài tuần nghỉ)
> *"Hôm nay mình có 3–4 tiếng làm tiếp dự án `speak-up-app`. Hãy đọc `AGENTS.md`, `docs/PROGRESS.md` và `docs/roadmap/day-XX.md`. Tóm tắt lại trạng thái hiện tại, các việc cần làm trong `Day XX`, và đề xuất kế hoạch triển khai từng bước trước khi sửa code."*

### Mẫu 2: Triển khai một tính năng (giữ chuẩn Modular Monolith)
> *"Triển khai mục [X] trong `day-XX.md`. Lưu ý tuân thủ chặt quy chuẩn trong `AGENTS.md` và schema trong `docs/02-architecture.md`: tạo DTO có `class-validator`, gắn Swagger decorators, không query chéo repository của module khác. Xong thì hướng dẫn mình cách test nhanh trên Swagger / trình duyệt."*

### Mẫu 3: Sửa lỗi có hệ thống (tránh sửa vá chằng chịt)
> *"Mình gặp lỗi sau khi chạy [lệnh/thao tác]: `[dán log lỗi]`. Hãy tìm nguyên nhân gốc trước, giải thích ngắn gọn tại sao lỗi xảy ra, rồi mới đề xuất cách sửa gọn nhất."*

### Mẫu 4: Kết thúc buổi làm việc (Bàn giao sạch sẽ)
> *"Buổi hôm nay mình dừng ở đây. Hãy chạy kiểm tra build/lint, tick hoàn thành các mục đã xong trong `docs/roadmap/day-XX.md`, cập nhật mục 'Đang dừng ở đâu & Việc cần làm tiếp theo' trong `docs/PROGRESS.md`, và viết sẵn giúp mình câu lệnh git commit theo chuẩn Conventional Commits."*

---

## 3. Quy Tắc Vàng Khi Vibe Coding Với Angular & NestJS

1. **Không để AI làm quá 1 ngày trong 1 lần prompt:** Mỗi lần chỉ giao 1–2 mục trong checklist của `day-XX.md`. Code càng nhỏ, review càng chuẩn.
2. **Kiểm soát Migration TypeORM:** Luôn xem lại file migration SQL AI sinh ra trước khi chạy `migration:run`. Không bao giờ để AI bật `synchronize: true` để "chữa cháy".
3. **Giữ hợp đồng API ở `packages/shared`:** Khi sửa DTO response ở NestJS, cập nhật ngay interface tương ứng ở `packages/shared` để Angular bắt lỗi compile ngay lập tức thay vì lỗi runtime.
4. **Commit theo từng mốc chạy được:** Nếu hết 3–4 tiếng mà mới xong 70% của `Day XX`, vẫn commit sạch phần đã chạy được, ghi rõ 30% còn lại vào `docs/PROGRESS.md` để buổi sau làm tiếp — không cố thức khuya code vội gây bug.

---

## 4. Quy Ước Git

- **Conventional Commits:**
  - `docs: ...` — cập nhật tài liệu, roadmap, progress
  - `feat(api): ...` / `feat(web): ...` / `feat(shared): ...` — tính năng mới
  - `fix(api): ...` / `fix(web): ...` — sửa lỗi
  - `chore(infra): ...` / `chore(repo): ...` — Docker, package, lint, CI
  - `test(api): ...` / `test(web): ...` — kiểm thử
- **An toàn bí mật:** Trước khi `git push`, luôn chắc chắn `git status` không có file `.env` hay file `.mp3`.
