import { nearbyPlaces } from '../data/nearby';
import type { APIRoute } from 'astro';
import { languagesList, htmlLangAttr } from '../i18n/ui';
import { attraction } from '../config/attraction';

const routes = ['', 'ara-falls', 'nearby', ...nearbyPlaces.map(place => `nearby/${place.slug}`)];
const urlFor = (lang: string, path: string) =>
  `${attraction.baseUrl}/${lang}${path ? `/${path}` : ''}/`;

export const GET: APIRoute = () => {
  const entries = routes.flatMap((path) =>
    languagesList.map((lang) => {
      // hreflang 值与页面 <html lang> / 页面内 hreflang 保持一致（zh -> zh-CN）
      const alternates = [
        ...languagesList.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${htmlLangAttr(alt)}" href="${urlFor(alt, path)}" />`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor('ko', path)}" />`,
      ].join('\n');

      return [
        '  <url>',
        `    <loc>${urlFor(lang, path)}</loc>`,
        alternates,
        '  </url>',
      ].join('\n');
    }),
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
