// Wording and links of the home page, in English at / and Arabic at /ar.
import english from '#shared/data/home-en'
import arabic from '#shared/data/home-ar'

export function useHomeText() {
  const path = useRoute().path
  const isAr = path === '/ar' || path.startsWith('/ar/')
  const ui = useUi()

  // The same page in the current language, where an Arabic one exists
  const to = (page) => {
    if (!isAr) return page
    if (page === '/') return '/ar'
    return ['/doctors', '/book', '/advanced-implantology', '/aesthetic-dentistry', '/medical-aesthetics', '/contact'].includes(page) ? `/ar${page}` : page
  }
  // The treatment pop-ups are English only, so Arabic cards open the Arabic booking page
  const openCard = (id) => (isAr ? navigateTo('/ar/book') : ui.openTreatment(id))

  return { isAr, lang: isAr ? 'ar' : 'en', t: isAr ? arabic : english, to, openCard }
}
