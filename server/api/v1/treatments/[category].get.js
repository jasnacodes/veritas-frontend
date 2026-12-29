// Treatment cards of one category, from Laravel. Returns an empty list if
// Laravel is unavailable, so the page keeps its own cards.
export default defineEventHandler(async (event) => {
  const category = encodeURIComponent(getRouterParam(event, 'category'))

  try {
    const { lang, photos } = getQuery(event)
    const query = new URLSearchParams()
    if (lang === 'ar') query.set('lang', 'ar')
    if (photos === 'optional') query.set('photos', 'optional')
    return await laravelGet(`/treatments/${category}${query.size ? `?${query}` : ''}`, 3000)
  } catch {
    return []
  }
})
