# 🔒 TEXT VISIBILITY ENFORCEMENT SYSTEM

## Overview

This project implements **PERMANENT, NON-NEGOTIABLE** rules to ensure text readability and WCAG AA accessibility compliance.

---

## 🚨 THE RULE

### **NO OPACITY ON TEXT - EVER**

Text elements **MUST NEVER** use:
- ❌ `opacity` property
- ❌ `rgba()` with alpha < 1 on `color`
- ❌ Tailwind opacity utilities (`opacity-70`, `text-opacity-50`)

This rule is **ENFORCED AT BUILD TIME**. Violations will **FAIL THE BUILD**.

---

## 🛠 Enforcement Mechanisms

### 1. **Build-Time Checker** ✅

**Script:** `/scripts/check-text-visibility.js`

Automatically runs before every build:
```bash
npm run build  # Includes automatic check
npm run check:text-visibility  # Manual check
```

**What it detects:**
- Direct `opacity` on text elements (h1-h6, p, span, label, a, button)
- `rgba(r, g, b, alpha)` with alpha < 1 in `color` property
- Tailwind utility classes: `opacity-*`, `text-opacity-*`

**Output on violation:**
```
✗ VIOLATIONS DETECTED: 3

src/app/pages/LandingPage.tsx
  Line 120: Direct opacity on text element
    <h1 style={{ opacity: 0.8 }}>Title</h1>

  Line 245: RGBA with alpha < 1 in color property
    <p style={{ color: 'rgba(0, 0, 0, 0.7)' }}>Text</p>

BUILD FAILED
```

### 2. **ESLint Rules** ✅

**Config:** `/.eslintrc.json`

Provides IDE-level warnings during development:
- Flags forbidden patterns in real-time
- Shows inline error messages in VS Code, WebStorm, etc.

### 3. **Design System Documentation** ✅

**Files:**
- `/TEXT_VISIBILITY_RULES.md` - Complete enforcement guide
- `/src/styles/theme.css` - Inline comments with warnings

---

## ✅ Correct Usage

### Use Semantic Color Tokens

```tsx
// ✅ CORRECT - Semantic tokens
<h1 style={{ color: 'var(--text-primary)' }}>Title</h1>
<p style={{ color: 'var(--text-secondary)' }}>Body text</p>
<span style={{ color: 'var(--text-muted)' }}>De-emphasized</span>

// Light surface (white/light backgrounds)
<div style={{ background: '#FFFFFF' }}>
  <h2 style={{ color: 'var(--text-primary-light)' }}>Title</h2>
  <p style={{ color: 'var(--text-secondary-light)' }}>Text</p>
</div>

// Dark surface (dark backgrounds)
<div style={{ background: '#1A1A1A' }}>
  <h2 style={{ color: 'var(--text-primary-dark)' }}>Title</h2>
  <p style={{ color: 'var(--text-secondary-dark)' }}>Text</p>
</div>
```

### Control Hierarchy with Typography

```tsx
// ✅ Use font-weight for emphasis
<h1 style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
  Important Heading
</h1>
<h2 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
  Secondary Heading
</h2>
<p style={{ fontWeight: 450, color: 'var(--text-primary)' }}>
  Body text
</p>
<span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>
  Light emphasis
</span>
```

### Hover Effects

```tsx
// ❌ WRONG - Don't use opacity
<a 
  style={{ color: 'var(--text-primary)' }}
  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
>
  Link
</a>

// ✅ CORRECT - Change color token
<a 
  style={{ color: 'var(--text-muted)' }}
  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
>
  Link
</a>
```

---

## 📊 Available Text Tokens

### Base Tokens (Auto-adapt to theme)
```css
--text-primary      /* Primary text - highest contrast */
--text-secondary    /* Secondary text */
--text-muted        /* De-emphasized text */
--text-inverse      /* Opposite of current theme */
--text-accent       /* Brand color accent (#7C85ED) */
```

