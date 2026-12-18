import type { MetadataRoute } from "next";
import { site } from "@/lib/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { "pt-BR": `${site.url}/`, en: `${site.url}/en` };
  return [
    { url: `${site.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${site.url}/en`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
