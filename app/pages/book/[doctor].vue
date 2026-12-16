<!-- Booking step 1 (SSR page, CSR time slots): the chosen doctor's profile on the left,
     treatment, date and time on the right. Booking always starts from Our Doctors. -->
<template>
  <main v-if="doctor">
    <PageHero
      eyebrow="PRIVATE CONCIERGE RESERVATION"
      title="Book Your Appointment"
      subtitle="Select your specialist, check live suite availability for a calm, unhurried visit at Veritas Polyclinic Dubai."
    />

    <section class="bk-page" aria-label="Your doctor and appointment">
      <DoctorProfile :doctor="doctor" />
      <div class="bk-side">
        <BookingForm :doctor="doctor" />
      </div>
    </section>
  </main>
</template>

<script setup>
const route = useRoute()
const api = useApi()

const { data: doctor } = await useAsyncData(
  `doctor-${route.params.doctor}`,
  () => api.getDoctor(route.params.doctor).catch(() => null)
)

// Unknown doctor: go back to the list
if (!doctor.value) await navigateTo('/doctors', { replace: true })

useSeoMeta({
  title: () => (doctor.value ? `Book with ${doctor.value.name} — VERITAS POLYCLINIC DUBAI` : 'Book Your Appointment — VERITAS POLYCLINIC DUBAI'),
  description: () => doctor.value?.bio || 'Book a private appointment at Veritas Polyclinic Dubai.'
})
</script>
