import type { LunarDate } from 'lunar-lite/lib/types';
import { registerContextClass } from './context';
import { Horoscope, Scope } from '../data/types';
import { Mutagen, MutagenKey, PalaceKey, PalaceName, StarName, kot, starKeyOf, t } from '../i18n';
import { IFunctionalAstrolabe } from './FunctionalAstrolabe';
import { IFunctionalSurpalaces } from './FunctionalSurpalaces';
import { IFunctionalPalace } from './FunctionalPalace';
import { mergeStars } from '../utils';
import { targets } from '../utils/targetMutagens';
import { starLocations } from '../star/natalStar';
import { MUTAGEN } from '../data';
import type { HoroscopeMarkdownOptions } from '../data/types/markdown';
import { formatHoroscope, registerTransitStars } from '../utils/markdown';
import { serialize } from '../utils/toJSON';

const _getHoroscopePalaceIndex = ($: IFunctionalHoroscope, scope: Scope, palaceName: PalaceName) => {
  if (scope === 'origin') {
    return $.astrolabe.palace(palaceName)?.index ?? -1;
  }

  const palaceKey = kot<PalaceKey>(palaceName, 'Palace');

  return $[scope].palaceNames.findIndex((name) => kot<PalaceKey>(name, 'Palace') === palaceKey);
};

export interface IFunctionalHoroscope extends Horoscope {
  astrolabe: IFunctionalAstrolabe;
  /**
   * 将功能运限转换为普通 JSON 对象
   *
   * @version 2.6.0
   */
  toJSON: () => Horoscope;

  /**
   * 默认导出全部运限，不附本命盘。筛选章节不影响飞化叠宫。
   *
   * @version 2.7.0
   *
   * @param options 【可选】Markdown 导出选项
   * @returns 使用生成时语言和配置的 Markdown 文本
   */
  toMarkdown: (options?: HoroscopeMarkdownOptions) => string;

  /**
   * 获取小限宫位
   *
   * @version v1.3.0
   *
   * @returns {IFunctionalPalace | undefined} 小限宫位
   */
  agePalace: () => IFunctionalPalace | undefined;

  /**
   * 获取运限宫位
   *
   * @version v1.3.0
   *
   * @param palaceName 宫位名称
   * @param scope 指定获取哪个运限的宫位
   * @returns {IFunctionalPalace | undefined} 指定宫位
   */
  palace: (palaceName: PalaceName, scope: Scope) => IFunctionalPalace | undefined;

  /**
   * 获取运限指定宫位的三方四正宫位
   *
   * @version v1.3.0
   *
   * @param palaceName 宫位名称
   * @param scope 指定获取哪个运限的宫位
   * @returns {IFunctionalSurpalaces | undefined} 指定宫位的三方四正
   */
  surroundPalaces: (palaceName: PalaceName, scope: Scope) => IFunctionalSurpalaces | undefined;

  /**
   * 判断在指定运限的宫位内是否包含流耀，需要全部包含才返回true
   *
   * @version v1.3.0
   *
   * @param palaceName 宫位名称
   * @param scope 指定获取哪个运限的宫位
   * @param horoscopeStar 流耀
   * @returns {boolean} 是否包含指定流耀
   */
  hasHoroscopeStars: (palaceName: PalaceName, scope: Scope, horoscopeStar: StarName[]) => boolean;

  /**
   * 判断指定运限宫位内是否不含流耀，需要全部不包含才返回true
   *
   * @version v1.3.2
   *
   * @param palaceName 宫位名称
   * @param scope 指定获取哪个运限的宫位
   * @param horoscope 流耀
   * @returns {boolean} 是否不含指定流耀
   */
  notHaveHoroscopeStars: (palaceName: PalaceName, scope: Scope, horoscope: StarName[]) => boolean;

  /**
   * 判断指定运限宫位内是否含有指定流耀，只要包含其中一颗就返回true
   *
   * @version v1.3.3
   *
   * @param palaceName 宫位名称
   * @param scope 指定获取哪个运限的宫位
   * @param horoscope 流耀
   * @returns {boolean} 是否含有（部分）指定流耀中
   */
  hasOneOfHoroscopeStars: (palaceName: PalaceName, scope: Scope, horoscopeStar: StarName[]) => boolean;

  /**
   * 判断指定运限宫位内是否存在运限四化
   *
   * @version v1.3.4
   *
   * @param palaceName 宫位名称
   * @param scope 指定获取哪个运限的宫位
   * @param horoscopeMutagen 运限四化
   * @returns {boolean} 是否含有运限四化
   */
  hasHoroscopeMutagen: (palaceName: PalaceName, scope: Scope, horoscopeMutagen: Mutagen) => boolean;
}

