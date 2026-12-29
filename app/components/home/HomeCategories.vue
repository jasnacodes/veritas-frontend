<template>
  <!-- 3. 3-Column Core Clinical Categories (Aesthetic Dentistry / Advanced Implantology / Medical Aesthetics) -->
  <section class="split-feature-section" :aria-label="t.categories.label">
    <div class="grid-3-col">
      <article v-for="category in categories" :key="category.page" class="editorial-card portrait-tall" :data-treatment-id="category.page" @click="open(category.page)">
        <SitePhoto :src="broken[category.page] ? category.fallback : category.image" :alt="category.alt" loading="lazy" @error="broken[category.page] = true" />
        <div class="card-scrim"></div>
        <div class="card-overlay-bottom">
          <h2 class="card-label-title">{{ category.name }}</h2>
          <span class="sweeping-link light">{{ t.categories.explore }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
const { isAr, t, to } = useHomeText()
// The three category cards, edited in the admin under Treatment categories
const props = defineProps({ categories: { type: Array, required: true } })
const ui = useUi()

// The category's Arabic page, where there is one
const open = (page) => (isAr && to(`/${page}`) !== `/${page}` ? navigateTo(to(`/${page}`)) : ui.openTreatment(page))

// A card whose photo cannot be loaded shows the built-in one instead
const broken = reactive({})
onMounted(() => {
  // A photo may already have failed before the page was ready to notice
  for (const img of document.querySelectorAll('.split-feature-section .editorial-card img')) {
    if (img.complete && !img.naturalWidth) broken[img.closest('[data-treatment-id]').dataset.treatmentId] = true
  }
})
</script>
