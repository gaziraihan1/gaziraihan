/** @type {import('next').NextConfig} */
const path = require('path');
const nextConfig = {
  turbopack : {
    root: path.resolve(__dirname),
  },
  allowedDevOrigins: ["192.168.1.104", "192.168.1.102"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "your-cdn.com" },
      { protocol: "https", hostname: "**" }, // ✅ '**' for wildcard, not '*'
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 64, 96, 128, 256, 384],
  },
  compress: true,
  reactStrictMode: true,
  // ✅ Catch type errors and lint errors at build time
  typescript: {
    ignoreBuildErrors: false,
  },
};

module.exports = nextConfig;