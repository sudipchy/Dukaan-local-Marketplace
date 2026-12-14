import { Router } from "express";
import { q } from "../db.js";
import { listProducts, getProductBySlug } from "../products.js";
import { wrap } from "../util.js";

const router = Router();

// ---------- products ----------

// GET /api/products — public read-only API for integrations.
// Example: /api/products?q=phone&category=electronics&city=1&sort=price&limit=10
router.get(
  "/products",
  wrap(async (req, res) => {
    const products = await listProducts({
      q: req.query.q || undefined,
      category: req.query.category || undefined,
      city: req.query.city || undefined,
      sort: req.query.sort || undefined,
      limit: Math.min(Number(req.query.limit) || 24, 100),
      offset: Number(req.query.offset) || undefined,
    });
    return res.json({ products });
  })
);

// GET /api/products/:slug — one product with its reviews and related items.
// This is what the product detail page loads in a single request.
router.get(
  "/products/:slug",
  wrap(async (req, res) => {
    const product = await getProductBySlug(req.params.slug);
    if (!product) return res.status(404).json({ error: "Product not found." });

    const [reviews, related] = await Promise.all([
      q(
        "SELECT id, author_name, rating, comment, created_at FROM reviews WHERE product_id = $1 ORDER BY created_at DESC",
        [product.id]
      ),
      listProducts({ category: product.category_slug, limit: 5 }),
    ]);

    return res.json({ product, reviews, related });
  })
);

// POST /api/products/:slug/view — count a product view (fire-and-forget).
router.post(
  "/products/:slug/view",
  wrap(async (req, res) => {
    const product = await getProductBySlug(req.params.slug);
    if (product) {
      await q("UPDATE products SET views = views + 1 WHERE id = $1", [product.id]);
    }
    return res.json({ ok: true });
  })
);

// ---------- filters & shop info (used by the pages) ----------

// GET /api/categories — chips on the home + product list pages.
router.get(
  "/categories",
  wrap(async (req, res) => {
    const categories = await q("SELECT id, name, slug FROM categories ORDER BY name");
    return res.json({ categories });
  })
);

// GET /api/cities — checkout city picker + footer links.
router.get(
  "/cities",
  wrap(async (req, res) => {
    const cities = await q("SELECT id, name FROM cities ORDER BY name");
    return res.json({ cities });
  })
);

// GET /api/vendors?limit=6 — featured shops for the home page.
router.get(
  "/vendors",
  wrap(async (req, res) => {
    const limit = Math.min(Number(req.query.limit) || 24, 100);
    const vendors = await q(
      `SELECT v.id, v.shop_name, v.slug, v.logo_url, c.name AS city
         FROM vendors v JOIN cities c ON c.id = v.city_id
        ORDER BY v.id LIMIT ${limit}`
    );
    return res.json({ vendors });
  })
);

// GET /api/vendors/:slug — one shop with all of its products (shop page).
router.get(
  "/vendors/:slug",
  wrap(async (req, res) => {
    const rows = await q(
      `SELECT v.id, v.shop_name, v.slug, v.description, v.phone, v.logo_url,
              c.name AS city
         FROM vendors v JOIN cities c ON c.id = v.city_id
        WHERE v.slug = $1`,
      [req.params.slug]
    );
    const vendor = rows[0];
    if (!vendor) return res.status(404).json({ error: "Shop not found." });

    const products = await listProducts({ vendorId: vendor.id });
    return res.json({ vendor, products });
  })
);

// GET /api/settings — shop name / contact details from the settings table
// (footer reads this; edit values in the database, no code change needed).
router.get(
  "/settings",
  wrap(async (req, res) => {
    const rows = await q("SELECT key, value FROM settings");
    const cities = await q("SELECT id, name FROM cities ORDER BY name LIMIT 6");
    return res.json({ settings: Object.fromEntries(rows.map((r) => [r.key, r.value])), cities });
  })
);

export default router;
