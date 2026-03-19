import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Try to import PWA plugin, but don't fail if not available
let VitePWA;
try {
  VitePWA = require('vite-plugin-pwa').VitePWA;
} catch (e) {
  console.log('PWA plugin not installed, skipping PWA configuration');
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Only add PWA plugin if installed
    VitePWA ? VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'AgroAI',
        short_name: 'AgroAI',
        description: 'AI-Powered Agricultural Platform',
        theme_color: '#22c55e',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    }) : null
  ].filter(Boolean), // Remove null plugins
  server: {
    port: 5173,
    open: true,
    host: true // Allow network access
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['framer-motion', '@headlessui/react', '@heroicons/react'],
          charts: ['recharts'],
          forms: ['react-hook-form'],
          utils: ['axios', 'date-fns', 'zustand']
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion']
  }
})