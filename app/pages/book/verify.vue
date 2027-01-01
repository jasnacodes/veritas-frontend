<!-- Booking step 3 (CSR): enter the 6 digit WhatsApp code. A correct code saves the booking
     and shows the confirmation. The WhatsApp message is sent when reception confirms. -->
<template>
  <main v-if="doctor" class="gd-main" :class="{ 'is-done': refCode, 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="lang">
    <section class="gd-wrap" :aria-label="tx.verifyLabel">
      <NuxtLink v-if="!refCode" :to="to('/book/details')" class="gd-back sweeping-link dark">{{ tx.back }} {{ tx.backToDetails }}</NuxtLink>

      <div class="gd-grid gd-solo">
        <!-- Confirmation -->
        <div v-if="refCode" class="gd-done vf-done">
          <span class="vf-tick" aria-hidden="true" />
          <p class="gd-appt-eyebrow">{{ tx.confirmed }} · <bdi dir="ltr">{{ refCode }}</bdi></p>
          <h1 class="gd-title" style="margin-top:12px;">{{ guestName ? `${tx.thankYou}${isAr ? '،' : ','} ${guestName.toUpperCase()}` : tx.welcomeBack }}</h1>
          <p class="gd-sub" style="max-width:440px; margin:12px auto 32px;">
            {{ tx.confirmText(doctor.name) }}
          </p>
          <NuxtLink to="/" class="gd-btn" style="display:inline-flex; align-items:center; justify-content:center; text-decoration:none;">{{ tx.home }}</NuxtLink>
        </div>

        <!-- Code entry -->
        <div v-else>
          <p class="vf-step">{{ tx.step }}</p>
          <h1 class="gd-title">{{ tx.verifyTitle }}</h1>
          <p class="gd-sub">{{ tx.enterCode }} <strong dir="ltr">{{ maskPhone(phone) }}</strong>.</p>

          <p v-if="booking.guest?.testCode" class="vf-testcode">{{ tx.testCode }} <strong dir="ltr">{{ booking.guest.testCode }}</strong></p>

          <form class="gd-form" novalidate @submit.prevent="verify">
            <OtpInput ref="otpEl" v-model="code" @complete="verify" />
            <p class="gd-error" role="alert">{{ error }}</p>
            <p v-if="taken" style="text-align:center;"><NuxtLink :to="{ path: to('/book'), query: { doctor: booking.doctor } }" class="sweeping-link dark">{{ tx.changeTime }}</NuxtLink></p>
            <button type="submit" class="gd-btn" :disabled="checking">{{ checking ? tx.checking : tx.verify }}</button>
          </form>

          <div class="gd-switch vf-links">
            <p>
              {{ tx.notReceived }}
              <button type="button" class="sweeping-link dark gd-switch-btn" :disabled="wait > 0" @click="resend">{{ tx.resend }}</button>
              <span class="vf-timer">{{ timerText }}</span>
            </p>
            <NuxtLink :to="to('/book/details')" class="sweeping-link dark">{{ tx.changeNumber }}</NuxtLink>
          </div>
          <p v-if="booking.guest?.sample" class="vf-demo">{{ tx.demo }}</p>
        </div>

      </div>
    </section>
  </main>
</template>

<script setup>
const { isAr, lang, tx, to } = useBookingPage()

useSeoMeta({ title: tx.verifyMeta, robots: 'noindex' })

const api = useApi()
const { booking: state, load, clear, hasAppointment, setGuest } = useBooking()
const booking = ref({ ...state.value })

const doctor = ref(null)
const code = ref('')
const error = ref('')
const checking = ref(false)
const refCode = ref('')
const otpEl = ref(null)
const wait = ref(0)
const resent = ref(false)
const taken = ref(false)
let tick = null
// The confirmation screen stays: that booking is already made
useBookingExpiry(to('/doctors'), () => !!refCode.value)

const phone = computed(() => booking.value.guest?.phone || '')
const guestName = computed(() => booking.value.guest?.name || '')
const timerText = computed(() => (wait.value > 0 ? `(0:${String(wait.value).padStart(2, '0')})` : '') + (resent.value && wait.value > 0 ? ` · ${tx.newCode}` : ''))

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
  if (!hasAppointment.value) return navigateTo(to('/doctors'), { replace: true })
  if (!booking.value.guest?.phone) return navigateTo(to('/book/details'), { replace: true })
  try {
    doctor.value = await api.getDoctor(booking.value.doctor, lang)
  } catch {
    return navigateTo(to('/doctors'), { replace: true })
  }
  startWait()
})
onBeforeUnmount(() => clearInterval(tick))

async function resend() {
  error.value = ''
  try {
    const sent = await api.resendCode(phone.value, lang)
    // Keep the newest test code: the old one no longer works
    booking.value = { ...booking.value, guest: { ...booking.value.guest, testCode: sent?.test_code || '' } }
    setGuest(booking.value.guest)
    resent.value = true
    startWait()
  } catch (err) {
    error.value = apiErrorMessage(err, tx.errGeneric)
  }
}

async function verify() {
  if (checking.value) return
  error.value = ''
  taken.value = false
  if (code.value.length < 6) {
    error.value = tx.errDigits
    otpEl.value?.focusFirstEmpty()
    return
  }
  checking.value = true
  try {
    const b = booking.value
    const result = await api.verifyCode({ code: code.value, ...b.guest, lang, doctor: b.doctor, treatment: b.treatment, date: b.date, time: b.time })
    refCode.value = result.ref_code
    window.scrollTo({ top: 0, behavior: 'smooth' })
    clear() // booking finished: forget it in this tab
  } catch (err) {
    // 409: someone else booked this time meanwhile, so offer to choose another
    taken.value = err?.statusCode === 409
    error.value = apiErrorMessage(err, tx.errCode)
    // A refused code is cleared: typing over it would send a half old code and use up a try
    if ((err?.data?.data?.errors || err?.data?.errors)?.code) otpEl.value?.reset()
  } finally {
    checking.value = false
  }
}
</script>
