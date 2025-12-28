# 3D/2.5D Interaction System

## Overview
Vspec 采用全新的 3D/2.5D 交互系统，卡片在静态状态下就具有真实的立体质感，不需要依赖交互才能展现深度感。每个区域根据其功能特性使用不同的交互类型，创造丰富而不枯燥的用户体验。

## Core Principles

### 1. Static 3D Presence（静态立体感）
**关键理念**：卡片本身必须具有立体感，而不是仅在交互时才显现。

实现方式：
- **多层阴影系统**：结合浅层、中层、深层阴影创造深度
- **内部高光**：顶部 inset 白色高光模拟光源
- **底部阴影线**：subtle 底部暗线增强接触感
- **边框渐变**：微妙的边框色彩变化

```typescript
boxShadow: `
  0 2px 4px rgba(0, 0, 0, 0.04),      // 近距离阴影
  0 8px 16px rgba(0, 0, 0, 0.06),     // 中距离阴影
  0 16px 32px rgba(0, 0, 0, 0.04),    // 远距离阴影
  0 1px 0 rgba(255, 255, 255, 1) inset,  // 顶部高光
  0 -1px 0 rgba(0, 0, 0, 0.04) inset     // 底部暗线
`
```

### 2. Interaction Diversity（交互多样性）
**问题**：整站都用 `whileHover={{ scale: 1.02 }}` 会导致体验单调枯燥
**解决方案**：5 种不同的交互类型

## Interaction Types

### Type 1: Tilt（倾斜跟随）
**用途**：需要探索感的内容卡片
**效果**：鼠标移动时卡片进行 3D 倾斜，光影跟随鼠标移动
**体验**：现代、互动、有趣

```typescript
interactionType="tilt"
// 鼠标位置 → rotateX/rotateY 计算
// 光影效果跟随鼠标位置动态变化
```

**使用场景**：
- Step 1: Upload & Parse
- Step 4: Publish
- 价格卡片（Free/Enterprise）
- 使用案例卡片（Product Teams, Developer Relations）

---

### Type 2: Lift（上升深度）
**用途**：需要强调重要性的卡片
**效果**：垂直上升 8px，阴影显著加深，比例轻微放大
**体验**：权威、专业、重要

```typescript
interactionType="lift"
transform: 'translateY(-8px) scale(1.01)'
// 阴影从 3 层增加到 4 层，深度翻倍
```

**使用场景**：
- Step 2: AI Review
- Step 5: Auto Structure Graph
- 使用案例卡片（Engineering Teams, Technical Writers）

---

### Type 3: Glow（发光强调）
**用途**：高亮、推荐的重点内容
**效果**：外围发光效果，配合品牌色 #7C85ED
**体验**：吸引注意、推荐、选择

```typescript
interactionType="glow"
boxShadow: `
  ...原有阴影,
  0 0 0 2px ${glowColor}20,
  0 0 24px ${glowColor}30
`
```

**使用场景**：
- Step 3: Team Collaboration
- Pro 价格卡片（Most Popular）

---

### Type 4: Press（按压下沉）
**用途**：可点击的按钮类元素
**效果**：下沉 2px，阴影减少，像真实按钮被按下
**体验**：真实、触觉、响应

```typescript
interactionType="press"
transform: 'translateY(2px) scale(0.98)'
// 阴影从多层减少到 2 层
```

**使用场景**：
- 主要按钮元素
- 可交互的操作卡片

---

### Type 5: None（无交互）
**用途**：纯展示内容
**效果**：仅保留静态 3D 质感，无悬停效果
**体验**：稳定、专注、内容优先

```typescript
interactionType="none"
// 仅静态阴影和高光效果
```

**使用场景**：
- 信息展示区域
- 文本密集型卡片

## Variant Types（卡片变体）

### Elevated（悬浮卡片）
标准 3D 卡片，适合大多数场景
```typescript
variant="elevated"
```

### Floating（高悬浮）
初始状态就上移 2px，阴影更深
```typescript
variant="floating"
transform: 'translateY(-2px)'
```

### Glass（玻璃态）
半透明背景，毛玻璃效果
```typescript
variant="glass"
background: 'rgba(255, 255, 255, 0.7)'
backdropFilter: 'blur(20px) saturate(180%)'
```

### Bordered（边框强调）
更粗的边框，适合需要明确边界的内容
```typescript
variant="bordered"
border: '2px solid rgba(0, 0, 0, 0.08)'
```

## Landing Page Implementation

