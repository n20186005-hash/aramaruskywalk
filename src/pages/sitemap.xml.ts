import type { APIRoute } from 'astro';
import { languagesList, htmlLangAttr } from '../i18n/ui';
import { attraction } from '../config/attraction';

/** 需要进入 sitemap 的静态页面（与 /[lang] 路由一一对应） */
const ROUTES = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  { path: 'privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: 'terms-of-service', changefreq: 'yearly', priority: '0.3' },
  { path: 'cookie-settings', changefreq: 'yearly', priority: '0.2' },
];

const urlFor = (lang: string, path: string) =>
  `${attraction.baseUrl}/${lang}${path ? `/${path}` : ''}`;

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const entries = ROUTES.flatMap((route) =>
    languagesList.map((lang) => {
      // hreflang 值与页面 <html lang> / 页面内 hreflang 保持一致（zh -> zh-CN）
      const alternates = [
        ...languagesList.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${htmlLangAttr(alt)}" href="${urlFor(alt, route.path)}" />`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor('ko', route.path)}" />`,
      ].join('\n');

      return [
        '  <url>',
        `    <loc>${urlFor(lang, route.path)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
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
