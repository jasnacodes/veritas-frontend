// GET /api/v1/doctors/{slug}  (Laravel: DoctorController@show)
export default defineEventHandler(async (event) => {
  const doctor = await getDoctorBySlug(getRouterParam(event, 'slug'))
  if (!doctor) throw createError({ statusCode: 404, statusMessage: 'Doctor not found' })
  return { data: doctor }
})
