"use client";

import Link from "next/link";
import Stars from "@/components/stars";
import { useCart } from "@/lib/cart";
import { npr } from "@/lib/format";

// One product tile, used on the home page, the products list and shop pages.
export default function ProductCard({ product }) {
  const { add } = useCart();
  const image = product.images && product.images[0];
  const hasDiscount = product.compare_price && product.compare_price > product.price;
  const discount = hasDiscount ? Math.round((1 - product.price / product.compare_price) * 100) : 0;

  return (
    <div className="card group overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square bg-stone-100">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-cover transition group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-3xl font-bold text-stone-300">
              {product.name.charAt(0)}
            </div>
          )}
          {hasDiscount && (
            <span className="badge absolute top-2 left-2 bg-red-500 text-white">-{discount}%</span>
          )}
        </div>
      </Link>

      <div className="p-3">
        <Link href={`/products/${product.slug}`} className="line-clamp-2 text-sm font-medium text-stone-800 hover:underline">
          {product.name}
        </Link>

        <div className="mt-1 flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-xs text-stone-400">({product.rating_count || 0})</span>
        </div>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="font-bold text-stone-900">{npr(product.price)}</span>
          {hasDiscount && (
            <span className="text-xs text-stone-400 line-through">{npr(product.compare_price)}</span>
          )}
        </div>

        <button
          onClick={() => add(product)}
          className="btn-yellow mt-2 w-full"
          disabled={product.stock < 1}
        >
          {product.stock < 1 ? "Sold out" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
