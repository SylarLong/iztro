import { MUTAGEN } from '../../data';
import type { Astrolabe, Star } from '../../data/types';
import { StarKey, t } from '../../i18n';
import { natalStarKey } from '../../star/natalStar';
import { targets } from '../targetMutagens';

const birthChanges = new WeakMap<Star, string[]>();

export const birthAttributes = (star: Star) => birthChanges.get(star) ?? (star.mutagen ? [star.mutagen] : []);

export const birthTargets = (chart: Astrolabe) => targets(chart.rawDates.chineseDate.yearly[0]);

// 仅供展示，不能给原星曜补写 mutagen，否则会改变 JSON 和查询结果。
export const registerBirth = (star: Star, keys: readonly StarKey[]) => {
  const key = natalStarKey(star);
  birthChanges.set(
    star,
    MUTAGEN.filter((_, index) => keys[index] === key).map((value) => t<string>(value)),
  );
};
