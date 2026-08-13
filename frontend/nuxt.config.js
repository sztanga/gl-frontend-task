import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'

const sharedPublicDir = process.env.NUXT_SHARED_PUBLIC_DIR || resolve('../public-shared')
const promoGuyBlack = '#101010'

export default defineNuxtConfig({
  compatibilityDate: '2025-11-01',
  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Casino Finder Starter',
      meta: [
        {
          name: 'description',
          content: 'Casino finder starter project.',
        },
        {
          name: 'theme-color',
          content: promoGuyBlack,
        },
      ],
      link: [
        {
          rel: 'icon',
          href: 'data:,',
        },
        {
          rel: 'preload',
          href: '/fonts/inter/inter-variable.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: '/fonts/inter/inter-italic-variable.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: '/fonts/promoguy/teko-v14-latin-600.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: '/fonts/promoguy/poppins-v15-latin-regular.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: '/styles/promo-guy-tokens.css',
        },
        {
          rel: 'stylesheet',
          href: '/styles/promo-guy-layout.css',
        },
        {
          rel: 'stylesheet',
          href: '/styles/bonus-card.css',
        },
      ],
    },
  },

  runtimeConfig: {
    apiBaseUrl: process.env.NUXT_API_BASE_URL || 'http://localhost:8080',
  },

  nitro: {
    publicAssets: [
      {
        baseURL: '/',
        dir: sharedPublicDir,
      },
    ],
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
