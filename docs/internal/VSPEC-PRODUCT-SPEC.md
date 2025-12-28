# VSPEC 产品规格书（最终版）

## 产品定位

```
VSPEC = Obsidian（本地优先、双链、图谱）+ GitBook（发布、协作、专业文档）+ AI 自动化
        ↓
    文档自动化工作台
    简约但不简单 · 干货无废话 · 30分钟让用户上瘾
```

**核心体验目标：**
> 使用 30 分钟后，用户只有一句话：
> "真他妈的好用，效率太高了，干货，节省时间，准确，不出错！"

**核心价值主张：**
> AI 是枪，VSPEC 是瞄准镜。没有 VSPEC，AI 乱打；有了 VSPEC，弹无虚发。

---

## 定价结构

| 版本 | 月付 | 年付 | 定位 |
|-----|------|------|------|
| **Personal** | 免费 | 免费 | 个人尝鲜，建立习惯 |
| **PRO** | $12/月 | $99/年 | 效率怪兽，主要收入 |
| **Team** | $8/人/月 | $69/人/年（≥3人） | 团队协作 |

**心理锚点：**
```
PRO: $99/年 ÷ 365天 = $0.27/天 = 一杯水的钱，省 2 小时
Team: $8/人/月 < 一杯咖啡，整个团队效率翻倍
```

---

## 三层功能矩阵

### 文档编辑与知识管理

| 功能 | Personal | PRO | Team |
|-----|----------|-----|------|
| 本地 Markdown 编辑 | ✅ 无限 | ✅ 无限 | ✅ 无限 |
| 云文档数量 | 5 个 | 无限 | 无限 |
| 实时预览 | ✅ | ✅ 增强 | ✅ 增强 |
| 知识图谱 | ✅ 基础 | ✅ 增强（跨文档引用） | ✅ 团队图谱 |
| 版本历史 | 7 天 | 无限 | 无限 + 对比 |
| 文档模板 | 10 个 | 100+ | 100+ + 自定义 |
| 全文搜索 | ✅ 基础 | ✅ 高级 + 标签 | ✅ 跨空间 |

### AI 智能写作

| 功能 | Personal | PRO | Team |
|-----|----------|-----|------|
| AI 分析次数 | 20/天 | 无限 | 无限 |
| 语法校对 | ✅ 基础 | ✅ 全面 | ✅ 全面 |
| **一键修复所有** | ❌ | ✅ **杀手功能** | ✅ |
| **批量处理** | ❌ | ✅ **杀手功能** | ✅ |
| 术语一致性 | ❌ | ✅ | ✅ + 团队术语库 |
| 结构优化 | ❌ | ✅ | ✅ |
| 语气风格调整 | ❌ | ✅ | ✅ + 品牌语调 |
| 多语言纠错 | 中英 | 中英日韩法德西 | 全语言 |
| AI 内容生成 | ❌ | ✅ | ✅ |

### 导出与发布

| 功能 | Personal | PRO | Team |
|-----|----------|-----|------|
| Markdown 导出 | ✅ | ✅ | ✅ |
| PDF 导出 | ❌ | ✅ | ✅ |
| DOCX 导出 | ❌ | ✅ | ✅ |
| 发布到网站 | ❌ | ✅ VSPEC 域名 | ✅ 自定义域名 |
| SEO 优化 | ❌ | ✅ | ✅ 高级 |
| Git 同步 | ❌ | ✅ | ✅ |

### 协作功能

| 功能 | Personal | PRO | Team |
|-----|----------|-----|------|
| 分享只读链接 | ✅ | ✅ | ✅ |
| **实时协同编辑** | ❌ | 3 人 | 无限 |
| 评论与建议 | ❌ | ✅ | ✅ |
| 权限管理 | ❌ | 文档级 | 角色级 |
| 团队空间 | ❌ | ❌ | ✅ |
| 审批流程 | ❌ | ❌ | ✅ |
| 管理后台 | ❌ | ❌ | ✅ |

---

## AI Action Layer（AI 操作层）

### 核心动作（动词优先）

```typescript
interface AIActionLayer {
  actions: {
    // 分析 - 全文档审查
    analyze: {
      capabilities: ['grammar', 'structure', 'logic', 'terminology'],
      output: IssueList,
      shortcut: 'Cmd+Shift+A'
    },

    // 修复 - 自动更正
    fix: {
      modes: ['single', 'all', 'category'],
      output: DiffView,
      shortcut: 'Cmd+Shift+F'
    },

    // 生成 - 创建内容
    generate: {
      modes: ['paragraph', 'outline', 'summary'],
      output: InsertableContent,
      shortcut: 'Cmd+G'
    },

    // 解释 - 澄清文本
    explain: {
      input: 'selection',
      output: ExplanationPanel,
      shortcut: 'Cmd+Shift+E'
    },

    // 转换 - 改写内容
    transform: {
      modes: ['simplify', 'expand', 'formalize', 'summarize'],
      output: DiffView,
      shortcut: 'Cmd+Shift+T'
    }
  };

  // 上下文感知
  context: {
    currentDocument: Document;
    selection: TextSelection | null;
    cursorPosition: Position;
    recentIssues: AIIssue[];
    documentLanguage: 'zh' | 'en' | 'ja' | 'ko' | ...;
  };

  // 动态建议
  suggestions: (context) => Action[];
}
```

