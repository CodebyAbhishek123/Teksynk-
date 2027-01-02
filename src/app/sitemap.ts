import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/products",
    "/products/teksynk-crm",
    "/products/teksynk-hrms",
    "/products/tekchat",
    "/products/tekmeet",
    "/solutions",
    "/process",
    "/contact",
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") ? 0.9 : 0.8,
  }));
}
