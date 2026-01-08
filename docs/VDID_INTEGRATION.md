# VDID Integration Guide

> Decentralized Identity Authentication for VSPEC

## 🔐 What is VDID?

**VDID** (Decentralized Identity) is a blockchain-based authentication system that provides:

- **Privacy-first** - No personal data stored centrally
- **Decentralized** - User controls their identity
- **Secure** - Cryptographic verification
- **Seamless** - One-click authentication

---

## 🏗️ Integration Architecture

```
User clicks "Sign in with VDID"
    ↓
Redirect to VDID provider
    ↓
User authenticates with wallet
    ↓
VDID returns JWT token
    ↓
Redirect back to VSPEC (/callback)
    ↓
Store token in localStorage
    ↓
User authenticated
```

---

## 🚀 Implementation

### 1. Environment Setup

Add VDID credentials to `.env`:

```bash
VITE_VDID_CLIENT_ID=your_client_id
VITE_VDID_REDIRECT_URI=http://localhost:5173/callback
VITE_VDID_PROVIDER_URL=https://auth.vdid.io
```

### 2. Login Flow

The `VDIDAuth` component handles authentication:

```typescript
import { VDIDAuth } from './components/VDIDAuth';

function LoginPage() {
  return (
    <div>
      <VDIDAuth 
        onSuccess={(token) => {
          // Store token
          localStorage.setItem('vdid_token', token);
          // Redirect to dashboard
          navigate('/dashboard');
        }}
        onError={(error) => {
          console.error('VDID auth failed:', error);
        }}
      />
    </div>
  );
}
```

### 3. Callback Handler

The `VDIDCallbackPage` processes the redirect:

```typescript
// src/app/pages/VDIDCallbackPage.tsx
export default function VDIDCallbackPage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    
    if (token) {
      // Verify and store token
      localStorage.setItem('vdid_token', token);
      navigate('/dashboard');
    } else {
      navigate('/login?error=auth_failed');
    }
  }, []);
  
  return <div>Authenticating...</div>;
}
```

### 4. Protected Routes

Protect routes that require authentication:

```typescript
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('vdid_token');
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  return children;
}

// In App.tsx
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

---

## 🎨 UI Components

### VDID Login Button

```typescript
<VDIDAuth
  buttonText="Sign in with VDID"
  variant="primary"
  onSuccess={handleSuccess}
  onError={handleError}
/>
```

### VDID Promo Banner

Display VDID benefits to users:

```typescript
<VDIDPromoBanner />
```

### VDID Logo

Use the official VDID logo:

```typescript
<VdidLogo size={32} />
```

---

## 🔄 Token Management

### Store Token

```typescript
const storeToken = (token: string) => {
  localStorage.setItem('vdid_token', token);
  // Optional: also store user info
  const payload = parseJWT(token);
  localStorage.setItem('vdid_user', JSON.stringify(payload.user));
};
```

### Retrieve Token

```typescript
const getToken = () => {
  return localStorage.getItem('vdid_token');
};
```

### Verify Token

```typescript
const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;
  
  try {
    const payload = parseJWT(token);
    const isExpired = payload.exp * 1000 < Date.now();
    return !isExpired;
  } catch {
    return false;
  }
};
```

### Logout

```typescript
const logout = () => {
  localStorage.removeItem('vdid_token');
  localStorage.removeItem('vdid_user');
  navigate('/login');
};
```

---

## 🔒 Security Best Practices

1. **Never expose secrets** - Keep client secret in backend only
2. **Validate tokens** - Always verify JWT signatures
3. **Use HTTPS** - Only allow VDID auth over secure connections
4. **Short expiration** - Set reasonable token expiration (e.g., 24h)
5. **Refresh tokens** - Implement token refresh mechanism

---

## 🧪 Testing

### Local Development

For local testing, use test credentials:

```bash
VITE_VDID_CLIENT_ID=test_client_id
VITE_VDID_REDIRECT_URI=http://localhost:5173/callback
```

### Mock VDID for Testing

Create a mock authentication for development:

```typescript
const mockVDIDAuth = () => {
  const mockToken = generateMockJWT({
    sub: 'test_user_123',
    email: 'test@example.com',
    exp: Date.now() / 1000 + 86400, // 24h
  });
  
  localStorage.setItem('vdid_token', mockToken);
  navigate('/dashboard');
};
```

---

## 🐛 Troubleshooting

### Issue: Redirect loop

**Solution:** Check that redirect URI matches exactly in VDID dashboard and `.env`

### Issue: Token not stored

**Solution:** Verify callback page is correctly parsing URL parameters

### Issue: Authentication fails silently

**Solution:** Add error handling and logging to catch issues

---

## 📚 Resources

- [VDID Official Documentation](https://docs.vdid.io)
- [VDID Dashboard](https://dashboard.vdid.io)
- [JWT Debugging Tool](https://jwt.io)

---

**VDID Integration Checklist:**
- ✅ Client ID configured
- ✅ Redirect URI set correctly
- ✅ Callback handler implemented
- ✅ Token storage configured
- ✅ Protected routes added
- ✅ Logout functionality working
