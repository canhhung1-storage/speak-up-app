# 01 — Detail: Nginx Reverse Proxy & Gateway

> **Thuộc Master:** [`00-master-architecture.md`](./00-master-architecture.md)
> **Mục tiêu học tập:** Hiểu và cấu hình thực tế Reverse Proxy, Same-Origin Routing (giải quyết CORS & Cookie), Proxy Headers và SPA Fallback.

---

## 1. Vai Trò Của Nginx Trong `speak-up-app`

Thay vì để trình duyệt gọi trực tiếp `localhost:4200` (Angular) rồi gọi chéo sang `localhost:3000` (NestJS) gây phiền toái về CORS và `SameSite` cookie khi dùng Refresh Token, **Nginx Gateway (`8080:80`)** đứng trước làm **một cửa duy nhất (Single Entry Point)**:

```mermaid
flowchart LR
    Browser(["Browser / PWA\nhttp://localhost:8080"]) -->|"Same-Origin\n(Kèm HttpOnly Cookie)"| Nginx["Nginx Reverse Proxy\n(Host :8080 -> Container :80)"]

    subgraph Net["Docker Internal Network (speakup-net)"]
        Nginx -->|"/api/v1/*\n+ X-Real-IP, X-Forwarded-For"| API["NestJS API\n(:3000)"]
        Nginx -->|"/*\n+ WebSocket Upgrade (HMR)"| Web["Angular Web\n(:4200)"]
    end
```

### Lợi ích thực tế
- **Cùng Origin (`http://localhost:8080`):** Cookie `HttpOnly` cho Refresh Token hoạt động tự nhiên, không bị trình duyệt chặn chéo domain.
- **Ẩn cấu trúc bên trong:** Bên ngoài chỉ thấy cổng `80`/`443`; các dịch vụ NestJS, Postgres, Redis, RabbitMQ nằm an toàn trong `speakup-net`.
- **Nơi tập trung nén & bảo vệ:** Bật `gzip`, giới hạn kích thước request (`client_max_body_size`), và hỗ trợ Rate Limit ở tầng Gateway.

---

## 2. Cấu Hình Định Tuyến Chuẩn (`infra/nginx/default.conf`)

```nginx
upstream api_upstream {
    server api:3000;
}

upstream web_upstream {
    server web:4200;
}

server {
    listen 80;
    server_name localhost;

    # Nén response để tăng tốc tải JS/JSON
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;

    # 1. Định tuyến toàn bộ API về NestJS
    location /api/ {
        proxy_pass http://api_upstream;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 2. Định tuyến còn lại về Angular Web (hỗ trợ WebSocket HMR khi dev)
    location / {
        proxy_pass http://web_upstream;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

> **Lưu ý khi chạy Local Dev (nếu chạy `ng serve` / `nest start` trên máy host ngoài Docker):**
> Có thể trỏ upstream về `host.docker.internal:3000` và `host.docker.internal:4200` (Docker Desktop trên Windows hỗ trợ sẵn `host.docker.internal`) để giữ tốc độ hot-reload cực nhanh mà vẫn đi qua Nginx Gateway!

---

## 3. Production Checklist (Khi Lên Server Thật)

- Bật HTTPS (TLS) tại Nginx hoặc Cloudflare Proxy (truyền `X-Forwarded-Proto: https` vào NestJS để `Secure` cookie hoạt động đúng).
- Với Angular build tĩnh ở Production: Nginx phục vụ thẳng thư mục `dist/` với `try_files $uri $uri/ /index.html;` (SPA fallback) thay vì proxy sang Angular dev server.
- Cấu hình `limit_req_zone` ở Nginx cho `/api/v1/auth/` để chống spam đăng nhập từ tầng mạng.
