import { MetadataRoute } from 'next';
import { PROJECTS } from '@/lib/data/projects';
import { BUILDERS } from '@/lib/data/builders';
import { MICRO_MARKETS } from '@/lib/data/markets';
import { MAGAZINE_ISSUES } from '@/lib/data/magazine';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://nextmillion.in';

  const staticRoutes = [
    '',
    '/listings',
    '/score',
    '/leaderboard',
    '/builders',
    '/markets',
    '/magazine',
    '/tools',
    '/tools/compare',
    '/tools/appreciation-calculator',
    '/developers',
    '/sample-report',
    '/request-report',
    '/methodology',
    '/independence-policy',
    '/about',
    '/pricing',
    '/ask-the-founder',
    '/privacy',
    '/terms',
    '/disclaimer',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${baseUrl}/listings/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const builderRoutes = BUILDERS.map((b) => ({
    url: `${baseUrl}/builders/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const marketRoutes = MICRO_MARKETS.map((m) => ({
    url: `${baseUrl}/markets/${m.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const magazineRoutes = MAGAZINE_ISSUES.map((issue) => ({
    url: `${baseUrl}/magazine/${issue.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...builderRoutes,
    ...marketRoutes,
    ...magazineRoutes,
  ];
}
