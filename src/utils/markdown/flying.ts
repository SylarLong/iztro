import type { Astrolabe, Horoscope, HoroscopeScope, Palace } from '../../data/types';
import { t } from '../../i18n';
import { escapeText, Renderer, sections } from './helpers';
import { starLocations } from '../../star/natalStar';
import { targets } from '../targetMutagens';

// 与章节顺序无关。小限和流年并列，上层从近到远排列，最后再附本命。
const parents: Record<HoroscopeScope, HoroscopeScope[]> = {
  decadal: [],
  age: ['decadal'],
  yearly: ['decadal'],
  monthly: ['yearly', 'decadal'],
  daily: ['monthly', 'yearly', 'decadal'],
  hourly: ['daily', 'monthly', 'yearly', 'decadal'],
};

export const fromSoul = <T extends Palace>(palaces: T[], start: number) =>
  [...palaces].sort((a, b) => ((start - a.index + 12) % 12) - ((start - b.index + 12) % 12));

const overlay = (horoscope: Horoscope, scope: HoroscopeScope, target: Palace, format: Renderer) => {
  const layers = parents[scope].map((key) => {
    const item = horoscope[key];
    return (
      escapeText(item.name) +
      format.space +
      (item.index < 0 ? format.labels.unresolved : format.palace(item.palaceNames[target.index]))
    );
  });
  layers.push(format.labels.origin + format.space + format.palace(target.name));
  const text = format.labels.overlay + layers.join(format.separator);
  return format.wide ? '【' + text + '】' : ' 〔' + text + '〕';
};

export const flyingSection = (
  format: Renderer,
  chart: Astrolabe | undefined,
  natal: Palace[],
  horoscope?: Horoscope,
  scopes: HoroscopeScope[] = [],
) => {
  const index = starLocations(chart?.palaces ?? []);
  const { labels, palace, parens } = format;

  // 宫干固定在地支上。各层只改变宫名，落宫和叠宫一律用目标星的地支索引。
  const layer = (sources: Palace[], scope?: HoroscopeScope) => {
    const item = scope && horoscope?.[scope];
    const heading = '### ' + (item ? escapeText(item.name) : labels.origin);
    if (item && item.index < 0) return sections(heading, labels.unresolved);
    const name = (currentPalace: Palace) => palace(item ? item.palaceNames[currentPalace.index] : currentPalace.name);
    const lines = sources.map((source) => {
      const keys = targets(source.heavenlyStem);
      return format.names
        .map((change, i) => {
          const key = keys[i];
          const star = key ? escapeText(t<string>(key)) : labels.unresolved;
          const target = key && index.get(key);
          const action =
            target?.index === source.index
              ? labels.selfChange(name(source), change)
              : labels.flyTo(name(source), change, target ? name(target) : labels.unresolved);
          const extra = target && scope && horoscope ? overlay(horoscope, scope, target, format) : '';
          return '- ' + action + parens(star) + extra;
        })
        .join('\n');
    });
    return sections(heading, lines.join('\n'));
  };

  if (!natal.length && !scopes.length) return '';
  return sections(
    '## ' + labels.flying,
    natal.length ? layer(natal) : '',
    ...(chart && horoscope ? scopes.map((scope) => layer(fromSoul(chart.palaces, horoscope[scope].index), scope)) : []),
  );
};
