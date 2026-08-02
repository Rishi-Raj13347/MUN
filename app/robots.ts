import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/guides/'],
    },
    sitemap: 'https://kpsmun.example.com/sitemap.xml',
  };
}
