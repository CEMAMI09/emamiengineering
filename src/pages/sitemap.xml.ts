import type { APIRoute } from 'astro';
import { site } from '../lib/site';
import { projects } from '../lib/work';

export const GET: APIRoute = () => {
  const urls = site.origin
    ? ['/', '/contact/', '/work/', ...projects.map(({ slug }) => `/work/${slug}/`)]
      .map((path) => `  <url><loc>${new URL(path, site.origin).href}</loc></url>`)
    : [];
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>'].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
