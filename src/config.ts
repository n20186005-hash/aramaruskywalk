export const siteConfig = {
  name: 'AraMaru Skywalk',
  baseUrl: 'https://aramaruskywalk.com',
  slug: 'aramaru-skywalk',
  locales: ['zh', 'en', 'ja', 'ko'] as const,
};

export const ogLocale: Record<string, string> = {
  zh: 'zh_CN',
  en: 'en_US',
  ja: 'ja_JP',
  ko: 'ko_KR',
};
