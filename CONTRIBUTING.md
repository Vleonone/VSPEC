# Contributing to VSPEC

> Guidelines for contributing to VSPEC

## 🎯 Development Philosophy

VSPEC follows these core principles:

1. **Restrained Design** - Professional, no marketing fluff
2. **Type Safety** - TypeScript for all components
3. **Component Isolation** - Reusable, self-contained components
4. **Performance First** - Optimize for speed and efficiency
5. **Consistent Styling** - Follow the design system strictly

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Setup

```bash
# Clone the repository
git clone https://github.com/your-org/vspec.git
cd vspec

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 📁 Project Structure

```
vspec/
├── src/
│   ├── app/
│   │   ├── components/        # Reusable components
│   │   │   ├── ui/           # UI primitives (buttons, inputs, etc.)
│   │   │   ├── system/       # System-level components
│   │   │   └── *.tsx         # Feature components
│   │   ├── pages/            # Page-level components
│   │   └── App.tsx           # Main app entry
│   ├── assets/               # Static assets
│   │   ├── illustrations/    # Custom illustrations
│   │   └── logos/            # Brand assets
│   ├── lib/                  # Utility functions
│   └── styles/               # Global styles
│       ├── theme.css         # Design tokens (DO NOT edit without reason)
│       ├── fonts.css         # Font imports
│       └── index.css         # Global styles
├── public/                   # Public static files
└── docs/                     # Documentation
```

---

## 🎨 Design System Compliance

### Color Usage

**Brand Color (`#7C85ED`)** - Use ONLY for:
- Call-to-action buttons
- Active states
- Key highlights
- Important links

**Grayscale System** - Use for everything else:
```css
--gray-900: #1A1A1A  /* Text */
--gray-500: #6B6B6B  /* Secondary text */
--gray-200: #E0E0E0  /* Borders */
--gray-50: #FAFAFA   /* Background */
```

**Never use:**
- Pure black `#000000`
- Pure white `#FFFFFF`
- Random colors not in the design system

### Typography

**DO NOT** use Tailwind font classes unless specifically requested:
```typescript
// ❌ Wrong
<h1 className="text-4xl font-bold">Title</h1>

// ✅ Right
<h1>Title</h1>  // Uses theme.css defaults
```

**Font families:**
- **Space Grotesk** - Headings, UI elements
- **Inter** - Body text (if needed)

### Spacing

Use design tokens from `theme.css`:
```typescript
// ✅ Use Tailwind spacing utilities
<div className="p-8 gap-4">

// ❌ Don't use arbitrary values without reason
<div className="p-[13px] gap-[27px]">
```

---

## 🧩 Component Guidelines

### Creating New Components

1. **Location:**
   - UI primitives → `/src/app/components/ui/`
   - Feature components → `/src/app/components/`
   - Pages → `/src/app/pages/`

2. **Naming:**
   - Use PascalCase: `MyComponent.tsx`
   - Descriptive names: `DocumentStructureGraph.tsx` not `Graph.tsx`
   - Default export for main component

3. **Structure:**
```typescript
/**
 * ComponentName
 * 
 * Brief description of what this component does
 * 
 * @example
 * <ComponentName prop="value" />
 */

interface ComponentNameProps {
  prop: string;
  optional?: boolean;
}

export default function ComponentName({ 
  prop,
  optional = false 
}: ComponentNameProps) {
  return (
    <div>
      {/* Component JSX */}
    </div>
  );
}
```

### Component Best Practices

1. **TypeScript** - Always use TypeScript, define prop interfaces
2. **Props** - Use destructuring with default values
3. **Exports** - Default export for main component
4. **Comments** - JSDoc comments for complex components
5. **Accessibility** - Use semantic HTML and ARIA labels
6. **Performance** - Memoize expensive computations

---

## 🎯 Icon Usage

### Using Lucide Icons

**ALWAYS verify icon exists before importing:**

```bash
# Check if icon exists in lucide-react
grep "IconName" node_modules/lucide-react/dist/esm/icons/index.js
```

**Import correctly:**
```typescript
import { FileText, Settings, User } from 'lucide-react';

<FileText size={20} strokeWidth={1.5} />
```

