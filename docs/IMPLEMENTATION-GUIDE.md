# VSPEC Implementation Guide

> Technical implementation steps for the VSPEC Documentation OS

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Radix UI |
| State | React Context / Zustand |
| Editor | Monaco / CodeMirror |
| Build | Vite |
| Backend | Supabase (Auth, DB, Storage) |
| AI | OpenAI API / Claude API |
| Deployment | Vercel / Cloudflare |

---

## Project Structure

```
src/
├── app/
│   ├── ai/
│   │   └── AIStrategy.ts          # AI strategy implementation
│   ├── components/
│   │   ├── CommandPalette.tsx     # Global command interface
│   │   ├── AIActionLayer.tsx      # Unified AI panel
│   │   ├── PricingTable.tsx       # Pricing display
│   │   └── UpgradeModal.tsx       # Upgrade prompts
│   ├── pages/
│   │   ├── Workspace.tsx          # Main workspace
│   │   ├── DemoPage.tsx           # Demo with limits
│   │   └── PricingPage.tsx        # Pricing page
│   ├── hooks/
│   │   ├── useAI.ts               # AI operations hook
│   │   ├── useAuth.ts             # Authentication hook
│   │   └── useSubscription.ts     # Subscription state
│   ├── lib/
│   │   ├── api.ts                 # API client
│   │   ├── supabase.ts            # Supabase client
│   │   └── utils.ts               # Utility functions
│   └── App.tsx                    # Root component
├── styles/
│   └── globals.css                # Global styles
└── index.tsx                      # Entry point
```

---

## Implementation Priority

### P0 - Core (Week 1-2)

| Component | Files | Description |
|-----------|-------|-------------|
| Command Palette | `CommandPalette.tsx` | Cmd+K global access |
| Workspace | `Workspace.tsx` | Three-panel layout |
| AI Action Layer | `AIActionLayer.tsx` | Unified AI interface |
| Editor | `Editor.tsx` | Document editing |

### P1 - Features (Week 3-4)

| Component | Files | Description |
|-----------|-------|-------------|
| AI Preflight | `AIStrategy.ts` | Token limits, chunking |
| Demo Mode | `DemoPage.tsx` | 80/20 strategy |
| Upgrade Flow | `UpgradeModal.tsx` | Conversion triggers |
| Pricing | `PricingTable.tsx` | Tier comparison |

### P2 - Polish (Week 5-6)

| Component | Files | Description |
|-----------|-------|-------------|
| Payment | `PaymentIntegration.tsx` | Stripe/LemonSqueezy |
| Cloud Sync | `sync.ts` | Supabase real-time |
| Export | `export.ts` | PDF/DOCX generation |
| Publish | `publish.ts` | Public URL generation |

---

## Key Implementations

### 1. Command Palette

```typescript
// src/app/components/CommandPalette.tsx

export function useCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    toggle: () => setIsOpen(prev => !prev)
  };
}
```

### 2. AI Preflight Check

```typescript
// src/app/ai/AIStrategy.ts

export function preflightCheck(
  content: string,
  userTier: 'personal' | 'pro' | 'team',
  operation: 'analyze' | 'generate' | 'transform'
): PreflightResult {
  const estimatedTokens = TOKEN_LIMITS.ESTIMATE_TOKENS(content);
  const limit = TOKEN_LIMITS.TIERS[userTier].maxInputTokens;

  // Case 1: Within limit - process fully
  if (estimatedTokens <= limit) {
    return { canProcess: true, strategy: 'full', estimatedTokens };
  }

  // Case 2: Exceeds but can chunk (Pro/Team only)
  if (userTier !== 'personal' && estimatedTokens <= limit * 4) {
    const chunks = Math.ceil(estimatedTokens / limit);
    return {
      canProcess: true,
      strategy: 'chunked',
      chunks,
      estimatedTokens,
      warningMessage: `Document will be processed in ${chunks} parts`
    };
  }

  // Case 3: Personal user over limit
  if (userTier === 'personal') {
    return {
      canProcess: false,
      strategy: 'rejected',
      estimatedTokens,
      errorMessage: 'Document exceeds Personal limit. Upgrade to PRO for 4x capacity.'
    };
  }

  // Case 4: Too long for anyone
  return {
    canProcess: false,
    strategy: 'rejected',
    estimatedTokens,
    errorMessage: 'Document too long. Please split into multiple documents.'
  };
}
```

### 3. Upgrade Trigger System

