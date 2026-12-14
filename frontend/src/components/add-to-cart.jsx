"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { npr } from "@/lib/format";

// Quantity picker + add-to-cart button on the product page.
export default function AddToCart({ product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock < 1;

  function handleAdd() {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-lg border border-stone-300">
        <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-lg leading-none">
          −
        </button>
        <span className="w-8 text-center text-sm font-semibold">{qty}</span>
        <button
          onClick={() => setQty(Math.min(product.stock, qty + 1))}
          className="px-3 py-2 text-lg leading-none"
        >
          +
        </button>
      </div>

      <button onClick={handleAdd} disabled={soldOut} className={soldOut ? "btn-outline opacity-50" : "btn-yellow"}>
        {soldOut ? "Sold out" : added ? "Added ✓" : `Add to cart — ${npr((product.compare_price || product.price) * qty)}`}
      </button>
    </div>
  );
}
