import Link from "next/link";
import { apiGet } from "@/lib/api-server";
import ProductCard from "@/components/product-card";

export const dynamic = "force-dynamic";

// Product listing with search / category / city / sort filters.
// The filters are a plain GET <form>, so no client-side JavaScript is needed.
export default async function ProductsPage({ searchParams }) {
  const sp = await searchParams;
  const filters = {
    q: sp.q || "",
    category: sp.category || "",
    city: sp.city || "",
    sort: sp.sort || "likes",
  };

  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.city) params.set("city", filters.city);
  params.set("sort", filters.sort);

  const [productData, catData, cityData] = await Promise.all([
    apiGet(`/api/products?${params.toString()}`),
    apiGet("/api/categories"),
    apiGet("/api/cities"),
  ]);
  const products = productData.products;
  const categories = catData.categories;
  const cities = cityData.cities;

  return (
    <div className="container-page mt-6">
      <h1 className="text-2xl font-bold text-stone-900">
        {filters.q ? `Search: “${filters.q}”` : "All products"}
      </h1>

      {/* filter bar */}
      <form className="card mt-4 grid gap-3 p-4 md:grid-cols-4">
        <div>
          <label className="label">Search</label>
          <input type="search" name="q" defaultValue={filters.q} placeholder="e.g. headphones" className="input" />
        </div>
        <div>
          <label className="label">City</label>
          <select name="city" defaultValue={filters.city} className="input">
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Sort by</label>
          <select name="sort" defaultValue={filters.sort} className="input">
            <option value="likes">Most popular</option>
            <option value="newest">Newest</option>
            <option value="price">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <div className="flex items-end">
          <button className="btn-dark w-full">Apply filters</button>
        </div>
        {/* keep the active category chip when re-applying the form */}
        {filters.category && <input type="hidden" name="category" value={filters.category} />}
      </form>

      {/* category chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/products" className={filters.category ? "chip" : "chip-active"}>All</Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/products?category=${c.slug}`}
            className={filters.category === c.slug ? "chip-active" : "chip"}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <p className="mt-4 text-sm text-stone-500">{products.length} product(s) found</p>

      {products.length === 0 ? (
        <div className="card mt-4 p-10 text-center text-stone-500">
          Nothing matches your filters. Try clearing the search.
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
