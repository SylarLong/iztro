import { afterEach, describe, expect, test } from 'vitest';
import { astro } from '../../index';
import { LANGUAGES } from '../../data/constants';
import type { StarName } from '../../i18n';

const aliases: StarName[] = ['천상(天相)', '천상(天傷)', '천월(天鉞)', '천월(天月)'];
const names = ['天相', '天伤', '天钺', '天月'] as const;
const changes = ['禄', '权', '科', '忌'] as const;
const input = { dateStr: '2000-8-16', timeIndex: 2, gender: '女' } as const;

describe('多语言星曜定位', () => {
  afterEach(() => astro.resetConfig());

  // 寅为 0。用固定地支核对天相、天伤、天钺、天月，避免用查询结果推导期望值。
  test.each(LANGUAGES)('%s 三盘的查询、飞化、自化和流年四化使用实际星位', (language) => {
    for (const [astroType, expected] of [
      ['heaven', [0, 9, 5, 9]],
      ['earth', [4, 1, 5, 9]],
      ['human', [9, 11, 5, 9]],
    ] as const) {
      const chart = astro.withOptions({
        ...input,
        language,
        astroType,
        config: { mutagens: { 壬: aliases, 丁: aliases, 戊: ['horse', '天伤', '天钺', '天月'] } },
      });
      const h = chart.horoscope('2032-10-12', 3);
      const before = chart.toJSON();
      astro.config({ language: 'ja-JP', mutagens: { 壬: [], 丁: [] } });
      const source = chart.palace(4)!;
      const places = source.mutagedPlaces();
      expect(places.map((p) => p.index)).toEqual(expected);
      const lines = source.toMarkdown({ includeFlyingMutagens: true }).trim().split('\n').slice(-4);
      names.forEach((name, i) => {
        const index = expected[i];
        const target = chart.palaces[index];
        const other = expected[i ^ 1];
        const alias = aliases[i];
        const change = changes[i];
        expect(places[i]).toBe(target);
        expect(chart.star(name).palace()).toBe(target);
        expect(chart.star(alias)).toBe(chart.star(name));
        expect(target.has([alias])).toBe(true);
        expect(target.hasOneOf([names[i ^ 1]])).toBe(false);
        expect(target.notHave([aliases[i ^ 1]])).toBe(true);
        expect(source.fliesTo(index, change)).toBe(true);
        expect(source.fliesOneOfTo(other, [change])).toBe(false);
        expect(source.notFlyTo(other, change)).toBe(true);
        expect(source.selfMutaged(change)).toBe(index === 4);
        expect(chart.palace(9)!.selfMutagedOneOf([change])).toBe(index === 9);
        expect(chart.palace(9)!.notSelfMutaged(change)).toBe(index !== 9);
        expect(h.hasHoroscopeMutagen(h.yearly.palaceNames[index], 'yearly', change)).toBe(true);
        expect(h.hasHoroscopeMutagen(h.yearly.palaceNames[other], 'yearly', change)).toBe(false);
        expect(lines[i]).toContain(target.name);
        expect(lines[i]).toContain(chart.star(name).name);
      });
      expect(chart.star('horse')).toBe(chart.star('天马'));
      expect(chart.palace(0)!.mutagedPlaces()[0]).toBe(chart.palaces[0]);
      expect(chart.toJSON()).toEqual(before);
    }
  });

  test('韩语裸名保留同名匹配，带括注的别名精确区分三方四正和夹宫', () => {
    const chart = astro.withOptions({ ...input, language: 'ko-KR' });
    expect(chart.star('천상').palace()?.index).toBe(9);
    expect(chart.star('천월').palace()?.index).toBe(9);
    expect(chart.palaces[0].has(['천상'])).toBe(true);
    expect(chart.palaces[9].has(['천상', '천월'])).toBe(true);
    for (const group of [chart.surroundedPalaces(0), chart.flankingPalaces(1)]) {
      expect(group.have(['천상(天相)'])).toBe(true);
      expect(group.notHave(['천상(天傷)'])).toBe(true);
      expect(group.haveOneOf(['天伤', '天月'])).toBe(false);
    }
  });

  test('越南语同名十二神不匹配本命杂曜', () => {
    const chart = astro.withOptions({ ...input, language: 'vi-VN', config: { algorithm: 'zhongzhou' } });
    expect(chart.star('Phi Liêm(蜚廉)')).toBe(chart.star('蜚廉'));
    expect(chart.star('Kiếp Sát(劫殺)')).toBe(chart.star('劫杀'));
    expect(() => chart.star('Phi Liêm(飛廉)')).toThrow('invalid star name.');
    expect(() => chart.star('Kiếp Sát(劫煞)')).toThrow('invalid star name.');
  });
});
