# VSPEC Asset Library Index

**Last Updated**: 2025-12-25  
**Total Assets**: 1

---

## 3D Assets

### structure-graph_soft-grid_hero_purple-gradient.png

- **Category**: 3D Visualization / Abstract Illustration
- **Style**: Soft 3D, wireframe grid mesh, gradient background
- **Colors**: Purple/violet gradient (#7C85ED vicinity), white wireframe
- **Density**: Medium-low (clean, spacious)
- **Dimensions**: 570x570px
- **Format**: PNG with transparency
- **Source**: Figma import
- **Asset ID**: `figma:asset/78898105a0642b1288506686a0297d31323586d9.png`

**Recommended Usage**:
- ✅ Hero section background
- ✅ Auto Structure Graph feature visualization replacement
- ✅ Feature card decoration
- ✅ Section transition background
- ⚠️ Use with purple brand color (#7C85ED) context

**Visual Characteristics**:
- Soft 3D wireframe grid in perspective
- Gentle purple-to-white gradient
- Clean, technical, modern aesthetic
- Suggests data structure / network topology
- Compatible with VSPEC's authoritative design language

**Placement Notes**:
- Works well on white/light backgrounds
- Complements blue-violet accent (#7C85ED)
- Suitable for Structure Graph section replacement
- Can be used at reduced opacity for subtle effects

---

## Asset Storage Structure

```
/assets/
├─ 3d/
│  └─ structure-graph_soft-grid_hero_purple-gradient.png
├─ illustrations/
├─ icons/
├─ ui-decorations/
├─ motion/
└─ references/
```

---

## Import Usage

```tsx
// ✅ Correct: Direct figma:asset import (RECOMMENDED)
import structureGraphImage from 'figma:asset/78898105a0642b1288506686a0297d31323586d9.png';

// Usage with ImageWithFallback component
<ImageWithFallback 
  src={structureGraphImage}
  alt="Auto Structure Graph - 3D Document Visualization"
  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
/>
```

**Current Implementation**:
- ✅ **LandingPageNew.tsx**: Using `figma:asset` import with `ImageWithFallback` component
- ✅ **Status**: Active and rendering

---

*Asset ingestion mode active. Assets stored only. Use requires explicit confirmation.*