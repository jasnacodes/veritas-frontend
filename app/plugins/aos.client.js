// Fade up on scroll: add data-aos="fade-up" to an element.
// It starts after the page has hydrated, plays once, and is off on phones
// and for visitors who prefer reduced motion.
import AOS from 'aos'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:suspense:resolve', () => {
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      offset: 40,
      once: true,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 640px), (max-height: 500px) and (hover: none)').matches
    })
  })
  // Pick up the elements of the next page after moving between pages.
  nuxtApp.hook('page:finish', () => setTimeout(() => AOS.refreshHard(), 100))
})
