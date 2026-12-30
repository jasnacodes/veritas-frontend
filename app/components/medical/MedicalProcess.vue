<!-- Process: full-bleed image banner, then the steps -->
<template>
  <section id="process" class="ai-section">
    <div class="hero-section ai-banner">
      <div class="hero-media-wrap"><img class="hero-media" src="/assets/interiors-suite.jpg" :alt="t.process.alt" style="object-position:center 60%;" /><div class="hero-scrim"></div></div>
      <div class="hero-overlay-content">
        <p class="eyebrow">{{ t.process.eyebrow }}</p>
        <h2 class="hero-title ai-banner-title">{{ t.process.heading }}</h2>
      </div>
    </div>
    <div class="ai-wrap">
      <ol class="ai-steps">
        <li v-for="(step, i) in t.process.steps" :key="step.title"><div class="editorial-card step-media"><img :src="STEPS[i].src" :alt="step.alt" loading="lazy" :style="STEPS[i].style" /></div><h3 class="ai-h3">{{ step.title }}</h3><p>{{ step.copy }}</p></li>
      </ol>
    </div>
  </section>
</template>

<script setup>
const { t } = useMedicalText()

// Photos of the four steps, in order, with the part of the photo to keep in view
const STEPS = [
  { src: '/assets/interiors/private-office-consult.jpg', style: 'object-position:60% center' },
  { src: '/assets/interiors/lounge-arch-glass.jpg' },
  { src: '/assets/interiors/vital-room.jpg', style: 'object-position:78% center' },
  { src: '/assets/interiors/reception-body-mind-smile.jpg' }
]
</script>
