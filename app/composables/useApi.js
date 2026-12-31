// One place for every call to the backend.
// Uses NUXT_PUBLIC_API_BASE (the Laravel API) when set, otherwise the sample API in /server/api/v1.
export function useApi() {
  const base = useRuntimeConfig().public.apiBase || '/api/v1'

  const request = (path, options = {}) =>
    $fetch(path, { baseURL: base, headers: { Accept: 'application/json' }, ...options })

  return {
    getDoctors: (lang) => request('/doctors', { query: lang === 'ar' ? { lang } : {} }).then((r) => r.data),
    getDoctor: (slug, lang) => request(`/doctors/${slug}`, { query: lang === 'ar' ? { lang } : {} }).then((r) => r.data),
    sendContactMessage: (body) => request('/contact', { method: 'POST', body }).then((r) => r.data),
    requestCallback: (body) => request('/callbacks', { method: 'POST', body }).then((r) => r.data),
    getSlots: (slug, date) => request(`/doctors/${slug}/slots`, { query: { date } }).then((r) => r.data),
    sendCode: (body) => request('/otp/send', { method: 'POST', body }).then((r) => r.data),
    resendCode: (phone, lang) => request('/otp/resend', { method: 'POST', body: { phone, lang } }).then((r) => r.data),
    verifyCode: (body) => request('/otp/verify', { method: 'POST', body }).then((r) => r.data)
  }
}

// Turns an API error into one sentence for the patient
export function apiErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  const errors = err?.data?.data?.errors || err?.data?.errors
  if (errors) {
    const first = Object.values(errors)[0]
    return Array.isArray(first) ? first[0] : first
  }
  return err?.data?.message || err?.statusMessage || err?.data?.statusMessage || fallback
}
