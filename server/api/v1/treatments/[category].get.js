// Treatment cards of one category, from Laravel. If Laravel is unavailable it says so,
// and the page shows its own cards and photos.
export default defineEventHandler(async (event) => {
  const category = encodeURIComponent(getRouterParam(event, 'category'))

  try {
    const { lang, photos } = getQuery(event)
    const query = new URLSearchParams()
    if (lang === 'ar') query.set('lang', 'ar')
    if (photos === 'optional') query.set('photos', 'optional')
    return await laravelGet(`/treatments/${category}${query.size ? `?${query}` : ''}`, 3000)
  } catch {
    return { offline: true }
  }
})
