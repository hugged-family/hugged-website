import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://hugged.in",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://hugged.in/about",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://hugged.in/contact",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
