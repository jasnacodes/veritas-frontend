// Veritas Polyclinic Dubai — static site (nuxt generate).
const routes = ['/', '/dental-implants', '/full-mouth-dental-implants', '/same-day-dental-implants', '/porcelain-veneers', '/teeth-whitening', '/clear-aligners', '/botox', '/dermal-fillers', '/skin-boosters', '/about', '/contact', '/booking', '/login', '/signup', '/our-treatments', '/our-doctors', '/doctors', '/doctors/profile', '/aesthetic-dentistry', '/medical-aesthetics', '/advanced-implantology', '/privacy-policy', '/terms-and-conditions']

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  ssr: true,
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
      routes: [...routes, ...routes.map((r) => (r === '/' ? '/ar/' : '/ar' + r))]
    }
  }
})
