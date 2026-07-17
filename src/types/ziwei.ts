/**
 * 紫微斗數排命盤 - TypeScript Interface 定義
 */

/**
 * 十天干
 */
export type HeavenlyStem = '甲' | '乙' | '丙' | '丁' | '戊' | '己' | '庚' | '辛' | '壬' | '癸';

/**
 * 十二地支
 */
export type EarthlyBranch = '子' | '丑' | '寅' | '卯' | '辰' | '巳' | '午' | '未' | '申' | '酉' | '戌' | '亥';

/**
 * 十二時辰
 */
export type ZodiacHour = '子' | '丑' | '寅' | '卯' | '辰' | '巳' | '午' | '未' | '申' | '酉' | '戌' | '亥';

/**
 * 十二宮位名稱
 */
export type Palace = 
  | '命宮' | '兄弟宮' | '夫妻宮' | '子女宮' | '財帛宮' | '疾厄宮'
  | '遷移宮' | '交友宮' | '事業宮' | '田宅宮' | '福德宮' | '父母宮';

/**
 * 主星類別
 */
export type MainStar = 
  | '紫微' | '天機' | '太陽' | '武曲' | '天同' | '廉貞' | '天府' | '太陰'
  | '貪狼' | '巨門' | '天相' | '天梁' | '七殺' | '破軍';

/**
 * 輔星類別
 */
export type AssistStar = 
  | '文昌' | '文曲' | '左輔' | '右弼' | '天魁' | '天鈎'
  | '火星' | '鈴星' | '擎羊' | '陀羅';

/**
 * 所有星曜類別
 */
export type Star = MainStar | AssistStar;

/**
 * 星曜在宮位中的分佈
 */
export interface StarInPalace {
  /** 星曜名稱 */
  name: Star;
  /** 星曜類型：主星、輔星、煞星等 */
  type: 'main' | 'assist' | 'evil' | 'luck';
  /** 星曜強度 (1-10) */
  strength: number;
  /** 星曜是否入廟（在適合的宮位） */
  isInTemple: boolean;
}

/**
 * 單個宮位的完整信息
 */
export interface PalaceInfo {
  /** 宮位名稱 */
  name: Palace;
  /** 宮位序號 (1-12) */
  index: number;
  /** 宮位天干地支 */
  stemBranch: {
    stem: HeavenlyStem;
    branch: EarthlyBranch;
  };
  /** 該宮位內的所有星曜 */
  stars: StarInPalace[];
  /** 宮位主星（若有） */
  mainStar?: MainStar;
  /** 宮位補充說明 */
  description?: string;
}

/**
 * 命盤的主要信息
 */
export interface ChartHeader {
  /** 出生年份 */
  birthYear: number;
  /** 出生月份（農曆） */
  birthMonth: number;
  /** 出生日期（農曆） */
  birthDay: number;
  /** 出生時辰 */
  birthHour: ZodiacHour;
  /** 天干地支紀年 */
  yearStemBranch: {
    stem: HeavenlyStem;
    branch: EarthlyBranch;
  };
  /** 天干地支紀月 */
  monthStemBranch: {
    stem: HeavenlyStem;
    branch: EarthlyBranch;
  };
  /** 天干地支紀日 */
  dayStemBranch: {
    stem: HeavenlyStem;
    branch: EarthlyBranch;
  };
  /** 天干地支紀時 */
  hourStemBranch: {
    stem: HeavenlyStem;
    branch: EarthlyBranch;
  };
}

/**
 * 紫微斗數完整命盤
 */
export interface ZiweiChart {
  /** 命盤基本信息 */
  header: ChartHeader;
  /** 十二宮位的星曜分佈 */
  palaces: PalaceInfo[];
  /** 命宮索引 */
  palaceOfDestinyIndex: number;
  /** 生年四化 */
  yearTransformations: {
    lunarYear: number;
    transforms: {
      star: Star;
      palace: Palace;
      type: 'wealth' | 'power' | 'science' | 'avoidance';
    }[];
  };
  /** 排盤時間戳 */
  generatedAt: string;
}

/**
 * 用戶輸入參數
 */
export interface UserInput {
  /** 農曆出生年份 */
  lunarYear: number;
  /** 農曆出生月份 (1-12) */
  lunarMonth: number;
  /** 農曆出生日期 (1-30) */
  lunarDay: number;
  /** 出生時辰 (0-11, 對應子丑寅卯辰巳午未申酉戌亥) */
  zodiacHourIndex: number;
}

/**
 * 星曜配置信息
 */
export interface StarConfig {
  name: Star;
  type: 'main' | 'assist' | 'evil' | 'luck';
  temperament: 'yin' | 'yang';
  nature: string[];
}

/**
 * 十二宮位的基本配置
 */
export interface PalaceConfig {
  index: number;
  name: Palace;
  element: '木' | '火' | '土' | '金' | '水';
  nature: string;
}