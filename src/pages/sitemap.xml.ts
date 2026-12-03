import type { APIRoute } from 'astro';
import { PROJECTS, getProjectProgress } from '../data/projects';
import { PUBLIC_TEAM } from '../data/team';

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://perekladatska-bratva.github.io';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);

  const entries: SitemapEntry[] = [
    { path: '/', lastmod: today, changefreq: 'daily', priority: '1.0' },
    { path: '/projects/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/team/', lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { path: '/support/', lastmod: today, changefreq: 'monthly', priority: '0.6' },
    { path: '/report/', lastmod: today, changefreq: 'monthly', priority: '0.5' },
  ];

  for (const project of PROJECTS) {
    const progress = getProjectProgress(project);
    entries.push({
      path: `/projects/${project.slug}/`,
      lastmod: progress.updatedAt || today,
      changefreq: project.status === 'in-progress' ? 'daily' : 'monthly',
      priority: '0.9',
    });
  }

  for (const member of PUBLIC_TEAM) {
    entries.push({
      path: `/team/${member.id}/`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.5',
    });
  }

  const urlsXml = entries
    .map((entry) => {
      const loc = `${origin}${base}${entry.path}`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : '',
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
