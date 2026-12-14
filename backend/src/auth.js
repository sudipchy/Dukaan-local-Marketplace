import crypto from "node:crypto";
import { q } from "./db.js";

const COOKIE = "dukaan_session";

// ---------- passwords (scrypt, no extra packages needed) ----------

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = (stored || "").split(":");
  if (!salt || !hash) return false;
  const test = crypto.scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(test, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------- sessions (token in an httpOnly cookie) ----------

export async function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  await q("INSERT INTO sessions (token, user_id) VALUES ($1, $2)", [token, userId]);
  return token;
}

export async function sessionUser(req) {
  const token = req.cookies?.[COOKIE];
  if (!token) return null;
  const rows = await q(
    `SELECT u.id, u.name, u.email, u.phone, u.role
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token = $1`,
    [token]
  );
  return rows[0] || null;
}

export async function destroySession(req) {
  const token = req.cookies?.[COOKIE];
  if (token) await q("DELETE FROM sessions WHERE token = $1", [token]);
}

// ---------- cookie helpers (for express responses) ----------

const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 30, // 30 days
};

export function setSessionCookie(res, token) {
  res.cookie(COOKIE, token, COOKIE_OPTS);
  return res;
}

export function clearSessionCookie(res) {
  res.cookie(COOKIE, "", { ...COOKIE_OPTS, maxAge: 0 });
  return res;
}
