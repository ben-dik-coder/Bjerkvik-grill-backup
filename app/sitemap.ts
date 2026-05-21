import type { MetadataRoute } from "next";

const BASE = "https://bjerkvik-grill.vercel.app";

/** Offentlige sider for kunder og søkemotorer. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/meny`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/meny/en`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/kontakt`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
