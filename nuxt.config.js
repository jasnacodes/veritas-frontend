// Veritas Polyclinic Dubai — Nuxt site
// Rendering plan:
//   SSG  = built once at deploy (marketing and treatment pages)
//   SSR  = built on every visit, so Filament edits show at once (doctors, booking profile)
//   CSR  = built in the browser only (private booking steps)
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },

  css: ['aos/dist/aos.css', '~/assets/css/main.css', '~/assets/css/nuxt.css', '~/assets/css/responsive.css'],

  // Components are grouped in folders but used by their own name, e.g. <SiteHeader />
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: (title) => title || 'VERITAS POLYCLINIC DUBAI',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/assets/veritas-logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap'
        }
      ]
    }
  },

  runtimeConfig: {
    public: {
      // Laravel API. Leave empty to use the built-in sample API in /server/api/v1.
      // Production: NUXT_PUBLIC_API_BASE=https://api.veritas.ae/api/v1
      apiBase: ''
    }
  },

  routeRules: {
    // SSG: content written into the site itself
    '/': { prerender: true },
    '/aesthetic-dentistry': { prerender: true },
    '/medical-aesthetics': { prerender: true },
    '/dental-implants': { prerender: true },
    '/porcelain-veneers': { prerender: true },
    '/botox': { prerender: true },
    '/journey': { prerender: true },
    '/interiors': { prerender: true },

    // SSR: managed in Filament, must update instantly
    '/advanced-implantology': { ssr: true },
    '/doctors': { ssr: true },
    '/book': { ssr: true },
    '/book/**': { ssr: true },

    // CSR: private steps, no SEO value
    '/book/details': { ssr: false },
    '/book/verify': { ssr: false },
    '/ar/book/details': { ssr: false },
    '/ar/book/verify': { ssr: false },

    // Old prototype addresses keep working
    '/index.html': { redirect: '/' },
    '/book.html': { redirect: '/book' },
    '/guest-details.html': { redirect: '/book' },
    '/verify.html': { redirect: '/doctors' },
    '/advanced-implantology.html': { redirect: '/advanced-implantology' },
    '/aesthetic-dentistry.html': { redirect: '/aesthetic-dentistry' },
    '/medical-aesthetics.html': { redirect: '/medical-aesthetics' },
    '/dental-implants.html': { redirect: '/dental-implants' },
    '/porcelain-veneers.html': { redirect: '/porcelain-veneers' },
    '/botox.html': { redirect: '/botox' },
    '/journey.html': { redirect: '/journey' },
    '/interiors.html': { redirect: '/interiors' },
    '/doctors.html': { redirect: '/doctors' }
  }
})
