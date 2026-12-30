// Language of the Medical Aesthetics page and its wording, for every section of the page.
import english from '#shared/data/medical-en'
import arabic from '#shared/data/medical-ar'

export function useMedicalText() {
  const isAr = useRoute().path.startsWith('/ar/')
  return { isAr, lang: isAr ? 'ar' : 'en', t: isAr ? arabic : english }
}
