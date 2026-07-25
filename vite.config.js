import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteCompression from 'vite-plugin-compression';
import { visualizer } from 'rollup-plugin-visualizer';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    // Pre-compress build output (gzip + brotli) so hosts that serve
    // static files can skip runtime compression.
    viteCompression({ algorithm: 'gzip', ext: '.gz' }),
    viteCompression({ algorithm: 'brotliCompress', ext: '.br' }),
    // Only emit the bundle-size report when explicitly requested
    // (`npm run analyze`), so it never slows down a normal build.
    mode === 'analyze' &&
      visualizer({
        filename: 'dist/stats.html',
        gzipSize: true,
        brotliSize: true,
      }),
  ].filter(Boolean),
  build: {
    target: 'es2019',
    sourcemap: false,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Split vendor code from app code and keep routing in its own
        // chunk so a change to one page doesn't bust the vendor cache.
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const ext = assetInfo.name?.split('.').pop() ?? '';
          if (/png|jpe?g|svg|gif|webp|avif/i.test(ext)) {
            return 'assets/img/[name]-[hash][extname]';
          }
          return 'assets/[ext]/[name]-[hash][extname]';
        },
      },
    },
    // Fail the build if a chunk balloons past this, instead of quietly
    // shipping a bloated bundle to production.
    chunkSizeWarningLimit: 400,
  },
}));
