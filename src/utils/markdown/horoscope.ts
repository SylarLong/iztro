import type { IFunctionalHoroscope } from '../../astro/FunctionalHoroscope';
import type { HoroscopeMarkdownOptions, HoroscopeScope } from '../../data/types';
import { t } from '../../i18n';
import { escapeText, renderer, Renderer, sections, table } from './helpers';
import type { LunarDate } from 'lunar-lite/lib/types';
import { formatLunarDate } from '../date';
import { flyingSection } from './flying';
import { formatAstrolabe, natalPalaces } from './astrolabe';

const order: HoroscopeScope[] = ['decadal', 'age', 'yearly', 'monthly', 'daily', 'hourly'];

const period = (
  horoscope: IFunctionalHoroscope,
  scope: HoroscopeScope,
  options: HoroscopeMarkdownOptions,
  format: Renderer,
) => {
  const item = horoscope[scope];
  const { labels, space, palace, parens, stemBranch, list, separator, star } = format;
  const { compact } = options;
  const name = escapeText(item.name);
  const target = horoscope.astrolabe.palaces[item.index];
  const heading = '## ' + name;
  if (!target) return sections(heading, labels.unresolved);
  const details = list(
    [
      [labels.stemBranch, stemBranch(item)],
      [
        scope === 'age' ? labels.palace : palace(t('soulPalace')),
        escapeText(target.earthlyBranch) + parens(labels.origin + space + palace(target.name)),
      ],
    ],
    compact,
  );
  // 运限天干四化保留在本层概览中，与十二宫的宫干飞化分开。
  const changes = format.names.map((change, i): [string, string] => [
    name + space + change,
    item.mutagen[i] ? escapeText(item.mutagen[i]) : labels.unresolved,
  ]);
  const summary = sections(heading, details, list(changes, compact));
  if (compact) return summary;

  const yearly = scope === 'yearly' ? horoscope.yearly.yearlyDecStar : undefined;
  const columns = [labels.branch, labels.origin, name];
  if (item.stars) columns.push(labels.transit);
  if (yearly) columns.push(labels.jiangqian, labels.suiqian);
  const rows = horoscope.astrolabe.palaces.map((currentPalace) => {
    const i = currentPalace.index;
    const row = [escapeText(currentPalace.earthlyBranch), palace(currentPalace.name), palace(item.palaceNames[i])];
    if (item.stars) row.push(item.stars[i]?.map(star).join(separator) || '—');
    if (yearly) row.push(escapeText(yearly.jiangqian12[i]), escapeText(yearly.suiqian12[i]));
    return row;
  });
  return sections(summary, table(columns, rows));
};

// 精简模式横向对齐各层宫位，共用一组地支和本命宫名，仅在有流曜时附上星名。
const compactTable = (horoscope: IFunctionalHoroscope, scopes: HoroscopeScope[], format: Renderer) => {
  const items = scopes.map((scope) => horoscope[scope]).filter((item) => item.index >= 0);
  if (!items.length) return '';
  const header = [
    format.labels.branch,
    format.labels.origin,
    ...items.map((item) => escapeText(item.name) + (item.stars ? format.parens(format.labels.transit) : '')),
  ];
  return table(
    header,
    horoscope.astrolabe.palaces.map((currentPalace) => [
      escapeText(currentPalace.earthlyBranch),
      format.palace(currentPalace.name),
      ...items.map((item) => {
        const stars = item.stars?.[currentPalace.index]?.map(format.star).join(format.separator);
        return format.palace(item.palaceNames[currentPalace.index]) + (stars ? format.parens(stars) : '');
      }),
    ]),
  );
};

export const formatHoroscope = (
  horoscope: IFunctionalHoroscope,
  options: HoroscopeMarkdownOptions = {},
  lunarDate?: LunarDate,
) => {
  const format = renderer();
  const { labels, list } = format;
  const info = list(
    [
      [labels.solar, escapeText(horoscope.solarDate)],
      [labels.lunar, format.lunar(lunarDate ? formatLunarDate(lunarDate) : horoscope.lunarDate)],
      [labels.age, String(horoscope.age.nominalAge)],
    ],
    options.compact,
  );
  const selected = order.filter((key) => !options.scopes || options.scopes.includes(key));
  return sections(
    options.includeAstrolabe ? formatAstrolabe(horoscope.astrolabe, { ...options, includeFlyingMutagens: false }) : '',
    '# ' + labels.periods,
    info,
    options.compact ? compactTable(horoscope, selected, format) : '',
    ...selected.map((key) => period(horoscope, key, options, format)),
    options.includeFlyingMutagens
      ? flyingSection(
          format,
          horoscope.astrolabe,
          options.includeAstrolabe ? natalPalaces(horoscope.astrolabe) : [],
          horoscope,
          selected,
        )
      : '',
  );
};
