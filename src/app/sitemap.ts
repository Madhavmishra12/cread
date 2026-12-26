import type { MetadataRoute } from "next";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...products.map((p) => `/${p.slug}`), "/calculators", "/about", "/contact", "/privacy-policy", "/terms"];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}

export const dynamic = "force-static";
