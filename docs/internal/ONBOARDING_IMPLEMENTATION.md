# VSPEC Onboarding System Implementation

## Files Created

### Core System
1. `/src/app/hooks/useOnboarding.ts` - State machine controller hook
2. `/src/app/hooks/useInactivity.ts` - Inactivity detection for sleeping assistant
3. `/src/app/components/onboarding/OnboardingController.tsx` - Main orchestrator
4. `/src/app/components/onboarding/VspecAssistant.tsx` - Mascot assistant with states
5. `/src/app/components/onboarding/OnboardingHighlight.tsx` - Highlight overlay component
6. `/src/app/components/onboarding/QuickActionsPanel.tsx` - Quick help menu
7. `/src/app/components/onboarding/RegisterModal.tsx` - Post-onboarding signup prompt

### Features
8. `/src/app/components/editor/PasswordLock.tsx` - Password protection modal
9. `/src/app/components/editor/PreviewToggle.tsx` - Preview/Edit mode toggle

### Modified Files
10. `/src/app/App.tsx` - Added OnboardingController globally

## Implementation Status

### ✅ Completed
- [x] Onboarding state machine with 10 states
- [x] Persistent progress via localStorage (key: vspec_onboarding_v1)
- [x] Assistant mascot with 6 behavior states (idle/speaking/pointing/sleeping/sad/success)
- [x] Inactivity detection (180s timeout → sleeping)
- [x] Quick actions panel with links to Docs
- [x] Register modal after onboarding completion
- [x] Sad expression on Skip/Cancel (shows once)
- [x] Password protection for documents (local storage mock, API-ready)
- [x] Preview toggle component

### 🔄 Requires Integration

The following pages need data-onboarding attributes added:

#### Dashboard.tsx
Add these attributes:
```tsx
// Search bar area
<div data-onboarding="search-bar">...</div>

// Create document (already has data-tour="create-document")
<div data-onboarding="create-document" data-tour="create-document">...</div>

// My documents (already has data-tour="my-documents")
<div data-onboarding="my-documents" data-tour="my-documents">...</div>
```

#### EditorPage.tsx
Add these attributes:
```tsx
// Main editor textarea
<div data-onboarding="editor-main">...</div>

// Left sidebar
<div data-onboarding="left-sidebar">...</div>

// Editor toolbar
<div data-onboarding="editor-toolbar">...</div>

// AI Panel (right side)
<div data-onboarding="ai-panel">...</div>

// Preview/Lock tools
<div data-onboarding="preview-lock-tools">
  <PreviewToggle />
  <PasswordLock />
</div>

// Assistant widget (bottom-left)
<div data-onboarding="assistant-widget">
  {/* OnboardingController renders assistant here */}
</div>
```

## State Flow

```
not_started 
  ↓
dashboard_intro (highlight search bar)
  ↓
dashboard_zones (highlight create document)
  ↓
open_workspace_prompt (highlight my documents)
  ↓
workspace_intro (editor main area)
  ↓
workspace_left_nav (document tree)
  ↓
workspace_editor_toolbar (formatting tools)
  ↓
workspace_right_ai_panel (AI proofreading)
  ↓
workspace_right_tools (preview/lock)
  ↓
quick_actions_widget (assistant help)
  ↓
finished → Register modal
```

## Assistant States

| State | Emoji | Trigger | Animation |
|-------|-------|---------|-----------|
| idle | 🤖 | Default | Breathing (y: 0→-4→0, 2s loop) |
| speaking | 😊 | During onboarding step | Scale pulse (1→1.05→1, 0.6s loop) |
| pointing | 😊 | Same as speaking | Horizontal nudge (x: 0→4→0, 1s loop) |
| sleeping | 😴 | 180s inactivity | Slow breathe (scale: 1→0.95→1, 3s loop) |
| sad | 😔 | Skip/Cancel (once) | Static for 1.2s |
| success | 🎉 | Registration complete | Static for 2s |

## Storage Keys

- `vspec_onboarding_v1` - Onboarding progress
  ```json
  {
    "state": "workspace_intro",
    "skipped": false,
    "completedAt": "2025-12-25T12:00:00Z" // optional
  }
  ```

- `doc_lock_<docId>` - Document password
  ```json
  {
    "hash": "hash_abc123",
    "createdAt": "2025-12-25T12:00:00Z"
  }
  ```

## API-Ready Interfaces

### Password Lock
Current: Local storage with simple hash
Production: Replace localStorage calls with API endpoints
```typescript
// Mock
localStorage.setItem(`doc_lock_${docId}`, JSON.stringify(lockData));

// Production (future)
await fetch('/api/documents/${docId}/lock', {
  method: 'POST',
  body: JSON.stringify({ password: hash(password) })
});
```

## Manual Test Checklist

### First Visit - Dashboard Onboarding
- [ ] Open `/dashboard` for first time
- [ ] Should see mascot appear bottom-left with 🤖 face
- [ ] Should see dimmed background (0.6 opacity)
- [ ] Should highlight search bar area with subtle pulse
- [ ] Speech bubble says "This is your overview. Quick search and commands live here."
- [ ] Click "Next" → highlights Create Document area
- [ ] Click "Next" → highlights My Documents area
- [ ] Step counter shows "Step 1 of 10", "Step 2 of 10", etc.

