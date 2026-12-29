<!-- Who implants are for -->
<template>
  <section id="suitability" class="ai-section ai-suit">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.suitability.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.suitability.heading }}</h2>
    </div>
    <div class="ai-suit-grid">
      <div class="ai-suit-lists">
        <ul class="ai-list">
          <li v-for="item in t.suitability.items" :key="item">{{ item }}</li>
        </ul>
      </div>
      <div class="ai-suit-media"><SitePhoto src="/assets/interiors/suite-xray-consult.jpg" :alt="t.suitability.alt" loading="lazy" /></div>
    </div>
  </section>
</template>

<script setup>
const { t } = useImplantologyText()
</script>
