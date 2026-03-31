// src/App.jsx
import { useState, lazy, Suspense } from 'react';
import './App.css';

// ✅ GOOD: Code splitting with React.lazy
const BadExample = lazy(() => import('./components/BadExample'));
const GoodExample = lazy(() => import('./components/GoodExample'));

function App() {
  const [activeTab, setActiveTab] = useState('good');

  return (
    <div className="App">
      <header style={{ 
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h1>⚡ Core Web Vitals Demo</h1>
        <p>Compare performance patterns - Bad vs Good</p>
      </header>

      <nav style={{ 
        display: 'flex', 
        gap: '10px', 
        justifyContent: 'center',
        marginBottom: '30px'
      }}>
        <button
          onClick={() => setActiveTab('good')}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: activeTab === 'good' ? '#27ae60' : '#ecf0f1',
            color: activeTab === 'good' ? 'white' : '#2c3e50',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          ✅ Optimized Example
        </button>
        <button
          onClick={() => setActiveTab('bad')}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: activeTab === 'bad' ? '#e74c3c' : '#ecf0f1',
            color: activeTab === 'bad' ? 'white' : '#2c3e50',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          ❌ Unoptimized Example
        </button>
      </nav>

      <div style={{ 
        backgroundColor: '#fff3cd',
        padding: '15px',
        margin: '0 20px 20px',
        borderRadius: '8px',
        border: '1px solid #ffc107'
      }}>
        <strong>📊 How to Measure:</strong>
        <ol style={{ marginBottom: 0 }}>
          <li>Open Chrome DevTools (F12)</li>
          <li>Go to "Lighthouse" tab</li>
          <li>Select "Performance" category</li>
          <li>Click "Analyze page load"</li>
          <li>Compare scores between tabs!</li>
        </ol>
        <p style={{ marginBottom: 0, marginTop: '10px' }}>
          <strong>💡 Tip:</strong> Check the console for real-time Web Vitals measurements!
        </p>
      </div>

      {/* ✅ GOOD: Suspense for lazy-loaded components */}
      <Suspense fallback={
        <div style={{ 
          textAlign: 'center', 
          padding: '50px',
          fontSize: '18px'
        }}>
          Loading component...
        </div>
      }>
        {activeTab === 'good' ? <GoodExample /> : <BadExample />}
      </Suspense>

      <footer style={{ 
        marginTop: '50px',
        padding: '20px',
        backgroundColor: '#ecf0f1',
        textAlign: 'center'
      }}>
        <h3>Key Takeaways:</h3>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          maxWidth: '1000px',
          margin: '20px auto',
          textAlign: 'left'
        }}>
          <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
            <h4>🎨 LCP Optimization</h4>
            <ul>
              <li>Lazy load images</li>
              <li>Optimize image sizes</li>
              <li>Preload critical resources</li>
              <li>Use CDN for static assets</li>
            </ul>
          </div>
          <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
            <h4>⚡ INP Optimization</h4>
            <ul>
              <li>Debounce user inputs</li>
              <li>Break up long tasks</li>
              <li>Use Web Workers</li>
              <li>Memoize expensive calculations</li>
            </ul>
          </div>
          <div style={{ padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
            <h4>📐 CLS Optimization</h4>
            <ul>
              <li>Set image dimensions</li>
              <li>Reserve space for ads/embeds</li>
              <li>Use aspect-ratio boxes</li>
              <li>Avoid content injection above fold</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
