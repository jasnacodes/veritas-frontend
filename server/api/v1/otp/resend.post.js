// POST /api/v1/otp/resend  (Laravel: OtpController@resend)
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return postBooking('/otp/resend', body, async () => {
    if (!isValidEmail(body.email)) throw createError({ statusCode: 422, statusMessage: 'Invalid email.' })
    return { sent: true, expires_in: 600 }
  })
})
