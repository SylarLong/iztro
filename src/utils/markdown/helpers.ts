import { getLanguage, t } from '../../i18n';
import { MUTAGEN } from '../../data';
import type { Language, Star } from '../../data/types';
import zhCN from '../../i18n/locales/zh-CN/markdown';
import zhTW from '../../i18n/locales/zh-TW/markdown';
import ja from '../../i18n/locales/ja-JP/markdown';
import ko from '../../i18n/locales/ko-KR/markdown';
import en from '../../i18n/locales/en-US/markdown';
import vi from '../../i18n/locales/vi-VN/markdown';

import { birthAttributes } from './mutagen';

// 独立于名称反查词库，避免标题与星曜、宫位同名时影响 kot()。
const localeLabels: Record<Language, typeof zhCN> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'ja-JP': ja,
  'ko-KR': ko,
  'en-US': en,
  'vi-VN': vi,
};

export const escapeText = (value: string) => value.replace(/[\r\n]+/g, ' ').replace(/[\\|`*_[\]<>]/g, '\\$&');
export const sections = (...parts: string[]) => parts.filter(Boolean).join('\n\n');
export const table = (header: string[], rows: string[][]) =>
  [header, header.map(() => '---'), ...rows].map((row) => '| ' + row.join(' | ') + ' |').join('\n');

export const renderer = () => {
  const language = getLanguage();
  const labels = localeLabels[language];
  const wide = language.startsWith('zh') || language === 'ja-JP';
  const lunar = (text: string) => {
    const prefix = language === 'en-US' ? 'Lunar ' : labels.lunar;
    return escapeText(text.startsWith(prefix) ? text.slice(prefix.length).trim() : text);
  };
  const separator = wide ? '、' : ', ';
  const colon = wide ? '：' : ': ';
  const space = wide || language === 'ko-KR' ? '' : ' ';
  const suffix = wide ? (language === 'zh-CN' ? '宫' : '宮') : language === 'ko-KR' ? '궁' : '';
  const palace = (name: string) => escapeText(name.endsWith(suffix) ? name : name + suffix);
  const parens = (text: string) => (wide ? '（' + text + '）' : ' (' + text + ')');
  const stemBranch = (item: { heavenlyStem: string; earthlyBranch: string }) =>
    escapeText(item.heavenlyStem + space + item.earthlyBranch);
  const names = MUTAGEN.map((key) => labels.transform + t<string>(key));
  const star = (item: Star) => {
    const attrs = [item.brightness, ...birthAttributes(item).map((value) => labels.transform + value)]
      .filter(Boolean)
      .join(wide ? '，' : ', ');
    return escapeText(item.name) + (attrs ? parens(escapeText(attrs)) : '');
  };
  const list = (entries: [string, string][], compact = false, inline = false) => {
    const lines = entries.filter(([, value]) => value).map(([key, value]) => key + colon + value);
    return lines.length ? (inline ? '' : '- ') + lines.join(compact ? ' ｜ ' : '\n- ') : '';
  };
  return { labels, separator, colon, space, palace, parens, stemBranch, names, star, list, wide, lunar };
};
export type Renderer = ReturnType<typeof renderer>;
