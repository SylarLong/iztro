import type { Astrolabe, MarkdownOptions } from '../../data/types';
import { t } from '../../i18n';
import { starLocations } from '../../star/natalStar';
import { birthTargets } from './mutagen';
import { flyingSection, fromSoul } from './flying';
import { escapeText, renderer, sections } from './helpers';
import { palaceSection } from './palace';

export const natalPalaces = (chart: Astrolabe) =>
  fromSoul(chart.palaces, chart.palaces.find((currentPalace) => currentPalace.name === t('soulPalace'))?.index ?? 0);

export const formatAstrolabe = (chart: Astrolabe, options: MarkdownOptions = {}) => {
  const format = renderer();
  const { labels, list, palace, parens, names } = format;
  const { compact, includeBirthInfo = true } = options;
  const info = list(
    [
      [labels.gender, escapeText(chart.gender)],
      [labels.solar, includeBirthInfo ? escapeText(chart.solarDate) : ''],
      [labels.lunar, includeBirthInfo && !compact ? format.lunar(chart.lunarDate) : ''],
      [
        labels.time,
        includeBirthInfo ? escapeText(chart.time) + (compact ? '' : parens(escapeText(chart.timeRange))) : '',
      ],
      [labels.pillars, includeBirthInfo ? escapeText(chart.chineseDate) : ''],
      [labels.element, escapeText(chart.fiveElementsClass)],
      [labels.zodiac, includeBirthInfo && !compact ? escapeText(chart.zodiac) : ''],
      [labels.sign, includeBirthInfo && !compact ? escapeText(chart.sign) : ''],
      [palace(t('soulPalace')), escapeText(chart.earthlyBranchOfSoulPalace)],
      [palace(t('bodyPalace')), escapeText(chart.earthlyBranchOfBodyPalace)],
      [labels.soul, escapeText(chart.soul)],
      [labels.body, escapeText(chart.body)],
    ],
    compact,
  );

  const keys = birthTargets(chart);
  const index = starLocations(chart.palaces);
  const birth = names.map((name, i): [string, string] => {
    const key = keys[i];
    if (!key) return [name, labels.unresolved];
    const target = index.get(key);
    return [name, escapeText(t<string>(key)) + parens(target ? palace(target.name) : labels.unresolved)];
  });
  const ordered = natalPalaces(chart);
  return sections(
    '# ' + labels.chart,
    compact ? '' : '## ' + labels.info,
    info,
    '## ' + labels.birth,
    list(birth, compact) || labels.none,
    '## ' + labels.palaces,
    ordered.map((currentPalace) => palaceSection(currentPalace, options, format, 3)).join(compact ? '\n' : '\n\n'),
    options.includeFlyingMutagens ? flyingSection(format, chart, ordered) : '',
  );
};
