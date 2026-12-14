import './register';
import { astro, type AstrolabePlugins } from 'iztro';

type Chart = ReturnType<typeof astro.bySolar>;

declare module 'iztro' {
  interface AstrolabePlugins {
    palaceCount(): number;
  }
}

const api = astro;
api.loadPlugins([
  function (this: Chart & AstrolabePlugins) {
    this.palaceCount = () => this.palaces.length;
  },
]);

const solar = astro.bySolar('2023-10-18', 4, '女');
solar.element().toUpperCase();
solar.palaceCount().toFixed();
astro.byLunar('2023-10-18', 4, '女').element();
astro.withOptions({ dateStr: '2023-10-18', timeIndex: 4, gender: '女' }).palaceCount();
astro.astrolabeBySolarDate('2023-10-18', 4, '女').element();
astro.astrolabeByLunarDate('2023-10-18', 4, '女').palaceCount();

// @ts-expect-error 未声明的成员不可用
solar.unknownPlugin();
// @ts-expect-error 插件方法仍有具体返回类型
solar.element().toFixed();

interface LegacyChart extends Chart {
  legacy(): string;
}

const legacy = astro.bySolar<LegacyChart>('2023-10-18', 4, '女');
legacy.legacy();
// @ts-expect-error 显式泛型优先，不额外合并全局声明
legacy.element();
