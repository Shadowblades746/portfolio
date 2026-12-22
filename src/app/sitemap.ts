import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://emadriyaz.com",
      lastModified: new Date(),
    },
  ];
}