### 工作流模板

```typescript
const WORKFLOW_TEMPLATES = {
  // 会议纪要 → 结构化文档
  'meeting-to-doc': {
    name: '会议纪要整理',
    steps: ['extract_action_items', 'identify_decisions', 'organize_by_topic', 'generate_summary'],
    tier: 'pro'
  },

  // 多文档 → 合并去重
  'merge-dedupe': {
    name: '文档合并去重',
    steps: ['detect_duplicates', 'merge_similar', 'unify_terminology', 'fix_structure'],
    tier: 'pro'
  },

  // 代码 → API 文档
  'code-to-api': {
    name: '代码生成文档',
    steps: ['parse_functions', 'extract_comments', 'generate_examples', 'create_reference'],
    tier: 'pro'
  },

  // 草稿 → 发布就绪
  'draft-to-publish': {
    name: '发布前检查',
    steps: ['fix_grammar', 'check_structure', 'unify_style', 'add_metadata', 'seo_optimize'],
    tier: 'pro'
  }
};
```

### 多语言支持

```typescript
// 界面语言（用户选择）
const UI_LANGUAGES = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'fr', 'de', 'pt', 'ru'];

// 文档AI处理语言（自动检测或用户指定）
const AI_DOC_LANGUAGES = {
  'zh': { grammar: true, structure: true, terminology: true },
  'en': { grammar: true, structure: true, terminology: true },
  'ja': { grammar: true, structure: true, terminology: true },
  'ko': { grammar: true, structure: true, terminology: true },
  'es': { grammar: true, structure: true, terminology: false },
  'fr': { grammar: true, structure: true, terminology: false },
  'de': { grammar: true, structure: true, terminology: false },
};

// 界面语言与文档语言解耦
// 用户可以用中文界面编辑英文文档，AI 按文档语言处理
```

---

## Workspace 工作台结构

```
┌──────────────────────────────────────────────────────────────────────┐
│  顶部导航: Logo │ 文档路径 │ [同步状态] │ [Cmd+K] │ [用户]           │
├────────────┬─────────────────────────────────┬───────────────────────┤
│            │                                 │                       │
│   上下文    │          主编辑区                │     AI 操作层         │
│   面板      │                                 │                       │
│            │  ┌─────────────────────────┐    │  ┌─────────────────┐  │
│  ┌────────┐ │  │ 编辑 │ 预览 │ 画布 │ 图谱 │    │  │ 审阅 │ 助手    │  │
│  │文档树   │ │  └─────────────────────────┘    │  └─────────────────┘  │
│  │        │ │                                 │                       │
│  │ 📁 项目 │ │  # 文档标题                     │  [⚡ 分析文档]        │
│  │  ├ 文档1│ │                                 │                       │
│  │  └ 文档2│ │  正文内容...                    │  ┌─────────────────┐  │
│  │        │ │                                 │  │ 🔴 3 个错误      │  │
│  └────────┘ │                                 │  │ 🟡 2 个警告      │  │
│            │                                 │  │ 🔵 1 个建议      │  │
│  ┌────────┐ │                                 │  └─────────────────┘  │
│  │🔍 搜索 │ │                                 │                       │
│  └────────┘ │                                 │  [一键修复所有] 🔒    │
│            │                                 │                       │
│  ┌────────┐ │                                 │  ────────────────────  │
│  │最近文档 │ │                                 │                       │
│  │ • 文档A│ │                                 │  问题列表:            │
│  │ • 文档B│ │                                 │  • 第7行: 缺少句号    │
│  └────────┘ │                                 │  • 第15行: 结构问题   │
│            │                                 │                       │
│  [200px]   │         [自适应]                 │   [280px]             │
│  可折叠    │                                 │   可折叠              │
├────────────┴─────────────────────────────────┴───────────────────────┤
│  状态栏: 1,247 字 │ 3 个问题 │ 已保存 2分钟前 │ ✅ 已同步            │
└──────────────────────────────────────────────────────────────────────┘
```

### 视图模式

