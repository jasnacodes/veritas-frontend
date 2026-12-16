<!-- "Your appointment" summary card beside the guest details and verification forms. -->
<template>
  <aside class="gd-appt" aria-label="Your appointment">
    <img :src="doctor.image" :alt="doctor.name" />
    <div class="gd-appt-body">
      <p class="gd-appt-eyebrow">YOUR APPOINTMENT</p>
      <p class="gd-appt-doc">{{ doctor.name }}</p>
      <p class="gd-appt-role">{{ doctor.role }}</p>
      <dl class="gd-appt-list">
        <div><dt>Treatment</dt><dd>{{ treatment || '—' }}</dd></div>
        <div><dt>Date</dt><dd>{{ formatLongDate(date) }}</dd></div>
        <div><dt>Time</dt><dd>{{ time ? time + ' GST' : '—' }}</dd></div>
      </dl>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  doctor: { type: Object, required: true },
  treatment: { type: String, default: '' },
  date: { type: String, default: '' },
  time: { type: String, default: '' }
})
</script>
