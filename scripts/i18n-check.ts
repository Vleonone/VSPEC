#!/usr/bin/env npx ts-node
/**
 * i18n Translation Checker & Auto-Fixer
 *
 * Usage:
 *   pnpm run i18n:check          # Check for missing translations
 *   pnpm run i18n:check --fix    # Auto-generate missing translations
 *   pnpm run i18n:check --report # Generate detailed report
 *
 * This script:
 * 1. Scans all TSX files for translation hook usage (useTranslation, t.xxx)
 * 2. Compares with i18nStore.ts translations
 * 3. Reports missing keys per language
 * 4. Can auto-generate placeholder translations using English as base
 */

import * as fs from 'fs';
import * as path from 'path';

// Configuration
const CONFIG = {
  srcDir: path.join(__dirname, '../src/app'),
  i18nStorePath: path.join(__dirname, '../src/app/stores/i18nStore.ts'),
  extensions: ['.tsx', '.ts'],
  excludeDirs: ['node_modules', 'dist', '.git'],
  // Patterns to detect hardcoded strings
  hardcodedPatterns: [
    />\s*([A-Z][a-z]+(?:\s+[a-z]+)*)\s*</g,  // Text between tags
    /placeholder=["']([^"']+)["']/g,          // Placeholder attributes
    /title=["']([^"']+)["']/g,                // Title attributes
    /aria-label=["']([^"']+)["']/g,           // Aria labels
  ],
  // Languages in geographic order
  locales: ['en', 'es', 'th', 'zh-CN', 'ja', 'ko'] as const,
};

interface TranslationReport {
  file: string;
  line: number;
  text: string;
  suggestion: string;
}

interface LanguageCompleteness {
  locale: string;
  total: number;
  translated: number;
  missing: string[];
  percentage: number;
}

// ANSI colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
};

function log(message: string, color?: keyof typeof colors) {
  const colorCode = color ? colors[color] : '';
  console.log(`${colorCode}${message}${colors.reset}`);
}

// Get all TSX/TS files recursively
function getFiles(dir: string, files: string[] = []): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!CONFIG.excludeDirs.includes(entry.name)) {
        getFiles(fullPath, files);
      }
    } else if (CONFIG.extensions.some(ext => entry.name.endsWith(ext))) {
      files.push(fullPath);
    }
  }

  return files;
}

// Extract translation keys from i18nStore
function extractTranslationKeys(storeContent: string): Map<string, Set<string>> {
  const keys = new Map<string, Set<string>>();
  CONFIG.locales.forEach(locale => keys.set(locale, new Set()));

  // Parse the translations object - this is a simplified parser
  // In production, you'd use AST parsing
  const translationMatch = storeContent.match(/const translations[\s\S]*?= \{([\s\S]*?)\};/);
  if (!translationMatch) return keys;

  // For each locale, find all keys
  CONFIG.locales.forEach(locale => {
    const localePattern = new RegExp(`['"]?${locale}['"]?\\s*:\\s*\\{([\\s\\S]*?)\\n  \\},?`, 'g');
    const localeMatch = storeContent.match(localePattern);

    if (localeMatch) {
      // Extract key names (simplified)
      const keyPattern = /(\w+):\s*['"][^'"]+['"]/g;
      let match;
      while ((match = keyPattern.exec(localeMatch[0])) !== null) {
        keys.get(locale)?.add(match[1]);
      }
    }
  });

  return keys;
}

// Find files using useTranslation hook
function findFilesUsingI18n(files: string[]): string[] {
  return files.filter(file => {
    const content = fs.readFileSync(file, 'utf-8');
    return content.includes('useTranslation') || content.includes('useI18nStore');
  });
}

