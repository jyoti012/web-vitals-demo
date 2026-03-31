// src/utils/reportWebVitals.js
import { onCLS, onINP, onLCP } from 'web-vitals';

export function reportWebVitals(onPerfEntry) {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    onCLS(onPerfEntry);
    onINP(onPerfEntry);
    onLCP(onPerfEntry);
  }
}

// Log to console for demo purposes
export function logWebVitals() {
  const vitals = [];
  
  onLCP((metric) => {
    console.log('🎨 LCP (Largest Contentful Paint):', metric.value, 'ms');
    console.log('Target: < 2500ms', metric.value < 2500 ? '✅ GOOD' : '❌ NEEDS WORK');
    vitals.push({ name: 'LCP', value: metric.value, rating: metric.rating });
  });

  onINP((metric) => {
    console.log('⚡ INP (Interaction to Next Paint):', metric.value, 'ms');
    console.log('Target: < 200ms', metric.value < 200 ? '✅ GOOD' : '❌ NEEDS WORK');
    vitals.push({ name: 'INP', value: metric.value, rating: metric.rating });
  });

  onCLS((metric) => {
    console.log('📐 CLS (Cumulative Layout Shift):', metric.value);
    console.log('Target: < 0.1', metric.value < 0.1 ? '✅ GOOD' : '❌ NEEDS WORK');
    vitals.push({ name: 'CLS', value: metric.value, rating: metric.rating });
  });

  return vitals;
}
