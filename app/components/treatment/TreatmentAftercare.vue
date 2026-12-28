<template>
  <section id="aftercare" class="ai-section">
    <div class="ai-section-head">
      <p class="eyebrow dark">Aftercare</p>
      <h2 class="section-heading-serif">{{ heading }}</h2>
      <p class="ai-intro">Good care in the first days and weeks helps healing. Your {{ practitioner }} will give you personal instructions after treatment.</p>
    </div>
    <div class="ai-wrap di-care">
      <div v-for="c in cards" :key="c.title">
        <div class="editorial-card step-media"><img v-if="c.image" :src="c.image" :alt="c.alt || c.title" loading="lazy" /></div>
        <h3 class="ai-h3">{{ c.title }}</h3>
        <ul class="ai-list">
          <li v-for="item in c.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  heading: { type: String, required: true },
  practitioner: { type: String, default: 'doctor' },
  cards: { type: Array, required: true }
})
</script>