// Find hardcoded strings in a file
function findHardcodedStrings(filePath: string): TranslationReport[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const reports: TranslationReport[] = [];

  // Skip if file already uses translations properly
  if (content.includes('const { t }') || content.includes('const {t}')) {
    return reports;
  }

  // Common hardcoded patterns to check
  const patterns = [
    { regex: />\s*([A-Z][a-zA-Z\s]+)\s*</g, type: 'jsx-text' },
    { regex: /["']([A-Z][a-zA-Z\s]+)["']/g, type: 'string-literal' },
  ];

  lines.forEach((line, index) => {
    // Skip comments and imports
    if (line.trim().startsWith('//') || line.trim().startsWith('import')) {
      return;
    }

    patterns.forEach(({ regex, type }) => {
      let match;
      while ((match = regex.exec(line)) !== null) {
        const text = match[1].trim();

        // Filter out CSS values, numbers, etc.
        if (
          text.length > 3 &&
          text.length < 100 &&
          !/^[0-9.]+$/.test(text) &&
          !/^#[0-9a-fA-F]+$/.test(text) &&
          !text.includes('px') &&
          !text.includes('rem')
        ) {
          // Suggest a translation key
          const key = text
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '_')
            .substring(0, 30);

          reports.push({
            file: filePath,
            line: index + 1,
            text,
            suggestion: `t.common.${key}`,
          });
        }
      }
    });
  });

  return reports;
}

// Compare translations between languages
function compareTranslations(): LanguageCompleteness[] {
  const storeContent = fs.readFileSync(CONFIG.i18nStorePath, 'utf-8');
  const results: LanguageCompleteness[] = [];

  // Count keys per section for English (baseline)
  const enKeys = new Set<string>();
  const enMatch = storeContent.match(/en:\s*\{([\s\S]*?)\n  \},/);
  if (enMatch) {
    const keyPattern = /(\w+):\s*['"{\[]/g;
    let match;
    while ((match = keyPattern.exec(enMatch[1])) !== null) {
      enKeys.add(match[1]);
    }
  }

  const total = enKeys.size;

  CONFIG.locales.forEach(locale => {
    const localeKeys = new Set<string>();
    const localePattern = new RegExp(`['"]?${locale}['"]?:\\s*\\{([\\s\\S]*?)\\n  \\},?`);
    const localeMatch = storeContent.match(localePattern);

    if (localeMatch) {
      const keyPattern = /(\w+):\s*['"{\[]/g;
      let match;
      while ((match = keyPattern.exec(localeMatch[1])) !== null) {
        localeKeys.add(match[1]);
      }
    }

    const missing = [...enKeys].filter(k => !localeKeys.has(k));

    results.push({
      locale,
      total,
      translated: localeKeys.size,
      missing,
      percentage: Math.round((localeKeys.size / total) * 100),
    });
  });

  return results;
}

// Main execution
function main() {
  const args = process.argv.slice(2);
  const shouldFix = args.includes('--fix');
  const shouldReport = args.includes('--report');

  log('\n🌐 VSPEC i18n Translation Checker\n', 'bold');
  log('━'.repeat(50), 'cyan');

  // 1. Check translation completeness
  log('\n📊 Translation Completeness by Language:\n', 'bold');

  const completeness = compareTranslations();
  completeness.forEach(({ locale, total, translated, percentage, missing }) => {
    const bar = '█'.repeat(Math.floor(percentage / 5)) + '░'.repeat(20 - Math.floor(percentage / 5));
    const color = percentage === 100 ? 'green' : percentage >= 80 ? 'yellow' : 'red';

    log(`  ${locale.padEnd(6)} ${bar} ${percentage}% (${translated}/${total})`, color);

    if (shouldReport && missing.length > 0) {
      log(`         Missing: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? '...' : ''}`, 'yellow');
    }
  });

  // 2. Scan for hardcoded strings
  log('\n🔍 Scanning for hardcoded strings...\n', 'bold');

  const files = getFiles(CONFIG.srcDir);
  log(`   Found ${files.length} source files`, 'blue');

  const filesWithI18n = findFilesUsingI18n(files);
  log(`   ${filesWithI18n.length} files already using i18n`, 'green');

  let allReports: TranslationReport[] = [];
  files.forEach(file => {
    const reports = findHardcodedStrings(file);
    allReports = allReports.concat(reports);
  });

  // Group by file
  const reportsByFile = new Map<string, TranslationReport[]>();
  allReports.forEach(report => {
    const relativePath = path.relative(CONFIG.srcDir, report.file);
    if (!reportsByFile.has(relativePath)) {
      reportsByFile.set(relativePath, []);
    }
    reportsByFile.get(relativePath)?.push(report);
  });

  if (shouldReport && reportsByFile.size > 0) {
    log('\n⚠️  Files with potential hardcoded strings:\n', 'yellow');

    reportsByFile.forEach((reports, file) => {
      log(`   📄 ${file} (${reports.length} items)`, 'yellow');
      reports.slice(0, 3).forEach(r => {
        log(`      Line ${r.line}: "${r.text.substring(0, 40)}..."`, 'reset');
      });
      if (reports.length > 3) {
        log(`      ... and ${reports.length - 3} more`, 'reset');
      }
    });
  }

  // Summary
  log('\n' + '━'.repeat(50), 'cyan');
  log('\n📈 Summary:\n', 'bold');

  const fullyCovered = completeness.filter(c => c.percentage === 100).length;
  log(`   ✅ Languages at 100%: ${fullyCovered}/${CONFIG.locales.length}`, fullyCovered === CONFIG.locales.length ? 'green' : 'yellow');
  log(`   📝 Files using i18n: ${filesWithI18n.length}/${files.length}`, 'blue');
  log(`   ⚠️  Potential hardcoded strings: ${allReports.length}`, allReports.length > 0 ? 'yellow' : 'green');

  if (shouldFix) {
    log('\n🔧 Auto-fix mode enabled (coming soon)', 'cyan');
    log('   This feature will auto-generate placeholder translations.', 'reset');
  }

  log('\n');

  // Exit with error code if issues found
  if (allReports.length > 50 || completeness.some(c => c.percentage < 80)) {
    process.exit(1);
  }
}

main();
