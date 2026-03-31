// src/components/GoodExample.jsx
import { useState, useEffect, useMemo, useCallback } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

/**
 * GOOD EXAMPLE - Demonstrates Performance Optimizations
 * 
 * Optimizations:
 * 1. LCP: Lazy loading images with proper dimensions
 * 2. CLS: Reserved space for images with aspect ratio boxes
 * 3. INP: Debounced search + memoization
 * 4. Code splitting and pagination
 */

// ✅ GOOD: Custom debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function GoodExample() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // ✅ GOOD: Debounced search term
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    // ✅ GOOD: Load data progressively
    const loadData = async () => {
      // Simulate async loading
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const heavyData = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        title: `Item ${i}`,
        description: `Description for item ${i}`,
        image: `https://picsum.photos/400/300?random=${i}`
      }));
      setData(heavyData);
    };
    
    loadData();
  }, []);

  // ✅ GOOD: Memoized filtered data
  const filteredData = useMemo(() => {
    if (!debouncedSearchTerm) return data;
    
    return data.filter(item =>
      item.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [data, debouncedSearchTerm]);

  // ✅ GOOD: Paginated data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, itemsPerPage]);

  // ✅ GOOD: Callback for search (prevents re-creation)
  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div style={{ padding: '20px' }}>
      <h1>✅ Good Example - Optimized Performance</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search (debounced 300ms)..."
          onChange={handleSearch}
          value={searchTerm}
          style={{ 
            padding: '10px', 
            width: '300px',
            fontSize: '16px'
          }}
        />
        <span style={{ marginLeft: '10px', color: '#666' }}>
          Found: {filteredData.length} items
        </span>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {paginatedData.map((item) => (
          <div key={item.id} style={{ 
            border: '1px solid #ddd',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            {/* ✅ GOOD: Reserved space + lazy loading + aspect ratio */}
            <div style={{ 
              position: 'relative',
              paddingBottom: '75%', // 4:3 aspect ratio
              backgroundColor: '#f0f0f0' // Placeholder color
            }}>
              <LazyLoadImage
                src={item.image}
                alt={item.title}
                effect="blur"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                // ✅ GOOD: Explicit dimensions prevent CLS
                width="400"
                height="300"
              />
            </div>
            
            {/* ✅ GOOD: Reserved space for text content */}
            <div style={{ padding: '15px', minHeight: '120px' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{item.title}</h3>
              <p style={{ margin: 0, color: '#666' }}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ GOOD: Pagination instead of infinite scroll */}
      {totalPages > 1 && (
        <div style={{ 
          marginTop: '30px', 
          display: 'flex', 
          justifyContent: 'center',
          gap: '10px'
        }}>
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            style={{ padding: '10px 20px' }}
          >
            Previous
          </button>
          <span style={{ padding: '10px' }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            style={{ padding: '10px 20px' }}
          >
            Next
          </button>
        </div>
      )}

      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        backgroundColor: '#efe',
        borderRadius: '8px'
      }}>
        <h3>Optimizations in This Component:</h3>
        <ul>
          <li>🚀 <strong>LCP Fix:</strong> Images lazy-loaded with react-lazy-load-image-component</li>
          <li>📐 <strong>CLS Fix:</strong> Reserved aspect-ratio boxes prevent layout shift</li>
          <li>⚡ <strong>INP Fix:</strong> 300ms debounced search + memoized filtering</li>
          <li>📦 <strong>Bundle Fix:</strong> Pagination (only 12 items rendered at a time)</li>
          <li>🎯 <strong>Bonus:</strong> useCallback prevents unnecessary re-renders</li>
        </ul>
        <p><strong>Compare performance in DevTools → Lighthouse!</strong></p>
      </div>
    </div>
  );
}
