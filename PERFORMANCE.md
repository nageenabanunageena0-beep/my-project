# Performance Optimization Guide

Best practices and optimization techniques for FestOS production performance.

## Core Web Vitals Target

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

## Code Optimization

### 1. Code Splitting

The vite config automatically splits code into chunks:

```typescript
// Large components loaded lazily
const AdminDashboard = lazy(() => import('./pages/Admin'));
const ComplaintsPage = lazy(() => import('./pages/Complaints'));
```

Usage in routes:

```typescript
<Suspense fallback={<LoadingSpinner />}>
  <Route path="/admin" element={<AdminDashboard />} />
</Suspense>
```

### 2. Tree Shaking

Remove unused code during build:

```typescript
// ✅ Good - Tree shakeable
import { logger } from '@/utils/logger';

// ❌ Avoid - Not tree shakeable
import * as logger from '@/utils/logger';
```

### 3. Minification

Production builds automatically minify:
- JavaScript (Terser)
- CSS (PostCSS)
- HTML

### 4. Remove Console Logs

In production builds, console statements are automatically removed:

```typescript
// Removed in production
console.log('Debug info'); // Stripped
logger.debug('Debug info'); // Kept

console.error('Error'); // Stripped
logger.error('Error'); // Kept
```

## Bundle Analysis

### Analyze Bundle Size

```bash
npm run build:analyze
```

Opens interactive visualization showing:
- Bundle composition
- Module sizes
- Duplicated code

### Optimization Targets

Look for:
- Large dependencies (> 100KB)
- Duplicate modules
- Unused code
- Heavy assets

### Dependency Optimization

```bash
# Check for unused dependencies
npm audit

# Update dependencies
npm update

# Check bundle impact
npm run build:analyze
```

## Runtime Performance

### 1. React Optimization

#### Memoization

```typescript
// Prevent unnecessary re-renders
const MemoComponent = memo(Component, (prevProps, nextProps) => {
  return prevProps.id === nextProps.id;
});
```

#### useCallback

```typescript
const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies]);
```

#### useMemo

```typescript
const expensiveValue = useMemo(() => {
  return complexCalculation(data);
}, [data]);
```

### 2. Query Optimization

Using React Query for efficient data fetching:

```typescript
const { data } = useQuery({
  queryKey: ['events'],
  queryFn: () => apiClient.get('/events'),
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 10 * 60 * 1000, // 10 minutes
});
```

### 3. Rendering Optimization

#### Virtual Scrolling

For large lists:

```typescript
// Use virtualization library for large lists
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={attendanceList.length}
  itemSize={50}
>
  {Row}
</FixedSizeList>
```

#### Pagination

```typescript
// Load data in chunks
const page = useState(1);
const { data } = useQuery({
  queryKey: ['events', page],
  queryFn: () => apiClient.get(`/events?page=${page}`),
});
```

## Asset Optimization

### 1. Image Optimization

```typescript
// Use next-gen formats
<picture>
  <source srcSet="image.webp" type="image/webp" />
  <source srcSet="image.jpg" type="image/jpeg" />
  <img src="image.jpg" alt="Description" loading="lazy" />
</picture>
```

### 2. Font Optimization

In `index.css`:

```css
/* Load fonts efficiently */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter.woff2') format('woff2');
  font-display: swap; /* Show fallback while loading */
}
```

### 3. CSS Optimization

Tailwind CSS is already optimized:
- Unused styles are purged
- CSS is minimized
- Critical CSS is prioritized

## Caching Strategy

### Browser Caching

```
// Vendor chunks: Long cache
dist/assets/react-vendor-abc123.js: Cache-Control: max-age=31536000

// App chunks: Medium cache
dist/assets/app-def456.js: Cache-Control: max-age=604800

// HTML: No cache
dist/index.html: Cache-Control: no-cache, no-store
```

### API Caching

