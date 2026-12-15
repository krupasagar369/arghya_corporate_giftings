import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://arghya.co/",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
