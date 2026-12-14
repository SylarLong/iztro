import type { Palace, Star, StarType } from '../data/types';
import { StarKey, StarName, starKeyOf, t } from '../i18n';
import FunctionalStar from './FunctionalStar';

// 同一种语言中也有同名星曜。翻译前保存身份，不增加可序列化字段。
const identities = new WeakMap<Star, StarKey>();

/**
 * 读取本命星曜标识，独立创建的星曜沿用名称反查。
 *
 * @internal
 * @version 2.7.0
 * @param star 星曜实例
 * @returns 星曜内部标识
 */
export const natalStarKey = (star: Star) => identities.get(star) ?? starKeyOf(star.name);

/**
 * 明确的星名或别名按标识匹配，直接传入盘面同名译名时保留原来的匹配范围。
 *
 * @internal
 * @version 2.7.0
 * @param name 查询星名
 * @returns 星曜匹配函数
 */
export const matchesStar = (name: StarName) => {
  const key = starKeyOf(name);
  return (star: Star) => star.name === name || natalStarKey(star) === key;
};

/**
 * 以本命星曜标识索引当前宫位，重排或修改星曜后重新取值。
 *
 * @internal
 * @version 2.7.0
 * @param palaces 需要查询的宫位
 * @returns 星曜标识与所在宫位的映射
 */
export const starLocations = <T extends Palace>(palaces: T[]) => {
  const result = new Map<StarKey, T>();
  for (const palace of palaces) {
    for (const star of [...palace.majorStars, ...palace.minorStars, ...palace.adjectiveStars]) {
      result.set(natalStarKey(star), palace);
    }
  }
  return result;
};

/**
 * 创建本命星曜并记录翻译前的标识。
 *
 * @internal
 * @version 2.7.0
 * @param key 星曜标识
 * @param type 星曜类型
 * @param attributes 可选的亮度及生年四化
 * @returns 本命星曜实例
 */
export const natalStar = (key: StarKey, type: StarType, attributes?: Pick<Star, 'brightness' | 'mutagen'>) => {
  const star = new FunctionalStar({ name: t(key), type, scope: 'origin', ...attributes });
  identities.set(star, key);
  return star;
};
