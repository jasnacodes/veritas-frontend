<!-- Aftercare: text, timeline and image -->
<template>
  <section id="aftercare" class="ai-section ai-suit">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.aftercare.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.aftercare.heading }}</h2>
    </div>
    <div class="ai-suit-grid">
      <div class="ai-suit-media"><SitePhoto src="/assets/interiors/dental-suite-dialogue.jpg" :alt="t.aftercare.alt" loading="lazy" /></div>
      <div class="ai-suit-lists">
        <p class="ai-body">{{ t.aftercare.body }}</p>
        <div class="ai-timeline">
          <div v-for="step in t.aftercare.times" :key="step.time"><p class="ai-time">{{ step.time }}</p><p>{{ step.copy }}</p></div>
      </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { t } = useImplantologyText()
</script>
