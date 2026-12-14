import type { Scope } from './general';

/**
 * 命盘及其功能对象的 Markdown 导出选项。
 *
 * @version 2.7.0
 */
export type MarkdownOptions = {
  /** 精简星曜与运限明细，保留已开启的逐宫飞化，默认关闭。 */
  compact?: boolean;
  /** 按宫干列出各宫飞化和运限叠宫，默认关闭。单星导出忽略此项。 */
  includeFlyingMutagens?: boolean;
  /** 仅控制本命盘的出生日期、时辰、四柱、生肖和星座，默认显示。保留查询日期和虚岁。 */
  includeBirthInfo?: boolean;
};

/**
 * 可选的运限层级，包含小限（age），不含本命。
 *
 * @version 2.7.0
 */
export type HoroscopeScope = Exclude<Scope, 'origin'> | 'age';

/**
 * 运限的 Markdown 导出选项。
 *
 * @version 2.7.0
 */
export type HoroscopeMarkdownOptions = MarkdownOptions & {
  /** 附上本命盘，默认关闭。 */
  includeAstrolabe?: boolean;
  /** 仅筛选章节，不影响叠宫关系。默认显示所有层级。 */
  scopes?: readonly HoroscopeScope[];
};
