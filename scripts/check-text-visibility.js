#!/usr/bin/env node

/**
 * TEXT VISIBILITY ENFORCEMENT CHECKER
 * 
 * Scans codebase for forbidden opacity usage on text elements.
 * Fails CI/CD build if violations are detected.
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

// ANSI color codes
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const GREEN = '\x1b[32m';
const BLUE = '\x1b[34m';
const BOLD = '\x1b[1m';
const RESET = '\x1b[0m';

// Text elements where opacity is FORBIDDEN
const TEXT_ELEMENTS = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'span', 'label', 'a', 'button',
  'li', 'td', 'th', 'blockquote', 'figcaption'
];

// Patterns to detect violations
const VIOLATION_PATTERNS = [
  // Direct opacity on text elements
  {
    pattern: new RegExp(`<(${TEXT_ELEMENTS.join('|')})([^>]*style={{[^}]*opacity:\\s*0?\\.[0-9]`, 'gi'),
    message: 'Direct opacity on text element'
  },
  // RGBA with alpha < 1 in color property
  {
    pattern: /color:\s*['"]?rgba\([^)]*,\s*0?\.[0-9][^)]*\)/gi,
    message: 'RGBA with alpha < 1 in color property'
  },
  // Opacity utility classes
  {
    pattern: new RegExp(`<(${TEXT_ELEMENTS.join('|')})([^>]*className="[^"]*opacity-[0-9]`, 'gi'),
    message: 'Opacity utility class on text element'
  },
  // Text-opacity utilities
  {
    pattern: new RegExp(`<(${TEXT_ELEMENTS.join('|')})([^>]*className="[^"]*text-opacity-`, 'gi'),
    message: 'Text opacity utility class'
  }
];

let totalViolations = 0;
const violationsByFile = {};

/**
 * Check a single file for violations
 */
function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const violations = [];

  VIOLATION_PATTERNS.forEach(({ pattern, message }) => {
    let match;
    pattern.lastIndex = 0; // Reset regex
    
    while ((match = pattern.exec(content)) !== null) {
      const lineNumber = content.substring(0, match.index).split('\n').length;
      const line = content.split('\n')[lineNumber - 1];
      
      violations.push({
        line: lineNumber,
        message,
        code: line.trim(),
        match: match[0]
      });
    }
  });

  if (violations.length > 0) {
    violationsByFile[filePath] = violations;
    totalViolations += violations.length;
  }
}

/**
 * Main execution
 */
async function main() {
  console.log(`${BOLD}${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}`);
  console.log(`${BOLD}  TEXT VISIBILITY RULE ENFORCEMENT${RESET}`);
  console.log(`${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}\n`);

  console.log('Scanning for violations...\n');

  // Find all TypeScript/TSX files
  const files = await glob('src/**/*.{ts,tsx}', {
    ignore: ['**/node_modules/**', '**/dist/**', '**/build/**']
  });

  console.log(`Checking ${files.length} files...\n`);

  // Check each file
  files.forEach(checkFile);

  // Report results
  if (totalViolations === 0) {
    console.log(`${GREEN}${BOLD}✓ No violations found!${RESET}`);
    console.log(`${GREEN}  All text elements use solid colors.${RESET}\n`);
    process.exit(0);
  } else {
    console.log(`${RED}${BOLD}✗ VIOLATIONS DETECTED: ${totalViolations}${RESET}\n`);

    // Print detailed violations
    Object.entries(violationsByFile).forEach(([file, violations]) => {
      console.log(`${YELLOW}${file}${RESET}`);
      violations.forEach(({ line, message, code }) => {
        console.log(`  ${RED}Line ${line}:${RESET} ${message}`);
        console.log(`    ${code.substring(0, 100)}${code.length > 100 ? '...' : ''}\n`);
      });
    });

    console.log(`${RED}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}`);
    console.log(`${RED}${BOLD}  BUILD FAILED${RESET}`);
    console.log(`${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}\n`);
    
    console.log('FORBIDDEN: Opacity on text elements.\n');
    console.log('Fix violations by:');
    console.log('  1. Remove opacity from text styles');
    console.log('  2. Use semantic color tokens instead:');
    console.log('     - var(--text-primary)');
    console.log('     - var(--text-secondary)');
    console.log('     - var(--text-muted)');
    console.log('  3. Adjust font-weight for hierarchy\n');
    console.log(`See ${BLUE}TEXT_VISIBILITY_RULES.md${RESET} for details.\n`);

    process.exit(1);
  }
}

// Run checker
main().catch(error => {
  console.error(`${RED}Error running checker:${RESET}`, error);
  process.exit(1);
});
