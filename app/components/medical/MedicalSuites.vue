<!-- Inside our skin suites -->
<template>
  <section class="ai-section ai-gallery-wrap" :aria-label="t.suites.label">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.suites.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.suites.heading }}</h2>
    </div>
    <div class="ai-gallery ai-gallery-2">
      <figure class="editorial-card"><img src="/assets/hero-clinic.jpg" :alt="t.suites.recoveryAlt" /><div class="card-scrim"></div>
        <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.recovery }}</span></figcaption></figure>
      <figure class="editorial-card"><img src="/assets/interiors/lounge-dutch-excellence.jpg" :alt="t.suites.loungeAlt" /><div class="card-scrim"></div>
        <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.lounge }}</span></figcaption></figure>
    </div>
  </section>
</template>

<script setup>
const { t } = useMedicalText()
</script>
