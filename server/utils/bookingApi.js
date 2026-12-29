// The booking steps go to Laravel. Its validation messages (already in the patient's language) are passed on.
// The sample answer is used only where no backend is set up at all (TREATMENT_API_BASE not set and nothing
// listening), so a real backend that is down or slow can never look like a successful booking.
export async function postBooking(path, body, sample) {
  const base = process.env.TREATMENT_API_BASE || 'http://127.0.0.1:8000/api/v1'
  try {
    const res = await $fetch(`${base}${path}`, { method: 'POST', body, headers: { accept: 'application/json' }, timeout: 15000, retry: 0 })
    return res
  } catch (error) {
    const status = error?.response?.status
    if (!status && !process.env.TREATMENT_API_BASE && String(error?.cause?.cause?.code || error?.cause?.code) === 'ECONNREFUSED') {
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
