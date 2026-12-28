// GET /api/v1/doctors/{slug}/slots?date=YYYY-MM-DD  (Laravel: SlotController)
export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const { date } = getQuery(event)
  if (!(await getDoctorBySlug(slug))) throw createError({ statusCode: 404, statusMessage: 'Doctor not found' })
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) || date < dubaiToday()) {
    throw createError({ statusCode: 422, statusMessage: 'Choose today or a later date.' })
  }
  return { data: sampleSlots(slug, date) }
})
