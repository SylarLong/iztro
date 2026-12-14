import { getHeavenlyStemAndEarthlyBranchBySolarDate } from 'lunar-lite';
import { getYearly12, initStars } from '.';
import { kot, t } from '../i18n';
import { natalStar } from './natalStar';
import {
  getDailyStarIndex,
  getLuanXiIndex,
  getMonthlyStarIndex,
  getTimelyStarIndex,
  getYearlyStarIndex,
} from './location';
import { getConfig } from '../astro';
import { AstrolabeParam } from '../data/types';
import { normalizeDayBoundary } from '../utils/date';

/**
 * 安杂耀
 *
 * @param {AstrolabeParam} param - 通用排盘参数参数
 * @returns 38杂耀
 */
export const getAdjectiveStar = (param: AstrolabeParam) => {
  const { fixLeap } = param;
  const { solarDate, timeIndex } = normalizeDayBoundary(param.solarDate, param.timeIndex);
  const { algorithm } = getConfig();
  const stars = initStars();
  const { yearly } = getHeavenlyStemAndEarthlyBranchBySolarDate(solarDate, timeIndex, {
    year: getConfig().yearDivide,
  });

  const yearlyIndex = getYearlyStarIndex(param);
  const monthlyIndex = getMonthlyStarIndex(solarDate, timeIndex, fixLeap);
  const dailyIndex = getDailyStarIndex(solarDate, timeIndex, fixLeap);
  const timelyIndex = getTimelyStarIndex(timeIndex);
  const { hongluanIndex, tianxiIndex } = getLuanXiIndex(yearly[1]);
  const { suiqian12 } = getYearly12(solarDate);

  stars[hongluanIndex].push(natalStar('hongluan', 'flower'));
  stars[tianxiIndex].push(natalStar('tianxi', 'flower'));
  stars[monthlyIndex.tianyaoIndex].push(natalStar('tianyao', 'flower'));
  stars[yearlyIndex.xianchiIndex].push(natalStar('xianchi', 'flower'));
  stars[monthlyIndex.yuejieIndex].push(natalStar('jieshen', 'helper'));
  stars[dailyIndex.santaiIndex].push(natalStar('santai', 'adjective'));
  stars[dailyIndex.bazuoIndex].push(natalStar('bazuo', 'adjective'));
  stars[dailyIndex.enguangIndex].push(natalStar('engguang', 'adjective'));
  stars[dailyIndex.tianguiIndex].push(natalStar('tiangui', 'adjective'));
  stars[yearlyIndex.longchiIndex].push(natalStar('longchi', 'adjective'));
  stars[yearlyIndex.fenggeIndex].push(natalStar('fengge', 'adjective'));
  stars[yearlyIndex.tiancaiIndex].push(natalStar('tiancai', 'adjective'));
  stars[yearlyIndex.tianshouIndex].push(natalStar('tianshou', 'adjective'));
  stars[timelyIndex.taifuIndex].push(natalStar('taifu', 'adjective'));
  stars[timelyIndex.fenggaoIndex].push(natalStar('fenggao', 'adjective'));
  stars[monthlyIndex.tianwuIndex].push(natalStar('tianwu', 'adjective'));
  stars[yearlyIndex.huagaiIndex].push(natalStar('huagai', 'adjective'));
  stars[yearlyIndex.tianguanIndex].push(natalStar('tianguan', 'adjective'));
  stars[yearlyIndex.tianfuIndex].push(natalStar('tianfu', 'adjective'));
  stars[yearlyIndex.tianchuIndex].push(natalStar('tianchu', 'adjective'));
  stars[monthlyIndex.tianyueIndex].push(natalStar('tianyue', 'adjective'));
  stars[yearlyIndex.tiandeIndex].push(natalStar('tiande', 'adjective'));
  stars[yearlyIndex.yuedeIndex].push(natalStar('yuede', 'adjective'));
  stars[yearlyIndex.tiankongIndex].push(natalStar('tiankong', 'adjective'));
  stars[yearlyIndex.xunkongIndex].push(natalStar('xunkong', 'adjective'));

  if (algorithm !== 'zhongzhou') {
    // 中州派没有的星耀
    stars[yearlyIndex.jieluIndex].push(natalStar('jielu', 'adjective'));
    stars[yearlyIndex.kongwangIndex].push(natalStar('kongwang', 'adjective'));
  } else {
    // 中州派特有的星耀
    stars[suiqian12.indexOf(t(kot('longde')))].push(natalStar('longde', 'adjective'));
    stars[yearlyIndex.jiekongIndex].push(natalStar('jiekong', 'adjective'));
    stars[yearlyIndex.jieshaAdjIndex].push(natalStar('jieshaAdj', 'adjective'));
    stars[yearlyIndex.dahaoAdjIndex].push(natalStar('dahao', 'adjective'));
  }

  stars[yearlyIndex.guchenIndex].push(natalStar('guchen', 'adjective'));
  stars[yearlyIndex.guasuIndex].push(natalStar('guasu', 'adjective'));
  stars[yearlyIndex.feilianIndex].push(natalStar('feilian', 'adjective'));
  stars[yearlyIndex.posuiIndex].push(natalStar('posui', 'adjective'));
  stars[monthlyIndex.tianxingIndex].push(natalStar('tianxing', 'adjective'));
  stars[monthlyIndex.yinshaIndex].push(natalStar('yinsha', 'adjective'));
  stars[yearlyIndex.tiankuIndex].push(natalStar('tianku', 'adjective'));
  stars[yearlyIndex.tianxuIndex].push(natalStar('tianxu', 'adjective'));
  stars[yearlyIndex.tianshiIndex].push(natalStar('tianshi', 'adjective'));
  stars[yearlyIndex.tianshangIndex].push(natalStar('tianshang', 'adjective'));

  // 生年年解
  stars[yearlyIndex.nianjieIndex].push(natalStar('nianjie', 'helper'));

  return stars;
};
