# VSPEC Landing Page - Density & Semantic Token Refactor Guide

## Executive Summary
This document provides a comprehensive guide for refactoring `LandingPageNew.tsx` to comply with the new GLOBAL UI DENSITY PASS and DUAL-THEME SAFETY MODE requirements.

## ✅ Theme System Already Updated
The following changes have been completed in `/src/styles/theme.css`:

1. **Base font size**: 16px → 15px
2. **Line height**: 1.6 → 1.45 (normal)
3. **Semantic text tokens** added:
   - `--text-primary`: #1A1A1A (light) / #E5E5E5 (dark)
   - `--text-secondary`: #4A4A4A (light) / #B0B0B0 (dark)
   - `--text-muted`: #6B6B6B (light) / #8A8A8A (dark)
   - `--text-inverse`: #FFFFFF (light) / #1A1A1A (dark)
   - `--text-accent`: #7C85ED (light) / #9BA0F5 (dark)

4. **Content width constraints** added:
   - `--content-width-text`: 560px
   - `--content-width-narrow`: 480px
   - `--content-width-medium`: 720px
   - `--content-width-wide`: 960px

## 🎯 Required Changes in LandingPageNew.tsx

### 1. GLOBAL SPACING REDUCTION

**Find and Replace (4 instances):**
```tsx
// FROM:
paddingTop: '120px',
paddingBottom: '120px'

// TO:
paddingTop: '60px',
paddingBottom: '60px'
```

**Affected sections:**
- Line 613-614: Features section
- Line 854-855: How it works section
- Line 1293-1294: Pricing section
- Line 1759-1760: Final CTA section

---

### 2. SEMANTIC COLOR TOKENS - Text Colors

**Replace ALL instances of hard-coded text colors:**

#### Primary Text (#1A1A1A → var(--text-primary))
**Pattern to find:** `color: '#1A1A1A'`
**Replace with:** `color: 'var(--text-primary)'`
**Estimated occurrences:** ~35 instances

**Key locations:**
- Lines 96, 103, 110, 120, 200 (Navigation links, buttons)
- Lines 287, 366 (Hero text)
- Lines 470, 552, 872, 910, etc. (Section headings)

#### Secondary Text (#4A4A4A → var(--text-secondary))
**Pattern to find:** `color: '#4A4A4A'`
**Replace with:** `color: 'var(--text-secondary)'`
**Estimated occurrences:** ~10 instances

**Key locations:**
- Lines 479 (Hero description)
- Lines 561 (Feature descriptions)
- Line 1319 (Pricing description)

#### Muted Text (#6B6B6B → var(--text-muted))
**Pattern to find:** `color: '#6B6B6B'`
**Replace with:** `color: 'var(--text-muted)'`
**Estimated occurrences:** ~8 instances

**Key locations:**
- Lines 96, 103, 110, 177, 184, 191 (Navigation links)
- Line 881 (Section descriptions)

#### Inverse Text (#ffffff → var(--text-inverse))
**Pattern to find:** `color: '#ffffff'`
**Replace with:** `color: 'var(--text-inverse)'`
**Estimated occurrences:** ~12 instances

**Key locations:**
- Lines 132, 212 (CTA buttons)
- Lines 387, 711, 795 (Dark background text)

#### Accent Text (#7C85ED → var(--text-accent))
**Pattern to find:** `color: '#7C85ED'`
**Replace with:** `color: 'var(--text-accent)'`
**Estimated occurrences:** ~12 instances

**Key locations:**
- Line 309 (Animated words)
- Lines 545, 569, 931, 1009, 1086, 1164, 1241 (Icons and highlights)

---

### 3. SEMANTIC COLOR TOKENS - Background Colors

#### Base Background (#FAFAFA → var(--color-bg-base))
**Pattern to find:** `background: '#FAFAFA'`
**Replace with:** `background: 'var(--color-bg-base)'`
**Estimated occurrences:** ~6 instances

**Key locations:**
- Line 61 (Root background)
- Lines 526, 587, 853 (Section backgrounds)
- Line 1270 (Card backgrounds)

#### Surface Background (#ffffff → var(--color-surface))
**Pattern to find:** `background: '#ffffff'`
**Replace with:** `background: 'var(--color-surface)'`
**Estimated occurrences:** ~8 instances

**Key locations:**
- Lines 415, 451, 1292, 1758 (Section backgrounds)

---

### 4. CARD PADDING REDUCTION

**Find all instances of:**
```tsx
padding: '32px'
padding: '40px'
padding: '48px'
```

**Replace with:**
```tsx
padding: '20px'
```

**Estimated occurrences:** ~15 instances
**Key locations:**
- Line 528 (Value prop cards)
- Line 676, 705 (Features drawer)
- Feature detail sections throughout

---

### 5. TEXT WIDTH CONSTRAINTS

**Add to ALL paragraph containers that contain body text:**

```tsx
// Add this property:
maxWidth: 'var(--content-width-text)', // 560px

// Example:
<p style={{
  fontFamily: 'Inter, sans-serif',
  fontSize: '20px',
  lineHeight: '30px',
  color: 'var(--text-primary)',
  maxWidth: 'var(--content-width-text)', // <-- ADD THIS
  margin: 0
}}>
```

