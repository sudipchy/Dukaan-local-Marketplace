"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { npr, shortDate } from "@/lib/format";

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

// Admin-lite dashboard: shop stats, recent orders, product list.
// New products can be added with an image upload into storage/products/.
export default function AdminPage() {
  const [me, setMe] = useState(undefined);
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ categories: [], vendors: [] });

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", comparePrice: "", stock: "10", categoryId: "", vendorId: "", description: "" });
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadAll = useCallback(async () => {
    const [s, p, m] = await Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()),
      fetch("/api/admin/products").then((r) => r.json()),
      fetch("/api/admin/meta").then((r) => r.json()),
    ]);
    if (s.stats) setStats(s);
    if (p.products) setProducts(p.products);
    if (m.categories) setMeta(m);
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        setMe(d.user);
        if (d.user?.role === "admin") loadAll();
      })
      .catch(() => setMe(null));
  }, [loadAll]);

  async function uploadImage(file) {
    setUploading(true);
    setError("");
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body });
    const data = await res.json().catch(() => ({}));
    setUploading(false);
    if (res.ok) setImages((imgs) => [...imgs, data.url]);
    else setError(data.error || "Upload failed.");
  }

  async function addProduct(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        comparePrice: form.comparePrice ? Number(form.comparePrice) : null,
        stock: Number(form.stock),
        categoryId: Number(form.categoryId),
        vendorId: Number(form.vendorId),
        images,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) {
      setForm({ name: "", price: "", comparePrice: "", stock: "10", categoryId: "", vendorId: "", description: "" });
      setImages([]);
      setShowForm(false);
      loadAll();
    } else {
      setError(data.error || "Could not save the product.");
    }
  }

  async function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    alert(data.message || (res.ok ? "Deleted." : "Could not delete."));
    loadAll();
  }

  // ---- access gates ----
  if (me === undefined) return null;
  if (!me) {
    return (
      <div className="container-page mt-10 max-w-lg text-center">
        <div className="card p-10">
          <h1 className="text-xl font-bold text-stone-900">Admin login required</h1>
          <p className="mt-2 text-sm text-stone-500">Demo credentials: admin@dukaan.com.np / admin123</p>
          <Link href="/login" className="btn-yellow mt-6">Go to login</Link>
        </div>
      </div>
    );
  }
  if (me.role !== "admin") {
    return (
      <div className="container-page mt-10 max-w-lg text-center">
        <div className="card p-10">
          <h1 className="text-xl font-bold text-stone-900">Admins only</h1>
          <p className="mt-2 text-sm text-stone-500">You are logged in as {me.email} (customer).</p>
          <Link href="/" className="btn-yellow mt-6">Back to shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page mt-6">
      <h1 className="text-2xl font-bold text-stone-900">Admin dashboard</h1>

      {/* stat cards */}
      {stats && (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
          {[
            ["Products", stats.stats.products],
            ["Shops", stats.stats.vendors],
            ["Orders", stats.stats.orders],
            ["Revenue", npr(stats.stats.revenue)],
            ["Reviews", stats.stats.reviews],
          ].map(([label, value]) => (
            <div key={label} className="card p-4">
              <div className="text-xs font-semibold tracking-wide text-stone-400 uppercase">{label}</div>
              <div className="mt-1 text-2xl font-extrabold text-stone-900">{value}</div>
            </div>
          ))}
        </div>
      )}

      {/* recent orders */}
      {stats && (
        <div className="card mt-8 overflow-hidden">
          <div className="border-b border-stone-100 px-5 py-3 font-bold text-stone-900">Recent orders</div>
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-left text-xs text-stone-500 uppercase">
              <tr>
                <th className="px-5 py-2">Code</th>
                <th className="px-5 py-2">Customer</th>
                <th className="px-5 py-2">City</th>
                <th className="px-5 py-2">Total</th>
                <th className="px-5 py-2">Status</th>
                <th className="px-5 py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((o) => (
                <tr key={o.id} className="border-t border-stone-100">
                  <td className="px-5 py-2 font-semibold">{o.code}</td>
                  <td className="px-5 py-2">{o.customer_name}</td>
                  <td className="px-5 py-2">{o.city || "—"}</td>
                  <td className="px-5 py-2">{npr(o.total)}</td>
                  <td className="px-5 py-2">
                    <span className={`badge ${STATUS_COLORS[o.status] || "bg-stone-100 text-stone-600"}`}>{o.status}</span>
                  </td>
                  <td className="px-5 py-2 text-stone-500">{shortDate(o.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* products */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="section-title mb-0">Products ({products.length})</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-yellow">
          {showForm ? "Close form" : "+ Add product"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={addProduct} className="card mt-4 grid gap-3 p-5 md:grid-cols-2">
          <div>
            <label className="label">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" required />
          </div>
          <div>
            <label className="label">Price (NPR)</label>
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input" required />
          </div>
          <div>
            <label className="label">Compare price (optional)</label>
            <input type="number" value={form.comparePrice} onChange={(e) => setForm({ ...form, comparePrice: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label">Stock</label>
            <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input" required />
          </div>
          <div>
            <label className="label">Shop (vendor)</label>
            <select value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: e.target.value })} className="input" required>
              <option value="">Select shop</option>
              {meta.vendors.map((v) => <option key={v.id} value={v.id}>{v.shop_name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Category</label>
            <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="input" required>
              <option value="">Select category</option>
              {meta.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="input" />
          </div>
          <div className="md:col-span-2">
            <label className="label">Images</label>
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => e.target.files[0] && uploadImage(e.target.files[0])} className="input" />
            {uploading && <p className="mt-1 text-xs text-stone-500">Uploading…</p>}
            {images.length > 0 && (
              <div className="mt-2 flex gap-2">
                {images.map((img) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={img} src={img} alt="" className="h-12 w-12 rounded-lg border border-stone-200 object-cover" />
                ))}
              </div>
            )}
          </div>
          {error && <p className="text-sm text-red-600 md:col-span-2">{error}</p>}
          <div className="md:col-span-2">
            <button className="btn-yellow" disabled={busy}>{busy ? "Saving…" : "Save product"}</button>
          </div>
        </form>
      )}

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-left text-xs text-stone-500 uppercase">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Shop</th>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2">Stock</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-stone-100">
                <td className="px-4 py-2 font-medium">{p.name}</td>
                <td className="px-4 py-2">{p.shop_name}</td>
                <td className="px-4 py-2">{p.category}</td>
                <td className="px-4 py-2">{npr(p.price)}</td>
                <td className={`px-4 py-2 ${p.stock < 5 ? "font-semibold text-red-600" : ""}`}>{p.stock}</td>
                <td className="px-4 py-2">
                  <span className={`badge ${p.is_active ? "bg-green-100 text-green-700" : "bg-stone-200 text-stone-500"}`}>
                    {p.is_active ? "active" : "hidden"}
                  </span>
                </td>
                <td className="px-4 py-2 text-right">
                  <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
