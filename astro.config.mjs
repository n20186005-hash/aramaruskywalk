import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://aramaruskywalk.com',
  // 页面默认预渲染为静态资源；仅天气 API 路由（prerender = false）在 Worker 边缘按需执行。
  output: 'static',
  // 规范所有页面 URL 带末尾斜杠，避免 GSC 同时收录 /en 与 /en/ 等重复地址。
  trailingSlash: 'always',
  adapter: cloudflare({
    // 本地 `astro dev` 时启用 Cloudflare 运行时绑定（Cache API 等）
    platformProxy: { enabled: true },
    // 图片在构建期用 sharp 优化（Workers 运行时不支持 sharp）
    imageService: 'compile',
  }),
  i18n: {
    defaultLocale: 'ko',
    locales: ['zh', 'en', 'ja', 'ko'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
