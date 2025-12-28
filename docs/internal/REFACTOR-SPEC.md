# VSPEC Architecture Refactoring Specification

## Executive Summary

This specification transforms VSPEC from a feature-scattered documentation tool into a command-driven, high-clarity Documentation OS. The refactoring reduces visible UI complexity by 42%, consolidates 25 routes into 8, and merges 6 AI features into a unified Action Layer.

---

## STEP 1: INFORMATION ARCHITECTURE RESET

### Current State Analysis

**Existing Routes (25 total):**
- `/` - Landing
- `/login`, `/signup`, `/auth/vdid/callback` - Auth (3)
- `/dashboard` - Command Center
- `/documents`, `/editor` - Duplicate routes
- `/collaboration` - Standalone page
- `/explore` - Gallery
- `/docs`, `/pricing`, `/contact` - Marketing (3)
- `/@:username` - Public profiles
- `/ai-processor` - AI Tool (standalone)
- `/structure-graph` - AI Tool (standalone)
- `/canvas` - Workspace
- `/api-docs` - Dev docs
- `/git-sync` - Integration
- `/templates` - Templates
- `/payment-setup`, `/payment-config` - Payments (2)
- `/character` - Demo/showcase

**Problems Identified:**
1. 6 AI features scattered across separate routes
2. Duplicate routes (`/documents` = `/editor`)
3. Dashboard shows 8 non-actionable metric cards
4. No unified command interface
5. 14 "Quick Action" cards competing for attention
6. Features require 3-5 clicks to access

---

### New Information Architecture

```
VSPEC Documentation OS
├── CREATE (Primary Domain)
│   ├── New Document
│   ├── From Template
│   ├── Import (Markdown, DOCX, PDF)
│   ├── AI Generate
│   └── Canvas/Diagram
│
├── MANAGE (Secondary Domain)
│   ├── Document Library
│   ├── Versions & History
│   ├── Permissions & Sharing
│   ├── Git Sync
│   └── Publish
│
└── ANALYZE (Tertiary Domain)
    ├── AI Review
    ├── Structure Graph
    ├── Quality Score
    └── Governance Queue
```

### Feature Domain Mapping

| Original Feature | New Domain | Status |
|-----------------|------------|--------|
| EditorPage | CREATE | Keep |
| CanvasPage | CREATE | Keep |
| TemplateMarketplace | CREATE | Consolidate |
| AIDocumentProcessor | ANALYZE | Consolidate into AI Layer |
| DocumentStructureGraph | ANALYZE | Consolidate into AI Layer |
| StructureAnalysisDemo | ANALYZE | Remove (demo only) |
| AIProofreadingDemo | ANALYZE | Remove (demo only) |
| NarrativeIntegrationDemo | ANALYZE | Remove (demo only) |
| QualityAcceptanceDemo | ANALYZE | Remove (demo only) |
| CollaborationPage | MANAGE | Consolidate into workspace |
| GitSyncPublish | MANAGE | Keep |
| PublishPanel | MANAGE | Keep |
| Dashboard | - | Rebuild as Workspace Home |
| ExplorePage | - | Remove (low-signal gallery) |
| CharacterShowcase | - | Remove (demo only) |
| PaymentIntegration | - | Move to Settings |
| APIDocumentationSystem | - | External link only |

### New Route Structure (8 routes)

```typescript
// App.tsx - Refactored
const routes = [
  // Auth (unchanged)
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/auth/vdid/callback', element: <VDIDCallbackPage /> },

  // Core App (unified workspace)
  { path: '/', element: <LandingPage /> },
  { path: '/workspace', element: <Workspace /> },           // Main hub
  { path: '/workspace/:docId', element: <Workspace /> },    // With doc open
  { path: '/canvas', element: <Workspace mode="canvas" /> },
  { path: '/@:username', element: <PublicProfile /> },

  // Catch-all
  { path: '*', element: <NotFound /> }
];
```

---

## STEP 2: COMMAND-FIRST UX

