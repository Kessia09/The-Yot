# THE YOT — Backend API

Spring Boot 3.3 (Java 21) REST API for **THE YOT** luxury hospitality platform. Implements the core modules from the technical documentation: authentication, restaurant/bar ordering, VIP booking, nightclub age verification & club passes, payments, safety alerts, and staff order management — with real-time WebSocket notifications.

## Quick start (dev — in-memory H2)

```bash
cd backend
mvn spring-boot:run
```

The API starts at **`http://localhost:8090/api`** with demo data pre-loaded.

| Resource | URL |
| --- | --- |
| Swagger UI | http://localhost:8090/api/swagger-ui.html |
| OpenAPI JSON | http://localhost:8090/api/v3/api-docs |
| H2 console | http://localhost:8090/api/h2-console (JDBC: `jdbc:h2:mem:yot`) |

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Guest (Juliana V. Sterling) | `juliana@theyot.com` | `Password123!` |
| Security | `security@theyot.com` | `StaffPass123!` |
| Manager | `manager@theyot.com` | `StaffPass123!` |
| Chef | `chef@theyot.com` | `StaffPass123!` |
| Bar Lead | `bar@theyot.com` | `StaffPass123!` |

After registration, the OTP is returned in the `devOtp` field (SMS gateway not wired yet).

## PostgreSQL (production)

```bash
# Create database
createdb yot

# Run with postgres profile
YOT_DB_URL=jdbc:postgresql://localhost:5432/yot \
YOT_DB_USERNAME=yot \
YOT_DB_PASSWORD=yot \
YOT_JWT_SECRET=<base64-256-bit-secret> \
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=postgres"
```

Set `YOT_SEED=true` on first run to populate demo data.

## API endpoints

All paths are prefixed with `/api`. Authenticated routes require `Authorization: Bearer <token>`.

| Module | Method | Path | Auth |
| --- | --- | --- | --- |
| **Auth** | POST | `/auth/register` | Public |
| | POST | `/auth/login` | Public |
| | POST | `/auth/otp-verify` | Public |
| **User** | GET | `/user/profile` | User |
| | GET | `/user/history` | User |
| **Restaurant** | GET | `/restaurant/menu` | Public |
| | POST | `/restaurant/order` | User |
| | GET | `/restaurant/order/{id}` | User |
| **Bar** | GET | `/bar/menu` | Public |
| | POST | `/bar/order` | User |
| | GET | `/bar/order/{id}` | User |
| **VIP** | GET | `/vip/tables` | User |
| | POST | `/vip/book` | User |
| **Nightclub** | POST | `/verify-age` | User |
| | GET | `/events` | Public |
| | POST | `/generate-pass` | User |
| | POST | `/scan-pass` | Security+ |
| **Payments** | POST | `/payment/initiate` | User |
| | POST | `/payment/confirm` | User |
| **Safety** | POST | `/alert` | User |
| **Staff** | GET | `/staff/orders/{id}` | Staff+ |
| | PATCH | `/staff/orders/{id}/status` | Staff+ |

## Architecture

```
backend/src/main/java/com/theyot/
  common/          enums, exceptions, error handler
  config/          OpenAPI, data seeder
  security/        JWT, RBAC, rate limiting
  user/            auth + profile
  menu/            shared menu catalog
  restaurant/      restaurant controller
  bar/             bar controller
  order/           order lifecycle
  vip/             table booking
  nightclub/       age verify, events, club pass QR
  payment/         initiate + confirm
  safety/          discreet alerts
  staff/           order status updates
  notification/    WebSocket (STOMP) real-time events
```

## Real-time (WebSocket)

Connect to `ws://localhost:8090/api/ws` (SockJS). Subscribe to:

| Topic | Events |
| --- | --- |
| `/topic/kitchen` | New restaurant orders |
| `/topic/bar` | New bar orders |
| `/topic/orders/{userId}` | Order status updates for a guest |
| `/topic/safety` | Safety alerts for staff |

## Security

- Passwords hashed with **bcrypt**
- **JWT** bearer tokens (24h default)
- **RBAC** via `@PreAuthorize` (USER, WAITER, CHEF, BARTENDER, MANAGER, SECURITY, ADMIN)
- Auth endpoints rate-limited (20 req/min/IP)
- Age verification computed server-side — no manual override
- CORS enabled for mobile/web clients

## Next integration step

Wire the Expo app (`src/data.ts`) to this API — replace static exports with fetch calls to `http://localhost:8090/api` (or your deployed URL).
