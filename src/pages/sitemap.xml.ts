import type { APIRoute } from 'astro';
import { projects } from '../data/projects';

// Builds /sitemap.xml at build time, so Google can find every page.
const pages = ['/', '/work', '/stack', '/about', '/hiring', '/hiring/de', '/dashboard', '/contact', '/datenschutz'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://www.mirilkikani.com');
  const paths = [...pages, ...projects.filter((p) => p.caseStudy).map((p) => `/work/${p.slug}`)];
  const today = new Date().toISOString().slice(0, 10);

  const urls = paths
    .map((path) => {
      const loc = new URL(path, base).href;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
