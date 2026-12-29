// Header, side menu and footer are Arabic on the /ar/ pages and English everywhere else.
import arabic from '#shared/data/chrome-text'

export function useArabicChrome() {
  const route = useRoute()
  const isAr = computed(() => route.path === '/ar' || route.path.startsWith('/ar/'))
  const tr = (english) => (isAr.value && arabic[english]) || english
  return { isAr, tr }
}
