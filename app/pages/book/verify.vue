<!-- Booking step 3 (CSR): enter the 6 digit email code. A correct code saves the booking
     and shows the confirmation. The WhatsApp message is sent when reception confirms. -->
<template>
  <main v-if="doctor" class="gd-main">
    <section class="gd-wrap" aria-label="Verify your email">
      <NuxtLink v-if="!refCode" :to="{ path: '/book', query: { doctor: booking.doctor } }" class="gd-back sweeping-link dark">&larr; Back to your details</NuxtLink>

      <div class="gd-grid">
        <!-- Confirmation -->
        <div v-if="refCode" class="gd-done vf-done">
          <span class="vf-tick" aria-hidden="true" />
          <p class="gd-appt-eyebrow">RESERVATION CONFIRMED · {{ refCode }}</p>
          <h1 class="gd-title" style="margin-top:12px;">{{ guestName ? 'THANK YOU, ' + guestName.toUpperCase() : 'WELCOME BACK' }}</h1>
          <p class="gd-sub" style="max-width:440px; margin:12px 0 32px;">
            Your email is verified and your appointment with {{ doctor.name }} is reserved. Once the confirmation is ready, we will send the details to your WhatsApp.
          </p>
          <NuxtLink to="/" class="gd-btn" style="display:inline-flex; align-items:center; justify-content:center; text-decoration:none;">Return to Veritas Home</NuxtLink>
        </div>

        <!-- Code entry -->
        <div v-else>
          <p class="vf-step">STEP 3 OF 3</p>
          <h1 class="gd-title">VERIFY YOUR EMAIL</h1>
          <p class="gd-sub">Enter the 6 digit code we sent to <strong>{{ maskEmail(email) }}</strong>.</p>

          <form class="gd-form" novalidate @submit.prevent="verify">
            <OtpInput ref="otpEl" v-model="code" @complete="verify" />
            <p class="gd-error" role="alert">{{ error }}</p>
            <button type="submit" class="gd-btn" :disabled="checking">{{ checking ? 'Checking…' : 'Verify & Confirm' }}</button>
          </form>

          <div class="gd-switch vf-links">
            <p>
              Didn&rsquo;t receive it?
              <button type="button" class="sweeping-link dark gd-switch-btn" :disabled="wait > 0" @click="resend">Resend code</button>
              <span class="vf-timer">{{ timerText }}</span>
            </p>
            <NuxtLink :to="{ path: '/book', query: { doctor: booking.doctor } }" class="sweeping-link dark">Change email</NuxtLink>
          </div>
          <p v-if="!usingLaravel" class="vf-demo">[Sample API: any 6 digits will verify.]</p>
        </div>

        <AppointmentCard :doctor="doctor" :treatment="booking.treatment" :date="booking.date" :time="booking.time" />
      </div>
    </section>
  </main>
</template>

<script setup>
useSeoMeta({ title: 'Verify Your Email — VERITAS POLYCLINIC DUBAI', robots: 'noindex' })

const api = useApi()
const usingLaravel = !!useRuntimeConfig().public.apiBase
const { booking: state, load, clear, hasAppointment } = useBooking()
const booking = ref({ ...state.value })

const doctor = ref(null)
const code = ref('')
const error = ref('')
const checking = ref(false)
const refCode = ref('')
const otpEl = ref(null)
const wait = ref(0)
const resent = ref(false)
let tick = null

const email = computed(() => booking.value.guest?.email || '')
const guestName = computed(() => booking.value.guest?.name || '')
const timerText = computed(() => (wait.value > 0 ? `(0:${String(wait.value).padStart(2, '0')})` : '') + (resent.value && wait.value > 0 ? ' · New code sent' : ''))

function startWait() {
  wait.value = 30
  clearInterval(tick)
  tick = setInterval(() => {
    wait.value -= 1
    if (wait.value <= 0) clearInterval(tick)
  }, 1000)
}

onMounted(async () => {
  load()
  booking.value = { ...state.value }
  if (!hasAppointment.value) return navigateTo('/doctors', { replace: true })
  if (!booking.value.guest?.email) return navigateTo({ path: '/book', query: { doctor: booking.value.doctor } }, { replace: true })
  try {
    doctor.value = await api.getDoctor(booking.value.doctor)
  } catch {
    return navigateTo('/doctors', { replace: true })
  }
  startWait()
})
onBeforeUnmount(() => clearInterval(tick))

async function resend() {
  error.value = ''
  try {
    await api.resendCode(email.value)
    resent.value = true
    startWait()
  } catch (err) {
    error.value = apiErrorMessage(err)
  }
}

async function verify() {
  if (checking.value) return
  error.value = ''
  if (code.value.length < 6) {
    error.value = 'Please enter all 6 digits.'
    otpEl.value?.focusFirstEmpty()
    return
  }
  checking.value = true
  try {
    const b = booking.value
    const result = await api.verifyCode({ code: code.value, ...b.guest, doctor: b.doctor, treatment: b.treatment, date: b.date, time: b.time })
    refCode.value = result.ref_code
    window.scrollTo({ top: 0, behavior: 'smooth' })
    clear() // booking finished: forget it in this tab
  } catch (err) {
    error.value = apiErrorMessage(err, 'That code did not work. Please try again.')
  } finally {
    checking.value = false
  }
}
</script>
