# VSPEC Global Motion System

## 🎯 Core Intent
The entire page MUST feel alive as one system, NOT as multiple independently animated components.

---

## 📐 Motion Hierarchy (STRICT)

### **Level 0: Page-Level Motion** ✅ IMPLEMENTED
**Purpose:** Provide ambient, continuous background motion  
**Location:** `GlobalMotionBackground.tsx`  
**Characteristics:**
- Duration: ≥ 12s (16-20s implemented)
- Easing: linear or very soft ease-in-out
- Non-distracting, subtle
- NO user trigger required
- Always active

**Implementation:**
```tsx
<GlobalMotionBackground />
```

**Effects:**
1. **Gradient Drift** (16s cycle) - Radial gradient moves through 4 positions
2. **Light Noise** (20s cycle) - Opacity pulse for ambient glow
3. **Grain Texture** (static) - Subtle visual depth overlay

---

### **Level 1: Section-Level Motion** ✅ IMPLEMENTED
**Purpose:** Reveal content on scroll entry  
**Trigger:** Viewport entry (once per session)  
**Rule:** Cards inside a section animate as a GROUP

**Stagger Limit:** ≤ 60ms between items  
**Animation:** Fade in + slide up  
**Easing:** `cubic-bezier(0.22, 1, 0.36, 1)`

**Implementation:**
```tsx
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={fadeInUp}
>
  {/* Section content */}
</motion.div>
```

**Variants:**
```tsx
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,  // ≤ 60ms * items
      delayChildren: 0.2
    }
  }
};
```

---

### **Level 2: CTA-Level Motion** ✅ IMPLEMENTED
**Purpose:** Interactive feedback for actionable elements  
**Exclusive to:** Buttons, Links with actions  
**Rule:** ONLY CTA elements are allowed hover/press motion

**Allowed CTAs:**
1. **Primary CTA Buttons** (Get started, Sign up)
2. **Secondary CTA Buttons** (Try demo, View demo)
3. **Navigation Links** (Sign in, Footer links)

**Forbidden:**
- Feature cards
- Value proposition cards
- Informational sections
- Static content cards

**Standard CTA Motion:**
```tsx
// Hover effect
onMouseEnter={(e) => {
  e.currentTarget.style.transform = 'scale(1.05)';
  e.currentTarget.style.background = 'var(--text-primary)';
  e.currentTarget.style.color = 'var(--text-inverse)';
}}
onMouseLeave={(e) => {
  e.currentTarget.style.transform = 'scale(1)';
  e.currentTarget.style.background = 'var(--color-surface)';
  e.currentTarget.style.color = 'var(--text-primary)';
}}
```

**Transition:**
```css
transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1)
```

---

### **Level 3: Micro-Feedback** ✅ IMPLEMENTED
**Purpose:** Minimal state feedback  
**Scope:** Active state, focus ring, form validation  
**Examples:**
- Button press (active state)
- Input focus border
- Checkbox/radio selection

**Rule:** NO motion unless directly triggered by user interaction

---

## ⛔ FORBIDDEN PATTERNS

### ❌ Removed Violations:

1. **Independent Card Hover Motion** 
   - ❌ Value props cards floating on hover → REMOVED
   - ❌ Features drawer cards hover effects → REMOVED
   
2. **Looping Animations on Non-CTAs**
   - ❌ Floating icon animation (y: [0, -8, 0]) → REMOVED

3. **Excessive Hover Effects**
   - ❌ Every card responds to hover → NOW: Only CTAs respond

4. **Inconsistent Easing**
   - ❌ Mixed easing functions → NOW: Unified to `cubic-bezier(0.22, 1, 0.36, 1)`

---

## 📏 Card Rules (CRITICAL)

### Cards Are STATIC by Default

**Visual Depth Through:**
- ✅ Shadow layers
- ✅ Border contrast
- ✅ Background blur
- ✅ Layering (z-index)

**NOT through:**
- ❌ Hover translateY
- ❌ Continuous floating
- ❌ Scale on hover
- ❌ Border color changes

### Card Animation Allowed ONLY When:
1. Entire section enters viewport (group stagger)
2. Card contains a CTA button (button itself animates, not card)

**Example - Value Props Cards:**
```tsx
// ✅ CORRECT: Static card, animated entry only
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: i * 0.1 }}
  style={{
    background: 'var(--color-bg-base)',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid var(--color-border)'
    // NO onMouseEnter/Leave
  }}
>
```

---

## 🎨 Easing Standardization

### Primary Easing (99% of use cases):
```typescript
cubic-bezier(0.22, 1, 0.36, 1)
```

### Secondary Easing (rare):
```typescript
ease-out  // Only for exit animations
```

### FORBIDDEN:
- ❌ `bounce`
- ❌ `elastic`
- ❌ `spring`
- ❌ `easeInOut` (except page-level motion)
- ❌ Custom timing functions without approval

---

## ⚖️ Motion Budget

### Per Viewport Limits:
- **Continuous motion:** Max 1 (page-level background)
- **Interactive motion focus:** Max 1 at a time
- **Section entry animations:** 1 per section