### Skip Functionality
- [ ] Click "Skip" button
- [ ] Mascot changes to 😔 sad face for 1.2 seconds
- [ ] After 1.2s, onboarding ends and assistant docks as idle 🤖
- [ ] Reload page → onboarding does NOT restart
- [ ] Check localStorage: `vspec_onboarding_v1` state = "finished", skipped = true

### Back Navigation
- [ ] Start onboarding
- [ ] Go to Step 2
- [ ] Click "Back" button
- [ ] Should return to Step 1
- [ ] Highlight and message update correctly

### Dashboard → Workspace Transition
- [ ] Complete dashboard steps (Steps 1-3)
- [ ] Click on "My Documents" or navigate to `/editor`
- [ ] Onboarding should continue at "workspace_intro" (Step 4)
- [ ] Highlights editor main area
- [ ] Progress persists across page navigation

### Workspace Onboarding
- [ ] Continue from Step 4
- [ ] Should highlight: left sidebar → toolbar → AI panel → preview/lock tools
- [ ] Each step shows correct message in speech bubble
- [ ] Final step highlights assistant widget
- [ ] Click "Next" on final step → onboarding finishes

### Register Modal
- [ ] Complete all onboarding steps
- [ ] Register modal appears with "Unlock Full Workspace" title
- [ ] Shows 3 benefits with bullet points
- [ ] Click "Register Now" → mascot shows 🎉 success face, redirects to /signup
- [ ] Click "Not Now" → mascot shows 😔 sad face for 1.2s, modal closes

### Inactivity Detection
- [ ] Complete/skip onboarding
- [ ] Assistant docks as 🤖 idle
- [ ] Do NOT touch mouse/keyboard for 3 minutes
- [ ] Assistant changes to 😴 sleeping with slow breathing animation
- [ ] Move mouse → assistant wakes to 🤖 idle

### Quick Actions Panel
- [ ] Click the "?" badge on assistant widget
- [ ] Quick Actions panel opens above assistant
- [ ] Shows 5 action items with icons
- [ ] Click any item → redirects to /docs with anchor
- [ ] Click "View all documentation" → redirects to /docs
- [ ] Click outside or X → panel closes

### Preview Toggle (Editor)
- [ ] Navigate to `/editor` or `/documents`
- [ ] Find Preview/Lock tools area (should add to UI)
- [ ] Click "Edit" button
- [ ] Button changes to "Preview" with eye icon
- [ ] Editor switches to read-only preview mode
- [ ] Click "Preview" → switches back to "Edit" mode

### Password Lock (Editor)
- [ ] Click Lock icon/button
- [ ] Modal opens: "Password Protect Document"
- [ ] Enter password (min 6 chars)
- [ ] Enter confirm password
- [ ] If mismatch → shows error "Passwords do not match"
- [ ] If match → shows success "Password Set" with checkmark
- [ ] Close and reopen modal → shows "Password Protection Active"
- [ ] Click "Remove Password Protection" → success message
- [ ] Check localStorage: `doc_lock_<docId>` is set/removed

### Dead UI Fixes (TO DO)
- [ ] AI Proofreading "Apply fixes" button works (mock or real)
- [ ] Export button triggers download (can be mock)
- [ ] Collaborate button opens share modal
- [ ] All right-panel buttons have click handlers

### Edge Cases
- [ ] Refresh page mid-onboarding → resumes at same step
- [ ] Navigate away mid-onboarding → progress saved
- [ ] Clear localStorage → onboarding restarts from scratch
- [ ] Skip onboarding, then clear localStorage, reload → restarts
- [ ] Multiple clicks on "Next" → doesn't skip steps
- [ ] Click dimmed background → acts as Skip

### Accessibility
- [ ] Keyboard navigation: Tab through buttons
- [ ] Enter/Space activates buttons
- [ ] Esc closes modals
- [ ] Screen reader announces step progress

## Reset Onboarding (Developer)

Open browser console:
```javascript
localStorage.removeItem('vspec_onboarding_v1');
location.reload();
```

## Next Steps

1. **Add data-onboarding attributes to Dashboard.tsx**
   - Wrap search bar area
   - Add to existing data-tour elements

2. **Add data-onboarding attributes to EditorPage.tsx**
   - Main editor
   - Left sidebar
   - Toolbar
   - AI panel
   - Add Preview/Lock tools

3. **Fix Dead UI in EditorPage.tsx**
   - Wire up "Apply fixes" button
   - Add Export handler (mock download)
   - Add Collaborate handler (open modal)

4. **Optional Enhancements**
   - Add issue detection badge on assistant when AI finds errors
   - Add "Learn more" links in speech bubbles
   - Add progress bar at top during onboarding
   - Add celebration animation on completion

## Design Compliance

✅ Minimal, non-intrusive design
✅ Subtle highlight pulse (800ms)
✅ Small lift animation (6px)
✅ Quick fades (200ms)
✅ No heavy glow or constant popups
✅ Quiet by default, user controls skip
✅ Single sad expression on cancel (no guilt loops)
✅ Assistant docks bottom-left when idle
✅ Consistent with existing UI style
✅ No emoji used in main UI (only for assistant face)