```typescript
// src/app/hooks/useUpgradeTrigger.ts

export function useUpgradeTrigger() {
  const [showModal, setShowModal] = useState(false);
  const [trigger, setTrigger] = useState<UpgradeTrigger | null>(null);

  const triggerUpgrade = (reason: UpgradeTrigger) => {
    setTrigger(reason);
    setShowModal(true);

    // Track conversion event
    analytics.track('upgrade_trigger', {
      trigger: reason.id,
      timestamp: Date.now()
    });
  };

  return {
    showModal,
    trigger,
    triggerUpgrade,
    closeModal: () => setShowModal(false)
  };
}

// Usage in components
const { triggerUpgrade } = useUpgradeTrigger();

// When AI limit reached
if (dailyUsage >= 20 && tier === 'personal') {
  triggerUpgrade({
    id: 'ai_limit',
    title: 'Daily AI limit reached',
    benefit: 'PRO: Unlimited AI analysis'
  });
}

// When batch upload attempted
if (files.length > 1 && tier === 'personal') {
  triggerUpgrade({
    id: 'batch_upload',
    title: 'Batch processing requires PRO',
    benefit: 'Process 100 documents at once'
  });
}
```

### 4. Workspace Layout

```typescript
// src/app/pages/Workspace.tsx

export function Workspace() {
  const [leftWidth, setLeftWidth] = useState(240);
  const [rightWidth, setRightWidth] = useState(320);

  return (
    <div className="flex h-screen">
      {/* Context Panel */}
      <aside
        style={{ width: leftWidth }}
        className="border-r flex-shrink-0"
      >
        <ContextPanel />
      </aside>

      {/* Resize Handle */}
      <ResizeHandle onResize={setLeftWidth} />

      {/* Primary Panel */}
      <main className="flex-1 overflow-hidden">
        <EditorPanel />
      </main>

      {/* Resize Handle */}
      <ResizeHandle onResize={setRightWidth} />

      {/* AI Action Layer */}
      <aside
        style={{ width: rightWidth }}
        className="border-l flex-shrink-0"
      >
        <AIActionLayer />
      </aside>
    </div>
  );
}
```

---

## Environment Variables

```bash
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx

# AI
OPENAI_API_KEY=sk-xxx
ANTHROPIC_API_KEY=sk-ant-xxx

# Payment
STRIPE_SECRET_KEY=sk_xxx
LEMON_SQUEEZY_API_KEY=lemon_sk_xxx
NOWPAYMENTS_API_KEY=xxx

# App
NEXT_PUBLIC_APP_URL=https://vspec.app
```

---

## Database Schema (Supabase)

```sql
-- Users table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  tier TEXT DEFAULT 'personal' CHECK (tier IN ('personal', 'pro', 'team')),
  daily_ai_usage INTEGER DEFAULT 0,
  last_ai_reset TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Documents
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  content TEXT,
  is_cloud BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- AI Usage tracking
CREATE TABLE ai_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  operation TEXT NOT NULL,
  tokens_used INTEGER,
  model TEXT,
  cached BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Subscriptions
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  provider TEXT NOT NULL,
  provider_subscription_id TEXT,
  status TEXT DEFAULT 'active',
  tier TEXT NOT NULL,
  started_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP
);
```

---

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/ai/analyze` | POST | Document analysis |
| `/api/ai/fix` | POST | Fix all issues |
| `/api/ai/generate` | POST | Generate content |
| `/api/ai/transform` | POST | Translate/formalize |
| `/api/documents` | GET, POST | Document CRUD |
| `/api/documents/:id` | GET, PUT, DELETE | Single document |
| `/api/subscription` | GET | Get user subscription |
| `/api/webhooks/stripe` | POST | Stripe webhook |
| `/api/webhooks/lemon` | POST | Lemon Squeezy webhook |

---

## Testing Checklist

### Unit Tests

- [ ] Token estimation accuracy
- [ ] Preflight check logic
- [ ] Upgrade trigger conditions
- [ ] Cache key generation

### Integration Tests

- [ ] AI processing pipeline
- [ ] Payment flow
- [ ] Document sync
- [ ] Export generation

### E2E Tests

- [ ] Demo flow → Register → Upgrade
- [ ] Full document editing cycle
- [ ] AI analysis with chunking
- [ ] Payment completion

---

## Deployment

### Vercel Configuration

```json
// vercel.json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "OPENAI_API_KEY": "@openai-api-key",
    "SUPABASE_URL": "@supabase-url"
  }
}
```

### Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production
npm run preview

# Type check
npm run typecheck

# Lint
npm run lint
```

---

## Monitoring

| Metric | Tool | Alert Threshold |
|--------|------|-----------------|
| AI latency | Vercel Analytics | > 5s |
| Error rate | Sentry | > 1% |
| Conversion rate | PostHog | < 3% |
| AI cost | OpenAI Dashboard | > $100/day |

---

*Document Version: 1.0*
