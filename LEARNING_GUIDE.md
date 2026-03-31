# Core Web Vitals - Complete Learning Guide

## Part 3: Hands-On Practice Exercises (45 minutes)

### Exercise 1: Measure the Bad Example (15 min)

**Steps:**
1. Run the demo: `npm run dev`
2. Navigate to "Unoptimized Example"
3. Open Chrome DevTools (F12)
4. Go to Lighthouse tab
5. Run Performance audit

**What to Observe:**
- LCP score (likely 3-5 seconds - RED)
- CLS score (likely > 0.1 - RED)  
- Performance score (likely 40-60 - RED)

**Open Performance tab and record:**
1. Click the Record button
2. Interact with the page (type in search)
3. Stop recording
4. Look for:
   - Long tasks (yellow/red bars)
   - Layout shifts (purple bars at bottom)
   - Large image loads

**Take Screenshots:** Save Lighthouse report for reference

---

### Exercise 2: Measure the Good Example (15 min)

**Steps:**
1. Switch to "Optimized Example"
2. Run Lighthouse again
3. Compare scores

**What to Observe:**
- LCP score (likely < 2.5 seconds - GREEN)
- CLS score (likely < 0.1 - GREEN)
- Performance score (likely 85-95 - GREEN)

**In the Console:**
You should see Web Vitals measurements:
```
🎨 LCP (Largest Contentful Paint): 1847 ms
Target: < 2500ms ✅ GOOD

⚡ INP (Interaction to Next Paint): 48 ms
Target: < 200ms ✅ GOOD

📐 CLS (Cumulative Layout Shift): 0.002
Target: < 0.1 ✅ GOOD
```

---

### Exercise 3: Code Analysis (15 min)

**Compare the Code Side-by-Side:**

Open both `BadExample.jsx` and `GoodExample.jsx`

**Key Differences to Note:**

1. **Image Loading:**
   - Bad: `<img src={item.image} />`
   - Good: `<LazyLoadImage>` with aspect ratio box

2. **Search Handling:**
   - Bad: Direct onChange with heavy sync operation
   - Good: Debounced with `useDebounce` hook + `useMemo`

3. **Data Rendering:**
   - Bad: All items rendered (even if 1000+)
   - Good: Pagination (only 12 items at a time)

4. **Layout Stability:**
   - Bad: No reserved space for images
   - Good: Aspect ratio box with paddingBottom: 75%

---

## Key Talking Points for Interview

### When Asked About Performance Optimization:

**"At my current role, I've implemented several Core Web Vitals optimizations..."**

**LCP Improvements:**
"For LCP optimization, I focus on three areas:
1. Image optimization - using lazy loading, WebP format, and proper sizing
2. Critical CSS inlining - to reduce render-blocking resources
3. Resource hints - preloading critical fonts and images

In this demo [gesture to screen], you can see the difference - the bad example loads all 20 images upfront (4-5s LCP), while the optimized version lazy-loads them as you scroll (< 2.5s LCP)."

**INP/FID Improvements:**
"For responsiveness, I implement debouncing for user inputs. In the bad example, the search runs a heavy operation on every keystroke, blocking the main thread. The good example debounces by 300ms and uses useMemo to avoid recalculating unnecessarily. This keeps INP under 200ms."

**CLS Improvements:**
"Layout shift is about reserving space. I use the aspect-ratio box pattern - setting a container with paddingBottom: 75% creates a 4:3 box. When the image loads, it fills that exact space without shifting content. You can see this in action if we compare both examples."

---

### When Asked About Real-World Implementation:

**Reference Your Resume:**
"At Ajackus, I led a performance initiative across 6+ applications where we:
- Reduced average page load time by 28%
- Improved LCP from 4.5s to 2.1s
- Reduced CLS to 0.08

The approach was systematic:
1. Audit with Lighthouse
2. Identify top issues (usually images and JS bundles)
3. Implement code splitting, lazy loading, and debouncing
4. Add performance budgets to CI/CD
5. Monitor with Real User Metrics"

