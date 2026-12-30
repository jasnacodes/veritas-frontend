<!-- Overview: what medical aesthetics is -->
<template>
  <section id="overview" class="ai-push ai-section ai-push-16x10">
    <div class="ai-push-media"><img src="/assets/interiors/aesthetics-overview-consult.jpg" :alt="t.overview.alt" /></div>
    <div class="ai-push-copy">
      <p class="eyebrow dark">{{ t.overview.eyebrow }}</p>
      <h2 class="ai-h2">{{ t.overview.heading }}</h2>
      <p class="ai-body">{{ t.overview.body1 }}</p>
      <p class="ai-body">{{ t.overview.body2 }}</p>
      <NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="sweeping-link dark">{{ t.overview.book }}</NuxtLink>
    </div>
  </section>
</template>

<script setup>
const { isAr, t } = useMedicalText()
</script>
