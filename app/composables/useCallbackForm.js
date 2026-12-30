// Sends a "Request a call back" form to Laravel and says how it went.
export function useCallbackForm() {
  const api = useApi()
  const { isAr } = useArabicChrome()
  const message = ref('')
  const sending = ref(false)
  const ok = ref(false)

  async function send(event) {
    if (sending.value) return
    const form = event.target
    const fields = new FormData(form)
    sending.value = true
    message.value = ''
    ok.value = false
    try {
      await api.requestCallback({
        full_name: fields.get('name'),
        email: fields.get('email'),
        mobile: fields.get('mobile'),
        interest: fields.get('treatment'),
        lang: isAr.value ? 'ar' : 'en'
      })
      form.reset()
      ok.value = true
      message.value = isAr.value ? 'شكراً لك. ستتواصل معك العيادة قريباً.' : 'Thank you. The clinic will contact you shortly.'
    } catch (err) {
      message.value = err?.statusCode === 429
        ? (isAr.value ? 'محاولات كثيرة. يرجى المحاولة لاحقاً.' : 'Too many requests. Please try again later.')
        : apiErrorMessage(err, isAr.value ? 'تعذر الإرسال. يرجى المحاولة مرة أخرى.' : 'This could not be sent. Please try again.')
    } finally {
      sending.value = false
    }
  }

  return { message, ok, sending, send }
}
