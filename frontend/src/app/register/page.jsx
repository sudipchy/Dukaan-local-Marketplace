"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) {
      router.push("/account");
      router.refresh();
    } else {
      setError(data.error || "Could not create the account.");
    }
  }

  return (
    <div className="container-page mt-10 max-w-md">
      <div className="card p-6">
        <h1 className="text-xl font-bold text-stone-900">Create an account</h1>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <div>
            <label className="label">Full name</label>
            <input value={form.name} onChange={(e) => set("name", e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">Phone (optional)</label>
            <input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="input" placeholder="98XXXXXXXX" />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" value={form.password} onChange={(e) => set("password", e.target.value)} className="input" minLength={6} required />
            <p className="mt-1 text-xs text-stone-400">At least 6 characters.</p>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn-yellow w-full" disabled={busy}>
            {busy ? "Creating…" : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-sm text-stone-500">
          Already registered? <Link href="/login" className="font-semibold text-stone-800 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
