import { q } from "./db.js";

// The one product query used everywhere (home page, product list, vendor shop).
// Joining vendor + category and computing the average rating in one place keeps
// the API routes themselves tiny.
const SELECT = `
  SELECT p.id, p.name, p.slug, p.price, p.compare_price, p.stock, p.images,
         p.is_active, p.is_featured, p.views, p.likes, p.created_at,
         v.shop_name, v.slug AS vendor_slug,
         c.name AS category_name, c.slug AS category_slug,
         (SELECT ROUND(AVG(r.rating)::numeric, 1) FROM reviews r WHERE r.product_id = p.id) AS rating,
         (SELECT COUNT(*)::int FROM reviews r WHERE r.product_id = p.id) AS rating_count
    FROM products p
    JOIN vendors v ON v.id = p.vendor_id
    JOIN categories c ON c.id = p.category_id
`;

export function listProducts(opts = {}) {
  const { q: search, category, city, vendorId, sort, limit, offset, includeInactive } = opts;

  const where = [];
  const params = [];

  if (!includeInactive) where.push("p.is_active");
  if (search) {
    params.push(`%${search}%`);
    where.push(`(p.name ILIKE $${params.length} OR p.description ILIKE $${params.length})`);
  }
  if (category) {
    params.push(category);
    where.push(`c.slug = $${params.length}`);
  }
  if (city) {
    params.push(Number(city));
    where.push(`v.city_id = $${params.length}`);
  }
  if (vendorId) {
    params.push(Number(vendorId));
    where.push(`p.vendor_id = $${params.length}`);
  }

  // sort is picked from a whitelist, never from the URL directly
  const orderBy =
    sort === "price" ? "p.price ASC"
    : sort === "price-desc" ? "p.price DESC"
    : sort === "newest" ? "p.created_at DESC"
    : "p.likes DESC, p.views DESC";

  const sql =
    SELECT +
    (where.length ? " WHERE " + where.join(" AND ") : "") +
    ` ORDER BY ${orderBy}` +
    (limit ? ` LIMIT ${Number(limit)}` : "") +
    (offset ? ` OFFSET ${Number(offset)}` : "");

  return q(sql, params);
}

export async function getProductBySlug(slug) {
  const rows = await q(SELECT + " WHERE p.slug = $1", [slug]);
  return rows[0] || null;
}
