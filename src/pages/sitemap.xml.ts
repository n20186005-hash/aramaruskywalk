import type { APIRoute } from 'astro';
import { languagesList, htmlLangAttr } from '../i18n/ui';
import { attraction } from '../config/attraction';

/** 需要进入 sitemap 的静态页面（与 /[lang] 路由一一对应） */
const ROUTES = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  // 阿拉瀑布子页仅韩文 / 英文两个版本存在，故限定 langs
  { path: 'ara-falls', langs: ['ko', 'en'], changefreq: 'weekly', priority: '0.7' },
  { path: 'privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: 'terms-of-service', changefreq: 'yearly', priority: '0.3' },
  { path: 'cookie-settings', changefreq: 'yearly', priority: '0.2' },
];

const urlFor = (lang: string, path: string) =>
  `${attraction.baseUrl}/${lang}${path ? `/${path}` : ''}/`;

const langsFor = (route: { langs?: string[] }): string[] =>
  (route.langs ?? (languagesList as readonly string[])) as string[];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const entries = ROUTES.flatMap((route) =>
    langsFor(route).map((lang) => {
      // hreflang 值与页面 <html lang> / 页面内 hreflang 保持一致（zh -> zh-CN）
      const alternates = [
        ...langsFor(route).map(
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
