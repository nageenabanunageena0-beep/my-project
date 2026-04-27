# Deployment Guide - FestOS

Complete guide to deploy FestOS to production environments.

## Pre-Deployment Checklist

- [ ] All tests passing: `npm run test`
- [ ] Type checking passes: `npm run type-check`
- [ ] Linting passes: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] Environment variables defined
- [ ] Security review completed
- [ ] Performance optimizations applied
- [ ] Documentation updated

## Environment Setup

### Development Environment

```bash
# .env.local
VITE_ENV=development
VITE_API_URL=http://localhost:3000/api
VITE_LOG_LEVEL=debug
VITE_ENABLE_ERROR_TRACKING=false
VITE_ENABLE_ANALYTICS=false
```

### Staging Environment

```bash
# .env.staging
VITE_ENV=staging
VITE_API_URL=https://staging-api.example.com
VITE_LOG_LEVEL=info
VITE_ENABLE_ERROR_TRACKING=true
VITE_ENABLE_ANALYTICS=false
```

### Production Environment

```bash
# .env.production
VITE_ENV=production
VITE_API_URL=https://api.example.com
VITE_LOG_LEVEL=warn
VITE_ENABLE_ERROR_TRACKING=true
VITE_ENABLE_ANALYTICS=true
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Deployment Platforms

### Render.com

#### Step 1: Create Web Service
1. Connect GitHub repository
2. Select `friendly-hello-main` directory
3. Configure build and start commands

#### Step 2: Configure Environment
```
Build Command: npm install && npm run build
Start Command: npm run preview:prod
```

#### Step 3: Set Environment Variables
Add in Render dashboard:
- `VITE_ENV=production`
- `VITE_API_URL=https://your-api.example.com`
- `VITE_SUPABASE_URL=your-supabase-url`
- `VITE_SUPABASE_ANON_KEY=your-key`
- All other VITE_ variables

#### Step 4: Deploy
Click "Deploy" and monitor build logs.

### Vercel

#### Step 1: Import Project
1. Go to vercel.com
2. Click "Add New" → "Project"
3. Select GitHub repository

#### Step 2: Configure
```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

#### Step 3: Environment Variables
Add all `VITE_*` variables in project settings

#### Step 4: Deploy
Click "Deploy" to start deployment

### Netlify

#### Step 1: Connect Repository
1. Click "New site from Git"
2. Select repository

#### Step 2: Build Settings
```
Build Command: npm run build
Publish Directory: dist
```

#### Step 3: Environment Variables
Add in Site Settings → Build & Deploy → Environment

#### Step 4: Deploy
Netlify automatically deploys on push to main

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Type check
        run: npm run type-check
      
      - name: Lint
        run: npm run lint
      
      - name: Test
        run: npm run test
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        if: github.ref == 'refs/heads/main'
        run: npm run build
        env:
          VITE_ENV: production
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
```

## Performance Optimization

### Bundle Analysis

```bash
npm run build:analyze
```

Reviews the bundle size and identifies optimization opportunities.

### Code Splitting

The vite config automatically splits bundles:
- `react-vendor.js` - React and routing
- `ui-vendor.js` - Radix UI components
- `chart-vendor.js` - Chart libraries
- `utils-vendor.js` - Utility libraries

### Caching Strategy

- Vendor chunks: Long cache (30 days)
- App chunks: Medium cache (7 days)
- Index HTML: No cache (must validate)

## Security Checklist

### HTTP Headers

Configure server to return:

```
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### HTTPS

- [ ] SSL/TLS certificate installed
- [ ] Automatic HTTP → HTTPS redirect
- [ ] HSTS header enabled (max-age=31536000)

### Environment Variables

- [ ] No secrets in code
- [ ] .env files in .gitignore
- [ ] Secrets stored in platform (not in Git)
- [ ] Environment variables validated on startup

### API Security

- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation required
- [ ] Authentication enabled
- [ ] API keys rotated regularly

## Monitoring & Observability

### Application Monitoring

1. **Error Tracking**
   - Set `VITE_ENABLE_ERROR_TRACKING=true`
   - Configure error service (Sentry, LogRocket, etc.)

2. **Analytics**
   - Set `VITE_ENABLE_ANALYTICS=true`
   - Configure analytics service (Google Analytics, Mixpanel, etc.)

3. **Logging**
   - Set `VITE_LOG_LEVEL=warn` in production
   - Monitor logs in platform dashboard

### Health Checks

```bash
# Render
GET https://your-app.onrender.com/health

# Vercel/Netlify
Check deployment status in dashboard
```

## Rollback Procedure

### Render

1. Go to your service in Render
2. Click "Deployments"
3. Find previous successful deployment
4. Click "Redeploy"

### Vercel

1. Go to "Deployments"
2. Find previous successful deployment
3. Click "Promote to Production"

### Netlify

1. Go to "Deploy history"
2. Find previous successful deployment
3. Click "Restore"

## Post-Deployment

### Verification

1. [ ] Application loads without errors
2. [ ] All pages accessible
3. [ ] API endpoints working
4. [ ] Authentication working
5. [ ] Database connections active
6. [ ] Analytics tracking working
7. [ ] Error tracking working

### Monitoring

```bash
# Monitor logs
tail -f /var/log/app.log

# Check error rate
curl https://api.example.com/health

# Monitor performance
# Use Render/Vercel/Netlify built-in monitoring
```

## Troubleshooting

### Build Failures

```bash
# Clear cache and rebuild
npm cache clean --force
rm -rf node_modules dist
npm install
npm run build
```

### Environment Variable Issues

1. Verify all required `VITE_` variables are set
2. Restart application after changing variables
3. Check variable names match exactly
4. Use `console.log(import.meta.env)` to debug

### Performance Issues

```bash
# Analyze bundle
npm run build:analyze

# Check for:
# - Large dependencies
# - Duplicate code
# - Unoptimized assets
```

### Security Issues

1. Update dependencies: `npm update`
2. Audit packages: `npm audit fix`
3. Review security headers
4. Check CORS configuration

## Maintenance

### Regular Tasks

- [ ] Monthly: Update dependencies (`npm update`)
- [ ] Monthly: Security audit (`npm audit`)
- [ ] Weekly: Check error tracking dashboard
- [ ] Weekly: Monitor analytics
- [ ] Daily: Check application logs

### Update Procedure

```bash
# Test updates locally first
npm install
npm run build
npm run health-check

# If successful, deploy to staging
# Test thoroughly in staging
# Deploy to production
```

## Support

For deployment issues:
1. Check platform-specific docs
2. Review application logs
3. Check error tracking service
4. Contact platform support

---

**Last Updated**: 2024  
**Version**: 1.0.0
