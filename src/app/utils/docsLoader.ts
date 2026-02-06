/**
 * Docs Loader - Build-time markdown file discovery via Vite
 * Automatically discovers and organizes all .md files from /docs directory
 */

// Discover all markdown files at build time (lazy loading - content loaded on demand)
const markdownModules = import.meta.glob('/docs/**/*.md', {
  query: '?raw',
  import: 'default',
});

// ── Types ──────────────────────────────────────────────────────

export interface DocItem {
  id: string;
  label: string;
  filePath: string;
}

export interface DocCategory {
  id: string;
  label: string;
  items: DocItem[];
}

export interface DocHeading {
  level: number;
  text: string;
  id: string;
}

// ── Helpers ────────────────────────────────────────────────────

const ACRONYMS = new Set([
  'AI', 'API', 'UI', 'UX', 'SEO', 'CSS', 'VDID', 'HTML', '3D',
  'RTPX', 'PWA', 'VSPEC', 'SDK', 'CLI', 'URL', 'PDF', 'FAQ',
]);

/** Convert a filename like "AI-STRATEGY.md" to "AI Strategy" */
function fileToLabel(fileName: string): string {
  const name = fileName.replace(/\.md$/, '');
  if (name === 'README') return 'Overview';

  return name
    .replace(/[-_]/g, ' ')
    .split(' ')
    .map(word => {
      const upper = word.toUpperCase();
      if (ACRONYMS.has(upper)) return upper;
      // Handle date-like segments (2025, 12, 25)
      if (/^\d+$/.test(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

// ── Navigation Builder ─────────────────────────────────────────

/** Build the full navigation tree from discovered files */
export function buildNavigation(): DocCategory[] {
  const categoryMap: Record<string, DocItem[]> = {};

  for (const filePath of Object.keys(markdownModules)) {
    const rel = filePath.replace(/^\/docs\//, '');
    const parts = rel.split('/');

    // Skip html directory (not markdown docs)
    if (parts[0] === 'html') continue;

    const fileName = parts[parts.length - 1];
    const category = parts.length > 1 ? parts[0] : 'root';
    const id = rel
      .replace(/\.md$/, '')
      .replace(/[/\s]/g, '-')
      .toLowerCase();

    if (!categoryMap[category]) categoryMap[category] = [];
    categoryMap[category].push({ id, label: fileToLabel(fileName), filePath });
  }

  // Sort alphabetically, Overview first
  for (const items of Object.values(categoryMap)) {
    items.sort((a, b) => {
      if (a.label === 'Overview') return -1;
      if (b.label === 'Overview') return 1;
      return a.label.localeCompare(b.label);
    });
  }

  const result: DocCategory[] = [];

  // Ordered sections
  if (categoryMap['root']) {
    result.push({ id: 'documentation', label: 'Documentation', items: categoryMap['root'] });
  }
  if (categoryMap['guides']) {
    result.push({ id: 'guides', label: 'Guides', items: categoryMap['guides'] });
  }
  if (categoryMap['internal']) {
    result.push({ id: 'internal', label: 'Internal', items: categoryMap['internal'] });
  }

  // Any other folders
  for (const [cat, items] of Object.entries(categoryMap)) {
    if (!['root', 'guides', 'internal', 'html'].includes(cat)) {
      result.push({
        id: cat,
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        items,
      });
    }
  }

  return result;
}

// ── Content Loader ─────────────────────────────────────────────

/** Load markdown content for a doc by its file path */
export async function loadDocContent(filePath: string): Promise<string> {
  const loader = markdownModules[filePath];
  if (!loader) {
    return `# Document Not Found\n\nThe requested document could not be loaded.`;
  }
  return (await loader()) as string;
}

// ── Heading Extractor ──────────────────────────────────────────

/** Extract h2/h3 headings from markdown for table of contents */
export function extractHeadings(markdown: string): DocHeading[] {
  const headings: DocHeading[] = [];
  const regex = /^(#{2,3})\s+(.+)$/gm;
  let match;

  while ((match = regex.exec(markdown)) !== null) {
    const text = match[2].replace(/[*`#[\]]/g, '').trim();
    headings.push({
      level: match[1].length,
      text,
      id: text
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
        .replace(/^-|-$/g, ''),
    });
  }

  return headings;
}

// ── Lookup Map ─────────────────────────────────────────────────

/** Build a flat id -> doc info map for quick lookups */
export function buildLookup(nav: DocCategory[]): Map<string, DocItem & { category: string }> {
  const map = new Map<string, DocItem & { category: string }>();
  for (const cat of nav) {
    for (const item of cat.items) {
      map.set(item.id, { ...item, category: cat.label });
    }
  }
  return map;
}
