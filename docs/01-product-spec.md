# 01 — Đặc Tả Sản Phẩm (PRD — Product Requirements Document)

## 1. Tầm Nhìn & Bài Toán Cốt Lõi

Phần lớn người học tiếng Anh gặp vấn đề: biết nhiều ngữ pháp, học nhiều từ đơn lẻ nhưng **không phản xạ nói được khi giao tiếp**. Phương pháp **Deep Learning (Effortless English của A.J. Hoge)** giải quyết điều này bằng 5 nguyên tắc cốt lõi:

1. **Học sâu thay vì học rộng (Deep Learning 7-Day Cycle):** Nghe lặp đi lặp lại **1 bộ bài học duy nhất trong ít nhất 7 ngày liên tiếp** cho đến khi thấm sâu vào tiềm thức.
2. **Học qua tai, không qua mắt (Listen First):** Ưu tiên nghe nhiều lần trước, chỉ mở transcript khi cần đối chiếu — tránh lệ thuộc đọc chữ.
3. **Phản xạ hỏi–đáp chủ động (Mini-Story Q&A):** Nghe câu hỏi → **dừng lại trả lời to thành tiếng** → nghe đáp án. Đây là phần quan trọng nhất để tạo phản xạ nói.
4. **Ngữ pháp tự nhiên qua Point of View (POV):** Nghe cùng một câu chuyện kể ở nhiều thì khác nhau (quá khứ, hiện tại, tương lai) để cảm nhận ngữ pháp tự nhiên.
5. **Học cụm từ, không học từ đơn (Learn Phrases):** Lưu cả cụm từ/câu hoàn chỉnh gắn với ngữ cảnh âm thanh.

**Speak Up App** biến toàn bộ quy trình này thành một trải nghiệm luyện tập mượt mà trên **Web (trước)** và **Mobile (sau)**, cho phép nhiều người dùng đăng nhập Google để học và theo dõi kỷ luật luyện tập hằng ngày.

---

## 2. Đối Tượng Người Dùng & Phân Quyền

| Vai trò (`role`) | Mô tả | Quyền hạn chính |
| :--- | :--- | :--- |
| **`learner`** *(Mặc định)* | Người học tiếng Anh (bạn và những người dùng khác đăng nhập Google) | Xem danh sách khóa học/bài học, luyện nghe trong Deep Learning Player, theo dõi chu kỳ 7 ngày, lưu sổ cụm từ, xem thống kê cá nhân |
| **`admin`** | Quản trị viên nội dung (chủ dự án) | Toàn quyền của `learner` + thêm/sửa/ẩn khóa học, bộ bài học, import audio & transcript |

---

## 3. Phạm Vi Phiên Bản MVP (v1.0 — Trong Lộ Trình 16 Ngày)

### 3.1. Xác thực & Hồ sơ người dùng
- Đăng nhập nhanh bằng **Google Sign-In (OAuth 2.0)**.
- Tự động tạo tài khoản `learner` ở lần đăng nhập đầu tiên (lưu email, tên, avatar).
- Hỗ trợ đăng xuất, duy trì phiên đăng nhập an toàn (Refresh Token).

### 3.2. Thư viện Khóa học & Bộ bài học (Catalog)
- Cấu trúc 3 tầng rõ ràng: **Course (Khóa học)** → **Lesson Set (Bộ bài học, ví dụ: "A Kiss")** → **Audio Tracks** (`MAIN`, `VOCABULARY`, `MINI_STORY`, `POV`, `COMMENTARY`).
- Hiển thị trạng thái học của từng bộ bài học: `Chưa bắt đầu`, `Đang học (Ngày X/7)`, `Đã hoàn thành (7/7)`.
- Script CLI import hàng loạt từ nguồn bài học Effortless English sẵn có.

### 3.3. Trình Luyện Nghe Deep Learning (Core Player)
- **Điều khiển chuẩn luyện nghe sâu:**
  - Play / Pause, thanh tua mượt (hỗ trợ HTTP Range Request).
  - Nút lùi/tiến nhanh **±5 giây** và **±10 giây** (kèm phím tắt trên máy tính: `Space`, `←`, `→`).
  - Chỉnh tốc độ nghe: `0.75x`, `0.9x`, `1.0x`, `1.15x`, `1.25x`, `1.5x`.
  - Chuyển nhanh giữa các track trong cùng 1 Lesson Set (`Main` ↔ `Vocab` ↔ `Mini-Story` ↔ `POV`).
