import type { MetadataRoute } from "next";
import { issues } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const issueRoutes: MetadataRoute.Sitemap = issues.map((issue) => ({
    url: `${site.url}/troubleshooting/${issue.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/troubleshooting`, changeFrequency: "monthly", priority: 0.9 },
    ...issueRoutes,
    { url: `${site.url}/printer-setup`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/faq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
