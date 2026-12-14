# storage/

All content files live here, **outside the app code** — so you can back them up,
swap them for an S3 bucket later, or mount a CDN in front of them without
touching the app.

```
storage/
├── products/   # product photos, named <product-slug>-1.jpg, -2.jpg, ...
├── banners/    # hero.jpg + promo banners used on the home page
└── uploads/    # anything uploaded later through the admin panel
```

## How files are served

The Next.js app exposes them at the `/storage/...` URL path (see
`frontend/src/app/storage/[...path]/route.js`). Product rows in the database
store paths like `/storage/products/sony-headphones-1.jpg`.

`STORAGE_DIR` (env var) points the app at this folder:

- local dev: `../storage` (relative to `frontend/`)
- docker: `/app/storage` — `docker-compose.yml` volume-mounts this folder

## Adding images

- Admin panel: "Add product" form uploads files straight into `products/`.
- By hand: drop files in `storage/products/` and put the path
  `/storage/products/<file>` into the product's `images` array.
