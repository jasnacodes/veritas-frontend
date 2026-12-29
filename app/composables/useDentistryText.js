// Language of the Aesthetic Dentistry page and its wording, for every section of the page.
import english from '#shared/data/dentistry-en'
import arabic from '#shared/data/dentistry-ar'

export function useDentistryText() {
  const isAr = useRoute().path.startsWith('/ar/')
  return { isAr, lang: isAr ? 'ar' : 'en', t: isAr ? arabic : english }
}
