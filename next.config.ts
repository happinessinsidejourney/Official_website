import type { NextConfig } from "next";

const securityHeaders = [
  // Other websites may not show ours inside theirs.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Browsers must not guess file types.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other websites only see our address, not the page a visitor came from.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never needs these.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Always https. Without includeSubDomains, because mail runs on another server.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    deviceSizes: [640, 828, 1200, 1600, 2048, 2880],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  experimental: {
    taint: true,
  },
};

export default nextConfig;
