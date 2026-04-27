# Architecture Documentation

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Client Layer                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │  React Components (UI Layer)                     │ │
│ │  ├── Pages (Admin, Attendance, Complaints...)   │ │
│ │  ├── Components (Navbar, Layout, Cards...)      │ │
│ │  └── Hooks (useEventStatuses, useMobile...)     │ │
│ └──────────────────────────────────────────────────┘ │
│                        ↓                              │
│ ┌──────────────────────────────────────────────────┐ │
│ │  Business Logic Layer                            │ │
│ │  ├── Services (API Client, Storage)             │ │
│ │  ├── Contexts (Theme, FestMode)                 │ │
│ │  └── Utils (Logger, Validator, Error Handler)   │ │
│ └──────────────────────────────────────────────────┘ │
│                        ↓                              │
│ ┌──────────────────────────────────────────────────┐ │
│ │  Configuration Layer                             │ │
│ │  ├── Environment Variables (env.ts)             │ │
│ │  ├── Type Definitions (types/index.ts)          │ │
│ │  └── App Initialization (lib/init.ts)           │ │
│ └──────────────────────────────────────────────────┘ │
│                        ↓                              │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│              Backend/External Services               │
│  ├── REST API (config.apiUrl)                       │
│  ├── Supabase (optional)                            │
│  └── External Services (Analytics, Error Tracking)  │
└─────────────────────────────────────────────────────┘
```

### Folder Structure

```
src/
├── config/
│   └── env.ts                          # Environment configuration
│
├── services/
│   ├── api-client.ts                   # HTTP client with retry logic
│   └── storage.ts                      # localStorage management
│
├── utils/
│   ├── logger.ts                       # Structured logging
│   ├── error-handler.ts                # Error handling system
│   ├── validator.ts                    # Input validation
│   └── utils.ts                        # General utilities
│
├── types/
│   └── index.ts                        # TypeScript interfaces
│
├── lib/
│   └── init.ts                         # App initialization
│
├── contexts/
│   ├── ThemeContext.tsx                # Theme management
│   └── FestModeContext.tsx             # Festival mode state
│
├── hooks/
│   ├── useEventStatuses.ts             # Event status hook
│   └── use-mobile.tsx                  # Mobile detection hook
│
├── components/
│   ├── ui/                             # Shadcn UI components
│   ├── Layout.tsx                      # Main layout wrapper
│   └── Navbar.tsx                      # Navigation bar
│
├── pages/
│   ├── Admin.tsx                       # Admin dashboard
│   ├── Attendance.tsx                  # Attendance tracking
│   ├── Complaints.tsx                  # Complaint box
│   ├── Index.tsx                       # Home page
│   ├── Register.tsx                    # Registration
│   ├── PollPage.tsx                    # Polls
│   ├── QrPass.tsx                      # QR pass
│   └── Scanner.tsx                     # QR scanner
│
├── data/
│   └── festData.ts                     # Static data
│
├── App.tsx                             # Root component
└── main.tsx                            # Entry point
```

## Data Flow

### 1. Page Load Sequence

```
main.tsx
  ↓
initializeApp()
  ├── Validate environment
  ├── Setup error handlers
  ├── Configure logger
  └── Initialize analytics (optional)
  ↓
<App />
  ├── Initialize contexts (Theme, FestMode)
  ├── Setup React Query
  ├── Mount Navbar
  ├── Render routes
  └── Mount Toaster
  ↓
Page Component
  ├── Load data (useQuery)
  ├── Render UI
  └── Setup event handlers
```

### 2. API Call Sequence

```
Component
  ↓
apiClient.get('/endpoint')
  ├── Build URL (baseUrl + endpoint)
  ├── Setup request timeout
  ├── Send fetch request
  ├── Handle response
  │  ├── Success → return data
  │  └── Error → handleError()
  ├── Retry on network errors
  ├── Log request/response
  └── Return result
  ↓
Component
  ├── Update state
  ├── Show toast notification
  └── Re-render
```

### 3. Error Handling Flow

```
Error Thrown
  ↓
