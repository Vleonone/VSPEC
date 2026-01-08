# VSPEC Documentation

> Production-grade documentation for VSPEC - The Documentation OS

---

## Quick Navigation

| Document | Description | Audience |
|----------|-------------|----------|
| [Product Spec](./PRODUCT-SPEC.md) | Core product specification, feature matrix, UX principles | Product, Design, Engineering |
| [AI Strategy](./AI-STRATEGY.md) | AI capability boundaries, cost control, error handling | Engineering, AI/ML |
| [Business Strategy](./BUSINESS-STRATEGY.md) | Pricing, conversion funnel, growth flywheel | Product, Business |
| [Implementation Guide](./IMPLEMENTATION-GUIDE.md) | Technical implementation steps, architecture | Engineering |

---

## HTML Documentation

Open [html/index.html](./html/index.html) in browser for formatted documentation.

---

## Core Value Proposition

```
VSPEC = Obsidian (Local-first) + GitBook (Publishing) + AI (Automation)

Core selling point:
"Drop messy docs in, get perfect docs out"
"$0.27/day, save 2 hours"
```

---

## Pricing Tiers

| Tier | Price | Target User |
|------|-------|-------------|
| **Personal** | Free | Students, individual trial |
| **PRO** | $12/mo or $99/yr | Freelancers, developers, creators |
| **Team** | $8/person/mo or $69/person/yr | Small teams (3-20 people) |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      VSPEC Architecture                      │
├─────────────────────────────────────────────────────────────┤
│  Command Palette (Cmd+K)                                     │
│  ├── CREATE: New document, template, import                 │
│  ├── MANAGE: Search, organize, publish                      │
│  └── ANALYZE: AI review, fix, translate                     │
├─────────────────────────────────────────────────────────────┤
│  Workspace Layout                                            │
│  ├── Left Panel: Context (file tree, outline, graph)        │
│  ├── Center Panel: Primary (editor, preview)                │
│  └── Right Panel: AI Action Layer                           │
├─────────────────────────────────────────────────────────────┤
│  AI Execution Layer                                          │
│  ├── Preflight Check (never produce inaccurate results)     │
│  ├── Model Selection (cost optimization)                    │
│  └── Queue Management (priority by tier)                    │
└─────────────────────────────────────────────────────────────┘
```

---

## Key Design Principles

1. **Command-First UX** - Cmd+K reaches any feature in 2 keystrokes
2. **80/20 Demo Strategy** - Complete experience, limited scale
3. **Time-Based Value** - Every paid feature saves measurable time
4. **Never Inaccurate** - AI rejects requests it cannot complete fully

---

## File Structure

```
VSPEC.APP/
├── docs/                          # This documentation
│   ├── README.md                  # Navigation (you are here)
│   ├── PRODUCT-SPEC.md            # Product specification
│   ├── AI-STRATEGY.md             # AI strategy
│   ├── BUSINESS-STRATEGY.md       # Business strategy
│   ├── IMPLEMENTATION-GUIDE.md    # Implementation guide
│   └── html/                      # HTML documentation
├── src/
│   ├── app/
│   │   ├── ai/
│   │   │   └── AIStrategy.ts      # AI strategy implementation
│   │   ├── components/
│   │   │   ├── CommandPalette.tsx # Global command interface
│   │   │   ├── AIActionLayer.tsx  # Unified AI panel
│   │   │   └── PricingTable.tsx   # Pricing display
│   │   └── pages/
│   │       ├── Workspace.tsx      # Main workspace
│   │       └── DemoPage.tsx       # Demo with 80/20 strategy
└── BUSINESS-STRATEGY.md           # Root business strategy
```

---

## Contact

- GitHub Issues: [Report bugs or request features]
- Documentation updates: Edit files in `/docs` directory

---

*Last updated: 2024*
