<!-- Booking step 2 (CSR): WhatsApp number and email (or number only for returning guests), then a code is sent on WhatsApp.
     Name, treatment, date and time were chosen on /book. -->
<template>
  <main v-if="doctor" class="gd-main" :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="lang">
    <section class="gd-wrap" :aria-label="tx.detailsLabel">
      <NuxtLink :to="{ path: to('/book'), query: { doctor: doctor.id } }" class="gd-back sweeping-link dark">{{ tx.back }} {{ tx.changeTime }}</NuxtLink>

      <div class="gd-grid is-matched">
        <div>
          <h1 class="gd-title">{{ returning ? tx.welcomeBack : tx.contactDetails }}</h1>
          <p class="gd-sub">
            {{ returning ? tx.returningSub : tx.newSub }}
          </p>

          <form class="gd-form" novalidate @submit.prevent="submit">
            <PhoneField v-model="form.phone" v-model:code="form.code" :lang="lang" :label="tx.phoneLabel" :code-label="tx.codeCountry" :placeholder="tx.phonePlaceholder" :invalid="invalid === 'phone'" />
            <template v-if="!returning">
              <FormField v-model="form.email" :label="tx.emailLabel" :placeholder="tx.emailPlaceholder" type="email" autocomplete="email" :invalid="invalid === 'email'" />
            </template>

            <p class="gd-error" role="alert">{{ error }}</p>
            <button type="submit" class="gd-btn" :disabled="sending">{{ sending ? tx.sending : tx.sendCode }}</button>
          </form>
        </div>

        <AppointmentCard :doctor="doctor" :photo="false" :treatment="(booking.treatment === NOT_SURE_TREATMENT && tx.notSure) || doctor.treatmentNames?.[booking.treatment] || booking.treatment" :date="booking.date" :time="booking.time" />
      </div>

      <div class="gd-switch">
        <p>{{ returning ? tx.firstVisit : tx.bookedBefore }}</p>
        <button type="button" class="sweeping-link dark gd-switch-btn" @click="toggleReturning">
          {{ returning ? tx.enterDetails : tx.useNumber }}
        </button>
      </div>
    </section>
  </main>
</template>

<script setup>
import { NOT_SURE_TREATMENT } from '#shared/data/doctors'

const { isAr, lang, tx, to } = useBookingPage()

useSeoMeta({ title: tx.detailsMeta, robots: 'noindex' })

const api = useApi()
const { booking: state, load, setGuest, hasAppointment } = useBooking()
const booking = computed(() => state.value)
useBookingExpiry(to('/doctors'))

const doctor = ref(null)
const returning = ref(false)
const form = reactive({ code: '971', phone: '', email: '' })
const invalid = ref('')
const error = ref('')
const sending = ref(false)

onMounted(async () => {
  load()
  // Nothing chosen yet: booking starts from Our Doctors
  if (!hasAppointment.value) return navigateTo(to('/doctors'), { replace: true })
  // The name comes from the first step; without it, go back and fill it in
  if (!booking.value.guest?.name) return navigateTo({ path: to('/book'), query: { doctor: booking.value.doctor } }, { replace: true })
  try {
    doctor.value = await api.getDoctor(booking.value.doctor, lang)
  } catch {
    return navigateTo(to('/doctors'), { replace: true })
  }
  const g = booking.value.guest
  if (g) {
    returning.value = !!g.returning
    const saved = g.phone ? splitPhone(g.phone) : { code: '971', number: '' }
    Object.assign(form, { code: saved.code, phone: saved.number, email: g.email || '' })
  }
})

function toggleReturning() {
  returning.value = !returning.value
  invalid.value = ''
  error.value = ''
}

function check() {
  const rules = [
    { key: 'phone', ok: isValidMobile(joinPhone(form.code, form.phone)), msg: tx.errPhone },
    !returning.value && { key: 'email', ok: isValidEmail(form.email), msg: tx.errEmail }
  ].filter(Boolean)
  const bad = rules.find((r) => !r.ok)
  if (!bad) return true
  invalid.value = bad.key
  error.value = form[bad.key].trim() ? bad.msg : tx.errFill
  return false
}

async function submit() {
  invalid.value = ''
  error.value = ''
  if (!check()) return
  // Keep the name, title and message from the first step
  const guest = {
    ...booking.value.guest,
    returning: returning.value,
    phone: formatMobile(joinPhone(form.code, form.phone)),
    email: returning.value ? '' : form.email.trim()
  }
  sending.value = true
  try {
    const sent = await api.sendCode({ ...guest, lang, doctor: booking.value.doctor, treatment: booking.value.treatment, date: booking.value.date, time: booking.value.time })
    setGuest({ ...guest, sample: !!sent?.sample, testCode: sent?.test_code || '' })
    await navigateTo(to('/book/verify'))
  } catch (err) {
    error.value = apiErrorMessage(err, tx.errGeneric)
  } finally {
    sending.value = false
  }
}
</script>
