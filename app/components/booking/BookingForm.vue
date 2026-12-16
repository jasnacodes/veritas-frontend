<!-- Step 1 of booking: treatment, date and time for one doctor, plus a live summary.
     The next empty field glows softly until it is filled. -->
<template>
  <div id="booking-form-container" class="booking-card">
    <form id="full-booking-form" class="booking-form" novalidate @submit.prevent="submit">
      <h2 class="booking-step-heading bk-enter" style="animation-delay:.1s">1. Specialist &amp; Treatment</h2>
      <label class="bk-enter" style="animation-delay:.18s">
        Your Specialist
        <select id="booking-doctor-select" class="dior-input is-locked" tabindex="-1" aria-readonly="true">
          <option>{{ doctor.name }} — {{ doctor.cardRole }}</option>
        </select>
      </label>
      <NuxtLink to="/doctors" class="sweeping-link dark booking-change-doc">Choose a different doctor</NuxtLink>

      <label class="bk-enter" style="animation-delay:.26s">
        Consultation Focus
        <select id="booking-treatment-select" v-model="treatment" class="dior-input" :class="{ 'bk-attn': guide && !treatment }" required>
          <option value="" disabled>Select a treatment</option>
          <option v-for="t in treatmentOptions" :key="t" :value="t">{{ t }}</option>
        </select>
      </label>

      <h2 class="booking-step-heading bk-enter" style="margin-top:14px; animation-delay:.34s">2. Date &amp; Live Suite Availability</h2>
      <label class="bk-enter" style="animation-delay:.42s">
        Preferred Date
        <input v-model="date" type="date" class="dior-input" :min="today" required @change="keepFutureDate" />
      </label>

      <div class="bk-enter" style="animation-delay:.5s">
        <span style="font-size:0.75rem; letter-spacing:0.05em; text-transform:uppercase; color:var(--ink-hover); display:block; margin-bottom:6px;">
          Available Suite Times (Dubai GST)
        </span>
        <ClientOnly>
          <SlotPicker v-model="time" :doctor-id="doctor.id" :date="date" :attention="guide && !!treatment && !time" />
          <template #fallback><div class="slot-grid"><p class="bk-no-slots">Checking availability…</p></div></template>
        </ClientOnly>
      </div>

      <p class="gd-error bk-error" role="alert">{{ error }}</p>
      <button type="submit" class="dior-btn-primary bk-enter" :class="{ 'bk-ready': treatment && time }" style="margin-top:8px; animation-delay:.58s">
        Proceed to Booking
      </button>
    </form>
  </div>

  <!-- Live summary (shown on tablet and phone) -->
  <aside class="booking-summary-box" aria-label="Appointment Summary">
    <p class="eyebrow dark" style="margin-bottom:14px;">YOUR VERITAS DOSSIER</p>
    <div class="summary-doctor-preview">
      <img :src="doctor.image" :alt="doctor.name" />
      <div>
        <h3 style="font-family:var(--font-serif); font-size:1.25rem; font-weight:400;">{{ doctor.name }}</h3>
        <p style="font-size:0.75rem; color:var(--ink-hover);">{{ doctor.role }}</p>
      </div>
    </div>
    <dl style="display:flex; flex-direction:column; gap:12px; font-size:0.875rem;">
      <div>
        <dt style="font-size:0.6875rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--ink-hover);">Treatment Focus</dt>
        <dd style="font-weight:500; margin-top:2px;">{{ treatment || '—' }}</dd>
      </div>
      <div>
        <dt style="font-size:0.6875rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--ink-hover);">Date &amp; Time</dt>
        <dd style="font-weight:500; margin-top:2px;">{{ date }} at {{ time || '—' }} GST</dd>
      </div>
    </dl>
    <div style="margin-top:22px; padding-top:16px; border-top:1px solid rgba(51,56,60,0.14); font-size:0.75rem; color:var(--ink-hover); line-height:1.6;">
      Includes complimentary valet arrival, 3D intraoral or VISIA screening review, and herbal tea service in your private lounge.
    </div>
  </aside>
</template>

<script setup>
import { NOT_SURE_TREATMENT } from '#shared/data/doctors'

const props = defineProps({ doctor: { type: Object, required: true } })
const { booking, load, setAppointment } = useBooking()

const today = dubaiToday()
const treatment = ref('')
const date = ref(today)
const time = ref('')
const error = ref('')
const guide = ref(false)

const treatmentOptions = computed(() => [...props.doctor.treatments, NOT_SURE_TREATMENT])

onMounted(() => {
  // Coming back from guest details keeps the earlier choices for the same doctor
  load()
  const b = booking.value
  if (b.doctor === props.doctor.id) {
    if (treatmentOptions.value.includes(b.treatment)) treatment.value = b.treatment
    if (b.date && b.date >= today) date.value = b.date
    if (b.time) time.value = b.time
  }
  // Start the gentle guide once the form has risen in
  setTimeout(() => { guide.value = true }, 900)
})

watch([treatment, time], () => { error.value = '' })

function keepFutureDate() {
  if (!date.value || date.value < today) date.value = today
}

function submit() {
  if (!treatment.value) { error.value = 'Please select a treatment.'; return }
  if (!time.value) { error.value = 'Please choose a time.'; return }
  setAppointment({ doctor: props.doctor.id, treatment: treatment.value, date: date.value, time: time.value })
  navigateTo('/book/details')
}
</script>
