import { Router } from "express";
import { q } from "../db.js";
import { sessionUser } from "../auth.js";
import { wrap } from "../util.js";

const router = Router();

// POST /api/reviews — add a review to a product.
// Logged-in users get their name automatically; guests must type one.
router.post(
  "/reviews",
  wrap(async (req, res) => {
    const body = req.body || {};
    const { productId, rating, comment, authorName } = body;
    const ratingNum = Number(rating);

    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ error: "Rating must be 1 to 5." });
    }
    if (!comment || comment.trim().length < 3) {
      return res.status(400).json({ error: "Please write a short comment." });
    }

    const product = await q("SELECT id FROM products WHERE id = $1", [Number(productId)]);
    if (!product.length) {
      return res.status(404).json({ error: "Product not found." });
    }

    const user = await sessionUser(req);
    const author = user ? user.name : (authorName || "").trim();
    if (!author) {
      return res.status(400).json({ error: "Your name is required." });
    }

    await q("INSERT INTO reviews (product_id, author_name, rating, comment) VALUES ($1, $2, $3, $4)", [
      product[0].id,
      author,
      ratingNum,
      comment.trim(),
    ]);

    return res.status(201).json({ ok: true });
  })
);

export default router;
