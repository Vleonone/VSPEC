# VSPEC Product Specification

> Version 1.0 | Documentation OS for the AI Era

---

## Product Definition

```
VSPEC = Obsidian (Local-first knowledge)
      + GitBook (Professional publishing)
      + AI (Automation layer)

Tagline: "The Documentation Scope for AI Era"
```

---

## Core Value Proposition

| What We Sell | User Benefit |
|--------------|--------------|
| Efficiency Certainty | Save 10 min × daily × long-term |
| Not Features | Time-based ROI users can calculate |

```
PRO $12/month ÷ 30 days = $0.40/day
Save 10 min/day = $0.04/min
Developer hourly rate $50+ = $0.83/min
ROI = 20x+
```

---

## Feature Matrix

### Personal (Free)

| Category | Feature | Limit | Purpose |
|----------|---------|-------|---------|
| Documents | Local documents | Unlimited | Build usage habit |
| Documents | Cloud documents | 5 | Create upgrade desire |
| Documents | Templates | 10 | Sample value |
| AI | Analysis | 20/day | Experience AI power |
| AI | Grammar check | ✅ | Core value |
| AI | One-click fix | ❌ | PRO killer feature |
| AI | Batch processing | ❌ | PRO killer feature |
| Export | Markdown | ✅ | Basic need |
| Export | PDF/DOCX | ❌ | Professional need |
| Sync | Cloud sync | ❌ | Multi-device need |
| Publish | Public link | ❌ | Sharing need |
| History | Version history | 7 days | Limited recovery |

### PRO ($12/month)

| Category | Feature | Value |
|----------|---------|-------|
| Documents | Unlimited cloud docs | Access anywhere |
| Documents | 100+ templates | Quick start |
| AI | Unlimited analysis | Use freely |
| AI | One-click fix | **Killer** - Save 10 min/doc |
| AI | Batch processing | **Killer** - Drag folder, auto-process |
| AI | Terminology consistency | Professional docs |
| AI | Multi-language | CN/EN/JP/KR/FR/DE/ES |
| Export | PDF/DOCX/HTML | Professional output |
| Publish | Public website | One-click share |
| Publish | Custom domain | yourname.vspec.pub |
| Sync | Real-time sync | Seamless multi-device |
| Git | GitHub/GitLab | Developer essential |
| History | Unlimited versions | Never lose work |
| Collaborate | 3-person collab | Small team |

### Team ($8/person/month)

| Category | Feature | Value |
|----------|---------|-------|
| Collaborate | Unlimited members | Whole team |
| Collaborate | Real-time editing | Google Docs experience |
| Collaborate | Comments & approval | Process control |
| Permissions | Role-based access | Fine-grained control |
| Permissions | Workspaces | Project isolation |
| Admin | Admin dashboard | Team management |
| Admin | Usage analytics | Data insights |
| Support | Priority support | Fast response |
| Templates | Custom templates | Team standards |

---

## UX Principles

### Command-First Design

```
Cmd+K → Type → Execute
Maximum 2 interactions to reach any feature
```

**Command Categories:**

| Domain | Commands |
|--------|----------|
| CREATE | New document, from template, import |
| MANAGE | Search, filter, organize, publish |
| ANALYZE | AI review, fix, translate, explain |

### Workspace Layout

```
┌─────────┬──────────────────────┬─────────────┐
│ Context │      Primary         │ AI Action   │
│  Panel  │       Panel          │    Layer    │
│         │                      │             │
│ • Tree  │  Editor / Preview    │ • Analyze   │
│ • Graph │                      │ • Fix       │
│ • TOC   │                      │ • Generate  │
│         │                      │ • Explain   │
│  240px  │        flex          │    320px    │
└─────────┴──────────────────────┴─────────────┘
```

### Visual Hierarchy

```
Primary Action:   Solid button, brand color #7C85ED
Secondary Action: Outline button
Destructive:      Red accent, requires confirmation
Information:      Text only, no container
```

---

## Demo Mode (80/20 Strategy)

