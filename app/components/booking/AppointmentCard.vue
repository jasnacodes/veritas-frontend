<!-- "Your appointment" summary card beside the guest details and verification forms. -->
<template>
  <aside class="gd-appt" :class="{ 'no-photo': !photo }" :aria-label="tx.yourAppointment">
    <img v-if="photo" :src="doctor.image" :alt="doctor.name" />
    <div class="gd-appt-body">
      <p class="gd-appt-eyebrow">{{ tx.yourAppointment }}</p>
      <p class="gd-appt-doc">{{ doctor.name }}</p>
      <p class="gd-appt-role">{{ doctor.role }}</p>
      <dl class="gd-appt-list">
        <div><dt>{{ tx.treatment }}</dt><dd>{{ treatment || '—' }}</dd></div>
        <div><dt>{{ tx.dateShort }}</dt><dd>{{ formatLongDate(date, tx.dateLocale) }}</dd></div>
        <div><dt>{{ tx.time }}</dt><dd><bdi dir="ltr">{{ time ? time + ' GST' : '—' }}</bdi></dd></div>
      </dl>
    </div>
  </aside>
</template>

<script setup>
const { tx } = useBookingText()

defineProps({
  doctor: { type: Object, required: true },
  treatment: { type: String, default: '' },
  date: { type: String, default: '' },
  time: { type: String, default: '' },
  // Show the doctor's photo (the contact details step hides it)
  photo: { type: Boolean, default: true }
})
</script>
