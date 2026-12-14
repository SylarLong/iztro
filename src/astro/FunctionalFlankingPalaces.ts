import { registerContextClass } from './context';
import { FlankingPalaces } from '../data/types';
import { Mutagen, StarName } from '../i18n';
import type { MarkdownOptions } from '../data/types/markdown';
import { formatFlankingPalaces } from '../utils/markdown';
import { serialize } from '../utils/toJSON';
import { isFlankedByOneOfStars, isFlankedByStars, notFlankedByStars } from './analyzer';

/**
 * 功能夹宫接口。
 *
 * @version 2.6.0
 */
export interface IFunctinalFlankingPalaces extends FlankingPalaces {
  /**
   * 将功能夹宫转换为普通 JSON 对象。
   *
   * @version 2.6.0
   */
  toJSON: () => FlankingPalaces;

  /**
   * 依次导出前宫和后宫，可附两宫的飞化。
   *
   * @version 2.7.0
   *
   * @param options 【可选】Markdown 导出选项
   * @returns 使用生成时语言和配置的 Markdown 文本
   */
  toMarkdown: (options?: MarkdownOptions) => string;

  /**
   * 判断两个夹宫内是否包含全部目标星曜。
   *
   * @version 2.6.0
   *
   * @param stars 星曜名称，可以包含主星、辅星、杂曜
   * @returns 两个夹宫合计包含全部目标星曜时返回 true
   */
  have: (stars: StarName[]) => boolean;

  /**
   * 判断两个夹宫内是否完全不包含目标星曜。
   *
   * @version 2.6.0
   *
   * @param stars 星曜名称，可以包含主星、辅星、杂曜
   * @returns 两个夹宫均不包含任何目标星曜时返回 true
   */
  notHave: (stars: StarName[]) => boolean;

  /**
   * 判断两个夹宫内是否包含任意一颗目标星曜。
   *
   * @version 2.6.0
   *
   * @param stars 星曜名称，可以包含主星、辅星、杂曜
   * @returns 任意一个夹宫包含任意一颗目标星曜时返回 true
   */
  haveOneOf: (stars: StarName[]) => boolean;

  /**
   * 判断两个夹宫内是否存在指定四化。
   *
   * @version 2.6.0
   *
   * @param mutagen 四化名称【禄｜权｜科｜忌】
   * @returns 任意一个夹宫存在指定四化时返回 true
   */
  haveMutagen: (mutagen: Mutagen) => boolean;

  /**
   * 判断两个夹宫内是否不存在指定四化。
   *
   * @version 2.6.0
   *
   * @param mutagen 四化名称【禄｜权｜科｜忌】
   * @returns 两个夹宫均不存在指定四化时返回 true
   */
  notHaveMutagen: (mutagen: Mutagen) => boolean;
}

/**
 * 功能夹宫类。
 *
 * @version 2.6.0
 */
export class FunctionalFlankingPalaces implements IFunctinalFlankingPalaces {
  previous;
  next;

  constructor({ previous, next }: FlankingPalaces) {
    this.previous = previous;
    this.next = next;
  }

  toJSON = (): FlankingPalaces => serialize<FlankingPalaces>(this);

  toMarkdown = (options?: MarkdownOptions): string => formatFlankingPalaces(this, options);
  have = (stars: StarName[]): boolean => isFlankedByStars(this, stars);
  notHave = (stars: StarName[]): boolean => notFlankedByStars(this, stars);
  haveOneOf = (stars: StarName[]): boolean => isFlankedByOneOfStars(this, stars);
  haveMutagen = (mutagen: Mutagen): boolean => this.previous.hasMutagen(mutagen) || this.next.hasMutagen(mutagen);
  notHaveMutagen = (mutagen: Mutagen): boolean => !this.haveMutagen(mutagen);
}

registerContextClass(FunctionalFlankingPalaces.prototype);
