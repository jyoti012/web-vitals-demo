// src/components/BadExample.jsx
import { useState, useEffect } from 'react';

/**
 * BAD EXAMPLE - Demonstrates Common Performance Issues
 * 
 * Issues:
 * 1. LCP: Large unoptimized images loaded eagerly
 * 2. CLS: No reserved space for images (causes layout shift)
 * 3. INP: Heavy synchronous processing blocks UI
 * 4. No code splitting - everything loads upfront
 */

export default function BadExample() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate heavy data fetching
    const heavyData = Array.from({ length: 1000 }, (_, i) => ({
      id: i,
      title: `Item ${i}`,
      description: `Description for item ${i}`,
      image: `https://picsum.photos/400/300?random=${i}`
    }));
    setData(heavyData);
  }, []);

  // ❌ BAD: No debouncing - runs on every keystroke
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // ❌ BAD: Heavy synchronous operation blocks UI thread
    const filtered = data.filter(item => {
      // Simulate expensive computation
      let hash = 0;
      for (let i = 0; i < 1000; i++) {
        hash = ((hash << 5) - hash) + item.title.charCodeAt(0);
      }
      return item.title.toLowerCase().includes(value.toLowerCase());
    });
    
    console.log('Filtered:', filtered.length);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>❌ Bad Example - Performance Issues</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search (type and watch console)..."
          onChange={handleSearch}
          style={{ 
            padding: '10px', 
            width: '300px',
            fontSize: '16px'
          }}
        />
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {data.slice(0, 20).map((item) => (
          <div key={item.id} style={{ 
            border: '1px solid #ddd',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            {/* ❌ BAD: No width/height = CLS, no lazy loading = slow LCP */}
            <img 
              src={item.image} 
              alt={item.title}
              style={{ width: '100%', display: 'block' }}
            />
            
            {/* ❌ BAD: Dynamic content without reserved space */}
            <div style={{ padding: '15px' }}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        backgroundColor: '#fee',
        borderRadius: '8px'
      }}>
        <h3>Issues in This Component:</h3>
        <ul>
          <li>🐌 <strong>LCP Issue:</strong> 20 large images load eagerly (not lazy loaded)</li>
          <li>📐 <strong>CLS Issue:</strong> Images have no height, causing layout shifts</li>
          <li>⚡ <strong>INP Issue:</strong> Search runs heavy sync operation on every keystroke</li>
          <li>📦 <strong>Bundle Issue:</strong> All 1000 items loaded immediately</li>
        </ul>
        <p><strong>Open DevTools → Performance → Record interaction to see the impact!</strong></p>
      </div>
    </div>
  );
}
