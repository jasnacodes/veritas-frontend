<!-- Booking (SSR page, live time slots in the browser): the selected doctor's profile on the left and
     the reservation form on the right. Submit emails a code, then /book/verify confirms the booking.
     /book?doctor=dr-rawa opens it with that doctor chosen. -->
<template>
  <main>
    <section class="subpage-hero white-hero" style="padding: 132px 24px 52px;" aria-label="Book a private consultation">
      <p class="eyebrow dark">PRIVATE CONCIERGE RESERVATION · VERITAS POLYCLINIC DUBAI</p>
      <h1 class="subpage-title">Book a Private Consultation</h1>
      <p class="subpage-subtitle">
        Select your specialist, check live Dubai suite availability, and reserve your preferred Male or Female VIP lounge.
      </p>
    </section>

    <section class="dior-booking-page" aria-label="Consultation Reservation Form">
      <div v-if="doctor" class="dior-booking-container">
        <SpecialistPanel :doctor="doctor" :summary="summary" :selected="treatment" @pick="treatment = $event" />

        <div id="booking-form-container">
          <h2 class="dior-form-heading">Reservation Details</h2>
          <p class="dior-required-note">*Required fields</p>

          <form id="full-booking-form" novalidate @submit.prevent="submit">
            <h2 class="dior-form-section-title">Your information</h2>

            <div class="dior-field-half">
              <div class="dior-underline-field">
                <label id="booking-title-label">*Title</label>
                <DiorSelect v-model="form.title" :options="titleOptions" labelledby="booking-title-label" />
              </div>
            </div>

            <div class="dior-field-row-2">
              <UnderlineField id="booking-first-input" v-model="form.first" label="*First Name" hide-label placeholder="*First Name" autocomplete="given-name" :maxlength="40" :invalid="invalid === 'first'" :filter="lettersOnly" />
              <UnderlineField id="booking-last-input" v-model="form.last" label="*Last Name" hide-label placeholder="*Last Name" autocomplete="family-name" :maxlength="40" :invalid="invalid === 'last'" :filter="lettersOnly" />
            </div>

            <div class="dior-field-row-2">
              <div class="dior-underline-field">
                <label id="booking-doctor-label">*Specialist</label>
                <p class="dior-locked-value" aria-labelledby="booking-doctor-label">{{ doctor.name }}</p>
                <NuxtLink to="/doctors" class="sweeping-link dark dior-change-doctor">Choose a different doctor</NuxtLink>
              </div>
              <div class="dior-underline-field">
                <label id="booking-lounge-label">*Preferred Lounge</label>
                <DiorSelect v-model="form.lounge" :options="loungeOptions" labelledby="booking-lounge-label" />
              </div>
            </div>

            <div class="dior-field-row-2">
              <UnderlineField id="booking-email-input" v-model="form.email" label="*E-mail" hide-label placeholder="*E-mail" type="email" autocomplete="email" :invalid="invalid === 'email'" />
              <UnderlineField id="booking-phone-input" v-model="form.phone" label="*Mobile Phone" hide-label placeholder="*Mobile Phone (e.g. 050 123 4567)" type="tel" inputmode="tel" autocomplete="tel" :maxlength="16" :invalid="invalid === 'phone'" :filter="numbersOnly" />
            </div>

            <h2 class="dior-form-section-title">Your request &amp; availability</h2>

            <div class="dior-field-row-2">
              <div class="dior-underline-field" :class="{ 'is-invalid': invalid === 'treatment' }">
                <label id="booking-treatment-label">*Subject / Clinical Focus</label>
                <DiorSelect v-model="treatment" :options="treatmentOptions" labelledby="booking-treatment-label" placeholder="Select a treatment" />
              </div>
              <UnderlineField id="booking-date-input" v-model="date" label="*Preferred Date" type="date" :min="today" @change="keepFutureDate" />
            </div>

            <div class="dior-field-single">
              <span class="dior-underline-label" style="display:block; margin-bottom:8px;">*Available Suite Times (Dubai GST)</span>
              <ClientOnly>
                <SlotPicker v-model="time" :doctor-id="doctorId" :date="date" />
                <template #fallback><div class="slot-grid"><p class="bk-no-slots">Checking availability…</p></div></template>
              </ClientOnly>
            </div>

            <div class="dior-field-single">
              <UnderlineField id="booking-notes-input" v-model="form.notes" label="Your message (optional)" textarea :maxlength="360" placeholder="Share any clinical goals, preferred language, or valet arrival notes..." />
              <p class="char-counter">{{ 360 - form.notes.length }} characters or less are remaining</p>
            </div>

            <p class="gd-error bk-error" role="alert">{{ error }}</p>
            <button type="submit" class="dior-btn-primary" style="min-width:160px;" :disabled="sending">{{ sending ? 'Sending…' : 'Submit' }}</button>
          </form>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { NOT_SURE_TREATMENT } from '#shared/data/doctors'

