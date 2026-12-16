import { projects } from '../data/site.js';

const paths = ['/', '/projects', '/about', '/contact', ...projects.map((p) => `/projects/${p.slug}`)];

export function GET({ site }) {
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path === '/' ? path : `${path}/`, site).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
