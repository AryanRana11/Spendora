# SPENDORA Deployment Guide

## Quick Deploy Options

### Option 1: Netlify (Recommended)
1. **Build the app:**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=build
   ```

3. **Or drag & drop to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Drag the `build` folder to deploy

### Option 2: Vercel
1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

### Option 3: GitHub Pages
1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts:**
   ```json
   "homepage": "https://yourusername.github.io/spendora",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Environment Variables for Production

Create a `.env` file with:
```bash
REACT_APP_APP_NAME=SPENDORA
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
```

## Performance Optimizations Included

- ✅ PWA support with service worker
- ✅ Offline functionality
- ✅ Performance monitoring hooks
- ✅ Image optimization utilities
- ✅ Debounced search inputs
- ✅ Lazy loading components
- ✅ Optimized local storage

## Post-Deployment Checklist

- [ ] Test all routes work correctly
- [ ] Verify PWA installation prompt
- [ ] Check offline functionality
- [ ] Test on mobile devices
- [ ] Validate Feature Validator page
- [ ] Confirm AI coach responses
- [ ] Test file upload flow

## Hackathon Demo Features

1. **Feature Validator** - `/feature-validator`
   - Validates all core functionalities
   - Generates downloadable report
   - Perfect for demo validation

2. **AI Coach Demo** - Available on all authenticated pages
   - Click the emerald coach bubble
   - Ask questions about finances
   - Shows AI integration capabilities

3. **Complete User Flow:**
   - Landing → Sign Up → Upload Files → Set Budget → View Dashboard → Get AI Advice

## Support

For deployment issues, contact Team ParaX:
- Email: team.parax@example.com
- The app includes comprehensive error handling and fallbacks
