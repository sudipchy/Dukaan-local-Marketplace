"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { npr, shortDate } from "@/lib/format";

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

// My account: profile + order history. Everything loads from /api/auth/me
// and /api/orders (the session cookie identifies the user).
export default function AccountPage() {
  const [user, setUser] = useState(undefined); // undefined = still checking
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        setUser(d.user);
        if (d.user) {
          fetch("/api/orders")
            .then((r) => r.json())
            .then((data) => setOrders(data.orders || []))
            .catch(() => null);
        }
      })
      .catch(() => setUser(null));
  }, []);

  if (user === undefined) return null;

  if (!user) {
    return (
      <div className="container-page mt-10 max-w-lg text-center">
        <div className="card p-10">
          <h1 className="text-xl font-bold text-stone-900">Please login first</h1>
          <p className="mt-2 text-stone-500">Your profile and order history live here.</p>
          <Link href="/login" className="btn-yellow mt-6">Go to login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page mt-6">
      <h1 className="text-2xl font-bold text-stone-900">My account</h1>

      <div className="card mt-4 flex flex-wrap items-center gap-4 p-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-lg font-bold">
          {user.name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-stone-900">{user.name}</div>
          <div className="text-sm text-stone-500">{user.email} {user.phone && `· ${user.phone}`}</div>
        </div>
        <span className={`badge ${user.role === "admin" ? "bg-stone-900 text-white" : "bg-yellow-100 text-yellow-800"}`}>
          {user.role}
        </span>
        {user.role === "admin" && <Link href="/admin" className="btn-outline">Admin panel</Link>}
      </div>

      <h2 className="section-title mt-8">Order history</h2>

      {orders.length === 0 ? (
        <div className="card p-8 text-center text-stone-500">
          No orders yet. <Link href="/products" className="font-semibold text-stone-800 hover:underline">Start shopping →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-stone-900">{o.code}</span>
                <span className={`badge ${STATUS_COLORS[o.status] || "bg-stone-100 text-stone-600"}`}>{o.status}</span>
                <span className="text-sm text-stone-400">{shortDate(o.created_at)}</span>
                <span className="ml-auto font-bold">{npr(o.total)}</span>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-stone-600">
                {o.items.map((it) => (
                  <li key={it.id}>
                    {it.qty} × {it.product_name} — {npr(it.price * it.qty)}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-stone-400">Deliver to: {o.address}, {o.city_name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
