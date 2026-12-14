import type { Astrolabe, FlankingPalaces, HoroscopeItem, MarkdownOptions, SurroundedPalaces } from '../../data/types';
import type { IFunctionalPalace } from '../../astro/FunctionalPalace';
import type { IFunctionalStar } from '../../star/FunctionalStar';
import { t } from '../../i18n';
import { birthAttributes, birthTargets, registerBirth } from './mutagen';
import { flyingSection } from './flying';
import { escapeText, renderer, Renderer, sections } from './helpers';

// 直接从 palaces 数组取出宫位时也可导出飞化，不改变查询方法的关联状态。
const starPalaces = new WeakMap<IFunctionalStar, IFunctionalPalace>();
const owners = new WeakMap<IFunctionalPalace, Astrolabe>();
export const registerPalaces = (chart: Astrolabe) => {
  const keys = birthTargets(chart);
  chart.palaces.forEach((currentPalace) => {
    owners.set(currentPalace, chart);
    for (const stars of [currentPalace.majorStars, currentPalace.minorStars, currentPalace.adjectiveStars]) {
      stars.forEach((itemStar) => {
        starPalaces.set(itemStar, currentPalace);
        registerBirth(itemStar, keys);
      });
    }
  });
};

const transitPalaces = new WeakMap<IFunctionalStar, { palaceName: string; scope: string }>();
export const registerTransitStars = <T extends HoroscopeItem>(item: T): T => {
  item.stars?.forEach((stars, index) =>
    stars.forEach((itemStar) =>
      transitPalaces.set(itemStar, { palaceName: item.palaceNames[index], scope: item.name }),
    ),
  );

  return item;
};

export const formatStar = (itemStar: IFunctionalStar, options: MarkdownOptions = {}) => {
  const { labels, list, palace, stemBranch, parens, star, separator } = renderer();
  const currentPalace = itemStar.palace() ?? starPalaces.get(itemStar);
  const transit = transitPalaces.get(itemStar);
  const type =
    itemStar.type === 'lucun' || itemStar.type === 'tianma' ? t<string>(itemStar.type + 'Min') : labels[itemStar.type];
  return sections(
    '# ' + (options.compact ? star(itemStar) : escapeText(itemStar.name)),
    list(
      [
        [labels.type, escapeText(type)],
        [labels.scope, itemStar.scope === 'origin' ? labels.origin : transit?.scope ?? t(itemStar.scope)],
        [
          labels.palace,
          transit
            ? palace(transit.palaceName)
            : currentPalace
            ? palace(currentPalace.name) + parens(stemBranch(currentPalace))
            : '',
        ],
        [labels.brightness, !options.compact && itemStar.brightness ? escapeText(itemStar.brightness) : ''],
        [
          labels.birth,
          !options.compact && itemStar.scope === 'origin'
            ? birthAttributes(itemStar)
                .map((value) => labels.transform + escapeText(value))
                .join(separator) || labels.none
            : '',
        ],
      ],
      options.compact,
    ),
  );
};

export const palaceSection = (
  currentPalace: IFunctionalPalace,
  options: MarkdownOptions,
  format: Renderer,
  depth: number,
  role = '',
) => {
  const { labels, separator, colon, palace, parens, stemBranch, star, list } = format;
  const { compact } = options;
  const title =
    (role ? role + colon : '') +
    palace(currentPalace.name) +
    parens(stemBranch(currentPalace)) +
    (currentPalace.isBodyPalace ? ' [' + palace(t('bodyPalace')) + ']' : '') +
    (currentPalace.isOriginalPalace ? ' [' + palace(t('originalPalace')) + ']' : '');
  const inline = compact && depth > 1;
  const details = list(
    [
      [labels.major, currentPalace.majorStars.map(star).join(separator) || labels.empty],
      [labels.minor, currentPalace.minorStars.map(star).join(separator) || labels.none],
      [labels.adjective, compact ? '' : currentPalace.adjectiveStars.map(star).join(separator) || labels.none],
      [labels.changsheng, compact ? '' : escapeText(currentPalace.changsheng12)],
      [labels.boshi, compact ? '' : escapeText(currentPalace.boshi12)],
      [labels.jiangqian, compact ? '' : escapeText(currentPalace.jiangqian12)],
      [labels.suiqian, compact ? '' : escapeText(currentPalace.suiqian12)],
      [t('decadal'), currentPalace.decadal.range.join('~') + labels.years],
      [t('turn'), compact ? '' : currentPalace.ages.join(separator) + labels.years],
    ],
    compact,
    inline,
  );
  const heading = '#'.repeat(depth) + ' ' + title;
  if (inline) return '- ' + title + colon + details;
  return sections(heading, details);
};

const formatGroup = (
  format: Renderer,
  options: MarkdownOptions,
  title: string,
  entries: [IFunctionalPalace, string][],
) => {
  const first = entries[0][0];
  const details = entries.map(([currentPalace, role]) =>
    palaceSection(currentPalace, options, format, title ? 2 : 1, role),
  );
  return sections(
    title && '# ' + title,
    details.join(options.compact ? '\n' : '\n\n'),
    options.includeFlyingMutagens
      ? flyingSection(
          format,
          owners.get(first) ?? first.astrolabe(),
          entries.map(([currentPalace]) => currentPalace),
        )
      : '',
  );
};

export const formatPalace = (currentPalace: IFunctionalPalace, options: MarkdownOptions = {}) =>
  formatGroup(renderer(), options, '', [[currentPalace, '']]);

export const formatSurpalaces = (group: SurroundedPalaces, options: MarkdownOptions = {}) => {
  const format = renderer();
  return formatGroup(format, options, format.labels.surrounded, [
    [group.target, format.labels.target],
    [group.opposite, format.labels.opposite],
    [group.wealth, format.labels.trine],
    [group.career, format.labels.trine],
  ]);
};

export const formatFlankingPalaces = (group: FlankingPalaces, options: MarkdownOptions = {}) => {
  const format = renderer();
  return formatGroup(format, options, format.labels.flanking, [
    [group.previous, format.labels.previous],
    [group.next, format.labels.next],
  ]);
};
