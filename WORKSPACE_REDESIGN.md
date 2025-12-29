# VSPEC Workspace Redesign Plan
## Obsidian + GitBook = VSPEC

---

## 1. Core Philosophy

```
Obsidian: Local-first, markdown, graph view, minimal UI
GitBook:  Beautiful publishing, versioning, team collaboration
VSPEC:    Write locally → AI enhance → Publish beautifully
```

---

## 2. New Workspace Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  Logo   [Search Cmd+K]              [Preview] [Publish] [Settings]  │
├─────────────┬───────────────────────────────────────┬───────────────┤
│             │                                       │               │
│  EXPLORER   │         EDITOR / PREVIEW              │   AI PANEL    │
│             │                                       │               │
│  📁 Docs    │  ┌─────────────────────────────────┐  │  ╭───────────╮│
│    📄 Doc1  │  │ # Document Title                │  │  │ Assistant ││
│    📄 Doc2  │  │                                 │  │  │           ││
│  📁 Drafts  │  │ Content here...                 │  │  │ Proofread ││
│             │  │                                 │  │  │ Rewrite   ││
│  ─────────  │  │                                 │  │  │ Translate ││
│  🤖 AI Gen  │  │                                 │  │  │           ││
│  ⏱ Recent   │  └─────────────────────────────────┘  │  │ ────────  ││
│  ⭐ Starred │                                       │  │ Chat...   ││
│  🗑 Trash   │                                       │  ╰───────────╯│
│             │                                       │               │
├─────────────┴───────────────────────────────────────┴───────────────┤
│  Status: Auto-saved | Words: 1,234 | Reading: 5 min                 │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 3. Feature Consolidation

### KEEP (Core Features)
| Feature | Component | Notes |
|---------|-----------|-------|
| Rich Text Editor | RichTextEditor.tsx | Core editing |
| File Tree | FileTree.tsx | Document management |
| AI Panel | AIPanel.tsx | Unified AI interface |
| Workspace Layout | WorkspaceLayout.tsx | Three-column layout |
| Document Store | documentStore.ts | State management |

### REMOVE (Unused/Duplicate)
| Component | Reason |
|-----------|--------|
| PublishPanel.tsx | Never used, duplicate of inline publish |
| PublishOptimized.tsx | Just an image, no functionality |
| AIDocumentProcessor.tsx | Duplicate of AIPanel features |
| DocumentStructureGraph.tsx | Merge into AIPanel or remove |
| GitSyncPublish.tsx | Fake OAuth, never worked |
| AIWorkflowBuilder.tsx | Never integrated |
| AIProofreadingDemo.tsx | Demo only |
| FloatingAIButton.tsx | Not visible anywhere |
| MobileAIDrawer.tsx | Unclear usage |
| AiReviewOptimized.tsx | Incomplete stub |

### CONSOLIDATE (Merge Features)
| Current | New Location | Notes |
|---------|--------------|-------|
| Structure View (standalone page) | Merge into Editor toggle | Cmd+G in editor |
| AI Tools (dropdown) | Merge into AI Panel | Single AI interface |
| Template Modal + Marketplace | Single Template Browser | |

---

## 4. New Publish Flow (GitBook Style)

### Publish Button Design
```tsx
// New Publish Button Component
<PublishButton>
  ┌─────────────────────────────────────────┐
  │  🚀 Publish                             │
  │  ─────────────────────────────────────  │
  │                                         │
  │  📍 URL Slug                            │
  │  ┌───────────────────────────────────┐  │
  │  │ my-awesome-document               │  │
  │  └───────────────────────────────────┘  │
  │  https://vspec.pub/username/slug        │
  │                                         │
  │  👁 Visibility                          │
  │  ○ Public  ○ Unlisted  ● Private        │
  │                                         │
  │  📂 Collection (optional)               │
  │  ┌───────────────────────────────────┐  │
  │  │ Select collection...              ▼│  │
  │  └───────────────────────────────────┘  │
  │                                         │
  │  🏷 Tags                                │
  │  ┌───────────────────────────────────┐  │
  │  │ [tutorial] [guide] + Add tag      │  │
  │  └───────────────────────────────────┘  │
  │                                         │
  │  🎨 Cover Image                         │
  │  ┌───────────────────────────────────┐  │
  │  │  [Upload] or [AI Generate]        │  │
  │  └───────────────────────────────────┘  │
  │                                         │
  │  ─────────────────────────────────────  │
  │  [Cancel]              [Publish Now] 🚀 │
  └─────────────────────────────────────────┘
</PublishButton>
```

### Published Page Features (GitBook Style)
- Clean reading view with table of contents
- Copy link / Share buttons
- View count / Reading time
- Comments section (optional)
- Version history
- Custom styling/themes

---

## 5. AI Panel Redesign

