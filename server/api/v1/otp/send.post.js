// POST /api/v1/otp/send  (Laravel: OtpController@send)
// Checks the guest details and emails a 6 digit code. The sample only pretends to send it.
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return postBooking('/otp/send', body, async () => {
    const errors = {}
    if (!body.returning) {
      if (!isValidName(body.name)) errors.name = 'Please enter your full name using letters only.'
      if (!isUaeMobile(body.phone)) errors.phone = 'Please enter a valid UAE mobile number, for example 050 123 4567.'
    }
    if (!isValidEmail(body.email)) errors.email = 'Please enter a valid email address, for example name@example.com.'
    if (!(await getDoctorBySlug(body.doctor))) errors.doctor = 'Please choose a doctor.'
    if (Object.keys(errors).length) {
      throw createError({ statusCode: 422, statusMessage: 'Please check your details.', data: { errors } })
    }
    return { sent: true, expires_in: 600 }
  })
})
