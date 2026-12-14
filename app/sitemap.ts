import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products, collections } from "@/lib/products";
import { posts } from "@/lib/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-10");
  const pages = [
    ["", 1],
    ["shop/", 0.9],
    ["collections/", 0.8],
    ["gift-sets/", 0.8],
    ["scent-finder/", 0.7],
    ["our-story/", 0.6],
    ["candle-care/", 0.6],
    ["journal/", 0.6],
    ["wholesale/", 0.5],
    ["faq/", 0.5],
    ["shipping-returns/", 0.4],
    ["contact/", 0.6],
    ["privacy/", 0.2],
    ["terms/", 0.2],
  ] as const;
  return [
    ...pages.map(([p, priority]) => ({ url: `${site.url}/${p}`, lastModified: now, changeFrequency: "monthly" as const, priority })),
    ...collections.map((c) => ({ url: `${site.url}/collections/${c.id}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${site.url}/shop/${p.slug}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${site.url}/journal/${p.slug}/`, lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
