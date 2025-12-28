# VSPEC.APP 部署计划

## 项目概览

| 项目 | 详情 |
|------|------|
| 项目名称 | VSPEC.APP |
| 版本 | 1.0.0 |
| 技术栈 | React 18 + TypeScript + Vite |
| 部署平台 | Vercel |
| 后端 | Supabase + Vercel Serverless Functions |

---

## 第一步：GitHub 仓库设置

### 1.1 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称: `vspec-app` (或您的首选名称)
3. 设为 **Private** (推荐，因包含业务代码)
4. 不要初始化 README (已有)

### 1.2 推送代码到 GitHub

```bash
# 添加远程仓库 (替换为您的仓库 URL)
git remote add origin https://github.com/YOUR_USERNAME/vspec-app.git

# 推送代码
git branch -M main
git push -u origin main
```

---

## 第二步：Vercel 部署设置

### 2.1 连接 Vercel

1. 访问 https://vercel.com/new
2. 选择 "Import Git Repository"
3. 授权 GitHub 访问
4. 选择 `vspec-app` 仓库

### 2.2 构建配置

Vercel 会自动检测 Vite 项目，确认以下设置：

| 设置 | 值 |
|------|-----|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### 2.3 环境变量配置 (重要!)

在 Vercel Dashboard > Settings > Environment Variables 中添加：

#### 必需的环境变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `VITE_SUPABASE_URL` | Supabase 项目 URL | `https://xxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase 匿名密钥 | `eyJhbGciOiJIUzI1...` |
| `ANTHROPIC_API_KEY` | Claude AI API 密钥 | `sk-ant-api03-...` |

#### 可选的环境变量

| 变量名 | 说明 |
|--------|------|
| `VITE_VDID_CLIENT_ID` | VDID OAuth 客户端 ID |
| `VITE_GA_TRACKING_ID` | Google Analytics ID |
| `NOWPAYMENTS_API_KEY` | NOWPayments API 密钥 |
| `NOWPAYMENTS_IPN_SECRET` | NOWPayments IPN 密钥 |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe 公钥 |

---

## 第三步：Supabase 配置

### 3.1 创建 Supabase 项目

1. 访问 https://supabase.com/dashboard
2. 创建新项目
3. 记录 Project URL 和 anon key

### 3.2 配置 OAuth 提供商

在 Supabase Dashboard > Authentication > Providers:

#### GitHub OAuth
1. 访问 https://github.com/settings/developers
2. 创建 OAuth App
3. Callback URL: `https://YOUR_PROJECT.supabase.co/auth/v1/callback`
4. 在 Supabase 中填入 Client ID 和 Client Secret

#### Google OAuth
1. 访问 https://console.cloud.google.com/apis/credentials
2. 创建 OAuth 2.0 客户端 ID
3. 添加重定向 URI: `https://YOUR_PROJECT.supabase.co/auth/v1/callback`
4. 在 Supabase 中填入凭据

### 3.3 数据库表结构

运行以下 SQL 创建必要的表：

```sql
-- Users 表
create table public.users (
  id uuid references auth.users primary key,
  username text unique,
  name text,
  email text,
  avatar text,
  bio text,
  created_at timestamp with time zone default now()
);

-- Documents 表
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  title text not null,
  slug text,
  content text,
  visibility text default 'private',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- RLS 策略
alter table public.users enable row level security;
alter table public.documents enable row level security;
```

---

## 第四步：域名配置

### 4.1 自定义域名

在 Vercel Dashboard > Settings > Domains:

1. 添加域名 (例如: `vspec.app`)
2. 按照指引配置 DNS 记录:
   - A 记录: `76.76.19.19`
   - CNAME 记录: `cname.vercel-dns.com`

### 4.2 SSL 证书

Vercel 自动提供 SSL 证书，无需额外配置。

---

## 第五步：部署后检查清单

### 功能测试

- [ ] 首页加载正常
- [ ] 用户注册/登录功能
- [ ] VDID 钱包连接
- [ ] Google/GitHub OAuth 登录
- [ ] 文档创建和编辑
- [ ] AI 功能 (校对/翻译/摘要)
- [ ] 移动端响应式

### 性能检查

- [ ] Lighthouse 评分 > 90
- [ ] 首次内容绘制 < 2s
- [ ] 累积布局偏移 < 0.1

### 安全检查

- [ ] 所有 API 密钥在环境变量中
- [ ] HTTPS 强制启用
- [ ] CSP 头配置正确

---

## 部署命令速查

```bash
# 本地开发
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 类型检查
npx tsc --noEmit
```

---

## 常见问题

### Q: 部署失败，提示 "Build failed"
A: 检查 Vercel 构建日志，确保所有环境变量已配置

### Q: OAuth 登录失败
A: 确保 Supabase 回调 URL 配置正确，且 OAuth 提供商设置完整

### Q: AI 功能不工作
A: 确保 `ANTHROPIC_API_KEY` 已在 Vercel 环境变量中配置

---

## 联系与支持

- 文档: `/docs` 目录
- Issues: GitHub Issues
- 邮件: support@vspec.app

---

*最后更新: 2025-12-28*