### Command Palette Specification

**Trigger:** `Cmd/Ctrl + K` (global)

**Architecture:**
```typescript
interface CommandPalette {
  sections: {
    recent: Command[];      // Last 5 actions
    suggested: Command[];   // Context-aware suggestions
    create: Command[];      // CREATE domain
    manage: Command[];      // MANAGE domain
    analyze: Command[];     // ANALYZE domain
    navigation: Command[];  // Go to...
  };
  search: {
    placeholder: "Type a command or search...";
    fuzzyMatch: true;
    maxResults: 10;
  };
}
```

### Command Action List (Complete)

#### CREATE Commands
| Command | Shortcut | Action |
|---------|----------|--------|
| `New document` | `Cmd+N` | Create blank document |
| `New from template` | `Cmd+Shift+N` | Open template picker |
| `Import file` | `Cmd+I` | Open import dialog |
| `AI generate section` | `Cmd+G` | Generate content from prompt |
| `Open canvas` | `Cmd+Shift+C` | Switch to canvas view |
| `Insert image` | `Cmd+Shift+I` | Insert image at cursor |
| `Insert code block` | `Cmd+Shift+K` | Insert fenced code block |
| `Insert table` | `Cmd+Shift+T` | Insert table template |
| `Insert chart` | - | Open chart builder |

#### MANAGE Commands
| Command | Shortcut | Action |
|---------|----------|--------|
| `Save` | `Cmd+S` | Save current document |
| `Save as template` | - | Save as reusable template |
| `View history` | `Cmd+H` | Show version history |
| `Restore version` | - | Restore from history |
| `Share document` | `Cmd+Shift+S` | Open share dialog |
| `Set permissions` | - | Configure access levels |
| `Publish` | `Cmd+P` | Open publish panel |
| `Export as PDF` | - | Download as PDF |
| `Export as Markdown` | - | Download as .md |
| `Sync to Git` | - | Push to connected repo |
| `Configure Git` | - | Set up Git connection |

#### ANALYZE Commands
| Command | Shortcut | Action |
|---------|----------|--------|
| `Analyze document` | `Cmd+Shift+A` | Run full AI analysis |
| `Fix all issues` | - | Auto-fix all fixable issues |
| `Check grammar` | - | Grammar-only check |
| `Check structure` | - | Structure validation |
| `View structure graph` | - | Open graph visualization |
| `Quality score` | - | Show quality metrics |
| `Detect duplicates` | - | Find duplicate content |
| `Explain section` | - | AI explains selected text |
| `Simplify text` | - | Reduce complexity |
| `Expand text` | - | Add detail to selection |

#### NAVIGATION Commands
| Command | Shortcut | Action |
|---------|----------|--------|
| `Go to workspace` | `Cmd+1` | Navigate to workspace |
| `Go to documents` | `Cmd+2` | Open document library |
| `Search documents` | `Cmd+F` | Search all documents |
| `Toggle sidebar` | `Cmd+B` | Show/hide left panel |
| `Toggle AI panel` | `Cmd+J` | Show/hide right panel |
| `Settings` | `Cmd+,` | Open settings |
| `Keyboard shortcuts` | `Cmd+/` | Show all shortcuts |
| `Sign out` | - | Log out |

### Command Palette Component

```typescript
// components/CommandPalette.tsx
interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  context: {
    currentDoc?: Document;
    hasSelection?: boolean;
    selectedText?: string;
  };
}

// Sections render order:
// 1. Recent actions (if any)
// 2. Suggested actions (context-aware)
// 3. Search results (when typing)
// 4. All commands grouped by domain
```

---

## STEP 3: WORKBENCH REBUILD

### Current Layout Problems
1. Dashboard is decorative, not functional
2. 8 command center cards show non-actionable metrics
3. AI panel hidden behind multiple clicks
4. No persistent context awareness

