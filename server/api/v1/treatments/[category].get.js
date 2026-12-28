// Treatment cards of one category, from Laravel. Returns an empty list if
// Laravel is unavailable, so the page keeps its own cards.
export default defineEventHandler(async (event) => {
  const category = encodeURIComponent(getRouterParam(event, 'category'))

  try {
    return await laravelGet(`/treatments/${category}`, 3000)
  } catch {
    return []
  }
})
