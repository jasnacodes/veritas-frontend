// Treatment cards of one category, from Laravel. Returns an empty list if
// Laravel is unavailable, so the page keeps its own cards.
export default defineEventHandler(async (event) => {
  const category = encodeURIComponent(getRouterParam(event, 'category'))

  try {
    const query = getQuery(event).lang === 'ar' ? '?lang=ar' : ''
    return await laravelGet(`/treatments/${category}${query}`, 3000)
  } catch {
    return []
  }
})
