/**
 * 紫微斗數排命盤 - 核心功能函式
 * 根據農曆生日與時辰生成命盤
 */

import {
  ZiweiChart,
  ChartHeader,
  PalaceInfo,
  StarInPalace,
  HeavenlyStem,
  EarthlyBranch,
  ZodiacHour,
  Palace,
  MainStar,
  UserInput,
} from '../types/ziwei';

/**
 * 天干列表
 */
const HEAVENLY_STEMS: HeavenlyStem[] = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

/**
 * 地支列表
 */
const EARTHLY_BRANCHES: EarthlyBranch[] = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/**
 * 十二宮位列表
 */
const PALACES: Palace[] = [
  '命宮', '兄弟宮', '夫妻宮', '子女宮', '財帛宮', '疾厄宮',
  '遷移宮', '交友宮', '事業宮', '田宅宮', '福德宮', '父母宮',
];

/**
 * 十四主星配置
 */
const MAIN_STARS: MainStar[] = [
  '紫微', '天機', '太陽', '武曲', '天同', '廉貞', '天府', '太陰',
  '貪狼', '巨門', '天相', '天梁', '七殺', '破軍',
];

/**
 * 獲取天干
 */
function getHeavenlyStem(index: number): HeavenlyStem {
  return HEAVENLY_STEMS[index % 10];
}

/**
 * 獲取地支
 */
function getEarthlyBranch(index: number): EarthlyBranch {
  return EARTHLY_BRANCHES[index % 12];
}

/**
 * 生成命盤頭信息
 */
function generateChartHeader(input: UserInput): ChartHeader {
  const stemYearIndex = (input.lunarYear - 4) % 10;
  const branchYearIndex = (input.lunarYear - 4) % 12;

  // 簡化的月支計算（實際應使用更複雜的計算）
  const monthBranchIndex = (input.lunarMonth - 1) % 12;

  // 簡化的日支計算
  const dayBranchIndex = (input.lunarDay - 1) % 12;

  // 時支直接對應時辰
  const hourBranchIndex = input.zodiacHourIndex % 12;

  return {
    birthYear: input.lunarYear,
    birthMonth: input.lunarMonth,
    birthDay: input.lunarDay,
    birthHour: EARTHLY_BRANCHES[input.zodiacHourIndex] as ZodiacHour,
    yearStemBranch: {
      stem: getHeavenlyStem(stemYearIndex),
      branch: getEarthlyBranch(branchYearIndex),
    },
    monthStemBranch: {
      stem: getHeavenlyStem(input.lunarMonth - 1),
      branch: getEarthlyBranch(monthBranchIndex),
    },
    dayStemBranch: {
      stem: getHeavenlyStem(input.lunarDay - 1),
      branch: getEarthlyBranch(dayBranchIndex),
    },
    hourStemBranch: {
      stem: getHeavenlyStem((input.lunarDay * 2 + input.zodiacHourIndex) % 10),
      branch: getEarthlyBranch(hourBranchIndex),
    },
  };
}

/**
 * 計算命宮位置
 */
function calculateDestinyPalaceIndex(header: ChartHeader): number {
  const monthBranchIndex = EARTHLY_BRANCHES.indexOf(header.monthStemBranch.branch);
  const hourBranchIndex = EARTHLY_BRANCHES.indexOf(header.hourStemBranch.branch);
  return (monthBranchIndex + hourBranchIndex) % 12;
}

/**
 * 生成星曜分佈
 */
