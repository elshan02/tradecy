import type { MetadataRoute } from "next";

const BASE_URL = "https://tradecy.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/kitchen", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/bathroom", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/basement", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/full-home", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/commercial", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/laundry", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/handyman", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/painting", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/decks-fences", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}