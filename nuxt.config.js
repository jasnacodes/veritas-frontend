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
  // How each page is rendered and cached (the most specific rule wins):
  //   swr: 60         → serve cached HTML; refresh it in the background at most once a minute,
  //                     so changes made in Filament appear within ~1 min without a rebuild
  //   cache: false    → render fresh on every request (live or per-visitor content)
  //   prerender: true → built once at build time, served as a plain file
  routeRules: {
    // Home, treatments, doctors and other content pages (data from the Laravel API)
    '/**': { swr: 60 },

    // Live: free slots and form state must never come from an old copy
    '/booking': { cache: false },
    '/ar/booking': { cache: false },
    '/login': { cache: false },
    '/ar/login': { cache: false },
    '/signup': { cache: false },
    '/ar/signup': { cache: false },

    // Legal pages never change
    '/privacy-policy': { prerender: true },
    '/terms-and-conditions': { prerender: true },
    '/ar/privacy-policy': { prerender: true },
    '/ar/terms-and-conditions': { prerender: true }
  }
})
