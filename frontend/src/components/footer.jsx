import Link from "next/link";
import { apiGet } from "@/lib/api-server";

// Footer reads the shop settings from the database (edit them in the
// `settings` table — no code change needed). If the database is not
// reachable (e.g. during a build), sensible defaults are used.
export default async function Footer() {
  let settings = {
    shopName: "Dukaan",
    tagline: "Shop local, Nepal.",
    contactPhone: "+977-1-5970000",
    contactEmail: "support@dukaan.com.np",
    address: "Kathmandu, Nepal",
  };
  let cities = [];

  try {
    const data = await apiGet("/api/settings");
    settings = { ...settings, ...data.settings };
    cities = data.cities;
  } catch {
    // backend not reachable right now — keep the defaults above
  }

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="container-page grid gap-8 py-10 md:grid-cols-4">
        <div>
          <div className="text-xl font-extrabold text-white">{settings.shopName}</div>
          <p className="mt-2 text-sm leading-relaxed">
            {settings.tagline} Cash on delivery in all listed cities.
          </p>
        </div>

        <div>
          <div className="mb-2 font-semibold text-white">Cities</div>
          <ul className="space-y-1 text-sm">
            {cities.map((c) => (
              <li key={c.id}>
                <Link href={`/products?city=${c.id}`} className="hover:text-yellow-300">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-2 font-semibold text-white">Contact</div>
          <ul className="space-y-1 text-sm">
            <li>{settings.contactPhone}</li>
            <li>{settings.contactEmail}</li>
            <li>{settings.address}</li>
          </ul>
        </div>

        <div>
          <div className="mb-2 font-semibold text-white">Info</div>
          <ul className="space-y-1 text-sm">
            <li><Link href="/products" className="hover:text-yellow-300">All products</Link></li>
            <li><Link href="/cart" className="hover:text-yellow-300">Cart & checkout</Link></li>
            <li><Link href="/login" className="hover:text-yellow-300">Login / Register</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-400">
        © {new Date().getFullYear()} {settings.shopName} — demo shop built for learning.
      </div>
    </footer>
  );
}
