<template>
  <section id="overview" class="ai-push ai-section ai-push-16x10">
    <div v-if="image" class="ai-push-media"><img :src="image" :alt="alt" :style="position ? { objectPosition: position } : null" /></div>
    <div class="ai-push-copy">
      <p class="eyebrow dark">{{ tx.overview }}</p>
      <h2 class="ai-h2">{{ heading }}</h2>
      <p class="ai-body">{{ body }}</p>
      <a v-if="showProcedureLink" href="#process" class="sweeping-link dark">{{ tx.seeProcedure }}</a>
    </div>
  </section>
</template>

<script setup>
const tx = useTreatmentText()
defineProps({
  heading: { type: String, required: true },
  body: { type: String, default: '' },
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
  position: { type: String, default: '' },
  showProcedureLink: { type: Boolean, default: false }
})
</script>
