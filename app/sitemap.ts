import { MetadataRoute } from 'next';
import { getInfractions, getDepartements, getGuides } from '@/lib/permis';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

const SITEMAP_LAST_MODIFIED = new Date('2026-12-06T00:00:00Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const infractions = getInfractions();
  const departements = getDepartements();
  const guides = getGuides();

  const now = SITEMAP_LAST_MODIFIED;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: absoluteUrl('/infractions'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  const infractionRoutes: MetadataRoute.Sitemap = infractions.map((i) => ({
    url: absoluteUrl(`/infraction/${i.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const departementRoutes: MetadataRoute.Sitemap = departements.map((d) => ({
    url: absoluteUrl(`/stage/${d.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((g) => ({
    url: absoluteUrl(`/guide/${g.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...infractionRoutes,
    ...departementRoutes,
    ...guideRoutes,
  ];
}
