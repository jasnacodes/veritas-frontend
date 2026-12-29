<!-- Overview: full-bleed 50/50 push -->
<template>
  <section id="overview" class="ai-push ai-section ai-push-16x10 ai-push-taupe">
    <div class="ai-push-media"><SitePhoto src="/assets/implantology/implant-consult-overview.jpg" :alt="t.overview.alt" fetchpriority="high" /></div>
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
const { isAr, t } = useImplantologyText()
</script>
