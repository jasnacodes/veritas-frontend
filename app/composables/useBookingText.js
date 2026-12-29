// Words and links for the booking steps, in English at /book and Arabic at /ar/book.
import text from '#shared/data/booking-text'

export function useBookingText() {
  const route = useRoute()
  const isAr = route.path === '/ar' || route.path.startsWith('/ar/')
  const tx = text[isAr ? 'ar' : 'en']
  // The same address in the current language, e.g. to('/book/details')
  const to = (path) => (isAr ? `/ar${path}` : path)

  return { isAr, lang: isAr ? 'ar' : 'en', tx, to }
}

// For a booking page: Arabic fonts and page language, and the header link to the other language.
export function useBookingPage() {
  const booking = useBookingText()
  const route = useRoute()
  const { register } = useLanguageSwitch()

  if (booking.isAr) {
    useHead({
      htmlAttrs: { lang: 'ar' },
      link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
    })
  }

  const path = route.path
  const query = route.fullPath.slice(route.path.length)
  onMounted(() => register(path, (booking.isAr ? path.slice(3) : `/ar${path}`) + query, booking.isAr ? 'en' : 'ar'))

  return booking
}
