// POST /api/v1/otp/verify  (Laravel: OtpController@verify → BookAppointment action)
// Sample: any 6 digits are accepted and a reference code is returned.
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return postBooking(event, '/otp/verify', body, async () => {
    if (!/^\d{6}$/.test(String(body.code || ''))) {
      throw createError({ statusCode: 422, statusMessage: 'Please enter all 6 digits.' })
    }
    if (!(await getDoctorBySlug(body.doctor)) || !body.date || !body.time) {
      throw createError({ statusCode: 422, statusMessage: 'Your booking details are missing. Please start again.' })
    }
    return { ref_code: `VP-DXB-${Math.floor(100000 + Math.random() * 900000)}`, status: 'pending' }
  })
})
