# 🚨 TEXT VISIBILITY RULES - PERMANENT ENFORCEMENT

## CRITICAL RULE: NO OPACITY ON TEXT

### ❌ FORBIDDEN

**NEVER use opacity or semi-transparent colors on text elements:**

```tsx
// ❌ WRONG - Will cause build error
<h1 style={{ opacity: 0.8 }}>Title</h1>
<p style={{ color: 'rgba(0, 0, 0, 0.7)' }}>Text</p>
<span style={{ opacity: 0.5 }}>Label</span>
<button className="opacity-70">Click</button>
```

**Text elements include:**
- `h1`, `h2`, `h3`, `h4`, `h5`, `h6`
- `p`, `span`, `label`, `a`, `button`
- Any element containing readable text

### ✅ CORRECT

**Use semantic color tokens and font-weight for hierarchy:**

```tsx
// ✅ CORRECT
<h1 style={{ color: 'var(--text-primary)' }}>Title</h1>
<p style={{ color: 'var(--text-secondary)' }}>Text</p>
<span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Label</span>
<button style={{ color: 'var(--text-primary)' }}>Click</button>
```

---

## SEMANTIC TEXT TOKENS

### Light Surface (white/light backgrounds)
```css
--text-primary-light: #1A1A1A;   /* WCAG AAA 13.5:1 */
--text-secondary-light: #4A4A4A; /* WCAG AA 8.6:1 */
--text-muted-light: #666666;     /* WCAG AA 5.9:1 */
--text-disabled-light: #999999;  /* WCAG AA 3.1:1 */
```

### Dark Surface (dark backgrounds)
```css
--text-primary-dark: #FFFFFF;    /* WCAG AAA 13.5:1 */
--text-secondary-dark: #E5E5E5;  /* WCAG AAA 11.8:1 */
--text-muted-dark: #B0B0B0;      /* WCAG AA 8.2:1 */
```

---

## TEXT HIERARCHY CONTROL

**Use these properties to create visual hierarchy:**

### 1. Font Weight
```tsx
<h1 style={{ fontWeight: 700 }}>Primary Heading</h1>
<h2 style={{ fontWeight: 600 }}>Secondary Heading</h2>
<p style={{ fontWeight: 450 }}>Body Text</p>
<span style={{ fontWeight: 400 }}>Light Text</span>
```

### 2. Font Size
```tsx
<h1 style={{ fontSize: 'var(--text-3xl)' }}>Large</h1>
<p style={{ fontSize: 'var(--text-base)' }}>Normal</p>
<small style={{ fontSize: 'var(--text-sm)' }}>Small</small>
```

### 3. Letter Spacing
```tsx
<h1 style={{ letterSpacing: 'var(--letter-spacing-tight)' }}>Tight</h1>
<p style={{ letterSpacing: 'var(--letter-spacing-normal)' }}>Normal</p>
```

### 4. Color Tokens
```tsx
// Use semantic tokens, not hard-coded colors
<h1 style={{ color: 'var(--text-primary)' }}>Important</h1>
<p style={{ color: 'var(--text-secondary)' }}>Normal</p>
<span style={{ color: 'var(--text-muted)' }}>De-emphasized</span>
```

---

## WHEN OPACITY IS ALLOWED

**Opacity is ONLY permitted on:**

### ✅ Background Layers
```tsx
<div style={{ background: 'rgba(0, 0, 0, 0.5)' }}>
  <p style={{ color: 'var(--text-primary)' }}>Text is solid</p>
</div>
```

### ✅ Decorative Elements
```tsx
<div style={{ opacity: 0.3 }}>
  {/* Decorative gradient */}
</div>
```

### ✅ Non-Text Icons (decorative only)
```tsx
<Icon style={{ opacity: 0.5 }} /> {/* If purely decorative */}
<Icon style={{ color: 'var(--text-muted)' }} /> {/* BETTER: use color */}
```

### ✅ Container Visibility (not text)
```tsx
<motion.div 
  initial={{ opacity: 0 }} 
  animate={{ opacity: 1 }}
>
  <p style={{ color: 'var(--text-primary)' }}>Text remains solid</p>
</motion.div>
```

---

## BUILD ENFORCEMENT

### ESLint Rules

The following violations will **FAIL the build**:

1. **Direct opacity on text elements**
   ```tsx
   // ❌ Build Error
   <h1 style={{ opacity: 0.8 }}>Title</h1>
   ```

2. **RGBA with alpha < 1 on text color**
   ```tsx
   // ❌ Build Error
   <p style={{ color: 'rgba(0, 0, 0, 0.7)' }}>Text</p>
   ```

3. **Opacity utility classes on text**
   ```tsx
   // ❌ Build Error
   <span className="opacity-70">Text</span>
   ```

---

## RATIONALE

### Why This Rule Exists

1. **Accessibility (WCAG AA Compliance)**
   - Semi-transparent text often fails contrast requirements
   - Users with low vision need maximum contrast
   - Screen readers don't convey opacity

2. **Consistency**
   - Semantic tokens ensure uniform hierarchy
   - Prevents "opacity creep" (0.8 → 0.7 → 0.5 → unreadable)

3. **Theme Safety**
   - Opacity behaves unpredictably across themes
   - Light/dark mode transitions break with transparent text

4. **Professional Quality**
   - Decisive, crisp typography projects authority
   - Transparent text looks amateurish

---

## MIGRATION GUIDE

### Before (❌ Violations)
```tsx
// Navigation
<a style={{ opacity: 0.7 }}>Link</a>

// Hero
<h1 style={{ opacity: 0.85 }}>Title</h1>

// Pricing
<p style={{ 
  color: '#1A1A1A',
  opacity: 0.6 
}}>Description</p>

// Features
<span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
  Feature
</span>
```

### After (✅ Compliant)
```tsx
// Navigation - color transition
<a 
  style={{ color: 'var(--text-muted)' }}
  onHover={(e) => e.target.style.color = 'var(--text-primary)'}
>
  Link
</a>

// Hero - solid color
<h1 style={{ color: 'var(--text-primary)' }}>Title</h1>

// Pricing - semantic token
<p style={{ color: 'var(--text-secondary-light)' }}>
  Description
</p>

// Features - dark surface token
<span style={{ color: 'var(--text-secondary-dark)' }}>
  Feature
</span>
```

---

## QUICK REFERENCE

| Need | DON'T Use | DO Use |
|------|-----------|--------|
| De-emphasize text | `opacity: 0.7` | `color: var(--text-muted)` |
| Lighter text | `rgba(0,0,0,0.5)` | `color: var(--text-secondary)` |
| Disabled state | `opacity: 0.5` | `color: var(--text-disabled)` |
| Hover effect | `opacity: 0.8` | Change `color` token |
| Visual hierarchy | `opacity: 0.6` | Adjust `fontWeight` |
| Light on dark | `rgba(255,255,255,0.9)` | `color: var(--text-primary-dark)` |

---

## ENFORCEMENT STATUS

✅ **Active ESLint Rules**  
✅ **Build-time Validation**  
✅ **Type-safe Token System**  
✅ **WCAG AA Compliance**

---

**Last Updated:** December 25, 2024  
**Rule Version:** 1.0.0  
**Status:** 🔒 PERMANENT - NON-NEGOTIABLE
