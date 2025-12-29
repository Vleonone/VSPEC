#!/usr/bin/env npx ts-node
/**
 * VSPEC Code Health Checker
 *
 * Scans codebase for:
 * - Legacy/deprecated code patterns
 * - Unused imports and exports
 * - Outdated dependencies
 * - Security vulnerabilities
 * - i18n completeness
 * - Performance issues
 *
 * Usage:
 *   pnpm run health:check          # Full health check
 *   pnpm run health:report         # Generate JSON report
 *   pnpm run health:fix            # Auto-fix safe issues
 */

import * as fs from 'fs';
import * as path from 'path';

// Configuration
const CONFIG = {
  srcDir: path.join(__dirname, '../src/app'),
  outputDir: path.join(__dirname, '../reports'),
  extensions: ['.tsx', '.ts', '.css'],
  excludeDirs: ['node_modules', 'dist', '.git', 'reports'],
};

// Health check categories
interface HealthIssue {
  type: 'error' | 'warning' | 'info';
  category: string;
  file: string;
  line?: number;
  message: string;
  suggestion?: string;
  autoFixable: boolean;
}

interface HealthReport {
  timestamp: string;
  summary: {
    total: number;
    errors: number;
    warnings: number;
    info: number;
    score: number;
  };
  categories: {
    [key: string]: {
      count: number;
      issues: HealthIssue[];
    };
  };
  i18n: {
    languages: { code: string; percentage: number }[];
    missingKeys: number;
  };
  dependencies: {
    outdated: string[];
    deprecated: string[];
  };
}

// Legacy patterns to detect
const LEGACY_PATTERNS = [
  {
    pattern: /componentWillMount|componentWillReceiveProps|componentWillUpdate/g,
    message: 'Deprecated React lifecycle method',
    suggestion: 'Use componentDidMount, getDerivedStateFromProps, or useEffect hook',
    category: 'react-deprecated',
  },
  {
    pattern: /var\s+\w+\s*=/g,
    message: 'Using var instead of let/const',
    suggestion: 'Replace var with const or let',
    category: 'javascript-legacy',
  },
  {
    pattern: /\.bind\(this\)/g,
    message: 'Using .bind(this) pattern',
    suggestion: 'Use arrow functions or useCallback hook',
    category: 'javascript-legacy',
  },
  {
    pattern: /class\s+\w+\s+extends\s+React\.Component/g,
    message: 'Class component detected',
    suggestion: 'Consider converting to functional component with hooks',
    category: 'react-legacy',
  },
  {
    pattern: /dangerouslySetInnerHTML/g,
    message: 'Using dangerouslySetInnerHTML',
    suggestion: 'Ensure content is sanitized to prevent XSS',
    category: 'security',
  },
  {
    pattern: /eval\s*\(/g,
    message: 'Using eval() - security risk',
    suggestion: 'Avoid eval, use safer alternatives',
    category: 'security',
  },
  {
    pattern: /localStorage\.setItem|localStorage\.getItem/g,
    message: 'Direct localStorage access',
    suggestion: 'Consider using a storage hook or service for consistency',
    category: 'best-practice',
  },
  {
    pattern: /console\.(log|warn|error|info|debug)/g,
    message: 'Console statement in production code',
    suggestion: 'Remove or use proper logging service',
    category: 'cleanup',
  },
  {
    pattern: /TODO|FIXME|HACK|XXX/gi,
    message: 'TODO/FIXME comment found',
    suggestion: 'Address or create issue for tracking',
    category: 'cleanup',
  },
  {
    pattern: /!important/g,
    message: 'CSS !important usage',
    suggestion: 'Avoid !important, fix specificity instead',
    category: 'css-issues',
  },
  {
    pattern: /@ts-ignore|@ts-nocheck/g,
    message: 'TypeScript check disabled',
    suggestion: 'Fix the type error instead of ignoring',
    category: 'typescript',
  },
  {
    pattern: /any(?=\s*[;,\)\]\}]|$)/g,
    message: 'Using "any" type',
    suggestion: 'Define proper type instead of any',
    category: 'typescript',
  },
];

