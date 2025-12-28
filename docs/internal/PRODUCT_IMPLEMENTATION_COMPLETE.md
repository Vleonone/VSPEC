# VSPEC Product Logic Implementation

## Implementation Structure

### Core Files Created

1. `/src/app/hooks/useDemoMode.ts`
   - 15-minute demo timer
   - Persistent state tracking
   - Expiration detection

2. `/src/app/components/onboarding/DemoOnboarding.tsx`
   - 7-step guided walkthrough
   - AI character with states
   - Fixed sequence execution

3. `/src/app/components/onboarding/DemoExpiredModal.tsx`
   - Forced registration modal
   - No close/skip allowed
   - Links to /signup

4. `/src/app/components/editor/DocumentPermissions.tsx`
   - Permission levels: view/comment/edit
   - Password protection
   - Share link generation (vspec.app/share/{id})

5. `/src/app/components/onboarding/OnboardingController.tsx`
   - Demo mode orchestration
   - Public page exclusion
   - Automatic trigger logic

### Modified Files

6. `/src/app/pages/Dashboard.tsx`
   - Added data-onboarding="workspace-overview"
   - Added data-onboarding="create-document"
   - Added data-onboarding="my-documents"

## Walkthrough Sequence

```
Step 1: workspace-overview
"Welcome to Vspec. This is your workspace overview."

Step 2: create-document
"This is where documents start with AI assistance."
- Card scale 102%
- Slight lift + background blur

Step 3: my-documents
"Manage all your knowledge here."

Step 4: team-workspace
"Collaborate with your team in shared spaces."

Step 5: ai-panel
"I can help you write, review, and fix issues instantly."

Step 6: paid-features
"Unlock advanced features by upgrading."

Step 7: End modal
- Primary CTA: Register Now → /signup
- Secondary CTA: Continue Exploring
```

## AI Character States

```typescript
type CharacterState = 'speaking' | 'waiting' | 'sleeping' | 'sad';

speaking: {
  emoji: '😊',
  animation: scale pulse (1→1.05→1, 0.6s loop)
}

waiting: {
  emoji: '🤖',
  animation: vertical float (y: 0→-4→0, 2s loop)
}

sleeping: {
  emoji: '😴',
  animation: breathing (scale: 1→0.95→1, 3s loop)
}

sad: {
  emoji: '😔',
  animation: static, 1.2s duration
}
```

## Demo Mode Logic

```typescript
DEMO_TIME_LIMIT = 15 * 60 * 1000 // 15 minutes

Triggers:
- First visit to /dashboard (not public pages)
- Runs walkthrough automatically
- After completion OR timeout → end demo

Expiration:
- Shows DemoExpiredModal (forced)
- No close button
- Only action: "Create Free Account" → /signup
```

## Permission Levels

```typescript
type PermissionLevel = 'view' | 'comment' | 'edit';

view: {
  icon: Eye,
  can: ['read'],
  cannot: ['comment', 'edit']
}

comment: {
  icon: MessageSquare,
  can: ['read', 'comment'],
  cannot: ['edit']
}

edit: {
  icon: Edit3,
  can: ['read', 'comment', 'edit']
}
```

## Share Link Format

```
INVALID: https://vspec.io/share/{id}
VALID:   https://vspec.app/share/{id}
```

## Storage Keys

```typescript
vspec_demo_state: {
  isDemo: boolean,
  hasSeenDemo: boolean,
  demoStartTime: number | null,
  demoTimeLimit: number
}

doc_permissions_{docId}: {
  isLocked: boolean,
  password: string, // base64 encoded
  permissionLevel: 'view' | 'comment' | 'edit'
}
```

## Public Pages (No Onboarding)

```typescript
const publicPages = [
  '/',
  '/login',
  '/signup',
  '/docs',
  '/pricing'
];
```

## Integration Points Required

### Dashboard
- [x] data-onboarding="workspace-overview"
- [x] data-onboarding="create-document"
- [x] data-onboarding="my-documents"
- [ ] data-onboarding="team-workspace"
- [ ] data-onboarding="paid-features"

### EditorPage
- [ ] data-onboarding="ai-panel"
- [ ] Add Eye icon (view mode toggle)
- [ ] Add Lock icon (permissions modal)
- [ ] Integrate DocumentPermissions component

## Execution Checklist

- [x] Demo timer hook
- [x] 7-step walkthrough component
- [x] AI character with 4 states
- [x] Forced expiration modal
- [x] Permission system (view/comment/edit)
- [x] Share link format (vspec.app/share/{id})
- [x] Onboarding controller
- [x] Dashboard data attributes (partial)
- [ ] Complete Dashboard data attributes
- [ ] EditorPage integration
- [ ] View mode toggle implementation
- [ ] Lock icon UI placement
