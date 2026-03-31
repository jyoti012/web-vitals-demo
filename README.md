# Core Web Vitals Demo - Before & After Optimization

## Overview
This demo shows common performance issues and their fixes for Core Web Vitals.

## Setup (5 minutes)

```bash
# Create React app with Vite (faster than CRA)
npm create vite@latest web-vitals-demo -- --template react
cd web-vitals-demo
npm install

# Install performance measurement tools
npm install web-vitals
npm install --save-dev vite-plugin-compression

# Install a few dependencies for demo
npm install react-lazy-load-image-component
```

## Project Structure

```
web-vitals-demo/
├── src/
│   ├── components/
│   │   ├── BadExample.jsx          # Shows poor performance patterns
│   │   ├── GoodExample.jsx         # Shows optimized patterns
│   │   ├── ImageGallery.jsx        # Lazy loading demo
│   │   └── HeavyComponent.jsx      # Code splitting demo
│   ├── utils/
│   │   └── reportWebVitals.js      # Measure Core Web Vitals
│   ├── App.jsx
│   └── main.jsx
├── public/
│   └── images/                     # Sample images for testing
└── vite.config.js                  # Build optimization config
```

## What You'll Learn

1. **LCP Optimization**
   - Image optimization (lazy loading, proper sizing)
   - Critical CSS inlining
   - Resource preloading

2. **INP Optimization**
   - Code splitting with React.lazy
   - Debouncing user inputs
   - Long task breaking

3. **CLS Optimization**
   - Reserved space for images
   - Skeleton loaders
   - Font loading strategies

## Running the Demo

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Measuring Performance

1. Open Chrome DevTools → Lighthouse
2. Run audit for Performance
3. Check Core Web Vitals scores before/after optimization
