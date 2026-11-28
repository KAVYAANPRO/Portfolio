import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { getSiteUrl } from '@/lib/site-url';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [{ url: base, priority: 1 }, ...projects.map(project => ({ url: `${base}/work/${project.slug}`, priority: 0.7 }))];
}
