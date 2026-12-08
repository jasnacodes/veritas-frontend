// Veritas Polyclinic Dubai — static site (nuxt generate).
const routes = ['/', '/dental-implants', '/full-mouth-dental-implants', '/same-day-dental-implants', '/porcelain-veneers', '/teeth-whitening', '/clear-aligners', '/botox', '/dermal-fillers', '/skin-boosters', '/about', '/contact', '/booking', '/login', '/signup', '/our-treatments', '/our-doctors', '/doctors', '/doctors/profile', '/aesthetic-dentistry', '/medical-aesthetics', '/advanced-implantology', '/privacy-policy', '/terms-and-conditions']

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
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [...routes, ...routes.map((r) => (r === '/' ? '/ar' : '/ar' + r))]
    }
  }
})
