"use client";

import { createContext, useContext, useEffect, useState } from "react";

// The cart lives in localStorage — simple and works for a demo shop.
// Checkout sends only { product id, qty } to the server, which looks up
// real prices itself (never trust prices coming from the browser).

const CartContext = createContext(null);
const STORAGE_KEY = "dukaan-cart";

function load() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(load());
    setReady(true);
  }, []);

  function save(next) {
    setItems(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function add(product, qty = 1) {
    const next = items.map((i) => ({ ...i }));
    const found = next.find((i) => i.id === product.id);
    if (found) {
      found.qty += qty;
    } else {
      next.push({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.compare_price || product.price,
        image: (product.images && product.images[0]) || null,
        qty,
      });
    }
    save(next);
  }

  function setQty(id, qty) {
    if (qty <= 0) return remove(id);
    save(items.map((i) => (i.id === id ? { ...i, qty } : i)));
  }

  function remove(id) {
    save(items.filter((i) => i.id !== id));
  }

  function clear() {
    save([]);
  }

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ items, ready, add, setQty, remove, clear, count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
