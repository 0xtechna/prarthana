import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves from /prarthana/ when using project pages
const base = process.env.GITHUB_PAGES === 'true' ? '/prarthana/' : '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Prarthana · Telugu Daily Prayers',
        short_name: 'Prarthana',
        description: 'A Telugu-first daily prayer companion with traditional mantras, meanings, and guided rituals.',
        theme_color: '#130B1F',
        background_color: '#130B1F',
        display: 'standalone',
        start_url: base,
        scope: base,
        lang: 'en-IN',
        categories: ['lifestyle', 'education'],
        shortcuts: [
          {
            name: 'Morning ritual',
            short_name: 'Morning',
            description: 'Begin the seven-step morning practice',
            url: `${base}#/morning`,
          },
          {
            name: 'Prayer library',
            short_name: 'Prayers',
            description: 'Browse prayers by deity and intention',
            url: `${base}#/prayers`,
          },
        ],
        icons: [
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
})