**Guidelines:**
- No background containers around icons
- Use consistent sizing: 16px (sm), 20px (md), 24px (lg)
- Default color: `#6B6B6B` (gray-500)
- Stroke width: 1.5-2px

---

## 🎨 Styling Guidelines

### CSS-in-JS vs Tailwind

**Prefer Tailwind** for most styling:
```typescript
<div className="bg-white rounded-lg p-6 shadow-sm">
```

**Use inline styles** only for:
- Dynamic values
- Complex transforms
- Third-party library integration

### Glass Morphism Pattern

For glass effect buttons/cards:
```css
background: rgba(255, 255, 255, 0.65);
backdrop-filter: blur(20px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.4);
box-shadow: /* multi-layer shadows */
```

Use the `GlassButton` component for buttons.

---

## 📝 Code Style

### TypeScript

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

function getUser(id: string): User | null {
  // Implementation
}

// ❌ Avoid
function getUser(id: any): any {
  // Implementation
}
```

### React Hooks

```typescript
// ✅ Good - Descriptive names
const [isModalOpen, setIsModalOpen] = useState(false);
const [documentList, setDocumentList] = useState<Document[]>([]);

// ❌ Avoid - Generic names
const [flag, setFlag] = useState(false);
const [data, setData] = useState([]);
```

### Imports

Organize imports in this order:
```typescript
// 1. React/external libraries
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// 2. Internal components
import { VspecLogo } from '../components/VspecLogo';
import { GlassButton } from '../components/ui/GlassButton';

// 3. Utilities/helpers
import { formatDate } from '../lib/utils';

// 4. Types
import type { Document } from '../types';

// 5. Assets
import logoImage from '../assets/logo.svg';
```

---

## 🧪 Testing

### Manual Testing

Before submitting:

1. ✅ Test in Chrome, Firefox, Safari
2. ✅ Test responsive design (mobile, tablet, desktop)
3. ✅ Check console for errors/warnings
4. ✅ Verify accessibility (keyboard navigation)
5. ✅ Test with different themes

### Build Testing

```bash
# Test production build
npm run build
npm run preview
```

---

## 📦 Adding Dependencies

### Before Installing

1. Check if functionality exists in current dependencies
2. Evaluate package size and maintenance status
3. Consider alternatives

### Installation

```bash
# Install package
npm install package-name

# Check package.json was updated
git diff package.json
```

### Peer Dependencies

Some packages require peer dependencies:
- `@mui/material` → Also install `@emotion/react`, `@emotion/styled`
- `antd` → Also install `@ant-design/icons`

---

## 🚀 Submitting Changes

### Commit Messages

Use clear, descriptive commit messages:

```bash
# ✅ Good
git commit -m "Add document structure graph component"
git commit -m "Fix theme switcher persistence issue"
git commit -m "Update UI style guide with new color tokens"

# ❌ Avoid
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

### Pull Request Process

1. **Create feature branch:**
   ```bash
   git checkout -b feature/my-new-feature
   ```

2. **Make changes and commit:**
   ```bash
   git add .
   git commit -m "Add my new feature"
   ```

3. **Push to repository:**
   ```bash
   git push origin feature/my-new-feature
   ```

4. **Open Pull Request** with:
   - Clear title and description
   - Screenshots/videos if UI changes
   - Reference any related issues

---

## 🐛 Bug Reports

### Good Bug Report Includes:

1. **Clear title** - Describe the issue briefly
2. **Steps to reproduce** - How to trigger the bug
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Screenshots** - Visual evidence
6. **Environment** - Browser, OS, screen size

---

## 📚 Documentation

### Update Documentation When:

- Adding new features
- Changing API or component props
- Updating design system
- Modifying build process

### Documentation Files:

- `README.md` - Project overview
- `QUICK_START.md` - Getting started guide
- `/docs/ARCHITECTURE.md` - Technical architecture
- `/docs/UI_STYLE_GUIDE.md` - Design system
- Component JSDoc comments

---

## ❓ Questions?

- Check existing documentation in `/docs`
- Review similar components in codebase
- Ask in project discussions/issues

---

**Thank you for contributing to VSPEC!** 🙏