try-catch block
  ├── If handled → throw specific error
  └── If unexpected → handleError()
  ↓
handleError()
  ├── Check error type
  ├── Wrap in AppError
  ├── Log with logger.error()
  └── Return AppError
  ↓
Component
  ├── Show user-friendly message
  ├── Log to error tracking (production)
  └── Optionally retry
```

### 4. Storage Access Pattern

```
Component
  ↓
storage.set('key', data, { ttl: 3600000 })
  ├── Serialize data
  ├── Add timestamp
  ├── Add TTL info
  ├── Write to localStorage
  └── Return success
  ↓
Component (later)
  ↓
storage.get('key', defaultValue)
  ├── Read from localStorage
  ├── Deserialize data
  ├── Check if expired
  │  ├── If expired → remove & return default
  │  └── If valid → return data
  └── Return result
```

## State Management

### Global State (Contexts)

```
ThemeContext
├── theme: 'light' | 'dark'
├── toggle(): void
└── Used by: All components

FestModeContext
├── mode: 'pre-fest' | 'live'
├── isLive: boolean
├── toggle(): void
└── Used by: Pages, Navbar, Filters
```

### Local State (Component)

```
Component
├── useState() - UI state
├── useQuery() - API data
├── useLocalStorage() - Persisted state
└── useCallback() - Memoized handlers
```

### Client Cache (Storage Service)

```
storage
├── complaints[] - Complaint data
├── attendance[] - Attendance records
├── user-prefs - User preferences
└── api:endpoint - API response cache
```

## Service Layer

### API Client

```
apiClient
├── get<T>(endpoint) - GET request
├── post<T>(endpoint, body) - POST request
├── put<T>(endpoint, body) - PUT request
├── delete<T>(endpoint) - DELETE request
├── patch<T>(endpoint, body) - PATCH request
├── setDefaultTimeout(ms) - Configure timeout
└── setDefaultRetries(count) - Configure retry
```

### Storage Service

```
storage
├── set<T>(key, value, options?) - Write
├── get<T>(key, defaultValue?) - Read
├── remove(key) - Delete
├── clear() - Clear all
├── has(key) - Check exists
├── getAll() - Get all items
└── setPrefix(prefix) - Configure
```

## Utility Layer

### Logger

```
logger
├── debug(message, data?) - Debug level
├── info(message, data?) - Info level
├── warn(message, data?) - Warn level
├── error(message, error?, data?) - Error level
├── setLevel(level) - Configure level
└── Colors: Debug (purple), Info (blue), Warn (amber), Error (red)
```

### Error Handler

```
Error Classes
├── AppError - Base error
├── ValidationError - Input errors
├── NotFoundError - 404 errors
├── UnauthorizedError - 401 errors
├── ForbiddenError - 403 errors
└── ConflictError - 409 errors

Functions
├── handleError(error) - Convert to AppError
└── asyncHandler(fn) - Wrap async function
```

### Validator

```
validator
├── isEmail(email) - Email validation
├── isUrl(url) - URL validation
├── isPhone(phone) - Phone validation
├── isStrongPassword(pwd) - Password check
├── isLengthValid(str, min, max) - Length check
├── isRequired(value) - Required check
├── isInRange(num, min, max) - Range check
├── isEnum(val, enum) - Enum check
├── isValidDate(date) - Date check
├── isValidCreditCard(card) - Card validation
└── validate(data, schema) - Batch validation
```

## Configuration

### Environment Variables (vite.config.ts)

```
VITE_APP_NAME - Application name
VITE_APP_VERSION - Application version
VITE_ENV - Environment (development/staging/production)
VITE_API_URL - API base URL
VITE_SUPABASE_URL - Supabase project URL
VITE_SUPABASE_ANON_KEY - Supabase anonymous key
VITE_LOG_LEVEL - Logging level (debug/info/warn/error)
VITE_ENABLE_ANALYTICS - Enable analytics tracking
VITE_ENABLE_ERROR_TRACKING - Enable error tracking
```

### Build Configuration (vite.config.ts)

```
Development Mode
├── HMR enabled
├── Source maps enabled
├── Component tagging enabled
└── Full debugging

