import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

const path = (to: string) => fileURLToPath(new URL(to, import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      // A nova versão espera a pessoa tocar em Ajustes.
      registerType: 'prompt',
      manifest: {
        name: '__NAME__',
        short_name: '__NAME__',
        lang: 'pt-BR',
        start_url: '/',
        display: 'standalone',
        theme_color: '#f4f7f2',
        background_color: '#f4f7f2',
        icons: [
          { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
          { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
    }),
  ],
  resolve: {
    alias: {
      '@': path('./src'),
      // O pacote do Cuida aponta para um arquivo que não existe.
      '@sysvale/cuida-icons': path('./node_modules/@sysvale/cuida-icons/dist/index.js'),
    },
  },
})
