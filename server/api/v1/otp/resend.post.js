// POST /api/v1/otp/resend  (Laravel: OtpController@resend)
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return postBooking(event, '/otp/resend', body, async () => {
    if (!isValidMobile(body.phone)) throw createError({ statusCode: 422, statusMessage: 'Invalid number.' })
    return { sent: true, expires_in: 600 }
  })
})
