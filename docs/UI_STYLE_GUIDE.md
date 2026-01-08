# VSPEC UI Style Guide

> Restrained, Authoritative Design System

## 🎨 Design Philosophy

**Restrained SaaS** - No marketing fluff, no pure black/white, no gradients (except for subtle depth).

### Core Principles

1. **Professional & Authoritative** - GitBook-style restraint
2. **Medium Saturation** - No pure black (#000) or pure white (#FFF)
3. **Strategic Color Use** - Brand color used sparingly for emphasis
4. **Icons Without Containers** - Direct display, no background circles
5. **Subtle Depth** - Micro-shadows and glass morphism

---

## 🎨 Color System

### Brand Color

```css
--vspec-primary: #7C85ED;  /* Medium-saturation blue-purple */
```

**Usage:**
- Call-to-action buttons
- Active states
- Key highlights
- Links (sparingly)

### Background System

```css
--bg-page: #FAFAFA;           /* Page background */
--bg-card: #FFFFFF;           /* Card background */
--bg-hover: #F5F5F5;          /* Hover states */
```

### Grayscale System

```css
--gray-50: #FAFAFA;
--gray-100: #F5F5F5;
--gray-200: #E0E0E0;
--gray-300: #D0D0D0;
--gray-400: #A0A0A0;
--gray-500: #6B6B6B;
--gray-600: #4A4A4A;
--gray-700: #333333;
--gray-800: #252525;
--gray-900: #1A1A1A;
```

### AI State Colors

```css
--ai-added: #22C55E;      /* Muted green - Added content */
--ai-removed: #EF4444;    /* Muted red - Removed content */
--ai-conflict: #F59E0B;   /* Amber - Conflicts */
--ai-pending: #6B7280;    /* Gray - Pending review */
```

---

## ✍️ Typography

### Font Family

```css
--font-primary: 'Space Grotesk', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
```

**Space Grotesk** - Headings, UI elements, brand text  
**Inter** - Body text, descriptions, long-form content

### Font Weights

```css
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

### Type Scale

```css
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */
--text-5xl: 3rem;       /* 48px */
--text-6xl: 3.75rem;    /* 60px */
```

### Typography Rules

1. **No Tailwind font classes** unless user requests
2. Use theme.css defaults for HTML elements
3. Letter spacing: -0.02em for headings
4. Line height: 1.6 for body text

---

## 🎯 Component Patterns

### Glass Morphism Buttons

**Variants:**
- `primary` - High opacity, maximum depth
- `secondary` - Medium opacity, moderate depth
- `tertiary` - Low opacity, minimal depth
- `accent` - Brand color emphasis (use sparingly)

**Characteristics:**
```css
background: rgba(255, 255, 255, 0.65);
backdrop-filter: blur(20px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.4);
box-shadow: multiple subtle layers;
```

### Cards

```css
background: #FFFFFF;
border: 1px solid #E0E0E0;
border-radius: 16px;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
```

**Hover state:**
```css
transform: translateY(-4px);
box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
border-color: #D0D0D0;
```

---

## 🎨 Spacing System

```css
--spacing-1: 0.25rem;   /* 4px */
--spacing-2: 0.5rem;    /* 8px */
--spacing-3: 0.75rem;   /* 12px */
--spacing-4: 1rem;      /* 16px */
--spacing-6: 1.5rem;    /* 24px */
--spacing-8: 2rem;      /* 32px */
--spacing-12: 3rem;     /* 48px */
--spacing-16: 4rem;     /* 64px */
--spacing-24: 6rem;     /* 96px */
```

---

## 🎯 Icon System

### Icon Library
**Lucide React** - Consistent 2px stroke weight

### ⚠️ CRITICAL ICON RULES

**❌ NEVER DO:**
```jsx
// ❌ WRONG - Icon with background container
<div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
  <FileText className="w-5 h-5" />
</div>

// ❌ WRONG - Icon with background circle
<div className="icon-container">
  <Icon />
</div>

// ❌ WRONG - Any background/border wrapper
<div className="bg-white border rounded-lg p-2">
  <Icon />
</div>
```

**✅ ALWAYS DO:**
```jsx
// ✅ CORRECT - Direct icon display
<FileText className="w-6 h-6 text-gray-700" />

// ✅ CORRECT - With hover effect
<FileText 
  className="w-6 h-6 text-gray-700 hover:text-gray-900 transition-colors" 
/>

// ✅ CORRECT - With brand color (sparingly)
<FileText className="w-6 h-6 text-[#7C85ED]" />
```

### Icon Guidelines

1. **⚠️ NO BACKGROUND CONTAINERS** - Icons must display directly without any wrapper, circle, or background
2. **Rationale:** VSPEC follows restrained, professional design - no marketing fluff
3. **Consistent sizing:**
   - Small: 16px (w-4 h-4)
   - Medium: 20px (w-5 h-5)
   - Large: 24px (w-6 h-6)
   - Hero: 32px+ (w-8 h-8+)

4. **Stroke width:** 1.5-2px (depends on context)
5. **Colors:**
   - Default: `text-gray-700` or `text-gray-600`
   - Hover: `text-gray-900`
   - Muted: `text-gray-400` or `text-gray-500`
   - Brand: `text-[#7C85ED]` (use sparingly, only for emphasis)

6. **Hover effects (acceptable):**
   - Color change: `hover:text-gray-900`
   - Slight scale: `hover:scale-110`
   - Translate: `hover:translate-x-1`
   - Rotation: `hover:rotate-12`

---

## 🎨 Shadow System

### Elevation Levels

```css
/* Level 1 - Subtle */
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

/* Level 2 - Card */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

/* Level 3 - Hover */
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);

/* Level 4 - Elevated */
box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);

/* Glass effect inset */
inset 0 1px 0 rgba(255, 255, 255, 0.6);
```

---

## 🎨 Border Radius

```css
--radius-sm: 8px;      /* Small elements */
--radius-md: 12px;     /* Medium cards */
--radius-lg: 16px;     /* Large cards */
--radius-xl: 20px;     /* Extra large */
--radius-2xl: 24px;    /* Hero sections */
--radius-full: 9999px; /* Pills, badges */
```

---

## 🎨 Animation System

### Transitions

```css
/* Default */
transition: all 0.3s ease-out;

/* Hover effects */
transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);

/* Smooth entrance */
transition: opacity 0.3s ease, transform 0.3s ease;
```

### Transform Patterns

```css
/* Hover lift */
transform: translateY(-2px);

/* Press down */
transform: translateY(1px);

/* Scale */
transform: scale(1.05);
```

---

## 🎨 Empty States

### Illustrated Empty States

**Components:**
- `EmptyStateIllustrated` - Full-size with illustration
- `ListEmptyStateIllustrated` - Compact list version
- `SectionEmptyStateIllustrated` - Minimal sidebar version

**Design:**
- Comic-style editorial illustrations
- Monochrome + ONE accent color (#E5531A)
- Calm, observational mood
- Neutral system language (no marketing copy)

---

## 🎨 Theme System

### Eye-Care Themes

**Available themes:**
- Default (Light)
- Warm Paper
- Cool Gray
- Dark Mode

**Implementation:**
```typescript
<ThemeSwitcher />
```

---

## 🚫 Don'ts

1. ❌ **No pure black (#000) or pure white (#FFF)**
2. ❌ **No marketing-style gradients** (except subtle depth)
3. ❌ **No icon background containers**
4. ❌ **No Tailwind font classes** (use theme.css defaults)
5. ❌ **No excessive brand color** (use strategically)

---

## ✅ Do's

1. ✅ **Use grayscale system** (#1A1A1A to #FAFAFA)
2. ✅ **Apply glass morphism** for interactive elements
3. ✅ **Keep shadows subtle** (multiple soft layers)
4. ✅ **Maintain consistent spacing** (use design tokens)
5. ✅ **Show icons directly** (no containers)

---

## 📐 Layout Patterns

### Max Width Container

```css
max-width: 1280px;
margin: 0 auto;
padding: 0 2rem;
```

### Grid Patterns

```css
/* Two-column */
grid-template-columns: repeat(2, 1fr);
gap: 2rem;

/* Three-column */
grid-template-columns: repeat(3, 1fr);
gap: 2rem;

/* Responsive */
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
```

---

## 🎨 Logo Usage

### VSPEC Logo

**Variants:**
- Full logo (icon + wordmark)
- Icon only
- Wordmark only

**Colors:**
- Primary: Full color (#7C85ED)
- Gray: Monochrome version
- White: For dark backgrounds

**Usage:**
```typescript
<VspecLogoWithWordmark size={36} />
<VspecLogo size={32} />
<VspecWordmarkGray />
```

---

**Design System Version:** 1.1  
**Last Updated:** December 2025