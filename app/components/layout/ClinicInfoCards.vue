<!-- The three clinic info cards (location, hours and concierge, explore links).
     Used in the home page footer and under the doctor's profile on the booking page. -->
<template>
  <div class="footer-dynamic-card">
    <p class="eyebrow dark">DUBAI FLAGSHIP LOCATION</p>
    <h3 class="footer-card-heading">Veritas Polyclinic Dubai</h3>
    <p class="footer-card-copy">
      Al Wasl Road &amp; Jumeirah Medical Corridor, Dubai, United Arab Emirates. Step-free private entrance with complimentary valet arrival and dedicated Male &amp; Female waiting lounges.
    </p>
    <NuxtLink to="/interiors" class="sweeping-link dark">Explore 3D Clinic Interiors</NuxtLink>
  </div>

  <div class="footer-dynamic-card">
    <p class="eyebrow dark">CLINICAL HOURS &amp; CONCIERGE</p>
    <h3 class="footer-card-heading">Private Appointments</h3>
    <p class="footer-card-copy">
      Monday – Saturday · 09:00 – 21:00 GST<br />
      Direct Line: +971 4 555 0190<br />
      Concierge: concierge@veritaspolyclinic.ae
    </p>
    <NuxtLink to="/doctors" class="sweeping-link dark">Check Live Suite Availability</NuxtLink>
  </div>

  <div class="footer-dynamic-card">
    <p class="eyebrow dark">CLINICAL UNIVERSES</p>
    <h3 class="footer-card-heading">Explore the Polyclinic</h3>
    <ul class="footer-link-list" style="margin-bottom:14px;">
      <li><a href="/#signature-curations">Advanced Implantology &amp; Aesthetic Dentistry</a></li>
      <li><a href="/#signature-curations">Medical Aesthetics &amp; Dermatology</a></li>
      <li><NuxtLink to="/doctors">Dutch &amp; International Medical Board</NuxtLink></li>
      <li><NuxtLink to="/journey">5-Stage Patient Journey</NuxtLink></li>
    </ul>
  </div>
</template>
