import { Router } from "express";
import { q, tx } from "../db.js";
import { sessionUser } from "../auth.js";
import { wrap } from "../util.js";

const router = Router();

// POST /api/orders — place a cash-on-delivery order.
// The server looks up real prices and checks stock; the browser only sends ids + qty.
router.post(
  "/orders",
  wrap(async (req, res) => {
    const body = req.body || {};
    const { customerName, phone, address, cityId, note, items } = body;
    if (!customerName || !phone || !address) {
      return res.status(400).json({ error: "Name, phone and address are required." });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Your cart is empty." });
    }

    const user = await sessionUser(req);

    try {
      const order = await tx(async (run) => {
        let total = 0;
        const lines = [];

        for (const item of items) {
          const qty = Math.max(1, Math.floor(Number(item.qty) || 1));
          const rows = await run(
            "SELECT id, name, price, compare_price, stock, is_active FROM products WHERE id = $1",
            [Number(item.id)]
          );
          const product = rows[0];
          if (!product || !product.is_active) {
            throw new Error(`One of the products is no longer available (id ${item.id}).`);
          }
          if (product.stock < qty) {
            throw new Error(`Only ${product.stock} left of "${product.name}".`);
          }
          const unitPrice = product.compare_price || product.price;
          total += unitPrice * qty;
          lines.push({ productId: product.id, qty, unitPrice });
          await run("UPDATE products SET stock = stock - $1 WHERE id = $2", [qty, product.id]);
        }

        const code = "DK-" + Date.now().toString(36).toUpperCase();
        const inserted = await run(
          `INSERT INTO orders (code, user_id, customer_name, phone, address, city_id, total, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending')
           RETURNING id, code, total`,
          [code, user?.id || null, customerName.trim(), phone.trim(), address.trim(), cityId || null, total]
        );
        const created = inserted[0];

        for (const line of lines) {
          await run(
            "INSERT INTO order_items (order_id, product_id, qty, price) VALUES ($1, $2, $3, $4)",
            [created.id, line.productId, line.qty, line.unitPrice]
          );
        }

        return created;
      });

      return res.status(201).json({ order });
    } catch (err) {
      return res.status(400).json({ error: err.message || "Checkout failed." });
    }
  })
);

// GET /api/orders — my order history (requires login).
router.get(
  "/orders",
  wrap(async (req, res) => {
    const user = await sessionUser(req);
    if (!user) return res.status(401).json({ error: "Login required." });

    const orders = await q(
      `SELECT o.*, c.name AS city_name
         FROM orders o LEFT JOIN cities c ON c.id = o.city_id
        WHERE o.user_id = $1
        ORDER BY o.created_at DESC`,
      [user.id]
    );

    const ids = orders.map((o) => o.id);
    const items = ids.length
      ? await q(
          `SELECT oi.*, p.name AS product_name
             FROM order_items oi JOIN products p ON p.id = oi.product_id
            WHERE oi.order_id = ANY($1::int[])`,
          [ids]
        )
      : [];

    for (const o of orders) {
      o.items = items.filter((it) => it.order_id === o.id);
    }

    return res.json({ orders });
  })
);

export default router;
