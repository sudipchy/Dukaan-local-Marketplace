"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) {
      router.push(data.user.role === "admin" ? "/admin" : "/account");
      router.refresh();
    } else {
      setError(data.error || "Login failed.");
    }
  }

  return (
    <div className="container-page mt-10 max-w-md">
      <div className="card p-6">
        <h1 className="text-xl font-bold text-stone-900">Login</h1>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <div>
            <label className="label">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn-yellow w-full" disabled={busy}>
            {busy ? "Checking…" : "Login"}
          </button>
        </form>

        <p className="mt-4 text-sm text-stone-500">
          New here? <Link href="/register" className="font-semibold text-stone-800 hover:underline">Create an account</Link>
        </p>
      </div>

      {/* demo accounts so anyone can try both roles */}
      <div className="card mt-4 p-4 text-sm text-stone-600">
        <div className="font-semibold text-stone-800">Demo accounts</div>
        <p className="mt-1">Admin: admin@dukaan.com.np / admin123</p>
        <p>Customer: sita@example.com / demo123</p>
      </div>
    </div>
  );
}