```typescript
// Cache API responses
const { data } = useQuery({
  queryKey: ['events'],
  queryFn: () => apiClient.get('/events'),
  staleTime: 5 * 60 * 1000,
});
```

### Local Storage Caching

```typescript
// Store with TTL
storage.set('user-preferences', data, { 
  ttl: 24 * 60 * 60 * 1000 // 24 hours
});
```

## Network Optimization

### 1. Lazy Loading

```typescript
// Images
<img src="image.jpg" loading="lazy" alt="Description" />

// Components
const Component = lazy(() => import('./Component'));
```

### 2. Preloading

```typescript
// Preload critical resources
<link rel="preload" href="/fonts/inter.woff2" as="font" />
<link rel="preload" href="/style.css" as="style" />
```

### 3. Resource Hints

```typescript
// DNS prefetch
<link rel="dns-prefetch" href="https://api.example.com" />

// Preconnect
<link rel="preconnect" href="https://cdn.example.com" />

// Prefetch
<link rel="prefetch" href="/next-page.js" />
```

## Monitoring Performance

### Lighthouse

```bash
# Run Lighthouse audit
# In Chrome DevTools: Cmd+Shift+P → "Lighthouse"
# Target: 90+ score
```

### Web Vitals

```typescript
// Monitor Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);  // Cumulative Layout Shift
getFID(console.log);  // First Input Delay
getFCP(console.log);  // First Contentful Paint
getLCP(console.log);  // Largest Contentful Paint
getTTFB(console.log); // Time to First Byte
```

### Chrome DevTools

1. **Performance Tab**
   - Record runtime performance
   - Identify bottlenecks
   - Analyze flame graphs

2. **Network Tab**
   - Check asset sizes
   - Identify slow requests
   - Monitor bandwidth usage

3. **Lighthouse Tab**
   - Run full audits
   - Get recommendations
   - Track scores over time

## Database Query Optimization

### API Caching

```typescript
// Cache API responses at service layer
const cachedGet = (endpoint: string) => {
  const cached = storage.get(`api:${endpoint}`);
  if (cached) return Promise.resolve(cached);
  
  return apiClient.get(endpoint).then(data => {
    storage.set(`api:${endpoint}`, data, { ttl: 300000 });
    return data;
  });
};
```

### Batch Requests

```typescript
// Request multiple resources efficiently
Promise.all([
  apiClient.get('/events'),
  apiClient.get('/complaints'),
  apiClient.get('/attendance'),
]).then(([events, complaints, attendance]) => {
  // Process data
});
```

## Production Checklist

- [ ] Bundle size analyzed
- [ ] Code splitting implemented
- [ ] Images optimized
- [ ] Fonts optimized
- [ ] CSS purged
- [ ] JavaScript minified
- [ ] Source maps hidden
- [ ] Caching configured
- [ ] API responses cached
- [ ] Lazy loading implemented
- [ ] Error tracking enabled
- [ ] Performance monitoring enabled
- [ ] Lighthouse score > 90
- [ ] Core Web Vitals targets met
- [ ] Load testing completed

## Common Performance Issues

### Slow Initial Load

1. Check bundle size: `npm run build:analyze`
2. Enable code splitting
3. Optimize images
4. Preload critical resources
5. Cache static assets

### Slow Runtime Performance

1. Check for unnecessary re-renders
2. Implement React.memo and useMemo
3. Use useCallback for handlers
4. Optimize list rendering (virtualization)
5. Check for memory leaks

### Network Performance

1. Reduce API calls
2. Cache responses
3. Compress responses
4. Use CDN
5. Enable gzip compression

## Resources

- [Lighthouse Docs](https://developers.google.com/web/tools/lighthouse)
- [Web Vitals Guide](https://web.dev/vitals/)
- [React Performance](https://react.dev/reference/react/useMemo)
- [Vite Optimization](https://vitejs.dev/guide/ssr.html)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

**Key Principle**: Measure first, optimize second
