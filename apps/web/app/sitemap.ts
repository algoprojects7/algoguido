import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://algoguido.com';

  const routes = [
    '',
    '/enterprise-ai-development',
    '/academic-project',
    '/industrial-training',
    '/blog/ai-and-robotics-2027-how-humanity-can-adapt',
    '/blog/future-of-ai-in-enterprise',
    '/blog/data-analytics-basic-need',
    '/blog/low-cost-lead-generation',
    '/blog/social-status-of-tomorrow',
    '/privacy-policy',
    '/terms-of-service',
    '/sitemap',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route.startsWith('/blog') ? 'weekly' : 'monthly',
    priority:
      route === ''
        ? 1.0
        : route === '/enterprise-ai-development' ||
            route === '/academic-project' ||
            route === '/industrial-training'
          ? 0.9
          : route.startsWith('/blog')
            ? 0.8
            : 0.5,
  }));
}
