# 🔒 VSPEC_RULES - 权威级设计规范守护系统

## 📋 系统概述

**VSPEC_RULES** 是 VSPEC 的核心设计规范守护系统，负责确保整个应用始终遵循权威级设计标准。

---

## ⚙️ 系统状态

```
状态：        ✅ ACTIVE
优先级：      🎯 FIRST_PRIORITY
权限：        🔐 SYSTEM_PROTECTED
可关闭：      ❌ NO (用户无法关闭)
版本：        v2.0.0 (VSPEC)
最后检查：    实时监控
```

---

## 🎯 核心职责

1. **全局设计规范守护**
   - 确保所有组件遵循权威级设计标准
   - 实时监控设计规范合规性

2. **开发环境提示**
   - 开发模式下显示规范状态指示器
   - Console 输出完整设计规范清单

3. **系统保护**
   - 防止用户意外或故意关闭系统
   - 自动恢复机制

4. **质量标准验证**
   - GitBook 风格克制设计
   - 权威感白色主题
   - AI 驱动文档平台专业度

---

## 📐 核心设计规范

### 1️⃣ 配色系统

#### **主强调色（蓝紫色 - Blue-Violet）**
```
主色：#7C85ED (Canonical Blue-Violet)
用途：活跃状态、AI 分析、修复按钮、关键操作
限制：仅用于强调，避免过度使用
饱和度：中等（避免高饱和）
渐变：禁止渐变，使用纯色
```

#### **中性色系统（黑白灰）**
```
页面背景：    #FAFAFA (浅灰)
卡片背景：    #FFFFFF (纯白)
主文字：      #1A1A1A (深黑)
次级文字：    #4A4A4A (中灰)
辅助文字：    #6B6B6B (浅灰)
禁用文字：    #999999 (极浅灰)
边框：        #E0E0E0 (浅边框)
边框subtle：  #ECECEC (极浅边框)

占比：≥ 85%
```

#### **强调色使用规则**
```
✓ 允许：
  • 活跃按钮背景
  • 链接 hover 状态
  • AI 分析指示器
  • 关键操作 CTA
  • Focus 状态边框

✗ 禁止：
  • 大面积背景
  • 装饰性图标
  • 多处同时使用
  • 渐变效果
```

#### **配色比例**
```
中性色/灰阶：   85%
蓝紫强调色：    10%
白色/阴影：     5%
```

---

### 2️⃣ 字体系统

#### **字体家族**
```
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
```

#### **字号规范**
```
Hero:    48px
H1:      36px
H2:      28px
H3:      20px
H4:      18px
Body:    16px
Small:   14px
XS:      13px
XXS:     11px
```

#### **字重规范**
```
Bold:      700 (标题、强调)
Semibold:  600 (次级标题)
Medium:    500 (按钮、标签)
Regular:   400 (正文)
```

#### **字距规范**
```
Hero:    -0.02em
H1:      -0.02em
H2:      -0.01em
Normal:   0
```

#### **禁止项**
```
✗ 渐变文字
✗ 花哨字体
✗ 过度装饰
✗ 非 Inter 字体
```

---

### 3️⃣ 间距系统

#### **板块间距**
```
顶部：     40px  (pt-10)
底部：     64px  (pb-16)
大间距：   80px  (py-20, section)
```

#### **卡片间距**
```
标准：     24px (gap-6)
大间距：   32px (gap-8)
```

#### **内边距**
```
卡片标准： 24px (p-6)
卡片大：   32px (p-8)
紧凑：     16px (p-4)
```

#### **核心原则**
```
呼吸感 + 克制 = 权威感
```

---

### 4️⃣ 阴影系统

#### **阴影层级**
```css
/* 微弱（卡片默认） */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);

/* 中等（hover） */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

/* 强烈（活跃） */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);

/* 蓝紫色强调（仅 focus/active） */
box-shadow: 0 4px 16px rgba(124, 133, 237, 0.2);
```

#### **核心原则**
```
微妙阴影，避免过度装饰
```

---

### 5️⃣ 交互系统

#### **按钮层级**
```
Primary（蓝紫色）：
  background: #7C85ED
  color: #FFFFFF
  hover: #6366D9

Secondary（白底边框）：
  background: #FFFFFF
  border: 1px solid #E0E0E0
  color: #1A1A1A
  hover: border-color: #7C85ED

Tertiary（文字按钮）：
  background: transparent
  color: #4A4A4A
  hover: color: #7C85ED
```

#### **Hover 效果**
```css
/* 卡片 Hover */
transform: translateY(-2px);
transition: all 0.2s ease;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

/* 按钮 Hover */
transition: all 0.15s ease;
```

#### **核心原则**
```
简洁、直接、可预测
```

---

### 6️⃣ 叙事系统

#### **语言风格**
```
✓ 中性系统语言：
  • "Pending" (等待中)
  • "Unresolved" (未解决)
  • "Not Canonical" (非规范)
  • "Review Required" (需要审核)
  • "Analysis Complete" (分析完成)

✗ 营销化语言：
  • "Welcome!"
  • "Let's get started!"
  • "Amazing!"
  • 任何欢迎语或引导提示
```

