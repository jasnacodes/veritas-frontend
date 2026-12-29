<!-- Who aesthetic dentistry is for -->
<template>
  <section id="suitability" class="ai-push ai-push-reverse ai-section ai-push-16x10">
    <div class="ai-push-media"><img src="/assets/interiors/dental-suite-dialogue.jpg" :alt="t.suitability.alt" /></div>
    <div class="ai-push-copy">
      <p class="eyebrow dark">{{ t.suitability.eyebrow }}</p>
      <h2 class="ai-h2">{{ t.suitability.heading }}</h2>
      <ul class="ai-list">
        <li v-for="item in t.suitability.items" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const { t } = useDentistryText()
</script>