| 模式 | 用途 | 快捷键 |
|-----|------|--------|
| 编辑 | Markdown 所见即所得编辑 | 默认 |
| 预览 | 只读渲染视图 | Cmd+Shift+P |
| 画布 | 思维导图/卡片自由布局 | Cmd+Shift+C |
| 图谱 | 知识图谱/文档关系 | Cmd+Shift+G |

---

## DEMO 模式策略

### 80% 展示 / 20% 钩子

**展示的功能（让用户爽）：**

| 功能 | 效果 |
|-----|------|
| 完整编辑器 | 证明产品好用 |
| AI 分析（限 3 次） | 体验 AI 威力 |
| 知识图谱 | 视觉冲击 |
| 单个问题修复 | 体验修复效果 |
| 实时预览 | 所见即所得 |
| 命令面板 | 效率震撼 |

**锁定的功能（让用户痛）：**

| 锁定功能 | 触发场景 | 升级话术 |
|---------|---------|---------|
| 一键修复所有 | 发现 5 个问题 | "PRO 一键修复，省 10 分钟" |
| 批量处理 | 拖多个文档 | "PRO 同时处理 100 个文档" |
| PDF 导出 | 点击导出 | "PRO 支持专业格式" |
| 云同步 | 切换设备 | "PRO 多设备同步" |
| 发布网站 | 点击发布 | "PRO 一键发布" |
| 版本历史 | 想恢复 | "PRO 无限版本历史" |

### DEMO 触发机制

```typescript
const DEMO_TRIGGERS = {
  // AI 使用达到限制
  ai_limit: {
    condition: 'aiUsageCount >= 3',
    modal: {
      title: '您已用完今日 AI 次数',
      benefit: 'PRO 无限 AI 分析',
      cta: '升级 PRO'
    }
  },

  // 尝试一键修复
  fix_all: {
    condition: 'clickFixAllButton',
    modal: {
      title: '一键修复是 PRO 功能',
      benefit: '一键修复所有问题，省 10 分钟',
      cta: '解锁完整功能'
    }
  },

  // 尝试批量上传
  batch_upload: {
    condition: 'dropMultipleFiles',
    modal: {
      title: '批量处理需要 PRO',
      benefit: '拖 10 个文档，自动全部处理',
      cta: '开始免费试用'
    }
  },

  // 使用 30 分钟
  time_engaged: {
    condition: 'sessionTime >= 30min',
    modal: {
      title: '您已经爱上 VSPEC 了！',
      benefit: '注册保存您的工作',
      cta: '免费注册'
    }
  }
};
```

### 渐进式引导

```
步骤 1: 新建文档
  ↓ 高亮"新建"按钮，用户点击

步骤 2: 输入内容
  ↓ 示例文档已有内容，用户可修改

步骤 3: AI 分析
  ↓ 右侧栏高亮"分析"按钮，用户点击
  ↓ 显示发现的问题列表

步骤 4: 修复问题
  ↓ 用户修复单个问题（免费）
  ↓ 用户尝试"一键修复" → 触发升级弹窗

步骤 5: 命令面板
  ↓ 提示按 Cmd+K
  ↓ 输入"publish" → 模拟发布流程

完成: 显示进度完成，引导注册
```

---

## 核心 UX 原则

### 1. 命令优先 (Command over Navigation)
所有功能通过 Cmd+K 访问，菜单仅用于发现。

### 2. 键盘优先 (Keyboard First)
熟练用户不需要触碰鼠标完成所有操作。

### 3. 两步直达 (Two-Click Maximum)
任何功能：Cmd+K → 输入 → 回车。

### 4. 上下文感知 (Context Awareness)
AI 和 UI 响应当前操作，适时出现，不打扰。

### 5. 单一主操作 (One Primary Action)
每个界面只有一个明显的下一步。

### 6. 无空状态 (No Empty States)
"什么都没有"时显示引导行动。

### 7. 密度优于装饰 (Density over Decoration)
紧凑布局，零装饰元素，灰度验证通过。

### 8. 渐进揭示 (Progressive Disclosure)
高级功能隐藏，需要时才展现。

### 9. 即时反馈 (Instant Feedback)
任何操作 500ms 内反馈，长任务显示进度。

### 10. 可靠稳定 (Robustness)
不让用户犯错，所有操作可撤销。

---

## 功能优先级矩阵

