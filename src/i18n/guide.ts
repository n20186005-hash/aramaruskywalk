import zh from './guide/zh.json';
import en from './guide/en.json';
import ja from './guide/ja.json';
import ko from './guide/ko.json';

/**
 * 落地页深度内容包（天气、四季策略、人群方案、通用路线、访客设施、访客责任、历史沿革）。
 * 独立存放，避免与既有页面文案互相覆盖。
 */
export const guideCopy: Record<string, any> = { zh, en, ja, ko };
