import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://persos-personal.de',
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
  ],
  output: 'static',
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Better code splitting
          manualChunks(id) {
            if (id.includes('framer-motion')) return 'framer';
            if (id.includes('@radix-ui') || id.includes('lucide-react')) return 'ui';
          }
        }
      }
    }
  },
});
