import { notFound } from "next/navigation";
import { apiGet } from "@/lib/api-server";
import ProductCard from "@/components/product-card";

export const dynamic = "force-dynamic";

// A vendor's shop page: header + all their active products.
export default async function VendorPage({ params }) {
  const { slug } = await params;

  // one request brings the shop header and all of its active products
  const data = await apiGet(`/api/vendors/${encodeURIComponent(slug)}`);
  if (!data) notFound();
  const { vendor, products } = data;

  return (
    <div className="container-page mt-6">
      <div className="card flex flex-wrap items-center gap-4 p-6">
        {vendor.logo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={vendor.logo_url} alt={vendor.shop_name} className="h-16 w-16 rounded-full bg-stone-100 object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400 text-2xl font-bold">
            {vendor.shop_name.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-stone-900">{vendor.shop_name}</h1>
          <p className="text-sm text-stone-500">
            {vendor.city} {vendor.phone && `· ${vendor.phone}`}
          </p>
          {vendor.description && (
            <p className="mt-2 max-w-xl text-sm text-stone-600">{vendor.description}</p>
          )}
        </div>
        <div className="badge bg-yellow-100 text-yellow-800">{products.length} product(s)</div>
      </div>

      {products.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-stone-500">This shop has no products yet.</div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
