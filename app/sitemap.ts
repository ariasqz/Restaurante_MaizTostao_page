import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// Next.js genera /sitemap.xml automáticamente a partir de este archivo
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://maiztostao.com.co',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
