# 02 — Kiến Trúc Hệ Thống (Đi Từ Master Vào Detail)

Tài liệu kiến trúc của `speak-up-app` được tách thành **bộ Master → Detail** trong thư mục [`docs/architecture/`](./architecture/00-master-architecture.md) để phục vụ mục tiêu **vừa học vừa làm** từng thành phần Production một cách rõ ràng, dễ tra cứu.

## Bắt Đầu Từ Master

- **[00 — Master Architecture (`speakup-net`)](./architecture/00-master-architecture.md)** — Toàn cảnh mạng Docker nội bộ `speakup-net` (Nginx Gateway, Angular Web, NestJS API, PostgreSQL, Redis Cache, RabbitMQ Queue) + nguồn Audio GitHub và các luồng dữ liệu đầu–cuối.

## Đi Sâu Vào Từng Thành Phần (Detail)

| # | Thành phần | Tài liệu chi tiết |
| :---: | :--- | :--- |
| **01** | Nginx Reverse Proxy & Gateway (`:80`) | [01-gateway-nginx.md](./architecture/01-gateway-nginx.md) |
| **02** | Backend NestJS Modular Monolith & Google Auth (`:3000`) | [02-backend-nestjs.md](./architecture/02-backend-nestjs.md) |
| **03** | Database PostgreSQL & TypeORM Migrations (`:5432`) | [03-database-postgresql.md](./architecture/03-database-postgresql.md) |
| **04** | Caching & Rate Limiting với Redis (`:6379`) | [04-caching-redis.md](./architecture/04-caching-redis.md) |
| **05** | Async Messaging & Workers với RabbitMQ (`:5672`) | [05-messaging-rabbitmq.md](./architecture/05-messaging-rabbitmq.md) |
| **06** | Media Delivery (GitHub Audio Source & tùy chọn S3/R2) | [06-storage-media-delivery.md](./architecture/06-storage-media-delivery.md) |
| **07** | Frontend Angular 19+, PWA & Mobile Roadmap (`:4200`) | [07-frontend-angular-pwa.md](./architecture/07-frontend-angular-pwa.md) |

## Quyết Định Kiến Trúc Liên Quan (ADR)

- [ADR-001: Tech Stack & Modular Monolith](./adr/ADR-001-tech-stack-and-modular-monolith.md)
- [ADR-002: Hạ Tầng Nginx, Redis, RabbitMQ & Nguồn Audio GitHub](./adr/ADR-002-infrastructure-nginx-redis-rabbitmq.md)
