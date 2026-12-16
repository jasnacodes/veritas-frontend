<!-- Booking step 2 (CSR): guest details, or email only for returning guests, then a code is emailed. -->
<template>
  <main v-if="doctor" class="gd-main">
    <section class="gd-wrap" aria-label="Guest details">
      <NuxtLink :to="`/book/${doctor.id}`" class="gd-back sweeping-link dark">&larr; Change date or time</NuxtLink>

      <div class="gd-grid">
        <div>
          <h1 class="gd-title">{{ returning ? 'WELCOME BACK' : 'GUEST DETAILS' }}</h1>
          <p class="gd-sub">
            {{ returning ? 'enter the email you booked with before and we will send you a code.' : 'so we can confirm your private appointment.' }}
          </p>

          <form class="gd-form" novalidate @submit.prevent="submit">
            <template v-if="!returning">
              <FormField v-model="form.name" label="Full name" placeholder="*Full name" autocomplete="name" :maxlength="60" :invalid="invalid === 'name'" :filter="lettersOnly" />
              <FormField v-model="form.phone" label="WhatsApp or mobile number" placeholder="*WhatsApp / mobile number (e.g. 050 123 4567)" type="tel" inputmode="tel" autocomplete="tel" :maxlength="16" :invalid="invalid === 'phone'" :filter="numbersOnly" />
            </template>
            <FormField v-model="form.email" label="Email address" placeholder="*Email address" type="email" autocomplete="email" :invalid="invalid === 'email'" />

            <p class="gd-error" role="alert">{{ error }}</p>
            <button type="submit" class="gd-btn" :disabled="sending">{{ sending ? 'Sending…' : 'Send Code to Email' }}</button>
          </form>

          <div class="gd-switch">
            <p>{{ returning ? 'First visit to Veritas?' : 'Booked with us before?' }}</p>
            <button type="button" class="sweeping-link dark gd-switch-btn" @click="toggleReturning">
              {{ returning ? 'Enter your details' : 'Use your email' }}
            </button>
          </div>
        </div>

        <AppointmentCard :doctor="doctor" :treatment="booking.treatment" :date="booking.date" :time="booking.time" />
      </div>
    </section>
  </main>
</template>

<script setup>
useSeoMeta({ title: 'Guest Details — VERITAS POLYCLINIC DUBAI', robots: 'noindex' })

const api = useApi()
const { booking: state, load, setGuest, hasAppointment } = useBooking()
const booking = computed(() => state.value)

const doctor = ref(null)
const returning = ref(false)
const form = reactive({ name: '', phone: '', email: '' })
const invalid = ref('')
const error = ref('')
const sending = ref(false)

const lettersOnly = (v) => v.replace(/[^A-Za-zÀ-ɏ؀-ۿ .'-]/g, '')
const numbersOnly = (v) => v.replace(/(?!^\+)[^0-9 ]/g, '')

onMounted(async () => {
  load()
  // Nothing chosen yet: booking starts from Our Doctors
  if (!hasAppointment.value) return navigateTo('/doctors', { replace: true })
  try {
    doctor.value = await api.getDoctor(booking.value.doctor)
  } catch {
    return navigateTo('/doctors', { replace: true })
  }
  const g = booking.value.guest
  if (g) {
    returning.value = !!g.returning
    Object.assign(form, { name: g.name || '', phone: g.phone || '', email: g.email || '' })
  }
})

function toggleReturning() {
  returning.value = !returning.value
  invalid.value = ''
  error.value = ''
}

function check() {
  const rules = [
    !returning.value && { key: 'name', ok: isValidName(form.name), msg: 'Please enter your full name using letters only.' },
    !returning.value && { key: 'phone', ok: isUaeMobile(form.phone), msg: 'Please enter a valid UAE mobile number, for example 050 123 4567.' },
    { key: 'email', ok: isValidEmail(form.email), msg: 'Please enter a valid email address, for example name@example.com.' }
  ].filter(Boolean)
  const bad = rules.find((r) => !r.ok)
  if (!bad) return true
  invalid.value = bad.key
  error.value = form[bad.key].trim() ? bad.msg : 'Please fill in the highlighted field.'
  return false
}

async function submit() {
  invalid.value = ''
  error.value = ''
  if (!check()) return
  const guest = {
    returning: returning.value,
    name: returning.value ? '' : form.name.trim(),
    phone: returning.value ? '' : formatUaeMobile(form.phone),
    email: form.email.trim()
  }
  sending.value = true
  try {
    await api.sendCode({ ...guest, doctor: booking.value.doctor, treatment: booking.value.treatment, date: booking.value.date, time: booking.value.time })
    setGuest(guest)
    await navigateTo('/book/verify')
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    sending.value = false
  }
}
</script>
