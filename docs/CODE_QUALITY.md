# 🔧 Code Quality Standards & Tools

## 📋 Overview

This document defines code quality standards, linting rules, and best practices for the VSPEC project.

## 🛠️ Tools Configuration

### 1. ESLint Setup

```bash
# Install ESLint and plugins
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D eslint-plugin-react eslint-plugin-react-hooks
npm install -D eslint-plugin-jsx-a11y eslint-plugin-import
```

**Configuration:** `.eslintrc.json` (already created)

### 2. Prettier Setup

```bash
# Install Prettier and plugins
npm install -D prettier prettier-plugin-tailwindcss
```

**Configuration:** `.prettierrc.json` (already created)

### 3. TypeScript Strict Mode

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## 📏 Code Style Guidelines

### 1. Naming Conventions

```typescript
// ✅ Good - PascalCase for components
export function UserProfile() {}
export const DashboardCard = () => {};

// ✅ Good - camelCase for variables and functions
const userName = 'John';
const getUserData = () => {};

// ✅ Good - UPPER_SNAKE_CASE for constants
const MAX_RETRY_COUNT = 3;
const API_BASE_URL = 'https://api.vspec.app';

// ✅ Good - camelCase with 'use' prefix for hooks
const useAuth = () => {};
const useDemoMode = () => {};

// ❌ Bad - inconsistent naming
const user_name = 'John';  // Snake case
const GetUserData = () => {};  // PascalCase for function
const maxretrycount = 3;  // No separation
```

### 2. File Organization

```typescript
// File: UserProfile.tsx

// 1. External imports (third-party packages)
import { useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Phone } from 'lucide-react';

// 2. Internal component imports
import { Button } from '../ui/button';
import { Card } from '../ui/card';

// 3. Hook imports
import { useAuth } from '../../hooks/useAuth';
import { useResponsive } from '../../hooks/useResponsive';

// 4. Utility imports
import { formatDate } from '../../utils/date';
import { cn } from '../../utils/classnames';

// 5. Type imports
import type { UserProfile as UserProfileType } from '../../types';

// 6. Asset imports
import logo from '../../assets/logo.svg';

// 7. Constants
const DEFAULT_AVATAR = '/default-avatar.png';
const MAX_BIO_LENGTH = 500;

// 8. Types/Interfaces (local to this file)
interface UserProfileProps {
  userId: string;
  isEditable?: boolean;
}

// 9. Component definition
export function UserProfile({ userId, isEditable = false }: UserProfileProps) {
  // Component logic
}

// 10. Default export (if needed)
export default memo(UserProfile);
```

### 3. Component Structure

```typescript
// Recommended component structure
function ComponentName({ prop1, prop2 }: ComponentProps) {
  // 1. Hooks (in this order)
  const [state, setState] = useState(initialValue);
  const customHook = useCustomHook();
  const ref = useRef(null);
  
  useEffect(() => {
    // Side effects
  }, [dependencies]);
  
  // 2. Event handlers
  const handleClick = useCallback(() => {
    // Handler logic
  }, [dependencies]);
  
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    // Submit logic
  };
  
  // 3. Computed values
  const formattedData = useMemo(() => {
    return formatData(rawData);
  }, [rawData]);
  
  // 4. Early returns
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  if (error) {
    return <ErrorMessage error={error} />;
  }
  
  // 5. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

### 4. Props & Types

```typescript
// ✅ Good - explicit interface
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export function Button({ 
  variant, 
  size = 'md', 
  disabled = false,
  onClick,
  children 
}: ButtonProps) {
  // Component logic
}

// ✅ Good - type inference for simple props
export function SimpleCard({ title }: { title: string }) {
  return <div>{title}</div>;
}

// ❌ Bad - using 'any'
interface BadProps {
  data: any;  // Too vague
  onClick: any;  // Should be () => void
}
```

## 🎯 Best Practices

### 1. Performance Optimization

```typescript
// ✅ Good - memoized component
const ExpensiveComponent = memo(({ data }: { data: Data }) => {
  return <div>{/* Render logic */}</div>;
});

// ✅ Good - memoized callback
const handleClick = useCallback(() => {
  doSomething();
}, [dependency]);

// ✅ Good - memoized computation
const processedData = useMemo(() => {
  return expensiveOperation(rawData);
}, [rawData]);

// ❌ Bad - inline function in render
<button onClick={() => doSomething()}>Click</button>

// ✅ Good - defined handler
const handleClick = () => doSomething();
<button onClick={handleClick}>Click</button>
```

### 2. Conditional Rendering

```typescript
// ✅ Good - early return
if (!data) {
  return <EmptyState />;
}

return <DataDisplay data={data} />;

// ✅ Good - ternary for simple conditions
{isLoading ? <Spinner /> : <Content />}

// ✅ Good - && for conditional display
{showNotification && <Notification />}

// ❌ Bad - nested ternaries
{condition1 ? (
  condition2 ? <A /> : <B />
) : (
  condition3 ? <C /> : <D />
)}

// ✅ Good - extract to helper function
const getComponent = () => {
  if (condition1 && condition2) return <A />;
  if (condition1) return <B />;
  if (condition3) return <C />;
  return <D />;
};

