// Small helpers shared by the API routes.

// "Sony WH-CH720N Headphones!" -> "sony-wh-ch720n-headphones"
export function slugify(text) {
  return (
    String(text)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}

// Where the uploaded + product images live (mounted as a volume in Docker).
export function storageDir() {
  return process.env.STORAGE_DIR || new URL("../../storage/", import.meta.url).pathname;
}

// Wrap an async route handler so thrown errors reach the error middleware.
export const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
