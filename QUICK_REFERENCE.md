# Quick Reference Guide

Fast lookup for common tasks and patterns in FestOS.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Create .env from template
cp .env.example .env

# Start development server
npm run dev

# Open browser
http://localhost:8080
```

## 📋 Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview:prod     # Preview production build locally

# Quality Assurance
npm run type-check       # TypeScript validation
npm run lint             # ESLint checking
npm run lint:fix         # Auto-fix linting
npm run health-check     # Full validation (type-check + lint + test)

# Testing
npm run test             # Run tests once
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report

# Analysis
npm run build:analyze    # Bundle analysis
```

## 🔧 Configuration

### Environment Variables

```bash
# Development (.env)
VITE_ENV=development
VITE_LOG_LEVEL=debug
VITE_ENABLE_ERROR_TRACKING=false
VITE_ENABLE_ANALYTICS=false

# Production (.env.production)
VITE_ENV=production
VITE_LOG_LEVEL=warn
VITE_ENABLE_ERROR_TRACKING=true
VITE_ENABLE_ANALYTICS=true
```

## 📡 API Client

```typescript
import { apiClient } from '@/services/api-client';

// GET
const events = await apiClient.get('/events');

// POST
const result = await apiClient.post('/events', { name: 'Event' });

// PUT
const updated = await apiClient.put('/events/123', { name: 'Updated' });

// DELETE
await apiClient.delete('/events/123');

// PATCH
const patched = await apiClient.patch('/events/123', { status: 'live' });

// Error handling
try {
  await apiClient.get('/events');
} catch (error) {
  console.error(error.message);
}
```

## 💾 Storage Service

```typescript
import { storage } from '@/services/storage';

// Set item (with 1 hour TTL)
storage.set('preferences', data, { ttl: 3600000 });

// Get item
const data = storage.get('preferences', defaultValue);

// Remove item
storage.remove('preferences');

// Check exists
if (storage.has('preferences')) { ... }

// Clear all
storage.clear();

// Get all items
const all = storage.getAll();
```

## 📝 Logging

```typescript
import { logger } from '@/utils/logger';

logger.debug('Debug message', { data });
logger.info('Info message');
logger.warn('Warning message');
logger.error('Error message', error);

// Change log level
logger.setLevel('debug');
```

## ✔️ Validation

```typescript
import { validator } from '@/utils/validator';

// Individual validators
validator.isEmail('test@example.com');          // true
validator.isUrl('https://example.com');         // true
validator.isPhone('+1234567890');               // true
validator.isLengthValid(str, 8, 50);            // true/false
validator.isRequired(value);                    // true/false
validator.isInRange(10, 0, 100);                // true

// Password strength
const pwd = validator.isStrongPassword('MyPass123!');
// { isStrong: true, feedback: [] }

// Batch validation
const result = validator.validate(
  { email: 'test@example.com', name: 'John' },
  {
    email: { type: 'email', required: true },
    name: { type: 'string', required: true, min: 2, max: 50 }
  }
);
// { isValid: true, errors: [] }
```

## ❌ Error Handling

```typescript
import {
  AppError,
  ValidationError,
  NotFoundError,
  UnauthorizedError,
  handleError
} from '@/utils/error-handler';

// Throw custom errors
throw new AppError('CUSTOM_CODE', 400, 'Message');
throw new ValidationError('Invalid email');
throw new NotFoundError('User');
throw new UnauthorizedError('Not logged in');

// Handle any error
try {
  // Your code
} catch (error) {
  const appError = handleError(error);
  logger.error('Operation failed', appError);
}

// Async wrapper
const safeFunc = asyncHandler(async () => {
  // Errors automatically caught and handled
});
```

## 🎨 Components

### Layout

```typescript
import { Layout } from '@/components/Layout';

export default function MyPage() {
  return (
    <Layout>
      <h1>Page Title</h1>
      {/* Content */}
    </Layout>
  );
}
```

### Navbar

```typescript
// Automatically includes:
// - Logo
// - Navigation links
// - Theme toggle
// - Mobile menu
```

## 🔐 Environment Access

```typescript
import { config } from '@/config/env';

config.apiUrl           // API endpoint
config.supabaseUrl      // Supabase URL
config.appName          // App name
config.env              // 'development' | 'production'
config.logLevel         // 'debug' | 'info' | 'warn' | 'error'
config.enableAnalytics  // boolean
config.enableErrorTracking // boolean
```

## 📊 Data Types