**Target elements:**
- Hero description (line ~360)
- Section descriptions (lines ~475, 712, 880, etc.)
- Feature descriptions
- Pricing descriptions

---

### 6. HERO SECTION HEIGHT REDUCTION

**Current (line 224-228):**
```tsx
<section className="relative" style={{ 
  paddingTop: '80px',
  paddingBottom: '120px',
  overflow: 'hidden' 
}}>
```

**Change to:**
```tsx
<section className="relative" style={{ 
  paddingTop: '60px',
  paddingBottom: '80px',
  overflow: 'hidden' 
}}>
```

**Also reduce hero animation size (line 344-348):**
```tsx
// FROM:
style={{
  width: '500px',
  height: '500px',
  flexShrink: 0
}}

// TO:
style={{
  width: '400px',
  height: '400px',
  flexShrink: 0
}}
```

---

## 📋 Checklist

### Phase 1: Global Replacements (Automated-friendly)
- [ ] Replace all `paddingTop: '120px'` → `'60px'` (4 instances)
- [ ] Replace all `paddingBottom: '120px'` → `'60px'` (4 instances)
- [ ] Replace all `color: '#1A1A1A'` → `'var(--text-primary)'` (~35)
- [ ] Replace all `color: '#4A4A4A'` → `'var(--text-secondary)'` (~10)
- [ ] Replace all `color: '#6B6B6B'` → `'var(--text-muted)'` (~8)
- [ ] Replace all `color: '#ffffff'` → `'var(--text-inverse)'` (~12)
- [ ] Replace all `color: '#7C85ED'` → `'var(--text-accent)'` (~12)
- [ ] Replace all `background: '#FAFAFA'` → `'var(--color-bg-base)'` (~6)
- [ ] Replace all `background: '#ffffff'` → `'var(--color-surface)'` (~8)

### Phase 2: Card Density (Manual review required)
- [ ] Reduce card padding from 32-48px → 20px (~15 instances)
- [ ] Verify visual balance after padding changes

### Phase 3: Text Width Constraints (Manual review required)
- [ ] Add `maxWidth: 'var(--content-width-text)'` to all body text paragraphs
- [ ] Verify readability and layout

### Phase 4: Hero Section Optimization
- [ ] Reduce hero paddingBottom: 120px → 80px
- [ ] Reduce hero animation: 500px → 400px
- [ ] Test responsive behavior

---

## 🧪 Testing After Refactor

1. **Visual Check:**
   - [ ] All text is readable (no invisible text)
   - [ ] No text exceeds 560px width in body sections
   - [ ] Spacing feels "tool-grade" not "marketing-grade"
   - [ ] Cards have tighter, more compact feel

2. **Contrast Check:**
   - [ ] All text meets WCAG AA standard (4.5:1)
   - [ ] Buttons have sufficient contrast
   - [ ] Accent colors work on all backgrounds

3. **Responsive Check:**
   - [ ] Mobile layout still works
   - [ ] Tablet layout adapts correctly
   - [ ] Desktop layout uses new spacing

4. **Theme Toggle (if applicable):**
   - [ ] Dark mode text uses correct semantic tokens
   - [ ] All colors adapt properly
   - [ ] No hard-coded colors break theme

---

## ⚠️ Critical Rules

### NON-NEGOTIABLE:
1. **NO hard-coded colors on text** - Use semantic tokens ONLY
2. **ALL body text** must have `maxWidth: 'var(--content-width-text)'`
3. **ALL buttons** must explicitly bind text color (not inherit)
4. **Section spacing** must be 60px (not 120px)
5. **Card padding** must be 20px (not 32-48px)

### WHEN IN DOUBT:
**READABILITY > BRAND > VISUAL EFFECT**

If a change makes text unreadable, revert to safe token (usually `--text-primary`).

---

## 📊 Expected Impact

**Before:**
- Section padding: 120px
- Card padding: 32-48px
- Text width: unrestricted
- Hard-coded colors: ~90 instances
- Line height: 1.6
- Font size: 16px

**After:**
- Section padding: 60px (50% reduction)
- Card padding: 20px (40-58% reduction)
- Text width: max 560px
- Semantic tokens: 100% coverage
- Line height: 1.45 (tighter)
- Font size: 15px (denser)

**Overall effect:**
- ~30-40% more content visible per viewport
- Tool-grade professional appearance
- Theme-safe for dark mode
- WCAG AA compliant
- Faster scanning and reading

---

## 🚀 Execution Strategy

Due to file size (2074 lines), recommend:

1. **Use Find & Replace in IDE** for Phase 1 global replacements
2. **Manual review** for Phase 2-3 (structural changes)
3. **Test incrementally** - don't change everything at once
4. **Keep backup** of original file before starting

---

## 📝 Notes

- All changes maintain 3D effects and interaction system
- Brand identity (Space Grotesk, #7C85ED accent) preserved
- Responsive system unaffected
- Performance impact: minimal (CSS variables are efficient)

**Estimated time:** 60-90 minutes for complete refactor
**Risk level:** Low (reversible changes, non-breaking)
**Impact:** High (significant UX improvement)
