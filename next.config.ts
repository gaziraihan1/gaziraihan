/** @type {import('next').NextConfig} */
const path = require('path');
const nextConfig = {
  turbopack : {
    root: path.resolve(__dirname),
  },
  allowedDevOrigins: ["192.168.1.104", "192.168.1.102"],
  images: {
    localPatterns: [
      { pathname: "**", search: "" },
      {
        pathname: "/portfolio-image-for-gaziraihan.png",
        search: "?v=7816ab0",
      },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "your-cdn.com" },
      { protocol: "https", hostname: "**" }, // ✅ '**' for wildcard, not '*'
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 64, 96, 128, 256, 384],
  },
  compress: true,
  reactStrictMode: true,
  // ✅ Catch type errors and lint errors at build time
  typescript: {
    ignoreBuildErrors: false,
  },
  // Optimize production builds
  productionBrowserSourceMaps: false,
  // Headers for better caching and performance
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|webp|avif)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Add security and performance headers
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
        ],
      },
    ];
  },
  // Redirects for better performance
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;