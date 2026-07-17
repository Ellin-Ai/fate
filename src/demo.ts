/**
 * 紫微斗數排命盤 - 示例執行程式
 * 直接執行，無需交互式輸入
 */

import * as fs from 'fs';
import * as path from 'path';
import { generateZiweiChart } from './core/generator';
import { ZiweiChart, UserInput } from './types/ziwei';

/**
 * 存檔目錄配置
 */
const ARCHIVE_DIR = path.join(process.cwd(), 'archives');

/**
 * 確保存檔目錄存在
 */
function ensureArchiveDirectory(): void {
  if (!fs.existsSync(ARCHIVE_DIR)) {
    fs.mkdirSync(ARCHIVE_DIR, { recursive: true });
  }
}

/**
 * 生成存檔文件名
 */
function generateFilename(userName: string, timestamp: Date): string {
  const dateStr = timestamp.toISOString().replace(/[:.]/g, '-').split('T')[0];
  const timeStr = timestamp.toTimeString().split(' ')[0].replace(/:/g, '-');
  const sanitizedName = userName.replace(/[\/\\:*?"<>|]/g, '_');
  return `${sanitizedName}_${dateStr}_${timeStr}.json`;
}

/**
 * 保存命盤到文件
 */
function saveChart(userName: string, chart: ZiweiChart): string {
  ensureArchiveDirectory();

  const timestamp = new Date();
  const filename = generateFilename(userName, timestamp);
  const filepath = path.join(ARCHIVE_DIR, filename);

  const chartData = {
    userName,
    savedAt: timestamp.toISOString(),
    chart,
  };

  fs.writeFileSync(filepath, JSON.stringify(chartData, null, 2), 'utf-8');
  return filepath;
}

/**
 * 格式化顯示命盤
 */
function displayChart(userName: string, chart: ZiweiChart): void {
  console.log('\n' + '='.repeat(80));
  console.log(`紫微斗數命盤 - ${userName}`);
  console.log('='.repeat(80));

  const { header, palaces, palaceOfDestinyIndex } = chart;

  console.log('\n【基本信息】');
  console.log(`出生年月日: ${header.birthYear}年${header.birthMonth}月${header.birthDay}日`);
  console.log(`出生時辰: ${header.birthHour}時`);
  console.log(`年柱: ${header.yearStemBranch.stem}${header.yearStemBranch.branch}`);
  console.log(`月柱: ${header.monthStemBranch.stem}${header.monthStemBranch.branch}`);
  console.log(`日柱: ${header.dayStemBranch.stem}${header.dayStemBranch.branch}`);
  console.log(`時柱: ${header.hourStemBranch.stem}${header.hourStemBranch.branch}`);

  console.log('\n【命宮位置】');
  console.log(`命宮索引: ${palaceOfDestinyIndex} (${palaces[palaceOfDestinyIndex].name})`);
  console.log(`命宮天干地支: ${palaces[palaceOfDestinyIndex].stemBranch.stem}${palaces[palaceOfDestinyIndex].stemBranch.branch}`);

  console.log('\n���十二宮位星曜分佈】');
  palaces.forEach((palace) => {
    console.log(`\n${palace.index + 1}. ${palace.name} (${palace.stemBranch.stem}${palace.stemBranch.branch})`);
    if (palace.stars.length > 0) {
      palace.stars.forEach((star) => {
        const templeStatus = star.isInTemple ? '✓入廟' : '✗失陷';
        console.log(`   - ${star.name} [${star.type}] 強度:${star.strength}/10 ${templeStatus}`);
      });
    } else {
      console.log('   (無星曜)');
    }
  });

  console.log('\n【四化信息】');
  console.log(`生年: ${chart.yearTransformations.lunarYear}`);
  chart.yearTransformations.transforms.forEach((transform) => {
    console.log(`${transform.star} 化${transform.type} 入${transform.palace}`);
  });

  console.log('\n排盤時間: ' + new Date(chart.generatedAt).toLocaleString('zh-TW'));
  console.log('='.repeat(80) + '\n');
}

/**
 * 演示執行
 */
function demo(): void {
  console.log('\n' + '='.repeat(80));
  console.log('紫微斗數排命盤系統 - 演示執行');
  console.log('='.repeat(80));

  // 示例數據：1990年農曆5月15日午時
  const testCases = [
    {
      userName: '王小明',
      input: {
        lunarYear: 1990,
        lunarMonth: 5,
        lunarDay: 15,
        zodiacHourIndex: 6, // 午時
      },
    },
    {
      userName: '李小紅',
      input: {
        lunarYear: 1985,
        lunarMonth: 3,
        lunarDay: 8,
        zodiacHourIndex: 2, // 寅時
      },
    },
    {
      userName: '張三',
      input: {
        lunarYear: 2000,
        lunarMonth: 12,
        lunarDay: 25,
        zodiacHourIndex: 9, // 酉時
      },
    },
  ];

  const results: Array<{ userName: string; filepath: string }> = [];

  testCases.forEach((testCase) => {
    console.log(`\n⏳ 正在為 ${testCase.userName} 生成命盤...`);

    try {
      // 生成命盤
      const chart = generateZiweiChart(testCase.input);

      // 顯示命盤
      displayChart(testCase.userName, chart);

      // 保存到文件
      const filepath = saveChart(testCase.userName, chart);
      console.log(`✓ 命盤已保存: ${filepath}`);

      results.push({
        userName: testCase.userName,
        filepath,
      });
    } catch (error) {
      if (error instanceof Error) {
        console.error(`❌ 錯誤: ${error.message}`);
      }
    }
  });

  // 顯示總結
  console.log('\n' + '='.repeat(80));
  console.log('執行完畢 - 生成結果統計');
  console.log('='.repeat(80));
  console.log(`✓ 成功生成 ${results.length} 個命盤`);
  console.log('\n存檔列表：');
  results.forEach((result, index) => {
    console.log(`${index + 1}. ${result.userName}`);
    console.log(`   ${result.filepath}`);
  });

  console.log(`\n📂 存檔目錄: ${ARCHIVE_DIR}`);
  console.log('\n✓ 演示程式執行完畢\n');
}

// 執行演示
demo().catch((error) => {
  console.error('致命錯誤:', error);
  process.exit(1);
});