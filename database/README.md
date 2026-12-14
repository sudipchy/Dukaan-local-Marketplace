# database/

Everything the app knows lives here.

```
database/
└── init/
    ├── 01-schema.sql   # CREATE TABLE statements (9 tables)
    └── 02-seed.sql     # demo data: 12 cities, 6 shops, 26 products, reviews, orders
```

## How it loads

**With Docker (recommended):** the official `postgres` image runs every `.sql`
file in `/docker-entrypoint-initdb.d` the first time a fresh data volume starts.
`docker-compose.yml` mounts `./database/init` there, so `docker compose up` gives
you a fully seeded shop with zero manual steps.

**Without Docker:** create a database, then run the two files in order:

```bash
psql "$DATABASE_URL" -f database/init/01-schema.sql
psql "$DATABASE_URL" -f database/init/02-seed.sql
```

## Resetting

Drop the volume (or the whole database) and start again:

```bash
docker compose down -v     # removes the pgdata volume
docker compose up          # schema + seed run again
```

## Notes

- Prices are plain integers in NPR (whole rupees) — no floats, no rounding bugs.
- `02-seed.sql` was generated from the original Dukaan marketplace database
  (products, vendors, cities, reviews). Demo login accounts are created there too.
