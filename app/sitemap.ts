import { MetadataRoute } from 'next';
import { servicesData } from 'src/data/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://affordableservicesolutions.com';

  // Core pages mapping
  const coreRoutes = [
    '',
    '/about',
    '/services',
    '/financing',
    '/service-areas',
    '/reviews',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // All 15 dynamic SEO service pages mapping
  const serviceRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...coreRoutes, ...serviceRoutes];
}
