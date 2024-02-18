import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  assetsInclude: ['**/*.mp4', '**/*.mp3', '**/*.jpg','**/*.txt','**/*.png',],
  plugins: [
    [svelte()],
    VitePWA({
      // PWA plugin options
      injectRegister: 'auto',
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'apple-touch-icon.png', 'artistLogo-thumb.svg'], // additional assets to include
      // workbox: {
      //   // Use injectManifest mode
      //   injectManifest: true,
      // },
      manifest: {
        name: 'Bitcoin Audio Player App',
        short_name: 'BA Player',
        description: 'Bitcoin Audio Albumn player',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            "src": "images/touch/icon48.png",
            "sizes": "48x48",
            "type": "image/png",
            "purpose": "any maskable"
          },
          {
            "src": "images/touch/icon72.png",
            "sizes": "72x72",
            "type": "image/png",
            "purpose": "any maskable"
          },
          {
            "src": "images/touch/icon96.png",
            "sizes": "96x96",
            "type": "image/png",
            "purpose": "any maskable"
          },
          {
            "src": "images/touch/icon144.png",
            "sizes": "144x144",
            "type": "image/png",
            "purpose": "any maskable"
          },
          {
            "src": "images/touch/icon144.png",
            "sizes": "512x512",
            "type": "image/png",
            "purpose": "any maskable"
          },
          {
            "src": "images/touch/icon168.png",
            "sizes": "168x168",
            "type": "image/png",
            "purpose": "any maskable"
          },
          {
            "src": "images/touch/icon192.png",
            "sizes": "192x192",
            "type": "image/png",
            "purpose": "any maskable"
          }
        ],
      }
      
    }),
  ],
  
})
