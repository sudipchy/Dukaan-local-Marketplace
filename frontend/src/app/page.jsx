import Link from "next/link";
import { apiGet } from "@/lib/api-server";
import ProductCard from "@/components/product-card";

// Home page reads the database on every request (demo shop, cheap queries).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [catData, vendorData, bestData, newData] = await Promise.all([
    apiGet("/api/categories"),
    apiGet("/api/vendors?limit=6"),
    apiGet("/api/products?sort=likes&limit=8"),
    apiGet("/api/products?sort=newest&limit=4"),
  ]);
  const categories = catData.categories;
  const vendors = vendorData.vendors;
  const bestSellers = bestData.products;
  const newArrivals = newData.products;

  return (
    <div className="container-page">
      {/* hero */}
      <section className="card mt-4 overflow-hidden">
        <div className="relative h-72 md:h-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/storage/banners/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-transparent" />
          <div className="relative flex h-full flex-col justify-center px-6 md:px-10">
            <h1 className="max-w-lg text-3xl font-extrabold text-white md:text-4xl">
              Shop local, Nepal.
            </h1>
            <p className="mt-2 max-w-md text-stone-200">
              Electronics, fashion and home goods from trusted shops in Kathmandu,
              Pokhara and beyond. Cash on delivery.
            </p>
            <div className="mt-5">
              <Link href="/products" className="btn-yellow">Browse products</Link>
            </div>
          </div>
        </div>
      </section>

      {/* categories */}
      <section className="mt-8">
        <h2 className="section-title">Shop by category</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link key={c.id} href={`/products?category=${c.slug}`} className="chip">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* promo banners */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {["banner-1.png", "banner-2.png"].map((b, i) => (
          <Link key={b} href="/products" className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/storage/banners/${b}`}
              alt={i === 0 ? "Festival offers" : "Best sellers"}
              className="h-40 w-full object-cover md:h-48"
            />
          </Link>
        ))}
      </section>

      {/* best sellers */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="section-title">Best sellers</h2>
          <Link href="/products" className="text-sm font-semibold text-stone-500 hover:text-stone-900">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* new arrivals */}
      <section className="mt-10">
        <h2 className="section-title">New arrivals</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* shops */}
      <section className="mt-10">
        <h2 className="section-title">Featured shops</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {vendors.map((v) => (
            <Link key={v.id} href={`/vendors/${v.slug}`} className="card flex items-center gap-3 p-4 hover:border-yellow-400">
              {v.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.logo_url} alt={v.shop_name} className="h-12 w-12 rounded-full bg-stone-100 object-cover" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 font-bold">
                  {v.shop_name.charAt(0)}
                </div>
              )}
              <div>
                <div className="font-semibold text-stone-900">{v.shop_name}</div>
                <div className="text-sm text-stone-500">{v.city}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
