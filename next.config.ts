import type { NextConfig } from "next";

function normalizeSiteUrl(raw?: string): string {
  if (!raw) return "";
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

// Prioridad del dominio público para metadataBase, og:image, sitemap y robots:
// 1. NEXT_PUBLIC_SITE_URL (si se define manualmente en Vercel)
// 2. VERCEL_PROJECT_PRODUCTION_URL (dominio de producción actual en Vercel; cambia solo al conectar un dominio propio)
// 3. Fallback explícito al dominio actual en Vercel (evita usar VERCEL_URL de previews protegidos)
const resolvedSiteUrl =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  "https://restaurant-model-one.vercel.app";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SITE_URL: resolvedSiteUrl,
  },
  // Garantiza que las etiquetas Open Graph siempre salgan en <head> para cualquier bot/red social
  htmlLimitedBots: /.*/,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
