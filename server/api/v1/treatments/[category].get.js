// Treatment cards of one category, from Laravel. Returns an empty list if
// Laravel is unavailable, so the page keeps its own cards.
export default defineEventHandler(async (event) => {
  const base = process.env.TREATMENT_API_BASE || 'http://127.0.0.1:8000/api/v1'
  const category = encodeURIComponent(getRouterParam(event, 'category'))

  try {
    return await $fetch(`${base}/treatments/${category}`, { headers: { accept: 'application/json' }, timeout: 3000 })
  } catch {
    return []
  }
})
