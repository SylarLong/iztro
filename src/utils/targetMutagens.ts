import { getConfig } from '../astro/config';
import { heavenlyStems } from '../data';
import { HeavenlyStemKey, StarKey, kot } from '../i18n';

/** 翻译前的禄、权、科、忌目标，保留用户配置的顺序和重复项。 */
export const getTargetMutagens = (stem: HeavenlyStemKey): readonly StarKey[] =>
  getConfig().mutagens[stem] ?? heavenlyStems[stem].mutagen ?? [];

/** 按天干译名读取未翻译的四化目标，供宫位、运限查询和 Markdown 导出共用。 */
export const targets = (stem: string) => getTargetMutagens(kot<HeavenlyStemKey>(stem, 'Heavenly'));
