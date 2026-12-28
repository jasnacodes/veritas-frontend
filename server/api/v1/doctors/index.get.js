// GET /api/v1/doctors  (Laravel: DoctorController@index)
export default defineEventHandler(async () => ({ data: await getDoctorList() }))