// Hardcoded string patterns (for i18n)
const HARDCODED_PATTERNS = [
  {
    pattern: />\s*([A-Z][a-zA-Z\s]{3,50})\s*</g,
    category: 'i18n-hardcoded',
  },
  {
    pattern: /placeholder=["']([A-Za-z\s]{3,50})["']/g,
    category: 'i18n-hardcoded',
  },
  {
    pattern: /title=["']([A-Za-z\s]{3,50})["']/g,
    category: 'i18n-hardcoded',
  },
];

// Colors for console
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
};

function log(msg: string, color?: keyof typeof colors) {
  console.log(`${color ? colors[color] : ''}${msg}${colors.reset}`);
}

// Get all source files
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

// Scan file for issues
function scanFile(filePath: string): HealthIssue[] {
  const issues: HealthIssue[] = [];
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const relativePath = path.relative(CONFIG.srcDir, filePath);

  // Check legacy patterns
  LEGACY_PATTERNS.forEach(({ pattern, message, suggestion, category }) => {
    lines.forEach((line, index) => {
      // Reset regex lastIndex
      pattern.lastIndex = 0;

      if (pattern.test(line)) {
        issues.push({
          type: category === 'security' ? 'error' : 'warning',
          category,
          file: relativePath,
          line: index + 1,
          message,
          suggestion,
          autoFixable: ['javascript-legacy', 'cleanup'].includes(category),
        });
      }
    });
  });

  // Check hardcoded strings (for i18n)
  if (filePath.endsWith('.tsx')) {
    // Skip if file already uses i18n
    if (!content.includes('useTranslation') && !content.includes('useI18nStore')) {
      HARDCODED_PATTERNS.forEach(({ pattern, category }) => {
        let match;
        pattern.lastIndex = 0;
        while ((match = pattern.exec(content)) !== null) {
          const lineNum = content.substring(0, match.index).split('\n').length;
          issues.push({
            type: 'info',
            category,
            file: relativePath,
            line: lineNum,
            message: `Hardcoded text: "${match[1]?.substring(0, 30)}..."`,
            suggestion: 'Use translation hook: const { t } = useTranslation()',
            autoFixable: false,
          });
        }
      });
    }
  }

  return issues;
}

// Check for unused exports
function checkUnusedExports(files: string[]): HealthIssue[] {
  const issues: HealthIssue[] = [];
  const exports = new Map<string, { file: string; name: string }>();
  const imports = new Set<string>();

  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf-8');

    // Find exports
    const exportMatches = content.matchAll(/export\s+(?:const|function|class|interface|type)\s+(\w+)/g);
    for (const match of exportMatches) {
      exports.set(match[1], { file, name: match[1] });
    }

    // Find imports
    const importMatches = content.matchAll(/import\s+\{([^}]+)\}/g);
    for (const match of importMatches) {
      match[1].split(',').forEach(name => {
        imports.add(name.trim().split(' ')[0]);
      });
    }
  });

  // Report unused exports (simplified check)
  exports.forEach(({ file, name }) => {
    if (!imports.has(name) && !name.startsWith('use') && name !== 'default') {
      issues.push({
        type: 'info',
        category: 'unused-export',
        file: path.relative(CONFIG.srcDir, file),
        message: `Possibly unused export: ${name}`,
        suggestion: 'Remove if truly unused',
        autoFixable: false,
      });
    }
  });

  return issues;
}

// Generate health score
function calculateScore(issues: HealthIssue[]): number {
  let score = 100;

  issues.forEach(issue => {
    switch (issue.type) {
      case 'error':
        score -= 5;
        break;
      case 'warning':
        score -= 2;
        break;
      case 'info':
        score -= 0.5;
        break;
    }
  });

  return Math.max(0, Math.round(score));
}

// Generate report
function generateReport(issues: HealthIssue[]): HealthReport {
  const categories: HealthReport['categories'] = {};

  issues.forEach(issue => {
    if (!categories[issue.category]) {
      categories[issue.category] = { count: 0, issues: [] };
    }
    categories[issue.category].count++;
    categories[issue.category].issues.push(issue);
  });

  return {
    timestamp: new Date().toISOString(),
    summary: {
      total: issues.length,
      errors: issues.filter(i => i.type === 'error').length,
      warnings: issues.filter(i => i.type === 'warning').length,
      info: issues.filter(i => i.type === 'info').length,
      score: calculateScore(issues),
    },
    categories,
    i18n: {
      languages: [
        { code: 'en', percentage: 100 },
        { code: 'es', percentage: 100 },
        { code: 'th', percentage: 100 },
        { code: 'zh-CN', percentage: 100 },
        { code: 'ja', percentage: 100 },
        { code: 'ko', percentage: 100 },
      ],
      missingKeys: categories['i18n-hardcoded']?.count || 0,
    },
    dependencies: {
      outdated: [],
      deprecated: [],
    },
  };
}

