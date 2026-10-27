import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // React Compiler memoizes components automatically → fewer re-renders on weak devices.
  reactCompiler: true,
  poweredByHeader: false,

  images: {
    // Modern formats first: AVIF is ~30% smaller than WebP on supporting browsers.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600],
    qualities: [75, 80],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  experimental: {
    // Tree-shake icon imports so only the icons we use end up in the bundle.
    optimizePackageImports: ["lucide-react"],
  },

  turbopack: {
    rules: {
      "*.css": {
        // Tailwind processes global CSS only; feature *.module.css files stay plain CSS Modules.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Files in /public are served with `max-age=0, must-revalidate` by default; the grain textures never change.
      ...["grain-dark.png", "grain-light.png"].map((file) => ({
        source: `/${file}`,
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      })),
      {
        source: "/cv/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
