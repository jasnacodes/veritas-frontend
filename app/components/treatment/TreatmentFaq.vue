<template>
  <section id="faqs" class="ai-section ai-faq-wrap">
    <div class="ai-wrap ai-narrow">
      <p class="eyebrow dark ai-center">{{ tx.questions }}</p>
      <h2 class="section-heading-serif">{{ heading }}</h2>
      <div class="ai-faq">
        <details v-for="f in items" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      </div>
    </div>
  </section>
</template>

<script setup>
const tx = useTreatmentText()
defineProps({
  heading: { type: String, required: true },
  items: { type: Array, required: true }
})
</script>