#### **文案原则**
```
• 直接、准确、专业
• 避免感叹号和过度热情
• 使用陈述句，避免疑问句
• 突出功能，不渲染情绪
```

#### **Empty State 文案规范**
```
标题：陈述事实（如 "No documents"）
描述：简短说明（如 "Documents will appear here"）
禁止：欢迎语、引导语、emoji
```

---

### 7️⃣ 禁止项

#### **图标使用禁止 ⚠️ CRITICAL**
```
✗ 图标外加容器框
✗ 图标背景圆圈/方框
✗ 图标外层 wrapper div
✗ 图标加背景色/边框

✓ 正确示例：
  <FileText className="w-6 h-6 text-gray-700" />
  
✗ 错误示例：
  <div className="bg-gray-100 rounded-full p-2">
    <FileText className="w-5 h-5" />
  </div>

理由：
  • VSPEC 采用克制的专业设计风格
  • 避免过度装饰和营销感
  • 保持视觉清爽和权威感
  • 图标应直接显示，与文本保持一致性
```

#### **配色禁止**
```
✗ 渐变背景（linear-gradient）
✗ 高饱和色彩
✗ 多色配色方案
✗ 装饰性彩色
```

#### **效果禁止**
```
✗ 3D 效果
✗ 动画过渡（除简单 hover）
✗ 粒子效果
✗ 复杂装饰
```

#### **字体禁止**
```
✗ 渐变文字
✗ 多字体混用
✗ 花哨装饰
```

#### **叙事禁止**
```
✗ 欢迎语（"Welcome!"）
✗ 引导提示（"Let's start!"）
✗ 过度热情（"Awesome!"）
✗ Emoji 装饰
```

---

### 8️⃣ 核心原则

#### **设计哲学**
```
克制、权威、可信赖
```

#### **配色平衡**
```
中性色：85%
强调色：10%
白色：  5%
```

#### **质量标准**
```
GitBook 风格克制
权威感白色主题
AI 文档平台专业度
```

#### **终极测试**
```
安静、清晰、可信、专业
```

---

## 🚀 使用方法

### 集成到应用

```tsx
import { VspecRules } from './components/system/VspecRules';

export default function App() {
  return (
    <VspecRules enableDevMode={true}>
      {/* 你的应用 */}
    </VspecRules>
  );
}
```

### 获取规范数据

```tsx
import { useVspecRules, VSPEC_DESIGN_RULES } from './components/system/VspecRules';

function MyComponent() {
  const { rules, status } = useVspecRules();
  
  // 使用设计规范
  const accentColor = rules.COLOR_SYSTEM.accent.primary; // #7C85ED
  const neutralBg = rules.COLOR_SYSTEM.neutral.bg_base; // #FAFAFA
  
  return (
    <div style={{ background: neutralBg }}>
      <button style={{ background: accentColor }}>Action</button>
    </div>
  );
}
```

---

## 🎯 验收标准

任何页面/组件必须通过以下测试：

### 1. 配色测试
```
✓ 中性色占比 ≥ 85%
✓ 蓝紫色仅用于强调
✓ 无渐变效果
✓ 背景 #FAFAFA，卡片 #FFFFFF
```

### 2. 字体测试
```
✓ 仅 Inter 字体
✓ 无渐变文字
✓ 字重符合规范
```

### 3. 叙事测试
```
✓ 中性系统语言
✓ 无欢迎语
✓ 无 emoji
✓ 专业、直接
```

### 4. 阴影测试
```
✓ 微妙阴影
✓ 无过度装饰
✓ 符合层级规范
```

### 5. 终极测试
```
✓ 安静 - 无过度动画
✓ 清晰 - 视觉层级明确
✓ 可信 - 专业权威感
✓ 专业 - 符合文档平台定位
```

---

## ⚠️ 重要提醒

### 🚨 不允许的操作

```
❌ 关闭 VSPEC_RULES 系统
❌ 修改核心设计规范
❌ 绕过规范检查
❌ 删除系统保护代码
```

### ✅ 允许的操作

```
✓ 在规范内创建新组件
✓ 使用 useVspecRules() 获取规范
✓ 参考规范优化设计
✓ 报告规范问题（经审批后修改）
```

---

## 📝 更新日志

### v2.0.0 (2024-12-24) - VSPEC 品牌升级
- ✅ 品牌升级：V-BOOK → VSPEC
- ✅ 配色升级：橙色 #FF4F00 → 蓝紫色 #7C85ED
- ✅ 禁用渐变效果
- ✅ 中性系统语言规范
- ✅ 权威感白色主题
- ✅ GitBook 风格克制设计

### v1.0.0 (2024-12-23) - 初始版本
- ✅ 初始版本（V-BOOK）
- ✅ 完整设计规范系统
- ✅ 系统保护机制

---

**VSPEC_RULES - 守护权威级设计标准，永不下线** 🔒