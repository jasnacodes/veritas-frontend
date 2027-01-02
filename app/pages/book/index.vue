<!-- Booking (SSR page, live time slots in the browser): the selected doctor's profile on the left and
     the reservation form on the right. Proceed to Booking goes to /book/details (email and mobile), then /book/verify confirms the booking.
     /book?doctor=dr-rawa opens it with that doctor chosen. -->
<template>
  <main :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="lang">
    <section class="subpage-hero white-hero" style="padding: 132px 24px 52px;" :aria-label="tx.heroTitle">
      <p class="eyebrow dark">{{ tx.heroEyebrow }}</p>
      <h1 class="subpage-title">{{ tx.heroTitle }}</h1>
      <p class="subpage-subtitle">{{ tx.heroSubtitle }}</p>
    </section>

    <section class="dior-booking-page" :aria-label="tx.formLabel">
      <div v-if="doctor" class="dior-booking-container">
        <SpecialistPanel :doctor="doctor" :summary="summary" :selected="treatment" @pick="treatment = $event" />

        <!-- Phone (640px and below): this block is a bottom sheet that slides up when "Book Appointment" is tapped.
             Tablet and desktop show it beside the doctor details as before. -->
        <div
          id="booking-form-container"
          :class="{ 'is-open': sheetOpen }"
          :role="isPhone ? 'dialog' : null"
          :aria-modal="isPhone && sheetOpen ? 'true' : null"
          :aria-label="tx.details"
          @keydown.esc="closeSheet"
        >
          <button ref="closeBtn" type="button" class="bk-sheet-close" :aria-label="tx.closeDetails" @click="closeSheet">&times;</button>
          <h2 class="dior-form-heading">{{ tx.details }}</h2>
          <p class="dior-required-note">{{ tx.required }}</p>

          <form id="full-booking-form" novalidate @submit.prevent="submit">
            <h2 class="dior-form-section-title">{{ tx.yourInfo }}</h2>

            <div class="dior-field-half">
              <div class="dior-underline-field">
                <label id="booking-title-label">{{ tx.title }}</label>
                <DiorSelect v-model="form.title" :options="titleOptions" labelledby="booking-title-label" />
              </div>
            </div>

            <div class="dior-field-row-2">
              <UnderlineField id="booking-first-input" v-model="form.first" :label="tx.firstName" hide-label :placeholder="tx.firstName" autocomplete="given-name" :maxlength="40" :invalid="invalid === 'first'" :filter="lettersOnly" />
              <UnderlineField id="booking-last-input" v-model="form.last" :label="tx.lastName" hide-label :placeholder="tx.lastName" autocomplete="family-name" :maxlength="40" :invalid="invalid === 'last'" :filter="lettersOnly" />
            </div>

            <div class="dior-field-half">
              <div class="dior-underline-field">
                <label id="booking-doctor-label">{{ tx.specialist }}</label>
                <p class="dior-locked-value" aria-labelledby="booking-doctor-label">{{ doctor.name }}</p>
                <NuxtLink :to="to('/doctors')" class="sweeping-link dark dior-change-doctor">{{ tx.otherDoctor }}</NuxtLink>
              </div>
            </div>

            <h2 class="dior-form-section-title">{{ tx.request }}</h2>

            <div class="dior-field-half">
              <div class="dior-underline-field" :class="{ 'is-invalid': invalid === 'treatment' }">
                <label id="booking-treatment-label">{{ tx.focus }}</label>
                <DiorSelect v-model="treatment" :options="treatmentOptions" labelledby="booking-treatment-label" :placeholder="tx.selectTreatment" />
              </div>
            </div>

            <div class="dior-field-half">
              <UnderlineField id="booking-date-input" v-model="date" :label="tx.date" type="date" :min="today" @change="keepFutureDate" />
            </div>

            <div class="dior-field-single">
              <span class="dior-underline-label" style="display:block; margin-bottom:8px;">{{ tx.times }}</span>
              <ClientOnly>
                <SlotPicker v-if="!isPhone || sheetOpen" v-model="time" :doctor-id="doctorId" :date="date" />
                <template #fallback><div class="slot-grid"><p class="bk-no-slots">{{ tx.checkingTimes }}</p></div></template>
              </ClientOnly>
            </div>

            <!-- <div class="dior-field-single">
              <UnderlineField id="booking-notes-input" v-model="form.notes" label="Your message (optional)" textarea :maxlength="360" placeholder="Share any clinical goals, preferred language, or valet arrival notes..." />
              <p class="char-counter">{{ 360 - form.notes.length }} characters or less are remaining</p>
            </div> -->

            <p class="gd-error bk-error" role="alert">{{ error }}</p>
            <button type="submit" class="dior-btn-primary" style="min-width:160px;" >{{ tx.proceed }}</button>
          </form>
        </div>

        <div class="bk-backdrop" :class="{ 'is-open': sheetOpen }" aria-hidden="true" @click="closeSheet" />
        <div class="bk-open-bar">
          <button type="button" class="dior-btn-primary" @click="openSheet">{{ tx.bookAppointment }}</button>
        </div>
      </div>
    </section>

    <!-- Moving band first, then the clinic cards in a row -->
    <section class="dior-info-band" :aria-label="tx.clinicName">
      <ClinicMarquee />
      <div class="dior-info-inner">
        <div class="dior-info-grid">
          <ClinicInfoCards />
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
const { isAr, lang, tx, to } = useBookingPage()

useSeoMeta({
  title: tx.metaTitle,
  description: tx.metaDescription,
  robots: isAr ? 'noindex, nofollow' : undefined
})

