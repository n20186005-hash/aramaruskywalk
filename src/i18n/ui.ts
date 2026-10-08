import zh from './zh.json';
import en from './en.json';
import ja from './ja.json';
import ko from './ko.json';
import entity from './entity.json';
import { guideCopy } from './guide';

export const defaultLang = 'ko';
export const languagesList = ['zh', 'en', 'ja', 'ko'] as const;

/** 语言切换器显示用的短标签（默认语言为 ko） */
export const languages: Record<string, string> = {
  zh: '中',
  en: 'en',
  ja: 'jp',
  ko: 'ko',
};

/** 语言切换器的无障碍标签 */
export const languageNames: Record<string, string> = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
};

const ui: Record<string, any> = { zh, en, ja, ko };

/**
 * 单景点实体语义文案（About / Location / Landmarks / History、图片来源、资料来源等）。
 * 独立成 entity.json，避免与既有页面文案互相覆盖。
 */
export const entityCopy: Record<string, any> = entity as any;

function isPlainObject(v: unknown): v is Record<string, any> {
  return v != null && typeof v === 'object' && !Array.isArray(v);
}

function deepMerge<T>(base: T, override: any): T {
  if (override === undefined) return base;
  if (Array.isArray(base)) return (override ?? base) as T;
  if (!isPlainObject(base) || !isPlainObject(override)) return (override ?? base) as T;

  const out: Record<string, any> = { ...(base as any) };
  for (const key of Object.keys(override)) {
    const b = (base as any)[key];
    const o = override[key];
    out[key] = deepMerge(b, o);
  }
  return out as T;
}

export function getLangFromUrl(url: URL): string {
  const seg = url.pathname.split('/').filter(Boolean);
  const lang = seg[0];
  return (languagesList as readonly string[]).includes(lang) ? lang : defaultLang;
}

export function getI18n(url: URL) {
  const lang = getLangFromUrl(url);
  // 内容合并基准始终使用最完整的 zh.json；各语言文件现已全部完整，
  // 统一以 zh 为基准做合并（deepMerge(zh, lang) 会由各语言自身的值覆盖），
  // 避免访问默认语言时错误地回退到中文基准。
  const base = ui.zh;
  const merged = deepMerge(base, ui[lang] ?? {});
  // 实体语义文案与深度内容包各自独立挂载，供新增组件使用
  const messages = deepMerge(merged, {
    entity: entityCopy[lang] ?? entityCopy.en,
    guide: guideCopy[lang] ?? guideCopy.en,
  });
  const t = (key: string): string => {
    const found = key
      .split('.')
      .reduce<any>((o, i) => (o == null ? undefined : o[i]), messages);
    return found ?? '';
  };
  return { lang, messages, t };
}

export function buildAlternates(path = ''): Record<string, string> {
  const base = 'https://aramaruskywalk.com';
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  const mk = (l: string) => `${base}/${l}${clean ? '/' + clean : ''}/`;
  return {
    zh: mk('zh'),
    en: mk('en'),
    ja: mk('ja'),
    ko: mk('ko'),
    xDefault: mk('ko'),
  };
}

export function htmlLangAttr(lang: string): string {
  if (lang === 'zh') return 'zh-CN';
  return lang;
}
