import { MetadataRoute } from "next";
import { getAllTopicsForNavigation } from "@/app/api/server-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://byteprep.dev";
  const baseUrl = siteUrl;

  // Get all topics
  const allTopics = getAllTopicsForNavigation();

  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  // Add all topic pages
  allTopics.forEach((topic) => {
    routes.push({
      url: `${baseUrl}${topic.canonicalLink}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  return routes;
}

