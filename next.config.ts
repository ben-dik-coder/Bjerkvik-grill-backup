import type { NextConfig } from "next";
import path from "node:path";

/**
 * `npm run dev` setter `NEXT_DEV_CACHE=1` → output i `.next-dev`
 * `next build` / `next start` uten den variabelen → `.next`
 * Da skriver ikke dev og build til samme mappe (færre ENOENT / 500).
 *
 * Vi setter ikke `allowedDevOrigins`: Next.js bruker da kun «warn» for kryss-origin mot `/_next/*`
 * i dev og blokkerer ikke chunk-henting. Med eksplisitt `allowedDevOrigins` blir modus «block» og
 * siden kan henge i lasting (innebygd nettleser, LAN, localhost vs 127.0.0.1).
 */
const nextConfig: NextConfig = {
  /** Unngår at Next henter workspace-root fra tilfeldig package-lock langt opp i mapper */
  outputFileTracingRoot: path.resolve(process.cwd()),
  distDir: process.env.NEXT_DEV_CACHE === "1" ? ".next-dev" : ".next",
  /** Skjul Next-indikator / mindre dev-UI — bedre for kundedemo også i dev */
  devIndicators: false,
  async redirects() {
    return [
      { source: "/menu", destination: "/meny", permanent: true },
      { source: "/menu/:path*", destination: "/meny/:path*", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
        pathname: "/api/**",
      },
    ],
  },
};

export default nextConfig;
