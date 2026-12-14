import { Router } from "express";
import multer from "multer";
import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import crypto from "node:crypto";
import { sessionUser } from "../auth.js";
import { storageDir, wrap } from "../util.js";

const router = Router();

const ALLOWED = { ".jpg": "image", ".jpeg": "image", ".png": "image", ".webp": "image" };
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// multer keeps the file in memory; we validate it, then write it to storage/.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BYTES },
});

async function requireAdmin(req, res, next) {
  const user = await sessionUser(req);
  if (!user || user.role !== "admin") {
    return res.status(401).json({ error: "Admin login required." });
  }
  next();
}

// POST /api/upload — admin image upload (multipart form field "file"),
// saved into storage/products/. Returns the public URL to store in the
// product's images array.
router.post(
  "/upload",
  requireAdmin,
  upload.single("file"),
  wrap(async (req, res) => {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "No file received." });
    }

    const ext = ((file.originalname.match(/\.[a-z0-9]+$/i) || [])[0] || "").toLowerCase();
    if (!ALLOWED[ext]) {
      return res.status(400).json({ error: "Only jpg, png or webp images are allowed." });
    }

    const dir = join(storageDir(), "products");
    await mkdir(dir, { recursive: true });

    const filename = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}${ext}`;
    await writeFile(join(dir, filename), file.buffer);

    return res.status(201).json({ url: `/storage/products/${filename}` });
  })
);

export default router;
