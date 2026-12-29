<!-- Inside our dental suites -->
<template>
  <section class="ai-section ai-gallery-wrap" :aria-label="t.suites.label">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.suites.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.suites.heading }}</h2>
    </div>
    <div class="ai-gallery ai-gallery-2">
      <figure class="editorial-card"><img src="/assets/interiors/dental-room-1-aligner-consult.jpg" :alt="t.suites.room1Alt" /><div class="card-scrim"></div>
        <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.room1 }}</span></figcaption></figure>
      <figure class="editorial-card"><img src="/assets/interiors/dental-room-2-smile-mirror.jpg" :alt="t.suites.room2Alt" /><div class="card-scrim"></div>
        <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.room2 }}</span></figcaption></figure>
    </div>
  </section>
</template>

<script setup>
const { t } = useDentistryText()
</script>