---

### When Asked About Measurement Tools:

**Tools You Can Mention:**
1. **Lighthouse** - Initial audits and benchmarking
2. **Chrome DevTools Performance** - Detailed profiling
3. **WebPageTest** - Real-world testing across devices/networks
4. **web-vitals Library** - Real user monitoring in production
5. **Performance Observer API** - Custom metrics

**Show Knowledge:**
"I use the web-vitals library in production to track real user metrics. You can see it in my demo's `reportWebVitals.js` - it logs LCP, INP, and CLS to console. In production, I'd send these to an analytics service like Datadog or New Relic for monitoring."

---

## Quick Reference: Optimization Techniques

### LCP (< 2.5s)
✅ Lazy load images
✅ Use modern formats (WebP, AVIF)
✅ Preload critical resources
✅ Optimize server response time
✅ Code splitting
✅ Use CDN for static assets

### INP (< 200ms)
✅ Debounce user inputs
✅ Break up long tasks
✅ Use Web Workers for heavy computation
✅ Memoize expensive calculations
✅ Code splitting to reduce parse time

### CLS (< 0.1)
✅ Set width/height on images
✅ Reserve space with aspect-ratio
✅ Avoid inserting content above existing
✅ Use transform instead of top/left for animations
✅ Load fonts with font-display: swap

---

## Practice Responses

### Question: "How do you approach performance optimization?"

**Answer Structure:**
"I take a systematic approach:

1. **Measure First** - Use Lighthouse and Performance tab to identify bottlenecks
2. **Prioritize by Impact** - Focus on Core Web Vitals: LCP, INP, CLS
3. **Implement Fixes** - Based on the metric:
   - LCP: Image optimization, code splitting
   - INP: Debouncing, memoization
   - CLS: Reserved space, stable layouts
4. **Monitor Continuously** - Set up Real User Monitoring
5. **Prevent Regressions** - Add performance budgets to CI/CD

For example, in this demo I built [show screen], I demonstrated common issues and their fixes..."

---

### Question: "What's the difference between synthetic and real user monitoring?"

**Answer:**
"Synthetic monitoring (like Lighthouse) runs tests in controlled environments - great for development and CI/CD. But it doesn't capture real user experience across different devices and networks.

Real User Monitoring (RUM) collects metrics from actual users in production using the Performance API. I implement this with the web-vitals library - you can see it in my demo. In production, these metrics go to monitoring tools like Datadog, where we can segment by device, geography, and user cohorts.

Both are important: synthetic for catching issues early, RUM for understanding actual user experience."

---

## Final Prep

**Before Interview:**
1. ✅ Run the demo locally
2. ✅ Take screenshots of Lighthouse scores (bad vs good)
3. ✅ Be ready to screen share if asked
4. ✅ Review the code differences
5. ✅ Practice explaining 2-3 optimizations out loud

**During Interview:**
- If they ask about performance, mention you built a demo
- Offer to screen share if relevant
- Use specific metrics (LCP < 2.5s, not "faster")
- Reference your resume achievements (28% improvement, etc.)

**Time Investment:**
- Building demo: 1-1.5 hours
- Understanding concepts: 30 min  
- Practice talking through it: 30 min
- **Total: 2-3 hours**

---

## Additional Resources (Optional - if you have extra time)

**Read:**
- web.dev/vitals - Official Google guide (15 min)
- https://web.dev/optimize-lcp/ - LCP deep dive
- https://web.dev/optimize-inp/ - INP deep dive
- https://web.dev/optimize-cls/ - CLS deep dive

**Watch:**
- Chrome for Developers - Core Web Vitals playlist (YouTube, 30 min total)

**Practice:**
- Run Lighthouse on popular websites
- Identify their performance issues
- Think about how you'd fix them

**Remember:** You don't need to memorize everything. Understanding the concepts and having hands-on experience (like this demo) is what matters!
