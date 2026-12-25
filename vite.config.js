import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel sayt manzilini o‘zi beradi: link rasmi (og.jpg) to‘liq manzil bilan chiqadi
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = domain ? `https://${domain}` : ''

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
  // Eski telefonlarda ham ochilishi uchun
  build: { target: ['es2019', 'safari14'] },
})
