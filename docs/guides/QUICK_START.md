# VSPEC Quick Start Guide

> Get started with VSPEC in 5 minutes

## 🚀 Installation

```bash
# Clone the repository
git clone https://github.com/your-org/vspec.git
cd vspec

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
vspec/
├── src/
│   ├── app/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   └── App.tsx         # Main app entry
│   ├── assets/             # Static assets
│   ├── lib/                # Utilities and helpers
│   └── styles/             # Global styles and theme
├── public/                 # Public assets
└── package.json
```

---

## 🎯 Core Features

### 1. Document Editor

Navigate to `/editor` to access the full-featured document editor:

- **GitBook-style interface** - Clean, distraction-free writing
- **Markdown support** - Write in Markdown, preview in real-time
- **AI-powered review** - Automatic error detection and suggestions
- **Structure graph** - Auto-generated document structure visualization
- **Right-click menus** - Context-aware actions

### 2. Dashboard

Navigate to `/dashboard` for the command center:

- **Global Freshness Orb** - Trust score visualization
- **Ingestion Heatmap** - Activity tracking over time
- **Governance Queue** - Conflict resolution workflow
- **Cluster Map** - Document relationship visualization

### 3. VDID Authentication

- Navigate to `/login` to sign in with decentralized identity
- No traditional username/password needed
- Privacy-first approach

---

## 🎨 Theming

### Available Themes

1. **Default** - Light background (#FAFAFA)
2. **Warm Paper** - Eye-care warm tone
3. **Cool Gray** - Reduced blue light
4. **Dark Mode** - Coming soon

### Switch Themes

Click the theme switcher in the navigation bar or add to your component:

```typescript
import { ThemeSwitcher } from './components/ThemeSwitcher';

<ThemeSwitcher />
```

---

## 🧩 Using Components

### Import Components

```typescript
import { VspecLogo } from './components/VspecLogo';
import { GlassButton } from './components/ui/GlassButton';
import { EmptyState } from './components/EmptyState';

function MyPage() {
  return (
    <div>
      <VspecLogo size={36} />
      <GlassButton variant="primary">Click me</GlassButton>
      <EmptyState 
        icon="FileText"
        title="No documents yet"
        description="Create your first document to get started"
      />
    </div>
  );
}
```

### Glass Morphism Buttons

```typescript
<GlassButton 
  variant="primary"    // primary | secondary | tertiary | accent
  size="md"           // sm | md | lg
  onClick={handleClick}
>
  Get Started
</GlassButton>
```

---

## 🎯 Development Workflow

### 1. Create a New Page

```typescript
// src/app/pages/MyNewPage.tsx
export default function MyNewPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] p-8">
      <div className="max-w-7xl mx-auto">
        <h1>My New Page</h1>
      </div>
    </div>
  );
}
```

### 2. Add Route

```typescript
// src/app/App.tsx
import MyNewPage from './pages/MyNewPage';

<Route path="/my-page" element={<MyNewPage />} />
```

### 3. Add Navigation

```typescript
import { Link } from 'react-router-dom';

<Link to="/my-page">Go to My Page</Link>
```

---

## 🎨 Styling Guidelines

### Brand Color

```css
/* Primary brand color - use sparingly */
color: #7C85ED;
```

### Backgrounds

```css
/* Page background */
background: #FAFAFA;

/* Card background */
background: #FFFFFF;
```

### Typography

```typescript
// No Tailwind font classes unless requested
// theme.css provides defaults for all HTML elements

<h1>Heading 1</h1>           {/* Uses theme.css default */}
<p>Body text</p>             {/* Uses theme.css default */}
```

---

## 🔍 Showcase Pages (Development)

These pages are available for testing and reference:

- `/icons` - Icon system showcase
- `/logo` - Logo variants
- `/buttons` - Button styles
- `/empty-states` - Empty state patterns
- `/white-theme` - Theme demo
- `/test` - System test page

---

## 📚 Key Concepts

### 1. Restrained Design

- **No pure black/white** - Use #1A1A1A and #FAFAFA
- **Strategic color** - Brand color for emphasis only
- **Subtle shadows** - Multiple soft shadow layers
- **No marketing fluff** - Professional, authoritative tone

### 2. Glass Morphism

Components use layered glass effect:
- Semi-transparent backgrounds
- Backdrop blur
- Subtle borders
- Multi-layer shadows

### 3. Icon System

Icons from **Lucide React**:
- No background containers
- Direct display
- Consistent stroke width (1.5-2px)
- Grayscale by default

---

## 🛠️ Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run linter (if configured)
npm run type-check       # TypeScript type checking
```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Change port in vite.config.ts or kill process
lsof -ti:5173 | xargs kill
```

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Icons Not Displaying

Make sure to verify icon names exist in Lucide React:
```bash
# Check available icons in node_modules
cat node_modules/lucide-react/dist/esm/icons/index.js | grep "IconName"
```

---

## 📖 Next Steps

1. **Explore the Editor** - Navigate to `/editor`
2. **Check the Dashboard** - Navigate to `/dashboard`
3. **Review Components** - Browse `/src/app/components`
4. **Read Documentation** - Check `/docs` folder
5. **Start Building** - Create your first page

---

## 🔗 Resources

- [Architecture Guide](./docs/ARCHITECTURE.md)
- [UI Style Guide](./docs/UI_STYLE_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [VDID Integration](./docs/VDID_INTEGRATION.md)

---

**Happy building with VSPEC!** 🚀
