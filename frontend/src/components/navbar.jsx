"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";

// Top navigation: logo, search, cart, login/account.
export default function Navbar() {
  const { count } = useCart();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user))
      .catch(() => null);
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-40 bg-yellow-400 shadow-sm">
      <div className="container-page flex flex-wrap items-center gap-3 py-3">
        <Link href="/" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Dukaan" className="h-8 w-8 rounded-lg bg-white/60 object-contain p-0.5" />
          <span className="text-xl font-extrabold tracking-tight text-stone-900">Dukaan</span>
        </Link>

        <form action="/products" className="order-3 w-full md:order-none md:ml-4 md:w-auto md:flex-1">
          <input
            type="search"
            name="q"
            placeholder="Search products…"
            className="input md:max-w-md"
            aria-label="Search products"
          />
        </form>

        <nav className="ml-auto flex items-center gap-3 text-sm font-semibold text-stone-900">
          <Link href="/products" className="hover:underline">Products</Link>

          {user?.role === "admin" && (
            <Link href="/admin" className="hover:underline">Admin</Link>
          )}

          <Link href="/cart" className="relative rounded-lg bg-stone-900 px-3 py-1.5 text-white hover:bg-stone-700">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <Link href="/account" className="hover:underline">{user.name.split(" ")[0]}</Link>
              <button onClick={logout} className="text-stone-700 hover:text-stone-900 hover:underline">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="hover:underline">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
