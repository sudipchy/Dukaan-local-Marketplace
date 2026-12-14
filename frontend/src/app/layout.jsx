import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata = {
  title: "Dukaan — Shop Local Nepal",
  description:
    "Multi-vendor local marketplace: electronics, fashion and home goods from shops in Kathmandu, Pokhara and beyond. Cash on delivery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="min-h-[70vh] pb-16">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
