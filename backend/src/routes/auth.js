import { Router } from "express";
import { q } from "../db.js";
import {
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
  sessionUser,
  setSessionCookie,
  clearSessionCookie,
} from "../auth.js";
import { wrap } from "../util.js";

const router = Router();

// POST /api/auth/register — create a customer account and log straight in.
router.post(
  "/register",
  wrap(async (req, res) => {
    const body = req.body || {};
    const { name, email, password, phone } = body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email and password are required." });
    }
    if (!/^.+@.+\..+$/.test(email)) {
      return res.status(400).json({ error: "That email does not look right." });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters." });
    }

    const existing = await q("SELECT id FROM users WHERE email = $1", [email.toLowerCase()]);
    if (existing.length) {
      return res.status(409).json({ error: "That email is already registered." });
    }

    const rows = await q(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES ($1, $2, $3, $4, 'customer')
       RETURNING id, name, email, role`,
      [name.trim(), email.toLowerCase(), phone || null, hashPassword(password)]
    );
    const user = rows[0];

    const token = await createSession(user.id);
    setSessionCookie(res, token);
    return res.status(201).json({ user });
  })
);

// POST /api/auth/login — check the password, hand back a session cookie.
router.post(
  "/login",
  wrap(async (req, res) => {
    const body = req.body || {};
    if (!body.email || !body.password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const rows = await q("SELECT * FROM users WHERE email = $1", [body.email.toLowerCase()]);
    const user = rows[0];

    if (!user || !verifyPassword(body.password, user.password_hash)) {
      return res.status(401).json({ error: "Wrong email or password." });
    }

    const token = await createSession(user.id);
    setSessionCookie(res, token);
    return res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  })
);

// POST /api/auth/logout — drop the session and clear the cookie.
router.post(
  "/logout",
  wrap(async (req, res) => {
    await destroySession(req);
    clearSessionCookie(res);
    return res.json({ ok: true });
  })
);

// GET /api/auth/me — who is logged in? (null if nobody)
router.get(
  "/me",
  wrap(async (req, res) => {
    const user = await sessionUser(req);
    return res.json({ user });
  })
);

export default router;
