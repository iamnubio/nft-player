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
        description: 'Bitcoin Audio Player App',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
         
        ],
      }
      
    }),
  ],
  
})
