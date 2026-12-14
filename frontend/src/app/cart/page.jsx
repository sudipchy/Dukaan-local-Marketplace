"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { npr } from "@/lib/format";

// Cart + cash-on-delivery checkout. On submit the cart content goes to
// POST /api/orders, which checks stock and real prices server-side.
export default function CartPage() {
  const cart = useCart();
  const [cities, setCities] = useState([]);
  const [form, setForm] = useState({ customerName: "", phone: "", address: "", cityId: "", note: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [orderCode, setOrderCode] = useState(null);

  useEffect(() => {
    fetch("/api/cities").then((r) => r.json()).then((d) => setCities(d.cities || [])).catch(() => null);
  }, []);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function checkout(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        cityId: form.cityId ? Number(form.cityId) : null,
        items: cart.items.map((i) => ({ id: i.id, qty: i.qty })),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) {
      cart.clear();
      setOrderCode(data.order.code);
    } else {
      setError(data.error || "Checkout failed, please try again.");
    }
  }

  // ---- order placed: show the confirmation ----
  if (orderCode) {
    return (
      <div className="container-page mt-10 max-w-lg text-center">
        <div className="card p-10">
          <div className="text-4xl">✅</div>
          <h1 className="mt-3 text-2xl font-bold text-stone-900">Order placed!</h1>
          <p className="mt-2 text-stone-600">
            Your order code is <span className="font-bold text-stone-900">{orderCode}</span>.
            Pay cash when the delivery arrives.
          </p>
          <Link href="/products" className="btn-yellow mt-6">Continue shopping</Link>
        </div>
      </div>
    );
  }

  if (!cart.ready) return null;

  // ---- empty cart ----
  if (cart.items.length === 0) {
    return (
      <div className="container-page mt-10 max-w-lg text-center">
        <div className="card p-10">
          <div className="text-4xl">🛒</div>
          <h1 className="mt-3 text-xl font-bold text-stone-900">Your cart is empty</h1>
          <Link href="/products" className="btn-yellow mt-6">Browse products</Link>
        </div>
      </div>
    );
  }

  // ---- cart + checkout form ----
  return (
    <div className="container-page mt-6">
      <h1 className="text-2xl font-bold text-stone-900">Your cart</h1>

      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        {/* items */}
        <div className="space-y-3 lg:col-span-2">
          {cart.items.map((item) => (
            <div key={item.id} className="card flex items-center gap-4 p-4">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg bg-stone-100 object-cover" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-stone-100 text-xl font-bold text-stone-300">
                  {item.name.charAt(0)}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <Link href={`/products/${item.slug}`} className="line-clamp-1 font-medium text-stone-800 hover:underline">
                  {item.name}
                </Link>
                <div className="text-sm text-stone-500">{npr(item.price)} each</div>
              </div>

              <div className="flex items-center rounded-lg border border-stone-300">
                <button onClick={() => cart.setQty(item.id, item.qty - 1)} className="px-2.5 py-1.5 leading-none">−</button>
                <span className="w-7 text-center text-sm font-semibold">{item.qty}</span>
                <button onClick={() => cart.setQty(item.id, item.qty + 1)} className="px-2.5 py-1.5 leading-none">+</button>
              </div>

              <div className="w-24 text-right font-bold text-stone-900">{npr(item.price * item.qty)}</div>

              <button onClick={() => cart.remove(item.id)} className="text-stone-400 hover:text-red-500" title="Remove">
                ✕
              </button>
            </div>
          ))}

          <div className="flex items-center justify-between px-2 py-2 text-lg font-bold">
            <span>Total</span>
            <span>{npr(cart.total)}</span>
          </div>
        </div>

        {/* checkout form */}
        <form onSubmit={checkout} className="card h-fit space-y-3 p-5">
          <h2 className="text-lg font-bold text-stone-900">Delivery details</h2>
          <p className="text-xs text-stone-500">Payment: cash on delivery (COD)</p>

          <div>
            <label className="label">Full name</label>
            <input value={form.customerName} onChange={(e) => set("customerName", e.target.value)} className="input" required />
          </div>
          <div>
            <label className="label">Phone</label>
            <input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="input" placeholder="98XXXXXXXX" required />
          </div>
          <div>
            <label className="label">City</label>
            <select value={form.cityId} onChange={(e) => set("cityId", e.target.value)} className="input" required>
              <option value="">Select city</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Address</label>
            <textarea value={form.address} onChange={(e) => set("address", e.target.value)} rows={2} className="input" placeholder="Street, landmark…" required />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button className="btn-yellow w-full" disabled={busy}>
            {busy ? "Placing order…" : `Place order — ${npr(cart.total)}`}
          </button>
        </form>
      </div>
    </div>
  );
}
