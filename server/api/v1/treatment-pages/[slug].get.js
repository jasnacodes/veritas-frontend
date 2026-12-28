// Passes the treatment page request to Laravel. Only treatment pages use this,
// so doctors and booking are not affected.
// Production: set TREATMENT_API_BASE, e.g. https://api.veritas.ae/api/v1
export default defineEventHandler(async (event) => {
  const base = process.env.TREATMENT_API_BASE || 'http://127.0.0.1:8000/api/v1'
  const slug = encodeURIComponent(getRouterParam(event, 'slug'))

  try {
    const query = getQuery(event).lang === 'ar' ? { lang: 'ar' } : {}
    return await $fetch(`${base}/treatment-pages/${slug}`, { query, headers: { accept: 'application/json' } })
  } catch (error) {
    // Where no Laravel address is set (a live site without the admin yet), any unknown address
    // is simply "not found".
    const offline = !import.meta.dev && !process.env.TREATMENT_API_BASE
    const statusCode = offline || error?.response?.status === 404 ? 404 : 502
    throw createError({ statusCode, statusMessage: statusCode === 404 ? 'Treatment not found' : 'Treatment service unavailable' })
  }
})