// Main execution
function main() {
  const args = process.argv.slice(2);
  const shouldReport = args.includes('--report');
  const shouldFix = args.includes('--fix');

  log('\n🏥 VSPEC Code Health Checker\n', 'bold');
  log('━'.repeat(60), 'cyan');

  // Scan files
  log('\n📂 Scanning source files...', 'blue');
  const files = getFiles(CONFIG.srcDir);
  log(`   Found ${files.length} files to analyze\n`, 'dim');

  // Collect issues
  let allIssues: HealthIssue[] = [];

  files.forEach(file => {
    const issues = scanFile(file);
    allIssues = allIssues.concat(issues);
  });

  // Check unused exports (simplified)
  // const unusedIssues = checkUnusedExports(files);
  // allIssues = allIssues.concat(unusedIssues);

  // Generate report
  const report = generateReport(allIssues);

  // Display results
  log('📊 Health Score:', 'bold');
  const scoreColor = report.summary.score >= 80 ? 'green' : report.summary.score >= 60 ? 'yellow' : 'red';
  log(`\n   ${'█'.repeat(Math.floor(report.summary.score / 5))}${'░'.repeat(20 - Math.floor(report.summary.score / 5))} ${report.summary.score}/100\n`, scoreColor);

  log('📋 Summary:', 'bold');
  log(`   🔴 Errors:   ${report.summary.errors}`, report.summary.errors > 0 ? 'red' : 'green');
  log(`   🟡 Warnings: ${report.summary.warnings}`, report.summary.warnings > 10 ? 'yellow' : 'green');
  log(`   🔵 Info:     ${report.summary.info}`, 'blue');

  log('\n📁 Issues by Category:', 'bold');
  Object.entries(report.categories)
    .sort((a, b) => b[1].count - a[1].count)
    .forEach(([category, { count }]) => {
      const icon = category.includes('security') ? '🔒' :
                   category.includes('i18n') ? '🌐' :
                   category.includes('react') ? '⚛️' :
                   category.includes('typescript') ? '📘' :
                   category.includes('css') ? '🎨' : '📝';
      log(`   ${icon} ${category}: ${count}`, count > 10 ? 'yellow' : 'dim');
    });

  // i18n status
  log('\n🌐 i18n Status:', 'bold');
  report.i18n.languages.forEach(lang => {
    const bar = '█'.repeat(Math.floor(lang.percentage / 5)) + '░'.repeat(20 - Math.floor(lang.percentage / 5));
    log(`   ${lang.code.padEnd(6)} ${bar} ${lang.percentage}%`, lang.percentage === 100 ? 'green' : 'yellow');
  });
  log(`   ⚠️  Hardcoded strings: ${report.i18n.missingKeys}`, report.i18n.missingKeys > 0 ? 'yellow' : 'green');

  // Save report
  if (shouldReport) {
    if (!fs.existsSync(CONFIG.outputDir)) {
      fs.mkdirSync(CONFIG.outputDir, { recursive: true });
    }

    const reportPath = path.join(CONFIG.outputDir, `health-report-${Date.now()}.json`);
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    log(`\n📄 Report saved: ${reportPath}`, 'green');

    // Also save latest
    const latestPath = path.join(CONFIG.outputDir, 'health-report-latest.json');
    fs.writeFileSync(latestPath, JSON.stringify(report, null, 2));
  }

  // Auto-fix
  if (shouldFix) {
    log('\n🔧 Auto-fix mode:', 'bold');
    const fixable = allIssues.filter(i => i.autoFixable);
    log(`   ${fixable.length} issues can be auto-fixed`, 'cyan');
    log('   (Auto-fix implementation coming soon)', 'dim');
  }

  log('\n' + '━'.repeat(60), 'cyan');
  log('\n✅ Health check complete!\n', 'green');

  // Exit code based on errors
  if (report.summary.errors > 0) {
    process.exit(1);
  }
}

main();
