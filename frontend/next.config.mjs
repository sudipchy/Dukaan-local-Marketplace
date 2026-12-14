/** @type {import('next').NextConfig} */

// Where the backend service (REST API + storage) is running.
// Same default everywhere: docker-compose overrides it with http://backend:3001.
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3001";

const nextConfig = {
  // All backend work lives in the separate backend/ service.
  // The frontend simply proxies /api and /storage to it, so the browser
  // keeps using same-origin URLs like /api/products and /storage/...
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` },
      { source: "/storage/:path*", destination: `${BACKEND_URL}/storage/:path*` },
    ];
  },
};

export default nextConfig;
