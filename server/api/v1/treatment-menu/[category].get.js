// Published treatments of one category, from Laravel. Returns an empty list if
// Laravel is unavailable, so the menu keeps its hardcoded items.
export default defineEventHandler(async (event) => {
  const category = encodeURIComponent(getRouterParam(event, 'category'))

  try {
    return await laravelGet(`/treatment-menu/${category}`, 5000)
  } catch {
    return []
  }
})