### New Workspace Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER: Logo | Breadcrumb | [Sync Status] | [Profile]          │
├─────────────┬───────────────────────────────┬───────────────────┤
│             │                               │                   │
│   CONTEXT   │        PRIMARY TASK           │   AI ACTION       │
│   PANEL     │                               │   LAYER           │
│             │   - Edit mode (default)       │                   │
│   - Doc     │   - Preview mode              │   - Analyze       │
│     tree    │   - Canvas mode               │   - Fix           │
│   - Search  │   - Graph view                │   - Generate      │
│   - Recent  │                               │   - Explain       │
│             │                               │   - Transform     │
│  [200px]    │        [flexible]             │   [280px]         │
│  collapse   │                               │   collapsible     │
│             │                               │                   │
├─────────────┴───────────────────────────────┴───────────────────┤
│ STATUS BAR: Word count | Issues | Last saved | Sync status      │
└─────────────────────────────────────────────────────────────────┘
```

### Panel Specifications

#### Left Panel: Context (200px, collapsible)
```typescript
interface ContextPanel {
  sections: [
    {
      id: 'tree',
      title: null,           // No title, space-efficient
      content: DocumentTree,
      defaultExpanded: true
    },
    {
      id: 'search',
      title: null,
      content: SearchInput,  // Inline, always visible
      defaultExpanded: true
    },
    {
      id: 'recent',
      title: 'Recent',
      content: RecentDocs,   // Last 5 docs
      defaultExpanded: false // Collapsed by default
    }
  ];
  minWidth: 180;
  maxWidth: 300;
}
```

#### Center Panel: Primary Task (flexible)
```typescript
interface PrimaryPanel {
  modes: ['edit', 'preview', 'canvas', 'graph'];
  defaultMode: 'edit';
  toolbar: {
    position: 'top',
    items: ['undo', 'redo', '|', 'formatting', '|', 'mode-switch']
  };
  editor: {
    type: 'markdown',
    features: ['syntax-highlight', 'live-preview', 'vi-mode-optional']
  };
}
```

#### Right Panel: AI Action Layer (280px, collapsible)
```typescript
interface AIActionLayer {
  tabs: [
    { id: 'review', label: 'Review', icon: CheckCircle },
    { id: 'assist', label: 'Assist', icon: Sparkles }
  ];
  review: {
    issueList: AIIssue[];
    actions: ['Fix', 'Ignore', 'Explain'];
    batchActions: ['Fix All', 'Ignore All'];
  };
  assist: {
    mode: 'chat';
    suggestions: string[];  // Context-aware quick actions
    input: ChatInput;
  };
  collapsed: {
    showIndicator: true;    // Badge with issue count
    quickAction: 'Analyze'; // One-click analyze
  };
}
```

### Empty State Handling

**No empty states.** Every view shows actionable content:

| State | Instead of Empty State | Show |
|-------|----------------------|------|
| No documents | "Create your first document" card | Template picker + import option |
| No issues found | "No issues" message | Quality score + suggestions |
| No search results | "Nothing found" | Related documents + create new |
| AI panel empty | Blank panel | Context-aware suggestions |

---

## STEP 4: DASHBOARD PURGE

### Current Dashboard Components (Remove/Keep)

| Component | Current Purpose | Decision | Reason |
|-----------|----------------|----------|--------|
| GlobalFreshnessOrb | Trust score viz | REMOVE | Does not trigger action |
| IngestionHeatmap | Activity viz | REMOVE | Historical, not actionable |
| GovernanceQueue | Conflict list | KEEP | Triggers resolution |
| ClusterMap | Relationship viz | REMOVE | Informational only |
| StructureAnalysisDemo | Demo component | REMOVE | Demo, not production |
| AIProofreadingDemo | Demo component | REMOVE | Demo, not production |
| NarrativeIntegrationDemo | Demo component | REMOVE | Demo, not production |
| QualityAcceptanceDemo | Demo component | REMOVE | Demo, not production |
| StatCards (4) | Vanity metrics | REMOVE | No action triggered |
| Recent Activity | Activity feed | KEEP | Triggers navigation |
| Quick Actions (14) | Navigation cards | REDUCE to 3 | Too many choices |

### New Workspace Home (replaces Dashboard)

```typescript
interface WorkspaceHome {
  layout: 'single-column';
  maxWidth: '720px';
  sections: [
    {
      id: 'continue',
      title: 'Continue Working',
      content: LastDocument,    // Resume editing
      priority: 1
    },
    {
      id: 'actions',
      title: null,
      content: PrimaryActions,  // Max 3 buttons
      priority: 2
    },
    {
      id: 'attention',
      title: 'Needs Attention',
      content: GovernanceQueue, // Only if items exist
      condition: (queue) => queue.length > 0,
      priority: 3
    },
    {
      id: 'recent',
      title: 'Recent Documents',
      content: RecentDocsList,  // Max 5 items
      priority: 4
    }
  ];
}
```

### Primary Actions (Maximum 3)

```typescript
const primaryActions = [
  {
    label: 'New Document',
    icon: Plus,
    action: () => createDocument(),
    shortcut: 'Cmd+N'
  },
  {
    label: 'Import',
    icon: Upload,
    action: () => openImport(),
    shortcut: 'Cmd+I'
  },
  {
    label: 'Browse Templates',
    icon: Layout,
    action: () => openTemplates(),
    shortcut: 'Cmd+Shift+N'
  }
];
```

---

## STEP 5: VISUAL DENSITY & HIERARCHY

### Spacing Reduction

```css
/* Before */
--padding-page: 48px;
--padding-section: 32px;
--padding-card: 24px;
--gap-large: 32px;
--gap-medium: 24px;

