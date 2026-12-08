// Veritas Polyclinic Dubai — server-rendered Nuxt app (npm run build → npm start).

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  ssr: true,
  modules: ['@nuxtjs/i18n'],
  // One page file serves both languages: /about (English) and /ar/about (Arabic).
  // The page text itself stays in each page's dict(); i18n handles the routes.
  i18n: {
    locales: [
      { code: 'en', language: 'en', dir: 'ltr', name: 'English' },
      { code: 'ar', language: 'ar', dir: 'rtl', name: 'العربية' }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }, { rel: 'apple-touch-icon', href: '/favicon.png' }]
    }
  },
  // Every page is rendered on the server per request. The legal pages never change,
  // so they are built once at build time and served as plain files.
  // When pages start loading data from the Laravel API, add caching here, e.g.
  //   '/**': { swr: 300 }   → serve cached HTML, refresh it in the background every 5 min
  routeRules: {
    '/privacy-policy': { prerender: true },
    '/terms-and-conditions': { prerender: true },
    '/ar/privacy-policy': { prerender: true },
    '/ar/terms-and-conditions': { prerender: true }
  }
})