### Light Surface Tokens (White/light backgrounds)
```css
--text-primary-light      /* #1A1A1A - WCAG AAA 13.5:1 */
--text-secondary-light    /* #4A4A4A - WCAG AA 8.6:1 */
--text-muted-light        /* #666666 - WCAG AA 5.9:1 */
--text-disabled-light     /* #999999 - WCAG AA 3.1:1 */
```

### Dark Surface Tokens (Dark backgrounds)
```css
--text-primary-dark       /* #FFFFFF - WCAG AAA 13.5:1 */
--text-secondary-dark     /* #E5E5E5 - WCAG AAA 11.8:1 */
--text-muted-dark         /* #B0B0B0 - WCAG AA 8.2:1 */
```

---

## 🔧 How to Fix Violations

### Step-by-Step Migration

1. **Find violations:**
   ```bash
   npm run check:text-visibility
   ```

2. **Replace opacity with tokens:**
   ```tsx
   // Before
   <p style={{ opacity: 0.7, color: '#000' }}>Text</p>
   
   // After
   <p style={{ color: 'var(--text-secondary)' }}>Text</p>
   ```

3. **Replace RGBA with tokens:**
   ```tsx
   // Before
   <span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Label</span>
   
   // After
   <span style={{ color: 'var(--text-secondary-dark)' }}>Label</span>
   ```

4. **Replace utility classes:**
   ```tsx
   // Before
   <h1 className="opacity-85">Title</h1>
   
   // After
   <h1 style={{ color: 'var(--text-primary)' }}>Title</h1>
   ```

---

## 🎯 When Opacity IS Allowed

**Opacity is permitted ONLY for:**

### ✅ Container Animations
```tsx
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
  <p style={{ color: 'var(--text-primary)' }}>Text stays solid</p>
</motion.div>
```

### ✅ Background Layers
```tsx
<div style={{ background: 'rgba(0, 0, 0, 0.5)' }}>
  <p style={{ color: 'var(--text-inverse)' }}>Solid text on transparent bg</p>
</div>
```

### ✅ Decorative Elements (non-text)
```tsx
<div style={{ opacity: 0.3 }}>
  {/* Decorative gradient blob */}
</div>
```

---

## 📋 CI/CD Integration

### GitHub Actions

Add to `.github/workflows/ci.yml`:
```yaml
- name: Check Text Visibility Rules
  run: npm run check:text-visibility
```

### Pre-commit Hook

Add to `.husky/pre-commit`:
```bash
npm run check:text-visibility
```

---

## 🧪 Testing

Run the checker manually:
```bash
npm run check:text-visibility
```

**Expected output (no violations):**
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  TEXT VISIBILITY RULE ENFORCEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Checking 247 files...

✓ No violations found!
  All text elements use solid colors.
```

---

## 📚 References

- **Full Rule Documentation:** `/TEXT_VISIBILITY_RULES.md`
- **ESLint Config:** `/.eslintrc.json`
- **Theme Tokens:** `/src/styles/theme.css`
- **Checker Script:** `/scripts/check-text-visibility.js`

---

## 🔐 Rule Status

| Mechanism | Status | Enforcement |
|-----------|--------|-------------|
| Build Checker | ✅ Active | Build fails on violation |
| ESLint Rules | ✅ Active | IDE warnings |
| Type System | ✅ Active | Token-based safety |
| Documentation | ✅ Complete | Full guidelines |

---

## 💡 Why This Rule Exists

1. **Accessibility (WCAG AA)**
   - Semi-transparent text often fails contrast requirements
   - Users with low vision need maximum contrast

2. **Professional Quality**
   - Decisive, crisp typography projects authority
   - Prevents "opacity creep" (0.8 → 0.7 → 0.5 → unreadable)

3. **Theme Safety**
   - Opacity behaves unpredictably across light/dark themes
   - Semantic tokens ensure consistent contrast

4. **Maintainability**
   - Single source of truth for text colors
   - Easy to update globally via token changes

---

**STATUS:** 🔒 **PERMANENT ENFORCEMENT ACTIVE**

**Last Updated:** December 25, 2024  
**Enforcement Version:** 1.0.0
