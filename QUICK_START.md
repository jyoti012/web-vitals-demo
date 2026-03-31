# ⚡ Core Web Vitals Demo - Quick Start

## 🚀 Setup (5 minutes)

### Prerequisites
- Node.js 16+ installed
- Code editor (VS Code recommended)

### Installation

```bash
# 1. Navigate to the demo folder
cd web-vitals-demo

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser (usually http://localhost:5173)
```

---

## 📊 What You'll See

### Two Tabs:
1. **✅ Optimized Example** - Shows best practices
2. **❌ Unoptimized Example** - Shows common mistakes

### In Each Tab:
- Image gallery with search
- Performance issues highlighted
- Real-time Web Vitals in console

---

## 🎯 Learning Path (2-3 hours)

### Phase 1: Understand (30 min)
1. Read README.md
2. Read LEARNING_GUIDE.md sections 1-2
3. Watch one video from resources

### Phase 2: Practice (1.5 hours)
1. Run both examples
2. Measure with Lighthouse
3. Compare scores
4. Study the code differences
5. Complete exercises in LEARNING_GUIDE.md

### Phase 3: Master (30 min)
1. Practice explaining optimizations out loud
2. Review talking points
3. Prepare to demo if asked

---

## 🎤 Interview Preparation

### If Asked About Performance:
1. Mention you built a hands-on demo
2. Offer to screen share (if virtual interview)
3. Walk through the before/after comparison
4. Reference specific metrics from your resume

### Key Points to Emphasize:
- ✅ Systematic approach (measure, optimize, monitor)
- ✅ Specific metrics (LCP, INP, CLS)
- ✅ Real-world experience (28% improvement at Ajackus)
- ✅ Tools proficiency (Lighthouse, DevTools, web-vitals)

---

## 📝 Cheat Sheet

### Core Web Vitals Targets
| Metric | Target | Measures |
|--------|--------|----------|
| LCP | < 2.5s | Loading performance |
| INP | < 200ms | Interactivity |
| CLS | < 0.1 | Visual stability |

### Quick Fixes
- **Slow LCP?** → Lazy load images, optimize sizes
- **High INP?** → Debounce inputs, code split
- **Bad CLS?** → Reserve space, set dimensions

---

## ⚙️ Advanced (Optional)

### Build for Production
```bash
npm run build
npm run preview
```

### Measure Production Build
1. Run `npm run preview`
2. Open Lighthouse in incognito mode
3. Compare with dev scores

---

## 🎁 Files Included

```
web-vitals-demo/
├── README.md                    # Project overview
├── LEARNING_GUIDE.md            # Detailed exercises & talking points
├── package.json                 # Dependencies
├── vite.config.js              # Build optimization config
└── src/
    ├── components/
    │   ├── BadExample.jsx       # ❌ Anti-patterns
    │   └── GoodExample.jsx      # ✅ Best practices
    ├── utils/
    │   └── reportWebVitals.js   # Measurement
    ├── App.jsx                  # Main app
    └── main.jsx                 # Entry point
```

---

## 💡 Pro Tips

1. **Practice Out Loud** - Explaining is different from understanding
2. **Use Real Metrics** - Reference your 28% improvement from resume
3. **Show, Don't Tell** - Demo is more convincing than words
4. **Connect to Sonatus** - Real-time vehicle data = performance critical
5. **Stay Confident** - You have 8+ years experience, this demo just showcases it

---

## ⏰ Timeline for Thursday

**Evening (2 hours):**
- 18:00-18:30: Setup and first run
- 18:30-19:30: Complete exercises
- 19:30-20:00: Practice explaining

**Friday Morning (30 min):**
- Quick review of talking points
- One practice run-through

---

## 🆘 Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Build failing?**
```bash
rm -rf node_modules
npm install
```

**Images not loading?**
- This is expected - using Picsum (random images API)
- The demo works the same way, showing lazy loading behavior

---

## ✅ You're Ready When:

- [ ] You can explain LCP, INP, CLS without looking
- [ ] You've run both examples and seen the difference
- [ ] You can walk through 2-3 optimizations
- [ ] You've practiced talking points out loud
- [ ] You can connect this to your resume achievements

**Remember:** This demo proves you don't just know theory - you can implement and measure performance optimizations. That's exactly what Sonatus needs for a Senior Frontend role!

Good luck! 🚀