### How It Works Section
```typescript
// Step 1: Upload & Parse
<Card3D variant="floating" interactionType="tilt" glow={true} glowColor="#7C85ED" />

// Step 2: AI Review  
<Card3D variant="elevated" interactionType="lift" glow={true} glowColor="#7C85ED" />

// Step 3: Team Collaboration
<Card3D variant="floating" interactionType="glow" glow={true} glowColor="#7C85ED" />

// Step 4: Publish
<Card3D variant="elevated" interactionType="tilt" glow={true} glowColor="#7C85ED" />

// Step 5: Auto Structure Graph
<Card3D variant="floating" interactionType="lift" glow={true} glowColor="#7C85ED" />
```

### Pricing Cards
```typescript
// Free Plan
<Card3D variant="floating" interactionType="lift" />

// Pro Plan (Highlighted)
<Card3D variant="elevated" interactionType="glow" glow={true} glowColor="#7C85ED" />

// Enterprise Plan
<Card3D variant="floating" interactionType="tilt" />
```

### Use Case Cards
```typescript
// 交替使用 tilt 和 lift
{useCases.map((useCase, i) => (
  <Card3D
    variant="elevated"
    interactionType={i % 2 === 0 ? 'tilt' : 'lift'}
    glow={true}
    glowColor="#7C85ED"
  />
))}
```

## Technical Details

### Shadow Layers（阴影层级系统）
```typescript
// Level 1: Contact Shadow（接触阴影）
0 2px 4px rgba(0, 0, 0, 0.04)

// Level 2: Medium Shadow（中距阴影）
0 8px 16px rgba(0, 0, 0, 0.06)

// Level 3: Ambient Shadow（环境阴影）
0 16px 32px rgba(0, 0, 0, 0.04)

// Level 4: Deep Shadow（深度阴影，悬停时）
0 24px 48px rgba(0, 0, 0, 0.06)
```

### Highlight System（高光系统）
```typescript
// Top Highlight（顶部高光）
0 1px 0 rgba(255, 255, 255, 1) inset

// Bottom Shadow Line（底部阴影线）
0 -1px 0 rgba(0, 0, 0, 0.04) inset

// External Highlight Bar（外部高光条）
<div style={{
  position: 'absolute',
  top: 0,
  left: '10%',
  right: '10%',
  height: '2px',
  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)'
}} />
```

### Glow Effect（发光效果）
```typescript
// Mouse-following Glow（鼠标跟随发光）
background: `radial-gradient(
  circle at ${rotateY * 50 + 50}% ${rotateX * 50 + 50}%, 
  ${glowColor}15 0%, 
  transparent 60%
)`

// Interaction Glow（交互发光）
boxShadow: `
  0 0 0 2px ${glowColor}20,
  0 0 24px ${glowColor}30
`
```

## Performance Considerations

### Transform3D Hardware Acceleration
```typescript
transformStyle: 'preserve-3d'
// 启用 GPU 硬件加速
```

### Smooth Transitions
```typescript
// Tilt: 仅过渡 box-shadow
transition: 'box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1)'

// Others: 过渡所有属性
transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
```

### Event Delegation
```typescript
// 使用 onMouseMove, onMouseEnter, onMouseLeave
// 避免 addEventListener 的性能开销
```

## Design Rationale

### Why Multiple Interaction Types?
1. **避免视觉疲劳**：单一交互会让用户感到枯燥
2. **功能区分**：不同交互暗示不同功能重要性
3. **引导注意力**：特殊交互（glow）自然吸引用户
4. **提升体验**：丰富的交互让产品感觉更精致

### Why Static 3D?
1. **即时反馈**：用户无需交互就能感知卡片层次
2. **专业感**：真实的物理深度提升产品质感
3. **品牌一致性**：整站统一的立体语言

### Color Choice
- Primary: `#7C85ED` （Vspec 品牌色）
- 发光效果使用 20-30% 透明度避免过于强烈
- 阴影使用纯黑色 + 低透明度（4-12%）保持克制

## Migration Guide

### Before（旧代码）
```typescript
<motion.div 
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
  style={{
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(124, 133, 237, 0.15)'
  }}
>
  {children}
</motion.div>
```

### After（新代码）
```typescript
<Card3D
  variant="floating"
  interactionType="tilt"
  glow={true}
  glowColor="#7C85ED"
  style={{
    padding: '0',
    overflow: 'hidden'
  }}
>
  {children}
</Card3D>
```

## Future Enhancements
- [ ] 添加点击时的 ripple 效果
- [ ] 支持自定义倾斜角度范围
- [ ] 添加声音反馈（可选）
- [ ] 支持深色模式下的发光颜色自动调整
- [ ] 添加 reduced-motion 支持（无障碍）

---

**Status**: ✅ Implemented  
**Date**: 2025-12-25  
**Version**: 1.0.0
