export * as data from './data';
export * as star from './star';
export * as util from './utils';
export * as astro from './astro';
export { version } from './version';
export type { MarkdownOptions, HoroscopeMarkdownOptions, HoroscopeScope } from './data/types/markdown';

/**
 * TypeScript 插件可通过 declare module 'iztro' 向此接口添加星盘成员。
 * 声明对整个编译项目生效，仍需在排盘前注册插件。仅用于单个星盘时请显式传入泛型。
 */
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface AstrolabePlugins {}