```typescript
import type {
  Event,
  Complaint,
  AttendanceRecord,
  User,
  Registration,
  Poll,
  ApiResponse
} from '@/types';

// Event
const event: Event = {
  id: '1',
  name: 'Workshop',
  date: '2024-01-01',
  time: '10:00',
  location: 'Room 101',
  category: 'Tech',
  status: 'live',
  participants: 50
};

// Complaint
const complaint: Complaint = {
  id: '1',
  name: 'John',
  email: 'john@example.com',
  message: 'Issue description',
  timestamp: '2024-01-01T10:00:00Z',
  status: 'pending'
};

// AttendanceRecord
const attendance: AttendanceRecord = {
  id: '1',
  name: 'John',
  email: 'john@example.com',
  scanTime: '2024-01-01T10:00:00Z',
  status: 'present'
};
```

## 🧪 Testing

```typescript
import { describe, it, expect, beforeEach } from 'vitest';

describe('Feature', () => {
  beforeEach(() => {
    // Setup
  });

  it('should work correctly', () => {
    // Test
    expect(result).toBe(expected);
  });
});
```

## 📱 Responsive Design

```typescript
import { useIsMobile } from '@/hooks/use-mobile';

export function MyComponent() {
  const isMobile = useIsMobile();

  return isMobile ? <MobileView /> : <DesktopView />;
}
```

## 🎨 Styling

```typescript
// Tailwind CSS (pre-configured)
<div className="bg-gradient-primary rounded-xl p-4 shadow-glow">
  <h1 className="text-2xl font-bold gradient-text">Title</h1>
</div>

// Custom variables available:
// bg-gradient-primary, shadow-glow, glass-strong, etc.
```

## 📝 Form Handling

```typescript
import { useForm } from 'react-hook-form';
import { validator } from '@/utils/validator';

export function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    // Validate
    const validation = validator.validate(data, {
      email: { type: 'email', required: true }
    });

    if (!validation.isValid) {
      console.error(validation.errors);
      return;
    }

    // Submit
    try {
      await apiClient.post('/endpoint', data);
    } catch (error) {
      handleError(error);
    }
  };

  return <form onSubmit={handleSubmit(onSubmit)}>{/* ... */}</form>;
}
```

## 🌙 Theme

```typescript
import { useTheme } from '@/contexts/ThemeContext';

export function MyComponent() {
  const { theme, toggle } = useTheme();

  return (
    <div>
      <p>Current: {theme}</p>
      <button onClick={toggle}>Toggle Theme</button>
    </div>
  );
}
```

## 🔔 Notifications

```typescript
import { toast } from 'sonner';

// Success
toast.success('Operation successful!');

// Error
toast.error('Something went wrong');

// Info
toast.info('Information message');

// Custom
toast.custom((t) => <div>{t.id}</div>);
```

## 🚦 Route Guards

```typescript
import { Navigate } from 'react-router-dom';

const ProtectedRoute = () => {
  const isAuthenticated = !!user;

  return isAuthenticated ? <Page /> : <Navigate to="/login" />;
};
```

## 💡 Performance Tips

```typescript
// ✅ Use memo for expensive components
const Item = memo(({ data }) => <div>{data}</div>);

// ✅ Use useCallback for event handlers
const handleClick = useCallback(() => { ... }, [deps]);

// ✅ Use useMemo for expensive calculations
const computed = useMemo(() => expensiveOp(data), [data]);

// ✅ Use lazy loading for routes
const Page = lazy(() => import('./Page'));
```

## 🐛 Debugging

```typescript
// Use logger instead of console
logger.debug('Debug info', { variable });

// Check environment
console.log(import.meta.env);

// Type checking
npm run type-check

// Lint checking
npm run lint

// Dev tools
// Chrome DevTools → Performance, Network, Console
```

## 📦 Deployment

```bash
# Pre-deployment check
npm run health-check

# Build production
npm run build

# Test production build
npm run preview:prod

# Deploy to platform
git push main  # If CI/CD configured
# Or manually upload dist/ folder
```

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8080 in use | Vite auto-tries next port |
| .env not loading | Restart dev server |
| TypeScript errors | Run `npm run type-check` |
| Lint errors | Run `npm run lint:fix` |
| Build fails | Check `npm run type-check` first |
| Slow build | Run `npm run build:analyze` |

## 📚 Documentation Files

- **PRODUCTION.md** - Production setup guide
- **DEPLOYMENT.md** - Deployment instructions
- **PERFORMANCE.md** - Performance optimization
- **ARCHITECTURE.md** - System architecture
- **UTILITIES_GUIDE.md** - Utilities documentation

## 🔗 Useful Links

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn/ui](https://ui.shadcn.com/)
- [React Query](https://tanstack.com/query/)
- [React Router](https://reactrouter.com/)

## 🎯 Pro Tips

1. **Use config.ts** for all environment variables
2. **Use storage service** for localStorage
3. **Use apiClient** for API calls
4. **Use logger** for debugging
5. **Use validator** for input validation
6. **Use custom errors** for error handling
7. **Check UTILITIES_GUIDE.md** for examples
8. **Run health-check** before committing

---

**Last Updated**: April 2026  
**Quick Ref v1.0**
