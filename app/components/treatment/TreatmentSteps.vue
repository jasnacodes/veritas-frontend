<template>
  <section id="process" class="ai-section">
    <div class="hero-section ai-banner">
      <div class="hero-media-wrap"><img v-if="image" class="hero-media" :src="image" :alt="alt" style="object-position:center 35%;" /><div class="hero-scrim"></div></div>
      <div class="hero-overlay-content">
        <p class="eyebrow">{{ tx.procedure }}</p>
        <h2 class="hero-title ai-banner-title">{{ tx.stepByStep }}</h2>
      </div>
    </div>
    <div class="ai-wrap">
      <ol class="ai-steps di-steps-over" :class="{ 'di-steps-5 di-steps-2-3': steps.length !== 4 }">
        <li v-for="s in steps" :key="s.title">
          <div class="editorial-card step-media">
            <img v-if="s.image" :src="s.image" :alt="s.alt || s.title" loading="lazy" />
            <div class="card-scrim"></div>
            <div class="step-over-text"><h3 class="hero-title ai-banner-title">{{ s.title }}</h3><p v-if="s.text">{{ s.text }}</p></div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
const tx = useTreatmentText()
defineProps({
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
  steps: { type: Array, required: true }
})
</script>