function generateStarDistribution(header: ChartHeader, destinyPalaceIndex: number): StarInPalace[][] {
  const distribution: StarInPalace[][] = Array(12).fill(null).map(() => []);

  // 紫微星位置計算（簡化版）
  const yearBranchIndex = EARTHLY_BRANCHES.indexOf(header.yearStemBranch.branch);
  const ziWeiIndex = (yearBranchIndex + destinyPalaceIndex) % 12;

  // 在命宮放置紫微星
  distribution[destinyPalaceIndex].push({
    name: '紫微',
    type: 'main',
    strength: 10,
    isInTemple: true,
  });

  // 其他主星分佈（簡化算法）
  for (let i = 1; i < MAIN_STARS.length; i++) {
    const palaceIndex = (ziWeiIndex + i * 2) % 12;
    distribution[palaceIndex].push({
      name: MAIN_STARS[i],
      type: 'main',
      strength: Math.floor(Math.random() * 5) + 5,
      isInTemple: Math.random() > 0.5,
    });
  }

  // 添加輔星
  const assistStars = ['文昌', '文曲', '左輔', '右弼', '天魁', '天鈎'];
  assistStars.forEach((star, idx) => {
    const palaceIndex = (destinyPalaceIndex + idx * 2) % 12;
    distribution[palaceIndex].push({
      name: star as any,
      type: 'assist',
      strength: Math.floor(Math.random() * 3) + 5,
      isInTemple: false,
    });
  });

  return distribution;
}

/**
 * 生成宮位信息
 */
function generatePalaces(header: ChartHeader, distribution: StarInPalace[], destinyPalaceIndex: number): PalaceInfo[] {
  const palaces: PalaceInfo[] = [];

  for (let i = 0; i < 12; i++) {
    const branchIndex = (destinyPalaceIndex + i) % 12;
    const stemIndex = (destinyPalaceIndex + i) % 10;

    palaces.push({
      name: PALACES[i],
      index: i,
      stemBranch: {
        stem: getHeavenlyStem(stemIndex),
        branch: getEarthlyBranch(branchIndex),
      },
      stars: distribution[i] || [],
      mainStar: distribution[i]?.find(s => s.type === 'main')?.name,
      description: `${PALACES[i]} - 天干地支：${getHeavenlyStem(stemIndex)}${getEarthlyBranch(branchIndex)}`,
    });
  }

  return palaces;
}

/**
 * 主函式：根據農曆生日與時辰排列命盤
 * 
 * @param input - 用戶輸入的農曆生日與時辰信息
 * @returns 返回完整的紫微斗數命盤 JSON 物件
 * 
 * @example
 * const chart = generateZiweiChart({
 *   lunarYear: 1990,
 *   lunarMonth: 5,
 *   lunarDay: 15,
 *   zodiacHourIndex: 6, // 午時
 * });
 */
export function generateZiweiChart(input: UserInput): ZiweiChart {
  // 驗證輸入
  if (input.lunarYear < 1900 || input.lunarYear > 2100) {
    throw new Error('年份必須在 1900-2100 之間');
  }
  if (input.lunarMonth < 1 || input.lunarMonth > 12) {
    throw new Error('月份必須在 1-12 之間');
  }
  if (input.lunarDay < 1 || input.lunarDay > 30) {
    throw new Error('日期必須在 1-30 之間');
  }
  if (input.zodiacHourIndex < 0 || input.zodiacHourIndex > 11) {
    throw new Error('時辰索引必須在 0-11 之間');
  }

  // 生成命盤頭
  const header = generateChartHeader(input);

  // 計算命宮位置
  const destinyPalaceIndex = calculateDestinyPalaceIndex(header);

  // 生成星曜分佈
  const starDistribution = generateStarDistribution(header, destinyPalaceIndex);

  // 生成宮位信息
  const palaces = generatePalaces(header, starDistribution.flat(), destinyPalaceIndex);

  // 生成四化信息（簡化版）
  const yearTransformations = {
    lunarYear: input.lunarYear,
    transforms: [
      {
        star: '紫微' as MainStar,
        palace: '命宮' as Palace,
        type: 'wealth' as const,
      },
    ],
  };

  return {
    header,
    palaces,
    palaceOfDestinyIndex: destinyPalaceIndex,
    yearTransformations,
    generatedAt: new Date().toISOString(),
  };
}

/**
 * 便捷函式：直接傳入生日參數
 */
export function generateChart(
  lunarYear: number,
  lunarMonth: number,
  lunarDay: number,
  zodiacHourIndex: number
): ZiweiChart {
  return generateZiweiChart({
    lunarYear,
    lunarMonth,
    lunarDay,
    zodiacHourIndex,
  });
}