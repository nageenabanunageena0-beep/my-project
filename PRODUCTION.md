# FestOS - Festival Management Platform (Production Edition)

A modern, production-ready React + TypeScript festival management application with event management, attendee tracking, complaint handling, and real-time QR scanning capabilities.

## 🚀 Production Features

### Architecture
- **Modular Structure**: Organized by features with clear separation of concerns
- **Type Safety**: Strict TypeScript configuration for maximum code quality
- **Error Handling**: Centralized error handling and logging
- **Environment Management**: Secure .env configuration system
- **Performance**: Code splitting, lazy loading, and optimized builds

### Key Modules

#### Configuration (`/src/config`)
- Centralized environment variable management
- Validation of critical production variables
- Type-safe config access

#### Services (`/src/services`)
- **api-client.ts**: RESTful API client with retry logic and error handling
- **storage.ts**: localStorage wrapper with TTL support and automatic expiry

#### Utilities (`/src/utils`)
- **logger.ts**: Structured logging with log levels and colors
- **error-handler.ts**: Custom error classes and global error handling
- **validator.ts**: Input validation with multiple rule types

#### Types (`/src/types`)
- Centralized TypeScript interfaces and type definitions
- API response types, entity models, and state management types

## 📋 Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or bun
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd friendly-hello-main
```

2. **Install dependencies**
```bash
npm install
# or
bun install
```

3. **Setup environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## 🔧 Configuration

### Environment Variables

Required variables (see `.env.example`):

```env
VITE_APP_NAME=FestOS
VITE_API_URL=http://localhost:3000/api
VITE_ENV=development
VITE_LOG_LEVEL=debug
```

### Production Environment

For production deployment:

```bash
# Build for production
npm run build

# Preview production build
npm run preview:prod

# Analyze bundle size
npm run build:analyze
```

## 📦 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── ui/             # Shadcn UI components
│   ├── Layout.tsx
│   └── Navbar.tsx
├── config/             # Configuration management
│   └── env.ts
├── contexts/           # React contexts
│   ├── ThemeContext.tsx
│   └── FestModeContext.tsx
├── data/               # Static data
│   └── festData.ts
├── hooks/              # Custom React hooks
│   ├── useEventStatuses.ts
│   └── use-mobile.tsx
├── lib/                # Utility libraries
│   └── utils.ts
├── pages/              # Page components
│   ├── Admin.tsx
│   ├── Attendance.tsx
│   ├── Complaints.tsx
│   └── [other pages]
├── services/           # Business logic services
│   ├── api-client.ts   # HTTP client
│   └── storage.ts      # localStorage management
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   ├── logger.ts
│   ├── error-handler.ts
│   └── validator.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage
```

## 🔍 Code Quality

```bash
# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix

# Full health check
npm run health-check
```

## 🚢 Deployment

### Prerequisites for Deployment
- Node.js 18+ on server
- Environment variables configured
- HTTPS certificate for production

### Build Optimization

The production build includes:
- **Code Splitting**: Vendor chunks separated for better caching
- **Minification**: JavaScript minified with Terser
- **Tree Shaking**: Unused code eliminated
- **Source Maps**: Hidden in production for security
- **Console Removal**: console.log/debugger removed from build

### Deployment Checklist

- [ ] Environment variables configured
- [ ] `npm run health-check` passes
- [ ] `npm run build` completes successfully
- [ ] Bundle size analyzed with `npm run build:analyze`
- [ ] `.env` files added to `.gitignore`
- [ ] Error tracking service configured
- [ ] Analytics service configured
- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] CORS policies configured

### Render Deployment

```bash
# 1. Connect your GitHub repository to Render
# 2. Set environment variables in Render dashboard
# 3. Configure build command: npm install && npm run build
# 4. Configure start command: npm run preview:prod
# 5. Deploy!
```

## 🔐 Security Best Practices

1. **Never commit .env files** - Use .env.example for reference
2. **Secrets Management** - Use environment variables for sensitive data
3. **Input Validation** - All user inputs validated using validator utility
4. **Error Handling** - Errors handled gracefully without exposing sensitive info
5. **HTTPS Only** - Always use HTTPS in production
6. **CORS Configuration** - Restrict API access to trusted origins

## 📊 Monitoring & Logging

### Logger Usage

```typescript
import { logger } from '@/utils/logger';

logger.debug('Debug message', { data });
logger.info('Info message');
logger.warn('Warning message');
logger.error('Error message', error);
```

### Error Handling

```typescript
import { AppError, handleError } from '@/utils/error-handler';

try {
  // Your code
} catch (error) {
  const appError = handleError(error);
  logger.error('Operation failed', appError);
}
```

## 📚 API Client Usage

```typescript
import { apiClient } from '@/services/api-client';

// GET request
const data = await apiClient.get('/events');

// POST request
const result = await apiClient.post('/events', { name: 'Event' });

// Error handling
try {
  await apiClient.get('/events');
} catch (error) {
  logger.error('API call failed', error);
}
```

## 💾 Storage Service Usage

```typescript
import { storage } from '@/services/storage';

// Set item
storage.set('key', { data: 'value' }, { ttl: 3600000 }); // 1 hour TTL

// Get item
const value = storage.get('key', defaultValue);

// Remove item
storage.remove('key');

// Clear all
storage.clear();
```

## 🤝 Contributing

1. Create a feature branch
2. Run `npm run health-check` before committing
3. Ensure TypeScript compilation passes
4. Write tests for new features
5. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details

## 🆘 Troubleshooting

### Build fails with TypeScript errors
```bash
npm run type-check  # Check for type errors
npm run lint:fix    # Fix linting issues
```

### Environment variables not loading
- Ensure `.env` file exists in root directory
- Check variable names match `VITE_` prefix
- Restart dev server after changing .env
- Use `console.log(import.meta.env)` to debug

### Port 8080 already in use
```bash
# Vite will automatically try the next port
# Or specify a custom port
vite --port 3000
```

## 📞 Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with details
3. Include environment and reproduction steps

---

**Built with ❤️ for festival management**
