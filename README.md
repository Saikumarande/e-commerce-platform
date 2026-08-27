# Sai Select Commerce Platform

Production-oriented e-commerce starter for A. Sai Kumar, using a semantic vanilla HTML/CSS/JavaScript frontend and a versioned Node.js/Express REST API backed by PostgreSQL.

## Architecture

`frontend -> /api/v1 REST API -> Express services/routes -> PostgreSQL`

The frontend is a small hash-routed application to keep the browser layer easy to understand. The server owns authentication, prices, stock, totals, transactions, and audit records. `database/schema.sql` is the canonical initial migration and `database/seed.sql` inserts 10 products with one replaceable placeholder image.

## Project structure

- `frontend/`: accessible responsive shell, CSS variables/components, and API client/router.
- `backend/src/config`: PostgreSQL pool configuration.
- `backend/src/middleware`: JWT authorization, admin authorization, and audit logging.
- `backend/src/routes`: versioned product, auth, cart, order, profile, wishlist, and admin APIs.
- `database/`: schema and seed SQL.
- `backend/tests/`: Node test runner smoke tests.
- `.github/workflows/ci.yml`: install, lint, test, and audit checks.

## Prerequisites and local setup

Node.js 22+ and PostgreSQL 15+ are recommended.

```bash
cp .env.example .env
npm install
createdb ecommerce
psql "$DATABASE_URL" -f database/schema.sql
psql "$DATABASE_URL" -f database/seed.sql
npm start
```

Open `http://localhost:3000`. The frontend is served by Express, so there is no second frontend process in the default setup. For development use `npm run dev`.

## Environment

`DATABASE_URL`, `PORT`, `JWT_SECRET`, `FRONTEND_ORIGIN`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` are defined in `.env.example`. The bootstrap script hashes the admin password server-side. Never commit `.env`; never put admin credentials in browser code.

Create the owner admin account from environment variables with `ADMIN_EMAIL` and `ADMIN_PASSWORD` set only in `.env`:

```bash
npm run admin:create
```

With Docker, use the database environment already configured in the app container:

```bash
docker compose exec -e ADMIN_EMAIL=your-admin-email@example.com -e ADMIN_PASSWORD=your-secure-password app npm run admin:create
```

## Main API

- `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `POST /api/v1/auth/forgot-password`
- `GET /api/v1/products`, `GET /api/v1/products/:id`
- `GET /api/v1/cart`, `POST /api/v1/cart/items`, `PATCH/DELETE /api/v1/cart/items/:id`
- `POST /api/v1/orders`, `GET /api/v1/orders`, `GET /api/v1/orders/:id`
- `GET/POST/DELETE /api/v1/wishlist`, `GET/PATCH /api/v1/profile`
- `GET /api/v1/admin/dashboard`, `/admin/customers`, `/admin/orders`, `/admin/reports`

Checkout uses a safe mock payment status. It deliberately does not collect card numbers, CVV, UPI PINs, or provider secrets. A payment adapter can later call an official Razorpay, Stripe, or PayU SDK and persist only provider references and statuses.

The checkout location button requests browser geolocation only after the customer clicks it. Coordinates are included in the shipping snapshot for fulfillment. Live delivery ETAs and courier status require a logistics provider API and customer consent; no silent location tracking is used.

## Admin and analytics

Admin authorization is role-based through the JWT. The dashboard reports registered customers, new customers today, order states, revenue, average order value, product counts, and recent orders. `/api/v1/admin/customers` provides order count, spend, and last-order date, while `/api/v1/admin/reports` provides daily/monthly sales, product sales, and transactions; these are ready for CSV export in a reporting client.

## Testing and Docker

```bash
npm run lint
npm test
npm run security
docker compose up --build
```

The CI workflow runs the same checks. The schema uses foreign keys, unique constraints, checks, indexes, timestamps, a transaction-safe checkout, row locks, and an inventory transaction ledger.

## Security checklist

- Passwords are bcrypt-hashed; JWTs expire and may be sent via authorization headers.
- Helmet, CORS allowlisting, JSON size limits, and rate limiting are enabled.
- SQL uses parameterized queries; totals and stock are recalculated server-side.
- Technical errors are logged server-side and generic messages reach customers.
- Audit and login history omit passwords, tokens, and payment credentials.
- Add HTTPS, secure HttpOnly/SameSite cookies, CSRF tokens for cookie auth, email/mobile verification, MFA, secret management, and a real payment provider before production launch.

## Future enhancements

Email/mobile verification, OTP/MFA, refresh-token rotation, password-reset email delivery, addresses UI, order tracking events, returns/refunds, coupons, variants, reviews, GST invoices, shipping adapters, notifications, granular admin permissions, CSV download endpoints, and consent-gated analytics.