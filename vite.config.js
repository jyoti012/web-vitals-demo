// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteCompression from 'vite-plugin-compression';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // ✅ GOOD: Gzip compression for production builds
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz'
    }),
    // ✅ GOOD: Brotli compression (better than gzip)
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br'
    })
  ],
  build: {
    // ✅ GOOD: Code splitting optimization
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunks for better caching
          'react-vendor': ['react', 'react-dom'],
          'lazy-load': ['react-lazy-load-image-component']
        }
      }
    },
    // ✅ GOOD: Minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs in production
        drop_debugger: true
      }
    },
    // ✅ GOOD: Source maps for debugging (but not inline)
    sourcemap: true,
    // ✅ GOOD: Chunk size warnings
    chunkSizeWarningLimit: 500
  },
  server: {
    // Dev server optimization
    hmr: {
      overlay: true
    }
  }
});