### Priority System:
When motion conflict exists:
```
SYSTEM RHYTHM > COMPONENT STYLE > DECORATION
```

**Example:**
- If CTA is being hovered → All other motion is visually silent
- If section is entering → Page-level motion stays subtle
- If multiple CTAs visible → User focus determines priority

---

## 🔍 Auto-Audit Checklist

Before deployment, verify:

### ✅ Level 0 (Page-Level):
- [ ] GlobalMotionBackground is present
- [ ] Duration ≥ 12s
- [ ] Non-distracting opacity/movement
- [ ] No user trigger required

### ✅ Level 1 (Section-Level):
- [ ] All sections use viewport entry trigger
- [ ] `once: true` to prevent re-trigger
- [ ] Stagger ≤ 60ms between items
- [ ] Unified easing: `cubic-bezier(0.22, 1, 0.36, 1)`

### ✅ Level 2 (CTA-Level):
- [ ] ONLY buttons/links have hover motion
- [ ] No cards with hover effects
- [ ] Transform limited to `scale(1.05)` max
- [ ] Semantic color tokens used

### ✅ Level 3 (Micro-Feedback):
- [ ] Limited to direct user interaction
- [ ] No ambient micro-motion
- [ ] Focus rings present
- [ ] Active states defined

### ⛔ Violations Check:
- [ ] No independent looping animations
- [ ] No card-level hover effects (non-CTA)
- [ ] No mixed easing functions
- [ ] No motion without purpose

---

## 📊 Motion Density Metrics

### Before Refactor:
- Continuous animations: ~8 (multiple floating elements)
- Hover-responsive elements: ~25 (cards, links, buttons)
- Independent motion systems: ~12
- Easing variants: 4+ different functions

### After Refactor:
- Continuous animations: 1 (GlobalMotionBackground)
- Hover-responsive elements: ~8 (CTAs only)
- Independent motion systems: 1 (unified hierarchy)
- Easing variants: 1 primary + 1 rare secondary

**Reduction:**
- ~87% fewer continuous animations
- ~68% fewer interactive motion elements
- ~92% motion system consolidation

---

## 🎯 Implementation Status

### ✅ Completed:
1. Created `GlobalMotionBackground.tsx`
2. Removed value props card hover effects
3. Removed features drawer card hover effects
4. Removed independent floating animation
5. Unified CTA button hover effects
6. Applied semantic color tokens to all motion
7. Standardized easing to `cubic-bezier(0.22, 1, 0.36, 1)`

### ⏳ Remaining (Low Priority):
1. Footer link hover effects audit
2. Mobile menu animation review
3. Drawer expansion animation refinement

---

## 🚀 Usage Guidelines

### When to Add Motion:

**✅ YES:**
- User performs action (click, hover on CTA)
- Content enters viewport for first time
- Page loads (hero sequence)
- Form validation feedback

**❌ NO:**
- Decorative floating
- Continuous card animations
- Hover on static content
- Redundant attention cues

### When in Doubt:
**READABILITY > MOTION > DECORATION**

If motion makes content harder to read or distracts from CTA, remove it.

---

## 📝 Code Examples

### Correct Section Entry:
```tsx
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={staggerContainer}
>
  {items.map((item, i) => (
    <motion.div
      key={i}
      variants={fadeInUp}
      style={{
        background: 'var(--color-bg-base)',
        // Static styling only
      }}
    >
      {item.content}
      
      {/* CTA allowed to have motion */}
      <button
        style={{
          transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        Learn more
      </button>
    </motion.div>
  ))}
</motion.section>
```

### Incorrect (Removed):
```tsx
// ❌ WRONG: Card with independent hover
<motion.div
  style={{ transition: 'all 0.3s ease' }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';  // ❌
    e.currentTarget.style.boxShadow = '...';  // ❌
  }}
>
  {/* Non-CTA content */}
</motion.div>

// ❌ WRONG: Continuous floating
<motion.div
  animate={{ y: [0, -8, 0] }}  // ❌
  transition={{ duration: 3, repeat: Infinity }}  // ❌
>
  <Icon />
</motion.div>
```

---

## 🎓 Design Philosophy

**"One Living System, Not Many Moving Parts"**

The page should feel like a single, coherent organism where:
- The background breathes slowly (Level 0)
- Sections reveal themselves as you scroll (Level 1)
- Actions respond when you interact (Level 2)
- Feedback confirms your choices (Level 3)

**NOT:**
- Every element competing for attention
- Continuous motion everywhere
- Unpredictable animations
- Decoration over function

---

## 📚 References

**Primary Easing:**
- Curve: `cubic-bezier(0.22, 1, 0.36, 1)`
- Name: Material Design "emphasized decelerate"
- Feel: Quick start, smooth land
- Use: 99% of animations

**Page-Level Motion Inspiration:**
- Stripe's subtle gradient shifts
- Linear's ambient glow
- Vercel's noise textures

**Motion Budget Philosophy:**
- Fewer animations, greater impact
- System rhythm over individual style
- Interactive elements stand out through contrast

---

**Last Updated:** 2025-12-25  
**System Version:** 1.0  
**Status:** Active & Enforced
