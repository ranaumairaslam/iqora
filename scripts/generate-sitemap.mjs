import { writeFileSync } from 'fs';
import {
  MAIN_PAGE_ROUTES,
  SERVICES,
  CITIES,
  BLOG_POSTS,
  getServiceCityPath,
  getServiceMainPath,
  getAreaPath,
  getSpecialtyPath,
  SPECIALTY_ROUTE_PATHS,
} from '../src/data/siteData.js';

const BASE = 'https://iqoracleaningservices.com';

const extraStatic = [
  '/our-team',
  '/privacy-policy',
  '/terms-of-service',
  '/satisfaction-guarantee',
  '/cancellation-policy',
  '/accessibility-statement',
];

const routes = [
  ...Object.values(MAIN_PAGE_ROUTES),
  ...extraStatic,
  ...SERVICES.map((service) => getServiceMainPath(service.id)),
  ...SERVICES.flatMap((service) =>
    CITIES.map((city) => getServiceCityPath(service.id, city.slug))
  ),
  ...Object.keys(SPECIALTY_ROUTE_PATHS).map((id) => getSpecialtyPath(id)),
  ...CITIES.map((city) => getAreaPath(city.slug)),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
];

const unique = [
  ...new Set(routes.map((route) => (route === '/' ? '/' : route.replace(/\/$/, '')))),
];

const urls = unique
  .map((path) => {
    const loc = path === '/' ? `${BASE}/` : `${BASE}${path}/`;
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml, 'utf8');
console.log(`Wrote public/sitemap.xml with ${unique.length} URLs`);