const route = useRoute()
const api = useApi()
const { booking, load, setAppointment, setGuest } = useBooking()
useBookingExpiry(to('/doctors'))

// The doctor chosen on Our Doctors (/book?doctor=dr-rawa), server-rendered so Filament edits show at once.
// Booking always starts from a doctor: without a valid one, go back to the list.
const doctorId = String(route.query.doctor || '')
const { data: doctor } = await useAsyncData(
  `book-doctor-${lang}-${doctorId}`,
  () => (doctorId ? api.getDoctor(doctorId, lang).catch(() => null) : null)
)
if (!doctor.value) await navigateTo(to('/doctors'), { replace: true })

const today = dubaiToday()

const form = reactive({ title: 'Mr', first: '', last: '', notes: '' })
const treatment = ref('')
const date = ref(today)
const time = ref('')
const invalid = ref('')
const error = ref('')

// Phone bottom sheet. Slots are only requested once the sheet is open.
const isPhone = ref(false)
const sheetOpen = ref(false)
const closeBtn = ref(null)
let phoneQuery = null

function openSheet() {
  if (sheetOpen.value) return
  // Scroll the doctor card up under the header first, then lock the page.
  // The sheet is 75% of the screen, or less if that would cover the card.
  const card = document.querySelector('.dior-booking-doc-card')
  if (card) {
    card.scrollIntoView({ behavior: 'instant', block: 'start' })
    const room = Math.round(card.getBoundingClientRect().bottom) + 8
    document.getElementById('booking-form-container')?.style.setProperty('--bk-sheet-h', `min(75dvh, calc(100dvh - ${room}px))`)
  }
  sheetOpen.value = true
  document.documentElement.classList.add('bk-lock')
  history.pushState({ bk: 1 }, '', location.href)
  nextTick(() => closeBtn.value?.focus({ preventScroll: true }))
}

function closeSheet(fromPop = false) {
  if (!sheetOpen.value) return
  sheetOpen.value = false
  document.documentElement.classList.remove('bk-lock')
  if (fromPop !== true && history.state?.bk) history.back()
}

const onPop = () => closeSheet(true)
const onPhoneChange = () => {
  isPhone.value = phoneQuery.matches
  if (!phoneQuery.matches) closeSheet(false)
}

onBeforeUnmount(() => {
  document.documentElement.classList.remove('bk-lock')
  window.removeEventListener('popstate', onPop)
  phoneQuery?.removeEventListener('change', onPhoneChange)
})

const titleOptions = ['Mr', 'Ms', 'Mrs', 'Dr'].map((v) => ({ value: v, label: tx.titles[v] }))
const treatmentLabel = (v) => doctor.value?.treatmentNames?.[v] || v
const treatmentOptions = computed(() => (doctor.value?.treatments || []).map((v) => ({ value: v, label: treatmentLabel(v) })))
const summary = computed(() => (date.value ? `${date.value} · ${time.value || '—'} GST` : ''))

const lettersOnly = (v) => v.replace(/[^A-Za-zÀ-ɏ؀-ۿ .'-]/g, '')

watch([() => form.first, () => form.last, treatment, time], () => {
  invalid.value = ''
  error.value = ''
})

onMounted(() => {
  phoneQuery = window.matchMedia('(max-width: 640px)')
  isPhone.value = phoneQuery.matches
  phoneQuery.addEventListener('change', onPhoneChange)
  window.addEventListener('popstate', onPop)

  // Coming back from the verify step keeps the earlier choices for the same doctor
  load()
  const b = booking.value
  if (b.doctor !== doctorId) return
  if (doctor.value?.treatments?.includes(b.treatment)) treatment.value = b.treatment
  if (b.date && b.date >= today) date.value = b.date
  if (b.time) {
    time.value = b.time
    // Back from the details step on a phone: reopen the sheet with the choices filled in
    if (isPhone.value) nextTick(openSheet)
  }
  const g = b.guest
  if (g) {
    Object.assign(form, {
      title: g.title || form.title,
      first: g.firstName || '',
      last: g.lastName || '',
      notes: g.notes || ''
    })
  }
})

function keepFutureDate() {
  if (!date.value || date.value < today) date.value = today
}

function check() {
  const rules = [
    { key: 'first', ok: isValidName(form.first), msg: tx.errFirst },
    { key: 'last', ok: isValidLastName(form.last), msg: tx.errLast },
    { key: 'treatment', ok: !!treatment.value, msg: tx.errTreatment },
    { key: 'time', ok: !!time.value, msg: tx.errTime }
  ]
  const bad = rules.find((r) => !r.ok)
  if (!bad) return true
  invalid.value = bad.key
  error.value = ['first', 'last'].includes(bad.key) && !form[bad.key].trim() ? tx.errFill : bad.msg
  // In the phone sheet the message can sit below the visible part: bring it into view
  nextTick(() => document.querySelector('.bk-error')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
  return false
}

function submit() {
  invalid.value = ''
  error.value = ''
  if (!check()) return
  // Email and mobile are asked on the next step; keep everything chosen here
  setAppointment({ doctor: doctorId, treatment: treatment.value, date: date.value, time: time.value })
  const name = `${form.first.trim()} ${form.last.trim()}`.trim()
  // Another name means another patient: the number and email typed before are not theirs
  const samePatient = !booking.value.guest?.name || booking.value.guest.name.toLowerCase() === name.toLowerCase()
  setGuest({
    ...(samePatient ? booking.value.guest : {}),
    title: form.title,
    firstName: form.first.trim(),
    lastName: form.last.trim(),
    name,
    notes: form.notes.trim()
  })
  closeSheet(true)
  navigateTo(to('/book/details'))
}
</script>
