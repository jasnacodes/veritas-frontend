<!-- Inside our implant suites -->
<template>
  <section class="ai-section ai-gallery-wrap" :aria-label="t.suites.label">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.suites.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.suites.heading }}</h2>
    </div>
    <div class="ai-gallery ai-gallery-2">
      <figure class="editorial-card"><SitePhoto src="/assets/interiors/oral-surgery-2.jpg" :alt="t.suites.surgeryAlt" loading="lazy" /><div class="card-scrim"></div>
        <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.surgery }}</span></figcaption></figure>
      <figure class="editorial-card"><SitePhoto src="/assets/interiors/private-office-consult.jpg" :alt="t.suites.officeAlt" loading="lazy" /><div class="card-scrim"></div>
        <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.office }}</span></figcaption></figure>
    </div>
  </section>
</template>

<script setup>
const { t } = useImplantologyText()
</script>
