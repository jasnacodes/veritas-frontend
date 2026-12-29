<!-- Questions and answers -->
<template>
  <section id="faqs" class="ai-section ai-faq-wrap">
    <div class="ai-wrap ai-narrow">
      <p class="eyebrow dark ai-center">{{ t.faqs.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.faqs.heading }}</h2>
      <div class="ai-faq">
        <details v-for="faq in t.faqs.items" :key="faq.q"><summary>{{ faq.q }}</summary><p>{{ faq.a }}</p></details>
      </div>
    </div>
  </section>
</template>

<script setup>
const { t } = useImplantologyText()
</script>