Production Mode
├── Code splitting
│  ├── react-vendor.js
│  ├── ui-vendor.js
│  ├── chart-vendor.js
│  └── utils-vendor.js
├── Minification (Terser)
├── Tree shaking
├── Source maps hidden
├── Console removal
└── Bundle analysis
```

## Type System

### Core Types

```
ApiResponse<T>
├── success: boolean
├── data?: T
├── error?: string
└── statusCode: number

Event
├── id: string
├── name: string
├── date: string
├── time: string
├── location: string
├── status: 'upcoming' | 'live' | 'completed'
└── participants: number

Complaint
├── id: string
├── name: string
├── email: string
├── message: string
├── timestamp: string
└── status: 'pending' | 'resolved'

AttendanceRecord
├── id: string
├── name: string
├── email: string
├── scanTime: string
└── status: 'present' | 'absent' | 'late'
```

## Performance Considerations

### Code Splitting Strategy

```
Initial Load (index.html + main chunk)
  ↓
Lazy Load Pages
├── Admin.tsx - Loaded when accessed
├── Attendance.tsx - Loaded when accessed
├── Complaints.tsx - Loaded when accessed
└── Others - Loaded on demand

Vendor Chunks (Cached Long-term)
├── react-vendor.js - React, React DOM, routing
├── ui-vendor.js - Radix UI components
├── chart-vendor.js - Recharts
└── utils-vendor.js - Tanstack Query, Zod, etc.
```

### Caching Strategy

```
Browser Cache
├── Vendor chunks (30 days)
├── App chunks (7 days)
└── HTML (no-cache)

API Cache
├── Events (5 minutes)
├── Complaints (real-time)
└── Attendance (real-time)

Local Storage Cache
├── User preferences (24 hours)
├── Complaints (persistent)
└── Attendance (persistent)
```

## Security Architecture

### Data Protection

```
Environment Variables
├── Never committed to Git
├── Stored in .env (local) and platform secrets (prod)
├── Accessed via config.ts
└── Validated on startup

Input Validation
├── Client-side (validator.ts)
├── All forms validated before submission
├── API errors handled gracefully
└── Sensitive errors not shown to users

Error Handling
├── Sensitive info hidden in production
├── Stack traces only shown in development
├── Error tracking in production
└── User-friendly error messages
```

## Deployment Architecture

### Build Process

```
npm run build
  ├── TypeScript compilation
  ├── Code splitting
  ├── Asset optimization
  ├── Minification
  ├── Bundle analysis
  └── Output: dist/

dist/
├── index.html - Entry point (no-cache)
├── assets/
│  ├── main-*.js - App code
│  ├── react-vendor-*.js - React code
│  ├── ui-vendor-*.js - UI components
│  ├── chunk-*.js - Route chunks
│  └── style-*.css - Compiled styles
└── robots.txt
```

### Deployment Flow

```
Git Push
  ↓
GitHub Actions (CI/CD)
  ├── Install dependencies
  ├── Type check
  ├── Lint
  ├── Test
  └── Build
  ↓
Upload to CDN/Hosting
  ├── dist/ → Static hosting
  └── Cache headers configured
  ↓
Smoke Tests
  ├── Check deployment
  ├── Verify functionality
  └── Monitor errors
```

## Monitoring & Observability

### Logging Levels

```
debug - Detailed debugging info (development only)
info - General information (startup, user actions)
warn - Warning messages (deprecated APIs, slow requests)
error - Error messages (failures, exceptions)
```

### Error Tracking Points

```
1. Global unhandled promise rejections
2. Global uncaught errors
3. API errors (apiClient catches)
4. Validation errors (validator returns)
5. Component errors (error boundary catches)
```

### Performance Monitoring

```
1. Lighthouse audits (automated)
2. Bundle size analysis
3. API request timing
4. Component render times
5. User interaction latency
```

---

**Last Updated**: April 2026  
**Version**: 1.0.0