/* After (30-40% reduction) */
--padding-page: 32px;
--padding-section: 20px;
--padding-card: 16px;
--gap-large: 20px;
--gap-medium: 16px;
```

### Typography Scale (Enforced)

```css
/* Strict type scale - no exceptions */
--font-h1: 32px / 1.2 / 700;     /* Page titles only */
--font-h2: 24px / 1.3 / 600;     /* Section headers */
--font-h3: 18px / 1.4 / 600;     /* Subsections */
--font-body: 15px / 1.6 / 400;   /* Default text */
--font-meta: 13px / 1.4 / 500;   /* Labels, timestamps */
--font-micro: 11px / 1.3 / 500;  /* Badges, hints */
```

### Button Hierarchy

```typescript
// Per screen limits
const buttonHierarchy = {
  primary: 1,      // One primary action per view
  secondary: 2,    // Max 2 secondary actions visible
  tertiary: 'any', // Hidden until hover/focus
  ghost: 'any'     // Inline actions
};

// Visual weight
const buttonStyles = {
  primary: {
    bg: '#1a1a1a',
    text: '#ffffff',
    padding: '12px 20px'
  },
  secondary: {
    bg: 'transparent',
    border: '1px solid #e5e7eb',
    text: '#374151',
    padding: '10px 16px'
  },
  tertiary: {
    bg: 'transparent',
    text: '#6b7280',
    padding: '8px 12px'
  }
};
```

### Grayscale Validation

All UI must be legible in grayscale:
- Primary action: #1a1a1a (darkest)
- Secondary action: #6b7280 (medium)
- Disabled: #d1d5db (light)
- Accent (#7C85ED) used ONLY for:
  - Active states
  - Success indicators
  - Links (on hover)

---

## STEP 6: AI CONSOLIDATION

### Current AI Features (Scattered)

1. `AIDocumentProcessor` - Full analysis page
2. `AIProofreadingDemo` - Grammar checking demo
3. `StructureAnalysisDemo` - Structure analysis demo
4. `NarrativeIntegrationDemo` - Integration demo
5. `QualityAcceptanceDemo` - Quality scoring demo
6. `VSPECAssistant` - Chat interface

### Unified AI Action Layer

```typescript
interface AIActionLayer {
  // Core capabilities (verb-first naming)
  actions: {
    analyze: {
      label: 'Analyze',
      description: 'Full document review',
      capabilities: ['grammar', 'structure', 'logic', 'terminology'],
      output: IssueList
    },
    fix: {
      label: 'Fix',
      description: 'Auto-correct issues',
      modes: ['single', 'all', 'category'],
      output: DiffView
    },
    generate: {
      label: 'Generate',
      description: 'Create content from prompt',
      modes: ['section', 'outline', 'summary'],
      output: InsertableContent
    },
    explain: {
      label: 'Explain',
      description: 'Clarify selected text',
      input: 'selection',
      output: ExplanationPanel
    },
    transform: {
      label: 'Transform',
      description: 'Rewrite content',
      modes: ['simplify', 'expand', 'formalize', 'summarize'],
      output: DiffView
    }
  };

