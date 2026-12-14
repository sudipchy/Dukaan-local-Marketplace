// Server-side helper: pages load their data from the backend service
// (the same REST API the browser uses, but called directly, no proxy).
export const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3001";

export async function apiGet(path) {
  const res = await fetch(`${BACKEND_URL}${path}`, { cache: "no-store" });
  // 404 = "nothing here" — pages turn this into a not-found screen.
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Backend request failed: ${path} (HTTP ${res.status})`);
  return res.json();
}
