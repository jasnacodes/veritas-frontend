// GET /api/v1/doctors  (Laravel: DoctorController@index)
export default defineEventHandler(async (event) => ({ data: await getDoctorList(getQuery(event).lang) }))
