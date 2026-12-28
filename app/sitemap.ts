import type { MetadataRoute } from "next";
import {
  HERO_IMAGE,
  PROJECT_GALLERY,
  SERVICE_DISCIPLINES,
  SITE_URL,
} from "../src/data/businessData";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = [
    `${SITE_URL}${HERO_IMAGE.src}`,
    ...SERVICE_DISCIPLINES.map((discipline) => `${SITE_URL}${discipline.imagePath}`),
    ...PROJECT_GALLERY.map((project) => `${SITE_URL}${project.imagePath}`),
  ];

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
