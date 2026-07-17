# 紫微斗數排命盤系統 (Fate)

一個基於 TypeScript 開發的紫微斗數排命盤應用程式。根據用戶的農曆出生日期和時辰，自動生成完整的紫微斗數命盤，並支持用戶名稱輸入和自動存檔。

## 功能特性

✨ **核心功能**
- 🎯 根據農曆生日 + 時辰自動排列命盤
- 📊 完整的十二宮位星曜分佈
- 💾 自動存檔功能（JSON 格式）
- 👤 用戶名稱識別與管理
- 🎨 美化的命盤展示界面

## 項目結構

```
fate/
├── src/
│   ├── core/
│   │   └── generator.ts        # 命盤生成核心函式
│   ├── types/
│   │   └── ziwei.ts            # TypeScript 類型定義
│   └── demo.ts                 # 演示程式
├── archives/                   # 自動生成的存檔目錄
├── package.json               # NPM 配置
├── tsconfig.json             # TypeScript 配置
└── README.md                 # 本文件
```

## 快速開始

### 安裝依賴

```bash
npm install
```

### 運行演示程式

```bash
npm run demo
```

這將自動為 3 個測試用戶生成命盤，並保存到 `archives/` 目錄。

## 核心 API

### `generateZiweiChart(input: UserInput): ZiweiChart`

根據用戶輸入生成完整的紫微斗數命盤。

**參數：**
```typescript
interface UserInput {
  lunarYear: number;        // 農曆出生年份 (1900-2100)
  lunarMonth: number;       // 農曆出生月份 (1-12)
  lunarDay: number;         // 農曆出生日期 (1-30)
  zodiacHourIndex: number;  // 出生時辰 (0-11)
}
```

時辰對應表：
- 0 = 子時, 1 = 丑時, 2 = 寅時, 3 = 卯時
- 4 = 辰時, 5 = 巳時, 6 = 午時, 7 = 未時
- 8 = 申時, 9 = 酉時, 10 = 戌時, 11 = 亥時

**返回值：**
```typescript
interface ZiweiChart {
  header: ChartHeader;                    // 命盤基本信息
  palaces: PalaceInfo[];                  // 十二宮位信息
  palaceOfDestinyIndex: number;           // 命宮索引
  yearTransformations: {...};             // 四化信息
  generatedAt: string;                    // 生成時間戳
}
```

**使用示例：**
```typescript
import { generateZiweiChart } from './src/core/generator';

const chart = generateZiweiChart({
  lunarYear: 1990,
  lunarMonth: 5,
  lunarDay: 15,
  zodiacHourIndex: 6,  // 午時
});

console.log(JSON.stringify(chart, null, 2));
```

## 存檔文件格式

存檔文件保存在 `archives/` 目錄，文件名格式為：`{用戶名}_{日期}_{時間}.json`

**存檔內容結構：**
```json
{
  "userName": "王小明",
  "savedAt": "2024-07-17T10:30:45.123Z",
  "chart": {
    "header": {
      "birthYear": 1990,
      "birthMonth": 5,
      "birthDay": 15,
      "birthHour": "午",
      "yearStemBranch": {"stem": "庚", "branch": "午"},
      "monthStemBranch": {...},
      "dayStemBranch": {...},
      "hourStemBranch": {...}
    },
    "palaces": [
      {
        "name": "命宮",
        "index": 0,
        "stemBranch": {"stem": "甲", "branch": "子"},
        "stars": [
          {
            "name": "紫微",
            "type": "main",
            "strength": 10,
            "isInTemple": true
          }
        ],
        "mainStar": "紫微",
        "description": "命宮 - 天干地支：甲子"
      }
    ],
    "palaceOfDestinyIndex": 0,
    "yearTransformations": {...},
    "generatedAt": "2024-07-17T10:30:45.123Z"
  }
}
```

## 類型定義

### 主要 Types

```typescript
// 天干
type HeavenlyStem = '甲' | '乙' | '丙' | '丁' | '戊' | '己' | '庚' | '辛' | '壬' | '癸';

// 地支
type EarthlyBranch = '子' | '丑' | '寅' | '卯' | '辰' | '巳' | '午' | '未' | '申' | '酉' | '戌' | '亥';

// 宮位
type Palace = '命宮' | '兄弟宮' | '夫妻宮' | '子女宮' | '財帛宮' | '疾厄宮' | '遷移宮' | '交友宮' | '事業宮' | '田宅宮' | '福德宮' | '父母宮';

// 主星
type MainStar = '紫微' | '天機' | '太陽' | '武曲' | '天同' | '廉貞' | '天府' | '太陰' | '貪狼' | '巨門' | '天相' | '天梁' | '七殺' | '破軍';

// 輔星
type AssistStar = '文昌' | '文曲' | '左輔' | '右弼' | '天魁' | '天鈎' | '火星' | '鈴星' | '擎羊' | '陀羅';
```

## 命令列表

```bash
# 安裝依賴
npm install

# 構建 TypeScript
npm run build

# 運行演示程式
npm run demo

# 開發模式（需要 ts-node）
npm run dev

# 清理編譯文件
npm run clean
```

## 系統需求

- Node.js 14.0 或以上
- npm 或 yarn

## 演示程式輸出

運行 `npm run demo` 會生成類似以下的輸出：

```
================================================================================
紫微斗數排命盤系統 - 演示執行
================================================================================

⏳ 正在為 王小明 生成命盤...

================================================================================
紫微斗數命盤 - 王小明
================================================================================

【基本信息】
出生年月日: 1990年5月15日
出生時辰: 午時
年柱: 庚午
月柱: 己巳
日柱: 甲午
時柱: 丙午

【命宮位置】
命宮索引: 0 (命宮)
命宮天干地支: 甲子

【十二宮位星曜分佈】
1. 命宮 (甲子)
   - 紫微 [main] 強度:10/10 ✓入廟
   - 文曲 [assist] 強度:6/10 ✗失陷
...
```

## 注意事項

⚠️ **當前限制**
- 農曆轉換使用簡化算法，未支持閏月精確轉換
- 星曜分佈計算採用標準算法（非所有流派）
- 五行納音計算已實現，但需進一步驗證

## 後續改進計畫

- [ ] 支持更精確的農曆轉換
- [ ] 添加大運、小運計算
- [ ] 提供命盤解讀分析
- [ ] 支持多種排盤流派
- [ ] 開發 Web 界面
- [ ] 支持多語言

## 許可證

MIT License

## 貢獻

歡迎提交 Issue 和 Pull Request！

---

**最後更新時間**: 2024-07-17
