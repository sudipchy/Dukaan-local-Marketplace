# Dukaan — Local Online Shopping (Nepal)

A clean, simplified rewrite of the Dukaan marketplace: storefront, vendor shop
pages, cart + cash-on-delivery checkout, product reviews, customer accounts and
an admin dashboard. Yellow theme, plain code, no magic.

Four clearly separated layers, each one deployable on its own:

```
dukaan/
├── frontend/     # Next.js app — the UI (pages + components), talks to the REST API
│   └── src/
│       ├── app/            # pages: home, products, cart, login, admin …
│       ├── components/     # navbar, footer, product card, gallery …
│       └── lib/            # cart store, price formatting, API helper
├── backend/      # Node + Express — the REST API, talks to Postgres
│   └── src/
│       ├── server.js       # app setup: middleware, routes, storage, errors
│       ├── db.js           # pg pool + query/transaction helpers
│       ├── auth.js         # scrypt passwords + session cookies
│       ├── products.js     # shared product query
│       └── routes/         # auth, catalog, orders, reviews, admin, upload
├── database/     # PostgreSQL schema + demo seed, loaded automatically
│   └── init/01-schema.sql, 02-seed.sql
├── storage/      # product images, banners, uploads — served at /storage/...
├── docker-compose.yml   # db + backend + frontend, one command
└── .env.example         # environment template
```

## Quick start (Docker — recommended)

```bash
docker compose up --build
```

Then open **http://localhost:3000**. Three containers start:

- **db** — postgres, runs `database/init/*.sql` on first start
  (12 cities, 6 shops, 26 products, reviews, demo orders)
- **backend** — REST API on http://localhost:3001 (also callable directly)
- **frontend** — the shop UI on http://localhost:3000, proxying
  `/api/*` and `/storage/*` to the backend

## Run without Docker

Needs Node 20+ and a PostgreSQL database.

```bash
cp .env.example backend/.env            # point DATABASE_URL at your postgres
psql "$DATABASE_URL" -f database/init/01-schema.sql
psql "$DATABASE_URL" -f database/init/02-seed.sql

cd backend  && npm install && npm run dev   # API on http://localhost:3001
cd frontend && npm install && npm run dev   # UI  on http://localhost:3000
```

## Demo accounts

| Role     | Email                 | Password  |
| -------- | --------------------- | --------- |
| Admin    | admin@dukaan.com.np   | admin123  |
| Customer | sita@example.com      | demo123   |

Guest checkout works without any account.

## How the four concerns are separated

| Concern  | Folder                 | What lives there |
| -------- | ---------------------- | ---------------- |
| Frontend | `frontend/`            | Pages and UI components (yellow theme, plain Tailwind). Server pages load data with a tiny `apiGet` helper; browsers call same-origin `/api/...`, which Next proxies to the backend |
| Backend  | `backend/`             | Express REST API: auth, catalog, orders, reviews, admin, uploads. Own `package.json` + `Dockerfile`, deployable standalone |
| Database | `database/`            | Schema + seed SQL. Postgres runs in Docker; the backend connects with one `DATABASE_URL` |
| Storage  | `storage/`             | Product images and uploads, volume-mounted into the backend container, served at `/storage/...` (swap for S3/CDN later) |

## REST API (backend layer, port 3001)

| Method | Endpoint                     | Purpose                              | Auth      |
| ------ | ---------------------------- | ------------------------------------ | --------- |
| GET    | `/health`                    | Health check                         | public    |
| GET    | `/api/products`              | List products (`?q=&category=&city=&sort=&limit=`) | public |
| GET    | `/api/products/:slug`        | Product + reviews + related items    | public    |
| POST   | `/api/products/:slug/view`   | Count a product view                 | public    |
| GET    | `/api/categories`            | Category chips                       | public    |
| GET    | `/api/cities`                | City list for checkout               | public    |
| GET    | `/api/vendors`               | Featured shops (`?limit=`)           | public    |
| GET    | `/api/vendors/:slug`         | One shop + its products              | public    |
| GET    | `/api/settings`              | Shop name / contact info             | public    |
| POST   | `/api/auth/register`         | Create customer account              | public    |
| POST   | `/api/auth/login`            | Login (sets httpOnly cookie)         | public    |
| POST   | `/api/auth/logout`           | Logout                               | session   |
| GET    | `/api/auth/me`               | Current user                         | session   |
| POST   | `/api/orders`                | Place COD order (checks stock + real prices) | public |
| GET    | `/api/orders`                | My orders with items                 | session   |
| POST   | `/api/reviews`               | Post a product review                | name required |
| POST   | `/api/upload`                | Upload product image into `storage/products/` | admin |
| GET    | `/api/admin/stats`           | Dashboard counters + recent orders   | admin     |
| GET    | `/api/admin/meta`            | Category/vendor dropdowns            | admin     |
| GET    | `/api/admin/products`        | All products (incl. hidden)          | admin     |
| POST   | `/api/admin/products`        | Add product                          | admin     |
| DELETE | `/api/admin/products/:id`    | Delete (or hide if already ordered)  | admin     |
| GET    | `/storage/*`                 | Serve images from the storage folder | public    |

## Notes

- Prices are integers in NPR — no float rounding anywhere.
- Passwords use scrypt (`node:crypto`), sessions are httpOnly cookies stored in
  the `sessions` table.
- The browser cart lives in localStorage; checkout sends only product ids and
  quantities, and the backend recomputes every price.
- To reset all data: `docker compose down -v && docker compose up`.
