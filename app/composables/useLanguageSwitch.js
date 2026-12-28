// The header's language link. A page that exists in both languages registers its other version.
// It is set once the page is in the browser, and only shows on the page that registered it.
export function useLanguageSwitch() {
  const route = useRoute()
  const link = useState('language-switch', () => null)

  const other = computed(() => (link.value?.from === route.path ? link.value : null))
  const register = (from, to, lang) => { link.value = { from, to, lang } }

  return { other, register }
}
