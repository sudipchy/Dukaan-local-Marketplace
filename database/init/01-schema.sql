-- ============================================================
-- Dukaan schema — 9 tables, plain PostgreSQL, no extensions.
-- Runs automatically on first `docker compose up`
-- (postgres image executes every file in docker-entrypoint-initdb.d).
-- ============================================================

CREATE TABLE cities (
  id       SERIAL PRIMARY KEY,
  name     TEXT NOT NULL UNIQUE,
  province TEXT
);

CREATE TABLE categories (
  id   SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  phone         TEXT,
  password_hash TEXT NOT NULL,          -- "salt:hash" (scrypt), see frontend/src/lib/auth.js
  role          TEXT NOT NULL DEFAULT 'customer',  -- customer | admin
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE vendors (
  id          SERIAL PRIMARY KEY,
  shop_name   TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  description TEXT,
  phone       TEXT,
  city_id     INTEGER REFERENCES cities(id),
  logo_url    TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE products (
  id            SERIAL PRIMARY KEY,
  vendor_id     INTEGER NOT NULL REFERENCES vendors(id),
  category_id   INTEGER NOT NULL REFERENCES categories(id),
  name          TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  description   TEXT,
  price         INTEGER NOT NULL,       -- NPR, whole rupees
  compare_price INTEGER,                -- "was" price shown crossed out
  stock         INTEGER NOT NULL DEFAULT 0,
  images        TEXT[] NOT NULL DEFAULT ARRAY[]::text[],  -- /storage/products/...
  is_active     BOOLEAN NOT NULL DEFAULT true,   -- false = hidden from the shop
  is_featured   BOOLEAN NOT NULL DEFAULT false,
  views         INTEGER NOT NULL DEFAULT 0,
  likes         INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reviews (
  id          SERIAL PRIMARY KEY,
  product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE orders (
  id            SERIAL PRIMARY KEY,
  code          TEXT NOT NULL UNIQUE,   -- DK-xxxxx shown to the customer
  user_id       INTEGER REFERENCES users(id),   -- NULL = guest checkout
  customer_name TEXT NOT NULL,
  phone         TEXT NOT NULL,
  address       TEXT NOT NULL,
  city_id       INTEGER REFERENCES cities(id),
  total         INTEGER NOT NULL,
  status        TEXT NOT NULL DEFAULT 'pending',  -- pending | confirmed | delivered | cancelled
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  qty        INTEGER NOT NULL,
  price      INTEGER NOT NULL        -- unit price when the order was placed
);

CREATE TABLE sessions (
  token      TEXT PRIMARY KEY,        -- random token stored in an httpOnly cookie
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE settings (
  key   TEXT PRIMARY KEY,              -- shopName, address, contactPhone, ...
  value TEXT NOT NULL
);

-- Helpful indexes
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_vendor   ON products(vendor_id);
CREATE INDEX idx_reviews_product   ON reviews(product_id);
CREATE INDEX idx_orders_user       ON orders(user_id);
CREATE INDEX idx_order_items_order ON order_items(order_id);
