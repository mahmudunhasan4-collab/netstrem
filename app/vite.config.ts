import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'NetStream',
        short_name: 'NetStream',
        description: 'Seamless video streaming PWA',
        theme_color: '#1E293B',
        background_color: '#0F172A',
        display: 'standalone',
        icons: [
          {
            src: '/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,tsx}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/www\.w3schools\.com\/html\/mov_bbb\.mp4$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'video-cache',
              expiration: {
                maxEntries: 5,
                maxAgeSeconds: 60 * 60 * 24 * 7,
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
      },
      includeAssets: ['icon-192x192.png', 'icon-512x512.png'],
      strategies: 'generateSW',
      srcDir: 'src',
      filename: 'sw.js',
      injectRegister: 'auto',
    }),
  ],
  server: {
    host: true,
  },
});