```
                    用户价值高
                        ↑
     ┌──────────────────┼──────────────────┐
     │   🔥 立即做        │   ⭐ 战略投资     │
     │  (Quick Wins)    │  (Strategic)     │
     │                  │                  │
     │ • 命令面板        │ • 实时协同编辑    │
     │ • 基础AI校对      │ • AI操作层完整    │
     │ • 知识图谱        │ • 拖拽式工作流    │
     │ • 模板库          │ • 多渠道发布      │
     │ • 无空状态        │ • 私有部署        │
开发 ←─┼──────────────────┼──────────────────┼─→ 开发
成本低 │   ✅ 可选加入     │   ❌ 避免/延后    │   成本高
     │  (Nice-to-have)  │  (Avoid)         │
     │                  │                  │
     │ • 暗黑模式        │ • 3D动画效果      │
     │ • 简单绘图        │ • 游戏化彩蛋      │
     │ • 社交分享        │ • 复杂统计面板    │
     │                  │ • 非核心功能扩展  │
     └──────────────────┼──────────────────┘
                        ↓
                    用户价值低
```

---

## 竞品差异化

### vs Notion
| 痛点 | VSPEC 解决 |
|-----|-----------|
| 太重太慢 | 轻量极速，本地优先 |
| AI 是噱头 | AI 真的能自动修复 |
| 数据在云端 | 本地+云，完全掌控 |

### vs Obsidian
| 痛点 | VSPEC 解决 |
|-----|-----------|
| 发布困难 | 一键发布到网站 |
| 无协作 | 实时协同编辑 |
| 无AI | 内置AI写作助手 |

### vs GitBook
| 痛点 | VSPEC 解决 |
|-----|-----------|
| 无知识图谱 | 完整双链+图谱 |
| AI能力弱 | AI驱动文档优化 |
| 个人用户贵 | Free版足够强大 |

**VSPEC 独特定位：**
```
Obsidian 的本地掌控 + GitBook 的专业发布 + AI 自动化 = VSPEC
```

---

## 增长飞轮

```
                    ┌─────────────┐
                    │   好用      │
                    │   丝滑      │
                    │   准确      │
                    └──────┬──────┘
                           │
                           ▼
┌──────────────┐    ┌─────────────┐    ┌──────────────┐
│  用户依赖    │◀───│  用户上瘾   │───▶│  邀请朋友    │
│  (数据锁定)  │    │  (每天用)   │    │  (口碑传播)  │
└──────────────┘    └─────────────┘    └──────┬───────┘
       │                   ▲                   │
       │                   │                   │
       ▼                   │                   ▼
┌──────────────┐           │           ┌──────────────┐
│  付费升级    │           │           │  新用户注册  │
│  (PRO/Team)  │           │           │  (试用)      │
└──────┬───────┘           │           └──────┬───────┘
       │                   │                   │
       └───────────────────┴───────────────────┘
```

---

## 依赖性建设

### 数据锁定
- 用户文档存储在 VSPEC
- 知识图谱只有 VSPEC 能展示
- 版本历史迁移成本高
- 发布网站依赖 VSPEC 托管

### 习惯养成
- 每天打开 VSPEC 写文档
- 每次写完用 AI 检查
- 每次检查完一键修复
- 习惯 = 依赖

### 工作流集成
- Git 仓库连接
- 团队协作（整个团队都用）
- API 集成（嵌入其他工具）

---

## 关键指标 (KPIs)

| 指标 | 目标值 |
|-----|--------|
| Demo → 注册 | 30% |
| 注册 → 激活（创建首个文档） | 60% |
| 激活 → 付费（PRO） | 5-8% |
| PRO 月留存率 | 90% |
| NPS（净推荐值） | >50 |
| 邀请率 | 20% |
| ARPU（平均用户收入） | $10 |
| LTV（用户生命周期价值） | $120 |
| CAC（获客成本） | <$30 |
| LTV/CAC | >4x |

---

## 实施路线图

### Phase 1: MVP（4 周）
- [x] 命令面板 (CommandPalette)
- [x] 工作台布局 (Workspace)
- [x] AI 操作层 (AIActionLayer)
- [ ] Demo 页面完善
- [ ] 定价页面
- [ ] 注册/登录流程

### Phase 2: 核心功能（6 周）
- [ ] AI 使用次数限制
- [ ] 功能锁定逻辑
- [ ] 支付集成（Stripe）
- [ ] 知识图谱增强
- [ ] 批量处理功能
- [ ] 导出功能（PDF/DOCX）

### Phase 3: 协作与发布（6 周）
- [ ] 实时协同编辑
- [ ] 发布到网站
- [ ] Git 同步
- [ ] 团队空间

### Phase 4: 增长（持续）
- [ ] 邀请系统
- [ ] 邮件营销
- [ ] A/B 测试
- [ ] 数据分析

---

## 成功标准

```
用户使用 30 分钟后：

"拖进去一堆乱文档，出来一份完美文档"
"每天 $0.27，省 2 小时"
"AI 时代的文档瞄准镜"

最终一句话：
"真他妈的好用，效率太高了，干货，节省时间，准确，不出错！"
```
