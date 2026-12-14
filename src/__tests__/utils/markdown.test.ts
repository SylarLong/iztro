import { afterEach, describe, expect, test } from 'vitest';
import { astro } from '../../index';
import FunctionalStar from '../../star/FunctionalStar';
import FunctionalPalace from '../../astro/FunctionalPalace';

const chart = () => astro.bySolar('2000-8-16', 2, '女', true);
const flying = { includeFlyingMutagens: true };
const yearly = { ...flying, scopes: ['yearly'] as const };

describe('toMarkdown()', () => {
  afterEach(() => astro.resetConfig());

  test('按宫位顺序导出本命，精简模式保留空宫、标记和生年四化', () => {
    const a = chart();
    const before = a.toJSON();
    const text = a.toMarkdown();
    expect(text.match(/^### /gm)).toHaveLength(12);
    expect(text).toContain('### 命宫（壬午）');
    expect(text).toContain('小限：5、17、29');
    expect(text).toContain('长生十二神：衰');
    expect(text).not.toContain('宫干飞化');
    const compact = a.toMarkdown({ compact: true });
    expect(compact.length).toBeLessThan(text.length);
    expect(compact).not.toMatch(/小限|杂曜|十二神|星座|生肖/);
    for (const value of [
      '化禄：太阳（子女宫）',
      '紫微（庙）',
      '文曲（陷）',
      '无（空宫）',
      '[身宫]',
      '[来因宫]',
      '大限：3~12岁',
    ])
      expect(compact).toContain(value);
    expect(a.toJSON()).toEqual(before);
    expect(a.toMarkdown()).toBe(text);
  });

  test('星曜与宫位从数组直接导出，无需预先查询，不写回引用', () => {
    const a = chart();
    const p = a.palaces[4];
    const s = p.majorStars[0];
    const before = p.astrolabe();
    expect(p.toMarkdown(flying)).toContain('命宫自化权（紫微）');
    expect(p.astrolabe()).toBe(before);
    expect(s.toMarkdown()).toBe(
      '# 紫微\n\n- 类型：主星\n- 作用域：本命\n- 所在宫位：命宫（壬午）\n- 亮度：庙\n- 生年四化：无',
    );
    expect(a.star('紫微').toMarkdown()).toBe(s.toMarkdown());
    expect(new FunctionalStar({ name: '紫微', type: 'major', scope: 'origin' }).toMarkdown()).not.toContain('所在宫位');
    expect(new FunctionalPalace(p).toMarkdown(flying)).toContain('命宫化权入未定位（紫微）');
  });

  test('三方四正与夹宫保留实际宫名及相对位置', () => {
    const a = chart();
    const group = a.surroundedPalaces('夫妻');
    const text = group.toMarkdown({ compact: true });
    expect(text).toContain('本宫：夫妻宫');
    expect(text).toContain('对宫：官禄宫');
    expect(text).toContain('三合方：迁移宫');
    expect(text).toContain('三合方：福德宫');
    const pair = a.flankingPalaces('命宫').toMarkdown(flying);
    expect(pair).toContain('前宫：兄弟宫');
    expect(pair).toContain('后宫：父母宫');
    expect(pair.match(/宫干飞化/g)).toHaveLength(1);
    expect(pair.split('### 本命')[1].match(/^- /gm)).toHaveLength(8);
  });

  test('流年按天梁的实际落宫叠大限、本命，筛选只控制章节', () => {
    const h = chart().horoscope('2032-10-12', 3);
    const before = h.toJSON();
    const text = h.toMarkdown(yearly);
    expect(text).toContain('迁移宫化禄入田宅宫（天梁）【叠大限命宫、本命子女宫】');
    expect(text).toContain('| 卯 | 子女宫 | 田宅宫 |');
    expect(text.match(/^## /gm)).toHaveLength(2);
    expect(text).toContain('流年化禄：天梁');
    expect(text).toContain('## 宫干飞化\n\n### 流年\n\n- 命宫自化禄（贪狼）【叠大限子女宫、本命迁移宫】');
    expect(text.match(/【叠/g)).toHaveLength(48);
    expect(h.toMarkdown({ scopes: ['yearly'] })).not.toContain('宫干飞化');
    expect(h.toJSON()).toEqual(before);
    expect(h.toMarkdown({ scopes: [] })).not.toContain('## ');
  });

  test('六层运限、童限及流时叠宫顺序', () => {
    const a = chart();
    const h = a.horoscope('2032-10-12', 3);
    const text = h.toMarkdown({ ...flying, compact: true });
    expect(text.match(/【叠/g)).toHaveLength(288);
    expect(text).toContain('| 地支 | 本命 | 大限（流曜） | 小限 | 流年（流曜） |');
    expect(text.match(/^\| 地支/gm)).toHaveLength(1);
    expect(h.toMarkdown({ ...yearly, compact: true })).toContain('| 卯 | 子女宫 | 田宅宫');
    expect(text).toContain('命宫化禄入兄弟宫（武曲）【叠本命财帛宫】');
    expect(text).toContain('命宫化禄入夫妻宫（贪狼）【叠大限子女宫、本命迁移宫】');
    expect(text).toContain('命宫自化科（天梁）【叠流日田宅宫、流月兄弟宫、流年田宅宫、大限命宫、本命子女宫】');
    expect(a.horoscope('2000-12-01', 3).toMarkdown(yearly)).toContain('【叠童限');
    delete h.yearly.stars;
    expect(h.toMarkdown(yearly)).not.toContain('流曜');
  });

  test('组合导出可隐藏出生信息，保留目标日期，忽略插件字段和循环', () => {
    const a = chart();
    Object.assign(a, { pluginData: { a, secret: 'private' } });
    const h = a.horoscope('2032-10-12', 3);
    const text = h.toMarkdown({ ...yearly, includeAstrolabe: true, includeBirthInfo: false });
    expect(text).toContain('# 紫微斗数命盘');
    expect(text).toContain('阳历：2032-10-12');
    for (const value of [
      a.solarDate,
      a.lunarDate,
      a.chineseDate,
      a.time,
      a.timeRange,
      '生肖',
      '星座',
      'private',
      'undefined',
      '[object Object]',
    ])
      expect(text).not.toContain(value);
    h.yearly.name = 'a|b\n# title';
    expect(h.toMarkdown(yearly)).toContain('a\\|b # title');
  });

  test('自定义四化保留同宫和自化，后续配置不影响结果', () => {
    astro.config({ mutagens: { 壬: ['太阳', '天梁', '紫微', '文曲'] }, brightness: { 紫微: Array(12).fill('陷') } });
    const a = chart();
    const h = a.horoscope('2032-10-12', 3);
    astro.resetConfig();
    const p = a.palace('命宫')!.toMarkdown(flying);
    expect(p).toContain('紫微（陷）');
    expect(p.match(/命宫自化/g)).toHaveLength(2);
    expect(h.toMarkdown(yearly).match(/迁移宫化.入田宅宫（.+?）【叠大限命宫、本命子女宫】/g)).toHaveLength(2);
  });

  test.each(['earth', 'human'] as const)('%s 重排星曜和运限流曜保留位置与语言', (astroType) => {
    const a = astro.withOptions({ dateStr: '2000-8-16', timeIndex: 2, gender: '女', astroType, language: 'en-US' });
    const p = a.palaces.find((p) => p.majorStars.length)!;
    const h = a.horoscope('2032-10-12', 3);
    const i = h.yearly.stars!.findIndex((stars) => stars.length > 0);
    astro.setLanguage('ja-JP');
    expect(p.majorStars[0].toMarkdown()).toContain('Palace: ' + p.name + ' (');
    const text = h.yearly.stars![i][0].toMarkdown();
    expect(text).toContain('Scope: yearly');
    expect(text).toContain('Palace: ' + h.yearly.palaceNames[i]);
  });

  test.each([
    ['zh-CN', '紫微斗数命盘', '叠大限命宫、本命子女宫'],
    ['zh-TW', '紫微斗數命盤', '疊大限命宮、本命子女宮'],
    ['ja-JP', '紫微斗数命盤', '重なり：大限命宮、本命子女宮'],
    ['ko-KR', '자미두수 명반', '겹침: 대한명궁, 본명자녀궁'],
    ['vi-VN', 'Lá số Tử Vi Đẩu Số', 'Trùng Đại Hạn Mệnh, Bản mệnh Tử Nữ'],
    ['en-US', 'Zi Wei Dou Shu Birth Chart', 'Overlaps decadal soul, Natal children'],
  ] as const)('%s 保留排盘语言', (language, title, overlay) => {
    const a = astro.bySolar('2000-8-16', 2, '女', true, language);
    const h = a.horoscope('2032-10-12', 3);
    astro.setLanguage(language === 'en-US' ? 'zh-CN' : 'en-US');
    expect(a.toMarkdown()).toContain('# ' + title);
    expect(h.toMarkdown(yearly)).toContain(overlay);
  });

  test('组合导出只生成一组飞化，各层顺序和四化逐项对应', () => {
    const a = chart();
    const h = a.horoscope('2032-10-12', 3);
    const output = h.toMarkdown({ ...flying, includeAstrolabe: true });
    const parts = output.split('## 宫干飞化');
    expect(parts).toHaveLength(2);
    const layers = parts[1].trim().split(/^### /m).slice(1);
    const scopes = ['decadal', 'age', 'yearly', 'monthly', 'daily', 'hourly'] as const;
    expect(layers.map((layer) => layer.split('\n')[0])).toEqual([
      '本命',
      '大限',
      '小限',
      '流年',
      '流月',
      '流日',
      '流时',
    ]);
    layers.forEach((layer, i) => {
      const item = i ? h[scopes[i - 1]] : undefined;
      const lines = layer.trim().split('\n').slice(2);
      expect(lines).toHaveLength(48);
      const names = item?.palaceNames ?? a.palaces.map((p) => p.name);
      const start = names.indexOf('命宫');
      for (let j = 0; j < 12; j++) {
        const source = (start - j + 12) % 12;
        const expected = a.palace(source)!.mutagedPlaces();
        expected.forEach((target, k) => {
          const change = '化' + '禄权科忌'[k];
          const display = (name: string) => (name.endsWith('宫') ? name : name + '宫');
          const action = target.index === source ? '自' + change : change + '入' + display(names[target.index]);
          const line = lines[j * 4 + k];
          expect(line.split('（')[0]).toBe('- ' + display(names[source]) + action);
          if (!item) {
            expect(line).not.toContain('【叠');
            return;
          }
          const ancestors = scopes
            .slice(0, i - 1)
            .filter((key) => key !== 'age')
            .reverse();
          const overlays = ancestors.map((key) => h[key].name + display(h[key].palaceNames[target.index]));
          overlays.push('本命' + display(target.name));
          expect(line.endsWith('【叠' + overlays.join('、') + '】')).toBe(true);
        });
      }
    });
    expect(h.toMarkdown({ ...flying, scopes: [] })).not.toContain('宫干飞化');
  });

  test('韩语同名星按内部身份定位，保留自定义生年四化且不改查询数据', () => {
    astro.config({
      mutagens: { 壬: ['천상(天相)', '천상(天傷)', '천월(天鉞)', '천월(天月)'], 庚: ['天钺', '天马', '紫微', '文曲'] },
    });
    const a = astro.bySolar('2000-8-16', 2, '女', true, 'ko-KR');
    const b = chart();
    const before = b.toJSON();
    astro.resetConfig();
    const text = a.palaces[4].toMarkdown(flying);
    for (const value of [
      '화록 → 재백궁 (천상)',
      '화권 → 노복궁 (천상)',
      '화과 → 부모궁 (천월)',
      '화기 → 노복궁 (천월)',
    ])
      expect(text).toContain(value);
    expect(b.toMarkdown()).toContain('化禄：天钺（父母宫）\n- 化权：天马（财帛宫）');
    expect(b.star('天马').toMarkdown()).toContain('生年四化：化权');
    expect(b.toJSON()).toEqual(before);
  });

  test('四化缺项、同星重复及无法定位均保留位置', () => {
    astro.config({ mutagens: { 庚: ['天马', '天马', '流禄'], 壬: ['紫微'] } });
    const a = chart();
    expect(a.toMarkdown()).toContain(
      '化禄：天马（财帛宫）\n- 化权：天马（财帛宫）\n- 化科：流禄（未定位）\n- 化忌：未定位',
    );
    expect(a.palaces[4].toMarkdown(flying)).toContain('命宫自化禄（紫微）\n- 命宫化权入未定位（未定位）');
  });

  test('大限列表与运限入口的流曜使用相同宫位，类型不随作用域改变', () => {
    const a = chart();
    const fromList = a.decadalList()[0].stars!.flat()[0];
    expect(fromList.toMarkdown()).toContain('所在宫位：');
    expect(fromList.toMarkdown()).toBe(a.horoscope('2005-8-16', 2).decadal.stars!.flat()[0].toMarkdown());
    expect(
      a
        .horoscope('2032-10-12', 3)
        .yearly.stars!.flat()
        .find((s) => s.type === 'lucun')!
        .toMarkdown(),
    ).toContain('类型：禄存');
  });

  test.each([
    ['en-US', 'Lunar date: 2023-leap-2-1'],
    ['ko-KR', '음력: 2023년 윤2월 1일'],
    ['vi-VN', 'Âm lịch: ngày 1 tháng nhuận 2 năm 2023'],
    ['ja-JP', '旧暦：2023年閏2月1日'],
  ] as const)('%s 闰月与晚子时使用排盘日期，保留 JSON', (language, date) => {
    astro.config({ dayDivide: 'forward' });
    const a = astro.bySolar('2023-3-22', 2, '女', true, language);
    const h = a.horoscope('2023-3-21', 12);
    const before = h.toJSON();
    astro.resetConfig();
    expect(a.toMarkdown()).toContain(date);
    expect(h.toMarkdown({ scopes: [] })).toContain(date);
    expect(h.toJSON()).toEqual(before);
  });
});