### Shown Features (80%) - Delight User

| Feature | Purpose |
|---------|---------|
| Full editor experience | Prove product quality |
| AI analysis (3 times) | Experience AI power |
| Structure visualization | Visual impact |
| Document tree | Show professionalism |
| Real-time preview | WYSIWYG |
| Single document processing | Complete core flow |

### Locked Features (20%) - Create Pain Point

| Locked Feature | Trigger | Upgrade Message |
|----------------|---------|-----------------|
| Batch processing | Drop multiple files | "PRO can process 100 docs at once" |
| Fix all | Click "fix all" button | "PRO one-click fix, save 10 min" |
| PDF export | Click export | "PRO supports PDF/DOCX" |
| Cloud sync | Try to switch device | "PRO multi-device sync" |
| Publish | Try to share | "PRO one-click publish" |
| Version history | Try to restore | "PRO unlimited history" |

### Upgrade Triggers

```typescript
const UPGRADE_TRIGGERS = {
  'ai_limit': {
    trigger: 'aiUsageCount >= 3',
    title: 'Daily AI limit reached',
    benefit: 'PRO: Unlimited AI analysis'
  },
  'fix_all': {
    trigger: 'clickFixAllButton',
    title: 'One-click fix is PRO feature',
    benefit: 'Fix all issues, save 10 minutes'
  },
  'batch_upload': {
    trigger: 'dropMultipleFiles',
    title: 'Batch processing requires PRO',
    benefit: 'Drop 10 docs, auto-process all'
  },
  'export': {
    trigger: 'clickExportButton',
    title: 'Export requires PRO',
    benefit: 'PDF/DOCX/HTML formats'
  },
  'time_limit': {
    trigger: 'sessionTime >= 30min',
    title: 'You have used 30 minutes',
    benefit: 'Register to unlock more'
  }
};
```

---

## AI Action Layer

### Core Actions

| Action | Function | Input | Output |
|--------|----------|-------|--------|
| Analyze | Comprehensive document review | Document | Issue list + suggestions |
| Fix | One-click fix all issues | Document + Issues | Fixed document |
| Generate | Create content from prompt | Instructions | Generated content |
| Explain | Explain selected content | Selection | Plain explanation |
| Transform | Translate/formalize/simplify | Document + Mode | Transformed content |

### UI Structure

```
┌─────────────────────────────────┐
│  AI Action Layer                │
├─────────────────────────────────┤
│  [Review] [Assist]              │  ← Tab switch
├─────────────────────────────────┤
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ │
│  │ A │ │ F │ │ G │ │ E │ │ T │ │  ← Action buttons
│  └───┘ └───┘ └───┘ └───┘ └───┘ │
├─────────────────────────────────┤
│                                 │
│  Results / Suggestions          │  ← Output area
│                                 │
├─────────────────────────────────┤
│  [Apply] [Ignore] [Explain]     │  ← Action buttons
└─────────────────────────────────┘
```

---

## Conversion Funnel

```
Visitor → Register → Activate → Pay → Retain → Refer

Optimization targets:
├── Visitor → Register: 30%
│   • Pop register after 30 min demo
│   • "Save your work" prompt
│   • One-click social login
│
├── Register → Activate: 60%
│   • First-login guide to create doc
│   • AI shows value immediately
│   • 7-day usage tip emails
│
├── Activate → Pay: 5-8%
│   • Push PRO when AI limit reached
│   • Push PRO for batch scenarios
│   • Push PRO for export needs
│
├── Pay → Retain: 90%
│   • Continuous new features
│   • Data lock-in (docs, graphs)
│   • Usage reminder emails
│
└── Retain → Refer: 20%
    • Referral rewards
    • Social share buttons
    • "Share to Twitter" achievement
```

---

## Success Criteria

User after 30 minutes says:

> "这真他妈的好用，效率太高了，节省时间，准确，不出错！"
>
> "This is damn good, so efficient, saves time, accurate, no errors!"

---

*Document Version: 1.0*