return getComponent();
```

### 3. State Management

```typescript
// ✅ Good - single source of truth
const [user, setUser] = useState<User | null>(null);

// ✅ Good - derived state
const isLoggedIn = user !== null;
const userName = user?.name ?? 'Guest';

// ❌ Bad - duplicated state
const [user, setUser] = useState<User | null>(null);
const [isLoggedIn, setIsLoggedIn] = useState(false);  // Derived from user

// ✅ Good - grouped related state
const [formState, setFormState] = useState({
  name: '',
  email: '',
  password: ''
});

// ✅ Good - functional updates
setCount(prev => prev + 1);
setUser(prev => ({ ...prev, name: newName }));
```

### 4. Error Handling

```typescript
// ✅ Good - comprehensive error handling
async function fetchUserData(userId: string) {
  try {
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch user data:', error);
    throw error;  // Re-throw for caller to handle
  }
}

// ✅ Good - error boundary
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error: Error) {
    return { hasError: true };
  }
  
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

## 🔍 Code Review Checklist

### Before Submitting PR

- [ ] Code follows naming conventions
- [ ] No unused imports or variables
- [ ] No console.log statements (use console.warn/error)
- [ ] Types are properly defined (no 'any')
- [ ] Components are properly memoized if needed
- [ ] Event handlers use useCallback
- [ ] Expensive computations use useMemo
- [ ] useEffect dependencies are correct
- [ ] Error handling is implemented
- [ ] Loading states are handled
- [ ] Accessibility (a11y) is considered
- [ ] Mobile responsiveness tested
- [ ] ESLint shows no errors
- [ ] Prettier formatting applied
- [ ] TypeScript compiles without errors

### Component Quality

- [ ] Single responsibility principle
- [ ] Props are properly typed
- [ ] Default props are defined
- [ ] Component is documented (JSDoc if complex)
- [ ] File size < 300 lines (split if larger)
- [ ] No prop drilling (use context if needed)
- [ ] Proper key props in lists
- [ ] No inline styles (use Tailwind/CSS)

### Performance

- [ ] No unnecessary re-renders
- [ ] Images are optimized
- [ ] Heavy components are lazy-loaded
- [ ] No blocking operations in render
- [ ] Debounce/throttle user inputs
- [ ] Virtual scrolling for long lists (if needed)

## 📊 Quality Metrics

### Target Metrics

| Metric | Target | Tool |
|--------|--------|------|
| TypeScript Coverage | 100% | tsc --noEmit |
| ESLint Errors | 0 | eslint |
| Code Duplication | < 3% | jscpd |
| Bundle Size | < 500KB | vite build |
| Test Coverage | > 80% | vitest |
| Accessibility | AA+ | axe-core |
| Performance Score | > 90 | Lighthouse |

### Running Quality Checks

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Formatting
npm run format

# All checks
npm run validate
```

## 🚨 Common Issues & Solutions

### Issue 1: React Hook Warnings

```typescript
// ❌ Problem: Dependencies missing
useEffect(() => {
  fetchData(userId);
}, []);  // Missing userId

// ✅ Solution: Add dependencies
useEffect(() => {
  fetchData(userId);
}, [userId]);

// ✅ Alternative: Disable if intentional
useEffect(() => {
  initializeOnce();
}, []);  // eslint-disable-line react-hooks/exhaustive-deps
```

### Issue 2: Memory Leaks

```typescript
// ❌ Problem: No cleanup
useEffect(() => {
  const interval = setInterval(() => {
    doSomething();
  }, 1000);
}, []);

// ✅ Solution: Cleanup function
useEffect(() => {
  const interval = setInterval(() => {
    doSomething();
  }, 1000);
  
  return () => clearInterval(interval);
}, []);
```

### Issue 3: Type Errors

```typescript
// ❌ Problem: Type mismatch
const user: User = getUserData();  // Returns User | null

// ✅ Solution: Handle null case
const user = getUserData();
if (!user) return null;
// Now user is guaranteed to be User

// ✅ Alternative: Optional chaining
const name = user?.name ?? 'Unknown';
```

## 📚 Recommended VSCode Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.vscode-typescript-next",
    "streetsidesoftware.code-spell-checker"
  ]
}
```

## 🎯 Quick Reference

### Command Cheat Sheet

```bash
# Lint all files
npm run lint

# Lint and fix auto-fixable issues
npm run lint -- --fix

# Format all files with Prettier
npm run format

# Type check
npm run type-check

# Run all quality checks
npm run validate
```

### Import Order Template

```typescript
// 1. React
import { useState, useEffect } from 'react';

// 2. Third-party
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

// 3. Components
import { Button } from '../ui/button';

// 4. Hooks
import { useAuth } from '../../hooks/useAuth';

// 5. Utils
import { cn } from '../../utils/cn';

// 6. Types
import type { User } from '../../types';

// 7. Assets
import logo from '../../assets/logo.svg';
```

---

**Enforcement Level:** Strict  
**Review Required:** All PRs  
**Last Updated:** 2025-12-26
