// GET /api/v1/doctors/{slug}/slots?date=YYYY-MM-DD  (Laravel: DoctorController@slots)
// Sample times are shown only when Laravel cannot be reached.
export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const date = String(getQuery(event).date || '')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < dubaiToday()) {
    throw createError({ statusCode: 422, statusMessage: 'Choose today or a later date.' })
  }

  try {
    return await laravelFresh(`/doctors/${encodeURIComponent(slug)}/slots?date=${date}`)
  } catch (error) {
    if (error?.response?.status === 404 || !findDoctor(slug)) {
      throw createError({ statusCode: 404, statusMessage: 'Doctor not found' })
    }
    return { data: sampleSlots(slug, date) }
  }
})
