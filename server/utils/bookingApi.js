// Laravel limits code emails per visitor. Behind a web server on the same machine, the visitor is the
// last X-Forwarded-For entry (the one that server added); anything before it can be typed by anyone.
function visitorHeaders(event) {
  const key = process.env.BOOKING_PROXY_KEY
  if (!key) return {}
  const socket = event.node.req.socket?.remoteAddress || ''
  const local = !socket || socket === '::1' || socket.replace('::ffff:', '').startsWith('127.')
  const forwarded = local ? getRequestHeader(event, 'x-forwarded-for')?.split(',').pop().trim() : ''
  return { 'x-website-key': key, 'x-visitor-ip': forwarded || socket }
}

// The booking steps go to Laravel. Its validation messages (already in the patient's language) are passed on.
// The sample answer is for development only (TREATMENT_API_BASE not set and nothing listening).
// A live site always shows the error, so it can never look like a successful booking.
export async function postBooking(event, path, body, sample) {
  const base = process.env.TREATMENT_API_BASE || 'http://127.0.0.1:8000/api/v1'
  try {
    const res = await $fetch(`${base}${path}`, { method: 'POST', body, headers: { accept: 'application/json', ...visitorHeaders(event) }, timeout: 15000, retry: 0 })
    return res
  } catch (error) {
    const status = error?.response?.status
    if (import.meta.dev && !status && !process.env.TREATMENT_API_BASE && String(error?.cause?.cause?.code || error?.cause?.code) === 'ECONNREFUSED') {
      const data = await sample()
      return { data: { ...data, sample: true } }
    }
    const shown = status && status < 500
    const message = shown ? error.data?.message : 'Something went wrong. Please try again.'
    throw createError({
      statusCode: status || 502,
      message,
      data: { errors: (shown && error.data?.errors) || { general: [message] } }
    })
  }
}
