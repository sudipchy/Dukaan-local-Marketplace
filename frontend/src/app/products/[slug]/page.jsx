import Link from "next/link";
import { notFound } from "next/navigation";
import { apiGet, BACKEND_URL } from "@/lib/api-server";
import { npr, shortDate } from "@/lib/format";
import Gallery from "@/components/gallery";
import Stars from "@/components/stars";
import AddToCart from "@/components/add-to-cart";
import ReviewForm from "@/components/review-form";
import ProductCard from "@/components/product-card";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }) {
  const { slug } = await params;
  // one request brings the product, its reviews and related items
  const data = await apiGet(`/api/products/${encodeURIComponent(slug)}`);
  if (!data) notFound();
  const { product, reviews, related } = data;
  if (!product.is_active) notFound();

  // count the view (fire-and-forget, we don't want to slow the page down)
  fetch(`${BACKEND_URL}/api/products/${encodeURIComponent(slug)}/view`, {
    method: "POST",
  }).catch(() => null);

  const hasDiscount = product.compare_price && product.compare_price > product.price;
  const discount = hasDiscount ? Math.round((1 - product.price / product.compare_price) * 100) : 0;

  return (
    <div className="container-page mt-6">
      {/* breadcrumb */}
      <p className="mb-4 text-sm text-stone-500">
        <Link href="/products" className="hover:underline">Products</Link>
        {" / "}
        <Link href={`/products?category=${product.category_slug}`} className="hover:underline">
          {product.category_name}
        </Link>
        {" / "}
        <span className="text-stone-700">{product.name}</span>
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        <Gallery images={product.images} name={product.name} />

        <div>
          <h1 className="text-2xl font-bold text-stone-900">{product.name}</h1>

          <div className="mt-2 flex items-center gap-2">
            <Stars rating={product.rating} size="text-base" />
            <span className="text-sm text-stone-500">
              {product.rating ? `${product.rating} · ${product.rating_count} review(s)` : "No reviews yet"}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-stone-900">{npr(product.price)}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-stone-400 line-through">{npr(product.compare_price)}</span>
                <span className="badge bg-red-100 text-red-600">-{discount}%</span>
              </>
            )}
          </div>

          <div className="mt-3 text-sm">
            {product.stock > 0 ? (
              <span className="badge bg-green-100 text-green-700">
                In stock ({product.stock} available)
              </span>
            ) : (
              <span className="badge bg-red-100 text-red-700">Sold out</span>
            )}
          </div>

          <div className="card mt-5 p-4 text-sm">
            Sold by{" "}
            <Link href={`/vendors/${product.vendor_slug}`} className="font-semibold text-stone-900 hover:underline">
              {product.shop_name}
            </Link>{" "}
            · Cash on delivery
          </div>

          <div className="mt-5">
            <AddToCart product={product} />
          </div>

          {product.description && (
            <div className="mt-6">
              <h2 className="section-title">Description</h2>
              <p className="text-sm leading-relaxed whitespace-pre-line text-stone-600">
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* reviews */}
      <section className="mt-12">
        <h2 className="section-title">Reviews ({reviews.length})</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {reviews.length === 0 && (
              <div className="card p-6 text-sm text-stone-500">No reviews yet — be the first one.</div>
            )}
            {reviews.map((r) => (
              <div key={r.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-stone-800">{r.author_name}</span>
                  <span className="text-xs text-stone-400">{shortDate(r.created_at)}</span>
                </div>
                <div className="mt-1"><Stars rating={r.rating} /></div>
                <p className="mt-2 text-sm text-stone-600">{r.comment}</p>
              </div>
            ))}
          </div>

          <ReviewForm productId={product.id} />
        </div>
      </section>

      {/* related products */}
      <section className="mt-12">
        <h2 className="section-title">More in {product.category_name}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {related.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
