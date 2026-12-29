// Language of the Advanced Implantology page and its wording, for every section of the page.
import english from '#shared/data/implantology-en'
import arabic from '#shared/data/implantology-ar'

export function useImplantologyText() {
  const isAr = useRoute().path.startsWith('/ar/')
  return { isAr, lang: isAr ? 'ar' : 'en', t: isAr ? arabic : english }
}