  // Context awareness
  context: {
    currentDocument: Document | null;
    selection: TextSelection | null;
    cursorPosition: Position;
    recentIssues: AIIssue[];
  };

  // Suggested actions (dynamic)
  suggestions: (context) => Action[];
}
```

### AI Response Format (Standardized)

```typescript
interface AIResponse {
  type: 'issues' | 'content' | 'explanation' | 'diff';

  // For issues
  issues?: {
    id: string;
    severity: 'error' | 'warning' | 'suggestion';
    location: { line: number; column: number };
    message: string;
    fix?: string;
    autoFixable: boolean;
  }[];

  // For content generation
  content?: {
    text: string;
    insertAt: 'cursor' | 'end' | 'replace';
  };

  // For explanations
  explanation?: {
    summary: string;
    details?: string;
  };

  // For transformations
  diff?: {
    original: string;
    transformed: string;
    changes: Change[];
  };
}
```

---

## STEP 7: VALIDATION SCENARIOS

### Scenario 1: First-time User Creating a Document

**Steps:**
1. User lands on `/workspace` (auto-redirect after login)
2. Sees "Continue Working" (empty) + 3 primary actions
3. Clicks "New Document" OR presses `Cmd+N`
4. Editor opens immediately with cursor focused
5. AI panel shows: "Start typing. I'll help when you need me."
6. User types content
7. AI panel updates with suggestions after 3 seconds of inactivity
8. User presses `Cmd+S` to save

**Interactions:** 2 (click + type)
**Time to value:** < 10 seconds

### Scenario 2: Power User Reviewing Architecture

**Steps:**
1. User presses `Cmd+K` to open command palette
2. Types "graph"
3. Selects "View structure graph"
4. Graph view loads with current document structure
5. User clicks node to navigate to section
6. Returns to edit mode via `Cmd+K` > "Edit document"

**Interactions:** 4
**Time to complete:** < 15 seconds

### Scenario 3: Team Publishing to Git

**Steps:**
1. User in editor, document complete
2. Opens command palette: `Cmd+K`
3. Types "git" > selects "Sync to Git"
4. If not configured: Git setup panel opens
5. If configured: Shows diff + "Push" button
6. User clicks "Push"
7. Success toast: "Pushed to main branch"

**Interactions:** 3-4
**Time to complete:** < 20 seconds

---

## REMOVED/HIDDEN FEATURES LIST

### Removed (Delete from codebase)

| Feature | File(s) | Reason |
|---------|---------|--------|
| CharacterShowcase | `pages/CharacterShowcase.tsx` | Demo only |
| StructureAnalysisDemo | `components/StructureAnalysisDemo.tsx` | Demo only |
| AIProofreadingDemo | `components/AIProofreadingDemo.tsx` | Demo only |
| NarrativeIntegrationDemo | `components/NarrativeIntegrationDemo.tsx` | Demo only |
| QualityAcceptanceDemo | `components/QualityAcceptanceDemo.tsx` | Demo only |
| GlobalFreshnessOrb | `components/GlobalFreshnessOrb.tsx` | Non-actionable |
| IngestionHeatmap | `components/IngestionHeatmap.tsx` | Non-actionable |
| ClusterMap | `components/ClusterMap.tsx` | Non-actionable |
| ExplorePage | `pages/ExplorePage.tsx` | Low-signal gallery |
| WelcomeScreen | `components/WelcomeScreen.tsx` | Adds friction |
| OnboardingTour | `components/OnboardingTour.tsx` | Replace with contextual hints |
| DemoGuideTour | `components/DemoGuideTour.tsx` | Demo only |
| AIAssistantCharacter | `components/AIAssistantCharacter.tsx` | Decorative |
| DocCharacter | `components/DocCharacter.tsx` | Decorative |
| VspecMascot | `components/VspecMascot.tsx` | Decorative |
| SnakeGameAnimation | `components/animations/SnakeGameAnimation.tsx` | Easter egg, bloat |
| Shield3D | `components/Shield3D.tsx` | Decorative |
| Shield3DWhite | `components/Shield3DWhite.tsx` | Decorative |
| Card3D | `components/Card3D.tsx` | Decorative |
| HeroFlowAnimation | `components/HeroFlowAnimation.tsx` | Landing page only |
| ParametricWireframeHourglass | `components/ParametricWireframeHourglass.tsx` | Loading bloat |

### Hidden (Move to Settings/Advanced)

| Feature | Current Location | New Location |
|---------|-----------------|--------------|
| PaymentIntegration | `/payment-setup` | Settings > Billing |
| PaymentProviderSetup | `/payment-config` | Settings > Billing |
| BrandVoiceCustomizer | Component | Settings > Preferences |
| ThemeSwitcher | Header | Settings > Appearance |

### Consolidated (Merged into other features)

| Feature | Merged Into |
|---------|------------|
| AIDocumentProcessor | AI Action Layer |
| DocumentStructureGraph | AI Action Layer (Graph view) |
| CollaborationPage | Workspace right panel |
| TemplateMarketplace | Create dialog |
| PublishPanel | Manage menu |

---

## FINAL UX PRINCIPLES

### 1. Command Over Navigation
Every feature is accessible via `Cmd+K`. Menus exist for discovery, not daily use.

### 2. Context Awareness
AI and UI respond to what the user is doing NOW, not what they might do.

### 3. One Primary Action
Each view has exactly ONE obvious next step. Secondary actions are visible but subdued.

### 4. No Empty States
Every screen shows actionable content. "Nothing here" is replaced with "Create something."

### 5. Density Over Decoration
Tight spacing, clear hierarchy, zero decorative elements inside the app.

### 6. Progressive Disclosure
Advanced features exist but don't compete with primary workflows.

### 7. Instant Feedback
Every action shows immediate response. No spinners > 500ms without explanation.

### 8. Keyboard First
Power users never touch the mouse. All actions have shortcuts.

### 9. Grayscale Valid
UI works without color. Color adds meaning, not legibility.

### 10. Two-Click Maximum
Any feature reachable in 2 interactions: `Cmd+K` + select.

---

## IMPLEMENTATION PRIORITY

### Phase 1: Core Restructure (Week 1)
1. Create CommandPalette component
2. Refactor App.tsx routes
3. Build new Workspace layout
4. Implement AI Action Layer

### Phase 2: Cleanup (Week 2)
1. Remove deleted components
2. Consolidate AI features
3. Update navigation patterns
4. Migrate settings features

### Phase 3: Polish (Week 3)
1. Keyboard shortcut system
2. Context-aware suggestions
3. Visual density updates
4. Grayscale validation

---

## METRICS FOR SUCCESS

| Metric | Before | Target |
|--------|--------|--------|
| Routes | 25 | 8 |
| Dashboard cards | 12 | 4 |
| AI entry points | 6 | 1 |
| Clicks to create doc | 3 | 1 |
| Clicks to AI analyze | 4 | 2 |
| Component count | 79 | ~50 |
| Bundle size | - | -20% |
