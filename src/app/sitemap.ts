import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { hackathons } from '@/data/hackathons';
import { getSiteUrl } from '@/lib/site-url';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [
    { url: base, priority: 1 },
    ...projects.map((project) => ({ url: `${base}/work/${project.slug}`, priority: 0.7 })),
    ...hackathons.map((item) => ({ url: `${base}/hackathons/${item.slug}`, priority: 0.5 })),
  ];
}
