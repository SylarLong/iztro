import { getHeavenlyStemAndEarthlyBranchBySolarDate } from 'lunar-lite';
import { initStars } from '.';
import { fixLunarMonthIndex, getBrightness, getMutagen } from '../utils';
import { natalStar } from './natalStar';
import {
  getChangQuIndex,
  getHuoLingIndex,
  getKongJieIndex,
  getKuiYueIndex,
  getLuYangTuoMaIndex,
  getZuoYouIndex,
} from './location';
import { getConfig } from '../astro';
import { normalizeDayBoundary } from '../utils/date';

/**
 * 安14辅星，寅宫下标为0，若下标对应的数组为空数组则表示没有星耀
 *
 * @param solarDateStr 阳历日期字符串
 * @param timeIndex 时辰索引【0～12】
 * @param fixLeap 是否修复闰月，假如当月不是闰月则不生效
 * @returns 14辅星
 */
export const getMinorStar = (solarDateStr: string, timeIndex: number, fixLeap?: boolean) => {
  const { solarDate, timeIndex: tIndex } = normalizeDayBoundary(solarDateStr, timeIndex);
  const stars = initStars();
  const { yearly } = getHeavenlyStemAndEarthlyBranchBySolarDate(solarDate, tIndex, {
    year: getConfig().yearDivide,
  });
  const monthIndex = fixLunarMonthIndex(solarDate, tIndex, fixLeap);

  // 此处获取到的是索引，下标是从0开始的，所以需要加1
  const { zuoIndex, youIndex } = getZuoYouIndex(monthIndex + 1);
  const { changIndex, quIndex } = getChangQuIndex(tIndex);
  const { kuiIndex, yueIndex } = getKuiYueIndex(yearly[0]);
  const { huoIndex, lingIndex } = getHuoLingIndex(yearly[1], tIndex);
  const { kongIndex, jieIndex } = getKongJieIndex(tIndex);
  const { luIndex, yangIndex, tuoIndex, maIndex } = getLuYangTuoMaIndex(yearly[0], yearly[1]);

  stars[zuoIndex].push(
    natalStar('zuofuMin', 'soft', {
      brightness: getBrightness('左辅', zuoIndex),
      mutagen: getMutagen('左辅', yearly[0]),
    }),
  );
  stars[youIndex].push(
    natalStar('youbiMin', 'soft', {
      brightness: getBrightness('右弼', youIndex),
      mutagen: getMutagen('右弼', yearly[0]),
    }),
  );
  stars[changIndex].push(
    natalStar('wenchangMin', 'soft', {
      brightness: getBrightness('文昌', changIndex),
      mutagen: getMutagen('文昌', yearly[0]),
    }),
  );
  stars[quIndex].push(
    natalStar('wenquMin', 'soft', {
      brightness: getBrightness('文曲', quIndex),
      mutagen: getMutagen('文曲', yearly[0]),
    }),
  );
  stars[kuiIndex].push(
    natalStar('tiankuiMin', 'soft', {
      brightness: getBrightness('天魁', kuiIndex),
    }),
  );
  stars[yueIndex].push(
    natalStar('tianyueMin', 'soft', {
      brightness: getBrightness('天钺', yueIndex),
    }),
  );
  stars[luIndex].push(
    natalStar('lucunMin', 'lucun', {
      brightness: getBrightness('禄存', luIndex),
    }),
  );
  stars[maIndex].push(
    natalStar('tianmaMin', 'tianma', {
      brightness: getBrightness('天马', maIndex),
    }),
  );
  stars[kongIndex].push(
    natalStar('dikongMin', 'tough', {
      brightness: getBrightness('地空', kongIndex),
    }),
  );
  stars[jieIndex].push(
    natalStar('dijieMin', 'tough', {
      brightness: getBrightness('地劫', jieIndex),
    }),
  );
  stars[huoIndex].push(
    natalStar('huoxingMin', 'tough', {
      brightness: getBrightness('火星', huoIndex),
    }),
  );
  stars[lingIndex].push(
    natalStar('lingxingMin', 'tough', {
      brightness: getBrightness('铃星', lingIndex),
    }),
  );
  stars[yangIndex].push(
    natalStar('qingyangMin', 'tough', {
      brightness: getBrightness('擎羊', yangIndex),
    }),
  );
  stars[tuoIndex].push(
    natalStar('tuoluoMin', 'tough', {
      brightness: getBrightness('陀罗', tuoIndex),
    }),
  );

  return stars;
};
