// GET /api/v1/doctors  (Laravel: DoctorController@index)
export default defineEventHandler(() => ({ data: listDoctors() }))
