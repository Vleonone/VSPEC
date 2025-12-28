# 响应式和UX优化 - 快速参考

## 🚀 快速开始

### 获取设备信息
```tsx
const { isMobile, isTablet, isDesktop, width, height } = useResponsive();
```

### 获取滚动位置
```tsx
const { scrollY, isAtTop, isAtBottom, scrollDirection } = useScrollPosition();
```

### 检测触摸设备
```tsx
const isTouch = useTouch();
```

## 📱 移动端优化速查

### 最小触摸目标
```tsx
// ✅ 正确
<button style={{ minHeight: '44px', minWidth: '44px' }}>

// ❌ 错误
<button style={{ height: '24px', width: '24px' }}>
```

### 响应式字体
```tsx
// ✅ 使用响应式变量
fontSize: isMobile ? '16px' : '18px'

// ❌ 硬编码
fontSize: '14px'
```

### 全宽按钮（移动端）
```tsx
<button style={{
  width: isMobile ? '100%' : 'auto',
  minHeight: isMobile ? '48px' : '36px'
}}>
```

## 🎨 常用组件

### 触摸优化按钮
```tsx
<TouchOptimizedButton
  variant="primary" // primary | secondary | ghost | accent
  size="md"         // sm | md | lg
  fullWidth={isMobile}
  haptic
  loading={isLoading}
>
  按钮文本
</TouchOptimizedButton>
```

### 懒加载内容
```tsx
<LazyLoad fadeIn rootMargin="200px">
  <HeavyComponent />
</LazyLoad>
```

### 骨架屏
```tsx
<Skeleton 
  width="100%" 
  height="200px" 
  variant="rectangular" // text | circular | rectangular
/>
```

### 移动菜单
```tsx
<MobileMenu
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  items={[
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' }
  ]}
/>
```

## ⚡ 性能优化

### GPU加速
```tsx
<div className="gpu-accelerated">
  {/* 动画内容 */}
</div>
```

### 延迟加载区域
```tsx
<div className="lazy-load-container">
  {/* 大型内容 */}
</div>
```

### 防止布局偏移
```tsx
<img 
  className="aspect-ratio-16-9"
  src="..."
  alt="..."
/>
```

## 🎯 可访问性

### 焦点状态
```tsx
// 自动应用，无需额外代码
*:focus-visible {
  outline: 2px solid var(--text-accent);
}
```

### ARIA标签
```tsx
<button aria-label="关闭菜单">
  <X />
</button>
```

### 键盘导航
```tsx
<div 
  role="button" 
  tabIndex={0}
  onKeyPress={(e) => e.key === 'Enter' && handleClick()}
>
```

## 📏 响应式断点

```
Mobile:  < 768px
Tablet:  768px - 1024px
Desktop: > 1024px
```

## 🎬 平滑滚动

### 滚动到元素
```tsx
smoothScrollToElement(element, offset, duration);
```

### 滚动到锚点
```tsx
smoothScrollToAnchor('#section-id', -80, 800);
```

### 锁定滚动
```tsx
lockScroll();   // 打开模态框时
unlockScroll(); // 关闭模态框时
```

## 🔧 工具函数

### 防抖
```tsx
const debouncedFn = debounce(myFunction, 300);
```

### 节流
```tsx
const throttledFn = throttle(myFunction, 100);
```

### 触觉反馈
```tsx
hapticFeedback(10); // 振动10ms
hapticFeedback([10, 50, 10]); // 自定义模式
```

## 🎨 CSS类名

```css
.gpu-accelerated        /* GPU加速 */
.lazy-load-container   /* 延迟加载 */
.loading-pulse         /* 脉冲动画 */
.fade-in              /* 淡入动画 */
.text-responsive-hero  /* 响应式标题 */
.grid-responsive       /* 响应式网格 */
.contain-paint        /* 包含绘制 */
```

## 📊 性能检查清单

- [ ] 移动端触摸目标≥44px
- [ ] 输入框字体≥16px（防止iOS缩放）
- [ ] 图片有宽高比
- [ ] 长列表使用懒加载
- [ ] 动画使用GPU加速
- [ ] 移除tap高亮
- [ ] 焦点状态清晰
- [ ] 键盘导航完整

## 🐛 常见问题

### Q: iOS点击延迟？
```css
* {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
```

### Q: iOS输入框自动缩放？
```css
input {
  font-size: 16px !important;
}
```

### Q: 模态框打开时页面还能滚动？
```tsx
useEffect(() => {
  if (isOpen) {
    lockScroll();
    return () => unlockScroll();
  }
}, [isOpen]);
```

### Q: 动画卡顿？
```tsx
// 添加GPU加速
<div style={{ 
  transform: 'translateZ(0)',
  willChange: 'transform'
}}>
```

## 🎯 记住这些原则

1. **移动优先** - 先设计移动端体验
2. **触摸友好** - 最小44px触摸目标
3. **性能第一** - 懒加载和优化动画
4. **可访问** - 键盘导航和屏幕阅读器
5. **渐进增强** - 基础功能在所有设备工作

## 📱 测试设备建议

- iPhone SE (小屏幕)
- iPhone 13 Pro (中屏幕)
- iPad (平板)
- Samsung Galaxy S21 (Android)
- Chrome DevTools (各种尺寸)