useSeoMeta({
  title: 'Book a Private Consultation — VERITAS POLYCLINIC DUBAI',
  description: 'Choose your specialist, check live suite availability and book a private consultation at Veritas Polyclinic Dubai.'
})

const route = useRoute()
const api = useApi()
const { booking, load, setAppointment, setGuest } = useBooking()

// The doctor chosen on Our Doctors (/book?doctor=dr-rawa), server-rendered so Filament edits show at once.
// Booking always starts from a doctor: without a valid one, go back to the list.
const doctorId = String(route.query.doctor || '')
const { data: doctor } = await useAsyncData(
  `book-doctor-${doctorId}`,
  () => (doctorId ? api.getDoctor(doctorId).catch(() => null) : null)
)
if (!doctor.value) await navigateTo('/doctors', { replace: true })

const today = dubaiToday()
const tomorrow = (() => {
  const d = new Date(today + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
})()

const form = reactive({ title: 'Mr', first: '', last: '', email: '', phone: '', lounge: 'Female VIP Lounge', notes: '' })
const treatment = ref('')
const date = ref(tomorrow)
const time = ref('')
const invalid = ref('')
const error = ref('')
const sending = ref(false)

const titleOptions = ['Mr', 'Ms', 'Mrs', 'Dr'].map((v) => ({ value: v, label: v }))
const loungeOptions = ['Female VIP Lounge', 'Male VIP Lounge', 'Private Consultation Office'].map((v) => ({ value: v, label: v }))
const treatmentOptions = computed(() => [...(doctor.value?.treatments || []), NOT_SURE_TREATMENT].map((v) => ({ value: v, label: v })))
const summary = computed(() => (date.value ? `${date.value} · ${time.value || '—'} GST · ${form.lounge}` : ''))

const lettersOnly = (v) => v.replace(/[^A-Za-zÀ-ɏ؀-ۿ .'-]/g, '')
const numbersOnly = (v) => v.replace(/(?!^\+)[^0-9 ]/g, '')

watch([() => form.first, () => form.last, () => form.email, () => form.phone, treatment, time], () => {
  invalid.value = ''
  error.value = ''
})

onMounted(() => {
  // Coming back from the verify step keeps the earlier choices for the same doctor
  load()
  const b = booking.value
  if (b.doctor !== doctorId) return
  if (b.treatment) treatment.value = b.treatment
  if (b.date && b.date >= today) date.value = b.date
  if (b.time) time.value = b.time
  const g = b.guest
  if (g) {
    Object.assign(form, {
      title: g.title || form.title,
      first: g.firstName || '',
      last: g.lastName || '',
      email: g.email || '',
      phone: g.phone || '',
      lounge: g.lounge || form.lounge,
      notes: g.notes || ''
    })
  }
})

function keepFutureDate() {
  if (!date.value || date.value < today) date.value = today
}

function check() {
  const rules = [
    { key: 'first', ok: isValidName(form.first), msg: 'Please enter your first name using letters only.' },
    { key: 'last', ok: isValidName(form.last), msg: 'Please enter your last name using letters only.' },
    { key: 'email', ok: isValidEmail(form.email), msg: 'Please enter a valid email address, for example name@example.com.' },
    { key: 'phone', ok: isUaeMobile(form.phone), msg: 'Please enter a valid UAE mobile number, for example 050 123 4567.' },
    { key: 'treatment', ok: !!treatment.value, msg: 'Please select a treatment.' },
    { key: 'time', ok: !!time.value, msg: 'Please choose a time.' }
  ]
  const bad = rules.find((r) => !r.ok)
  if (!bad) return true
  invalid.value = bad.key
  error.value = ['first', 'last', 'email', 'phone'].includes(bad.key) && !form[bad.key].trim() ? 'Please fill in the highlighted field.' : bad.msg
  return false
}

async function submit() {
  invalid.value = ''
  error.value = ''
  if (!check()) return
  const guest = {
    returning: false,
    title: form.title,
    firstName: form.first.trim(),
    lastName: form.last.trim(),
    name: `${form.first.trim()} ${form.last.trim()}`,
    phone: formatUaeMobile(form.phone),
    email: form.email.trim(),
    lounge: form.lounge,
    notes: form.notes.trim()
  }
  const appointment = { doctor: doctorId, treatment: treatment.value, date: date.value, time: time.value }
  sending.value = true
  try {
    await api.sendCode({ ...guest, ...appointment })
    setAppointment(appointment)
    setGuest(guest)
    await navigateTo('/book/verify')
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    sending.value = false
  }
}
</script>