### Unified AI Interface
```
┌─────────────────────────────────┐
│  🤖 VSPEC AI                    │
├─────────────────────────────────┤
│                                 │
│  Quick Actions                  │
│  ┌───────┐ ┌───────┐ ┌───────┐  │
│  │Proofread│ │Rewrite│ │Summarize│  │
│  └───────┘ └───────┘ └───────┘  │
│  ┌───────┐ ┌───────┐ ┌───────┐  │
│  │Translate│ │Expand │ │Outline│   │
│  └───────┘ └───────┘ └───────┘  │
│                                 │
│  ─────────────────────────────  │
│                                 │
│  💬 Chat                        │
│  ┌─────────────────────────────┐│
│  │ User: Help me improve this  ││
│  │ AI: I've analyzed your...   ││
│  │ ...                         ││
│  └─────────────────────────────┘│
│  ┌─────────────────────────────┐│
│  │ Ask anything about your doc ││
│  └─────────────────────────────┘│
│                                 │
│  ─────────────────────────────  │
│                                 │
│  📊 Document Insights           │
│  • Words: 1,234                 │
│  • Reading time: 5 min          │
│  • Readability: Good            │
│  • Issues found: 3              │
│                                 │
└─────────────────────────────────┘
```

### Remove Separate AI Pages
- /ai-processor → Merged into AI Panel
- /structure-graph → Cmd+G in editor
- AI Tools dropdown → Removed (use AI Panel)

---

## 6. User Tier Features

### Free Tier
| Feature | Limit |
|---------|-------|
| Documents | 10 max |
| AI Requests | 20/day |
| Publishing | No (drafts only) |
| Export | Markdown only |
| Storage | 100MB |
| Structure View | Basic (5 nodes) |

### Personal ($9/month)
| Feature | Limit |
|---------|-------|
| Documents | 100 max |
| AI Requests | 100/day |
| Publishing | 5 published docs |
| Export | MD, Word, PDF |
| Storage | 2GB |
| Structure View | Full |
| Custom slug | Yes |
| Remove branding | No |

### Pro ($19/month)
| Feature | Limit |
|---------|-------|
| Documents | Unlimited |
| AI Requests | 500/day |
| Publishing | Unlimited |
| Export | All formats |
| Storage | 10GB |
| Structure View | Full + AI |
| Custom domain | Yes |
| Remove branding | Yes |
| Analytics | Basic |
| API Access | Yes |

### Team ($49/month)
| Feature | Limit |
|---------|-------|
| Everything in Pro | + |
| Team members | 5 included |
| Real-time collaboration | Yes |
| Version history | 30 days |
| Admin dashboard | Yes |
| Priority support | Yes |
| SSO | Yes |
| Advanced analytics | Yes |

---

## 7. Files to Remove

```bash
# Unused components
src/app/components/PublishPanel.tsx
src/app/components/PublishOptimized.tsx
src/app/components/AIDocumentProcessor.tsx
src/app/components/DocumentStructureGraph.tsx
src/app/components/GitSyncPublish.tsx
src/app/components/AIWorkflowBuilder.tsx
src/app/components/AIProofreadingDemo.tsx
src/app/components/FloatingAIButton.tsx
src/app/components/MobileAIDrawer.tsx
src/app/components/AiReviewOptimized.tsx

# Legacy directories
src/app/components/editor/  (if exists and unused)
```

---

## 8. Routes to Remove/Redirect

```tsx
// Remove these routes from App.tsx
'/ai-processor' → Redirect to /workspace
'/structure-graph' → Redirect to /workspace (use Cmd+G)
'/git-sync' → Remove entirely (fake feature)

// Keep but improve
'/workspace' → Main workspace
'/pricing' → Updated with new tiers
'/dashboard' → Clean up
```

---

## 9. Implementation Priority

### Phase 1: Cleanup (1-2 days)
1. Delete unused components listed above
2. Remove fake/broken routes
3. Clean up imports

### Phase 2: Publish Redesign (2-3 days)
1. Create new PublishModal component (GitBook style)
2. Add visibility options, slug, tags, cover
3. Connect to Supabase for cloud publishing
4. Add published document viewer

### Phase 3: AI Consolidation (2-3 days)
1. Remove AI Tools dropdown from toolbar
2. Enhance AIPanel with quick actions
3. Add Document Insights section
4. Remove separate AI pages

### Phase 4: Tier Implementation (1-2 days)
1. Update useSubscription hook with new tiers
2. Add feature gates throughout app
3. Update pricing page

### Phase 5: Polish (1-2 days)
1. Mobile responsiveness
2. Keyboard shortcuts consistency
3. Performance optimization

---

## 10. Visual Design Guidelines

### Colors (Keep existing)
- Primary: #7C85ED (VSPEC Purple)
- Success: #10B981
- Warning: #F59E0B
- Error: #EF4444

### Typography
- Headings: Inter/System font, semibold
- Body: Inter/System font, regular
- Code: JetBrains Mono / Fira Code

### Components
- Rounded corners: 8-12px
- Shadows: Subtle, layered
- Borders: 1px, light gray
- Spacing: 8px base unit

### Animations
- Subtle transitions (200-300ms)
- No jarring animations
- Smooth panel resizing

---

## 11. Summary

```
BEFORE: Fragmented features, duplicate components, confusing UX
AFTER:  Clean workspace, unified AI, beautiful publishing
```

Key Changes:
1. ✅ Delete 10+ unused components
2. ✅ Merge 3 AI interfaces into 1
3. ✅ Create GitBook-style publish flow
4. ✅ Clear tier feature differentiation
5. ✅ Remove fake/broken features
