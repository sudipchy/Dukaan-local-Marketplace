import express from "express";
import cookieParser from "cookie-parser";
import { join, extname } from "node:path";
import authRoutes from "./routes/auth.js";
import catalogRoutes from "./routes/catalog.js";
import ordersRoutes from "./routes/orders.js";
import reviewsRoutes from "./routes/reviews.js";
import adminRoutes from "./routes/admin.js";
import uploadRoutes from "./routes/upload.js";
import { storageDir } from "./util.js";

const app = express();

// ---------- middleware ----------
app.use(express.json({ limit: "1mb" })); // order + review bodies
app.use(cookieParser()); // session cookie

// ---------- health check (docker + monitoring) ----------
app.get("/health", (req, res) => res.json({ ok: true }));

// ---------- REST API ----------
app.use("/api/auth", authRoutes); // register / login / logout / me
app.use("/api", catalogRoutes); // products, categories, cities, vendors, settings
app.use("/api", ordersRoutes); // place + list orders
app.use("/api", reviewsRoutes); // write reviews
app.use("/api/admin", adminRoutes); // dashboard stats + product management
app.use("/api", uploadRoutes); // image upload

// ---------- storage (product images, banners, uploads) ----------
// Served straight from the storage/ folder, which lives outside the app
// and is mounted as a Docker volume (swap for S3/CDN later if needed).
const CONTENT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

app.get("/storage/*", (req, res) => {
  const relative = decodeURIComponent(req.params[0] || "");

  // no directory traversal
  if (relative.includes("..") || relative.startsWith("/")) {
    return res.status(404).send("Not found");
  }

  const type = CONTENT_TYPES[extname(relative).toLowerCase()] || "application/octet-stream";
  res.setHeader("Content-Type", type);
  res.setHeader("Cache-Control", "public, max-age=3600");

  res.sendFile(relative, { root: storageDir() }, (err) => {
    if (err) res.status(404).send("Not found");
  });
});

// ---------- errors ----------
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body." });
  }
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: "Image is larger than 5 MB." });
  }
  console.error(err);
  return res.status(500).json({ error: "Something went wrong." });
});

// ---------- start ----------
const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  console.log(`Dukaan backend ready on http://localhost:${port}`);
});
