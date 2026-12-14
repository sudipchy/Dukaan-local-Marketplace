import { Router } from "express";
import { q } from "../db.js";
import { sessionUser } from "../auth.js";
import { slugify, wrap } from "../util.js";

const router = Router();

// Reusable guard: everything below needs a logged-in admin.
async function requireAdmin(req, res, next) {
  const user = await sessionUser(req);
  if (!user || user.role !== "admin") {
    return res.status(401).json({ error: "Admin login required." });
  }
  req.admin = user;
  next();
}

// GET /api/admin/stats — counters + recent orders for the dashboard.
router.get(
  "/stats",
  requireAdmin,
  wrap(async (req, res) => {
    const [products, vendors, reviews, orders, revenue, pending] = await Promise.all([
      q("SELECT COUNT(*)::int AS n FROM products"),
      q("SELECT COUNT(*)::int AS n FROM vendors"),
      q("SELECT COUNT(*)::int AS n FROM reviews"),
      q("SELECT COUNT(*)::int AS n FROM orders"),
      q("SELECT COALESCE(SUM(total), 0)::int AS total FROM orders"),
      q("SELECT COUNT(*)::int AS n FROM orders WHERE status = 'pending'"),
    ]);

    const recentOrders = await q(
      `SELECT o.id, o.code, o.customer_name, o.total, o.status, o.created_at, c.name AS city
         FROM orders o LEFT JOIN cities c ON c.id = o.city_id
        ORDER BY o.created_at DESC LIMIT 8`
    );

    return res.json({
      stats: {
        products: products[0].n,
        vendors: vendors[0].n,
        reviews: reviews[0].n,
        orders: orders[0].n,
        revenue: revenue[0].total,
        pending: pending[0].n,
      },
      recentOrders,
    });
  })
);

// GET /api/admin/meta — dropdown data for the "add product" form.
router.get(
  "/meta",
  requireAdmin,
  wrap(async (req, res) => {
    const [categories, vendors] = await Promise.all([
      q("SELECT id, name FROM categories ORDER BY name"),
      q("SELECT id, shop_name FROM vendors ORDER BY shop_name"),
    ]);
    return res.json({ categories, vendors });
  })
);

// GET /api/admin/products — every product, including hidden ones.
router.get(
  "/products",
  requireAdmin,
  wrap(async (req, res) => {
    const products = await q(
      `SELECT p.id, p.name, p.slug, p.price, p.compare_price, p.stock, p.is_active, p.images,
              v.shop_name, c.name AS category
         FROM products p
         JOIN vendors v ON v.id = p.vendor_id
         JOIN categories c ON c.id = p.category_id
        ORDER BY p.id DESC`
    );
    return res.json({ products });
  })
);

// POST /api/admin/products — add a new product (admin panel form).
router.post(
  "/products",
  requireAdmin,
  wrap(async (req, res) => {
    const body = req.body || {};
    const { name, price, comparePrice, stock, categoryId, vendorId, description, images } = body;

    if (!name || !Number.isInteger(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({ error: "A name and a positive price are required." });
    }

    // slug must be unique — add a short random tail like the original shop did
    const slug = `${slugify(name)}-${Math.random().toString(36).slice(2, 6)}`;

    const rows = await q(
      `INSERT INTO products (vendor_id, category_id, name, slug, description, price, compare_price, stock, images)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, name, slug`,
      [
        Number(vendorId),
        Number(categoryId),
        name.trim(),
        slug,
        description || null,
        Number(price),
        comparePrice ? Number(comparePrice) : null,
        Number.isInteger(Number(stock)) ? Number(stock) : 0,
        Array.isArray(images) ? images : [],
      ]
    );

    return res.status(201).json({ product: rows[0] });
  })
);

// DELETE /api/admin/products/:id
// If the product was already ordered, the database blocks the delete
// (order_items keeps a reference) — then we just hide it instead.
router.delete(
  "/products/:id",
  requireAdmin,
  wrap(async (req, res) => {
    const productId = Number(req.params.id);
    if (!Number.isInteger(productId)) {
      return res.status(400).json({ error: "Bad product id." });
    }

    try {
      const deleted = await q("DELETE FROM products WHERE id = $1 RETURNING id", [productId]);
      if (!deleted.length) return res.status(404).json({ error: "Product not found." });
      return res.json({ message: "Product deleted." });
    } catch (err) {
      if (err.code === "23503") {
        // foreign key violation — the product belongs to an existing order
        await q("UPDATE products SET is_active = false WHERE id = $1", [productId]);
        return res.json({ message: "Product is part of an order, so it was hidden instead of deleted." });
      }
      throw err;
    }
  })
);

export default router;
