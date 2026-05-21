# Deployment Guide

This document provides instructions for deploying the Billing Checkout UI to various platforms.

---

## Local Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/billing-checkout.git
cd billing-checkout

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

---

## Production Build

### Build Optimization
```bash
# Create optimized production build
npm run build
```

This generates a `build/` folder with:
- Minified JavaScript files
- Optimized CSS
- Static assets
- HTML file ready for deployment

### Build Performance
- Bundle size: Optimized with Code Splitting
- Image optimization: Static assets are optimized
- Caching: Hash-based filenames for long-term caching

---

## Deployment Platforms

### 1. GitHub Pages

**Advantages**:
- Free hosting
- Automatic deployment from GitHub
- Easy setup

**Setup**:
```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json:
"homepage": "https://YOUR_USERNAME.github.io/billing-checkout",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

**Access**: `https://YOUR_USERNAME.github.io/billing-checkout`

---

### 2. Vercel

**Advantages**:
- Zero-config deployment
- Automatic deployments on Git push
- Free tier available

**Setup**:
```bash
# Install Vercel CLI
npm install -g vercel

# Login and deploy
vercel login
vercel

# Or connect GitHub
# Visit vercel.com, connect GitHub, and select your repository
```

**Access**: Auto-generated URL (e.g., `billing-checkout-xyz.vercel.app`)

---

### 3. Netlify

**Advantages**:
- Continuous deployment
- Custom domain support
- Free tier available

**Setup via Web**:
1. Go to [netlify.com](https://netlify.com)
2. Connect your GitHub account
3. Select your repository
4. Set build command: `npm run build`
5. Set publish directory: `build`
6. Deploy

**Setup via CLI**:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=build
```

---

### 4. AWS S3 + CloudFront

**Setup**:
```bash
# Build the app
npm run build

# Configure AWS CLI
aws configure

# Create S3 bucket
aws s3 mb s3://billing-checkout-app

# Upload files
aws s3 sync build/ s3://billing-checkout-app --delete

# Create CloudFront distribution (via AWS Console)
# Point domain to CloudFront distribution
```

---

### 5. Docker Deployment

**Dockerfile**:
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Build and Run**:
```bash
# Build Docker image
docker build -t billing-checkout .

# Run container
docker run -p 80:80 billing-checkout
```

---

## Environment Configuration

### Environment Variables

Create `.env` file (in development only):
```
REACT_APP_API_URL=https://api.example.com
REACT_APP_PAYMENT_KEY=your_payment_key
REACT_APP_ENVIRONMENT=production
```

### Using Environment Variables
```javascript
// In components
const apiUrl = process.env.REACT_APP_API_URL;
```

**Note**: Environment variables must start with `REACT_APP_` to be accessible in the browser.

---

## Performance Optimization

### Code Splitting
```javascript
// Lazy load components
const OrderSummary = React.lazy(() => import('./components/OrderSummary'));

// Use Suspense
<Suspense fallback={<Loading />}>
  <OrderSummary />
</Suspense>
```

### Bundle Analysis
```bash
# Install bundle analyzer
npm install --save-dev @craco/craco source-map-explorer

# Analyze bundle
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

### Image Optimization
- Use WebP format for images
- Compress images before deployment
- Use CDN for asset delivery

---

## SEO Optimization

### Meta Tags
Add to `public/index.html`:
```html
<meta name="description" content="Billing checkout UI - React application">
<meta name="keywords" content="billing, checkout, react">
<meta property="og:title" content="Billing Checkout UI">
<meta property="og:description" content="Pixel-perfect billing checkout interface">
```

---

## Monitoring & Analytics

### Error Tracking
Consider using services like:
- Sentry (error tracking)
- LogRocket (session replay)
- Bugsnag (error management)

### Analytics
```javascript
// Google Analytics
npm install react-ga

// Mixpanel, Amplitude, etc.
npm install mixpanel-browser
```

---

## SSL/TLS Certificates

For production domains:
- Use HTTPS (automatic on Vercel, Netlify)
- Get free certificates from Let's Encrypt
- Update domain records to point to hosting platform

---

## Checklist Before Deployment

- [ ] All components tested locally
- [ ] Build completes without errors
- [ ] No console errors/warnings
- [ ] Responsive design verified on mobile
- [ ] Forms tested with sample data
- [ ] Performance metrics acceptable
- [ ] SEO meta tags added
- [ ] Privacy policy added (if handling user data)
- [ ] Error handling implemented
- [ ] Loading states added

---

## Troubleshooting

### Build Issues
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Deployment Issues
- Check build logs on deployment platform
- Verify environment variables
- Check file permissions
- Review browser console for errors

### Performance Issues
- Analyze bundle size
- Enable compression
- Use CDN for static assets
- Implement lazy loading

---

## Scaling Considerations

- **Traffic**: Most platforms auto-scale
- **Database**: Add backend API layer
- **Caching**: Implement Redis/CDN caching
- **Load Testing**: Use tools like Apache JMeter

---

## Quick Deployment Commands

| Platform | Command |
|----------|---------|
| GitHub Pages | `npm run deploy` |
| Vercel | `vercel` |
| Netlify | `netlify deploy --prod --dir=build` |
| Docker | `docker build . && docker run -p 80:80 billing-checkout` |

---

**Last Updated**: May 21, 2026
