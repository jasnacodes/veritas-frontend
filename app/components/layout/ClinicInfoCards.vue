<!-- The three clinic info cards (location, hours and concierge, explore links).
     Used in the home page footer and under the doctor's profile on the booking page. -->
<template>
  <div class="footer-dynamic-card">
    <p class="eyebrow dark">{{ tx.locationEyebrow }}</p>
    <h3 class="footer-card-heading">{{ tx.clinicName }}</h3>
    <p class="footer-card-copy">
      {{ tx.address }}
    </p>
    <NuxtLink to="/interiors" class="sweeping-link dark">{{ tx.interiors }}</NuxtLink>
  </div>

  <div class="footer-dynamic-card">
    <p class="eyebrow dark">{{ tx.hoursEyebrow }}</p>
    <h3 class="footer-card-heading">{{ tx.appointments }}</h3>
    <p class="footer-card-copy">
      {{ tx.days }} · <bdi dir="ltr">09:00 – 21:00 GST</bdi><br />
      {{ tx.directLine }} <bdi dir="ltr">+971 4 555 0190</bdi><br />
      {{ tx.concierge }} <bdi dir="ltr">concierge@veritaspolyclinic.ae</bdi>
    </p>
    <NuxtLink :to="to('/doctors')" class="sweeping-link dark">{{ tx.liveTimes }}</NuxtLink>
  </div>

  <div class="footer-dynamic-card">
    <p class="eyebrow dark">{{ tx.universes }}</p>
    <h3 class="footer-card-heading">{{ tx.explore }}</h3>
    <ul class="footer-link-list" style="margin-bottom:14px;">
      <li><a :href="`${isAr ? '/ar' : '/'}#signature-curations`">{{ tx.linkImplants }}</a></li>
      <li><a :href="`${isAr ? '/ar' : '/'}#signature-curations`">{{ tx.linkDerma }}</a></li>
      <li><NuxtLink :to="to('/doctors')">{{ tx.linkDoctors }}</NuxtLink></li>
      <li><NuxtLink to="/journey">{{ tx.linkJourney }}</NuxtLink></li>
    </ul>
  </div>
</template>

<script setup>
const { isAr, tx, to } = useBookingText()
</script>
