import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://lush-software-black.vercel.app/',
      lastModified: new Date('2026-12-04T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