export default class FunctionalHoroscope implements IFunctionalHoroscope {
  lunarDate;
  solarDate;
  decadal;
  age;
  yearly;
  monthly;
  daily;
  hourly;
  astrolabe;

  constructor(data: Horoscope, astrolabe: IFunctionalAstrolabe, lunarDate?: LunarDate) {
    this.toMarkdown = (options) => formatHoroscope(this, options, lunarDate);
    this.lunarDate = data.lunarDate;
    this.solarDate = data.solarDate;
    this.decadal = data.decadal;
    this.age = data.age;
    this.yearly = data.yearly;
    this.monthly = data.monthly;
    this.daily = data.daily;
    this.hourly = data.hourly;
    this.astrolabe = astrolabe;
    [data.decadal, data.age, data.yearly, data.monthly, data.daily, data.hourly].forEach(registerTransitStars);

    return this;
  }

  toJSON = (): Horoscope => serialize<Horoscope>(this);

  toMarkdown: (options?: HoroscopeMarkdownOptions) => string;

  agePalace = () => {
    return this.astrolabe.palace(this.age.index);
  };

  palace = (palaceName: PalaceName, scope: Scope) => {
    const targetPalaceIndex = _getHoroscopePalaceIndex(this, scope, palaceName);

    return targetPalaceIndex < 0 ? undefined : this.astrolabe.palace(targetPalaceIndex);
  };

  surroundPalaces = (palaceName: PalaceName, scope: Scope) => {
    const targetPalaceIndex = _getHoroscopePalaceIndex(this, scope, palaceName);

    return targetPalaceIndex < 0 ? undefined : this.astrolabe.surroundedPalaces(targetPalaceIndex);
  };

  hasHoroscopeStars = (palaceName: PalaceName, scope: Scope, horoscopeStar: StarName[]) => {
    if (!this.decadal.stars || !this.yearly.stars) {
      return false;
    }

    const palaceIndex = _getHoroscopePalaceIndex(this, scope, palaceName);

    if (palaceIndex < 0) {
      return false;
    }

    const stars = mergeStars(this.decadal.stars, this.yearly.stars)[palaceIndex];
    const starKeys = stars.map((item) => starKeyOf(item.name));
    const horoscopeStarKeys = horoscopeStar.map(starKeyOf);

    return horoscopeStarKeys.every((star) => starKeys.includes(star));
  };

  notHaveHoroscopeStars = (palaceName: PalaceName, scope: Scope, horoscopeStar: StarName[]) => {
    if (!this.decadal.stars || !this.yearly.stars) {
      return false;
    }

    const palaceIndex = _getHoroscopePalaceIndex(this, scope, palaceName);

    if (palaceIndex < 0) {
      return false;
    }

    const stars = mergeStars(this.decadal.stars, this.yearly.stars)[palaceIndex];
    const starKeys = stars.map((item) => starKeyOf(item.name));
    const horoscopeStarKeys = horoscopeStar.map(starKeyOf);

    return horoscopeStarKeys.every((star) => !starKeys.includes(star));
  };

  hasOneOfHoroscopeStars = (palaceName: PalaceName, scope: Scope, horoscopeStar: StarName[]) => {
    if (!this.decadal.stars || !this.yearly.stars) {
      return false;
    }

    const palaceIndex = _getHoroscopePalaceIndex(this, scope, palaceName);

    if (palaceIndex < 0) {
      return false;
    }

    const stars = mergeStars(this.decadal.stars, this.yearly.stars)[palaceIndex];
    const starKeys = stars.map((item) => starKeyOf(item.name));
    const horoscopeStarKeys = horoscopeStar.map(starKeyOf);

    return horoscopeStarKeys.some((star) => starKeys.includes(star));
  };

  hasHoroscopeMutagen = (palaceName: PalaceName, scope: Scope, horoscopeMutagen: Mutagen) => {
    if (scope === 'origin') {
      return false;
    }

    const palaceIndex = _getHoroscopePalaceIndex(this, scope, palaceName);

    if (palaceIndex < 0) {
      return false;
    }

    const item = this[scope];
    const index = MUTAGEN.indexOf(kot<MutagenKey>(horoscopeMutagen));
    const name = item.mutagen[index];
    if (!name) return false;

    // 生成的运限按天干取原始标识，兼容导入的运限使用不同四化表。
    const key = targets(item.heavenlyStem)[index];
    const target = key && t(key) === name ? key : starKeyOf(name);
    return starLocations([this.astrolabe.palaces[palaceIndex]]).has(target);
  };
}

registerContextClass(FunctionalHoroscope.prototype);
