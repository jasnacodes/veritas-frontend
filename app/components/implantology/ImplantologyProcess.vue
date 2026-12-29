<!-- Process: full-bleed image banner, then the steps -->
<template>
  <section id="process" class="ai-section">
    <div class="hero-section ai-banner">
      <div class="hero-media-wrap"><SitePhoto class="hero-media" src="/assets/implantology/implant-consult-banner.jpg" :alt="t.process.alt" style="object-position:center 55%;" loading="lazy" /><div class="hero-scrim"></div></div>
      <div class="hero-overlay-content">
        <p class="eyebrow">{{ t.process.eyebrow }}</p>
        <h2 class="hero-title ai-banner-title">{{ t.process.heading }}</h2>
      </div>
    </div>
    <div class="ai-wrap">
      <ol class="ai-steps">
        <li v-for="(step, i) in t.process.steps" :key="step.title"><div class="editorial-card step-media"><SitePhoto :src="STEP_PHOTOS[i]" :alt="step.alt" loading="lazy" /></div><h3 class="ai-h3">{{ step.title }}</h3><p>{{ step.copy }}</p></li>
      </ol>
    </div>
  </section>
</template>

<script setup>
const { t } = useImplantologyText()

// Photos of the four steps, in order
const STEP_PHOTOS = ['/assets/veritas-lounge-clients.jpg', '/assets/interiors/reception-emerald-wide.jpg', '/assets/implantology/scene-implant-suite.jpg', '/assets/interiors/lounge-arch-glass.jpg']
</script>