- **Lặp đoạn A–B (A–B Loop):** Chọn điểm A và điểm B trên thanh tiến trình để nghe lặp đi lặp lại một câu/đoạn khó.
- **Chế độ hỗ trợ Mini-Story:** Phím tắt/nút lớn dễ bấm "Pause để trả lời" (và tùy chọn tự lùi lại 2–3 giây khi bấm Play tiếp để bắt trọn ngữ cảnh).
- **Transcript 3 chế độ (Listen-First):**
  1. `Ẩn hoàn toàn` *(mặc định khi luyện nghe sâu)*
  2. `Xem nhanh` (nhấn giữ / bấm để hé mở tạm thời)
  3. `Hiện đầy đủ` (đọc song song & bôi đen lưu cụm từ)
- **Hỗ trợ nghe trên điện thoại (PWA + Media Session API):** Điều khiển Play/Pause/Tua từ màn hình khóa điện thoại.

### 3.4. Chu Kỳ Deep Learning 7 Ngày & Theo Dõi Tiến Độ
- Khi bắt đầu một Lesson Set, hệ thống mở chu kỳ **7 ngày học** (có thể tuỳ chỉnh mục tiêu từ 5–14 ngày, mặc định 7 ngày).
- Tự động ghi nhận **thời gian nghe thực tế** (ví dụ gửi heartbeat mỗi 30 giây đang phát audio) vào `daily_study_logs`.
- Khi đạt ngưỡng nghe tối thiểu trong ngày (mặc định **15 phút/ngày**, hoặc người dùng bấm tự xác nhận "Hoàn thành ngày học hôm nay"), tiến độ tăng lên `Ngày 1/7 → 2/7 → ... → 7/7`.
- **Dashboard cá nhân:**
  - Thẻ "Tiếp tục bài đang học" (1 bấm vào nghe ngay).
  - Chuỗi ngày học liên tiếp (**Streak**).
  - Tổng số phút nghe hôm nay / tuần này / tổng cộng.

### 3.5. Sổ Cụm Từ (Phrasebook)
- Lưu cụm từ / câu mẫu (không khuyến khích lưu từ đơn lẻ) kèm nghĩa tiếng Việt / ghi chú cá nhân.
- **Gắn mốc thời gian (`timestampSeconds`)** vào đúng track audio đang nghe → sau này mở Sổ Cụm Từ bấm nút loa là nghe lại ngay đúng câu nói đó trong ngữ cảnh thật!

---

## 4. Định Hướng Sau MVP (Phase 2 / v2.0 — Không Làm Trong 16 Ngày Đầu)

> Ghi rõ để **tránh phình phạm vi (scope creep)** trong 16 ngày đầu:

- **Mobile App chính thức (iOS & Android):** Đóng gói Angular bằng **Ionic + Capacitor** (hoặc app riêng gọi cùng NestJS API), hỗ trợ tải audio nghe **Offline** và chạy ngầm mượt hơn trình duyệt.
- **Luyện nói & Shadowing (Voice Recording):** Ghi âm giọng người học ngay trong lúc trả lời Mini-Story để tự nghe lại và so sánh với giọng gốc.
- **Đồng bộ Transcript theo từng câu (Synced Karaoke Lyrics):** Highlight câu đang đọc dựa trên file `.srt`/`.lrc` hoặc Whisper timestamps.
- **Ôn tập Cụm từ thông minh (Spaced Repetition / Flashcard):** Nhắc ôn lại các cụm từ đã lưu theo thuật toán lặp lại ngắt quãng.
- **AI Speaking Coach:** Tách thành một service riêng (Python/AI) để chấm phát âm hoặc hội thoại mở rộng dựa trên nội dung bài vừa học.

---

## 5. Luồng Người Dùng Chính (Core User Journey)

```mermaid
flowchart TD
    A["Mở Speak Up App"] --> B{"Đã đăng nhập?"}
    B -- Chưa --> C["Đăng nhập bằng Google"]
    C --> D["Dashboard Cá Nhân"]
    B -- Rồi --> D
    D --> E{"Có bài đang học dở?"}
    E -- Có --> F["Bấm 'Tiếp tục Ngày X/7'"]
    E -- Chưa --> G["Vào Thư viện chọn Lesson Set"]
    G --> F
    F --> H["Deep Learning Player"]
    H --> I["Nghe Main / Vocab / Mini-Story / POV\n(A-B Loop, Ẩn Transcript, Lưu Cụm Từ)"]
    I --> J["Tự động cộng phút nghe hôm nay"]
    J --> K{"Đủ mục tiêu ngày?"}
    K -- Đủ --> L["Hoàn thành Ngày X/7 & Tăng Streak"]
```
